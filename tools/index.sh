#!/bin/sh
# Prints a landing page: one card per top-level folder with an index.html.
# From each game's own files it reads: <title>, <meta name="description">, and thumb.(svg|png|jpg|webp).
cat <<'HTML'
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Games</title>
<style>
:root{color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;font:16px/1.45 system-ui,sans-serif;background:#12121a;color:#eee;padding:2.5rem 1rem}
main{max-width:56rem;margin:0 auto}
h1{font-size:1.6rem;margin:0 0 .25rem}
.sub{color:#9a9ab0;margin:0 0 1.75rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(15rem,1fr));gap:1rem}
a.card{display:block;background:#1c1c28;border:1px solid #2a2a3c;border-radius:.9rem;overflow:hidden;color:inherit;text-decoration:none;transition:transform .15s,border-color .15s}
a.card:hover,a.card:focus-visible{transform:translateY(-3px);border-color:#7fe0b8;outline:none}
.pic{aspect-ratio:16/10;background:#262638 center/cover no-repeat;display:block;width:100%;object-fit:cover}
.body{display:block;padding:.8rem 1rem 1rem}
.body b{display:block;font-size:1.05rem;margin-bottom:.2rem}
.body span{display:block;color:#b4b4c8;font-size:.92rem}
@media (prefers-reduced-motion:reduce){a.card{transition:none}}
</style></head><body><main><h1>Games</h1><p class="sub">Little games that run right in your browser.</p><div class="grid">
HTML
esc() { sed -e 's/&/\&amp;/g' -e 's/</\&lt;/g' -e 's/>/\&gt;/g' -e 's/"/\&quot;/g'; }
for d in */; do
  d=${d%/}
  [ -f "$d/index.html" ] || continue
  title=$(sed -n 's:.*<title>\(.*\)</title>.*:\1:p' "$d/index.html" | head -1)
  desc=$(sed -n 's:.*<meta name="description" content="\([^"]*\)".*:\1:p' "$d/index.html" | head -1)
  pic=""
  for ext in svg png jpg webp; do [ -f "$d/thumb.$ext" ] && { pic="$d/thumb.$ext"; break; }; done
  printf '<a class="card" href="%s/">' "$d"
  if [ -n "$pic" ]; then
    case "$pic" in *.svg) mime=image/svg+xml;; *.png) mime=image/png;; *.jpg) mime=image/jpeg;; *) mime=image/webp;; esac
    # inlined, so the card never depends on a second request (a CDN once served an empty copy of the file)
    printf '<img class="pic" src="data:%s;base64,%s" alt="">' "$mime" "$(base64 -w0 "$pic")"
  else printf '<span class="pic"></span>'; fi
  printf '<span class="body"><b>%s</b><span>%s</span></span></a>\n' "$(printf '%s' "${title:-$d}" | esc)" "$(printf '%s' "$desc" | esc)"
done
echo '</div></main></body></html>'
