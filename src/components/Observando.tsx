import { Play } from "lucide-react";
import { FadeIn } from "./FadeIn";

// Vídeo vertical da seção (1080 × 1920, proporção 9:16).
// Enquanto estiver `null`, a seção mostra só a moldura reservada.
// Para ligar: salvar o arquivo em `public/videos/` e apontar aqui, ex. "/videos/observando.mp4".
const VIDEO_SRC: string | null = null;
const VIDEO_POSTER: string | undefined = undefined;

export function Observando() {
  return (
    <section className="border-t border-border bg-[#f5f5f5] px-6 py-28 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-12 md:items-center md:gap-12">
        <div className="md:col-span-7">
          <FadeIn delay={0.05}>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Mais de uma década acompanhando organizações em todos os estágios
              de crescimento ensina algo que teoria nenhuma substitui:{" "}
              <span className="font-light italic text-foreground/55">
                perspectiva.
              </span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-16 space-y-6 text-lg leading-relaxed text-foreground/75 md:text-xl">
              <p>
                Ajudamos marcas a nascer com fundação sólida e reorganizamos
                outras que tinham escalado sobre o vazio. Trabalhamos ao lado de
                lideranças que confundiam execução com estratégia, e
                participamos de negócios que reconstruíram o seu sentido a
                partir de uma única decisão certa.
              </p>
              <p>
                Essa vivência de dentro dos projetos, ao longo de mais de 13
                anos, é o que sustenta a forma como a MAM pensa, diagnostica e
                direciona marcas hoje.
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="md:col-span-4 md:col-start-9">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden bg-foreground/[0.07] md:ml-auto md:mr-0 md:max-w-[400px]">
            {VIDEO_SRC ? (
              <video
                src={VIDEO_SRC}
                poster={VIDEO_POSTER}
                controls
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-foreground/45">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-foreground/25">
                  <Play className="h-5 w-5 translate-x-0.5" aria-hidden />
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em]">
                  Vídeo · 1080 × 1920
                </span>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
