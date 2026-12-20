import type { Plugin } from 'vite';
import { pageFor, pages } from './src/pages';

function escape(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function render(html: string, page: typeof pages.home) {
  const url = `https://xrm.dev${page.path}`;
  const image = `https://xrm.dev/share/${page.image}.jpg`;
  const title = escape(page.title);
  const description = escape(page.description);
  const section = page.type === 'article' ? ' · Field notes' : '';
  const alt = `${title} — luminous waves on a dark background, xrm.dev`;
  return html.replace('<!-- page metadata -->', () => `<title>${title}${section} · xrm.dev</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="xrm.dev" />
    <meta property="og:type" content="${page.type}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${alt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${alt}" />`);
}

// Share crawlers need the correct head before React runs. Reuse Vite's built
// HTML so every route loads the same hashed JS and CSS as the homepage.
export function sharePreviews(): Plugin {
  const subpages = Object.values(pages).filter(page => page !== pages.home);
  // Azure treats routes with and without a trailing slash as duplicates.
  const routes = subpages.map(({ path }) => ({ route: path, rewrite: `${path}/index.html` }));
  return {
    name: 'share-previews',
    transformIndexHtml(html, ctx) {
      if (ctx.server) return render(html, pageFor(ctx.originalUrl?.split('?')[0] ?? ctx.path));
    },
    // Mirror Azure's rewrites when running vite preview locally.
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (!('url' in req) || typeof req.url !== 'string') return next();
        const path = req.url.split('?')[0].replace(/\/$/, '');
        const match = routes.find(({ route }) => route === path);
        if (match) req.url = match.rewrite;
        next();
      });
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset' || typeof index.source !== 'string' || !index.source.includes('<!-- page metadata -->')) {
          this.error('Missing index.html preview template');
        }
        const template = index.source;
        index.source = render(template, pages.home);
        for (const page of subpages) {
          const fileName = `${page.path.slice(1)}/index.html`;
          this.emitFile({ type: 'asset', fileName, source: render(template, page) });
        }
        this.emitFile({ type: 'asset', fileName: 'staticwebapp.config.json', source: JSON.stringify({ routes }, null, 2) });
      },
    },
  };
}
