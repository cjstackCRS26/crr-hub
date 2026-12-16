"""Huddle Up · Family Edition — print files.

Builds two PDFs from the card data (cards.json, Stack's card text unchanged):
  1. Print-ready: one card side per page, 2.75 x 3.75 in (2.5 x 3.5 trim + 0.125 in bleed),
     front then back for every card. For print shops and print-on-demand.
  2. Print-at-home: US Letter, 9 cards per sheet with crop marks. Each fronts sheet is
     followed by its backs sheet, mirrored for double-sided printing (flip on long edge).
A How to Play card leads the deck.
"""
import json, sys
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

NAVY, GOLD, TEAL, CREAM = HexColor("#14233F"), HexColor("#C9A227"), HexColor("#1C8A78"), HexColor("#FBF8F2")
GOLD_INK, GOLD_PILL, GRAY, SEG, SEG_DONE, INK = HexColor("#86671C"), HexColor("#B8901F"), HexColor("#7A8494"), HexColor("#E3E5E9"), HexColor("#BFC4CC"), HexColor("#14233F")
LOGO = ImageReader("/home/claude/huddle/logo_full.png")

BLEED = 0.125 * inch
TW, TH = 2.5 * inch, 3.5 * inch          # trim
PW, PH = TW + 2 * BLEED, TH + 2 * BLEED  # page with bleed

CARDS = json.load(open("/home/claude/parentdeck/cards.json"))
TYPES = {
    "spark": ("SPARK", "ICEBREAKER · QUICK ENERGY", NAVY, white, NAVY, white),
    "mirror": ("MIRROR", "DEEP REFLECTION · IDENTITY", GOLD, NAVY, NAVY, white),
    "playbook": ("PLAYBOOK", "SCENARIO · REAL-WORLD STRATEGY", TEAL, white, TEAL, white),
    "capstone": ("CAPSTONE", "THE FAMILY HUDDLE", GOLD, white, GOLD_PILL, white),
}
PARTS = {1: "YOUR ROLE", 2: "HONEST TALK", 3: "THE PROCESS", 4: "MONEY & REALITY", 5: "PRESSURE & SUPPORT"}
SMART = {1: "MOTIVATED", 2: "AUTHENTIC", 3: "STRATEGIC", 4: "TARGETED", 5: "RESILIENT"}
DIRS = {"pa": "PARENT → ATHLETE", "ap": "ATHLETE → PARENT", "own": "REFLECT · ON YOUR OWN",
        "call": "SCENARIO · YOUR CALL", "both": "TOGETHER · BOTH ANSWER"}


def spaced(c, x, y, text, font, size, color, track=0.6, align="center"):
    """Letter-spaced caps text."""
    w = pdfmetrics.stringWidth(text, font, size) + track * (len(text) - 1)
    if align == "center": x -= w / 2
    elif align == "right": x -= w
    t = c.beginText(x, y); t.setFont(font, size); t.setCharSpace(track); t.setFillColor(color); t.textOut(text); c.drawText(t)
    return w


def wrap(text, font, size, width):
    words, lines, cur = text.split(), [], ""
    for wd in words:
        trial = (cur + " " + wd).strip()
        if pdfmetrics.stringWidth(trial, font, size) <= width: cur = trial
        else: lines.append(cur); cur = wd
    if cur: lines.append(cur)
    return lines


def pill(c, cx, y, text, bg, fg, size=6.6):
    w = pdfmetrics.stringWidth(text, "PlexB", size) + 0.5 * (len(text) - 1) + 16
    c.setFillColor(bg); c.roundRect(cx - w / 2, y - 4.2, w, 13.5, 6.75, stroke=0, fill=1)
    spaced(c, cx, y, text, "PlexB", size, fg, 0.5)


def footer(c, ox, oy, num, color, edition="FAMILY EDITION"):
    # ox, oy = trim origin
    c.drawImage(LOGO, ox + 13, oy + 12, width=13, height=13 * 911 / 825, mask="auto")
    spaced(c, ox + 31, oy + 21.5, "HUDDLE UP", "PlexB", 6.4, NAVY, 0.4, "left")
    spaced(c, ox + 31, oy + 13.6, f"{edition} · THE COLLEGE RECRUITING STANDARD", "Plex", 4.3, GRAY, 0.25, "left")
    spaced(c, ox + TW - 13, oy + 16, num, "PlexB", 7.2, color, 0.3, "right")


def segments(c, ox, oy, part, color):
    n, gap, y, x0, x1 = 5, 3, oy + 36, ox + 13, ox + TW - 13
    w = (x1 - x0 - gap * (n - 1)) / n
    for i in range(n):
        if part == 6: col = GOLD
        elif i + 1 == part: col = color
        elif i + 1 < part: col = SEG_DONE
        else: col = SEG
        c.setFillColor(col); c.rect(x0 + i * (w + gap), y, w, 2.6, stroke=0, fill=1)


def front(c, card, ox=0, oy=0, bleed=True):
    """Draw a card front. (ox, oy) is the lower-left of the bleed box when bleed=True, else of the trim box."""
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b                  # trim origin
    name, sub, hc, htext, pbg, pfg = TYPES[card["t"]]
    # background (to bleed)
    c.setFillColor(CREAM); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    hh = 0.52 * inch
    c.setFillColor(hc); c.rect(ox, ty + TH - hh, TW + 2 * b, hh + b, stroke=0, fill=1)
    if card["t"] in ("spark", "playbook"):
        c.setFillColor(GOLD); c.rect(ox, ty + TH - hh - 1.6, TW + 2 * b, 1.6, stroke=0, fill=1)
    c.setFillColor(htext); c.setFont("PlexB", 13); c.drawString(tx + 13, ty + TH - hh + 14, name)
    nw = pdfmetrics.stringWidth(name, "PlexB", 13)
    spaced(c, tx + 13 + nw + 6, ty + TH - hh + 15.5, sub, "PlexM", 5.0, htext, 0.25, "left")
    # part line + pill
    cx = tx + TW / 2
    part_txt = "GOLD CARD · PLAY THESE LAST" if card["p"] == 6 else f"PART {card['p']} · {PARTS[card['p']]}"
    spaced(c, cx, ty + TH - hh - 18, part_txt, "PlexSB", 5.6, GRAY, 0.6)
    pill(c, cx, ty + TH - hh - 35, DIRS[card["d"]], pbg, pfg)
    # question, centred in the space between pill and tag
    size, lead = 13.2, 16.2
    lines = wrap(card["q"], "PlexB", size, TW - 30)
    while len(lines) > 7:
        size -= 0.6; lead = size * 1.22; lines = wrap(card["q"], "PlexB", size, TW - 30)
    top, bottom = ty + TH - hh - 48, ty + 56
    mid = (top + bottom) / 2
    y = mid + (len(lines) - 1) * lead / 2 - size * 0.35
    c.setFillColor(INK); c.setFont("PlexB", size)
    for ln in lines:
        c.drawCentredString(cx, y, ln); y -= lead
    # SMART tag, segments, footer
    tag = "BUILDS: ALL FIVE STUDENT SMART ATTRIBUTES" if card["p"] == 6 else f"BUILDS: {SMART[card['p']]}"
    spaced(c, cx, ty + 45, tag, "PlexB", 4.8, GOLD_INK, 0.6)
    numcol = GOLD_INK if card["t"] == "capstone" else NAVY
    segments(c, tx, ty, card["p"], {"spark": NAVY, "mirror": GOLD, "playbook": TEAL, "capstone": GOLD}[card["t"]])
    footer(c, tx, ty, f"{card['n']:02d} / 81", numcol)


def back(c, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    c.setFillColor(NAVY); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    c.setStrokeColor(GOLD); c.setLineWidth(2.2); c.rect(tx + 12, ty + 12, TW - 24, TH - 24, stroke=1, fill=0)
    c.setLineWidth(0.6); c.rect(tx + 17, ty + 17, TW - 34, TH - 34, stroke=1, fill=0)
    pw, ph = TW - 66, 1.62 * inch
    px, py = tx + (TW - pw) / 2, ty + (TH - ph) / 2
    c.setFillColor(white); c.roundRect(px, py, pw, ph, 7, stroke=0, fill=1)
    cx = tx + TW / 2
    lw = 0.5 * inch
    c.drawImage(LOGO, cx - lw / 2, py + ph - 10 - lw * 911 / 825, width=lw, height=lw * 911 / 825, mask="auto")
    y = py + ph - 10 - lw * 911 / 825 - 12
    c.setFillColor(NAVY); c.setFont("PlexB", 7.6); c.drawCentredString(cx, y, "College Recruiting Standard")
    c.setFont("SerifB", 15); c.setFillColor(NAVY); c.drawCentredString(cx, y - 20, "Huddle Up")
    c.setFont("PlexI", 5.4); c.setFillColor(GRAY); c.drawCentredString(cx, y - 29, "College recruiting conversation cards")
    spaced(c, cx, y - 40, "FAMILY EDITION", "PlexB", 6.4, GOLD_INK, 0.9)


def howto_front(c, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    c.setFillColor(CREAM); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    hh = 0.52 * inch
    c.setFillColor(NAVY); c.rect(ox, ty + TH - hh, TW + 2 * b, hh + b, stroke=0, fill=1)
    c.setFillColor(GOLD); c.rect(ox, ty + TH - hh - 1.6, TW + 2 * b, 1.6, stroke=0, fill=1)
    c.setFillColor(white); c.setFont("PlexB", 13); c.drawString(tx + 13, ty + TH - hh + 14, "HOW TO PLAY")
    steps = [
        ("Pick a part.", "Play Parts 1–5 in order, a few cards at a time. Dinner, the car, the ride home from a game."),
        ("Read the label.", "It says who reads the card: parent to athlete, athlete to parent, on your own, or both."),
        ("Listen more than you talk.", "Don't fix every answer. The goal is understanding, not agreement."),
        ("Save the gold cards.", "Play the six Family Huddle cards last, together."),
    ]
    y = ty + TH - hh - 20
    for i, (h, body) in enumerate(steps, 1):
        c.setFillColor(NAVY); c.circle(tx + 20, y + 2.6, 6.2, stroke=0, fill=1)
        c.setFillColor(GOLD); c.setFont("PlexB", 7); c.drawCentredString(tx + 20, y + 0.2, str(i))
        c.setFillColor(INK); c.setFont("PlexB", 7.4); c.drawString(tx + 31, y, h)
        y -= 9.5
        c.setFont("Plex", 6.4); c.setFillColor(HexColor("#33455F"))
        for ln in wrap(body, "Plex", 6.4, TW - 44):
            c.drawString(tx + 31, y, ln); y -= 8.2
        y -= 6
    footer(c, tx, ty, "", NAVY)


def howto_back(c, ox=0, oy=0, bleed=True):
    b = BLEED if bleed else 0
    tx, ty = ox + b, oy + b
    c.setFillColor(CREAM); c.rect(ox, oy, TW + 2 * b, TH + 2 * b, stroke=0, fill=1)
    spaced(c, tx + TW / 2, ty + TH - 26, "FOUR KINDS OF CARDS", "PlexB", 7, NAVY, 0.9)
    rows = [("SPARK", NAVY, white, "Quick questions to get you talking."),
            ("MIRROR", GOLD, NAVY, "For the parent alone. Answer honestly."),
            ("PLAYBOOK", TEAL, white, "Real situations. Talk through what you'd do."),
            ("CAPSTONE", GOLD, white, "Gold cards. Play these last, together.")]
    y = ty + TH - 52
    for name, bg, fg, txt in rows:
        c.setFillColor(bg); c.roundRect(tx + 14, y - 4, 58, 15, 3, stroke=0, fill=1)
        spaced(c, tx + 43, y + 0.8, name, "PlexB", 6.4, fg, 0.6)
        c.setFillColor(INK); c.setFont("Plex", 6.5)
        yy = y + 3
        for ln in wrap(txt, "Plex", 6.5, TW - 96):
            c.drawString(tx + 80, yy, ln); yy -= 8
        y -= 31
    spaced(c, tx + TW / 2, y + 2, "FIVE PARTS · FIVE STUDENT SMART ATTRIBUTES", "PlexB", 5, GOLD_INK, 0.5)
    c.setFont("Plex", 6.1); c.setFillColor(HexColor("#33455F"))
    yy = y - 9
    for ln in ["1 Your role · Motivated   2 Honest talk · Authentic", "3 The process · Strategic   4 Money & reality · Targeted", "5 Pressure & support · Resilient"]:
        c.drawCentredString(tx + TW / 2, yy, ln); yy -= 8.2
    footer(c, tx, ty, "", NAVY)


def print_ready(path):
    c = canvas.Canvas(path, pagesize=(PW, PH))
    c.setTitle("Huddle Up · Family Edition (print-ready, 2.5 x 3.5 in with 0.125 in bleed)")
    c.setAuthor("College Recruiting Standard"); c.setSubject("College recruiting conversation cards for parents and athletes")
    howto_front(c); c.showPage(); howto_back(c); c.showPage()
    for card in CARDS:
        front(c, card); c.showPage(); back(c); c.showPage()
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
    gx, gy = 0.0, 0.0
    x0 = (LW - cols * TW) / 2
    y0 = (LH - rows * TH) / 2
    c = canvas.Canvas(path, pagesize=(LW, LH))
    c.setTitle("Huddle Up · Family Edition (print at home)"); c.setAuthor("College Recruiting Standard")
    # cover / instructions page
    c.setFillColor(NAVY); c.rect(0, LH - 2.1 * inch, LW, 2.1 * inch, stroke=0, fill=1)
    c.setFillColor(GOLD); c.rect(0, LH - 2.1 * inch - 4, LW, 4, stroke=0, fill=1)
    c.drawImage(LOGO, 0.7 * inch, LH - 1.75 * inch, width=1.1 * inch, height=1.1 * inch * 911 / 825, mask="auto")
    c.setFillColor(white); c.setFont("SerifB", 34); c.drawString(2.1 * inch, LH - 1.05 * inch, "Huddle Up")
    spaced(c, 2.1 * inch, LH - 1.38 * inch, "FAMILY EDITION", "PlexB", 11, GOLD, 1.6, "left")
    c.setFont("Plex", 10.5); c.setFillColor(HexColor("#C9D3E3"))
    c.drawString(2.1 * inch, LH - 1.68 * inch, "82 college recruiting conversation cards for parents and athletes")
    y = LH - 2.75 * inch
    def para(head, lines):
        nonlocal y
        c.setFillColor(NAVY); c.setFont("PlexB", 12.5); c.drawString(0.8 * inch, y, head); y -= 18
        c.setFont("Plex", 10.5); c.setFillColor(HexColor("#33455F"))
        for ln in lines:
            for w in wrap(ln, "Plex", 10.5, LW - 1.6 * inch):
                c.drawString(0.8 * inch, y, w); y -= 14.5
            y -= 3
        y -= 10
    para("Printing your deck", [
        "Print pages 2–19 double-sided on heavy cardstock (65–110 lb). Choose \"flip on long edge\" and print at 100% (actual size), not \"fit to page.\"",
        "Each card sheet is followed by its backs sheet, so the backs line up behind the fronts. Print one test sheet first to check alignment.",
        "Cut along the crop marks. A paper trimmer gives the cleanest edges. Corner rounder optional.",
    ])
    para("What's inside", [
        "A How to Play card and 81 conversation cards in five parts (Your role, Honest talk, The process, Money & reality, Pressure & support), plus six gold Family Huddle cards to play last.",
        "Four kinds of cards: Spark (quick questions), Mirror (for the parent alone), Playbook (real scenarios) and Capstone (the gold cards).",
    ])
    para("Built on the College Recruiting Readiness Framework", [
        "Each part builds one of the five Student SMART attributes from the College Recruiting Standard's framework: Strategic, Motivated, Authentic, Resilient and Targeted.",
    ])
    c.setFont("PlexI", 8.5); c.setFillColor(GRAY)
    c.drawString(0.8 * inch, 0.7 * inch, "© College Recruiting Standard. For personal and family use. Please don't resell or share the file.")
    c.showPage()

    deck = [("howto", None)] + [("card", k) for k in CARDS]
    for s in range(0, len(deck), 9):
        chunk = deck[s:s + 9]
        # fronts
        for i, (kind, card) in enumerate(chunk):
            r, col = divmod(i, cols)
            x, yb = x0 + col * TW, y0 + (rows - 1 - r) * TH
            if kind == "howto": howto_front(c, x, yb, bleed=False)
            else: front(c, card, x, yb, bleed=False)
            crop_marks(c, x, yb)
        c.setFont("Plex", 7); c.setFillColor(GRAY); c.drawCentredString(LW / 2, 0.22 * inch, f"Huddle Up · Family Edition · fronts {s // 9 + 1}")
        c.showPage()
        # backs, mirrored left-right for long-edge duplex
        for i, (kind, card) in enumerate(chunk):
            r, col = divmod(i, cols)
            mcol = cols - 1 - col
            x, yb = x0 + mcol * TW, y0 + (rows - 1 - r) * TH
            if kind == "howto": howto_back(c, x, yb, bleed=False)
            else: back(c, x, yb, bleed=False)
            crop_marks(c, x, yb)
        c.setFont("Plex", 7); c.setFillColor(GRAY); c.drawCentredString(LW / 2, 0.22 * inch, f"Huddle Up · Family Edition · backs {s // 9 + 1}")
        c.showPage()
    c.save()


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/huddle/out"
    import os; os.makedirs(out, exist_ok=True)
    print_ready(f"{out}/HuddleUp_FamilyEdition_PrintReady_2.5x3.5_bleed.pdf")
    print_at_home(f"{out}/HuddleUp_FamilyEdition_PrintAtHome_Letter.pdf")
    print("done")
