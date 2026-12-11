#!/usr/bin/env bash
# Prints resume/resume.html to public/resume.pdf with headless Chrome.
# Usage: ./resume/build.sh [output.pdf]
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="${1:-$here/../public/resume.pdf}"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$out" "file://$here/resume.html" 2>/dev/null
echo "Wrote $out"
