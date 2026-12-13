#!/bin/sh
# Prints a landing page linking every top-level folder that has an index.html.
cat <<'HTML'
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Games</title>
<style>
body{font:16px system-ui,sans-serif;background:#111;color:#eee;max-width:32rem;margin:3rem auto;padding:0 1rem}
a{display:block;padding:.9rem 1rem;margin:.5rem 0;background:#1d1d1d;border-radius:.5rem;color:#7fe0b8;text-decoration:none}
a:hover{background:#262626}
</style></head><body><h1>Games</h1>
HTML
for d in */; do
  d=${d%/}
  [ -f "$d/index.html" ] || continue
  t=$(sed -n 's:.*<title>\(.*\)</title>.*:\1:p' "$d/index.html" | head -1)
  printf '<a href="%s/">%s</a>\n' "$d" "${t:-$d}"
done
echo '</body></html>'
