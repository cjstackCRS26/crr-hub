"""O.W.N. Your Next · Landscape Edition — print files.

Trivia cards: question on the front, answer on the back of the same card.
  1. Print-ready: one card side per page, 2.75 x 3.75 in (2.5 x 3.5 trim + 0.125 in bleed),
     front then back for every card.
  2. Print-at-home: US Letter, 9 cards per sheet with crop marks. Each fronts sheet is
     followed by its backs sheet, mirrored for double-sided printing (flip on long edge).
"""
import json, sys, os
FIRST = int(os.environ.get("FIRST", "2"))
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor, white
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader

F = "/home/claude/fonts/"
for n, f in [("Plex", "IBMPlexSans-Regular"), ("PlexB", "IBMPlexSans-Bold"), ("PlexSB", "IBMPlexSans-SemiBold"),
             ("PlexI", "IBMPlexSans-Italic"), ("PlexM", "IBMPlexSans-Medium"), ("SerifB", "IBMPlexSerif-Bold")]:
    pdfmetrics.registerFont(TTFont(n, F + f + ".ttf"))

NAVY, GOLD, CREAM = HexColor("#14233F"), HexColor("#C9A227"), HexColor("#FBF8F2")
GOLD_INK, GRAY, INK, BODY = HexColor("#86671C"), HexColor("#7A8494"), HexColor("#14233F"), HexColor("#33455F")
LOGO = ImageReader("/home/claude/huddle/logo_full.png")
ED = "LANDSCAPE EDITION"

BLEED = 0.125 * inch
TW, TH = 2.5 * inch, 3.5 * inch
PW, PH = TW + 2 * BLEED, TH + 2 * BLEED

CARDS = json.load(open("/home/claude/landscape/cards.json"))
CATS = {  # name, header colour, header text colour
    1: ("LEVELS OF PLAY", HexColor("#14233F"), white),
    2: ("THE MONEY", HexColor("#2E6B4F"), white),
    3: ("ELIGIBILITY & ACADEMICS", HexColor("#2F5D8C"), white),
    4: ("THE RECRUITING CALENDAR", HexColor("#8C3A3A"), white),
    5: ("RECRUITING TALK", HexColor("#B5652B"), white),
    6: ("MYTH OR FACT", GOLD, NAVY),
}
LEVELS = {1: "ROOKIE", 2: "VARSITY", 3: "ALL-AMERICAN"}


def spaced(c, x, y, text, font, size, color, track=0.6, align="center"):
    w = pdfmetrics.stringWidth(text, font, size) + track * (len(text) - 1)
    if align == "center": x -= w / 2
    elif align == "right": x -= w
    t = c.beginText(x, y); t.setFont(font, size); t.setCharSpace(track); t.setFillColor(color); t.textOut(text); t.setCharSpace(0); c.drawText(t)
    return w


def wrap(text, font, size, width):
    words, lines, cur = text.split(), [], ""
    for wd in words:
        trial = (cur + " " + wd).strip()
        if pdfmetrics.stringWidth(trial, font, size) <= width: cur = trial
        else: lines.append(cur); cur = wd
    if cur: lines.append(cur)
    return lines


def fit_lines(text, font, size, width, maxl):
    lines = wrap(text, font, size, width)
    while len(lines) > maxl and size > 7:
        size -= 0.4; lines = wrap(text, font, size, width)
    return lines, size


def footer(c, tx, ty, num, color=NAVY):
    c.drawImage(LOGO, tx + 13, ty + 12, width=13, height=13 * 911 / 825, mask="auto")
    spaced(c, tx + 31, ty + 21.5, f"O.W.N. YOUR NEXT · {ED}", "PlexB", 4.7, NAVY, 0.1, "left")
    spaced(c, tx + 31, ty + 13.8, "THE COLLEGE RECRUITING STANDARD", "Plex", 4.4, GRAY, 0.3, "left")
    if num: spaced(c, tx + TW - 13, ty + 16, num, "PlexB", 7.2, color, 0.3, "right")


def dots(c, x, y, level, col, empty, r=2.3, gap=7):
    for i in range(3):
        c.setFillColor(col if i < level else empty)
        c.circle(x + i * gap, y, r, stroke=0, fill=1)


def wedges(c, tx, ty, cat):
    """Six category segments above the footer; this card's category highlighted."""
    n, gap, y, x0, x1 = 6, 3, ty + 36, tx + 13, tx + TW - 13
    w = (x1 - x0 - gap * (n - 1)) / n
    for i in range(n):
        c.setFillColor(CATS[i + 1][1] if i + 1 == cat else HexColor("#E3E5E9"))
        c.rect(x0 + i * (w + gap), y, w, 2.6, stroke=0, fill=1)


def header(c, ox, tx, ty, b, cat, label, sub=None):
    name, hc, ht = CATS[cat] if cat else ("", NAVY, white)
    hh = 0.52 * inch
    c.setFillColor(hc); c.rect(ox, ty + TH - hh, TW + 2 * b, hh + b, stroke=0, fill=1)
    if cat != 6:
        c.setFillColor(GOLD); c.rect(ox, ty + TH - hh - 1.6, TW + 2 * b, 1.6, stroke=0, fill=1)
    size = 10.5 if len(label) < 18 else 9
    c.setFillColor(ht); c.setFont("PlexB", size); c.drawString(tx + 13, ty + TH - hh + 15, label)
    if sub: spaced(c, tx + 13, ty + TH - hh + 6.5, sub, "PlexM", 4.8, ht, 0.3, "left")
    return hh


def front(c, card, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    cat, lvl = card["c"], card["l"]
    name, hc, ht = CATS[cat]
    c.setFillColor(CREAM); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    hh = header(c, ox, tx, ty, b, cat, name, "QUESTION")
    # level line
    cx = tx + TW / 2
    lt = LEVELS[lvl]
    lw = spaced(c, cx + 9, ty + TH - hh - 18, lt, "PlexB", 5.8, GOLD_INK if lvl == 3 else GRAY, 0.8)
    dots(c, cx - lw / 2 - 16, ty + TH - hh - 16, lvl, GOLD if lvl == 3 else hc if cat != 6 else NAVY, HexColor("#D9DCE2"))
    # question
    lines, size = fit_lines(card["q"], "PlexB", 13.4, TW - 30, 7)
    lead = size * 1.24
    top, bottom = ty + TH - hh - 30, ty + 58
    mid = (top + bottom) / 2
    y = mid + (len(lines) - 1) * lead / 2 - size * 0.35
    c.setFillColor(INK); c.setFont("PlexB", size)
    for ln in lines:
        c.drawCentredString(cx, y, ln); y -= lead
    spaced(c, cx, ty + 46, "FLIP FOR THE ANSWER", "PlexB", 4.8, GOLD_INK, 0.7)
    wedges(c, tx, ty, cat)
    footer(c, tx, ty, f"{card['id']:02d} / 90")


def answer_back(c, card, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    cat, lvl = card["c"], card["l"]
    name, hc, ht = CATS[cat]
    c.setFillColor(white); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    hh = 0.36 * inch
    c.setFillColor(hc); c.rect(ox, ty + TH - hh, TW + 2 * b, hh + b, stroke=0, fill=1)
    c.setFillColor(ht); c.setFont("PlexB", 9.5); c.drawString(tx + 13, ty + TH - hh + 9, "ANSWER")
    spaced(c, tx + TW - 13, ty + TH - hh + 10, f"{name} · {LEVELS[lvl]}", "PlexM", 4.6, ht, 0.3, "right")
    cx = tx + TW / 2
    # answer: first sentence bold, the rest regular
    a = card["a"]
    cut = a.find(". ")
    if cut != -1 and cut < len(a) - 2:
        head, rest = a[:cut + 1], a[cut + 2:]
    else:
        head, rest = a, ""
    hl, hs = fit_lines(head, "PlexB", 13 if len(head) < 40 else 11.2, TW - 28, 4)
    rl, rs = fit_lines(rest, "Plex", 8.4, TW - 28, 5) if rest else ([], 8.4)
    y = ty + TH - hh - 24
    c.setFillColor(INK); c.setFont("PlexB", hs)
    for ln in hl:
        c.drawCentredString(cx, y, ln); y -= hs * 1.22
    y -= 3
    c.setFillColor(BODY); c.setFont("Plex", rs)
    for ln in rl:
        c.drawCentredString(cx, y, ln); y -= rs * 1.3
    # why it matters panel
    wl, ws = fit_lines(card["w"], "PlexI", 7.6, TW - 46, 4)
    ph = 22 + len(wl) * ws * 1.3
    py = ty + 48
    c.setFillColor(HexColor("#F4EFE2")); c.rect(tx + 13, py, TW - 26, ph, stroke=0, fill=1)
    c.setFillColor(GOLD); c.rect(tx + 13, py, 2.4, ph, stroke=0, fill=1)
    spaced(c, tx + 22, py + ph - 11, "WHY IT MATTERS", "PlexB", 5.2, GOLD_INK, 0.7, "left")
    c.setFillColor(BODY); c.setFont("PlexI", ws)
    yy = py + ph - 21
    for ln in wl:
        c.drawString(tx + 22, yy, ln); yy -= ws * 1.3
    if card["chg"]:
        spaced(c, cx, ty + 39.5, "RULE CAN CHANGE · 2026–27 EDITION", "PlexM", 4.2, GRAY, 0.4)
    footer(c, tx, ty, f"{card['id']:02d} / 90")


def brand_back(c, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    c.setFillColor(NAVY); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    c.setStrokeColor(GOLD); c.setLineWidth(2.2); c.rect(tx + 12, ty + 12, TW - 24, TH - 24, stroke=1, fill=0)
    c.setLineWidth(0.6); c.rect(tx + 17, ty + 17, TW - 34, TH - 34, stroke=1, fill=0)
    pw, ph = TW - 46, 1.62 * inch
    px, py = tx + (TW - pw) / 2, ty + (TH - ph) / 2
    c.setFillColor(white); c.roundRect(px, py, pw, ph, 7, stroke=0, fill=1)
    cx = tx + TW / 2
    lw = 0.5 * inch
    c.drawImage(LOGO, cx - lw / 2, py + ph - 10 - lw * 911 / 825, width=lw, height=lw * 911 / 825, mask="auto")
    y = py + ph - 10 - lw * 911 / 825 - 12
    c.setFillColor(NAVY); c.setFont("PlexB", 7.6); c.drawCentredString(cx, y, "College Recruiting Standard")
    c.setFont("SerifB", 13); c.drawCentredString(cx, y - 20, "O.W.N. Your Next")
    c.setFont("PlexI", 5.4); c.setFillColor(GRAY); c.drawCentredString(cx, y - 29, "College sports trivia for families")
    spaced(c, cx, y - 40, ED, "PlexB", 6.4, GOLD_INK, 0.9)


OWN = [("O", "Own the decisions", "“This is my journey.”"),
       ("W", "Work the process", "“Small things, every week.”"),
       ("N", "Navigate with your team", "“I lead. They help.”")]


def own_front(c, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    c.setFillColor(CREAM); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    hh = header(c, ox, tx, ty, b, None, "THE O.W.N. MODEL")
    c.setFillColor(BODY); c.setFont("Plex", 6.4)
    y = ty + TH - hh - 17
    for ln in wrap("You can't own a process you don't understand. Knowing the landscape is where owning it starts.", "Plex", 6.4, TW - 26):
        c.drawString(tx + 13, y, ln); y -= 8.2
    y -= 8
    for L, nm, quote in OWN:
        c.setFillColor(white); c.roundRect(tx + 11, y - 30, TW - 22, 38, 4, stroke=0, fill=1)
        c.setFillColor(NAVY); c.setFont("SerifB", 24); c.drawCentredString(tx + 30, y - 18, L)
        c.setFont("PlexB", 7.6); c.drawString(tx + 48, y - 4, nm)
        c.setFont("PlexI", 6.6); c.setFillColor(HexColor("#5B6676")); c.drawString(tx + 48, y - 15, quote)
        y -= 45
    footer(c, tx, ty, "")


def howto_front(c, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    c.setFillColor(CREAM); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    hh = header(c, ox, tx, ty, b, None, "HOW TO PLAY")
    steps = [
        ("Draw a card. Read it aloud.", "Anyone can read. Whoever answers, answers out loud."),
        ("Flip it.", "The answer and a “why it matters” line are on the back."),
        ("Mix the levels.", "Athletes take Rookie, parents take All-American. Or swap and see who really knows more."),
        ("Quick game (optional).", "Keep every card you get right. First to 10 wins."),
    ]
    y = ty + TH - hh - 20
    for i, (h, body) in enumerate(steps, 1):
        c.setFillColor(NAVY); c.circle(tx + 20, y + 2.6, 6.2, stroke=0, fill=1)
        c.setFillColor(GOLD); c.setFont("PlexB", 7); c.drawCentredString(tx + 20, y + 0.2, str(i))
        c.setFillColor(INK); c.setFont("PlexB", 7.4); c.drawString(tx + 31, y, h)
        y -= 9.5
        c.setFont("Plex", 6.4); c.setFillColor(BODY)
        for ln in wrap(body, "Plex", 6.4, TW - 44):
            c.drawString(tx + 31, y, ln); y -= 8.2
        y -= 6
    footer(c, tx, ty, "")


def howto_back(c, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    c.setFillColor(white); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    spaced(c, tx + TW / 2, ty + TH - 24, "SIX CATEGORIES", "PlexB", 7, NAVY, 0.9)
    y = ty + TH - 44
    for k in range(1, 7):
        name, hc, ht = CATS[k]
        c.setFillColor(hc); c.roundRect(tx + 14, y - 4, TW - 28, 14.5, 3, stroke=0, fill=1)
        spaced(c, tx + TW / 2, y + 0.6, name, "PlexB", 6.2, ht, 0.6)
        y -= 19
    spaced(c, tx + TW / 2, y - 4, "THREE LEVELS", "PlexB", 7, NAVY, 0.9)
    y -= 20
    for lv in (1, 2, 3):
        dots(c, tx + 42, y + 2.4, lv, GOLD if lv == 3 else NAVY, HexColor("#D9DCE2"))
        c.setFillColor(INK); c.setFont("PlexB", 6.8); c.drawString(tx + 68, y, LEVELS[lv].title() if lv < 3 else "All-American")
        y -= 12
    footer(c, tx, ty, "")


def print_ready(path):
    c = canvas.Canvas(path, pagesize=(PW, PH), initialFontName="Plex", initialFontSize=8)
    c.setTitle("O.W.N. Your Next · Landscape Edition (print-ready, 2.5 x 3.5 in with 0.125 in bleed)")
    c.setAuthor("College Recruiting Standard"); c.setSubject("College sports trivia cards for families")
    howto_front(c); c.showPage(); howto_back(c); c.showPage()
    own_front(c); c.showPage(); brand_back(c); c.showPage()
    for card in CARDS:
        front(c, card); c.showPage(); answer_back(c, card); c.showPage()
    c.save()


def crop_marks(c, x, y):
    c.setStrokeColor(HexColor("#888888")); c.setLineWidth(0.3)
    L, g = 9, 3
    for (px, py) in [(x, y), (x + TW, y), (x, y + TH), (x + TW, y + TH)]:
        sx = -1 if px == x else 1; sy = -1 if py == y else 1
        c.line(px + sx * g, py, px + sx * (g + L), py)
        c.line(px, py + sy * g, px, py + sy * (g + L))


def print_at_home(path):
    LW, LH = 8.5 * inch, 11 * inch
    cols, rows = 3, 3
    x0 = (LW - cols * TW) / 2
    y0 = (LH - rows * TH) / 2
    c = canvas.Canvas(path, pagesize=(LW, LH), initialFontName="Plex", initialFontSize=8)
    c.setTitle("O.W.N. Your Next · Landscape Edition (print at home)"); c.setAuthor("College Recruiting Standard")
    c.setFillColor(NAVY); c.rect(0, LH - 2.1 * inch, LW, 2.1 * inch, stroke=0, fill=1)
    c.setFillColor(GOLD); c.rect(0, LH - 2.1 * inch - 4, LW, 4, stroke=0, fill=1)
    c.drawImage(LOGO, 0.7 * inch, LH - 1.75 * inch, width=1.1 * inch, height=1.1 * inch * 911 / 825, mask="auto")
    c.setFillColor(white); c.setFont("SerifB", 34); c.drawString(2.1 * inch, LH - 1.05 * inch, "O.W.N. Your Next")
    spaced(c, 2.1 * inch, LH - 1.38 * inch, ED, "PlexB", 11, GOLD, 1.6, "left")
    c.setFont("Plex", 10.5); c.setFillColor(HexColor("#C9D3E3"))
    c.drawString(2.1 * inch, LH - 1.68 * inch, "90 college sports trivia cards for families")
    y = LH - 2.75 * inch
    def para(head, lines):
        nonlocal y
        c.setFillColor(NAVY); c.setFont("PlexB", 12.5); c.drawString(0.8 * inch, y, head); y -= 18
        c.setFont("Plex", 10.5); c.setFillColor(BODY)
        for ln in lines:
            for w in wrap(ln, "Plex", 10.5, LW - 1.6 * inch):
                c.drawString(0.8 * inch, y, w); y -= 14.5
            y -= 3
        y -= 10
    nsheets = (len(CARDS) + 2 + 8) // 9
    para("Printing your deck", [
        f"Print pages {FIRST}–{FIRST - 1 + 2 * nsheets} double-sided on heavy cardstock (65–110 lb). Choose “flip on long edge” and print at 100% (actual size), not “fit to page.”",
        "Each question sheet is followed by its answers sheet, so every answer prints on the back of its own question. Print one test sheet first to check alignment.",
        "Cut along the crop marks. A paper trimmer gives the cleanest edges. Corner rounder optional.",
    ])
    para("What's inside", [
        "A How to Play card, an O.W.N. Model card and 90 trivia cards: six categories (Levels of Play, The Money, Eligibility & Academics, The Recruiting Calendar, Recruiting Talk, Myth or Fact) at three levels (Rookie, Varsity and All-American).",
        "Every answer comes with a “why it matters” line, so a wrong answer still teaches something. No scores or sports knowledge needed: it works for every sport.",
    ])
    para("How to play", [
        "Draw a card, read it aloud, flip it for the answer. Mix the levels: athletes take Rookie cards and parents take All-American, or swap and see who really knows more.",
        "Quick game (optional): keep every card you get right. First to 10 wins.",
    ])
    para("2026–27 edition", [
        "Recruiting rules change. Cards marked “Rule can change” reflect NCAA and NAIA rules as of the 2026–27 school year. Always check your sport's current rules at ncaa.org and playnaia.org. Not affiliated with or endorsed by the NCAA or NAIA.",
    ])
    c.setFont("PlexI", 8.5); c.setFillColor(GRAY)
    c.drawString(0.8 * inch, 0.7 * inch, "© College Recruiting Standard. For personal and family use. Please don't resell or share the file.")
    c.showPage()

    deck = [("howto", None), ("own", None)] + [("card", k) for k in CARDS]
    for s in range(0, len(deck), 9):
        chunk = deck[s:s + 9]
        for i, (kind, card) in enumerate(chunk):
            r, col = divmod(i, cols)
            x, yb = x0 + col * TW, y0 + (rows - 1 - r) * TH
            if kind == "howto": howto_front(c, x, yb, bleed=False)
            elif kind == "own": own_front(c, x, yb, bleed=False)
            else: front(c, card, x, yb, bleed=False)
            crop_marks(c, x, yb)
        c.setFont("Plex", 7); c.setFillColor(GRAY); c.drawCentredString(LW / 2, 0.22 * inch, f"O.W.N. Your Next · Landscape Edition · questions {s // 9 + 1}")
        c.showPage()
        for i, (kind, card) in enumerate(chunk):
            r, col = divmod(i, cols)
            mcol = cols - 1 - col
            x, yb = x0 + mcol * TW, y0 + (rows - 1 - r) * TH
            if kind == "howto": howto_back(c, x, yb, bleed=False)
            elif kind == "own": brand_back(c, x, yb, bleed=False)
            else: answer_back(c, card, x, yb, bleed=False)
            crop_marks(c, x, yb)
        c.setFont("Plex", 7); c.setFillColor(GRAY); c.drawCentredString(LW / 2, 0.22 * inch, f"O.W.N. Your Next · Landscape Edition · answers {s // 9 + 1}")
        c.showPage()
    c.save()


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/landscape/out"
    os.makedirs(out, exist_ok=True)
    if os.environ.get("READY", "1") == "1":
        print_ready(f"{out}/OWNYourNext_LandscapeEdition_PrintReady_2.5x3.5_bleed.pdf")
    print_at_home(f"{out}/OWNYourNext_LandscapeEdition_PrintAtHome_Letter.pdf")
    print("done")
