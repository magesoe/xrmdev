# Standalone sites

Run `npm run dev` and open `http://baltic.localhost:5173` or
`http://issvoemning.localhost:5173`. `npm run preview` uses the built sites
on port 4173 after `npm run build`.

Each directory contains an HTML template, an inline stylesheet source and
public files served from the host root. `subdomains.ts` joins lines within
an HTML section without adding spaces, so keep inline text on one line.
Blank lines separate sections in the output.

## Production

Use a separate Azure Static Web App for each hostname. Bind the custom domain
in Azure and configure its DNS records. Set the corresponding repository
secret to that app's deployment token. The main-branch workflow skips each
site until its secret is present. The main `xrm.dev` build stays in `dist`.

| Host | Deployment directory | GitHub Actions secret |
| --- | --- | --- |
| `baltic.xrm.dev` | `dist-sites/baltic` | `AZURE_STATIC_WEB_APPS_API_TOKEN_BALTIC` |
| `issvoemning.xrm.dev` | `dist-sites/issvoemning` | `AZURE_STATIC_WEB_APPS_API_TOKEN_ISSVOEMNING` |
