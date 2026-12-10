# Simulator Pretest Praktikum Mikrobiologi 3.3

Simulator belajar untuk praktikum **Identifikasi Mikroorganisme Penyebab Infeksi Sistem Saraf**
(Modul 3.3, FK UNWAHAS). Satu halaman HTML, tanpa dependensi, tanpa build step.

## Isi

| Tab | Isi |
|---|---|
| Pretest | 50 soal pilihan ganda, 21 di antaranya berbasis foto preparat. Soal dan urutan pilihan diacak tiap sesi. Pembahasan muncul tiap selesai menjawab, lalu rekap soal yang masih salah di akhir. |
| Atlas Preparat | 27 preparat berlabel, bisa difilter bakteri / jamur / virus, ketuk untuk memperbesar. |
| Soal Esai | 10 soal esai dengan kunci yang ditutup: latihan soal buku petunjuk + soal pretest 2025. |
| Ringkasan | Tabel hafalan: morfologi Gram, media & uji, faktor virulensi, alur patogenesis, ciri jamur, virus, dan terapi. |

Mode latihan: semua soal, identifikasi preparat saja, teori saja, atau kilat 15 soal.

## Gambar preparat tidak disertakan

Folder `img/` sengaja di-`.gitignore`. Foto preparatnya berasal dari PDF petunjuk
praktikum, dan sebagian foto di dalamnya bersumber dari atlas mikrobiologi pihak
ketiga (terlihat dari watermark di beberapa gambar). Hak ciptanya bukan milik repo
ini, jadi gambarnya tidak ikut didistribusikan di sini.

Bangun ulang sendiri dari PDF petunjuk praktikum yang kamu punya:

```bash
pip install pillow
sudo apt install poppler-utils          # macOS: brew install poppler
python3 tools/extract_img.py "3.3 PETUNJUK PRAKTIKUM MIKROBIOLOGI ... 2023.pdf"
```

Script akan membuat `img/` berisi 27 file `.webp` dengan nama yang dirujuk `data.js`.
Script juga menutup label nama spesies pada gambar yang aslinya sudah mencantumkan
jawaban (satellite test, Actinomyces, Nocardia, Negri bodies), supaya soal identifikasi
tetap bisa dipakai latihan.

## Menjalankan

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000/`. Harus lewat server, bukan `file://`, karena
`data.js` dan gambar dimuat sebagai relative path.

## Struktur

```
index.html            tampilan + logika kuis
data.js               ATLAS (27 preparat), MCQ (50 soal), ESAI (10 soal)
tools/extract_img.py  pembangun ulang folder img/ dari PDF petunjuk praktikum
```

Menambah soal: tambahkan objek ke array `MCQ` di `data.js`.

```js
{img:'spn_gram',             // opsional, nama file di img/ tanpa .webp
 q:'pertanyaan',
 o:['pilihan A','pilihan B','pilihan C','pilihan D'],
 a:1,                        // indeks jawaban benar sebelum diacak
 e:'pembahasan'}
```

## Sumber materi

Seluruh isi soal, pembahasan, dan ringkasan diambil dari **Petunjuk Praktikum
Mikrobiologi Modul 3.3 (FK UNWAHAS, 2023)** dan pola **Soal Praktikum Mikro 3.3 (2025)**.
Tidak ada materi tambahan dari luar kedua dokumen itu, jadi cakupannya mengikuti
cakupan buku petunjuk.
