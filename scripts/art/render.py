"""
Render the hero sculpture (scripts/art/scene.html) to transparent stills, one per theme.

Dev-time only — three.js is NOT a dependency of the site. From the project root:

    npm i --no-save three@0.187.0
    pip install playwright pillow && python -m playwright install chromium
    python scripts/art/render.py

Writes src/assets/art/sculpture-{light,dark}-{440,880}.webp (cropped, transparent).
"""
import base64, functools, http.server, io, os, socketserver, threading
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "src", "assets", "art")
SIZE = 1400
PORT = 4199

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
handler.log_message = lambda *a: None
httpd = socketserver.TCPServer(("127.0.0.1", PORT), handler)
threading.Thread(target=httpd.serve_forever, daemon=True).start()

try:
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        for theme in ("light", "dark"):
            page = browser.new_page(viewport={"width": SIZE, "height": SIZE})
            page.goto(f"http://127.0.0.1:{PORT}/scripts/art/scene.html?theme={theme}&size={SIZE}")
            page.wait_for_function("document.title === 'rendered'", timeout=180000)
            data = page.evaluate("document.querySelector('canvas').toDataURL('image/png')")
            im = Image.open(io.BytesIO(base64.b64decode(data.split(",")[1]))).convert("RGBA")
            x0, y0, x1, y1 = im.getbbox()
            im = im.crop((x0 - 30, y0 - 30, x1 + 30, y1 + 30))
            for w in (440, 880):
                r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
                path = os.path.join(OUT, f"sculpture-{theme}-{w}.webp")
                r.save(path, "WEBP", quality=84, method=6, alpha_quality=90)
                print("wrote", os.path.relpath(path, ROOT), r.size)
        browser.close()
finally:
    httpd.shutdown()
