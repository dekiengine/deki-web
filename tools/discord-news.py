"""Announce new posts of dekiengine.com on the Discord server.

The script compares the news feeds of two Hugo builds, the site before a push
and after it, and sends one card for every post that is only in the new one: its
title, which links to it, its summary and its picture. English posts only, so a
post and its translations are one card.

    python tools/discord-news.py --old /tmp/old --new /tmp/new [--dry-run]

One post of the site, by the last part of its address, new or not:

    python tools/discord-news.py --new /tmp/new --post deki-0-71-home-assistant-panel

The channel is the webhook in the environment variable DISCORD_NEWS_WEBHOOK
(Discord: the channel's settings, Integrations, Webhooks). Whoever has that
address can write in the channel, so it is a secret and is never printed.
Without it, or without an earlier build to compare with, nothing is sent.
"""

import argparse
import html
import html.parser
import json
import os
import pathlib
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree

USER_AGENT = "deki-web-discord-news/1"
# More new posts than this in one push is a mistake in the comparison.
MOST = 3
RETRIES = 5
# The line at the card's left, in the site's blue.
COLOR = 0x2B85C4


def posts(build: pathlib.Path) -> dict:
    """The posts in a build's news feed, newest first: address -> (title, summary)."""
    feed = xml.etree.ElementTree.parse(build / "blog" / "index.xml")
    # The feed's texts are HTML, where a quote is &quot;.
    return {item.findtext("link"): tuple(html.unescape(item.findtext(part) or "") for part in ("title", "description"))
            for item in feed.iter("item")}


class StructuredData(html.parser.HTMLParser):
    """What a page says of itself in JSON-LD."""

    def __init__(self) -> None:
        super().__init__()
        self.blocks = []
        self._inside = False

    def handle_starttag(self, tag: str, attrs: list) -> None:
        self._inside = tag == "script" and dict(attrs).get("type") == "application/ld+json"

    def handle_endtag(self, tag: str) -> None:
        self._inside = False

    def handle_data(self, data: str) -> None:
        if self._inside:
            self.blocks.append(json.loads(data))


def cover(page: pathlib.Path) -> str:
    """The address of a post's cover, or "". Not its og:image: the name of that
    one depends on the machine that built the site, and this is not the one
    that built what is online."""
    data = StructuredData()
    data.feed(page.read_text(encoding="utf-8"))
    nodes = [node for block in data.blocks for node in (block.get("@graph", [block]) if isinstance(block, dict) else block)]
    return next((node["image"] for node in nodes if "headline" in node and isinstance(node.get("image"), str)), "")


def message(build: pathlib.Path, url: str, title: str, summary: str) -> dict:
    page = build / urllib.parse.urlparse(url).path.strip("/") / "index.html"
    picture = cover(page)
    card = {"title": title[:256], "url": url, "description": summary[:4096], "color": COLOR}
    if picture:
        card["image"] = {"url": picture}
    # A post's text never pings anyone.
    return {"embeds": [card], "allowed_mentions": {"parse": []}}


def send(webhook: str, body: dict) -> None:
    request = urllib.request.Request(webhook + "?wait=true", data=json.dumps(body).encode(),
                                     headers={"Content-Type": "application/json", "User-Agent": USER_AGENT})
    for attempt in range(RETRIES):
        try:
            with urllib.request.urlopen(request, timeout=30):
                return
        except urllib.error.HTTPError as error:
            # Only these say that the message was not taken and may be later.
            if error.code != 429 and error.code < 500:
                sys.exit(f"::error::Discord refused the message: {error.code}")
            print(f"Discord answered {error.code}, trying again")
        time.sleep(5 * (attempt + 1))
    sys.exit("::error::Discord did not take the message")


def new_posts(old: pathlib.Path, new: pathlib.Path) -> list:
    """The posts that only the new build has, as (address, title, summary)."""
    if not (old / "blog" / "index.xml").exists():
        print("No earlier build to compare with.")
        return []
    before = posts(old)
    fresh = [(url, *text) for url, text in posts(new).items() if url not in before]
    if len(fresh) > MOST:
        sys.exit(f"::error::{len(fresh)} new posts at once: nothing is announced")
    return fresh


def announce(build: pathlib.Path, fresh: list, dry_run: bool) -> None:
    if not fresh:
        print("No new posts.")
        return
    webhook = os.environ.get("DISCORD_NEWS_WEBHOOK", "").strip()
    for url, title, summary in reversed(fresh):
        body = message(build, url, title, summary)
        if dry_run or not webhook:
            print(f"Would announce: {json.dumps(body, ensure_ascii=False)}")
            continue
        send(webhook, body)
        print(f"Announced: {url}")
    if not webhook and not dry_run:
        print("::warning::There is a post to announce, but DISCORD_NEWS_WEBHOOK is not set.")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--old", type=pathlib.Path)
    parser.add_argument("--new", type=pathlib.Path, required=True)
    parser.add_argument("--post", help="announce this one, whether it is new or not")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    if args.post:
        fresh = [(url, *text) for url, text in posts(args.new).items()
                 if url.rstrip("/").rsplit("/", 1)[-1] == args.post]
        if not fresh:
            sys.exit(f"::error::There is no post {args.post}")
    elif args.old is None:
        parser.error("--old or --post is needed")
    else:
        fresh = new_posts(args.old, args.new)
    announce(args.new, fresh, args.dry_run)


if __name__ == "__main__":
    main()
