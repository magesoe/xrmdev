# Field Lens — webinar demo

Only the WebResources portion of XrmBedrock is needed. The site map, address and bearing are illustrative, not live navigation. The coordinates below the map are from browser geolocation. The demo deliberately does not upload or store photos or positions. Offline means **the app shell**, not Dataverse data or an offline sign-in. Do not put sensitive content in the cached HTML. Use a separate test profile and close all clients between releases.

## Build from this folder (Linux)

Use a fresh generated project, .NET 10, Node and Chromium. Tested with Node 26.13.1, Chrome for Testing 158 and XrmBedrock c6ca1a73f7cdc2c2c5642b7412e8d03a49c06216. `--allow-scripts no` skips the interactive post-setup; the CLI may report that the post-action was blocked after creating the project. No plugin or Azure setup is needed.

```bash
gh repo clone context-and-oss/XrmBedrock /tmp/bedrock
git -C /tmp/bedrock checkout c6ca1a73f7cdc2c2c5642b7412e8d03a49c06216
dotnet new install /tmp/bedrock
dotnet new xrmbedrock -n FieldLens -o /tmp/FieldLens --company-name FieldNotes --solution FieldLens --publisher-prefix fnp --dev-url "$DataverseUrl" --allow-scripts no
(cd /tmp/FieldLens/src/Dataverse/WebResources && npm ci --include=dev && npm test)
bash build.sh /tmp/FieldLens
npm install --prefix . --no-save --package-lock=false playwright-core@1.66.1
CHROMIUM=$(command -v chromium) node --test offline.test.mjs
```

`dist/v1` and `dist/v2` each contain a bundled HTML page and a separate service worker. The test runs on loopback and does not require Dataverse access. It installs the PWA in a temporary Chromium profile, launches it offline, observes the app’s own reconnect check, tests the waiting worker and checks the button position after reopening offline. For future releases, change the cache name every time the HTML changes. Keep the worker URL stable.

## Rehearsal

Use only the dedicated unmanaged `FieldLens` solution. Deploy `inspection.html` (HTML) and `worker.js` (JavaScript) under `fnp_FieldLens/html/`. Publish both web resources after import. Do not sync unrelated resources. The worker only handles navigations to the exact unversioned URL `/WebResources/fnp_FieldLens/html/inspection.html` with no query string.

1. Start with V1 in a clean test environment. Open the URL online with an authorised user. Wait for **Offline copy ready**. Try the camera, location and home-screen install on the target phone.
2. Close the app, turn on airplane mode and open it again. Check for **V1** and the button on the right.
3. Import V2 and publish both resources elsewhere in the same environment. Reopen offline: expect V1. Reconnect with Field Lens open. Its `online` handler calls `registration.update()`. Wait for the new worker to be installed and waiting.
4. Close every client controlled by the old worker. Reopen and check for **V2** and a centred button. Repeat offline.

The playground runs 2.4.0.0. The ignored `dist/FieldLens_*_4_0_0.zip` files are local rehearsal packages; only 2.4 was imported for this revision. Both deployed resources matched the build byte for byte. Chromium used a managed connection for authentication at the Dataverse URL and reopened it offline from the service worker. The V1 → V2 simulation used the local builds. To capture the three PNGs, set `SHOTS` to an output directory and `FIXTURE` to a test image path when running the test. The article uses WebP copies at 2× resolution (390 × 844 CSS pixels), simulated coordinates and a synthetic crack image. Physical-device install, native capture, background updates while the app is closed and session expiry are outside this simulation. The earlier routed browser installability check reported `not-from-secure-origin`.
