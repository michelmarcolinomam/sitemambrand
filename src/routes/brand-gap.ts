import { createFileRoute } from "@tanstack/react-router";
// LP do Brand Gap. Fonte única: o HTML aprovado em design/aprovados, servido aqui no domínio da marca.
// Ele é gerado por ~/Desktop/_MAM_Agencia/Brand-Gap/lp/para_o_site.py (não editar à mão);
// fontes, logos e foto ficam em public/brand-gap/.
import brandGapHtml from "../../design/aprovados/brand-gap.html?raw";

export const Route = createFileRoute("/brand-gap")({
  server: {
    handlers: {
      GET: () =>
        new Response(brandGapHtml, {
          headers: {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "public, max-age=0, must-revalidate",
          },
        }),
    },
  },
});
