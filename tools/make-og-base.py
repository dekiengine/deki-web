"""The backgrounds of the link-preview cards.

Every page gets its own 1200 by 630 card, made by Hugo at build time
(layouts/partials/og-card.html): the page's title, its summary and, when it
has one, its cover. What is the same on every card is drawn here, once: the
grid, the logo (tools/deki-logo-horizontal-on-dark@4x.png, from the brand
kit) and the domain.

    base.png        the grid, the logo and the domain
    base-cover.png  the same, with the frame the cover is shown in

It also draws the home page's own card, static/img/og-card.png.

    python tools/make-og-base.py

assets/og/fonts/SpaceGrotesk-Medium.ttf is static, cut at weight 500 from the
variable font with fontTools' instancer. images.Text cannot choose a weight,
and it draws a variable font at its default, which for this one is Light.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

SITE = Path(__file__).resolve().parent.parent
OUT = SITE / "assets" / "og"
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1200, 630
BG, GRID = (10, 11, 13), (15, 16, 18)
LINE = (29, 31, 35)
ACCENT = (58, 195, 255)

# Where the cover goes. The template fits the cover into this box, so the two
# must agree: COVER_* in layouts/partials/og-card.html.
COVER_X, COVER_Y, COVER_W, COVER_H = 700, 150, 440, 330


base = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(base)
for x in range(0, W, 32):
    draw.line([(x, 0), (x, H - 1)], fill=GRID)
for y in range(0, H, 32):
    draw.line([(0, y), (W - 1, y)], fill=GRID)

# The logo is the card's main part: 112 pixels tall, its left edge on the
# title's.
LOGO_X, LOGO_Y, LOGO_H = 66, 48, 112
logo = Image.open(SITE / "tools" / "deki-logo-horizontal-on-dark@4x.png").convert("RGBA")
logo = logo.crop(logo.getbbox())
logo = logo.resize((round(logo.width * LOGO_H / logo.height), LOGO_H), Image.LANCZOS)
base.paste(logo, (LOGO_X, LOGO_Y), logo)

# The domain near the bottom edge, spaced out as on the site's card.
mono = ImageFont.truetype(str(OUT / "fonts" / "JetBrainsMono-Regular.ttf"), 20)
x = 68
for ch in "DEKIENGINE.COM":
    draw.text((x, 556), ch, font=mono, fill=ACCENT)
    x += mono.getlength(ch) + 2
base.save(OUT / "base.png", optimize=True)

framed = base.copy()
draw = ImageDraw.Draw(framed)
draw.rectangle([COVER_X - 1, COVER_Y - 1, COVER_X + COVER_W, COVER_Y + COVER_H], outline=LINE)
# Corner marks, as on the site's card.
m, g = 14, 5
x0, y0 = COVER_X - g, COVER_Y - g
x1, y1 = COVER_X + COVER_W + g - 1, COVER_Y + COVER_H + g - 1
for (cx, cy, dx, dy) in [(x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)]:
    draw.line([(cx, cy), (cx + dx * m, cy)], fill=ACCENT)
    draw.line([(cx, cy), (cx, cy + dy * m)], fill=ACCENT)
framed.save(OUT / "base-cover.png", optimize=True)
print("wrote", OUT / "base.png", "and", OUT / "base-cover.png")

# The home page's card, static/img/og-card.png: only the logo and one line,
# centred on the grid.
HOOK = "One engine. Build anything."
home = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(home)
for x in range(0, W, 32):
    draw.line([(x, 0), (x, H - 1)], fill=GRID)
for y in range(0, H, 32):
    draw.line([(0, y), (W - 1, y)], fill=GRID)
big = Image.open(SITE / "tools" / "deki-logo-horizontal-on-dark@4x.png").convert("RGBA")
big = big.crop(big.getbbox())
big = big.resize((700, round(big.height * 700 / big.width)), Image.LANCZOS)
hook = ImageFont.truetype(str(OUT / "fonts" / "SpaceGrotesk-Medium.ttf"), 46)
top = (H - 40 - (big.height + 44 + 50)) // 2
home.paste(big, ((W - big.width) // 2, top), big)
draw.text(((W - hook.getlength(HOOK)) / 2, top + big.height + 44), HOOK, font=hook, fill=(232, 230, 225))
width = sum(mono.getlength(ch) + 2 for ch in "DEKIENGINE.COM")
x = (W - width) / 2
for ch in "DEKIENGINE.COM":
    draw.text((x, 566), ch, font=mono, fill=ACCENT)
    x += mono.getlength(ch) + 2
home.save(SITE / "static" / "img" / "og-card.png", optimize=True)
print("wrote", SITE / "static" / "img" / "og-card.png")
