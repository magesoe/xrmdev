# Field Lens — webinar demo

Only the WebResources portion of XrmBedrock is needed. The site map, address and bearing are illustrative, not live navigation. The coordinates below the map are from browser geolocation. The demo deliberately does not upload or store photos or positions. Offline means **the app shell**, not Dataverse data or an offline sign-in. Do not put sensitive content in the cached HTML. Use a separate test profile and close all clients between releases.

## Build from this folder (Linux)

Use Node.js 24 and Chromium. The [inspection page](../src/Dataverse/WebResources/src/html/inspection/)
and [service worker](../src/Dataverse/WebResources/static/worker.js) are part of the
checked-in XrmBedrock solution. No template install, .NET SDK or Dataverse connection
is needed for this rehearsal.

```bash
npm --prefix ../src/Dataverse/WebResources ci --include=dev
npm ci --include=dev
CHROMIUM=$(command -v chromium) npm test
```

For just the two rehearsal builds, run `bash build.sh` after installing WebResources dependencies.
The normal WebResources build emits V1. The rehearsal derives V2 from the bundled files
without editing the source or changing the normal build output.

`dist/v1` and `dist/v2` each contain a bundled HTML page and a separate service worker. The test runs on loopback and does not require Dataverse access. It installs the PWA in a temporary Chromium profile, launches it offline, observes the app’s own reconnect check, tests the waiting worker and checks the button position after reopening offline. For future releases, change the cache name every time the HTML changes. Keep the worker URL stable.

## Rehearsal

Use only the dedicated unmanaged `FieldLens` solution. Deploy `inspection.html` (HTML) and `worker.js` (JavaScript) under `fnp_FieldLens/html/`. Publish both web resources after import. Do not sync unrelated resources. The worker only handles navigations to the exact unversioned URL `/WebResources/fnp_FieldLens/html/inspection.html` with no query string.

1. Start with V1 in a clean test environment. Open the URL online with an authorised user. Wait for **Offline copy ready**. Try the camera, location and home-screen install on the target phone.
2. Close the app, turn on airplane mode and open it again. Check for **V1** and the button on the right.
3. Import V2 and publish both resources elsewhere in the same environment. Reopen offline: expect V1. Reconnect with Field Lens open. Its `online` handler calls `registration.update()`. Wait for the new worker to be installed and waiting.
4. Close every client controlled by the old worker. Reopen and check for **V2** and a centred button. Repeat offline.

To capture the three PNGs, set `SHOTS` to an output directory and `FIXTURE` to a test image path when running the test. The article uses WebP copies at 2× resolution (390 × 844 CSS pixels), simulated coordinates and a synthetic crack image. Physical-device install, native capture, background updates while the app is closed and session expiry are outside this simulation. The earlier routed browser installability check reported `not-from-secure-origin`.
