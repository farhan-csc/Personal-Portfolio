"""Cutout potret hero: subjek tanpa latar, tepi bawah melebur ke halaman.

GrabCut memisahkan subjek dari latar studio. Bagian bawah (dada) dipudarkan
bertahap supaya tidak ada garis potong yang terlihat di atas halaman terang.

Pakai:
    python scripts/cutout-hero-portrait.py foto.jpg

Hasil: public/images/hero-portrait.webp (transparan).
"""

import sys
from pathlib import Path

import cv2
import numpy as np

OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "hero-portrait.webp"
PREVIEW = Path(r"C:\Users\LENOVO\AppData\Local\Temp\opencode\cutout-preview.png")


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit("Pakai: python scripts/cutout-hero-portrait.py <foto.jpg>")

    img = cv2.imread(sys.argv[1], cv2.IMREAD_COLOR)
    if img is None:
        raise SystemExit(f"Tidak bisa membaca {sys.argv[1]}")
    h, w = img.shape[:2]

    mask = np.zeros((h, w), np.uint8)
    rect = (int(w * 0.06), int(h * 0.02), int(w * 0.88), int(h * 0.96))
    cv2.grabCut(
        img,
        mask,
        rect,
        np.zeros((1, 65), np.float64),
        np.zeros((1, 65), np.float64),
        6,
        cv2.GC_INIT_WITH_RECT,
    )

    alpha = np.where(
        (mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0
    ).astype(np.uint8)
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    alpha = cv2.GaussianBlur(alpha, (0, 0), 2.2)

    # Pudarkan bagian bawah agar dada melebur, bukan terpotong.
    ys = np.arange(h, dtype=np.float32)[:, None]
    fade_start, fade_end = h * 0.68, h * 0.94
    vfade = np.clip((fade_end - ys) / (fade_end - fade_start), 0, 1)
    alpha = (alpha.astype(np.float32) * vfade).clip(0, 255).astype(np.uint8)

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    gray = cv2.convertScaleAbs(gray, alpha=1.12, beta=-12)
    rgba = cv2.cvtColor(cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR), cv2.COLOR_BGR2BGRA)
    rgba[:, :, 3] = alpha

    # Cukup 800x1200 untuk tampilan maksimal 370 CSS px (2x DPR).
    target_w = 800
    target_h = round(h * target_w / w)
    rgba = cv2.resize(rgba, (target_w, target_h), interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(OUT), rgba, [cv2.IMWRITE_WEBP_QUALITY, 84])

    bg = np.full((rgba.shape[0], rgba.shape[1], 3), 220, np.uint8)
    a = (rgba[:, :, 3].astype(np.float32) / 255)[:, :, None]
    preview = (
        rgba[:, :, :3].astype(np.float32) * a + bg.astype(np.float32) * (1 - a)
    ).astype(np.uint8)
    cv2.imwrite(str(PREVIEW), preview)
    print("wrote", OUT, "and", PREVIEW)


if __name__ == "__main__":
    main()
