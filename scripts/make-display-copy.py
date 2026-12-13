#!/usr/bin/env python3
"""
Make a web-safe display copy of a certificate image, with optional masked areas.

    python scripts/make-display-copy.py ORIGINAL.jpg public/certificates/name.webp \
        --mask 0.06,0.03,0.34,0.10 --label "serial removed" --thumb public/certificates/thumbs/name.webp

--mask takes x0,y0,x1,y1 as fractions of the image width/height (0–1) and can be
repeated. Each masked area is covered with a solid labelled block. The original
file is never modified. For a PDF, export page 1 to an image first, e.g.
`pdftoppm -r 150 -png -singlefile cert.pdf cert`.

Requires Pillow (pip install pillow).
"""
import argparse
from PIL import Image, ImageDraw, ImageFont


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dest")
    ap.add_argument("--mask", action="append", default=[], help="x0,y0,x1,y1 as fractions")
    ap.add_argument("--label", default="removed")
    ap.add_argument("--max", type=int, default=1500, help="longest side of the display copy")
    ap.add_argument("--thumb", help="optional thumbnail path (640px)")
    args = ap.parse_args()

    im = Image.open(args.src)
    im = im.convert("RGB")
    w, h = im.size
    draw = ImageDraw.Draw(im)
    for spec in args.mask:
        x0, y0, x1, y1 = (float(v) for v in spec.split(","))
        box = (int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h))
        draw.rounded_rectangle(box, radius=max(2, int(h * 0.006)), fill=(226, 229, 236))
        size = max(10, int((box[3] - box[1]) * 0.42))
        try:
            font = ImageFont.truetype("DejaVuSans.ttf", size)
        except OSError:
            font = ImageFont.load_default()
        draw.text(((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), args.label, font=font, fill=(95, 102, 120), anchor="mm")

    im.thumbnail((args.max, args.max), Image.LANCZOS)
    im.save(args.dest, "WEBP", quality=80, method=6)
    print(f"wrote {args.dest} {im.size[0]}x{im.size[1]}")
    if args.thumb:
        t = im.copy()
        t.thumbnail((640, 640), Image.LANCZOS)
        t.save(args.thumb, "WEBP", quality=78, method=6)
        print(f"wrote {args.thumb} {t.size[0]}x{t.size[1]}")


if __name__ == "__main__":
    main()
