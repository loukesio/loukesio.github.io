"""Opens the website like a visitor would, and stops with an error if something is broken.

Run it on your computer:  python3 tests/check.py
It needs:  pip install playwright && playwright install chromium
No email is sent: the form service is replaced by a stand-in.
"""
import functools, http.server, json, pathlib, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).parent.parent).resolve()
PAGE = (ROOT / "index.html").read_text()
OPEN = "document.querySelector('section:not([hidden])').id"


def files():
    """Every picture, style and script that the page asks for must exist."""
    names = set(re.findall(r'(?:src|href)="((?!https?:|#|mailto:|data:)[^"?]+)', PAGE)) | set(re.findall(r'"(images/[^"?]+)', PAGE))
    lost = [n for n in sorted(names) if not (ROOT / n).resolve().exists()]
    assert not lost, f"missing files: {lost}"
    print(f"files: {len(names)} found")


def visit(browser, url, width, height):
    page = browser.new_page(viewport={"width": width, "height": height})
    page.set_default_timeout(60000)
    errors, sent = [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)

    def form(route):
        head = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*"}
        if route.request.method == "POST":
            sent.append(json.loads(route.request.post_data))
        route.fulfill(json={"success": "true"}, headers=head)

    page.route("https://formsubmit.co/**", form)
    page.goto(url)

    # every tab opens its own page
    tabs = page.evaluate("[...document.querySelectorAll('.links [data-go]')].map(a => a.getAttribute('href').slice(1))")
    assert len(tabs) >= 8, tabs
    for tab in tabs:
        page.evaluate(f"document.querySelector('.links [href=\"#{tab}\"]').click()")
        assert page.evaluate(OPEN) == tab, f"the tab {tab} opened {page.evaluate(OPEN)}"
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"{tab} is wider than the screen"

    # the form sends the message once
    page.evaluate("""() => { const f = document.querySelector('[data-mail]');
        for (const [k, v] of [['name', 'Test'], ['email', 'test@example.org'], ['message', 'Hello']]) f.elements[k].value = v; f.requestSubmit(); }""")
    page.wait_for_function("document.querySelector('.said').textContent.startsWith('Thank you')")
    assert len(sent) == 1 and sent[0]["message"] == "Hello", sent

    # the swim starts when asked, and Escape always stops it
    page.evaluate("document.querySelector('.name').click()")
    page.evaluate("[...document.querySelectorAll('[data-swim]')].find(b => b.offsetParent).click()")
    page.wait_for_function("document.getElementById('site').dataset.play === '1'")
    page.keyboard.press("Escape")
    page.wait_for_function("document.getElementById('site').dataset.play === '0'")

    # the depth scale, on wide screens
    if width > 900:
        page.evaluate("document.querySelector('[data-deep=\"1\"]').click()")
        page.wait_for_function("parseFloat(document.querySelector('[data-mark]').style.top) > 90")

    # links to the old address still open the right page
    page.goto(url + "ocean/#cv")
    page.wait_for_url(url + "#cv")
    page.wait_for_function(f"document.querySelector('section:not([hidden])')?.id === 'cv'")

    assert not errors, errors
    print(f"{width} x {height}: {len(tabs)} tabs, form, swim and Escape work")
    page.close()


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


files()
http.server.ThreadingHTTPServer.request_queue_size = 128  # many pictures load at once
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--mute-audio"])
    for size in ((1440, 900), (390, 844)):
        visit(browser, f"http://127.0.0.1:{server.server_port}/", *size)
    browser.close()
print("all good")
