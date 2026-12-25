import { Link } from "@tanstack/react-router";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border px-6 py-12 md:px-10 md:py-16">
      <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <img src="/mam-logo.svg" alt="MAM Brand" className="h-7 w-auto" />
          <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
            Consultoria especializada em construção, evolução e
            reposicionamento de marcas.
          </p>
        </div>

        <div className="md:col-span-3 md:col-start-7">
          <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Navegar
          </div>
          <ul className="mt-4 space-y-2 text-sm text-foreground">
            {/* Atalhos para seções da home: pelo roteador (to="/" + hash) funcionam a partir de qualquer página. */}
            <li><Link to="/" hash="problema" className="hover:underline">Brand Gap</Link></li>
            <li><Link to="/" hash="repertorio" className="hover:underline">Projetos</Link></li>
            <li><Link to="/" hash="servicos" className="hover:underline">Serviços</Link></li>
            <li><Link to="/" hash="ciclo" className="hover:underline">Ciclo de Marca</Link></li>
            <li><Link to="/audiovisual" className="hover:underline">Estúdio</Link></li>
            <li><Link to="/rotulos-e-embalagens" className="hover:underline">Rótulos e Embalagens</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Contato
          </div>
          <ul className="mt-4 space-y-2 text-sm text-foreground">
            <li>
              <a href="mailto:negocios@mambrand.com.br" className="hover:underline">
                negocios@mambrand.com.br
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/5544988085474"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                WhatsApp (44) 98808-5474
              </a>
            </li>
            <li className="text-muted-foreground">Maringá · PR</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1400px] items-center justify-between border-t border-border pt-6 text-xs text-muted-foreground">
        <span>© {year} MAM Brand</span>
        <span>Inteligência estratégica para marcas</span>
      </div>
    </footer>
  );
}
