import { readFileSync } from 'node:fs';
import { imageSize } from 'image-size';
import type { Plugin } from 'vite';
import { feedPath, pageFor, pages } from './src/pages';

const origin = 'https://xrm.dev';

function escape(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const fieldNotes = Object.values(pages).filter(page =>
  page.type === 'article' && page.path.startsWith(`${pages.notes.path}/`)
);

function validateShareImages() {
  for (const note of fieldNotes) {
    if (!note.image || !/^[a-z0-9-]+$/.test(note.image)) {
      throw new Error(`${note.path}: set a share image slug in src/pages.ts`);
    }
    const file = `public/share/${note.image}.jpg`;
    const other = Object.values(pages).find(page => page !== note && page.image === note.image);
    if (other) {
      throw new Error(`${note.path}: provide a dedicated share image; ${file} is used by ${other.path}`);
    }
    let size;
    try {
      size = imageSize(readFileSync(file));
    } catch {
      throw new Error(`${note.path}: missing or unreadable share image ${file}`);
    }
    if (size.type !== 'jpg' || size.width !== 1200 || size.height !== 630) {
      throw new Error(`${note.path}: ${file} must be a 1200 × 630 JPEG`);
    }
  }
}

function renderFeed() {
  const items = fieldNotes.map(page => {
    const url = escape(origin + page.path);
    return `    <item>
      <title>${escape(page.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(page.description)}</description>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Field notes · xrm.dev</title>
    <link>${origin}${pages.notes.path}</link>
    <atom:link href="${origin}${feedPath}" rel="self" type="application/rss+xml" />
    <description>${escape(pages.notes.description)}</description>
    <language>en</language>
${items.join('\n')}
  </channel>
</rss>`;
}

function render(html: string, page: typeof pages.home) {
  const url = origin + page.path;
  const image = `${origin}/share/${page.image}.jpg`;
  const title = escape(page.title);
  const description = escape(page.description);
  const section = page.type === 'article' ? ' · Field notes' : '';
  const alt = `${title} — luminous waves on a dark background, xrm.dev`;
  if (page === pages.dataverse) {
    // Match the cover picture so the browser starts one download before React runs.
    html = html.replace('</head>', `  <link rel="preload" as="image" href="/cover-960.webp" media="(max-width: 760px)" fetchpriority="high" />
    <link rel="preload" as="image" href="/cover-1600.webp" media="not all and (max-width: 760px)" fetchpriority="high" />
  </head>`);
  }
  return html.replace('<!-- page metadata -->', () => `<title>${title}${section} · xrm.dev</title>
    <meta name="description" content="${description}" />
    <link rel="alternate" type="application/rss+xml" title="Field notes · xrm.dev" href="${feedPath}" />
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
    configureServer(server) {
      server.middlewares.use(feedPath, (_, res) => {
        res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
        res.end(renderFeed());
      });
    },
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
        validateShareImages();
        const index = bundle['index.html'];
        if (index?.type !== 'asset' || typeof index.source !== 'string' || !index.source.includes('<!-- page metadata -->')) {
          this.error('Missing index.html preview template');
        }
        this.emitFile({ type: 'asset', fileName: feedPath.slice(1), source: renderFeed() });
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
