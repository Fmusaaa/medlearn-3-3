# MEDLEARN 3.3

Study planner dan simulator ujian untuk **Modul 3.3 — Masalah Sistem Saraf dan Jiwa**, FK Universitas Wahid Hasyim, Kelas B / Kelompok 5B.

Aplikasi statis satu halaman. Tidak butuh server, tidak butuh Google Sheets. Seluruh progres disimpan di `localStorage` browser masing-masing perangkat.

> Repo ini terpisah dari `simulator-blok-3-2`. Kunci penyimpanannya `ml33.v1`, berbeda dari simulator 3.2, sehingga progres kedua aplikasi tidak saling menimpa meskipun berada pada origin GitHub Pages yang sama.

## Fitur

| Menu | Isi |
|---|---|
| Dashboard | Countdown UAM, rekomendasi belajar harian, jadwal pekan ini, status bank soal |
| Study Planner | Kalender 5 minggu modul, agenda harian dengan ceklist, tutor per sesi |
| Materi & PPT Tracker | 32 file materi per departemen, 5 status belajar, tingkat pemahaman, catatan |
| Question Bank | Practice mode: umpan balik langsung, pembahasan, alasan tiap opsi salah |
| Exam Simulator | Exam mode bertimer, 7 mode pemilihan soal, acak soal dan opsi, navigasi nomor |
| Flashcard | Spaced repetition 4 tingkat (0/1/3/7/16/35 hari) |
| Catatan Salah | Terisi otomatis, 7 klasifikasi penyebab kesalahan, ulang semua soal salah |
| Tutorial PBL | 5 skenario, ceklist seven jumps, 9 kolom catatan per skenario |
| Skill Lab | Jadwal resmi 10 sesi Kelompok 5B, ceklist per keterampilan, evaluasi mandiri |
| Performance | Nilai per materi dan departemen, grafik perkembangan, rekomendasi |
| Coverage Matrix | Hitung kebutuhan soal (jumlah materi × 20) dan kekurangannya |
| Peta Konsep | Skenario → departemen → materi, dari pemetaan inventaris |
| Simulator Kasus | 5 skenario tutorial, 29 langkah penalaran (Skenario 1 bersumber ICHD-3 dan konsensus EHF karena tidak ada slide khusus nyeri kepala) |
| Pretest Parasit | 20 soal praktikum parasitologi, 15 dengan ilustrasi skematik, rujukan nomor slide |
| Kisi-kisi Dosen | 152 soal baru untuk 30 submateri kisi-kisi UAM & UAS 3.3, tidak diambil dari recall. Tiap submateri punya catatan pembeda dan minimal 4 soal; 28 soal berdasar pengetahuan umum diberi tanda; 10 soal memakai skema gambar buatan. Data: `tools/build_kisi.py` + `tools/kisi_gambar.py` → `kisi.js` |
| Catatan Kisi-kisi | Catatan materi untuk 30 submateri kisi-kisi, bisa dicari dan disaring per departemen. Baris bertanda ° memuat pengetahuan umum di luar catatan slide. Data: `tools/build_catatan.py` → `catatan.js` |
| Kumpulan soal HTML (`soal/`) | 917 soal dalam 31 file HTML mandiri, satu file per sumber, dengan daftar di `soal/index.html`. Buat ulang: `node tools/build_html_soal.js` |
| Recall UAM | Tiga kelompok terpisah dari catatan recall UAM 3.3 angkatan sebelumnya (Drive: UAM 3.3.pdf): 50 soal recall pasti (label opsi asli / sebagian / disusun ulang, jumlah laporan, dasar kunci dari slide, koreksi bila recall keliru); 11 soal perkiraan dari butir recall yang kalimatnya terpotong (kalimat dan opsi ditulis ulang, kunci dari slide); 237 soal bank slide yang topiknya muncul di recall (pencocokan kata kunci per materi). Sumber data: `tools/build_uam.py` → `uam.js` |
| UAM Cerebrum | 73 soal dari `UAM_3.3_Cerebrum.pdf`, terpisah dari Recall UAM. Kunci nomor 28 diubah dari EDTA ke natrium sitrat sesuai slide. Data: `cerebrum.js` |
| Soal Drive 3.3 | 522 soal dari 26 PDF catatan belajar di folder Drive 3.3: pilih per folder atau per materi, latihan atau simulasi ujian. Kunci dan pembahasan dari PDF; 17 soal diberi catatan. Data: `tools/build_drive.py` + `tools/soal_drive_mentah.json` → `drive.js` |
| UAM Aldosteron, UAS Aldosteron | Dua halaman terpisah dari PDF recall modul 3.3 angkatan Aldosteron 2025: 32 soal UAM dan 77 soal UAS. Semua nomor dipertahankan; 8 kunci dikoreksi, 5 nomor UAS yang tidak utuh hanya didaftar. Data: `tools/build_aldosteron.py` + `tools/ald_img/` → `aldosteron.js` |
| Glosarium | Istilah dari bank soal |
| Nalar Klinis | 10 topik pembanding, 118 butir dari tabel di slide |
| Referensi | Tautan berkas Drive dan sumber yang tercetak di slide |
| Data & Backup | Ekspor/impor JSON, sinkron akun Claude, reset, status tiap fitur |

## Status bank soal

**640 soal untuk 32 materi (20 per materi), semuanya bertanda tervalidasi.** Setiap soal menyimpan kunci, penjelasan jawaban benar, alasan tiap opsi lain salah, konsep yang diuji, tingkat kesulitan, dan rujukan nomor slide atau halaman sumber. Dua materi yang dibaca lewat konektor Drive tanpa nomor halaman (Skizofrenia dan Epilepsi dr. Rima) merujuk ke nama bagian, bukan nomor slide. Informasi di luar materi dosen ditandai sebagai pengayaan.

Komposisi tiap paket 20 soal: 4 konsep, 6 mekanisme, 6 aplikasi klinis, 4 analisis. Kesulitan 4 mudah, 10 sedang, 6 sulit.

## Sinkronisasi

Bila dibuka lewat tautan artifact di Claude dan pengguna masuk akun, progres juga disimpan di ruang data pribadi akun pada artifact itu (`data/users/<id>/ml33`), sehingga sama di semua perangkat. Versi GitHub Pages hanya memakai localStorage; pakai ekspor/impor backup.

## Belum tersedia

- Tanggal UAM resmi (aplikasi menampilkan perkiraan 4–8 Januari 2027 dari jadwal modul; countdown berjalan setelah tanggal resmi diisi)
- (Ringkasan isi materi sudah lengkap: 32 dari 32, berpoin per bagian)
- Video skill lab terverifikasi: 1 (sebagai gantinya ada 4 modul tertulis kampus lain sebagai bacaan pendamping untuk 9 dari 10 keterampilan)

## Menjalankan

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

`data.json` dimuat lewat `fetch`, jadi membuka `index.html` langsung dari filesystem tidak bekerja.

## Pengujian

```bash
npm i puppeteer
node test.js
```

58 pengujian browser: navigasi seluruh menu, persistensi setelah reload, exam mode tidak membocorkan kunci, catatan salah terisi otomatis, impor/ekspor, serta layout pada lebar 768px dan 390px.

## tools/

Skrip penyusun data, bukan bagian aplikasi.

- `inv.py` — menyusun inventaris materi
- `bank1.py` — sumber bank soal
- `qc.py` — pemeriksaan kualitas: sebaran posisi kunci, panjang opsi, duplikat, kelengkapan alasan distraktor

## Sumber data akademik

Buku Panduan Mahasiswa Modul 3.3 TA 2026/2027 (daftar materi kuliah, matriks pembelajaran Kelas B, keterampilan klinik, skenario tutorial), Jadwal Tutorial Modul 3.3 Kelas B (tanggal dan dosen tutor), serta Jadwal Skillab Kelas B Modul 3.3 (tanggal, waktu, keterampilan, dan instruktur Kelompok 5B). Materi kuliah berupa PPT/PDF dosen tidak disertakan di repo ini.
