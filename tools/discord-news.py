"""Announce new posts and versions of dekiengine.com on the Discord server.

The script compares the news feeds of two Hugo builds, the site before a push
and after it, and sends one card for every post that is only in the new one: its
title, which links to it, its summary and its picture. English posts only, so a
post and its translations are one card.

    python tools/discord-news.py --old /tmp/old --new /tmp/new [--dry-run]

A small version, 0.72.1 and not 0.72.0, has no post. With the changelog from
before the push it gets a card too: what changed for the editor's users, and a
link to the changelog page. A version ending in .0 is announced by its post.

    python tools/discord-news.py ... --old-changelog /tmp/oldsrc/data/changelog.json

One post, by the last part of its address, or one version, new or not:

    python tools/discord-news.py --new /tmp/new --only deki-0-71-home-assistant-panel
    python tools/discord-news.py --new /tmp/new --only 0.72.1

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
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree

USER_AGENT = "deki-web-discord-news/1"
SITE = "https://dekiengine.com"
# What every release writes, for the changelog page.
CHANGELOG = pathlib.Path(__file__).resolve().parent.parent / "data" / "changelog.json"
# More new cards than this in one push is a mistake in the comparison.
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


def card(url: str, title: str, text: str, picture: str = "") -> dict:
    fields = {"title": title[:256], "url": url, "description": text[:4096], "color": COLOR}
    if picture:
        fields["image"] = {"url": picture}
    return fields


def post_card(build: pathlib.Path, url: str, title: str, summary: str) -> dict:
    page = build / urllib.parse.urlparse(url).path.strip("/") / "index.html"
    return card(url, title, summary, cover(page))


def versions(changelog: pathlib.Path) -> dict:
    """The versions in a changelog, newest first: version -> what changed in it."""
    releases = json.loads(changelog.read_text(encoding="utf-8"))["releases"]
    return {release["version"]: release["parts"] for release in releases}


def flowing(text: str) -> str:
    """Markdown with each paragraph and list item on one line: Discord shows
    every line break, and a changelog's lines are cut at 80 characters."""
    return re.sub(r"(?<=\S)\n[ \t]*(?![-*#\s]|\d+\. )", " ", text)


def version_card(version: str, parts: list) -> dict:
    # The first part is the editor's, which tells what its users notice. A link
    # to a file of its repository goes to that file on GitHub.
    files = f"](https://github.com/dekiengine/{parts[0]['ids'][0]}/blob/{version}/"
    text = re.sub(r"\]\((?![a-z]+:)", files, flowing(parts[0]["text"]))
    return card(f"{SITE}/changelog/#{version}", f"Deki {version}", text)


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
    """The cards of the posts that only the new build has, oldest first."""
    if not (old / "blog" / "index.xml").exists():
        print("No earlier build to compare with.")
        return []
    before = posts(old)
    return [post_card(new, url, *text) for url, text in reversed(posts(new).items()) if url not in before]


def new_versions(old: pathlib.Path, new: pathlib.Path) -> list:
    """The cards of the small versions that only the new changelog has, oldest first."""
    if not old.exists():
        print("No earlier changelog to compare with.")
        return []
    before = versions(old)
    return [version_card(version, parts) for version, parts in reversed(versions(new).items())
            if version not in before and not version.endswith(".0")]


def only(build: pathlib.Path, changelog: pathlib.Path, name: str) -> dict:
    """The card of one post or version."""
    for url, text in posts(build).items():
        if url.rstrip("/").rsplit("/", 1)[-1] == name:
            return post_card(build, url, *text)
    parts = versions(changelog).get(name)
    if parts is None:
        sys.exit(f"::error::There is no post or version {name}")
    return version_card(name, parts)


def announce(cards: list, dry_run: bool) -> None:
    if not cards:
        print("Nothing new.")
        return
    if len(cards) > MOST:
        sys.exit(f"::error::{len(cards)} new cards at once: nothing is announced")
    webhook = os.environ.get("DISCORD_NEWS_WEBHOOK", "").strip()
    for fields in cards:
        # A card's text never pings anyone.
        body = {"embeds": [fields], "allowed_mentions": {"parse": []}}
        if dry_run or not webhook:
            print(f"Would announce: {json.dumps(body, ensure_ascii=False)}")
            continue
        send(webhook, body)
        print(f"Announced: {fields['url']}")
    if not webhook and not dry_run:
        print("::warning::There is something to announce, but DISCORD_NEWS_WEBHOOK is not set.")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--old", type=pathlib.Path, help="the site before the push, built")
    parser.add_argument("--new", type=pathlib.Path, required=True, help="the site now, built")
    parser.add_argument("--old-changelog", type=pathlib.Path, help="data/changelog.json before the push")
    parser.add_argument("--changelog", type=pathlib.Path, default=CHANGELOG, help="data/changelog.json now")
    parser.add_argument("--only", help="announce this post or version, whether it is new or not")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    if args.only:
        cards = [only(args.new, args.changelog, args.only)]
    elif args.old is None:
        parser.error("--old or --only is needed")
    else:
        cards = new_posts(args.old, args.new)
        if args.old_changelog:
            cards += new_versions(args.old_changelog, args.changelog)
    announce(cards, args.dry_run)


if __name__ == "__main__":
    main()
