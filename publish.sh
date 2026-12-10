#!/bin/bash
# Publica una versión nueva: ./publish.sh <versión> "mensaje"   (ej: ./publish.sh 0.1.1 "arreglo X")
# Versionamiento 0.MENOR.PARCHE: parche = arreglo o ajuste chico; menor = funcionalidad nueva; 1.0.0 = primer lanzamiento grande.
# Cambia la versión en los 3 archivos, valida que nada quede vacío o roto, y recién ahí hace push.
set -euo pipefail
cd "$(dirname "$0")"
V="$1"; MSG="$2"
[[ "$V" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "ABORTADO: la versión debe ser tipo 0.1.1"; exit 1; }
sed -i '' -E "s/const APP_VERSION = '[^']*';/const APP_VERSION = 'v$V';/" app.js
sed -i '' -E "s/\?v=[0-9a-z.]+/?v=$V/g" index.html
sed -i '' -E "s/const CACHE = '[^']*';/const CACHE = 'gym-v$V';/" sw.js
printf '{"v":"%s"}\n' "$V" > version.json
for f in index.html style.css app.js sync.js routine.js sw.js manifest.webmanifest; do
  [ "$(wc -c < "$f")" -gt 300 ] || { echo "ABORTADO: $f está vacío o truncado"; exit 1; }
done
for f in app.js sync.js routine.js sw.js; do node --check "$f"; done
grep -q "APP_VERSION = 'v$V'" app.js && [ "$(grep -c "?v=$V" index.html)" -eq 4 ] && grep -q "gym-v$V" sw.js || { echo "ABORTADO: versión mal aplicada"; exit 1; }
git add -A
git commit -qm "v$V: $MSG

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git push -q
echo "Publicado v$V ($(git log --oneline -1 | cut -c1-7)). Esperando a GitHub Pages…"
for i in $(seq 1 30); do
  live=$(curl -s "https://francis327.github.io/gym-tracker/app.js?v=$V&t=$RANDOM" | grep -o "APP_VERSION = '[^']*'" || true)
  [ "$live" = "APP_VERSION = 'v$V'" ] && { echo "En línea: v$V"; exit 0; }
  sleep 8
done
echo "AVISO: tras 4 min la versión en línea no es v$V"; exit 1
