# Status do Site MAM Branding

> Quadro de obra do projeto. Toda sessão (chat ou Claude Code) começa lendo este arquivo.
> Ao fechar qualquer etapa, atualizar aqui. Última atualização: 2026-07-17.

---
## 🚦 HANDOFF — onde estamos (2026-07-17)

### ⭐ PONTO DE RETOMADA (ler isto primeiro — próximo chat)

**2026-10-06 (tarde) — Seletor Principal × Carrossel por case. ✅ NO AR.** Pedido do Michel:
a regra da tela de serviço é 6 blocos principais + carrossel "Mais projetos" embaixo, e o
painel decide onde cada projeto aparece. Coluna `cases.placement` ('principal' default |
'carrossel'), seletor no editor do case (seção Identificação) + selo "Carrossel" na lista do
admin. Na tela /branding: principais = até 6 publicados mais recentes com placement principal;
case no carrossel entra em "Mais projetos" COM LINK pra própria página, junto dos projetos
manuais da tabela `portfolio_projects` (que continuam existindo). Testado localmente contra o
banco (Black Herva foi pro carrossel e voltou) e conferido em produção após o deploy.

**2026-10-06 (tarde) — Vitrine de cases agora é CRONOLÓGICA: mais recente publicado no topo.
✅ NO AR.** Regra do Michel. Implementação: coluna `cases.published_at` + TRIGGER
`trg_cases_published_at` no banco (migration `cases_published_at_ordenacao_cronologica`) —
qualquer caminho que publique (painel, editor, SQL) carimba a data; despublicar e republicar
manda pro topo de novo. `/branding` ordena por `published_at DESC`; lista do admin espelha por
criação e **perdeu as setas de reordenar** (sort_order segue no banco, MORTO — igual ao
precedente do `size` nos rótulos). Backfill preservou a cronologia real. Conferido em produção:
GoMee → Mate Loco → Black Herva (e sim, o GoMee foi publicado hoje pela equipe). As duas skills
de case (design/ e ~/.claude/skills/publicar-case) já refletem a regra.

**2026-10-06 (noite) — Case Locar Mais (REBRANDING): NO AR só com texto (`published=true`, imagens vazias — decisão do Michel: "foco é texto, esqueça imagens").** Linha na
tabela `cases` (id `f0d97a30…`, slug `locar-mais`, `published=false`, service rebranding, sort 3,
categoria "Imobiliário / Fintech / Garantia locatícia", comparativo antes/depois ATIVO). Copy v2
aprovada pelo Michel ("coloca no ar"), tese "do cartão para a casa"; a v1 ele achou pobre — a
diferença foi ler também o Brand Book 2024, o KV 2024 e o roteiro do filme, não só o deck.
Fontes no servidor: `PROJETOS OFF/2023/CLIENTES/LOCAR MAIS/REBRANDING_LOCAR MAIS.pdf` (69 págs.,
todas visuais; idêntico ao de ~/Desktop/_MAM_Agencia/🎨 Identidade Visual/2023) +
`2024/CLIENTES/03 - JOBS ESPECÍFICOS/LOCAR MAIS/` (MANUAL DA MARCA, KV, MATERIAIS OFF) +
`2023/LARISSA/ROTEIRO - LOCAR MAIS.docx`. **Imagens com a equipe** (slots vazios com alt-guia em
`design/case-locar-mais-textos.md`). **Os vídeos existem**: `2023/CLIENTES/LOCAR MAIS/MOTION/
LOCARMAIS_final.mp4` e `REELS_LOCARMAIS_final.mp4`. Depois das imagens: ligar "Publicado" no
painel → entra em /cases/locar-mais e na listagem de /rebranding.
**Ajuste de template (06/10, noite):** os leads de Identidade, Aplicações e Vídeos agora aceitam
vários parágrafos — linha em branco no campo do painel vira `<p>` novo (`LeadParagraphs` em
`cases.$slug.tsx`). Casos antigos sem quebra continuam iguais. Feedback do Michel: a Identidade
estava "muito longa, literal e sem diagramação"; os três leads foram reescritos curtos.

**2026-10-06 (tarde) — O agente de cases virou skill do Claude Code: `/publicar-case`.**
Arquivo em `~/.claude/skills/publicar-case/SKILL.md` (fora do repo, vale em qualquer pasta).
Uso: `/publicar-case <caminho do deck>` → ele lê o deck inteiro (PyMuPDF + leitura visual das
páginas vetorizadas), entrega leitura da marca + copy + JSON num Artifact, **PARA pra aprovação**
e só depois grava na tabela `cases` (novo = rascunho sem imagens; existente = só textos,
imagens preservadas) e registra aqui. Mantém `design/SKILL-agente-publicacao-cases.md` como fonte
das regras: se o template mudar, atualizar os dois.

**2026-10-06 — Agente de Publicação de Cases criado (projeto do Michel no claude.ai).**
A produção de copy de cases foi CENTRALIZADA num agente dedicado. A skill completa dele está
em **`design/SKILL-agente-publicacao-cases.md`**: método de varredura do deck, template fixo
de 7 blocos, fórmulas de título, formato de entrega (leitura + copy + JSON no schema de
`src/lib/case-content.ts`) e os 2 caminhos de publicação (painel /admin ou Claude Code→banco).
Regras duras embutidas: imagens SEMPRE pela equipe (agente entrega só alts como guia),
categoria=segmento, números só do deck, case novo nasce rascunho. Sessões futuras: quando o
Michel trouxer um JSON "do agente de cases", validar contra o schema e gravar na tabela
`cases` (novo → published=false; existente → preservar URLs de imagem).

**2026-10-06 — Case Mate Loco: textos NO AR.** O case já estava publicado com as imagens do
painel e os textos vazios; preenchi TODO o conteúdo textual direto na tabela `cases` (imagens
preservadas) e, como `published=true`, **entrou no ar na hora** em mambrand.com.br/cases/mate-loco
(conferido por curl em produção). Categoria corrigida "Mate" → **"Bebidas / RTDs"** (regra:
categoria = segmento). Leitura da marca + estrutura aplicada + pendências (vídeos, depoimento)
em `design/case-mate-loco-textos.md`. Fonte: decks em ~/Downloads/_Organizado/03_Apresentacoes
(o de 71 slides, 28/06/2025, é o completo — pesquisa Zillenials/RTD, arquétipos, voz; o de 40
"Brand | MAM-2" tem conceito/tagline/tipografia/cores/rotulagem). A marca: RTD de mate + guaraná
+ rum + limão; atributos ancorados nos ingredientes; tagline **BEBA BRASILIDADE**.

**2026-10-06 — Case GoMee: textos APROVADOS e gravados no banco como RASCUNHO.** Linha criada
na tabela `cases` (id `2dae18cc…`, slug `gomee`, `published=false`, service branding, sort 2)
com TODO o conteúdo textual aprovado pelo Michel — hero, desafio, estratégia (3 stats nos
parágrafos + 4 cards), identidade (naming+tipografia no lead), aplicações, tagline na seção
de vídeos e resultado (0→1 / 1 território / +18%). **Imagens ficam com o designer do Michel**
(regra dele: Claude NÃO mexe nas artes do case) — os slots estão vazios com `alt` descritivo
dizendo o que vai em cada um; preencher pelo painel `/admin` → Cases → GoMee. Depois das
imagens: marcar "Publicado" e o case entra em mambrand.com.br/cases/gomee e na listagem da
tela /branding automaticamente (sem deploy). Copy de referência: `design/case-gomee-textos.md`
(a seção Naming virou o lead de Identidade; a Voz/Tagline virou a seção de vídeos; o parágrafo
de fechamento do Resultado ficou de fora — o template não tem esse slot). Fonte: deck
`GoMee - IDV.pdf` (82 págs., `~/Desktop/_MAM_Agencia/🎨 Identidade Visual/2025`).

**2026-10-02 — Audiovisual: upload de vídeo destravado.** O Carlos Fassina (usa o login do
Michel, `contato@mamgestao.com`) não conseguia subir vídeo nenhum. A causa não era o aviso de
50 MB na tela: o bucket `site` aceitava **só `image/*`** e tinha teto de **10 MB**, então todo
MP4 era recusado antes de chegar lá. Corrigido direto no Supabase (plano Pro):
`allowed_mime_types` agora inclui `video/mp4`, `video/quicktime` e `video/webm`, e
`file_size_limit` foi para **150 MB** — o número que ele pediu. Vale desde já, independe de deploy.

O campo **"Prévia no card (segundos)"** foi lido como se cortasse o vídeo em 30s. Ele nunca fez
isso — é só a amostra que roda no card, em loop e sem som. **Comportamento mantido** (decisão do
Michel); só o texto passou a dizer isso com todas as letras. Commit `df0c15e`.

⚠️ **Teto é 150 MB, não meta.** Um vídeo de 30s bem comprimido fica em 5–15 MB. Os arquivos saem
do Supabase a cada visita: vídeo pesado vira conta de banda e página lenta no 4G.

⚠️ **`is_admin()` reconhece um e-mail só** (`contato@mamgestao.com`). Quem for usar o painel com
conta própria não escreve nada — nem no banco nem no storage. Hoje não é problema porque o Carlos
usa o login do Michel; se mudar, a função precisa virar lista.


**2026-10-02 — Leads saíram do site e foram para o gestor.** O painel `/admin` agora é **só
portfólio** (Cases, Carrossel, Audiovisual, Galeria). **Contatos, CRM e Diagnóstico** moram no
gestor: https://gestor.mambrand.com.br → cartão **Comercial**. Os três formulários (`contact`,
`diagnostic-lead`, `alinhamento-lead`) continuam validando aqui, mas gravam no banco do gestor por
`src/lib/gestor-leads.server.ts`, que exige a variável **`GESTOR_LEADS_CHAVE`** (secreta; na Vercel e
no `.env` local). **Sem ela os formulários respondem erro** — configurar na Vercel ANTES do deploy.
As tabelas `contacts` e `diagnostic_leads` do banco do site ficaram sem uso; os 10 leads foram
copiados para o gestor e, conferidos, **as tabelas e a função `save_diagnostic_lead` foram apagadas do
banco do site** (migration `remove_leads_movidos_para_gestor`). Detalhes no STATUS do gestor, seção "Comercial".

**2026-10-02 (tarde) — Rótulos: padrão de 3 formatos + mosaico que se recompõe sozinho. ✅ NO AR.**
Pedido do Michel depois de ver a Black Erva gigante numa faixa só ("ficou uma escaralhada"). Aprovado
por Artifact (https://claude.ai/artifact/5L4ThX2p2FUbJm7x3N16Xc · cópia em `design/aprovados/mosaico-rotulos.html`).
**Substitui a regra "a proporção vem do arquivo"** do bloco abaixo.

- **Só 3 formatos:** deitada 1920×1080, quadrada 1080×1080, em pé 1080×1920 (`src/lib/mosaico.ts`).
- **Corte no upload** (`src/components/admin/CropDialog.tsx`): abre no corte natural (maior recorte,
  centralizado), arrasta/aproxima, gera **JPG 0,85 no tamanho exato**. O arquivo enviado vai para
  `galeria/pecas/originais/` e fica em `images[].original` + `images[].crop` — botão "Recortar" refaz
  sem subir de novo. `images[]` agora é `{url,alt,w,h,f,original,crop}`.
- **Mosaico sem ordem fixa:** `compor()` em `lib/mosaico.ts` monta faixas de altura igual escolhendo
  a combinação de formatos que deixa todas perto da altura-alvo (desktop até 4 por faixa, celular até
  2). Faixa alta pesa 4× mais no custo — é o que impede a peça gigante sozinha. A semente sai dos ids:
  o mesmo conjunto dá sempre o mesmo mosaico; peça nova rediagrama tudo.
- **Saiu do painel o "Peso na página"** (grande/larga). A coluna `size` continua no banco, sem uso.
- Peça antiga sem `f` entra no formato mais próximo da sua medida (a Black Erva já é 16:9).
- Testado no navegador com 15 peças falsas (fetch interceptado, banco intocado): desktop 1345px →
  faixas de 388–447px; celular 375px → 135–202px, sem rolagem lateral.

**2026-10-02 — Rótulos: a peça ganhou ficha e carrossel. ⚠️ BANCO JÁ MIGRADO, CÓDIGO NÃO DEPLOYADO.**
Pedido do time: tipo do material em destaque, cliente menor, legenda curta e carrossel por peça
(mini-portfólio). Aprovado por Artifact: https://claude.ai/artifact/Q1D5HqRxeDeZ8Zo8uVzAYq

**A correção que o primeiro upload real ensinou.** O Michel subiu um mockup 16:9 (3467×1950) e a
tela cortou a arte: o mosaico impunha bloco quase quadrado + `object-cover`. Agora **a proporção
vem do arquivo** — `images[].w/h` são lidos no upload e viram o `aspect-ratio` do card, com
`object-contain`. Imagem deitada entra deitada; nada é cortado. Medido: moldura 1.778 = imagem
1.778, sem barra.

**Layout:** saiu o mosaico de blocos encaixados, entrou **ritmo por faixas** (`compor()` em
`rotulos-e-embalagens.tsx`): peça `grande` abre faixa inteira, `larga` divide 7/5, normais vão de
três em três. Motivo: com a ficha FORA da imagem — exigência do Michel, porque hover não existe no
celular e é de lá que vem quase todo o tráfego — a altura vira livre, e só a composição por faixa
aguenta isso sem desalinhar.

**Banco:** `gallery_pieces` ganhou `kind`, `caption`, `images` (jsonb `[{url,alt,w,h}]`) e **perdeu
`image_url` e `alt`** (migration `gallery_pieces_ficha_e_carrossel`). A peça que já existia foi
migrada, não recriada.

🔴 **PRODUÇÃO ESTÁ DESENCONTRADA ATÉ O DEPLOY.** O código no ar ainda pede `image_url`, que não
existe mais — a API responde 42703, a página pública cai no estado vazio e o painel mostra as peças
sem imagem. Não quebra, mas só normaliza quando este código subir.

**Painel:** tipo é **lista fechada** (`TIPOS` em `admin/galeria.tsx`) para o site não acumular
"rótulo/Rótulo/ROTULO"; para somar um tipo, incluir no array. Publicar exige imagem + tipo.

**Pendências:**
- [ ] Deploy (aguarda o "pode subir").
- [ ] A peça da Black Erva está **despublicada** (o Michel tirou do ar ao ver o corte) e com uma
      **legenda rascunhada por mim** — ele revisa e religa o interruptor.
- [ ] Converter PNG → JPG no upload: o primeiro arquivo tem 920 KB; em JPG daria ~120 KB.
- [ ] Mais material: só 1 peça cadastrada até agora.

**2026-08-17 — nova página `/audiovisual` + aba no painel.** Portfólio de vídeo, administrável.
Está **pronta e testada em local, NÃO deployada** (aguarda o "pode subir" do Michel). Ver a seção
**"Audiovisual"** mais abaixo. Pendente de decisão do Michel: **como o card toca** (os 4 primeiros
em autoplay + hover no resto × todos tocando com prévia de 4s). Hoje o card é capa parada e abre
no clique — o campo `preview_seconds` já existe no banco esperando essa decisão.

**2026-08-10 — começou a Fase 2 (LANDING PAGES).** Primeira LP construída: **`/alinhamento`** — captura de
lead do produto de ticket alto (R$ 10.000). Está **pronta e testada em local, NÃO deployada** (aguarda o
"pode subir" do Michel). Ver a seção **"LP Alinhamento de Marca"** mais abaixo antes de mexer nela.

**Fase anterior: Bloco 2 — Google Ads.** Estado:
- ✅ **Site + SEO 100%** no ar (mambrand.com.br). **GA4 medindo** (G-BSFQ9JTVPQ), `generate_lead` dispara no form. **GA4↔Ads vinculado.**
- ✅ **Conta Ads 707-107-4993** em **Modo Especialista** (nome na conta = "MAM Publicidade"). Tem **GBP**: MAM Publicidade, Av. Guaiapó 2577, Maringá.
- ✅ **4 campanhas de Pesquisa PUBLICADAS e PAUSADAS** (R$ 0/dia, nada gasta): **S_Marca_BR3** (R$6/dia, Brasil, →home) · **S_Branding_PR** (R$20, PR, →/branding) · **S_Rebranding_PR** (R$15, PR, →/rebranding) · **S_Diagnostico_PR** (R$15, PR, →/ciclo-de-marca). Padrão: Search-only, Maximizar cliques + teto CPC (marca R$3, resto R$6), IA Max off, keywords frase/exata, RSA 5 títulos+2 descrições, conversão generate_lead herdada.

**ATUALIZAÇÃO 2026-07-27 (sessão Claude+Michel): MEDIÇÃO 100% FECHADA ✅**
- ✅ **CARTÃO resolvido** — Mastercard ••••9083 é a forma de pagamento PRINCIPAL, sem erro; as 2 Visas problemáticas (0227 recusada / 2001 inutilizável) foram excluídas pelo Michel.
- ✅ **`generate_lead` = evento-chave no GA4** (trava do Google liberou; estrela marcada em Admin→Eventos).
- ✅ **Conversão importada no Ads**: "Enviar formulário de lead → MAM GESTÃO (web) generate_lead", marcada Principal. Sugestões lead_form/form_submit IGNORADAS de propósito (evitar contagem dupla).
- ✅ **`ADS_ID` preenchido**: `AW-18328861802` (tag "MAM Publicidade", + GT-KV5FFJTC) em `src/lib/tracking.ts`, no ar — gtag agora configura GA4 + AW (remarketing automático). Commit `b61f21e`.

**🔴 PENDÊNCIAS DO MICHEL (bloqueiam ATIVAR, não montar):**
1. **Crédito R$ 880** — apareceu "não disponível"; conferir em Faturamento → Promoções / suporte Google.
2. **Verificação do anunciante** (documentos) — escolher razão social (PF Michel × CNPJ MAM) e enviar docs.
- ⚠️ O Google dispara **reauth de identidade** (login/2FA) a cada ação sensível no Ads — só o Michel conclui.

**➡️ PRÓXIMO GRANDE BLOCO = LANDING PAGES (Fase 2).** As demais campanhas (logo/identidade, sites, rótulo/embalagem, consultoria de mkt, audiovisual, verticais, + SP/SC) **NÃO foram criadas** de propósito — precisam de **LPs de conversão dedicadas** antes (senão clique cai na página errada). **Começar pela LP Diagnóstico/Ciclo de Marca** (oferta-âncora). Precisa do Michel: perguntas de qualificação do form + conteúdo/cases (ou eu rascunho). Infra da LP: template de conversão + form c/ qualificação e captura de GCLID + notificação e-mail + WhatsApp tracking.

**Entregáveis (Artifacts):** doc estratégico v1.1 completo → https://claude.ai/code/artifact/a61098e6-7783-494c-952d-d4c35ea519d5 · backlog de execução → https://claude.ai/code/artifact/15203b2d-5278-455a-a05f-8fb5b6f9857a · doc Word v1.1 em `~/Desktop/Projeto_Google_Ads_MAM_Brand_v1.1.docx`. Escopo aprovado: **robusto** (portfólio completo + LPs, geo PR>SP>SC, verba inicial = crédito R$880).

---

**Marca:** é **MAM Brand** (NÃO "Branding"). Site no ar em **https://mambrand.com.br** (domínio próprio + SSL). "branding" só sobrevive como nome do *serviço* (`/branding`).

**Fase concluída → SEO on-page 100% completo e no ar.** Feito nesta sessão:
- **Domínio conectado** (DNS na HostGator/cPanel → Vercel). ⚠️ **NUNCA tocar em MX/SPF/DKIM** (e-mail Titan). Site = apex A `216.198.79.1` + `www` CNAME `cname.vercel-dns.com` (redirect 308 → apex).
- **URLs limpas** de intenção: `/branding` `/rebranding` `/ciclo-de-marca` (sem `/servicos/`, sem redirect duplicado).
- **SEO técnico:** sitemap dinâmico (`src/routes/sitemap[.]xml.ts`), robots com `Sitemap:` + `Disallow /admin`, **canonical** por rota (global via `useRouterState` no `__root`), **Open Graph completo** incl. imagem `public/og-cover.jpg` (1200×630), **JSON-LD** em `src/lib/seo.ts` (Organization + WebSite + ProfessionalService **Maringá-PR** + Service por página + BreadcrumbList nos cases). H1 auditado (ok). Títulos/descrições com keyword comercial.
- **Contato real:** e-mail `contato@mambrand.com.br`, WhatsApp `44988085474` (wa.me/5544988085474), Maringá-PR, redes (IG/LinkedIn/YouTube em `sameAs`). Módulo `src/lib/seo.ts` centraliza.
- **GA4 + conversão medindo:** conta **MAM GESTÃO**, fluxo Web, **Measurement ID `G-BSFQ9JTVPQ`** (em `src/lib/tracking.ts`). gtag no `__root`. Evento **`generate_lead`** dispara no envio real do form (home + serviço) — **CONFIRMADO no Tempo Real do GA4**.
- **Search Console:** propriedade `https://mambrand.com.br` **verificada** (auto, via tag GA4) + **sitemap enviado** (Processado, 9 páginas).
- **Limpeza do domínio:** o domínio tinha histórico de site WordPress/spam (13k+ páginas). Removi os 7 sitemaps velhos do GSC + submeti remoções de prefixo (`/vendor/`, `/wp-content/`, `/serpihan-debu/`). URLs velhas dão 404 → Google desindexa ao longo de semanas.

**Pendências pequenas (não bloqueiam):**
- [ ] Monitorar em GSC → Páginas a queda do spam ao longo das semanas.
- [ ] Ciclo de Marca ainda tem portfólio placeholder ("Cliente 0X") — o Michel edita.

**✅ CAMPANHAS MONTADAS E PAUSADAS (2026-07-17).** Conta **707-107-4993** (nome comercial na conta = "MAM Publicidade") migrada para **Modo Especialista** (Brasil · GMT-3 Brasília · BRL). Billing cadastrado, MAS há erro persistente **"Nova forma de pagamento exigida — não é possível efetuar a cobrança"** (o cartão não passa) → **RESOLVER em Faturamento antes de qualquer ativação** (as campanhas nem veiculam enquanto isso). Também: **crédito R$ 880** apareceu como "não disponível" numa tela (conferir/acionar suporte), **verificação do anunciante** pendente (documentos), e o Google dispara reauth de identidade a cada ação sensível (só o Michel conclui — login/2FA). **4 campanhas de Pesquisa publicadas e PAUSADAS** (Total conta R$ 0/dia): **S_Marca_BR3** (R$6/dia, geo Brasil, →home, defesa de marca só frase/exata p/ colisão MAM×museu) · **S_Branding_PR** (R$20/dia, Paraná, →/branding) · **S_Rebranding_PR** (R$15/dia, Paraná, →/rebranding) · **S_Diagnostico_PR** (R$15/dia, Paraná, →/ciclo-de-marca). Todas: Rede de Pesquisa apenas (Display/Parceiros off), Maximizar cliques c/ teto CPC (marca R$3, resto R$6), IA Max off, keywords frase/exata, RSA 5 títulos+2 descrições no tom "estratégia antes de estética / +13 anos / Maringá-PR", conversão generate_lead herdada da conta (meta "Enviar formulários de lead"). **Faltam (Fase 2, precisam das LPs):** campanhas de logo/identidade, sites, rótulo, consultoria-mkt, audiovisual, verticais, + SP/SC. **Pra ATIVAR:** billing OK + verificação do anunciante + generate_lead como evento-chave (trava Google) importado no Ads + "pode ativar" do Michel.

**➡️ FASE ANTERIOR (Bloco 2) — setup Google Ads.** Conta Ads: **707-107-4993** ("Conta do Google Ads", sob o login contato@mamgestao.com). Progresso desta sessão (2026-07-17):
- ✅ **GA4 ↔ Google Ads VINCULADOS** (feito no lado do GA4: Admin → Vínculos de produtos → Contas vinculadas do Google Ads → Vincular → conta 707-107-4993). Auto-tagging (codificação automática, modo recomendado), publicidade personalizada e acesso do Ads aos recursos GA = **ativos**. "VINCULAÇÃO CRIADA" — pode levar 24h p/ exibir dados.
- ⏳ **Marcar `generate_lead` como evento-chave** — **BLOQUEADO pela trava do Google**: o evento dispara (confirmado no Tempo Real) mas ainda NÃO caiu em GA4 → Admin → Exibição de dados → Eventos → aba "Eventos recentes" (só aparecem first_visit/page_view/scroll/session_start/user_engagement). Esta propriedade usa a UI antiga de Eventos (sem opção de criar evento-chave por nome) → só dá pra clicar na estrela **depois** que o evento aparecer (24-48h). É 1 clique.
- ⏳ **Importar a conversão no Ads** — depende do passo acima: o Ads importa conversões a partir dos *eventos-chave* do GA4. Assim que `generate_lead` virar evento-chave, importar no Ads e marcar como "Principal".
- ⏳ **Preencher `ADS_ID` (AW-XXXXXXXXX)** em `src/lib/tracking.ts` (const existe, vazia) — o AW- sai da configuração da tag/conversão no Ads (fazer junto do passo de importação).
- ✅ **Modelo completo da campanha PRONTO para revisão** (Artifact): https://claude.ai/code/artifact/f5d80175-2db3-450d-ad01-431122483182 — 2 campanhas (Serviços c/ 3 grupos por intenção Branding→/branding, Rebranding→/rebranding, Diagnóstico/Ciclo→/ciclo-de-marca; + Marca/defesa só frase-exata por causa da colisão "MAM"×Museu de Arte Moderna), ~30 keywords phrase/exact, negativas agrupadas (informacional/emprego/museu/off-target), RSAs por grupo (tom "estratégia antes de estética / +13 anos / Maringá-PR"), extensões (5 sitelinks p/ URLs limpas, 5 callouts, snippet Serviços, call (44)98808-5474, GBP), Search-only, AI Max off, Max cliques c/ teto CPC → tCPA depois. **Decisões pendentes do Michel:** geo (recomendo PR inteiro — branding tem volume baixo), orçamento (R$40 serviços + R$6 marca/dia), teto CPC (R$6), cupom (valor?), GBP (existe?).
- **Montar no Ads = PAUSADA**, só depois da revisão + medição fechada. **Nunca ligar spend sem "pode ativar"; não digitar cartão/billing** (é o Michel).
- Referência: playbook "lancamento-cliente" (framework Korthex: SEO + form Web3Forms + rastreamento) — reaproveitado, valores trocados p/ MAM.

**🎯 DECISÃO DE ESCOPO (2026-07-17):** vamos no **robusto** — portfólio COMPLETO de serviços (não só os 4 premium do site: inclui logo/identidade, sites, rotulagem/embalagem, produtos, planejamento, consultoria de mkt, audiovisual), **com landing pages de conversão dedicadas** (o site institucional NÃO é boa LP p/ mídia paga), geo **PR > SP > SC** (evolução do "Maringá+região"), venda high-ticket/consultiva → foco em lead qualificado + conversão offline via GCLID, não CPL isolado. Verba inicial = **crédito de R$ 880** ("gaste 880 ganhe 880", confirmar no pagamento). O Michel trouxe um **doc estratégico v1.0** robusto (em `~/Desktop/Projeto_Google_Ads_MAM_Brand.docx`) — adotado como plano-mãe, com 2 correções: (a) o diagnóstico de medição dele está DESATUALIZADO (dizia "GA4 sem fluxo / vínculo inexistente" — na real GA4 mede, generate_lead dispara e o vínculo foi feito hoje → Fase 1 dele já ~70% pronta); (b) manter `generate_lead` como conversão principal (já medindo), não recriar como envio_formulario/solicitar_diagnostico.

**📋 PLANO DE EXECUÇÃO (backlog completo, Artifact):** https://claude.ai/code/artifact/15203b2d-5278-455a-a05f-8fb5b6f9857a — fases: **0** fechar medição (evento-chave⏳trava, importar conversão, AW-→ADS_ID, modo especialista, cadastro/crédito=Michel) · **1** LANDING PAGES (template de conversão + form c/ qualificação e captura de GCLID + notificação e-mail + WhatsApp tracking + LGPD; LPs Fase 1 = Diagnóstico/Ciclo, Branding, Logo-Identidade, Sites; Fase 2 = Rebranding, Rotulagem, Consultoria-mkt, Audiovisual) · **2** campanhas PR pausadas (S_Marca/S_Branding_PR/S_Logo-IdentidadeVisual_PR/S_Sites_PR/S_Consultoria_PR + negativas + RSAs + extensões) · **3** QA ponta-a-ponta + "pode ativar" + aplicar crédito · **4** SP/SC, verticais, remarketing, PMax, conversões offline. **Modelo tático das campanhas premium (Artifact anterior):** https://claude.ai/code/artifact/f5d80175-2db3-450d-ad01-431122483182 (fatia de go-live PR). **Inputs pendentes do Michel:** confirmar 4 serviços do go-live · perguntas de qualificação do form · conteúdo/prova pras LPs (cases, segmentos, depoimentos) · Google Business Profile existe? · verba/dia. **Nota:** LPs "populares" (criar logo/fazer site) SÓ vão ao ar com a LP dedicada pronta — senão o clique cai em página errada e queima verba (dependência acoplada).

**Como trabalhar:** posso dirigir o Chrome logado do Michel (Vercel/HostGator/GA4/GSC/Ads) — mas **não digito senha nem cartão**, e **campos de DNS o classificador bloqueia** (o Michel digita). Michel não é programador: explicar simples. Sessões paralelas no repo: checkpoint antes de mexer, commitar só arquivos próprios; push=deploy só com aval.
---

## Endereços
- **Produção:** https://mambrand.com.br (domínio próprio, no ar) — também acessível por https://sitemambrand.vercel.app
- **Domínio final:** **mambrand.com.br** — ✅ CONECTADO em 2026-07-16 (apex A → Vercel `216.198.79.1`; `www` → CNAME `cname.vercel-dns.com` com redirect 308 → apex; SSL emitido pela Vercel). E-mail Titan (MX titan.email) intacto na HostGator. DNS gerenciado no cPanel da HostGator (NS ns1002/ns1003.hostgator.com.br).
- **Repositório local:** `~/Desktop/_MAM_Agencia/MAM-site-limpo` (fonte da verdade) — a pasta foi movida
  para dentro de `_MAM_Agencia` na reorganização do Desktop; o `launch.json` global já aponta pro caminho novo.
- **GitHub:** github.com/michelmarcolinomam/sitemambrand — push na `main` = deploy automático na Vercel
- **Painel admin:** `/admin` — login com `contato@mamgestao.com`

## Banco de dados (Supabase)
- **Projeto:** `mam-site` (ref `uelrxokvxiqgjdlwhkzw`), sa-east-1 — **separado** do banco do sistema de gestão (`gestor-mam`).
- **Tabelas:** `cases` (portfólio + página completa em `content` jsonb), `portfolio_projects` (carrossel), `contacts` (formulário). `cases` e `portfolio_projects` têm a coluna **`service`** (`branding` / `rebranding`, default `branding`) que separa o portfólio de cada tela de serviço.
- **Storage:** bucket público `site` (imagens dos cases). Leitura pública por URL; escrita só do admin.
- **Segurança (RLS):** público só lê o que está `published`; escrita/uploads só para `contato@mamgestao.com` (função `public.is_admin()`).
- **Env vars:** `.env` local já configurado. **Na Vercel, configurar** `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` (valores no `.env`). O `SUPABASE_SERVICE_ROLE_KEY` **não é mais necessário**.

## Páginas

| Página | Rota | Status |
|---|---|---|
| Home | `src/routes/index.tsx` | ✅ No ar |
| Estúdio | `src/routes/estudio.tsx` | ✅ No ar |
| Sobre | `src/routes/sobre.tsx` | ✅ No ar |
| Diário | `src/routes/diario.tsx` | ✅ No ar |
| Serviços / Branding | `src/routes/servicos.branding.tsx` | ✅ No ar — portfólio (destaques + carrossel) vem do banco |
| **Serviços / Rebranding** | `src/routes/servicos.rebranding.tsx` → `/servicos/rebranding` | ✅ No ar (2026-07-13) — reusa os componentes do branding; portfólio da **mesma base** do banco |
| **Serviços / Ciclo de Marca** | `src/routes/servicos.ciclo-de-marca.tsx` → `/servicos/ciclo-de-marca` | 🟡 Criada (2026-07-13) — acessível por URL, **ainda não linkada**. Portfólio é lista editorial **estática** (não puxa do banco — por decisão) |
| **Cases (dinâmico)** | `src/routes/cases.$slug.tsx` → `/cases/[slug]` | ✅ No ar — template único alimentado pelo banco. Agora com bloco opcional "Antes/Depois" (rebranding) |
| **Case Ranken** | `/cases/ranken` | ✅ Publicado (2026-07-13) com **imagens fictícias (picsum)** — trocar pelas reais no painel |
| **LP Alinhamento de Marca** | `src/routes/alinhamento.tsx` → `/alinhamento` | 🟡 Pronta local (2026-08-10) — **não deployada**. LP de captura p/ tráfego pago. Ver seção própria abaixo |
| **Audiovisual** | `src/routes/audiovisual.tsx` → `/audiovisual` | 🟡 Pronta local (2026-08-17) — **não deployada**. Portfólio de vídeo administrável. Ver seção própria abaixo |
| **Rótulos e Embalagens** | `src/routes/rotulos-e-embalagens.tsx` → `/rotulos-e-embalagens` | ✅ No ar — 3 formatos fixos + mosaico que se recompõe (2026-10-02). Ver ponto de retomada |
| **Painel admin** | `src/routes/admin/*` → `/admin` | ✅ Funcionando (2026-07-13) |

## Home — nova linguagem (dores do mercado) (2026-12-25)

O Michel está reescrevendo a home para falar das dores do mercado. Feito por etapas, cada uma com
proposta aprovada antes do código (prévia: https://mam-hero-previa.vercel.app).

- [x] **Hero** (`Hero.tsx`): frase "Marca não é o que você diz que é, / é o que o seu cliente diz que é."
  (2ª metade sempre em linha própria, itálico cinza) + crédito pequeno "Adaptado de Marty Neumeier,
  The Brand Gap" + texto curto no canto (o gap que impede o crescimento · 13 anos). O hero fica ENXUTO:
  o Michel recusou colocar as dores dentro dele.
- [x] **Seção 02 "Os sinais"** (`Problema.tsx`, âncora `#problema` mantida): substitui "A tese".
  "O gap aparece em três sinais": desconto para vender · cliente não lembra · bons profissionais não ficam.
  Item "Tese" virou "Sinais" no menu (Navbar) e no rodapé.
- [x] **No ar em mambrand.com.br desde 25/12/2026** (commit `066180a`, com o ok do Michel).
- [ ] **Seção 02 — "Brand Gap"** (25/12): MESMO layout de antes (título à esquerda, lista à direita); só a
  redação mudou. Título **Brand Gap** + frase em itálico "20 anos de trajetória condensados em um
  diagnóstico de inteligência de mercado." · parágrafo com o resumo do produto · os três sinais com título
  sintético + texto desdobrado em 2ª pessoa (Baixa performance comercial · Baixa fidelidade do cliente ·
  Baixa retenção de talentos) · link **"Conheça o Brand Gap"** abaixo do texto da ESQUERDA no computador
  (no celular desce para o fim da lista), por enquanto apontando para `#contato` — TROCAR para a LP do Brand Gap quando ela
  estiver no ar no site. Commitado localmente; subir com o ok do Michel.
  **Não fazer:** ele recusou com força levar a ponte, o bloco escuro ou qualquer peça visual da LP para a
  home ("aquilo é para dentro da landing page"). Na home o Brand Gap é só texto, no desenho que já existe.
  Pendente: hero diz "mais de 13 anos" (a MAM) e a seção "20 anos" (trajetória do Michel).
  Também commitado localmente (25/12): seção 02 com fundo cinza claro `#f5f5f5`; hero SEM a linha
  "MAM Brand — Inteligência estratégica para marcas" (o Michel mandou tirar). Botão do hero virou
  "Fale com a gente" (só o texto; segue apontando para `#contato` — a ida ao WhatsApp + CRM é etapa futura,
  roteiro em `design/BRIEFING-CRM-WHATSAPP.md`). Seção 02 SEM a linha "02 — Os sinais" (ele mandou tirar).
  Seção "07 — Cases narrados" (`Projetos.tsx`, "Decisões antes de entregáveis") REMOVIDA da home, do menu
  e do rodapé a pedido dele; o arquivo foi apagado (está no histórico do git). "Histórias" segue como 07.
  **Ordem nova da home (25/12, pedido dele):** Hero · Brand Gap (sem número) · **03 Repertório** (subiu da 06)
  · 04 Ciclo de Marca · 05 Serviços · 06 Observando · 07 Histórias · 08 Contato. Atalhos do menu e do rodapé
  na mesma ordem. Depois ele mandou tirar também a linha "03 — Repertório — Seis projetos": Brand Gap e
  Repertório ficam SEM número/kicker; a numeração visível começa no 04 (Ciclo). Título do Repertório
  passou de "Decisões que viraram forma." para **"Alguns projetos em destaque."** (ditado por ele).
  **Ordem atual (25/12):** Hero · Brand Gap · Repertório · **04 Serviços** (subiu) · 05 Ciclo de Marca ·
  06 Observando · 07 Histórias · 08 Contato. Serviços também ficou SEM a linha "04 — Como ajudamos"
  (ele mandou tirar): a numeração visível começa no 05 (Ciclo).
  Carrossel "Alguns projetos em destaque": as SETAS saíram de baixo e foram para as laterais da imagem, no meio
  da altura, centradas na borda do projeto em foco (no celular, por dentro da imagem). O contador "01 / 06" também
  saiu (ele mandou remover); abaixo do carrossel ficou só um respiro. A linha fina entre o carrossel e
  a seção de Serviços (o `border-t` de `Services.tsx`) também saiu, a pedido dele. Ao lado do título
  "Alguns projetos em destaque." entrou o link **"Mais projetos →"**, que leva para `/branding` (pedido dele).
  **Serviços (25/12, pedido dele):** saíram "Consulting" e "Ciclo de Marca"; a lista ficou com TRÊS:
  01 Brand Gap (sem página ainda → "Saber mais" vai para `#contato`) · 02 Branding · 03 Rebranding.
  Título passou a "Três frentes, uma única lógica: decidir antes de executar." Os três links dizem "Saber mais".
  **Ordem atual (25/12, última):** Hero · Brand Gap · Projetos em destaque · Serviços · **05 Observando** (subiu)
  · 06 Ciclo de Marca · 07 Histórias · 08 Contato. Em "13 anos observando marcas" o bloco das três frases entre aspas
  (01–03, inclusive "Marca não é o que a empresa diz que é…", que repetia o hero) foi REMOVIDO a pedido dele.
  **Espaço para VÍDEO vertical (1080×1920, 9:16)** em "13 anos observando marcas": texto à esquerda, moldura do
  vídeo à direita (no celular, abaixo do texto). Hoje é só a moldura reservada (`VIDEO_SRC = null` em
  `Observando.tsx`). ⚠️ NÃO subir a home com a moldura vazia: ou o Michel manda o vídeo (salvar em
  `public/videos/` e apontar `VIDEO_SRC`), ou esconder a moldura antes do deploy.
  A linha "05 — 13 anos observando marcas" também saiu (pedido dele). Linhas numeradas que restam na home:
  06 Ciclo · 07 Histórias · 08 Contato. Fundo dessa seção passou de menta para o cinza claro `#f5f5f5`
  (o mesmo do Brand Gap); título com "teoria" no lugar de "metodologia"; os dois parágrafos reescritos na voz
  de quem participou dos projetos ("Ajudamos… reorganizamos… trabalhamos ao lado… participamos").
  Ciclo de Marca também ficou SEM a linha "06 — Metodologia proprietária" (pedido dele). Restam numeradas só
  "07 — Histórias" e "08 — Próximo passo". Abaixo do parágrafo do Ciclo entrou o link **"Faça seu Diagnóstico →"**,
  que leva para `/diagnostico-lead`. "Histórias" também ficou SEM a linha "07 — Histórias" (pedido dele); a única
  linha "08 — Próximo passo" do contato saiu em seguida. **A home não tem mais NENHUMA linha numerada
  (kicker) — não recolocar.** O componente `SectionKicker` continua existindo para as outras páginas.
  **Menu aberto (hambúrguer) alinhado à home nova:** botão "Agendar Diagnóstico" → "Fale com a gente";
  atalhos "Sinais" → "Brand Gap" e "Repertório" → "Projetos" (menu e rodapé); rótulos pequenos (Serviços,
  Navegar, Nesta página, Contato, Menu, Fechar) saíram da fonte mono e foram para a sans, como ele prefere.
  **"Brand Gap" entrou como 1º item da lista de Serviços do menu aberto** (pedido dele); sem página ainda,
  leva à seção dele na home (`#problema`) — trocar pelo endereço da LP quando ela for publicada.
  O item "Sobre" do menu (barra de cima e menu aberto) passou a se chamar **"A MAM"**; o endereço segue `/sobre`.
  **Barra do topo (computador), versão final de 25/12:** A MAM · Brand Gap · Branding · Rebranding + hambúrguer.
  Ciclo, Estúdio e Rótulos e Embalagens saíram da barra a pedido dele e continuam no menu aberto (Serviços).
  O Brand Gap leva à seção da home (`#problema`) até a LP existir.
  **Rodapé · Navegar:** Brand Gap · Projetos · Serviços · Ciclo de Marca · Estúdio (`/audiovisual`) · Rótulos e
  Embalagens. Os quatro primeiros são seções da home e agora vão pelo roteador (`<Link to="/" hash="…">`), então
  funcionam de qualquer página (antes eram `#…` soltos e só funcionavam na home). Atenção: abrir a home já com
  `#seção` no endereço (carga completa) NÃO rola até a seção — nem em produção; só a navegação interna rola.
  ✅ **HOME APROVADA pelo Michel em 25/12/2026** ("agora sim temos uma home correta, aprovado"), no estado do
  commit `e5402a5`. **PUBLICADA em mambrand.com.br no mesmo dia**, com a moldura do vídeo visível e vazia por
  decisão dele ("pode deixar com a moldura sim"). Pendências: (1) o arquivo do vídeo 1080×1920; (2) LP do Brand
  Gap no ar, para trocar o destino de "Conheça o Brand Gap", do "Saber mais" e dos itens Brand Gap do menu;
  (3) botão "Fale com a gente" → WhatsApp + CRM (roteiro em `design/BRIEFING-CRM-WHATSAPP.md`);
  (4) hero "mais de 13 anos" × seção "20 anos"; (5) projetos e histórias ainda com clientes fictícios.

### SEO da home atualizado (25/12)
- Título da home: "MAM Brand | Assessoria estratégica de branding em Maringá".
- Descrição e prévia de link da home: falam da dor (marca diz uma coisa, cliente entende outra) e do Brand Gap.
- Ficha da empresa (JSON-LD, `SITE_DESCRIPTION` em `src/lib/seo.ts`) e descrição-padrão do `__root.tsx`: "Assessoria estratégica de branding…" no lugar de "Consultoria especializada…".
- Não mexido: o texto visível do rodapé ainda diz "Consultoria especializada…" (`Footer.tsx`).

### LP do Brand Gap no ar em `/brand-gap` (25/12)
O Michel mandou subir a proposta 1 como está ("depois eu vou alterando", vai anunciar no Google).
- **Página:** `src/routes/brand-gap.ts` serve `design/aprovados/brand-gap.html` (mesmo esquema da LP do diagnóstico).
  Esse HTML é GERADO, não editar à mão. Fluxo para alterar: editar `~/Desktop/_MAM_Agencia/Brand-Gap/lp/lp-corpo.html`
  ou `lp.css` → `python3 build_lp.py` → `python3 para_o_site.py` → build e deploy do site.
  Fontes, logos e foto saíram de dentro do HTML e ficam em `public/brand-gap/` (a página caiu de 800 KB para 78 KB).
- **Formulário:** `src/routes/api/public/brand-gap-lead.ts` → gestor (Comercial). O gestor só aceita os tipos
  contato/diagnostico/alinhamento, então o Brand Gap entra como `alinhamento`, com "[Brand Gap]" no começo da mensagem
  e `landing_url` = /brand-gap. No CRM aparece com a etiqueta "Alinhamento" até os rótulos do gestor serem trocados
  (`components/ComCrm.js`, `lib/comercial.js` em `~/Documents/gestor-mam`).
- **Medição:** GA4 `G-BSFQ9JTVPQ` e pixel do Meta (os mesmos da LP do diagnóstico); evento `generate_lead` (Google) e
  `Lead` (Meta) no envio; gclid e UTMs vão junto com o contato. A etiqueta do Google Ads (`AW-18328861802`, o mesmo
  `ADS_ID` de `src/lib/tracking.ts`) está no cabeçalho desde 25/12, para remarketing; a conversão que otimiza o lance
  segue sendo o `generate_lead` importado do GA4.
- **Camada 4:** "Lojistas" virou "Parceiros" na página (25/12, ok do Michel); "Lojistas" era do Paraná Moda Park.
- **Links do site:** "Conheça o Brand Gap" (home), "Saber mais" do Brand Gap, barra do topo, menu aberto (Serviços)
  e rodapé levam a `/brand-gap` (`<a href>` comum: a LP é servida pelo servidor, fora do roteador).
  O atalho "Brand Gap" da lista de seções da home, no menu aberto, continua indo para a seção da home.
- **Busca:** título, descrição, canônico e prévia de link próprios; entrada no sitemap.
- **Pendências:** logo da Liz (ainda em letra) · rótulo "Brand Gap" no gestor ·
  a LP de agosto (`/alinhamento`, arquivos soltos de outra sessão, nunca publicada) ficou de fora.

## Rótulos e Embalagens — `/rotulos-e-embalagens` + `/admin/galeria`

Ver o ponto de retomada no topo (2026-08-18). O modelo antigo de projeto + conjunto de imagens
foi substituído pelo mosaico de peças soltas; a descrição aqui ficou obsoleta e foi removida para
não confundir quem retomar.

## Audiovisual — `/audiovisual` + `/admin/audiovisual` (2026-08-17)

Portfólio de vídeo do estúdio: grade de peças verticais (9:16) e horizontais (16:9), com esteira de
capas em movimento no topo e fechamento em contato **direto por WhatsApp — sem formulário**
(decisão do Michel). Estrutura visual aprovada por Artifact antes de virar código.

**Banco — tabela `videos`** (migration `create_videos_table`). Campos: `client`, `objective`,
`channel`, `format` (`vertical`|`horizontal`), `duration`, `video_url`, `youtube_id`, `cover_url`,
`cover_alt`, `preview_seconds`, `section` (`conteudo`|`filme`), `published`, `sort_order`.
RLS igual a `cases`/`portfolio_projects`: público lê só o publicado, escrita só do admin.

**Hospedagem do vídeo — decisão do Michel (2026-08-17): arquivo direto, não YouTube.** O vídeo vive
no bucket `site` (pasta `audiovisual/`), porque o autoplay mudo no card exige o arquivo — com iframe
do YouTube não dá, e 12 players na mesma página derrubam a performance. `youtube_id` fica no banco
como **plano B**: se a banda do Supabase pesar, basta preencher e o vídeo completo passa a vir de lá,
sem refazer a tela.

**Comprimir antes de subir.** Upload limitado a 50 MB; os originais têm 40–90 MB. O `avconvert`
(nativo do macOS, sem instalar nada) resolve — e também corta trecho:
`avconvert --preset Preset960x540 --source ORIGINAL.mp4 --output web.mp4` (32 MB → 4 MB).

**Pendências:**
- [ ] **Decidir como o card toca** — 4 primeiros em autoplay + hover no resto (recomendado, ~10 MB por
      visita) × todos tocando com prévia de 4s (~35 MB). Medido: 8s de prévia = 2,5 MB. Hoje o card é
      capa parada e abre no clique.
- [ ] Cadastrar as peças (material mapeado: Canan Home, Box Tobaco, Vaso In Casa, Black Erva, os 5 do
      Diagnóstico e o AD de tráfego). Textos de "objetivo" precisam da revisão do Michel.
- [ ] Confirmar autorização dos clientes para exibir as peças no portfólio.
- [ ] Dois arquivos sem dono identificado: `FINAL_RECON.mp4` e `MICHEL MARCOLINO - 03.mp4`.
- [ ] Linkar `/audiovisual` no menu do site (hoje só entra por URL e pelo sitemap).

## LP "Alinhamento de Marca" — `/alinhamento` (2026-08-10)

**O que é:** landing page de captura de lead para o produto de consultoria de ticket alto (R$ 10.000).
Tráfego **frio**, vindo de vídeos curtos. Objetivo = **conversa**, não venda no clique. Preço **não** aparece
na página (decisão do Michel). **Pronta e testada em local — ainda não commitada nem deployada.**

**A tese, em uma linha:** a distância entre o que a marca quer significar e o que o mercado percebe
(*Brand Gap*) nasce nas 4 camadas que traduzem a marca de dentro pra fora — donos → alta liderança →
equipe → lojistas/parceiros — medidas pela mesma régua de 8 dimensões.

**Estrutura (7 blocos, nessa ordem):** herói (dor) · sintomas em seção near-black · o conceito + desenho
da lacuna · as 4 camadas · o que você recebe + Placar visual · quem conduz · formulário.
A metodologia entra em **dose mínima** — a apresentação original tem 43 slides e é para reunião ao vivo,
não para página rolável. **Não transformar a LP em resumo do deck.**

**Arquivos:**
- `src/lib/alinhamento.ts` — **configuração central**: SLUG, NOME, PRODUCT_KEY, LEAD_LABEL, PRAZO.
  **Renomear produto/rota = mexer aqui + renomear `src/routes/alinhamento.tsx`.** Mais nada.
- `src/routes/alinhamento.tsx` — a página (toda a copy mora aqui, em arrays no topo).
- `src/components/alinhamento/` — `LpChrome` (header/rodapé enxutos), `GapDiagram`, `Placar`, `LeadForm`.
- `src/routes/api/public/alinhamento-lead.ts` — endpoint do formulário.

**Decisões que não se quebram:**
- **Header e rodapé próprios**, não a `Navbar`/`Footer` do site: os dois apontam para âncoras da HOME
  (`#problema`, `#ciclo`…) — em LP de mídia paga isso é link morto e fuga de conversão.
- **Visual claro do site** (Fraunces + Inter + mint `#f0f7ea`), com o peso do deck dark concentrado em
  **uma** seção invertida. Não trazer o verde-sálvia da apresentação: é outra cor.
- **Dobra do celular:** headline + CTA cabem sem rolar (medido em 375×812 — CTA termina em 636px).
- Números do Placar são **ilustrativos** e estão rotulados como exemplo.

**Lead:** cai em `diagnostic_leads` (mesma tabela do quiz do Ciclo), com **`product = 'alinhamento'`** —
migration `diagnostic_leads_product_e_message` (2026-08-10) adicionou as colunas `product` (default
`'ciclo'`, pegou as linhas antigas) e `message` (a resposta de qualificação). Aparecia no `/admin/crm` (hoje: gestor → Comercial)
com etiqueta preta "Alinhamento", mensagem de WhatsApp própria e origem "LP Alinhamento".
**Não tem notificação por e-mail** — decisão do Michel de deixar pra depois; hoje só se vê abrindo o CRM.

**Medição:** dispara `generate_lead` com rótulo **`lp_alinhamento`** (GA4 + Ads já instalados no `__root`),
só no sucesso real do envio. gclid/UTM entram junto pelo `captureOrigin()`.

**Testado em local (2026-08-10):** envio real gravou no Supabase com `product=alinhamento` (linha de teste
apagada depois) · payload inválido devolve 400 com as mensagens certas · `tsc --noEmit` limpo · sem erro de
console · sem scroll horizontal no celular.

**Pendências:**
- [ ] **`PRAZO`** em `src/lib/alinhamento.ts` está vazio (a linha "Conduzido em X semanas" simplesmente não
      aparece enquanto estiver assim). Michel define.
- [ ] Commit + push (= deploy na Vercel) — **não feito, aguarda o "pode subir"**.
- [ ] Campanha própria no Ads apontando pra `/alinhamento` (a `S_Diagnostico_PR` continua indo pro
      `/ciclo-de-marca` — são produtos diferentes, não deixar as duas disputarem as mesmas keywords).

## Painel administrativo (2026-07-13)
Portfólio de branding agora é 100% administrável em `/admin`, sem mexer em código:
- **Cases** (`/admin`): lista com publicar/despublicar, reordenar, ver página, editar, excluir; botão "Novo case".
- **Editor** (`/admin/cases/$id`): edita **todas** as seções da página do case (hero, desafio, estratégia,
  identidade, aplicações, vídeos, resultado/depoimento) + card (título, slug, ano, categoria, capa, SEO).
  Upload de imagens direto pro Storage; vídeos por ID do YouTube.
- **Carrossel** (`/admin/projetos`): itens simples (nome, ano, categoria) da faixa "Mais projetos".
- ~~**Contatos** (`/admin/contatos`)~~ — saiu em 2026-10-02; leads agora no gestor (Comercial).

Como funciona por baixo: `cases.content` (jsonb) guarda a página inteira; `src/lib/case-content.ts` define o
shape e normaliza JSON parcial; a rota `cases.$slug.tsx` renderiza esse conteúdo com os blocos de
`src/components/case/CaseBlocks.tsx`. Um case novo cadastrado ganha automaticamente uma página nos moldes da Black Herva.

**Black Herva:** conteúdo migrado pro banco. Pendências de conteúdo real agora se resolvem **pelo painel** (não mais no código):
- [ ] Trocar imagens placeholder (picsum) pelas fotos reais — via upload no editor
- [ ] Inserir IDs dos 2 vídeos do YouTube — campos "ID do vídeo" no editor
- [ ] Foto real do founder no depoimento — upload no editor
- [ ] Tiles "Logo principal" e "Paleta cromática" — upload no editor (viram imagem quando enviadas)
- [ ] Links reais das redes sociais (const `socials` em `cases.$slug.tsx`, `servicos.branding.tsx` e `servicos.rebranding.tsx` — ainda em código)

## Rebranding (2026-07-13)
Tela de serviço criada a partir de layout do chat, mesma linguagem editorial do branding. Reusa
`ServiceHero`, `ProcessTimeline`, `CaseCard`, `ProjectCarousel`, `BenefitBlock`, `ContactForm` etc.
Seção nova exclusiva: **"Quando faz sentido"** (6 sinais). Portfólio (destaques + carrossel) puxa do
mesmo Supabase do branding — as duas telas ficam em sincronia.
- [x] **Discoverability:** linkada na seção "Serviços" da home — `Services.tsx`, item "Rebranding" → "Ver serviço"
  aponta para `/servicos/rebranding` (mesmo padrão do Branding). Nav e footer seguem sem link direto (opcional).

## Comparativo Antes/Depois + Case Ranken (2026-07-13)
Novo bloco **exclusivo de rebranding**: comparativo "antes e depois" como **díptico full-bleed** — as duas
imagens conectadas como um único quadro dividido ao meio por uma **linha central fina** (`h-[78vh]`, padrão
Repertório/Histórias). Ambas **foscas/mate** (`brightness .94` + véu; `saturate .85` no depois) — sem brilho.
O **antes** em preto-e-branco, o **depois** em cor. Rótulos "Antes/Depois" **abaixo**, em Fraunces (display),
seguidos dos 4 tópicos de cada lado em listas com divisores finos (antes em cinza / depois em preto forte).
Fundo branco do site — a profundidade vem das imagens grandes, não de fundo colorido. Integrado ao **template compartilhado**
como seção **opcional** — não duplicou template. Como funciona:
- Shape: `identity.comparison` em `src/lib/case-content.ts` (liga/desliga via `enabled`).
- Render: componente `BeforeAfterComparison` em `src/components/case/CaseBlocks.tsx`; a rota
  `cases.$slug.tsx` mostra o comparativo quando ligado, senão o par simples de imagens (branding intacto).
- Editor: chave "Comparativo antes / depois" na seção Identidade do `/admin/cases/$id` — liga o bloco e
  edita rótulos, imagens (4:3) e tópicos de cada lado.
- **Ordem da galeria de identidade** (2026-07-13): 1 imagem grande · 2 box com dois (logo/paleta) ·
  3 imagem grande · 4 box com três · 5 imagem grande · 6 box com dois (`beforeAfter`) · 7 antes/depois
  (comparativo, só rebranding) **encerrando a seção**. Vale pro template todo; no branding (comparativo
  desligado) a seção termina no box com dois da posição 6.

**Ranken** (`/cases/ranken`) cadastrado direto no banco como case real, **publicado com placeholders picsum**.
Pendências de conteúdo (resolver pelo painel):
- [ ] Trocar todas as imagens picsum pelas reais (hero, identidade, comparativo antes/depois, aplicações, capa do card)
- [ ] Tiles "Novo logotipo" e "Paleta cromática" — subir os arquivos (hoje aparecem como placeholder)
- [ ] IDs dos 2 vídeos do YouTube (campos "ID do vídeo" no editor)
- [ ] Foto real do founder no depoimento
- [ ] Revisar se o card do Ranken deve aparecer no portfólio de branding também (as duas telas puxam a mesma base)

## Ciclo de Marca (2026-07-13)
Tela de serviço criada a partir de layout do chat, mesma linguagem editorial das outras telas de serviço.
Reusa `Navbar`, `Footer`, `SectionKicker`, `Reveal`/`Rise`, `ArrowLink`, `ContactForm`, `ScrollProgress`.
Estrutura (7 seções, numeradas 01–07): **01 Hero + gráfico do ciclo** (faixa mint full-bleed com curva SVG
+ 5 fases: Introdução · Crescimento · Platô · Declínio · Reestruturação — geometria idêntica à seção da home),
**02 O problema** (seção dark, 4 erros), **03 O que é** (+ caixa mint), **04 Entregáveis** (3 artefatos),
**05 Resultado** (3 benefícios), **06 Portfólio** (lista editorial), **07 Contato** (mesmo form do rebranding).

Decisões desta tela (definidas pelo Michel):
- **Portfólio é estático, não puxa do banco.** As telas de case do Ciclo de Marca são um formato diferente de
  branding/rebranding e serão pensadas separadamente. Lista fica no array `portfolio` da rota (só a Black Herva
  aponta pra um case real; os demais são placeholders "Cliente 0X").
- **Não linkada ainda.** A rota existe e abre por URL, mas o item 04 "Ciclo de Marca" da seção Serviços da home
  (`Services.tsx`) segue caindo em "Saber mais" → #contato. Ligar o `to: "/servicos/ciclo-de-marca"` quando aprovar.

**Hero (layout) — 2026-07-13:** o hero foi remontado no **mesmo layout da seção 3 da home** (o
`CicloDeMarca` "Metodologia proprietária"): fundo **mint**, kicker no topo, **título à esquerda**
(col-span-7) + **texto de apoio + CTA à direita** (col-start-9), e o **gráfico animado full-width embaixo**.
Conteúdo é o que o Michel codou. O navbar/logo é o `<Navbar/>` oficial (`/mam-logo.svg`) — não recriar na mão.
Navbar agora com **fundo branco sólido** (`bg-background`, era `/85` que sobre o mint puxava esverdeado) — mudança global no `Navbar.tsx`.
Valores finais da animação: pontos **pretos** (`fill-foreground`), traço **2,25px**, desenho de **6s**.
Gráfico fica num container mais largo que o texto (`max-w-[1680px]`) e a curva se espalha mais pras laterais
(nós em `cicloNodes`, x de 45 a 970).

**Animação do gráfico (hero) — 2026-07-13:** o gráfico do ciclo se CONSTRÓI ao entrar em tela: a curva se
desenha da esquerda p/ direita e cada fase (número + título + texto) aparece no instante em que o traço
alcança o ponto dela. Componente `src/components/servico/CicloAnimatedChart.tsx` (Framer Motion).

**Forma da curva (do desenho do Michel, IMG_1008):** 6 pontos, 5 rótulos. Nós em `cicloNodes` na rota
(`servicos.ciclo-de-marca.tsx`); o componente constrói a curva suave a partir deles (`buildSmoothPath`).
Estrutura: Introdução→Crescimento baixo e quase reto · subida ao Platô · Platô→Declínio alto e plano ·
queda ao vale (Reestruturação) · retomada subindo a um 6º ponto SEM rótulo = o próximo ciclo recomeçando.
A **legenda** é uma linha de 5 colunas iguais abaixo do gráfico (decisão do Michel: não colar em cada ponto).

Sincronismo medido da geometria real (`getPointAtLength`), não estimado. Desenho linear de 2,6s; cada fase
entra em ~0 · 0,49 · 0,96 · 1,76 · 2,11s (o platô cria pausa natural entre Platô e Declínio). Um único
`useInView` observa o `<div>` HTML (IO em elementos SVG é não-confiável) e dispara tudo via `animate`.
Dispara uma vez; respeita `prefers-reduced-motion` (mostra o gráfico já construído). Prévia aprovável em
Artifact (fluxo do projeto).

Pendências:
- [ ] Aprovar a **animação do gráfico** (prévia enviada em Artifact) e o visual da tela
- [ ] Aprovado o visual, linkar na home (item 04 de `Services.tsx`) + avaliar nav/footer/sitemap
- [ ] Definir como apresentar cada cliente e trocar os placeholders "Cliente 0X" do array `portfolio`
- [ ] Links reais das redes sociais (const `socials` na rota — mesma pendência das outras telas)

## Padrões estabelecidos
- **Logo:** SVG oficial (símbolo ⋈ + wordmark), header 24px/28px, footer 28px, `alt="MAM Branding"` — extraído do site no ar
- **Favicon (2026-07-20):** `public/favicon.svg` — só o símbolo ⋈ isolado do logo oficial, adaptável ao tema (preto em aba clara, branco em escura via `prefers-color-scheme`). Declarado no `<head>` em `src/routes/__root.tsx` (`rel=icon type=image/svg+xml`). Antes o site não servia favicon (`/favicon.ico` 404 → navegador mostrava a logo antiga em cache). No ar em mambrand.com.br. Falta opcional: `.png/.ico` de fallback p/ navegador bem antigo.
- **Fontes:** Fraunces (display) + Inter (texto) + JetBrains Mono (labels)
- **Cores:** fundo #fff, texto #0d0d0d, muted #737373, mint #f0f7ea
- **Animações:** ease `cubic-bezier(.16,1,.3,1)`, reveals de 1s, stagger 90ms, respeitar `prefers-reduced-motion`

## Próximos passos (ordem)
1. Configurar as env vars do Supabase na Vercel (ver seção "Banco de dados") antes do próximo deploy
2. Subir as imagens/vídeos reais da Black Herva pelo painel
3. Cadastrar os próximos cases do portfólio pelo painel (mesmo template, sem código)
4. ~~Conectar domínio~~ ✅ **FEITO (2026-07-16)** — mambrand.com.br no ar (ver Endereços)
