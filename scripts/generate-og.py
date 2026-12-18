"""Membuat gambar kartu sosial (Open Graph) 1200x630 dari palet tema.

Jalankan: python scripts/generate-og.py
Hasil: public/og.png
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og.png"

BG = "#DCDCDC"
INK = "#111111"
MUTED = "#4A4A4A"
PRIMARY = "#DC4B3A"

W, H = 1200, 630
FONT_BOLD = "C:/Windows/Fonts/arialbd.ttf"
FONT_REGULAR = "C:/Windows/Fonts/arial.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


def main() -> None:
    image = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(image)

    name_font = font(FONT_BOLD, 152)
    label_font = font(FONT_BOLD, 22)
    role_font = font(FONT_REGULAR, 30)
    small_font = font(FONT_REGULAR, 24)
    mark_font = font(FONT_BOLD, 26)

    # Garis bingkai tipis
    draw.rectangle((40, 40, W - 40, H - 40), outline=INK, width=1)

    # Aksen merah
    draw.rectangle((80, 96, 176, 112), fill=PRIMARY)

    # Label atas (direntangkan agar terasa seperti huruf kapital berjarak)
    label = "PORTOFOLIO & JASA"
    x = 80
    for char in label:
        draw.text((x, 132), char, font=label_font, fill=MUTED)
        x += draw.textlength(char, font=label_font) + 4

    # Blok merah vertikal di belakang nama (seperti hero)
    draw.rectangle((560, 190, 632, 470), fill=PRIMARY)

    # Nama besar, dua baris rapat
    draw.text((74, 196), "MUHAMMAD", font=name_font, fill=INK)
    draw.text((74, 330), "FARHAN", font=name_font, fill=INK)

    # Peran dan tautan
    draw.text(
        (80, 512),
        "Pengembang web, mobile, & AI · Pendampingan akademik",
        font=role_font,
        fill=MUTED,
    )
    draw.text((80, 552), "muhammadfarhan.dev", font=small_font, fill=INK)

    # Ornamen
    draw.text((1080, 96), "+", font=mark_font, fill=MUTED)
    draw.polygon([(1090, 500), (1104, 524), (1076, 524)], fill=INK)

    image.save(OUT, "PNG", optimize=True)
    print(f"Tersimpan: {OUT} ({OUT.stat().st_size} byte)")


if __name__ == "__main__":
    main()
