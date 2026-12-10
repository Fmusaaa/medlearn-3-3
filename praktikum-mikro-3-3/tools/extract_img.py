#!/usr/bin/env python3
"""
Siapkan gambar preparat untuk simulator dari PDF petunjuk praktikum.

Gambar preparat TIDAK disimpan di repo ini karena hak ciptanya bukan milik kami
(sebagian bersumber dari atlas mikrobiologi pihak ketiga). Script ini membangun
ulang folder img/ di komputer kamu sendiri, dari PDF petunjuk praktikum yang
kamu punya.

Pakai:
    pip install pillow
    sudo apt install poppler-utils        # menyediakan pdfimages
    python3 tools/extract_img.py "3.3 PETUNJUK PRAKTIKUM MIKROBIOLOGI ... 2023.pdf"

Hasil: folder img/ berisi 27 file .webp dengan nama yang dipakai data.js.
"""
import os
import shutil
import subprocess
import sys
import tempfile

try:
    from PIL import Image, ImageDraw
except ImportError:
    sys.exit("Butuh Pillow. Jalankan: pip install pillow")

# nama file sumber hasil pdfimages -> nama keluaran
SIMPLE = [
    ("i-005", "spn_uji"), ("i-014", "choc"),
    ("i-020", "ca_mb"), ("i-021", "ca_sda"), ("i-022", "ca_gt"),
    ("i-025", "cn_ti"), ("i-026", "cn_gram"), ("i-027", "cn_sda"),
    ("i-030", "ci_mb"), ("i-031", "ci_sph"), ("i-032", "ci_sda"),
    ("i-033", "hc_lpcb"), ("i-034", "hc_yeast"), ("i-035", "hc_sda"),
    ("i-038", "asp_micro"), ("i-039", "asp_colony"),
    ("i-046", "tzanck"), ("i-047", "tzanck2"),
]

# potong panel kiri/kanan dari gambar gabungan, buang caption bawaan
CROPS = [
    ("i-008", "spn_gram", (14, 24, 262, 246)),
    ("i-008", "spn_bap", (270, 10, 602, 262)),
    ("i-013", "hi_gram", (5, 5, 242, 246)),
    ("i-017", "nm_gram", (22, 12, 346, 228)),
    ("i-017", "nm_bap", (400, 12, 686, 228)),
]

# tutup label yang membocorkan jawaban: (file, keluaran, crop|None, warna, kotak)
MASKS = [
    ("i-013", "hi_sat", (259, 24, 542, 242), (90, 20, 20),
     [(193, 99, 283, 116), (126, 143, 208, 157), (84, 168, 173, 180),
      (209, 201, 281, 216), (6, 1, 105, 14)]),
    ("i-042", "act", None, (252, 252, 252), [(322, 36, 442, 62)]),
    ("i-043", "noc", None, (235, 240, 245), [(4, 496, 252, 532)]),
    ("i-050", "negri", None, (255, 255, 255), [(0, 6, 583, 42), (438, 296, 548, 324)]),
]

OUT = "img"
MAXW = 760


def save(im, name):
    im = im.convert("RGB")
    if im.size[0] > MAXW:
        h = int(im.size[1] * MAXW / im.size[0])
        im = im.resize((MAXW, h), Image.LANCZOS)
    im.save(os.path.join(OUT, name + ".webp"), "WEBP", quality=80)


def main():
    if len(sys.argv) < 2:
        sys.exit("Pakai: python3 tools/extract_img.py <petunjuk-praktikum.pdf>")
    pdf = sys.argv[1]
    if not os.path.isfile(pdf):
        sys.exit("File tidak ditemukan: " + pdf)
    if not shutil.which("pdfimages"):
        sys.exit("pdfimages tidak ada. Pasang poppler-utils (Linux) atau poppler (brew).")

    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(
            ["pdfimages", "-png", "-f", "5", "-l", "17", pdf, os.path.join(tmp, "i")],
            check=True,
        )

        def op(n):
            return Image.open(os.path.join(tmp, n + ".png")).convert("RGB")

        n = 0
        for src, name in SIMPLE:
            save(op(src), name); n += 1
        for src, name, box in CROPS:
            save(op(src).crop(box), name); n += 1
        for src, name, box, color, rects in MASKS:
            im = op(src)
            if box:
                im = im.crop(box)
            d = ImageDraw.Draw(im)
            for r in rects:
                d.rectangle(r, fill=color)
            save(im, name); n += 1

    print("Selesai: %d gambar di %s/" % (n, OUT))
    print("Buka index.html lewat server lokal, misal: python3 -m http.server 8000")


if __name__ == "__main__":
    main()
