"""Menghasilkan aset SVG placeholder untuk proyek.

Palet mengikuti Tema Desain: #DCDCDC, #FFFFFF, #111111, #DC4B3A, #4A4A4A.
Jalankan ulang bila ingin variasi lain: python scripts/generate-assets.py
"""

import os
import math

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "images", "projects")
os.makedirs(OUT, exist_ok=True)

INK = "#111111"
RED = "#DC4B3A"
GREY = "#DCDCDC"
WHITE = "#FFFFFF"
MUTED = "#4A4A4A"

W, H = 1200, 1500  # rasio 4:5


def head(w=W, h=H, bg=GREY):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        f'width="{w}" height="{h}" role="img">'
        f'<rect width="{w}" height="{h}" fill="{bg}"/>'
    )


def pluses(w, h, step=150, color=INK, opacity=0.35):
    out = []
    for x in range(step // 2, w, step):
        for y in range(step // 2, h, step):
            out.append(
                f'<path d="M{x-6} {y}h12M{x} {y-6}v12" stroke="{color}" '
                f'stroke-width="1.5" opacity="{opacity}"/>'
            )
    return "".join(out)


def save(name, body):
    path = os.path.join(OUT, name)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(body)
    print("wrote", name)


# ---------------------------------------------------------------- covers


def cover_kasir():
    s = [head()]
    s.append(pluses(W, H, 150))
    # kartu struk hitam
    s.append(
        f'<rect x="300" y="250" width="600" height="980" rx="48" fill="{INK}" '
        f'transform="rotate(-6 600 740)"/>'
    )
    # baris produk
    for i in range(4):
        y = 400 + i * 150
        s.append(
            f'<rect x="380" y="{y}" width="330" height="70" rx="16" fill="{WHITE}" opacity="0.92" '
            f'transform="rotate(-6 600 740)"/>'
        )
        s.append(
            f'<circle cx="830" cy="{y+35}" r="34" fill="{RED}" '
            f'transform="rotate(-6 600 740)"/>'
        )
    # total
    s.append(
        f'<rect x="380" y="1030" width="450" height="120" rx="24" fill="{RED}" '
        f'transform="rotate(-6 600 740)"/>'
    )
    s.append(
        f'<rect x="410" y="1072" width="240" height="34" rx="17" fill="{INK}" opacity="0.85" '
        f'transform="rotate(-6 600 740)"/>'
    )
    # aksen
    s.append(f'<circle cx="960" cy="330" r="96" fill="{RED}"/>')
    s.append(f'<rect x="150" y="1180" width="150" height="150" fill="{INK}"/>')
    s.append("</svg>")
    save("kasir-pintar-cover.svg", "".join(s))


def cover_kopi():
    s = [head()]
    s.append(pluses(W, H, 150))
    s.append(f'<circle cx="600" cy="720" r="430" fill="{RED}"/>')
    s.append(f'<circle cx="600" cy="720" r="300" fill="{INK}"/>')
    s.append(f'<circle cx="600" cy="720" r="190" fill="{GREY}"/>')
    # uap
    for i, dx in enumerate((-150, 0, 150)):
        s.append(
            f'<path d="M{600+dx} 250 C {600+dx-70} 170, {600+dx+70} 120, {600+dx} 40" '
            f'stroke="{INK}" stroke-width="26" fill="none" stroke-linecap="round"/>'
        )
    # biji kopi
    s.append(
        f'<ellipse cx="940" cy="1180" rx="90" ry="130" fill="{INK}" transform="rotate(28 940 1180)"/>'
    )
    s.append(
        f'<path d="M940 1060 C 880 1140, 1000 1220, 940 1300" stroke="{GREY}" '
        f'stroke-width="14" fill="none" transform="rotate(28 940 1180)"/>'
    )
    s.append(f'<rect x="140" y="160" width="120" height="120" fill="{INK}"/>')
    s.append("</svg>")
    save("kopi-nusantara-cover.svg", "".join(s))


def cover_jadwal():
    s = [head()]
    s.append(pluses(W, H, 150))
    bars = [(200, 620, 420), (350, 380, 300), (500, 720, 480), (650, 300, 220), (800, 560, 360)]
    for x, top, h in bars:
        s.append(f'<rect x="{x}" y="{top}" width="120" height="{h}" rx="60" fill="{INK}"/>')
    s.append(f'<rect x="200" y="1000" width="680" height="160" rx="80" fill="{RED}"/>')
    s.append(f'<circle cx="960" cy="1180" r="110" fill="{INK}"/>')
    s.append(
        f'<path d="M960 1120v70l50 30" stroke="{GREY}" stroke-width="16" fill="none" '
        f'stroke-linecap="round"/>'
    )
    s.append(f'<rect x="150" y="180" width="150" height="150" rx="24" fill="{RED}"/>')
    s.append("</svg>")
    save("jadwal-kuliah-cover.svg", "".join(s))


def cover_dashboard():
    s = [head()]
    s.append(pluses(W, H, 150))
    # grid kartu
    for i in range(3):
        for j in range(2):
            x = 200 + i * 280
            y = 300 + j * 280
            fill = RED if (i == 1 and j == 0) else WHITE
            s.append(
                f'<rect x="{x}" y="{y}" width="240" height="240" rx="32" fill="{fill}" '
                f'stroke="{INK}" stroke-width="4"/>'
            )
    # grafik
    s.append(
        f'<rect x="200" y="900" width="800" height="380" rx="36" fill="{INK}"/>'
    )
    pts = [(250, 1200), (400, 1120), (550, 1170), (700, 1030), (850, 1080), (950, 980)]
    d = " ".join(f"{x},{y}" for x, y in pts)
    s.append(f'<polyline points="{d}" fill="none" stroke="{RED}" stroke-width="18" stroke-linejoin="round"/>')
    for x, y in pts:
        s.append(f'<circle cx="{x}" cy="{y}" r="14" fill="{WHITE}"/>')
    s.append("</svg>")
    save("dashboard-stok-cover.svg", "".join(s))


def cover_laprak():
    s = [head()]
    s.append(pluses(W, H, 150))
    for i in range(3):
        x = 260 + i * 90
        y = 320 + i * 90
        s.append(
            f'<rect x="{x}" y="{y}" width="620" height="860" rx="20" fill="{WHITE}" '
            f'stroke="{INK}" stroke-width="5" transform="rotate({-4 + i*4} 570 750)"/>'
        )
    # garis teks
    for i in range(7):
        y = 480 + i * 80
        w = 420 if i % 3 else 300
        s.append(
            f'<rect x="400" y="{y}" width="{w}" height="18" rx="9" fill="{INK}" opacity="0.75"/>'
        )
    s.append(f'<rect x="400" y="1020" width="300" height="90" rx="18" fill="{RED}"/>')
    s.append(f'<circle cx="960" cy="250" r="90" fill="{RED}"/>')
    s.append(f'<rect x="150" y="1240" width="180" height="60" rx="30" fill="{INK}"/>')
    s.append("</svg>")
    save("kit-laprak-cover.svg", "".join(s))


def cover_portofolio():
    s = [head()]
    s.append(pluses(W, H, 150))
    s.append(f'<rect x="500" y="180" width="200" height="1140" fill="{RED}"/>')
    s.append(
        f'<text x="600" y="800" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" '
        f'font-size="520" font-weight="900" fill="{INK}" letter-spacing="-30">MF</text>'
    )
    s.append(
        f'<text x="600" y="800" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" '
        f'font-size="520" font-weight="900" fill="none" stroke="{INK}" stroke-width="6" '
        f'letter-spacing="-30" opacity="0.55" transform="translate(0 40)">MF</text>'
    )
    s.append(f'<circle cx="250" cy="1250" r="70" fill="{INK}"/>')
    s.append(f'<rect x="880" y="220" width="140" height="140" fill="{INK}"/>')
    s.append("</svg>")
    save("portofolio-cover.svg", "".join(s))


# ---------------------------------------------------------------- galeri


def browser_screen(body, w=1200, h=800, title_bar=True):
    s = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img">',
        f'<rect width="{w}" height="{h}" fill="{GREY}"/>',
        pluses(w, h, 120, INK, 0.25),
        f'<rect x="80" y="80" width="{w-160}" height="{h-160}" rx="28" fill="{WHITE}" stroke="{INK}" stroke-width="3"/>',
    ]
    if title_bar:
        s.append(
            f'<path d="M80 170h{w-160}" stroke="{INK}" stroke-width="3"/>'
        )
        for i, c in enumerate((RED, INK, MUTED)):
            s.append(f'<circle cx="{130+i*38}" cy="125" r="11" fill="{c}"/>')
        s.append(
            f'<rect x="290" y="108" width="360" height="34" rx="17" fill="{GREY}"/>'
        )
    s.append(body)
    s.append("</svg>")
    return "".join(s)


def phone_screen(body, w=1200, h=1500):
    return "".join(
        [
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img">',
            f'<rect width="{w}" height="{h}" fill="{GREY}"/>',
            pluses(w, h, 140, INK, 0.25),
            f'<rect x="330" y="90" width="540" height="1320" rx="70" fill="{WHITE}" stroke="{INK}" stroke-width="4"/>',
            f'<rect x="480" y="130" width="240" height="34" rx="17" fill="{INK}"/>',
            body,
            "</svg>",
        ]
    )


def gal_kasir_1():
    body = []
    for i in range(4):
        y = 240 + i * 120
        body.append(
            f'<rect x="130" y="{y}" width="560" height="88" rx="18" fill="{GREY}"/>'
            f'<rect x="160" y="{y+26}" width="300" height="36" rx="18" fill="{INK}" opacity="0.7"/>'
            f'<rect x="720" y="{y}" width="100" height="88" rx="18" fill="{RED}"/>'
        )
    body.append(f'<rect x="860" y="220" width="240" height="440" rx="28" fill="{INK}"/>')
    body.append(f'<rect x="890" y="270" width="180" height="30" rx="15" fill="{GREY}"/>')
    body.append(f'<rect x="890" y="330" width="180" height="180" rx="18" fill="{RED}"/>')
    body.append(f'<rect x="130" y="700" width="970" height="90" rx="45" fill="{RED}"/>')
    return browser_screen("".join(body))


def gal_kasir_2():
    body = []
    heights = [120, 210, 160, 280, 190, 320, 240]
    for i, hh in enumerate(heights):
        x = 150 + i * 130
        body.append(
            f'<rect x="{x}" y="{640-hh}" width="80" height="{hh}" rx="40" fill="{INK}"/>'
        )
    body.append(f'<rect x="150" y="660" width="880" height="4" fill="{INK}"/>')
    body.append(f'<rect x="150" y="220" width="300" height="40" rx="20" fill="{INK}"/>')
    body.append(f'<rect x="150" y="290" width="180" height="24" rx="12" fill="{MUTED}" opacity="0.6"/>')
    body.append(f'<circle cx="930" cy="270" r="60" fill="{RED}"/>')
    return browser_screen("".join(body))


def gal_kopi_1():
    body = [
        f'<rect x="120" y="210" width="440" height="470" rx="28" fill="{RED}"/>',
        f'<circle cx="340" cy="445" r="130" fill="{INK}"/>',
        f'<rect x="610" y="210" width="470" height="60" rx="30" fill="{INK}"/>',
        f'<rect x="610" y="300" width="380" height="30" rx="15" fill="{MUTED}" opacity="0.6"/>',
        f'<rect x="610" y="350" width="420" height="30" rx="15" fill="{MUTED}" opacity="0.6"/>',
        f'<rect x="610" y="400" width="300" height="30" rx="15" fill="{MUTED}" opacity="0.6"/>',
        f'<rect x="610" y="500" width="220" height="80" rx="40" fill="{INK}"/>',
        f'<rect x="120" y="720" width="960" height="4" fill="{INK}"/>',
    ]
    return browser_screen("".join(body))


def gal_kopi_2():
    body = []
    for i in range(3):
        x = 120 + i * 330
        body.append(
            f'<rect x="{x}" y="220" width="290" height="500" rx="24" fill="{GREY}"/>'
        )
        body.append(f'<circle cx="{x+145}" cy="380" r="80" fill="{INK if i != 1 else RED}"/>')
        body.append(f'<rect x="{x+40}" y="500" width="210" height="26" rx="13" fill="{INK}"/>')
        body.append(f'<rect x="{x+40}" y="545" width="150" height="20" rx="10" fill="{MUTED}" opacity="0.6"/>')
        body.append(f'<rect x="{x+40}" y="620" width="130" height="52" rx="26" fill="{RED if i != 1 else INK}"/>')
    return browser_screen("".join(body))


def gal_jadwal_1():
    body = []
    for i in range(5):
        y = 230 + i * 200
        body.append(f'<rect x="380" y="{y}" width="440" height="150" rx="24" fill="{GREY}"/>')
        body.append(f'<rect x="410" y="{y+30}" width="240" height="30" rx="15" fill="{INK}"/>')
        body.append(f'<rect x="410" y="{y+80}" width="160" height="22" rx="11" fill="{MUTED}" opacity="0.6"/>')
        body.append(f'<circle cx="760" cy="{y+75}" r="30" fill="{RED}"/>')
    body.append(f'<rect x="380" y="1230" width="440" height="100" rx="50" fill="{INK}"/>')
    return phone_screen("".join(body))


def gal_jadwal_2():
    body = [
        f'<circle cx="600" cy="600" r="260" fill="none" stroke="{GREY}" stroke-width="46"/>',
        f'<circle cx="600" cy="600" r="260" fill="none" stroke="{RED}" stroke-width="46" '
        f'stroke-dasharray="1225 1634" stroke-linecap="round" transform="rotate(-90 600 600)"/>',
        f'<rect x="500" y="575" width="200" height="50" rx="25" fill="{INK}"/>',
        f'<rect x="380" y="950" width="440" height="26" rx="13" fill="{GREY}"/>',
        f'<rect x="380" y="1010" width="300" height="26" rx="13" fill="{GREY}"/>',
        f'<rect x="380" y="1070" width="380" height="26" rx="13" fill="{GREY}"/>',
        f'<rect x="380" y="1180" width="440" height="90" rx="45" fill="{INK}"/>',
    ]
    return phone_screen("".join(body))


def gal_dashboard_1():
    body = [
        f'<rect x="120" y="210" width="960" height="70" rx="16" fill="{INK}"/>',
    ]
    for i in range(6):
        y = 320 + i * 78
        body.append(f'<rect x="120" y="{y}" width="960" height="56" rx="12" fill="{GREY}"/>')
        body.append(f'<rect x="145" y="{y+16}" width="260" height="24" rx="12" fill="{INK}" opacity="0.7"/>')
        body.append(
            f'<rect x="640" y="{y+16}" width="120" height="24" rx="12" fill="{RED if i % 2 == 0 else MUTED}" opacity="0.85"/>'
        )
    return browser_screen("".join(body))


def gal_dashboard_2():
    body = [
        f'<rect x="120" y="210" width="960" height="520" rx="24" fill="{INK}"/>',
    ]
    pts = [(180, 650), (330, 540), (480, 600), (630, 430), (780, 500), (930, 350), (1020, 400)]
    d = " ".join(f"{x},{y}" for x, y in pts)
    body.append(f'<polyline points="{d}" fill="none" stroke="{RED}" stroke-width="14" stroke-linejoin="round"/>')
    for x, y in pts:
        body.append(f'<circle cx="{x}" cy="{y}" r="10" fill="{WHITE}"/>')
    for i in range(3):
        body.append(
            f'<rect x="{120+i*330}" y="760" width="300" height="110" rx="20" fill="{GREY}"/>'
        )
        body.append(f'<rect x="{145+i*330}" y="790" width="120" height="22" rx="11" fill="{INK}" opacity="0.7"/>')
    return browser_screen("".join(body))


def gal_laprak_1():
    body = [
        f'<rect x="120" y="210" width="440" height="560" rx="16" fill="{WHITE}" stroke="{INK}" stroke-width="4"/>',
        f'<rect x="160" y="260" width="300" height="26" rx="13" fill="{INK}"/>',
        f'<rect x="160" y="310" width="220" height="18" rx="9" fill="{MUTED}" opacity="0.6"/>',
        f'<rect x="160" y="380" width="360" height="18" rx="9" fill="{MUTED}" opacity="0.6"/>',
        f'<rect x="160" y="420" width="340" height="18" rx="9" fill="{MUTED}" opacity="0.6"/>',
        f'<rect x="160" y="460" width="360" height="18" rx="9" fill="{MUTED}" opacity="0.6"/>',
        f'<rect x="160" y="640" width="150" height="60" rx="14" fill="{RED}"/>',
        f'<rect x="620" y="210" width="460" height="560" rx="16" fill="{GREY}"/>',
    ]
    for i in range(6):
        body.append(f'<rect x="660" y="{260+i*70}" width="380" height="20" rx="10" fill="{INK}" opacity="0.55"/>')
    return browser_screen("".join(body))


def gal_laprak_2():
    body = [
        f'<rect x="120" y="220" width="960" height="120" rx="20" fill="{INK}"/>',
        f'<rect x="150" y="255" width="300" height="26" rx="13" fill="{GREY}"/>',
        f'<rect x="150" y="295" width="200" height="18" rx="9" fill="{GREY}" opacity="0.6"/>',
        f'<rect x="120" y="390" width="460" height="300" rx="20" fill="{GREY}"/>',
        f'<rect x="160" y="430" width="380" height="200" rx="12" fill="{WHITE}" stroke="{INK}" stroke-width="3"/>',
        f'<rect x="120" y="730" width="460" height="60" rx="14" fill="{RED}"/>',
        f'<rect x="620" y="390" width="460" height="400" rx="20" fill="{GREY}"/>',
    ]
    for i in range(4):
        body.append(f'<rect x="660" y="{430+i*70}" width="380" height="20" rx="10" fill="{INK}" opacity="0.55"/>')
    return browser_screen("".join(body))


def gal_portofolio_1():
    body = [
        f'<rect x="120" y="200" width="960" height="520" rx="24" fill="{GREY}"/>',
    ]
    rots = [-16, -8, 0, 8, 16]
    for i, r in enumerate(rots):
        x = 200 + i * 170
        fill = RED if i == 2 else (INK if i % 2 else WHITE)
        body.append(
            f'<rect x="{x}" y="260" width="150" height="380" rx="20" fill="{fill}" '
            f'stroke="{INK}" stroke-width="3" transform="rotate({r} {x+75} 450)"/>'
        )
    body.append(f'<rect x="120" y="760" width="960" height="4" fill="{INK}"/>')
    return browser_screen("".join(body))


def gal_portofolio_2():
    body = []
    fields = 4
    for i in range(fields):
        y = 230 + i * 170
        body.append(f'<rect x="380" y="{y}" width="440" height="30" rx="15" fill="{INK}" opacity="0.75"/>')
        body.append(f'<rect x="380" y="{y+45}" width="440" height="90" rx="22" fill="{GREY}"/>')
    body.append(f'<rect x="380" y="940" width="440" height="100" rx="50" fill="{RED}"/>')
    return phone_screen("".join(body))


if __name__ == "__main__":
    cover_kasir()
    cover_kopi()
    cover_jadwal()
    cover_dashboard()
    cover_laprak()
    cover_portofolio()

    save("kasir-pintar-1.svg", gal_kasir_1())
    save("kasir-pintar-2.svg", gal_kasir_2())
    save("kopi-nusantara-1.svg", gal_kopi_1())
    save("kopi-nusantara-2.svg", gal_kopi_2())
    save("jadwal-kuliah-1.svg", gal_jadwal_1())
    save("jadwal-kuliah-2.svg", gal_jadwal_2())
    save("dashboard-stok-1.svg", gal_dashboard_1())
    save("dashboard-stok-2.svg", gal_dashboard_2())
    save("kit-laprak-1.svg", gal_laprak_1())
    save("kit-laprak-2.svg", gal_laprak_2())
    save("portofolio-1.svg", gal_portofolio_1())
    save("portofolio-2.svg", gal_portofolio_2())
