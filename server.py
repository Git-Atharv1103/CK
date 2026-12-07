"""Tiny local server with history-route fallback for the static Aanant website."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent


class SiteHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        clean = urlsplit(path).path.lstrip("/")
        if not clean:
            return str(ROOT / "index.html")
        candidate = (ROOT / clean).resolve()
        try:
            candidate.relative_to(ROOT)
        except ValueError:
            return str(ROOT / "index.html")
        if not candidate.exists() and not Path(clean).suffix:
            return str(ROOT / "index.html")
        return str(candidate)


if __name__ == "__main__":
    address = ("127.0.0.1", 4173)
    print(f"Aanant Enterprises site: http://{address[0]}:{address[1]}")
    ThreadingHTTPServer(address, SiteHandler).serve_forever()
