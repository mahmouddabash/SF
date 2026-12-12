# Stamp asset URLs with a short content hash (?v=...) in every HTML page, so browsers fetch new
# CSS/JS as soon as they change. Rerun after editing anything in assets/.
import hashlib, re, glob, os, sys
root = sys.argv[1]
ver = {}
for a in ["assets/main.js", "assets/style.css", "assets/preferences.js"]:
    ver[a] = hashlib.sha256(open(os.path.join(root, a), "rb").read()).hexdigest()[:8]
changed = 0
for f in glob.glob(os.path.join(root, "*.html")) + glob.glob(os.path.join(root, "ar", "*.html")):
    h = open(f, encoding="utf-8").read()
    h2 = h
    for a, v in ver.items():
        h2 = re.sub(r'(["\'])(/|\.\./)?' + re.escape(a) + r'(\?v=[0-9a-f]+)?\1', lambda m: f'{m.group(1)}{m.group(2) or ""}{a}?v={v}{m.group(1)}', h2)
    if h2 != h:
        open(f, "w", encoding="utf-8").write(h2); changed += 1
print("pages stamped:", changed, ver)
