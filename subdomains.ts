import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { parse } from 'postcss';
import type { Connect, Plugin } from 'vite';

const sites = ['baltic', 'issvoemning'];
const output = 'dist-sites';

// Keep each section on one line in the published HTML, separated by blank
// lines in the source. Inline styles without Vite's app scripts or CSS reset.
function render(site: string) {
  const read = (file: string) => readFileSync(`sites/${site}/${file}`, 'utf8');
  const html = read('index.html').trim().split(/\r?\n\r?\n/)
    .map(section => section.trim().replace(/\r?\n */g, '')).join('\n');
  const css = parse(read('style.css').replaceAll('\r\n', '\n'));
  css.walk(node => {
    node.raws.before = node.raws.before?.includes('\n\n') ? '\n' : '';
    node.raws.between = node.type === 'decl' ? ':' : '';
    node.raws.after = '';
    node.raws.semicolon = false;
  });
  return html.replace('<!-- styles -->', () => `<style>\n${css.toString().trim()}\n</style>`) + '\n';
}

const types: Record<string, string> = {
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
};

function serve(preview: boolean): Connect.NextHandleFunction {
  return (req, res, next) => {
    const host = req.headers.host?.split(':')[0];
    const site = sites.find(name => host === `${name}.localhost` || host === `${name}.xrm.dev`);
    if (!site) return next();

    const file = req.url?.split('?')[0].slice(1) || 'index.html';
    const root = preview ? `${output}/${site}` : `sites/${site}/public`;
    if (file === 'index.html') {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(preview ? readFileSync(`${root}/index.html`) : render(site));
    } else if (readdirSync(root).includes(file)) {
      res.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
      res.end(readFileSync(`${root}/${file}`));
    } else {
      res.statusCode = 404;
      res.end();
    }
  };
}

export function subdomains(): Plugin {
  return {
    name: 'subdomains',
    configureServer(server) {
      server.middlewares.use(serve(false));
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve(true));
    },
    // Each Azure Static Web App needs its own deployment root.
    writeBundle() {
      for (const site of sites) {
        const dir = `${output}/${site}`;
        rmSync(dir, { recursive: true, force: true });
        cpSync(`sites/${site}/public`, dir, { recursive: true });
        writeFileSync(`${dir}/index.html`, render(site));
      }
    },
  };
}
