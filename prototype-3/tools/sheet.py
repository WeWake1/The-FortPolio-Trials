"""One picture out of many: python tools/sheet.py out.jpg columns a.jpg b.jpg ..."""
import sys
from PIL import Image
o, n, *f = sys.argv[1:]; n = int(n); a = [Image.open(x).convert("RGB") for x in f]; w = 1800 // n; a = [i.resize((w, w * i.height // i.width), Image.LANCZOS) for i in a]; h = max(i.height for i in a); s = Image.new("RGB", (w * n, h * -(-len(a) // n)))
for k, i in enumerate(a): s.paste(i, ((k % n) * w, k // n * h))
s.save(o, quality=88)
