# Data10 — site da consultoria em captação de recursos

## O que é este projeto (desde 19/10/2026)

O Data10 **deixou de ser** o blog de ciência de dados aplicada ao esporte e
virou o site institucional da consultoria de **Diego Valois da Mota Ribeiro**,
em João Pessoa/PB: produção de projeto para captação de recurso (lei de
incentivo, recurso público, patrocínio, crédito, investidor, habilitação e
certificação), mais criação de sites e aplicativos sob medida.

O site antigo (91 posts, 42 verbetes de glossário, dashboards do
Brasileirão) está preservado na branch `backup-site-antigo-branch`, caso
precise recuperar algo. Não é pra reaproveitar conteúdo de lá nas páginas
novas sem adaptação — é um negócio diferente.

## O negócio, resumido

- **Marca**: Data10 (mesmo nome do site antigo — site novo, marca mantida).
- **Quem**: Diego Valois da Mota Ribeiro.
- **Onde**: João Pessoa/PB — atendimento remoto pro Brasil todo.
- **Contato**: WhatsApp de atendimento `+55 83 99821-7771` (desde 19/11/2026;
  é o número do atendimento automático da Data10 na API do WhatsApp, que não
  recebe ligação; salvo sem máscara como `5583998217771` no código, pra montar
  link `wa.me`). Desde 12/12/2026 o site não publica nenhum
  telefone de ligação: o JSON-LD do `BaseLayout.astro` traz só o e-mail e o
  link `wa.me` (em `contactPoint`), sem `telephone`. E-mail público
  `contato@data10.app.br` (encaminhado pelo ImprovMX desde 01/12/2026).
- **Público**: OSC, empresa (de MEI a grande porte) e pessoa física/coletivo
  sem CNPJ.
- **Duas frentes de captação** (que o site vende em paralelo):
  1. **Consultoria** (`/servicos-captacao/`) — serviço feito por Diego:
     elaboração de projeto, acompanhamento, prestação de contas.
  2. **Data10 Recursos** (`/sistema/`, produto em
     `https://recursos.data10.app.br`) — sistema próprio ("Produtor de
     Projetos") que o cliente usa por conta própria, ou que apoia o trabalho
     da consultoria.
- **Mais um serviço**: sites e aplicativos sob medida (`/sites-aplicativos/`),
  com painel pro próprio cliente gerenciar o conteúdo depois da entrega.
- **Funil (desde a publicação dos Termos v3, ADR 0062 do escritório)**:
  conversa inicial gratuita com o Diego → Consultoria (degrau 1) →
  Assistente Data10 no WhatsApp (degrau 2: pacote único, valor simbólico,
  sem fidelidade, pra quem tem cadastro) → Sistema Data10 Recursos (degrau 3:
  assinatura em pacotes Básico/Padrão/Premium por módulo, acesso liberado
  pelo Diego). As chamadas do site levam pra "Conversa inicial grátis" no
  WhatsApp. Preço nunca no site. O catálogo `src/data/pacotes.json` está na
  versão 3 (`assistente` e `sistema`) e alimenta `/assistente-whatsapp/`,
  `/sistema/` e `/termos-pacotes/`.
- **Blog** (`/blog/`, desde 26/11/2026) — pra captar lead e virar link pra
  divulgar nas redes sociais. Posto conforme surge ideia/novidade, sem
  calendário fixo.

### Data10 Recursos — o que o sistema faz (apurado em 19/10/2026, login de teste)

Referência rápida pra não precisar logar de novo só pra lembrar o que o
produto oferece — se for escrever sobre ele, prefira isso a reinventar a
descrição:

- **Tagline**: "Produtor de Projetos — do objetivo ao projeto pronto para
  captar."
- **5 etapas**: Grupo (tipo de dinheiro) → Forma (fonte específica, com
  semáforo de elegibilidade) → Dados (só o que aquela forma exige) →
  Produção (texto + orçamento com validação) → Entrega (.docx/.xlsx +
  texto pronto pro sistema oficial).
- **7 caminhos**: (1) Dinheiro de imposto — lei de incentivo fiscal; (2)
  Recurso público a fundo perdido — emenda parlamentar, chamamento,
  subvenção; (3) Dinheiro privado sem incentivo fiscal — patrocínio,
  doação, crowdfunding; (4) Renda própria; (5) Crédito; (6) Investidores
  (só empresa); (7) Habilitações e certificações (CEBAS, OSCIP, Lei Pelé
  etc. — pré-requisito pras outras formas).
- **Áreas cobertas**: não é só cultura/esporte — também criança e
  adolescente, pessoa idosa, saúde/PCD, assistência social, educação, meio
  ambiente, inovação.
- **Diferencial declarado**: toda regra traz norma + artigo + data de
  checagem em fonte oficial; valida teto/percentual/vedação antes de
  liberar exportação; não promete aprovação (decisão é sempre do
  órgão/financiador/investidor).
- Os textos do site (`/sistema/`, trechos de `/servicos-captacao/` e
  `/sobre/`) já incorporam isso. Se o produto mudar, vale revisitar
  `recursos.data10.app.br` pra atualizar — não teve credencial de produção
  compartilhada aqui, só um login de teste usado uma vez pra apurar.

## Stack e arquitetura

- **Framework**: Astro 7 (SSG — gera HTML estático), Tailwind CSS 4.
- **Hospedagem**: GitHub Pages, domínio próprio `data10.app.br` via
  `public/CNAME`. Deploy automático a cada push em `main`
  (`.github/workflows/deploy.yml`) — **só builda a partir de `main`**, de
  propósito (nenhuma outra branch dispara deploy).
- **Verificação dos PRs** (desde 12/12/2026): `.github/workflows/verificacao.yml`
  roda em todo PR pro `main` — monta o site e confere o essencial (GA4 atrás
  do aceite de cookie, AdSense, CNAME, robots, sitemap). Não publica nada.
  Merge só com ela verde.
- **i18n**: nenhum — site só em português. A versão antiga tinha
  pt/en/es; não recriar essa estrutura sem pedido explícito.
- **Conteúdo**: as páginas institucionais não usam content collection nem
  Markdown — cada página é um `.astro` em `src/pages/`, com texto direto no
  componente. A exceção é o Blog (abaixo).
- **Blog (formato único desde 12/12/2026)**: todo post é um Markdown em
  `src/content/blog/<slug>.md` (título, descrição, resumo, data, tempo de
  leitura e capa no cabeçalho), com a capa em `src/assets/blog/<slug>.<ext>`.
  É a única content collection do site (`src/content.config.ts`); a página
  é `src/pages/blog/[slug].astro` (layout `BlogPostLayout.astro`) e a
  listagem (`src/pages/blog/index.astro`) lê a coleção e ordena pela data,
  mais novo primeiro. Não existe mais post em `.astro` nem
  `src/data/blog-posts.mjs`.
  - **Posts automáticos (desde 26/11/2026)**: o escritório da Data10
    (`data10-escritorio`, ADR 0030) publica os posts do Marketing **depois
    da aprovação do Diego**, gravando direto no `main` nesse mesmo formato.
    Não renomear essas pastas sem mudar o escritório junto, e não mexer nos
    posts dele sem o Diego pedir.
  - **Feed RSS (desde 12/12/2026)**: `/rss.xml`, gerado por
    `src/pages/rss.xml.ts` a partir da mesma coleção — post novo entra
    sozinho. Link no `<head>` de todas as páginas e no fim da listagem.
  - **Post escrito à mão**: criar o `.md` e a capa do mesmo jeito; links
    internos no Markdown com caminho absoluto (`/sistema/`).
- **Redirecionamentos**: `src/data/legacy-redirects.mjs` tem as 156 URLs do
  site antigo redirecionadas (via `redirects` do `astro.config.mjs`) pra
  home ou página equivalente. GitHub Pages não tem 301 real — são páginas
  estáticas com meta-refresh + canonical. Não apagar esse arquivo.

## Página do curso (`/curso/`, desde 15/12/2026)

- Inscrição da imersão "Do chat aos agentes inteligentes na captação" (turma 1, 19/01/2027).
  Textos e dados em `src/data/curso.ts`; páginas em `src/pages/curso/` (`index`, `inscricao`, `obrigado`,
  `privacidade`); layout próprio `src/layouts/CursoLayout.astro`, **sem Analytics, sem aviso de
  cookie e sem Google Fonts** (IBM Plex pelo `@fontsource`), estilos em `src/styles/curso.css`.
- A situação vem da rota pública `GET .../functions/v1/fichas/curso?turma=...` do escritório
  (ADR 0064 do `data10-escritorio`): `aberto`, `encerrado` ou `em_breve`, sem contagem.
- **Cadastro antes do pagamento** (ADR 0065 do escritório, 15/12/2026): todo "Inscreva-se" leva a
  `/curso/inscricao/`, que manda o cadastro (participante, quem paga com CPF/CNPJ, endereço e inscrição municipal, forma de
  pagamento e aceite do aviso) para `POST .../fichas/curso-inscricao`; a função grava no banco
  Data10 Clientes e devolve o link de pagamento do Asaas daquela inscrição. Aviso de privacidade
  em `/curso/privacidade/` (controlador Data10, `contato@data10.app.br`); mudou o texto, mude
  `avisoVersao` em `src/data/curso.ts` e `AVISO_CURSO` no escritório juntos.
- Telefone de ligação só nesta página, a pedido do Diego (contato do curso).
- Certificado (por presença, 8h), cancelamento (7 dias pelo CDC art. 49, depois transferência até a véspera) e apresentação do
  instrutor (mesma do `/sobre/`) confirmados pelo Diego em 16/12/2026, em `src/data/curso.ts`.
- Parceria: "Realização Data10, em parceria com a Terzo Contabilidade" (Diego, 16/12/2026), em
  `curso.realizacao`, nas informações práticas e no rodapé. Não há mais `[A detalhar]` na página.

## O que nunca mexer sem necessidade clara

Esses itens já estavam configurados e funcionando — qualquer PR que mexa
neles merece atenção redobrada:

- `src/components/Analytics.astro` — Google Analytics (GA4,
  `G-011YM3Q0J2`), carregado só depois do aceite de cookie.
- `<meta name="google-adsense-account">` em `BaseLayout.astro` + `public/ads.txt`
  (`pub-8302966077337193`) — verificação do AdSense.
  **AdSense recusado em 15/12/2026** ("conteúdo de baixo valor"): o Diego
  decidiu não insistir, porque anúncio não combina com um site que existe pra
  levar à conversa inicial. A meta e o `ads.txt` ficam (não atrapalham). Não
  pedir revisão nem mexer nisso sem novo pedido dele.
- `public/CNAME` (`data10.app.br`) e `site`/`base` em `astro.config.mjs`.
- `public/robots.txt` e o mecanismo de sitemap (`@astrojs/sitemap`).
- O gate de cookie em `CookieConsent.astro` (evento
  `data10:cookies-accepted`) — é o que libera o Analytics; não carregar
  script de analytics/anúncio fora desse listener.

Não encontramos verificação do Google Search Console no código (nem meta
tag, nem arquivo `google*.html`) — se existir, deve ser via registro DNS,
fora do repositório.

## Padrão de rigor editorial (mantido do site antigo, adaptado)

- **Nunca inventar** número, cliente, depoimento ou resultado nos textos do
  site. Onde faltar informação real, usar o marcador `[PREENCHER]` de forma
  visível — não um valor plausível no lugar.
- Hoje só resta um `[PREENCHER]` real, em `src/pages/sobre.astro`: tempo de
  atuação e histórico profissional de Diego Valois. Preencher assim que
  tiver a informação, não antes.
- Informação sobre o sistema Data10 Recursos deve vir do produto de
  verdade (ver seção acima), não de suposição sobre o que um sistema de
  captação "provavelmente" faz.

## Nota operacional: duas contas GitHub (desde 29/09/2026, ainda vale)

O usuário mantém duas contas GitHub que se alternam como identidade
conectada ao Claude Code (`diegovmr84-beep`, dona do repositório
`data10`, e `diegovaloismr`, usada em outro projeto). A conexão é uma
identidade por vez — quando a conta ativa não é a `diegovmr84-beep`,
leitura (`git fetch`, `get_me`, `get_commit`) continua funcionando
normalmente porque o repositório é público, mas qualquer escrita
(`git push`, `push_files`, `create_or_update_file`) falha com
`403 Forbidden` (git) ou `403 Resource not accessible by integration`
(API) — um erro que só aparece na hora de salvar, depois do trabalho já
feito.

Para evitar descobrir isso tarde: **no início de uma sessão de trabalho no
Data10, antes de editar o site, chamar `mcp__github__get_me` uma vez** e
confirmar que a conta retornada é `diegovmr84-beep` (ou outra com
permissão de escrita confirmada nesse repositório). Se vier `diegovaloismr`
ou qualquer conta sem permissão, avisar o usuário e pedir pra trocar o
conector em claude.ai → Settings → Connectors **antes** de seguir com o
trabalho.

Se a troca de conta deixar a sessão do MCP do GitHub com erro `invalid
session` em qualquer chamada (não só `get_me`): reconectar não basta às
vezes — pode levar alguns minutos de propagação, ou precisar desconectar e
reconectar de novo em `claude.ai/connect-github`. Evitar ficar re-tentando
às cegas; avisar o usuário do estado e perguntar como prefere seguir.

## Fluxo de trabalho pra mudar o site

1. Entender o pedido, checar `mcp__github__get_me` se for mexer em
   commit/push.
2. Editar o(s) `.astro` relevante(s) — texto direto no componente, sem
   fonte de conteúdo externa.
3. Validar com `npm run build` (sem warning/erro, checar título de página
   e meta description se mudou algo de SEO).
4. Commitar, dar push em `main`, monitorar o deploy do GitHub Actions até
   `completed`/`success` (mesmo padrão de polling usado no site antigo:
   consultar `GET /repos/diegovmr84-beep/data10/actions/runs` até o status
   fechar).

Diferente do site antigo, **não existe** fluxo de "pauta diária" nem
limite de publicação por dia — isso era específico do blog e não se aplica
mais. Mudança no site institucional pode ser commitada e publicada assim
que estiver pronta e validada.

## Memória dos projetos (Google Drive)
- No Google Drive da Data10 (conector Google Drive) existe a pasta **"Memória (Claude e Diego)"**: mapa de serviços (onde fica cada coisa, sem segredos), um arquivo por projeto, ideias e planos, clientes só por código e a linha do tempo.
- **No começo de um trabalho:** leia `00-LEIA-PRIMEIRO.md` e `projetos/data10-site.md`. **Ao terminar um trabalho grande** (depois do merge): atualize esse arquivo e `linha-do-tempo.md`.
- Este repositório continua sendo a fonte oficial. Na pasta, nunca senha, token, chave ou dado pessoal de cliente.
