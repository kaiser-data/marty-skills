#!/bin/sh
# Screenshot a local HTML page at desktop (1440) and phone (390) widths, light and dark.
# Usage: shot.sh page.html [outdir] [anchor-id]
# Writes <outdir>/<name>[-anchor]-{desktop,phone}-{light,dark}.png and prints the paths.
#
# Headless Chrome clamps windows to >= 500px wide, so the page is rendered inside an
# iframe of the exact width (true 390px phone layout), and the anchor is scrolled to
# without smooth scrolling. Also reports horizontal overflow per render.
set -eu
page=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
out=${2:-${TMPDIR:-/tmp}/martin-uix-shots}
anchor=${3:-}
mkdir -p "$out"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$chrome" ] || chrome=$(command -v chromium || command -v google-chrome || true)
[ -n "$chrome" ] || { echo "no Chrome/Chromium found" >&2; exit 1; }
name=$(basename "$page" .html)${anchor:+-$anchor}
wrap="$out/.wrap.html"
for theme in light dark; do
  for spec in desktop:1440 phone:390; do
    label=${spec%%:*}; w=${spec#*:}; h=1600
    cat > "$wrap" <<EOF
<!doctype html><html><head><style>html,body{margin:0;background:#888}body{display:flex;justify-content:center}iframe{border:0;display:block;flex:none}</style></head><body>
<iframe id="f" src="file://$page" width="$w" height="$h"></iframe>
<script>
f.onload=function(){var d=f.contentDocument;d.documentElement.style.scrollBehavior='auto';
 d.documentElement.setAttribute('data-theme','$theme');
 var a='$anchor'; if(a){var e=d.getElementById(a); if(e) e.scrollIntoView();}
 var W=d.documentElement.clientWidth, SW=d.documentElement.scrollWidth;
 document.title=SW>W+1?('OVERFLOW '+SW+'>'+W):'ok';};
</script></body></html>
EOF
    file="$out/$name-$label-$theme.png"
    win=$([ "$w" -lt 500 ] && echo 500 || echo "$w")
    "$chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
      --window-size="$win,$h" --virtual-time-budget=4000 \
      --screenshot="$file" "file://$wrap" >/dev/null 2>&1 || true
    status=$("$chrome" --headless=new --disable-gpu --allow-file-access-from-files \
      --window-size="$win,$h" --virtual-time-budget=4000 --dump-dom "file://$wrap" 2>/dev/null \
      | sed -n 's:.*<title>\([^<]*\)</title>.*:\1:p' | head -1)
    if [ -f "$file" ] && [ "$w" -lt 500 ]; then
      # centred crop matches the centred iframe
      sips --cropToHeightWidth "$h" "$w" "$file" >/dev/null 2>&1 || true
    fi
    [ -f "$file" ] && echo "$file  [${status:-unknown}]"
  done
done
rm -f "$wrap"
