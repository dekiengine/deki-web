"""Tell search engines which pages of dekiengine.com changed, over IndexNow.

IndexNow is read by Bing (which ChatGPT search and Copilot use), Yandex,
Naver, Seznam and others; one submission reaches all of them. Google does not
take part: it reads the sitemap, whose lastmod comes from git.

The script compares two Hugo builds, the site before a push and after it, and
submits every page in the new sitemaps whose HTML changed or is new, plus the
pages that were removed (so they are recrawled and dropped). If the old build
has no key file (the first run, or a new key), every page is submitted.

    python tools/indexnow.py --old /tmp/old --new /tmp/new [--dry-run]

The key is the name of static/<key>.txt, which holds the key itself, as
IndexNow requires. It is public by design: it only proves the submission
comes from whoever controls the site.
"""

import argparse
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

SITE = "https://dekiengine.com"
ENDPOINT = "https://api.indexnow.org/indexnow"
# Our own name, not Python's (Python-urllib/...), which Cloudflare refuses.
USER_AGENT = "deki-web-indexnow/1"
KEY_RE = re.compile(r"^[0-9a-f]{32}$")
BATCH = 10000  # IndexNow's limit per request
RETRIES = 15
RETRY_WAIT = 60  # seconds


def find_key(static_dir: pathlib.Path) -> str:
    keys = [p.stem for p in static_dir.glob("*.txt")
            if KEY_RE.match(p.stem) and p.read_text().strip() == p.stem]
    if len(keys) != 1:
        sys.exit(f"expected one IndexNow key file in {static_dir}, found {keys}")
    return keys[0]


def sitemap_urls(public: pathlib.Path) -> set:
    """Every page URL in the build's sitemaps (the index points at one per language)."""
    urls = set()
    for sitemap in public.rglob("sitemap.xml"):
        for loc in re.findall(r"<loc>([^<]+)</loc>", sitemap.read_text(encoding="utf-8")):
            if not loc.endswith("sitemap.xml"):
                urls.add(loc.strip())
    return urls


def page_file(public: pathlib.Path, url: str) -> pathlib.Path:
    path = urllib.parse.unquote(urllib.parse.urlparse(url).path)
    if path.endswith("/"):
        path += "index.html"
    return public / path.lstrip("/")


def changed_urls(old: pathlib.Path, new: pathlib.Path, key: str) -> list:
    new_urls = sitemap_urls(new)
    if not old.is_dir() or not (old / f"{key}.txt").is_file():
        print("No earlier build with this key: submitting every page.")
        return sorted(new_urls)
    old_urls = sitemap_urls(old)
    changed = set()
    for url in new_urls:
        before, after = page_file(old, url), page_file(new, url)
        if not before.is_file() or before.read_bytes() != after.read_bytes():
            changed.add(url)
    changed |= old_urls - new_urls  # removed pages
    return sorted(changed)


def submit(urls: list, key: str) -> None:
    host = urllib.parse.urlparse(SITE).netloc
    for i in range(0, len(urls), BATCH):
        body = json.dumps({
            "host": host,
            "key": key,
            "keyLocation": f"{SITE}/{key}.txt",
            "urlList": urls[i:i + BATCH],
        }).encode()
        req = urllib.request.Request(ENDPOINT, data=body, method="POST",
                                     headers={"Content-Type": "application/json; charset=utf-8",
                                              "User-Agent": USER_AGENT})
        # A new key is checked by fetching it from the site, which takes a few
        # minutes; until then IndexNow answers 403 SiteVerificationNotCompleted.
        for attempt in range(1, RETRIES + 1):
            try:
                with urllib.request.urlopen(req, timeout=30) as resp:
                    print(f"IndexNow answered {resp.status} for {len(urls[i:i + BATCH])} URLs", flush=True)
                break
            except urllib.error.HTTPError as err:
                detail = err.read().decode(errors="replace")
                waiting = (err.code == 403 and "SiteVerificationNotCompleted" in detail) or err.code == 429
                if not waiting or attempt == RETRIES:
                    sys.exit(f"IndexNow refused the submission: {err.code} {detail}")
                print(f"IndexNow is not ready ({err.code}), trying again in {RETRY_WAIT} s", flush=True)
                time.sleep(RETRY_WAIT)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--old", type=pathlib.Path, required=True, help="the build before the push (may not exist)")
    ap.add_argument("--new", type=pathlib.Path, required=True, help="the build after the push")
    ap.add_argument("--static", type=pathlib.Path, default=pathlib.Path("static"))
    ap.add_argument("--dry-run", action="store_true", help="list the URLs, submit nothing")
    args = ap.parse_args()

    key = find_key(args.static)
    urls = changed_urls(args.old, args.new, key)
    for url in urls:
        print(url)
    print(f"{len(urls)} changed pages", flush=True)
    if urls and not args.dry_run:
        submit(urls, key)


if __name__ == "__main__":
    main()
