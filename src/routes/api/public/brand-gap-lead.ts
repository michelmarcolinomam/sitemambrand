import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
// O contato da LP do Brand Gap vai para o gestor (seção Comercial), não para o banco do site.
import { enviarLeadAoGestor } from "@/lib/gestor-leads.server";

// Campos de origem (gclid/UTM/referrer), capturados pela página na chegada.
const origem = z.string().trim().max(500).nullish();

const leadSchema = z.object({
  name: z.string().trim().min(1, "Informe seu nome.").max(100),
  email: z.string().trim().email("E-mail inválido.").max(255),
  whatsapp: z.string().trim().min(1, "Informe o WhatsApp.").max(30),
  company: z.string().trim().min(1, "Informe a empresa.").max(120),
  message: z.string().trim().max(500).optional().or(z.literal("")),
  gclid: origem,
  utm_source: origem,
  utm_medium: origem,
  utm_campaign: origem,
  utm_term: origem,
  utm_content: origem,
  referrer: origem,
  landing_url: origem,
});

export const Route = createFileRoute("/api/public/brand-gap-lead")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON." }, { status: 400 });
        }

        const parsed = leadSchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json(
            { error: "Validação falhou.", issues: parsed.error.flatten() },
            { status: 400 },
          );
        }

        const d = parsed.data;

        const error = await enviarLeadAoGestor({
          // O gestor só aceita "contato", "diagnostico" e "alinhamento". O Brand Gap é o produto
          // que tomou o lugar do Alinhamento de Marca, então entra por essa mesma porta; a marca
          // "[Brand Gap]" na mensagem e o landing_url (/brand-gap) dizem de onde veio.
          tipo: "alinhamento",
          nome: d.name,
          email: d.email,
          whatsapp: d.whatsapp,
          empresa: d.company,
          mensagem: d.message ? `[Brand Gap] ${d.message}` : "[Brand Gap]",
          gclid: d.gclid ?? null,
          utm_source: d.utm_source ?? null,
          utm_medium: d.utm_medium ?? null,
          utm_campaign: d.utm_campaign ?? null,
          utm_term: d.utm_term ?? null,
          utm_content: d.utm_content ?? null,
          referrer: d.referrer ?? null,
          landing_url: d.landing_url ?? null,
        });

        if (error) {
          console.error("[brand-gap-lead] envio ao gestor falhou", error);
          return Response.json(
            { error: "Não foi possível registrar seu contato agora." },
            { status: 500 },
          );
        }

        return Response.json({ ok: true });
      },
    },
  },
});
