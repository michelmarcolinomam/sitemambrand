import { FadeIn } from "./FadeIn";
import { SectionKicker } from "./SectionKicker";

const sinais = [
  {
    title: "Sua equipe de vendas não fecha sem desconto.",
    text: "A venda perde performance, e a margem fica menor a cada dia.",
  },
  {
    title: "Seu cliente não lembra de você quando precisa.",
    text: "Você tem que aparecer o tempo inteiro, porque ele esquece a sua marca com facilidade.",
  },
  {
    title: "Seus bons profissionais não ficam.",
    text: "Reter uma equipe de qualidade vira um esforço que não termina.",
  },
];

export function Problema() {
  return (
    <section id="problema" className="border-t border-border px-6 py-28 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-12 md:gap-12">
        <FadeIn className="md:col-span-5">
          <SectionKicker number="02" label="Os sinais" />
          <h2 className="mt-10 font-display text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[1] tracking-[-0.035em]">
            Brand Gap
          </h2>
          <p className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(1.5rem,2.4vw,2.25rem)] font-light italic leading-[1.15] tracking-[-0.02em] text-mint-ink">
            20 anos de trajetória condensados em um diagnóstico de
            inteligência de mercado.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="md:col-span-6 md:col-start-7">
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            O Brand Gap mede a distância entre a mensagem que a sua marca
            declara e a que o seu cliente realmente compreende. Quando essa
            distância é grande, o negócio sente em três sinais:
          </p>
          <ul className="mt-12 divide-y divide-border border-y border-border">
            {sinais.map((s, i) => (
              <li key={s.title} className="flex items-baseline gap-6 py-7">
                <span className="text-xs font-medium tabular-nums text-muted-foreground">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-foreground md:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-muted-foreground">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {/* Destino provisório: trocar para a LP do Brand Gap quando ela estiver no ar. */}
          <a
            href="#contato"
            className="group mt-10 inline-flex items-center gap-3 text-sm font-medium text-foreground"
          >
            <span className="border-b border-foreground pb-1">Conheça o Brand Gap</span>
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
