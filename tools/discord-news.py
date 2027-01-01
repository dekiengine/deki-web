"""Announce new posts of dekiengine.com on the Discord server.

The script compares the news feeds of two Hugo builds, the site before a push
and after it, and sends one message for every post that is only in the new one:
its title, its summary and its address, which Discord shows with the post's
picture. English posts only, so a post and its translations are one message.

    python tools/discord-news.py --old /tmp/old --new /tmp/new [--dry-run]

The channel is the webhook in the environment variable DISCORD_NEWS_WEBHOOK
(Discord: the channel's settings, Integrations, Webhooks). Whoever has that
address can write in the channel, so it is a secret and is never printed.
Without it, or without an earlier build to compare with, nothing is sent.
"""

import argparse
import json
import os
import pathlib
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree

USER_AGENT = "deki-web-discord-news/1"
# More new posts than this in one push is a mistake in the comparison.
MOST = 3
RETRIES = 5


def posts(build: pathlib.Path) -> dict:
    """The posts in a build's news feed, newest first: address -> (title, summary)."""
    feed = xml.etree.ElementTree.parse(build / "blog" / "index.xml")
    return {item.findtext("link"): (item.findtext("title"), item.findtext("description") or "")
            for item in feed.iter("item")}


def message(url: str, title: str, summary: str) -> dict:
    return {
        "content": f"**{title}**\n{summary}\n{url}"[:2000],
        # A post's text never pings anyone.
        "allowed_mentions": {"parse": []},
    }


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


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--old", type=pathlib.Path, required=True)
    parser.add_argument("--new", type=pathlib.Path, required=True)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    if not (args.old / "blog" / "index.xml").exists():
        print("No earlier build to compare with: nothing is announced.")
        return
    before = posts(args.old)
    fresh = [(url, *text) for url, text in posts(args.new).items() if url not in before]
    if not fresh:
        print("No new posts.")
        return
    if len(fresh) > MOST:
        sys.exit(f"::error::{len(fresh)} new posts at once: nothing is announced")

    webhook = os.environ.get("DISCORD_NEWS_WEBHOOK", "").strip()
    for url, title, summary in reversed(fresh):
        body = message(url, title, summary)
        if args.dry_run or not webhook:
            print(f"Would announce: {json.dumps(body, ensure_ascii=False)}")
            continue
        send(webhook, body)
        print(f"Announced: {url}")
    if not webhook:
        print("::warning::There is a new post, but DISCORD_NEWS_WEBHOOK is not set.")


if __name__ == "__main__":
    main()
