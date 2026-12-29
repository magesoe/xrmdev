#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
web=../src/Dataverse/WebResources
npm --prefix "$web" run build
bundle="$web/dist/fnp_FieldLens/html"
mkdir -p dist/v1 dist/v2
cp "$bundle/inspection.html" "$bundle/worker.js" dist/v1/
# V2 only changes the release marker (which selects the centred layout) and cache.
# Leave both the checked-in source and the normal XrmSync output at V1.
sed 's/data-release="V1"/data-release="V2"/; s/>V1</>V2</' dist/v1/inspection.html > dist/v2/inspection.html
sed 's/field-lens-v1/field-lens-v2/; s/data-release="V1"/data-release="V2"/' dist/v1/worker.js > dist/v2/worker.js
