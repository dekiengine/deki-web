"""A small graphic for every package.

One drawing per package, not one per category. A category drawing meant nine
packages shared a picture of a chip, which tells a reader nothing they did not
already know from the word above it. Each of these says what its own package
does: two rails for I2C, a clock face for the RTC, a card for the SD reader.

It is a picture and nothing else. There was a category label, a requires line
and a rule in the corner, and every word of that the page beside it already
says, better. There is no lettering inside the drawings either: one file is
drawn at 720 by 480 and shown at around a third of a content column, and type
that survives that is type large enough to be the subject of the picture.

The one exception is a sponsor's board package, which shows the sponsor's
mark (see BRANDS): there the lettering is the subject of the picture.

Every one is a schematic in the site's own language, hairlines and right
angles. Each is authored at whatever size suited it; the frame measures the
result and fits it, so no drawing has to know how big the picture is.

    python tools/make-package-covers.py
"""
import json
import math
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter

SITE = Path(__file__).resolve().parent.parent
OUT = SITE / "static" / "img" / "packages"
OUT.mkdir(parents=True, exist_ok=True)

# Drawn at twice the size it is shown at, for a dense screen.
W, H = 720, 480
BG, GRID = (10, 11, 13), (18, 19, 22)
LINE, LINE2 = (29, 31, 35), (44, 46, 52)
FG, DIM = (232, 230, 225), (122, 122, 118)
ACCENT, ACCENT_DIM = (58, 195, 255), (33, 110, 145)
GOLD = (122, 100, 44)
FILL = (16, 17, 19)

# The frame less a margin, and the most a drawing may be magnified into it.
# The cap matters for the smaller drawings, which would otherwise be blown up
# to fill a frame the hairlines were never drawn for.
BOX = (44, 40, 676, 440, 1.5)


class Pen:
    """ImageDraw with a scale and an origin.

    Every art function below draws at whatever size suited it when it was
    written. The pen carries the scale and offset that fit the result to the
    frame, so no drawing has to know how big the frame is.
    """

    def __init__(self, im, scale=1.0, dx=0.0, dy=0.0):
        self.im = im
        self.d = ImageDraw.Draw(im)
        self.s, self.dx, self.dy = scale, dx, dy

    # -- coordinates
    def _xy(self, p):
        return (p[0] * self.s + self.dx, p[1] * self.s + self.dy)

    def _box(self, b):
        if b and isinstance(b[0], (tuple, list)):
            return [self._xy(p) for p in b]
        return [self._xy((b[0], b[1])), self._xy((b[2], b[3]))]

    def _w(self, width):
        return max(1, round(width * self.s))

    # -- drawing
    def line(self, xy, fill=None, width=1):
        self.d.line(self._box(xy), fill=fill, width=self._w(width))

    def polygon(self, xy, fill=None, outline=None):
        self.d.polygon(self._box(xy), fill=fill, outline=outline)

    def rectangle(self, xy, fill=None, outline=None, width=1):
        self.d.rectangle(self._box(xy), fill=fill, outline=outline, width=self._w(width))

    def rounded_rectangle(self, xy, radius=0, fill=None, outline=None, width=1):
        self.d.rounded_rectangle(self._box(xy), radius=radius * self.s,
                                 fill=fill, outline=outline, width=self._w(width))

    def ellipse(self, xy, fill=None, outline=None, width=1):
        self.d.ellipse(self._box(xy), fill=fill, outline=outline, width=self._w(width))

    def arc(self, xy, start, end, fill=None, width=1):
        self.d.arc(self._box(xy), start=start, end=end, fill=fill, width=self._w(width))


# ─────────────────────────────── shared parts ───────────────────────────────
# The handful of shapes that genuinely recur. Everything else is drawn once,
# where it belongs.

def chip(d, cx, cy, w=54, h=42, pins=5, inner=True):
    """A part with legs."""
    d.rectangle([cx - w, cy - h, cx + w, cy + h], fill=FILL, outline=LINE2, width=2)
    if inner:
        d.rectangle([cx - w * 0.45, cy - h * 0.4, cx + w * 0.45, cy + h * 0.4],
                    outline=ACCENT_DIM)
    step = (h * 2 - 14) / max(1, pins - 1)
    for i in range(pins):
        y = cy - h + 7 + i * step
        d.line([(cx - w, y), (cx - w - 20, y)], fill=GOLD, width=3)
        d.line([(cx + w, y), (cx + w + 20, y)], fill=GOLD, width=3)


def screen(d, x, y, w, h, bar=False):
    """A display, with or without a window's title bar."""
    d.rectangle([x, y, x + w, y + h], fill=FILL, outline=LINE2, width=2)
    if bar:
        d.line([(x, y + 22), (x + w, y + 22)], fill=LINE2, width=2)
        for i in range(3):
            d.ellipse([x + 11 + i * 15, y + 7, x + 19 + i * 15, y + 15], outline=DIM)


def arrow(d, x, y, length, fill=ACCENT, back=False, width=2):
    """A horizontal arrow, pointing right unless told otherwise."""
    tip = x if back else x + length
    head = 13 if back else -13
    d.line([(x, y), (x + length, y)], fill=fill, width=width)
    d.line([(tip, y), (tip + head, y - 8)], fill=fill, width=width)
    d.line([(tip, y), (tip + head, y + 8)], fill=fill, width=width)


def radiate(d, cx, cy, rings=3, step=34, start=-58, end=58, fill=ACCENT_DIM, dash=False):
    """Concentric arcs leaving a point: the shape of anything wireless."""
    for i in range(rings):
        r = step * (i + 1)
        col = ACCENT if i == 0 else fill
        if dash:
            span = (end - start) / 5.0
            for k in range(0, 5, 2):
                a = start + k * span
                d.arc([cx - r, cy - r, cx + r, cy + r], a, a + span, fill=col, width=3)
        else:
            d.arc([cx - r, cy - r, cx + r, cy + r], start, end, fill=col, width=3)


def curve(d, pts, fill=ACCENT, width=2):
    """A polyline through sampled points."""
    for a, b in zip(pts, pts[1:]):
        d.line([a, b], fill=fill, width=width)


# ──────────────────────────────── the drawings ───────────────────────────────

def art_2d(d):
    """A sheet, and the sprite out of it standing in a frame."""
    sx, sy, c = 0, 40, 40
    for row in range(3):
        for col in range(3):
            x, y = sx + col * c, sy + row * c
            on = (row * 3 + col) in (1, 5, 6)
            d.rectangle([x, y, x + c, y + c], outline=ACCENT_DIM if on else LINE2)
            if on:
                d.rectangle([x + 11, y + 11, x + c - 11, y + c - 11], fill=ACCENT_DIM)
    arrow(d, 146, 100, 54)
    fx, fy, fw, fh = 230, 14, 300, 196
    screen(d, fx, fy, fw, fh)
    gy = fy + fh - 40
    d.line([(fx + 2, gy), (fx + fw - 2, gy)], fill=ACCENT_DIM, width=2)
    for i in range(8):
        x = fx + 6 + i * 38
        d.rectangle([x, gy + 3, x + 26, gy + 25], outline=LINE2)
    spx, spw, sph = fx + 104, 46, 52
    d.rectangle([spx, gy - sph, spx + spw, gy], fill=FILL, outline=ACCENT, width=2)
    d.rectangle([fx + 214, fy + 44, fx + 248, fy + 78], outline=LINE2)


def art_3d(d):
    """A camera, its frustum, and a wireframe box inside it."""
    d.rectangle([0, 96, 46, 144], fill=FILL, outline=LINE2, width=2)
    d.polygon([(46, 104), (78, 88), (78, 152), (46, 136)], outline=LINE2)
    for y0, y1 in ((88, 14), (152, 226)):
        d.line([(78, y0), (300, y1)], fill=LINE)
    fx, fy, s, o = 210, 84, 118, 52
    front = [(fx, fy), (fx + s, fy), (fx + s, fy + s), (fx, fy + s)]
    back = [(x + o, y - o) for x, y in front]
    for a, b in zip(back, back[1:] + back[:1]):
        d.line([a, b], fill=LINE2)
    for a, b in zip(front, back):
        d.line([a, b], fill=LINE2)
    for a, b in zip(front, front[1:] + front[:1]):
        d.line([a, b], fill=ACCENT, width=2)
    for x, y in front:
        d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=ACCENT)


def art_audio(d):
    """An amplifier and the cone it drives."""
    chip(d, 76, 120, w=46, h=40, pins=4)
    d.line([(142, 120), (196, 120)], fill=ACCENT_DIM, width=2)
    d.rectangle([196, 88, 224, 152], fill=FILL, outline=LINE2, width=2)
    d.polygon([(224, 88), (272, 52), (272, 188), (224, 152)], fill=FILL, outline=LINE2)
    d.ellipse([236, 100, 264, 140], outline=ACCENT_DIM)
    radiate(d, 276, 120, rings=3, step=40)


def art_ble(d):
    """A small part, a short hop, a phone. Dashed, because it advertises."""
    chip(d, 66, 120, w=40, h=34, pins=4, inner=False)
    d.ellipse([54, 108, 78, 132], outline=ACCENT, width=2)
    radiate(d, 112, 120, rings=3, step=30, start=-50, end=50, dash=True)
    d.rounded_rectangle([262, 40, 364, 200], radius=12, fill=FILL, outline=LINE2, width=2)
    d.rectangle([274, 60, 352, 168], outline=ACCENT_DIM)
    d.line([(300, 182), (326, 182)], fill=LINE2, width=3)
    for i, x in enumerate((196, 222, 248)):
        d.rectangle([x, 114, x + 12, 126], fill=ACCENT if i == 1 else FILL, outline=ACCENT_DIM)


def art_desktop_integration(d):
    """A window, and the disk underneath it."""
    screen(d, 0, 20, 300, 180, bar=True)
    d.rectangle([24, 68, 276, 180], outline=ACCENT_DIM)
    cx, top = 400, 60
    for i in range(3):
        y = top + i * 40
        d.ellipse([cx - 78, y, cx + 78, y + 34], fill=FILL, outline=LINE2, width=2)
        if i:
            d.line([(cx - 78, y - 23), (cx - 78, y + 17)], fill=LINE2, width=2)
            d.line([(cx + 78, y - 23), (cx + 78, y + 17)], fill=LINE2, width=2)
    d.ellipse([cx - 14, top + 88, cx + 14, top + 102], fill=ACCENT_DIM)


def art_display(d):
    """A controller feeding a panel, and the line where the panel is redrawing."""
    chip(d, 70, 160, w=44, h=52, pins=5)
    for i in range(4):
        y = 128 + i * 21
        d.line([(134, y), (196, y)], fill=ACCENT_DIM if i else ACCENT, width=2)
    d.rectangle([196, 20, 520, 300], fill=FILL, outline=LINE2, width=2)
    d.rectangle([214, 38, 502, 282], outline=ACCENT_DIM)
    for y in range(52, 150, 14):
        d.line([(228, y), (488, y)], fill=LINE2, width=2)
    d.line([(214, 160), (502, 160)], fill=ACCENT, width=3)
    d.polygon([(530, 160), (546, 150), (546, 170)], fill=ACCENT)


def art_spi(d):
    """One bus, every device on it, each with a select line of its own."""
    d.rectangle([0, 90, 110, 250], fill=FILL, outline=LINE2, width=2)
    for i, y in enumerate((116, 140, 164)):
        d.line([(110, y), (520, y)], fill=ACCENT if i == 0 else ACCENT_DIM, width=2)
    for k, x in enumerate((200, 330, 460)):
        d.rectangle([x - 40, 10, x + 40, 64], fill=FILL, outline=LINE2, width=2)
        for i, y in enumerate((116, 140, 164)):
            d.line([(x - 22 + i * 22, 64), (x - 22 + i * 22, y)], fill=LINE2, width=2)
            d.ellipse([x - 27 + i * 22, y - 5, x - 17 + i * 22, y + 5], fill=ACCENT)
        cs = 196 + k * 24
        d.line([(110, cs), (x + 40, cs)], fill=GOLD, width=3)
        d.line([(x + 40, cs), (x + 40, 64)], fill=GOLD, width=3)


def art_esp32_integration(d):
    """A module: shield can, castellations, and the antenna on the end."""
    d.rounded_rectangle([40, 30, 300, 250], radius=6, fill=FILL, outline=LINE2, width=2)
    d.rectangle([76, 74, 264, 196], fill=(13, 14, 17), outline=LINE2, width=2)
    for i in range(6):
        d.line([(88 + i * 30, 74), (88 + i * 30, 196)], fill=LINE)
    for i in range(8):
        y = 46 + i * 26
        d.rectangle([40, y, 56, y + 14], fill=GOLD)
        d.rectangle([284, y, 300, y + 14], fill=GOLD)
    d.line([(170, 30), (170, 12)], fill=ACCENT_DIM, width=2)
    x, y = 170, 12
    for i in range(5):
        nxt = y + 14 if i % 2 == 0 else y - 14
        d.line([(x, y), (x + 22, y)], fill=ACCENT, width=3)
        d.line([(x + 22, y), (x + 22, nxt)], fill=ACCENT, width=3)
        x, y = x + 22, nxt


def art_ethernet(d):
    """The port, its eight contacts and two lights, and the cable to a switch."""
    d.rectangle([0, 0, 150, 150], fill=FILL, outline=LINE2, width=2)
    d.rectangle([12, 12, 34, 24], fill=ACCENT)
    d.rectangle([116, 12, 138, 24], fill=ACCENT_DIM)
    # The opening, with the steps the plug's catch goes into.
    d.polygon([(20, 38), (130, 38), (130, 106), (104, 106), (104, 122), (90, 122), (90, 136),
               (60, 136), (60, 122), (46, 122), (46, 106), (20, 106)], fill=BG, outline=DIM)
    for i in range(8):
        x = 33 + i * 12
        d.line([(x, 40), (x, 64)], fill=GOLD, width=4)
    # The cable, and the switch it goes to.
    d.line([(150, 75), (236, 75)], fill=ACCENT, width=4)
    d.rectangle([236, 48, 396, 102], fill=FILL, outline=LINE2, width=2)
    for i in range(4):
        x = 250 + i * 35
        d.rectangle([x, 66, x + 24, 90], fill=BG, outline=ACCENT if i == 0 else DIM)
        d.line([(x + 4, 57), (x + 20, 57)], fill=ACCENT if i == 0 else LINE2, width=3)


def art_fsm(d):
    """Three states, the transitions between them, and one that loops."""
    states = ((60, 150), (220, 60), (380, 150))
    for i, (x, y) in enumerate(states):
        r = 38
        d.ellipse([x - r, y - r, x + r, y + r], fill=FILL,
                  outline=ACCENT if i == 1 else LINE2, width=2)
        if i == 1:
            d.ellipse([x - r + 8, y - r + 8, x + r - 8, y + r - 8], outline=ACCENT_DIM)
    for (x0, y0), (x1, y1) in ((states[0], states[1]), (states[1], states[2])):
        ang = math.atan2(y1 - y0, x1 - x0)
        sx, sy = x0 + 40 * math.cos(ang), y0 + 40 * math.sin(ang)
        ex, ey = x1 - 40 * math.cos(ang), y1 - 40 * math.sin(ang)
        d.line([(sx, sy), (ex, ey)], fill=ACCENT_DIM, width=2)
        for s in (0.45, -0.45):
            d.line([(ex, ey), (ex - 16 * math.cos(ang - s), ey - 16 * math.sin(ang - s))],
                   fill=ACCENT_DIM, width=2)
    d.line([(380, 188), (70, 188)], fill=LINE2, width=2)
    d.line([(70, 188), (86, 180)], fill=LINE2, width=2)
    d.line([(70, 188), (86, 196)], fill=LINE2, width=2)
    d.arc([196, 0, 244, 44], 120, 60, fill=ACCENT_DIM, width=2)


def art_gpio(d):
    """A header of pins, one driven high, one pulsing into a counter."""
    for i in range(8):
        x = 40 + i * 52
        d.rectangle([x, 150, x + 28, 178], fill=FILL, outline=LINE2, width=2)
        d.rectangle([x + 9, 159, x + 19, 169], fill=GOLD)
    # One pin driven high: a level line rising.
    d.line([(54, 150), (54, 100), (54, 60)], fill=ACCENT, width=3)
    d.line([(20, 60), (54, 60), (54, 40), (110, 40)], fill=ACCENT, width=3)
    # One pin pulsing: a square wave into a tally.
    x0 = 262
    pts = [(x0 + 14, 150), (x0 + 14, 110)]
    x = x0 + 14
    for k in range(4):
        pts += [(x + 18, 110), (x + 18, 80), (x + 36, 80), (x + 36, 110)]
        x += 36
    curve(d, pts, fill=ACCENT_DIM, width=3)
    for k in range(4):
        d.line([(x0 + 20 + k * 14, 230), (x0 + 20 + k * 14, 262)], fill=ACCENT, width=3)
    d.line([(x0 + 14, 256), (x0 + 72, 236)], fill=ACCENT, width=3)


def art_gps(d):
    """A satellite, and the fix it gives you on the ground."""
    d.rectangle([180, 20, 232, 64], fill=FILL, outline=LINE2, width=2)
    for x0, x1 in ((120, 178), (234, 292)):
        d.rectangle([x0, 26, x1, 58], fill=FILL, outline=LINE2)
        for i in range(3):
            d.line([(x0 + 14 + i * 14, 26), (x0 + 14 + i * 14, 58)], fill=LINE2)
    d.line([(206, 64), (206, 84)], fill=LINE2, width=2)
    radiate(d, 206, 88, rings=3, step=32, start=40, end=140)
    d.arc([40, 190, 372, 420], 200, 340, fill=LINE2, width=2)
    for r, col in ((10, ACCENT), (26, ACCENT_DIM), (42, LINE2)):
        d.ellipse([206 - r, 214 - r * 0.55, 206 + r, 214 + r * 0.55], outline=col, width=2)
    d.line([(206, 176), (206, 214)], fill=ACCENT, width=2)


def art_http(d):
    """A request out, a response back."""
    screen(d, 0, 50, 170, 130, bar=True)
    d.rectangle([20, 92, 150, 162], outline=ACCENT_DIM)
    arrow(d, 196, 90, 120)
    arrow(d, 196, 148, 120, fill=ACCENT_DIM, back=True)
    d.rectangle([348, 34, 468, 212], fill=FILL, outline=LINE2, width=2)
    for i in range(4):
        y = 50 + i * 42
        d.rectangle([362, y, 454, y + 28], outline=LINE2)
        d.ellipse([370, y + 10, 378, y + 18], fill=ACCENT if i == 1 else ACCENT_DIM)


def art_i2c(d):
    """Two rails, and every part reaching both of them."""
    y1, y2 = 150, 194
    d.line([(0, y1), (480, y1)], fill=ACCENT_DIM, width=2)
    d.line([(0, y2), (480, y2)], fill=ACCENT_DIM, width=2)
    for x in (70, 190, 310, 430):
        d.rectangle([x - 32, 44, x + 32, 90], fill=FILL, outline=LINE2, width=2)
        d.line([(x - 10, 90), (x - 10, y1)], fill=LINE2, width=2)
        d.line([(x + 10, 90), (x + 10, y2)], fill=LINE2, width=2)
        d.ellipse([x - 15, y1 - 5, x - 5, y1 + 5], fill=ACCENT)
        d.ellipse([x + 5, y2 - 5, x + 15, y2 + 5], fill=ACCENT)


def art_i2s(d):
    """A clock, a word select, and the samples riding between them."""
    x, y, step = 0, 40, 26
    pts = []
    for i in range(18):
        lvl = y + (0 if i % 2 else 34)
        pts += [(x + i * step, lvl), (x + (i + 1) * step, lvl)]
    curve(d, pts, fill=ACCENT_DIM, width=2)
    d.line([(0, 140), (230, 140)], fill=ACCENT, width=2)
    d.line([(230, 140), (230, 106)], fill=ACCENT, width=2)
    d.line([(230, 106), (460, 106)], fill=ACCENT, width=2)
    for i in range(12):
        bx = 6 + i * 38
        h = 20 + abs(6 - i) * 7
        d.rectangle([bx, 250 - h, bx + 24, 250], fill=FILL, outline=ACCENT_DIM)
    d.line([(0, 250), (466, 250)], fill=LINE2, width=2)


def art_imu(d):
    """Three axes and the turn between them."""
    cx, cy = 230, 170
    chip(d, cx, cy, w=52, h=40, pins=5)
    for dx, dy, col in ((128, -22, ACCENT), (-100, -60, (150, 150, 146)),
                        (0, -120, (150, 150, 146))):
        tip = (cx + dx, cy + dy)
        d.line([(cx, cy), tip], fill=col, width=2)
        ang = math.atan2(dy, dx)
        for s in (0.5, -0.5):
            d.line([tip, (tip[0] - 16 * math.cos(ang - s), tip[1] - 16 * math.sin(ang - s))],
                   fill=col, width=2)
    r = 92
    for a in range(200, 340, 14):
        d.arc([cx - r, cy - r, cx + r, cy + r], a, a + 8, fill=ACCENT_DIM, width=3)


def art_input(d):
    """A pad, and the overlap it is tested against."""
    cx, cy, a, b = 84, 120, 22, 62
    d.polygon([(cx - a, cy - b), (cx + a, cy - b), (cx + a, cy - a), (cx + b, cy - a),
               (cx + b, cy + a), (cx + a, cy + a), (cx + a, cy + b), (cx - a, cy + b),
               (cx - a, cy + a), (cx - b, cy + a), (cx - b, cy - a), (cx - a, cy - a)],
              fill=FILL, outline=LINE2)
    d.rectangle([cx - 10, cy - 10, cx + 10, cy + 10], fill=ACCENT_DIM)
    for i, (bx, by) in enumerate(((216, 92), (268, 144))):
        d.ellipse([bx - 24, by - 24, bx + 24, by + 24], fill=FILL,
                  outline=ACCENT if i == 0 else LINE2, width=2)
    d.rectangle([330, 40, 434, 132], outline=LINE2)
    d.rectangle([382, 92, 486, 184], outline=LINE2)
    d.rectangle([382, 92, 434, 132], fill=ACCENT_DIM, outline=ACCENT)


def art_json(d):
    """Braces, and the keys and values between them."""
    for bx, flip in ((16, 1), (452, -1)):
        d.line([(bx + 26 * flip, 20), (bx + 8 * flip, 30)], fill=ACCENT, width=3)
        d.line([(bx + 8 * flip, 30), (bx + 8 * flip, 108)], fill=ACCENT, width=3)
        d.line([(bx + 8 * flip, 108), (bx - 8 * flip, 124)], fill=ACCENT, width=3)
        d.line([(bx - 8 * flip, 124), (bx + 8 * flip, 140)], fill=ACCENT, width=3)
        d.line([(bx + 8 * flip, 140), (bx + 8 * flip, 218)], fill=ACCENT, width=3)
        d.line([(bx + 8 * flip, 218), (bx + 26 * flip, 228)], fill=ACCENT, width=3)
    for i, (indent, wide) in enumerate(((0, 96), (0, 120), (1, 150), (1, 110), (0, 130))):
        y = 44 + i * 34
        x = 74 + indent * 40
        d.line([(x, y), (x + 58, y)], fill=DIM, width=6)
        d.line([(x + 76, y), (x + 76 + wide, y)], fill=ACCENT_DIM, width=6)


def art_miyoo_boards(d):
    """A handheld held upright, and the SD card its app goes onto."""
    # The handheld: a screen over a d-pad and four face buttons.
    d.rounded_rectangle([0, 0, 230, 330], radius=22, fill=FILL, outline=LINE2, width=2)
    d.rectangle([22, 22, 208, 162], fill=(13, 14, 17), outline=LINE2, width=2)
    d.rectangle([34, 34, 196, 150], outline=ACCENT_DIM)
    # The d-pad, a plus.
    cx, cy = 62, 228
    plus = [(cx - 10, cy - 30), (cx + 10, cy - 30), (cx + 10, cy - 10), (cx + 30, cy - 10),
            (cx + 30, cy + 10), (cx + 10, cy + 10), (cx + 10, cy + 30), (cx - 10, cy + 30),
            (cx - 10, cy + 10), (cx - 30, cy + 10), (cx - 30, cy - 10), (cx - 10, cy - 10)]
    d.line(plus + plus[:1], fill=LINE2, width=2)
    # Four buttons in a diamond, one lit.
    bx, by = 170, 228
    for i, (ox, oy) in enumerate(((0, -24), (24, 0), (0, 24), (-24, 0))):
        d.ellipse([bx + ox - 10, by + oy - 10, bx + ox + 10, by + oy + 10],
                  outline=ACCENT if i == 1 else LINE2, width=2)
    # Select and start.
    for x in (88, 126):
        d.rounded_rectangle([x, 290, x + 18, 298], radius=4, outline=LINE2, width=2)

    # The card, its cut corner and contacts, going into the handheld.
    x0, y0 = 330, 104
    d.polygon([(x0, y0), (x0 + 78, y0), (x0 + 98, y0 + 20), (x0 + 98, y0 + 130), (x0, y0 + 130)],
              fill=FILL, outline=LINE2)
    for i in range(6):
        d.rectangle([x0 + 12 + i * 13, y0 + 12, x0 + 20 + i * 13, y0 + 34], fill=GOLD)
    d.rectangle([x0 + 16, y0 + 58, x0 + 82, y0 + 112], outline=ACCENT_DIM)
    arrow(d, 248, y0 + 65, 66, fill=ACCENT, back=True)


def art_physics_2d(d):
    """A stack that stands, a ball on its way down, and a plank on a hinge."""
    # The ground.
    d.line([(0, 300), (440, 300)], fill=LINE2, width=2)
    # The stack: four boxes, the top one lit.
    for i in range(4):
        y = 300 - (i + 1) * 52
        d.rectangle([300, y, 352, y + 52], fill=FILL, outline=ACCENT if i == 3 else LINE2, width=2)
    # A ball falling in an arc, with where it has been.
    pts = [(-40 + k * 13, 40 + (k * k) * 3.0) for k in range(9)]
    for a, b in zip(pts, pts[1:]):
        d.line([a, b], fill=ACCENT_DIM, width=2)
    x, y = pts[-1]
    d.ellipse([x - 16, y - 16, x + 16, y + 16], outline=ACCENT, width=2)
    # A plank turned on a hinge pin.
    d.line([(150, 250), (260, 214)], fill=LINE2, width=8)
    d.ellipse([144, 244, 156, 256], fill=ACCENT)
    d.line([(150, 256), (150, 300)], fill=LINE2, width=2)


def art_lovyangfx_integration(d):
    """A panel, its ribbon, and a finger on the glass."""
    d.rectangle([40, 10, 400, 236], fill=FILL, outline=LINE2, width=2)
    d.rectangle([58, 28, 382, 218], outline=ACCENT_DIM)
    d.polygon([(140, 236), (300, 236), (274, 300), (166, 300)], fill=(13, 14, 17), outline=LINE2)
    for i in range(7):
        d.line([(152 + i * 22, 240), (176 + i * 18, 296)], fill=GOLD, width=3)
    for r, col in ((12, ACCENT), (30, ACCENT_DIM), (48, LINE2)):
        d.ellipse([276 - r, 84 - r, 276 + r, 84 + r], outline=col, width=2)


def art_nodegraph(d):
    """Two nodes and the wire between their ports."""
    def node(x, y, w, h, live=False):
        d.rectangle([x, y, x + w, y + h], fill=FILL,
                    outline=ACCENT if live else LINE2, width=2)
        d.line([(x, y + 26), (x + w, y + 26)], fill=ACCENT_DIM if live else LINE2, width=2)
        for i in range(2):
            d.line([(x + 14, y + 52 + i * 26), (x + w - 14, y + 52 + i * 26)], fill=LINE)

    node(0, 40, 150, 120, live=True)
    node(300, 120, 150, 120)
    for px, py in ((150, 78), (150, 122)):
        d.ellipse([px - 8, py - 8, px + 8, py + 8], fill=BG, outline=ACCENT, width=2)
    d.ellipse([292, 170, 308, 186], fill=BG, outline=ACCENT, width=2)
    pts = []
    for i in range(41):
        t = i / 40.0
        pts.append((158 + (292 - 158) * t, 78 + 100 * (t * t * (3 - 2 * t))))
    curve(d, pts, fill=ACCENT_DIM, width=3)


def art_particles(d):
    """An emitter, and what leaves it."""
    ex, ey = 20, 200
    d.rectangle([ex - 16, ey - 16, ex + 16, ey + 16], fill=FILL, outline=ACCENT, width=2)
    for k in range(7):
        ang = math.radians(-14 - k * 8)
        n = 6
        for i in range(1, n + 1):
            t = i / float(n)
            dist = 70 + t * 380
            x = ex + dist * math.cos(ang) * (1 - 0.15 * t)
            y = ey + dist * math.sin(ang) + t * t * 70
            r = 9 * (1 - t) + 2
            col = ACCENT if t < 0.4 else (ACCENT_DIM if t < 0.75 else LINE2)
            d.ellipse([x - r, y - r, x + r, y + r], fill=col)


def art_rendering(d):
    """Layers, and the one frame they come out as."""
    for i in range(3):
        x, y = i * 34, 100 - i * 34
        d.rectangle([x, y, x + 200, y + 130], fill=(13, 14, 17), outline=LINE2)
        d.rectangle([x + 18, y + 18, x + 76, y + 60], outline=ACCENT if i == 2 else LINE2)
    arrow(d, 290, 118, 60)
    screen(d, 380, 36, 236, 164)
    d.rectangle([398, 54, 484, 116], outline=ACCENT_DIM)
    d.rectangle([420, 130, 598, 182], outline=ACCENT_DIM)


def art_rtc(d):
    """A clock face, and the cell that keeps it running."""
    cx, cy, r = 150, 140, 122
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=FILL, outline=LINE2, width=2)
    for i in range(12):
        a = math.radians(i * 30)
        r0 = r - (22 if i % 3 == 0 else 12)
        d.line([(cx + r0 * math.sin(a), cy - r0 * math.cos(a)),
                (cx + (r - 6) * math.sin(a), cy - (r - 6) * math.cos(a))],
               fill=ACCENT_DIM if i % 3 == 0 else LINE2, width=3)
    d.line([(cx, cy), (cx + 52, cy - 34)], fill=FG, width=3)
    d.line([(cx, cy), (cx + 14, cy - 88)], fill=ACCENT, width=3)
    d.ellipse([cx - 7, cy - 7, cx + 7, cy + 7], fill=ACCENT)
    d.ellipse([322, 96, 434, 208], fill=FILL, outline=LINE2, width=2)
    d.ellipse([344, 118, 412, 186], outline=LINE2)
    d.line([(362, 152), (394, 152)], fill=ACCENT_DIM, width=3)
    d.line([(378, 136), (378, 168)], fill=ACCENT_DIM, width=3)


def art_sdcard(d):
    """The card, cut corner and contacts."""
    d.polygon([(60, 0), (300, 0), (300, 330), (60, 330), (60, 44)],
              fill=FILL, outline=LINE2)
    d.line([(60, 44), (104, 0)], fill=LINE2, width=2)
    for i in range(8):
        x = 88 + i * 24
        d.rectangle([x, 22, x + 15, 92], fill=ACCENT if i == 3 else GOLD)
    d.rectangle([96, 150, 264, 300], outline=LINE2)
    for i in range(4):
        d.line([(114, 176 + i * 30), (246, 176 + i * 30)], fill=LINE)


def art_sdl3_integration(d):
    """A window and a pad: the two things this brings to a desktop."""
    screen(d, 0, 10, 300, 190, bar=True)
    d.rectangle([24, 58, 276, 182], outline=ACCENT_DIM)
    d.rounded_rectangle([320, 96, 560, 216], radius=40, fill=FILL, outline=LINE2, width=2)
    cx, cy, a, b = 372, 156, 8, 26
    d.polygon([(cx - a, cy - b), (cx + a, cy - b), (cx + a, cy - a), (cx + b, cy - a),
               (cx + b, cy + a), (cx + a, cy + a), (cx + a, cy + b), (cx - a, cy + b),
               (cx - a, cy + a), (cx - b, cy + a), (cx - b, cy - a), (cx - a, cy - a)],
              fill=ACCENT_DIM)
    for bx, by in ((492, 136), (524, 168)):
        d.ellipse([bx - 13, by - 13, bx + 13, by + 13], outline=ACCENT, width=2)
    d.ellipse([424, 174, 456, 206], outline=LINE2, width=2)


def art_tactility_integration(d):
    """A launcher: the grid of apps, and the one that is yours."""
    d.rounded_rectangle([40, 0, 360, 320], radius=18, fill=FILL, outline=LINE2, width=2)
    d.line([(40, 44), (360, 44)], fill=LINE2, width=2)
    for i in range(3):
        d.line([(300 + i * 14, 20), (300 + i * 14, 32)], fill=ACCENT_DIM, width=3)
    for row in range(3):
        for col in range(3):
            x, y = 72 + col * 92, 72 + row * 78
            live = (row, col) == (1, 1)
            d.rounded_rectangle([x, y, x + 64, y + 56], radius=10, fill=BG,
                                outline=ACCENT if live else LINE2, width=2)
            if live:
                d.rectangle([x + 20, y + 16, x + 44, y + 40], fill=ACCENT_DIM)


def art_tiledmapeditor_integration(d):
    """A map authored elsewhere, and the binary it is baked into."""
    c = 40
    for row in range(4):
        for col in range(5):
            x, y = col * c, 24 + row * c
            filled = (row + col) % 3 == 0
            d.rectangle([x, y, x + c, y + c], fill=FILL if filled else None,
                        outline=ACCENT_DIM if filled else LINE2)
            if filled:
                d.rectangle([x + 11, y + 11, x + c - 11, y + c - 11], fill=ACCENT_DIM)
    arrow(d, 226, 104, 56)
    bx = 312
    d.rectangle([bx, 24, bx + 216, 184], fill=FILL, outline=LINE2)
    for i in range(7):
        y = 38 + i * 21
        for j in range(8):
            x = bx + 14 + j * 24
            on = (i * 7 + j * 3) % 5 < 3
            d.line([(x, y), (x + 14, y)], fill=ACCENT_DIM if on else LINE2, width=3)


def art_tween(d):
    """An ease, its ends, and where it has got to."""
    d.line([(0, 240), (460, 240)], fill=LINE2)
    d.line([(0, 40), (460, 40)], fill=LINE2)
    pts = []
    for i in range(61):
        t = i / 60.0
        e = t * t * t * (t * (t * 6 - 15) + 10)
        pts.append((t * 440, 240 - e * 200))
    curve(d, pts, width=3)
    for x, y in ((0, 240), (440, 40)):
        d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=BG, outline=ACCENT, width=3)
    hx, hy = pts[36]
    d.line([(hx, hy), (hx, 240)], fill=ACCENT_DIM)
    d.ellipse([hx - 13, hy - 13, hx + 13, hy + 13], fill=ACCENT)


def art_uart(d):
    """Two wires, one each way, and the frame on the line."""
    d.rectangle([0, 60, 110, 190], fill=FILL, outline=LINE2, width=2)
    d.rectangle([370, 60, 480, 190], fill=FILL, outline=LINE2, width=2)
    arrow(d, 118, 92, 244)
    arrow(d, 118, 158, 244, fill=ACCENT_DIM, back=True)
    bits = (0, 1, 0, 1, 1, 0, 0, 1, 0, 1)
    x, y0, y1, step = 60, 280, 240, 38
    pts = [(x, y0)]
    for i, b in enumerate(bits):
        y = y1 if b else y0
        pts += [(x + i * step, y), (x + (i + 1) * step, y)]
    pts.append((x + len(bits) * step, y0))
    curve(d, pts, fill=ACCENT, width=3)


def art_wifi(d):
    """An access point, and what a scan comes back with."""
    d.rectangle([20, 150, 128, 230], fill=FILL, outline=LINE2, width=2)
    d.line([(46, 150), (46, 96)], fill=LINE2, width=2)
    d.line([(102, 150), (102, 96)], fill=LINE2, width=2)
    for i in range(3):
        d.line([(34 + i * 30, 214), (46 + i * 30, 214)], fill=ACCENT_DIM, width=4)
    radiate(d, 74, 96, rings=3, step=44, start=200, end=340)
    for i in range(4):
        y = 36 + i * 56
        d.line([(300, y + 24), (470, y + 24)], fill=LINE)
        for b in range(4):
            h = 8 + b * 9
            col = ACCENT if b <= 3 - i else LINE2
            d.rectangle([300 + b * 16, y + 16 - h, 310 + b * 16, y + 16], fill=col)
        d.line([(374, y + 8), (470 - i * 26, y + 8)], fill=DIM, width=5)


def art_lora(d):
    """Two radios, and the chirp between them: LoRa's rising sweep."""
    for cx, side in ((70, 1), (470, -1)):
        chip(d, cx, 170, w=44, h=34, pins=4)
        d.line([(cx, 136), (cx, 70)], fill=LINE2, width=2)
        d.ellipse([cx - 5, 62, cx + 5, 72], outline=ACCENT_DIM, width=2)
        radiate(d, cx, 67, rings=2, step=26, start=-40 if side > 0 else 140,
                end=40 if side > 0 else 220)
    # One sweep from left to right whose frequency rises along it.
    x0, x1, y = 150, 390, 110
    pts = []
    n = 240
    for i in range(n + 1):
        t = i / n
        phase = 2 * math.pi * (2 * t + 5 * t * t)
        pts.append((x0 + (x1 - x0) * t, y + 30 * math.sin(phase)))
    curve(d, pts, fill=ACCENT, width=2)
    arrow(d, 236, 190, 70, fill=ACCENT_DIM)


def art_terrain(d):
    """A heightfield seen from above at an angle, its nearest ridge lit."""
    cols, rows, step, ox, oy = 18, 9, 24, 14, 13

    def height(i, j):
        u, v = i / (cols - 1), j / (rows - 1)
        peak = 120 * math.exp(-((u - 0.58) ** 2 + (v - 0.4) ** 2 * 1.6) / 0.05)
        hill = 54 * math.exp(-((u - 0.2) ** 2 + (v - 0.7) ** 2) / 0.03)
        return peak + hill + 8 * math.sin(u * 9 + v * 4)

    def at(i, j):
        return (i * step + (rows - 1 - j) * ox, 240 - (rows - 1 - j) * oy - height(i, j))

    for j in range(rows):
        row = [at(i, j) for i in range(cols)]
        curve(d, row, fill=ACCENT if j == rows - 1 else LINE2, width=3 if j == rows - 1 else 2)
    for i in range(cols):
        curve(d, [at(i, j) for j in range(rows)], fill=LINE, width=2)


def art_sky(d):
    """The sun's path over the horizon, the sun on it, the moon and stars past it."""
    cx, cy, r = 200, 220, 180
    d.line([(0, cy), (400, cy)], fill=LINE2, width=2)
    for k in range(0, 18, 2):                  # the path, dashed
        d.arc([cx - r, cy - r, cx + r, cy + r], 180 + k * 10, 190 + k * 10, fill=ACCENT_DIM, width=2)
    a = math.radians(215)                       # the sun, low in the morning
    sx, sy = cx + r * math.cos(a), cy + r * math.sin(a)
    d.ellipse([sx - 22, sy - 22, sx + 22, sy + 22], fill=FILL, outline=ACCENT, width=3)
    for k in range(8):
        b = k * math.pi / 4
        d.line([(sx + 32 * math.cos(b), sy + 32 * math.sin(b)),
                (sx + 44 * math.cos(b), sy + 44 * math.sin(b))], fill=ACCENT, width=2)
    mx, my = 470, 70                            # the moon, a crescent
    d.ellipse([mx - 30, my - 30, mx + 30, my + 30], fill=FILL, outline=FG, width=2)
    d.ellipse([mx - 16, my - 38, mx + 44, my + 22], fill=BG, outline=BG)
    for x, y in ((430, 150), (520, 130), (560, 40), (500, 190), (410, 30)):
        d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=DIM)
    # A cloud, three bumps on a flat base.
    for x, y, rr in ((240, 92, 22), (272, 80, 30), (306, 94, 20)):
        d.arc([x - rr, y - rr, x + rr, y + rr], 180, 360, fill=LINE2, width=2)
    d.line([(218, 94), (326, 94)], fill=LINE2, width=2)


def art_trees(d):
    """A broadleaf grown from forks, its crown a few masses with cards on them, and a fir."""
    def branch(x, y, angle, length, depth):
        x2 = x + length * math.cos(angle)
        y2 = y - length * math.sin(angle)
        d.line([(x, y), (x2, y2)], fill=LINE2 if depth else ACCENT_DIM, width=max(1, 5 - depth))
        if depth < 3:
            branch(x2, y2, angle + 0.45, length * 0.68, depth + 1)
            branch(x2, y2, angle - 0.4, length * 0.72, depth + 1)

    for x, y, r in ((120, 110, 62), (196, 96, 70), (160, 54, 58)):
        d.ellipse([x - r, y - r, x + r, y + r], outline=ACCENT_DIM, width=2)
    branch(160, 290, math.pi / 2, 92, 0)
    masses = ((120, 110, 62), (196, 96, 70), (160, 54, 58))
    for mx, my, r in masses:                    # leaf cards on the crown's outline
        for k in range(12):
            a = k * 2 * math.pi / 12 + 0.2
            x, y = mx + r * math.cos(a), my - r * math.sin(a)
            inside = any(math.hypot(x - ox, y - oy) < orr - 4 for ox, oy, orr in masses)
            if inside or y > 150:
                continue
            d.polygon([(x, y - 9), (x + 9, y), (x, y + 9), (x - 9, y)], fill=BG, outline=ACCENT)
    # The fir: a straight trunk, boughs hanging like a roof.
    fx = 400
    d.line([(fx, 290), (fx, 20)], fill=LINE2, width=4)
    for k in range(6):
        y, w = 50 + k * 38, 22 + k * 15
        d.line([(fx, y), (fx - w, y + 26)], fill=ACCENT if k == 2 else LINE2, width=2)
        d.line([(fx, y), (fx + w, y + 26)], fill=ACCENT if k == 2 else LINE2, width=2)


def art_grass(d):
    """Blades round the camera, dense and tall near, sparse and short far, bent by the wind."""
    rnd = 7
    rows = ((120, 22, 40, LINE2), (180, 40, 26, ACCENT_DIM), (250, 64, 16, ACCENT))
    for row, (y, h, gap, col) in enumerate(rows):   # far first, so near blades stand in front
        d.line([(0, y), (600, y)], fill=LINE, width=2)
        x = 10 + row * 13
        while x < 590:
            rnd = (rnd * 1103515245 + 12345) & 0x7FFFFFFF
            hh = h * (0.8 + (rnd % 100) / 250.0)
            lean = hh * 0.35
            pts = [(x + lean * (t * t), y - hh * t) for t in (i / 8.0 for i in range(9))]
            curve(d, pts, fill=col, width=2)
            x += gap
    arrow(d, 220, 30, 160, fill=ACCENT_DIM)


def art_placement(d):
    """The brush's ring on the ground, objects inside it kept apart, and one being laid."""
    cx, cy, rx, ry = 260, 190, 230, 82
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], outline=ACCENT, width=2)
    d.ellipse([cx - 6, cy - 3, cx + 6, cy + 3], fill=ACCENT)
    spots = ((150, 170, "tree"), (330, 150, "rock"), (230, 230, "rock"), (380, 222, "tree"),
             (120, 222, "rock"), (270, 126, "tree"))
    for x, y, kind in spots:
        d.ellipse([x - 34, y - 12, x + 34, y + 12], outline=LINE)   # its spacing
        if kind == "tree":
            d.line([(x, y), (x, y - 20)], fill=LINE2, width=3)
            d.polygon([(x, y - 76), (x + 22, y - 20), (x - 22, y - 20)], fill=FILL, outline=LINE2)
        else:
            d.polygon([(x - 20, y), (x - 13, y - 16), (x + 4, y - 22), (x + 19, y - 9), (x + 22, y)],
                      fill=FILL, outline=LINE2)
    # The one the brush is laying now.
    x, y = 470, 120
    d.line([(x, y), (x, y - 20)], fill=ACCENT_DIM, width=3)
    d.polygon([(x, y - 76), (x + 22, y - 20), (x - 22, y - 20)], fill=FILL, outline=ACCENT)
    d.line([(x, y + 12), (x, y + 44)], fill=ACCENT_DIM, width=2)


def art_impostors(d):
    """A mesh, the grid of pictures baked from it, and the one card drawn far away."""
    cx, cy, r = 90, 150, 80                     # the mesh, a faceted ball
    ring = [(cx + r * math.cos(k * math.pi / 4), cy + r * math.sin(k * math.pi / 4)) for k in range(8)]
    inner = [(cx + r * 0.5 * math.cos(k * math.pi / 4 + math.pi / 8),
              cy + r * 0.5 * math.sin(k * math.pi / 4 + math.pi / 8)) for k in range(8)]
    for k in range(8):
        d.line([ring[k], ring[(k + 1) % 8]], fill=LINE2, width=2)
        d.line([ring[k], inner[k]], fill=LINE)
        d.line([inner[k], ring[(k + 1) % 8]], fill=LINE)
        d.line([inner[k], inner[(k + 1) % 8]], fill=LINE)
    arrow(d, 190, 150, 60, fill=ACCENT_DIM)
    gx, gy, c = 270, 70, 40                     # the baked grid, one picture picked
    for i in range(4):
        for j in range(4):
            x, y = gx + i * c, gy + j * c
            picked = (i, j) == (2, 1)
            d.rectangle([x, y, x + c - 6, y + c - 6], fill=FILL,
                        outline=ACCENT if picked else LINE2, width=2)
            d.ellipse([x + 9, y + 9, x + c - 15, y + c - 15], fill=ACCENT_DIM if picked else LINE)
    arrow(d, 440, 150, 60, fill=ACCENT_DIM)
    d.rectangle([520, 100, 600, 200], fill=FILL, outline=ACCENT, width=2)   # the card
    d.ellipse([536, 116, 584, 164], fill=ACCENT_DIM)
    d.line([(560, 164), (560, 200)], fill=ACCENT_DIM, width=3)


def art_mali(d):
    """A GPU's cores, and the cycles each shader costs on them."""
    d.rectangle([0, 40, 200, 240], fill=FILL, outline=LINE2, width=2)
    for i in range(2):
        for j in range(2):
            x, y = 24 + i * 82, 64 + j * 82
            d.rectangle([x, y, x + 70, y + 70], outline=ACCENT if (i, j) == (0, 0) else ACCENT_DIM,
                        width=2)
    for k in range(6):
        y = 60 + k * 32
        d.line([(0, y), (-18, y)], fill=GOLD, width=3)
        d.line([(200, y), (218, y)], fill=GOLD, width=3)
    arrow(d, 240, 140, 60, fill=ACCENT_DIM)
    base_y = 240
    for k, (h, lit) in enumerate(((150, True), (90, False), (190, False), (60, False))):
        x = 340 + k * 56
        d.rectangle([x, base_y - h, x + 36, base_y], fill=FILL,
                    outline=ACCENT if lit else LINE2, width=2)
    d.line([(326, base_y), (566, base_y)], fill=LINE2, width=2)


def art_raspberrypi_integration(d):
    """A Pico: the chip, the castellated edges, BOOTSEL; and the .uf2 copied onto it."""
    x0, y0, x1, y1 = 0, 60, 420, 220
    d.rectangle([x0, y0, x1, y1], fill=FILL, outline=LINE2, width=2)
    for k in range(20):
        x = 12 + k * 20
        d.ellipse([x, y0 - 5, x + 10, y0 + 5], fill=GOLD)
        d.ellipse([x, y1 - 5, x + 10, y1 + 5], fill=GOLD)
    d.rectangle([-14, 116, 22, 164], fill=(13, 14, 17), outline=LINE2, width=2)   # USB
    d.rectangle([170, 100, 250, 180], outline=ACCENT, width=2)                     # the chip
    d.rectangle([186, 116, 234, 164], outline=ACCENT_DIM)
    d.ellipse([70, 160, 92, 182], outline=LINE2, width=2)                          # BOOTSEL
    d.rectangle([300, 110, 360, 170], outline=LINE2, width=2)                      # flash
    # The file, a page with a folded corner, going in by USB.
    fx, fy = 520, 70
    d.polygon([(fx, fy), (fx + 70, fy), (fx + 100, fy + 30), (fx + 100, fy + 140), (fx, fy + 140)],
              fill=FILL, outline=LINE2)
    d.line([(fx + 70, fy), (fx + 70, fy + 30), (fx + 100, fy + 30)], fill=LINE2, width=2)
    for k in range(4):
        d.line([(fx + 16, fy + 58 + k * 20), (fx + 84 - (k % 2) * 20, fy + 58 + k * 20)],
               fill=ACCENT_DIM if k == 0 else LINE, width=2)
    arrow(d, 440, 140, 64, fill=ACCENT, back=True)


def art_other(d):
    """The mark, for a package nobody has drawn yet."""
    cx, cy, s = 120, 120, 62
    d.rectangle([cx - s, cy - s, cx + s, cy + s], outline=ACCENT, width=2)
    d.rectangle([cx - 18, cy - 18, cx + 18, cy + 18], fill=ACCENT)
    d.rectangle([cx - s - 16, cy - s - 16, cx + s + 16, cy + s + 16], outline=ACCENT_DIM)


# One drawing per package. A package with no entry gets the mark, which is a
# placeholder loud enough to notice rather than a stand-in that passes.
def art_camera(d):
    """A camera module on its ribbon, and the picture it takes."""
    for i in range(7):
        d.line([(62 + i * 12, 190), (62 + i * 12, 290)], fill=GOLD if i in (0, 6) else LINE2, width=3)
    d.rectangle([20, 40, 176, 196], fill=FILL, outline=LINE2, width=2)
    for x, y in ((34, 54), (162, 54), (34, 182), (162, 182)):
        d.ellipse([x - 6, y - 6, x + 6, y + 6], outline=LINE2, width=2)
    for r, col in ((54, LINE2), (40, ACCENT_DIM), (22, ACCENT)):
        d.ellipse([98 - r, 118 - r, 98 + r, 118 + r], outline=col, width=3)
    d.ellipse([88, 108, 98, 118], fill=FG)
    for y in (60, 176):
        d.line([(190, 118 + (y - 118) * 0.3), (250, y)], fill=ACCENT_DIM, width=2)
    d.rectangle([264, 30, 504, 206], fill=FILL, outline=LINE2, width=2)
    d.ellipse([430, 54, 462, 86], outline=ACCENT, width=3)
    curve(d, [(266, 176), (326, 104), (368, 152), (402, 118), (466, 186), (502, 162)], fill=ACCENT_DIM, width=3)
    for x, y, sx, sy in ((254, 20, 1, 1), (514, 20, -1, 1), (254, 216, 1, -1), (514, 216, -1, -1)):
        d.line([(x, y), (x + 26 * sx, y)], fill=ACCENT, width=3)
        d.line([(x, y), (x, y + 26 * sy)], fill=ACCENT, width=3)


# https://dekiengine.com as a QR code, made by deki-qr itself.
QR_CODE = ("#######...#.#...#.#######",
           "#.....#..#.#..##..#.....#",
           "#.###.#.###.#.#.#.#.###.#",
           "#.###.#.##...#....#.###.#",
           "#.###.#.###.##..#.#.###.#",
           "#.....#.##.######.#.....#",
           "#######.#.#.#.#.#.#######",
           "........#...#..#.........",
           "#.#####..#..###...#####..",
           "##.##..##..##...#..#...#.",
           "....#.###.#.##.####..#.##",
           ".#..##...#.#..#.####....#",
           ".#.#..##.###.###.##.#.###",
           "####.#...##.##..#..#.#.#.",
           "#.....#.#....###...###.##",
           "#.####..#.#.#.#.##.##...#",
           "#.##..##....###.#####.#..",
           "........#.#..#.##...##...",
           "#######..####.#.#.#.#.###",
           "#.....#.##.#..#.#...##...",
           "#.###.#.####...######.###",
           "#.###.#.##..##...##.#####",
           "#.###.#.###..##......##.#",
           "#.....#..##.##.##..###..#",
           "#######.#...#.#..########")


def art_qr(d):
    """A code that works: it opens dekiengine.com."""
    s, n = 11, len(QR_CODE)
    # Readers need a light edge of four squares around it.
    d.rectangle([0, 0, (n + 8) * s, (n + 8) * s], fill=FG)
    for y, row in enumerate(QR_CODE):
        for x, square in enumerate(row):
            if square == "#":
                eye = (x < 7 and y < 7) or (x >= n - 7 and y < 7) or (x < 7 and y >= n - 7)
                # A little over its edge, so no light line shows between two.
                d.rectangle([(x + 4) * s, (y + 4) * s, (x + 5) * s, (y + 5) * s],
                            fill=(20, 82, 112) if eye else BG)


ART = {
    "deki-2d": art_2d,
    "deki-3d": art_3d,
    "deki-audio": art_audio,
    "deki-ble": art_ble,
    "deki-camera": art_camera,
    "deki-desktop-integration": art_desktop_integration,
    "deki-display": art_display,
    "deki-esp32-integration": art_esp32_integration,
    "deki-ethernet": art_ethernet,
    "deki-fsm": art_fsm,
    "deki-gpio": art_gpio,
    "deki-gps": art_gps,
    "deki-http": art_http,
    "deki-i2c": art_i2c,
    "deki-i2s": art_i2s,
    "deki-imu": art_imu,
    "deki-input": art_input,
    "deki-json": art_json,
    "deki-lora": art_lora,
    "deki-lovyangfx-integration": art_lovyangfx_integration,
    "deki-miyoo-boards": art_miyoo_boards,
    "deki-physics-2d": art_physics_2d,
    "deki-nodegraph": art_nodegraph,
    "deki-particles": art_particles,
    "deki-qr": art_qr,
    "deki-rendering": art_rendering,
    "deki-rtc": art_rtc,
    "deki-sdcard": art_sdcard,
    "deki-sdl3-integration": art_sdl3_integration,
    "deki-spi": art_spi,
    "deki-tactility-integration": art_tactility_integration,
    "deki-tiledmapeditor-integration": art_tiledmapeditor_integration,
    "deki-tween": art_tween,
    "deki-uart": art_uart,
    "deki-wifi": art_wifi,
    "deki-terrain": art_terrain,
    "deki-sky": art_sky,
    "deki-trees": art_trees,
    "deki-grass": art_grass,
    "deki-placement": art_placement,
    "deki-impostors": art_impostors,
    "deki-mali": art_mali,
    "deki-raspberrypi-integration": art_raspberrypi_integration,
}


# ─────────────────────────────── the sponsors ───────────────────────────────
# A sponsor's board package shows the sponsor's own mark, in the covers' blue,
# filled and edged, instead of a drawing of one of their boards: the package is
# where their boards come from, and the mark says whose they are.
#
# The marks are the small PNGs on the sponsors' pages. Scaled up as they are,
# their edges would be stairs, so each is drawn at SS times the size, blurred by
# about one of its own pixels and cut at half, which melts the stairs into
# curves, and scaled down again.

SS = 8          # drawn at 8 times the size and scaled down, so every edge is smooth
EDGE = 2.2      # the bright edge, in pixels of the cover

# Package: (the mark in static/img, how wide it is drawn on the cover).
BRANDS = {
    "deki-lilygo-boards": ("lilygo-logo.png", 520),
    "deki-anbernic-boards": ("anbernic-logo.png", 600),
    "deki-clockworkpi-boards": ("clockworkpi-logo.png", 560),
    "deki-elecrow-boards": ("elecrow-logo.png", 600),
    "deki-heltec-boards": ("heltec-logo.png", 480),
    "deki-olimex-boards": ("olimex-logo.png", 560),
}

# Marks with a shadow or a white filling drawn into them: only what is in the
# mark's own red is traced.
RED = {"olimex-logo.png"}

# Lines in a mark too faint to trace (thinner than a pixel, half transparent),
# as rotated rectangles: top-left corner, angle, width and height in the PNG's
# pixels, fitted to those pixels by least squares. Everything inside one is
# cleared, and the rectangle is drawn again as a clean line.
FRAMES = {
    "lilygo-logo.png": [(57.19, 23.265, 0.424, 17.255, 19.142)],   # the tablet in the mascot's hand
}

# Faint bits cleared and not drawn again: circles as centre and radius.
DROP = {
    "lilygo-logo.png": [(51.827, 44.525, 1.985), (62.501, 47.095, 2.229)],   # the knuckles under the tablet
}


def frame_corners(f):
    x, y, ang, w, h = f
    u, v = (math.cos(ang), math.sin(ang)), (-math.sin(ang), math.cos(ang))
    return [(x, y), (x + u[0] * w, y + u[1] * w),
            (x + u[0] * w + v[0] * h, y + u[1] * w + v[1] * h), (x + v[0] * h, y + v[1] * h)]


def seg_dist(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)))
    return math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)


def quad_dist(p, cs):
    return min(seg_dist(p, cs[i], cs[(i + 1) % 4]) for i in range(4))


def inside(p, cs):
    sides = [(cs[(i + 1) % 4][0] - cs[i][0]) * (p[1] - cs[i][1])
             - (cs[(i + 1) % 4][1] - cs[i][1]) * (p[0] - cs[i][0]) > 0 for i in range(4)]
    return all(sides) or not any(sides)


def mark_shape(logo, width):
    """The mark's shape, smooth, at width * SS wide, with a margin round it."""
    mark = Image.open(SITE / "static" / "img" / logo).convert("RGBA")
    a = mark.getchannel("A")
    if logo in RED:
        red, green, blue, _ = mark.split()
        own = ImageChops.subtract(red, ImageChops.lighter(green, blue))
        a = ImageChops.multiply(a, own.point(lambda v: min(255, round(v * 1.2))))
    ox, oy = a.getbbox()[:2]
    a = a.crop(a.getbbox())
    frames = [[(x - ox, y - oy) for x, y in frame_corners(f)] for f in FRAMES.get(logo, [])]
    drops = [(x - ox, y - oy, r) for x, y, r in DROP.get(logo, [])]

    def faint(p):
        d = [quad_dist(p, cs) for cs in frames] + [abs(math.hypot(p[0] - x, p[1] - y) - r)
                                                   for x, y, r in drops]
        return min(d, default=99)

    px = a.load()
    for yy in range(a.height):
        for xx in range(a.width):
            p = (xx + .5, yy + .5)
            if any(inside(p, cs) and quad_dist(p, cs) >= 0.9 for cs in frames):
                px[xx, yy] = 0
    src = a.copy().load()
    for yy in range(a.height):
        for xx in range(a.width):
            p = (xx + .5, yy + .5)
            # A faint line's pixels go, but not the soft edge of a solid shape
            # it runs past: that would leave a notch in the shape.
            if px[xx, yy] < 235 and faint(p) < 1.3 and not any(
                    0 <= xx + dx < a.width and 0 <= yy + dy < a.height
                    and src[xx + dx, yy + dy] >= 235 and faint((xx + dx + .5, yy + dy + .5)) > 1.3
                    for dx in (-1, 0, 1) for dy in (-1, 0, 1)):
                px[xx, yy] = 0

    up, pad = width * SS / a.width, 6
    p = Image.new("L", (a.width + 2 * pad, a.height + 2 * pad), 0)
    p.paste(a, (pad, pad))
    big = p.resize((round(p.width * up), round(p.height * up)), Image.BICUBIC)
    big = big.filter(ImageFilter.GaussianBlur(up * 0.55)).point(lambda v: 255 if v >= 128 else 0)
    d = ImageDraw.Draw(big)
    for cs in frames:
        pts = [((x + pad) * up, (y + pad) * up) for x, y in cs]
        d.line(pts + pts[:2], fill=255, width=round(up), joint="curve")
    return big


def brand_cover(logo, width):
    """The mark filled in the dim blue with a bright edge, on the covers' grid."""
    shape = mark_shape(logo, width)
    # Shrunk through a blur, which shrinks evenly in every direction; a square
    # erosion would leave the edge thinner on the diagonals.
    inner = shape.filter(ImageFilter.GaussianBlur(EDGE * SS)).point(lambda v: 255 if v > 237 else 0)
    edge = ImageChops.subtract(shape, inner)
    im = base(W, H, 32).resize((W * SS, H * SS), Image.NEAREST)
    at = ((im.width - shape.width) // 2, (im.height - shape.height) // 2)
    im.paste(Image.new("RGB", shape.size, ACCENT_DIM), at, shape)
    im.paste(Image.new("RGB", shape.size, ACCENT), at, edge)
    return im.resize((W, H), Image.LANCZOS)


# ──────────────────────────────── the frame ────────────────────────────────

_bounds = {}


def art_bounds(art):
    """Where a drawing actually lands, measured rather than assumed.

    The alternative is a transform per drawing with the numbers typed in,
    which was here and was wrong within the hour: widening one drawing pushed
    it off the side of the frame, and nothing said so. Rendering it once
    against the background and taking the bounding box cannot go stale.
    """
    if art not in _bounds:
        pad = 300  # room for a drawing that starts above or left of the origin
        probe = Image.new("RGB", (1800, 900), BG)
        art(Pen(probe, 1.0, pad, pad))
        box = ImageChops.difference(probe, Image.new("RGB", probe.size, BG)).getbbox()
        if box is None:                       # a drawing of nothing; centre a point
            box = (pad, pad, pad, pad)
        _bounds[art] = (box[0] - pad, box[1] - pad, box[2] - pad, box[3] - pad)
    return _bounds[art]


def place(im, art, box):
    """Draw art into im, scaled to fit box and centred in it."""
    x0, y0, x1, y1 = art_bounds(art)
    bw, bh = max(1, x1 - x0), max(1, y1 - y0)
    left, top, right, bottom, cap = box
    s = min((right - left) / bw, (bottom - top) / bh, cap)
    art(Pen(im, s,
            (left + right) / 2 - (x0 + bw / 2) * s,
            (top + bottom) / 2 - (y0 + bh / 2) * s))


def base(w, h, step):
    im = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(im)
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=GRID)
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=GRID)
    return im


def cover(pkg_id):
    """The drawing, fitted to the frame and centred in it, or a sponsor's mark."""
    if pkg_id in BRANDS:
        return brand_cover(*BRANDS[pkg_id])
    im = base(W, H, 32)
    place(im, ART.get(pkg_id, art_other), BOX)
    return im


def main():
    """One cover per package in the registry, named by the page's slug.

    The registry rather than content/packages, because a package can exist
    without a page here and its documentation site wants the picture anyway.
    """
    registry = json.loads((SITE / "data" / "registry.json").read_text(encoding="utf-8"))
    ids = [p["id"] for p in registry["packages"]]
    # And a package with a page here that is not in the registry yet (it
    # comes with the next release): its page shows the cover already.
    for page in sorted((SITE / "content" / "packages").glob("*.md")):
        if page.name.startswith("_") or page.name.count(".") > 1:
            continue
        for line in page.read_text(encoding="utf-8").splitlines()[1:]:
            if line.startswith("title:"):
                title = line.split(":", 1)[1].strip().strip('"')
                if title not in ids:
                    ids.append(title)
                break

    undrawn = [i for i in ids if i not in ART and i not in BRANDS]
    if undrawn:
        print("no drawing yet, using the mark: " + ", ".join(undrawn))

    for pkg_id in ids:
        slug = pkg_id[5:] if pkg_id.startswith("deki-") else pkg_id
        cover(pkg_id).save(OUT / f"{slug}.png", optimize=True)
    print(f"{len(ids)} covers written to {OUT}")


if __name__ == "__main__":
    main()
