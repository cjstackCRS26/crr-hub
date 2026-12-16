"""O.W.N. Your Next · Parent Edition — 2-page welcome letter + How to Play (US Letter)."""
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

F = '/home/claude/fonts/'
for n, f in [('Plex', 'IBMPlexSans-Regular.ttf'), ('PlexB', 'IBMPlexSans-Bold.ttf'),
             ('PlexI', 'IBMPlexSans-Italic.ttf'), ('SerifB', 'IBMPlexSerif-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(n, F + f))
NAVY = HexColor('#10243E'); GOLD = HexColor('#C8A44D'); GOLDINK = HexColor('#86671C')
INK = HexColor('#33455F'); MUTED = HexColor('#6B7480'); CREAM = HexColor('#FAF7F0')
TEAL = HexColor('#1F6F78'); LINE = HexColor('#E4DCC8')
URL = 'https://cjstackcrs26.github.io/own-your-next/'
W, H = letter
L = 0.85 * inch
TEXTW = W - 2 * L


def wrap(text, font, size, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if pdfmetrics.stringWidth(t, font, size) <= width:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines


def header(c, title, sub):
    hh = 1.35 * inch
    c.setFillColor(NAVY); c.rect(0, H - hh, W, hh, stroke=0, fill=1)
    c.setFillColor(GOLD); c.rect(0, H - hh - 4, W, 4, stroke=0, fill=1)
    c.drawImage('/home/claude/huddle/logo_full.png', L, H - hh + 0.18 * inch, width=0.85 * inch,
                height=1.0 * inch, mask='auto', preserveAspectRatio=True)
    c.setFillColor(white); c.setFont('SerifB', 26); c.drawString(L + 1.05 * inch, H - 0.68 * inch, title)
    c.setFillColor(GOLD); c.setFont('PlexB', 10); c.drawString(L + 1.05 * inch, H - 0.98 * inch, sub)
    return H - hh - 0.5 * inch


def footer(c, page):
    c.setStrokeColor(LINE); c.setLineWidth(0.8); c.line(L, 0.75 * inch, W - L, 0.75 * inch)
    c.setFillColor(MUTED); c.setFont('Plex', 8.5)
    c.drawString(L, 0.55 * inch, 'O.W.N. Your Next · Parent Edition · College Recruiting Standard')
    c.drawRightString(W - L, 0.55 * inch, f'{page} / 2')


def para(c, y, text, font='Plex', size=11, color=INK, lead=15.5, width=TEXTW, x=L):
    c.setFillColor(color); c.setFont(font, size)
    for ln in wrap(text, font, size, width):
        c.drawString(x, y, ln); y -= lead
    return y


c = canvas.Canvas('out/OWNYourNext_ParentEdition_Welcome_and_HowToPlay.pdf', pagesize=letter,
                  initialFontName='Plex')
c.setTitle('O.W.N. Your Next · Parent Edition — Welcome & How to Play')
c.setAuthor('College Recruiting Standard')

# ---------------- Page 1: welcome letter ----------------
y = header(c, 'Welcome to the conversation', 'O.W.N. YOUR NEXT · PARENT EDITION')
y = para(c, y, 'Dear Parent,', 'PlexB', 12, NAVY); y -= 8
LETTER = [
    "College recruiting can take over a family. The schedules, the showcases, the emails and the "
    "money can crowd out the most important thing: talking honestly with your athlete about what "
    "they actually want.",
    "I've sat on both sides of that conversation. As a college coach, I watched parents do the "
    "talking while their athlete stood quietly beside them. And I watched the families who did it "
    "differently: the athlete led, and the parent supported. Those were the families coaches "
    "remembered.",
    "This deck exists to help your family become one of them. It has 81 cards in five parts: your "
    "role, honest talk, the process, money and reality, and pressure and support. Some cards your "
    "athlete reads to you. Some you answer alone. Some put you both in a real situation and ask "
    "what you'd do. The six gold cards come last, when you're ready to talk about what success "
    "really means for your family.",
    "Everything in this deck is built on one idea we teach student-athletes from day one: the "
    "O.W.N. Model.",
]
for p in LETTER:
    y = para(c, y, p); y -= 9

# O.W.N. box
OWN = [('O', 'Own the decisions', '“This is my journey.”'),
       ('W', 'Work the process', '“Small things, every week.”'),
       ('N', 'Navigate with your team', '“I lead. They help.”')]
bh = 1.38 * inch
c.setFillColor(CREAM); c.setStrokeColor(LINE); c.roundRect(L, y - bh + 6, TEXTW, bh, 8, stroke=1, fill=1)
yy = y - 18
for Lt, name, q in OWN:
    c.setFillColor(NAVY); c.setFont('SerifB', 20); c.drawCentredString(L + 30, yy - 5, Lt)
    c.setFont('PlexB', 11); c.drawString(L + 58, yy, name)
    c.setFillColor(MUTED); c.setFont('PlexI', 10.5)
    c.drawString(L + 58 + pdfmetrics.stringWidth(name, 'PlexB', 11) + 10, yy, q)
    yy -= 29
y = y - bh - 10

LETTER2 = [
    "Your athlete owns this journey. Your job is to help them O.W.N. it: to ask good questions, "
    "listen more than you talk, and stay on their team when the process gets hard. These cards "
    "give you the words to do that.",
    "Play a few at dinner, in the car, or on the ride home from a game. There are no wrong "
    "answers, only honest ones.",
]
for p in LETTER2:
    y = para(c, y, p); y -= 9
y -= 4
c.setFillColor(NAVY); c.setFont('SerifB', 15); c.drawString(L, y, 'Coach Stack')
c.setFillColor(MUTED); c.setFont('Plex', 9.5)
c.drawString(L, y - 15, 'Founder, College Recruiting Standard · Former NCAA Division I and Division III coach')
footer(c, 1)
c.showPage()

# ---------------- Page 2: how to play ----------------
y = header(c, 'How to play', 'O.W.N. YOUR NEXT · PARENT EDITION')

c.setFillColor(GOLDINK); c.setFont('PlexB', 9.5); c.drawString(L, y, 'FOUR STEPS'); y -= 20
STEPS = [
    ('Pick a part.', 'Play Parts 1–5 in order, a few cards at a time. Five or six cards is plenty for one sitting. '
     'Dinner, the car, and the ride home from a game all work.'),
    ('Read the label.', 'Every card says who reads it and who answers. Follow it, especially the cards your athlete '
     'reads to you.'),
    ('Listen more than you talk.', "Don't fix every answer. The goal is understanding, not agreement. If an answer "
     "surprises you, ask “Tell me more” before you respond."),
    ('Save the gold cards.', 'Play the six Own It Together cards last, side by side, when you have worked through '
     'all five parts.'),
]
for i, (h, body) in enumerate(STEPS, 1):
    c.setFillColor(NAVY); c.circle(L + 11, y + 4, 11, stroke=0, fill=1)
    c.setFillColor(GOLD); c.setFont('PlexB', 11); c.drawCentredString(L + 11, y + 0.3, str(i))
    c.setFillColor(NAVY); c.setFont('PlexB', 11.5); c.drawString(L + 32, y, h); y -= 15
    y = para(c, y, body, size=10.5, lead=14, width=TEXTW - 32, x=L + 32); y -= 10

y -= 4
c.setFillColor(GOLDINK); c.setFont('PlexB', 9.5); c.drawString(L, y, 'FOUR KINDS OF CARDS'); y -= 10
KINDS = [('SPARK', NAVY, white, 'Quick questions to get you talking. Easy openers.'),
         ('MIRROR', GOLD, NAVY, 'For the parent alone. Read it to yourself and answer honestly.'),
         ('PLAYBOOK', TEAL, white, "A real scenario. Talk through what you'd do."),
         ('CAPSTONE', GOLD, NAVY, 'The gold Own It Together cards. Play these last, together.')]
colw = (TEXTW - 12) / 2
for i, (name, bg, fg, txt) in enumerate(KINDS):
    cx = L + (i % 2) * (colw + 12); cy = y - (i // 2) * 52
    c.setFillColor(CREAM); c.setStrokeColor(LINE); c.roundRect(cx, cy - 44, colw, 42, 6, stroke=1, fill=1)
    c.setFillColor(bg); c.roundRect(cx + 10, cy - 30, 72, 16, 3, stroke=0, fill=1)
    c.setFillColor(fg); c.setFont('PlexB', 8); c.drawCentredString(cx + 46, cy - 25, name)
    yy = cy - 18
    for ln in wrap(txt, 'Plex', 9.5, colw - 104):
        c.setFillColor(INK); c.setFont('Plex', 9.5); c.drawString(cx + 92, yy, ln); yy -= 12
y -= 2 * 52 + 12

c.setFillColor(GOLDINK); c.setFont('PlexB', 9.5); c.drawString(L, y, 'WHO READS THE CARD'); y -= 16
LABELS = [('Parent → Athlete', 'The parent reads the card to the athlete.'),
          ('Athlete → Parent', 'Hand it over. The athlete reads this one to the parent.'),
          ('Reflect · On your own', 'Read it to yourself. No need to say it out loud.'),
          ('Scenario · Your call', "Read it aloud and talk through what you'd do."),
          ('Together · Both answer', 'Read it aloud. Each of you answers, one at a time.')]
for lab, txt in LABELS:
    tw = pdfmetrics.stringWidth(lab, 'PlexB', 8.5) + 18
    c.setFillColor(NAVY); c.roundRect(L, y - 4, tw, 15, 7.5, stroke=0, fill=1)
    c.setFillColor(white); c.setFont('PlexB', 8.5); c.drawString(L + 9, y, lab)
    c.setFillColor(INK); c.setFont('Plex', 10); c.drawString(L + 150, y, txt)
    y -= 20

y -= 8
c.setFillColor(NAVY); c.roundRect(L, y - 52, TEXTW, 56, 8, stroke=0, fill=1)
c.setFillColor(GOLD); c.setFont('PlexB', 10.5); c.drawString(L + 16, y - 16, 'PLAY IT ON YOUR PHONE')
c.setFillColor(white); c.setFont('Plex', 10)
c.drawString(L + 16, y - 32, 'The full deck also works in your phone’s browser. It saves your progress, stars and notes on your phone.')
c.setFillColor(GOLD); c.setFont('PlexB', 10); c.drawString(L + 16, y - 46, URL)
c.linkURL(URL, (L, y - 52, L + TEXTW, y + 4), relative=0)
footer(c, 2)
c.save()
print('ok')
