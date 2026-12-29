#!/usr/bin/env bash
# Use a dedicated generated project: the build clears its dist directory.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
cd "${1:?Supply the path to the generated FieldLens project}/src/Dataverse/WebResources"
page=src/html/inspection
mkdir -p "$page"
for release in 1 2; do
  cp "$here"/inspection/* "$page/"
  if [ "$release" = 2 ]; then
    sed -i 's/V1/V2/g' "$page/index.html"
  fi
  npm run build
  out="$here/dist/v$release"
  mkdir -p "$out"
  cp dist/fnp_FieldLens/html/inspection.html "$out/"
  sed -e "s/v1/v$release/g" -e "s/V1/V$release/g" "$here/worker.js" > "$out/worker.js"
done
