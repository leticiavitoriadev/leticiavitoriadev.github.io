"""Renderiza as artes HTML em PNG (tamanho exato e 2x)."""
import sys, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image
base = pathlib.Path(sys.argv[1]).resolve()
sys.argv = sys.argv[1:]
corners = (base / "corners.txt").read_text().strip()
jobs = [a.split(":") for a in sys.argv[1:]]  # arquivo:largura:altura
with sync_playwright() as p:
    b = p.chromium.launch()
    for f, w, h in jobs:
        w, h = int(w), int(h)
        html = (base / f).read_text().replace("{{CORNERS}}", corners)
        tmp = base / ("_" + f); tmp.write_text(html)
        pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=2)
        pg.goto(tmp.as_uri()); pg.wait_for_timeout(600)
        over = pg.evaluate("""[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.bottom>innerHeight+1)&&!e.closest('.glow,.dots')&&!e.classList.contains('glow')}).map(e=>e.className||e.tagName).slice(0,5)""")
        out = base / f.replace(".html", "@2x.png")
        pg.screenshot(path=str(out)); pg.close()
        Image.open(out).resize((w, h), Image.LANCZOS).save(base / f.replace(".html", ".png"))
        print(f, "overflow:", over)
    b.close()
