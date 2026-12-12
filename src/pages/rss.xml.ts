// Feed RSS do Blog (https://data10.app.br/rss.xml).
// Lê a mesma coleção da listagem (src/content/blog/<slug>.md), então todo
// post novo — inclusive os publicados pelo escritório — entra sozinho no feed.
// Sem dependência extra: o XML é montado aqui mesmo.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://data10.app.br';

function xml(texto: string) {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Data do post ao meio-dia de Brasília (UTC-3), pra não "voltar" um dia em
// leitores de outro fuso.
function dataRss(data: string) {
  return new Date(`${data}T12:00:00-03:00`).toUTCString();
}

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort((a, b) => (a.data.date < b.data.date ? 1 : -1));

  const itens = posts
    .map((post) => {
      const link = `${SITE}/blog/${post.id}/`;
      return `    <item>
      <title>${xml(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${dataRss(post.data.date)}</pubDate>
      <description>${xml(post.data.excerpt)}</description>
    </item>`;
    })
    .join('\n');

  const ultima = posts[0] ? `\n    <lastBuildDate>${dataRss(posts[0].data.date)}</lastBuildDate>` : '';

  const corpo = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog da Data10</title>
    <link>${SITE}/blog/</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Ideias, novidades e caminhos práticos sobre captação de recursos.</description>
    <language>pt-BR</language>${ultima}
${itens}
  </channel>
</rss>
`;

  return new Response(corpo, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
