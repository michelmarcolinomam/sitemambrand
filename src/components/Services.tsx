import { Link } from "@tanstack/react-router";
import { FadeIn } from "./FadeIn";

const services: { number: string; name: string; desc: string; to?: string }[] = [
  {
    // Sem página própria por enquanto: cai no "Saber mais" (#contato). Quando a LP do Brand Gap
    // estiver no ar, apontar `to` para ela.
    number: "01",
    name: "Brand Gap",
    desc: "Diagnóstico que mede a distância entre a mensagem que a sua marca declara e a que o seu cliente realmente compreende.",
  },
  {
    number: "02",
    name: "Branding",
    desc: "Construção estratégica de marcas — posicionamento, narrativa, identidade e sistema de expressão.",
    to: "/branding",
  },
  {
    number: "03",
    name: "Rebranding",
    desc: "Reposicionamento e evolução de marcas que precisam responder a um novo momento de mercado.",
    to: "/rebranding",
  },
];

export function Services() {
  return (
    <section id="servicos" className="px-6 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <h2 className="max-w-[22ch] font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Três frentes,{" "}
            <span className="font-light italic text-mint-ink">uma única lógica:</span>{" "}
            decidir antes de executar.
          </h2>
        </FadeIn>

        <ul className="mt-20 divide-y divide-border border-y border-border md:mt-28">
          {services.map((s, i) => (
            <FadeIn key={s.name} delay={i * 0.05}>
              <li className="group grid grid-cols-12 items-baseline gap-4 py-10 md:py-14">
                <span className="col-span-2 font-mono text-xs tabular-nums text-muted-foreground md:col-span-1">
                  {s.number}
                </span>
                <h3 className="col-span-10 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] md:col-span-4 md:text-5xl">
                  {s.name}
                </h3>
                <p className="col-span-12 text-base leading-relaxed text-muted-foreground md:col-span-5 md:col-start-6 md:text-lg">
                  {s.desc}
                </p>
                {s.to ? (
                  <Link
                    to={s.to}
                    className="col-span-12 inline-flex items-center gap-2 text-sm font-medium text-foreground md:col-span-2 md:justify-end"
                  >
                    <span className="border-b border-foreground/40 pb-0.5 transition-colors group-hover:border-foreground">
                      Ver serviço
                    </span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                ) : (
                  <a
                    href="#contato"
                    className="col-span-12 inline-flex items-center gap-2 text-sm font-medium text-foreground md:col-span-2 md:justify-end"
                  >
                    <span className="border-b border-foreground/40 pb-0.5 transition-colors group-hover:border-foreground">
                      Saber mais
                    </span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </a>
                )}
              </li>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
