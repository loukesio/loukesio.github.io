"""Draws the equations of the deep water into ocean/images/a_sums.png, one per row.

Change a line below, run  python3 tools/equations.py , and keep the order: `sums` in ocean/index.html says where each row floats.
"""
import pathlib
from playwright.sync_api import sync_playwright

i = lambda s: f"<mi>{s}</mi>"
o = lambda s: f"<mo>{s}</mo>"
n = lambda s: f"<mn>{s}</mn>"
t = lambda s: f"<mtext>{s}</mtext>"
row = lambda *x: "<mrow>" + "".join(x) + "</mrow>"
frac = lambda a, b: f"<mfrac><mrow>{a}</mrow><mrow>{b}</mrow></mfrac>"
sub = lambda a, b: f"<msub><mrow>{a}</mrow><mrow>{b}</mrow></msub>"
sup = lambda a, b: f"<msup><mrow>{a}</mrow><mrow>{b}</mrow></msup>"
bar = lambda a: f"<mover><mrow>{a}</mrow><mo stretchy='false'>¯</mo></mover>"

ROWS = [
    ("Logistic growth", frac(i("d") + i("N"), i("d") + i("t")) + o("=") + i("r") + i("N") + row(o("("), n(1), o("−"), frac(i("N"), i("K")), o(")"))),
    ("MacArthur: species share resources", frac(i("d") + sub(i("N"), i("i")), i("d") + i("t")) + o("=") + sub(i("N"), i("i")) + row(o("("), "<munder><mo>∑</mo><mi>j</mi></munder>", sub(i("c"), i("i") + i("j")), sub(i("w"), i("j")), sub(i("R"), i("j")), o("−"), sub(i("m"), i("i")), o(")"))),
    ("Breeder’s equation", i("R") + o("=") + sup(i("h"), n(2)) + i("S")),
    ("Fourier transform", "<mover><mi>f</mi><mo stretchy='false'>^</mo></mover>" + row(o("("), i("ξ"), o(")")) + o("=") + "<msubsup><mo>∫</mo><mrow><mo>−</mo><mi>∞</mi></mrow><mi>∞</mi></msubsup>" + i("f") + row(o("("), i("x"), o(")")) + "<mspace width='.15em'/>" + sup(i("e"), o("−") + n(2) + i("π") + i("i") + i("x") + i("ξ")) + "<mspace width='.15em'/>" + i("d") + i("x")),
    ("Attention: how AI reads", t("softmax") + row(o("("), frac(i("Q") + sup(i("K"), i("T")), "<msqrt>" + sub(i("d"), i("k")) + "</msqrt>"), o(")")) + i("V")),
    ("Price equation: evolution", bar(i("w")) + "<mspace width='.1em'/>" + i("Δ") + bar(i("z")) + o("=") + t("Cov") + row(o("("), i("w"), o(","), i("z"), o(")")) + o("+") + t("E") + row(o("("), i("w"), i("Δ"), i("z"), o(")"))),
]
W, H = 900, 260
HTML = f"""<style>body{{margin:0;background:#000;color:#fff}}div{{width:{W}px;height:{H}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;overflow:hidden}}
math{{font-size:58px}}p{{margin:0;font:500 27px "IBM Plex Mono",Menlo,monospace;letter-spacing:.05em;text-transform:uppercase;color:#e6e6e6}}</style>""" + "".join(f"<div><math display='block'>{m}</math><p>{name}</p></div>" for name, m in ROWS)
out = pathlib.Path(__file__).parent.parent / "ocean/images/a_sums.png"
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    page = b.new_page(viewport={"width": W, "height": H * len(ROWS)})
    page.set_content(HTML)
    page.screenshot(path=out)
    b.close()
from PIL import Image
Image.open(out).convert("L").save(out, optimize=True)
