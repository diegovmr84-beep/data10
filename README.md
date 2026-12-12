# Data10

Site institucional da Data10 ([data10.app.br](https://data10.app.br)): consultoria em produção de projetos para
captação de recursos (lei de incentivo, recurso público, patrocínio, crédito, investidor, habilitação e
certificação), o sistema Data10 Recursos, o Assistente Data10 no WhatsApp e o serviço de sites e aplicativos
sob medida. João Pessoa/PB, com atendimento remoto pro Brasil todo.

> O site antigo (blog de ciência de dados no esporte) está guardado na branch `backup-site-antigo-branch`.
> As regras de trabalho e o contexto do negócio ficam no [`CLAUDE.md`](CLAUDE.md).

## Stack

- [Astro](https://astro.build) 7, gerando site estático (HTML pronto, sem servidor).
- [Tailwind CSS](https://tailwindcss.com) 4, via `@tailwindcss/vite`.
- `@astrojs/sitemap` para o sitemap.
- Hospedagem no GitHub Pages, com domínio próprio (`public/CNAME`).
- Só em português, sem i18n.

## Rodando localmente

Precisa de Node.js 22+ e npm.

```bash
npm ci            # instala as dependências
npm run dev       # abre em http://localhost:4321/
npm run build     # gera o site em dist/
npm run preview   # serve o dist/ localmente
```

## Estrutura

```
src/
  pages/              # uma página .astro por rota, com o texto direto no componente
    blog/index.astro  # listagem do blog
    blog/[slug].astro # página de cada post
    rss.xml.ts        # feed RSS do blog (/rss.xml)
  content/blog/       # posts do blog em Markdown (.md), um arquivo por post
  content.config.ts   # formato dos posts (título, descrição, resumo, data, leitura, capa)
  assets/blog/        # capas dos posts (<slug>.<ext>)
  components/         # cabeçalho, rodapé, aviso de cookies, Analytics, botão do WhatsApp etc.
  layouts/            # BaseLayout (todas as páginas) e BlogPostLayout (posts)
  data/
    pacotes.json          # catálogo dos pacotes do Assistente (mantido pelo escritório)
    legacy-redirects.mjs  # URLs do site antigo redirecionadas pras páginas novas
public/               # CNAME, robots.txt, ads.txt, favicon, imagens e vídeo
```

## Páginas

Início · Assistente no WhatsApp (`/assistente-whatsapp/`) · Consultoria (`/servicos-captacao/`) ·
Data10 Recursos (`/sistema/`) · Blog (`/blog/`) · Sobre (`/sobre/`) · Contato (`/contato/`) ·
Sites e aplicativos (`/sites-aplicativos/`) · Termos dos pacotes (`/termos-pacotes/`) ·
Política de Privacidade (`/privacidade/`).

## Blog

Todo post é um `.md` em `src/content/blog/<slug>.md`, com a capa em `src/assets/blog/<slug>.<ext>`. O nome do
arquivo vira a URL (`/blog/<slug>/`). A listagem, o feed RSS e o sitemap leem os posts sozinhos.

```markdown
---
title: "Título do post (10 a 120 caracteres)"
description: "Descrição pro Google (30 a 200 caracteres)."
excerpt: "Resumo que aparece no card da listagem e no feed (30 a 300 caracteres)."
date: "2026-12-12"
readingMinutes: 4
cover: "../../assets/blog/meu-post.jpg"
coverAlt: "Descrição da imagem"
---

Texto do post em Markdown. Links internos com caminho absoluto: [Consultoria](/servicos-captacao/).
```

O escritório da Data10 publica os posts aprovados direto no `main`, nesse mesmo formato.

## Formulário de contato

O formulário de `/contato/` envia pelo [Web3Forms](https://web3forms.com), que repassa a mensagem pro e-mail
`contato@data10.app.br`. A chave do Web3Forms em `src/pages/contato.astro` é pública por natureza: o serviço
orienta deixá-la no HTML, e ela só serve pra mandar mensagem pra esse e-mail.

## Analytics e cookies

O Google Analytics (`src/components/Analytics.astro`) só carrega depois que o visitante aceita os cookies
(`src/components/CookieConsent.astro`, evento `data10:cookies-accepted`). Nenhum script de analytics ou anúncio
deve carregar fora desse aceite.

## Publicação

- **PR pro `main`**: a verificação automática (`.github/workflows/verificacao.yml`) monta o site e confere o
  essencial: Analytics atrás do aceite de cookie, AdSense, domínio, robots, sitemap, blog e feed. Ela não
  publica nada.
- **Push no `main`**: o deploy (`.github/workflows/deploy.yml`) monta e publica no GitHub Pages. Nenhuma outra
  branch publica.

## Redirecionamentos do site antigo

`src/data/legacy-redirects.mjs` lista as URLs do site antigo e para onde cada uma vai. O GitHub Pages não tem
redirecionamento 301 de verdade, então o Astro gera páginas estáticas com meta-refresh e canonical.
