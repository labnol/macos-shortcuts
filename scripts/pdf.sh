#!/bin/sh
# Rebuild cheatsheet.pdf and the keyboard images from shortcuts.html.
set -eu
cd "$(dirname "$0")/.."
profile=$(mktemp -d) # A separate profile, so this works while Chrome is open
trap 'rm -rf "$profile"' EXIT
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir="$profile" \
  --no-pdf-header-footer --print-to-pdf="$PWD/cheatsheet.pdf" "file://$PWD/shortcuts.html"
node scripts/images.mjs
# Chrome stamps the build time into the PDF. Keep the committed copy when nothing else changed
undated() { LC_ALL=C grep -av -e /CreationDate -e /ModDate; }
if [ "$(git show :cheatsheet.pdf | undated | md5)" = "$(undated < cheatsheet.pdf | md5)" ]; then git checkout -q cheatsheet.pdf; fi
