# -*- coding: utf-8 -*-
"""Catatan materi kisi-kisi -> catatan.js. Sumber: tools/notes (catatan slide). Baris berakhiran ° = memuat pengetahuan umum yang tidak ditemukan di catatan slide.
Format: '## judul', '- butir', baris biasa = paragraf, **tebal**."""
import json,os,re
H=os.path.dirname(os.path.abspath(__file__))
T='''
@pk1
## Dasar
LCS mengisi ruang subaraknoid dan ventrikel. Normalnya jernih, tekanan 50–200 mmH₂O, leukosit 0–5/µL (limfosit), protein 15–40 mg/dL, dan glukosa 50–80 mg/dL atau sekitar dua pertiga glukosa darah.
## Mengapa hasilnya berubah
Saat kuman masuk, sel radang ikut masuk ke LCS dan sawar darah otak menjadi bocor. Karena itu jumlah sel dan protein naik. **Glukosa turun** karena dipakai kuman dan sel radang serta karena pengangkutannya ke LCS terganggu. Metabolisme tanpa oksigen menaikkan **laktat**. Virus hidup di dalam sel dan hampir tidak memakai glukosa, jadi glukosa dan laktatnya tetap normal. °
## Pola tiap etiologi
- **Bakterial:** tekanan naik, leukosit ≥1000/µL dominan neutrofil, protein tinggi, glukosa sangat turun (umumnya ≤40 mg/dL), laktat naik.
- **Viral:** tekanan umumnya normal, leukosit <100/µL dominan limfosit, protein naik sedang, glukosa dan laktat normal.
- **Tuberkulosa:** leukosit bervariasi dominan limfosit, protein sedang sampai tinggi, glukosa turun, laktat naik.
- **Jamur:** mirip TB, glukosa dapat <45 mg/dL.
## Hati-hati
- Meningitis virus yang masih sangat awal bisa dominan neutrofil. °
- Bakteri yang sudah sempat diberi antibiotik bisa tampak kurang khas. °
- Selalu bandingkan glukosa LCS dengan glukosa darah yang diambil bersamaan.
@pk2
## Pengambilan
Pungsi dilakukan di L3–4 atau lebih rendah pada dewasa dan L4–5 atau lebih rendah pada anak, supaya jarum tidak mengenai medula spinalis. Sebelumnya periksa koagulasi dan nilai tanda TIK tinggi.
Alatnya antara lain jarum spinal dengan stilet, lidokain, manometer, desinfektan, 4 tabung steril **plastik**, dan 1 tabung natrium sitrat. Hindari tabung gelas.
## Pembagian tabung
- **3 tabung:** 1 kimia dan serologi, 2 mikrobiologi, 3 hematologi.
- **4 tabung:** 1 kimia dan serologi, 2 mikrobiologi, 3 jumlah dan hitung jenis sel, 4 pemeriksaan khusus seperti antigen kriptokokus dan VDRL.
## Waktu dan suhu
Sampel diperiksa **<30 menit**. Kalau terlambat, sel lisis dan mengendap sehingga hitungnya turun, laktat naik, dan mikroorganisme berubah.
Bila terpaksa ditunda >1 jam: hitung sel dan serologi di **2–8 °C**, mikrobiologi di **19–26 °C**, kimia dan imunologi dibekukan **−15 s/d −30 °C**.
## Lima kelompok pemeriksaan
Makroskopis (warna, kekeruhan, bekuan), mikroskopis (jumlah dan jenis sel), kimia (protein, glukosa, laktat, klorida, LDH), mikrobiologi (Gram, kultur), dan imunologi.
## SAH atau tertusuk jarum?
- **SAH:** tekanan naik, darah merata di semua tabung, tidak menggumpal, xantokromia setelah >8–12 jam.
- **Traumatic tap:** tekanan normal, darah terbanyak di tabung 1, sering menggumpal, supernatan jernih.
@pk3
## Alasan ada kontraindikasi
Ada tiga bahaya: **herniasi** (LCS di bawah dikeluarkan saat tekanan di atas masih tinggi), **perdarahan** ruang epidural/subdural spinal yang menekan medula, dan **infeksi** yang terbawa jarum.
## Relatif
- Trombosit 20.000–40.000/mm³.
- Terapi tienopiridin, misalnya klopidogrel.
## Absolut
- Hidrosefalus obstruktif nonkomunikans.
- Trombosit <20.000/mm³, diatesis perdarahan yang belum dikoreksi, dan terapi antikoagulan.
- Stenosis kanal spinal atau kompresi medula spinalis di atas level pungsi.
- Infeksi kulit di lokasi pungsi.
## Kaitannya dengan TIK tinggi
Slide menyebut hati-hati pada TIK tinggi. Bila ada penurunan status mental, edema papil, atau defisit fokal, ambil kultur darah, beri terapi empirik, lalu **CT dulu** sebelum pungsi. Terapi tidak menunggu CT.
@pa1
## Petunjuk dosen dari catatan kuliah teman
Pahami **gambar dan mutasi**, dan perhatikan **umur serta lokasi** saat ujian.
- **Medulloblastoma:** anak, garis tengah serebelum, gejala pusing, nyeri kepala, mual, dan muntah. Gejalanya timbul karena ventrikel IV tersumbat sehingga TIK naik. °
- Pada dewasa prognosisnya jelek, tetapi bisa diradioterapi. Catatan aslinya menulis “dewasa bilateral”; kemungkinan maksudnya **lateral**, yaitu di hemisfer serebelum. Tanyakan lagi ke pencatatnya. °
- **Meningioma:** semua umur, umumnya dewasa.
## Cara membaca gambar
Lihat berurutan: susunan sel, bentuk inti, ada tidaknya nekrosis, lalu struktur khas. Setelah itu cocokkan dengan usia dan lokasi. Keganasan dinilai dari **nekrosis, mitosis, anaplasia, dan kepadatan sel**.
## Astrositoma
Mencakup 75% glioma. Dewasa di hemisfer serebri, anak di serebelum. Batasnya tidak jelas dan infiltratif. Grade I meliputi tipe pilositik, grade III–IV di slide adalah glioblastoma multiforme. Ciri glioblastoma: nekrosis berpagar (palisading) dan pembuluh darah yang berproliferasi. °
## Ependimoma
Berasal dari sel pelapis ventrikel dan kanalis sentralis, 10% glioma. Khasnya **pseudoroset**: sel mengelilingi pembuluh dengan zona bebas inti.
## Oligodendroglioma
Mencakup 5% glioma, usia dekade 4–5, sering di frontal, tumbuh pelan. Gambarannya sel seragam dengan halo jernih seperti **telur ceplok** dan kapiler halus seperti kawat ayam. °
## Medulloblastoma
Tumor anak di garis tengah serebelum, hampir selalu grade IV tetapi radiosensitif. Selnya kecil, padat, gelap, berbentuk **wortel**.
## Meningioma
Berasal dari araknoid, usia 45–55 tahun, sering parasagital. Batasnya tegas dan terasa berpasir saat diiris. Khasnya **whorl** dan **badan psamoma**. Sekitar 90% jinak, bahayanya karena desakan.
## Metastasis
Mencakup 20% tumor intrakranial, asalnya terutama paru, payudara, ginjal, melanoma, dan saluran cerna. Biasanya berbatas tegas dan bisa multipel. °
@pa2
## Peran gen
Tumor muncul bila gen penekan tumor hilang atau jalur pertumbuhan terus menyala. **PTEN** dan **NF2** adalah gen penekan tumor. **WNT/β-catenin** adalah jalur pertumbuhan. **IDH** yang bermutasi menghasilkan 2-hidroksiglutarat yang mengacaukan pengaturan gen. °
## Daftar menurut slide
- **Astrositoma:** PTEN dan delesi kromosom 10.
- **Ependimoma:** NF2.
- **Oligodendroglioma:** IDH1 dan IDH2.
- **Medulloblastoma:** jalur WNT/β-catenin.
- **Meningioma:** hilangnya kromosom 22.
## Tambahan yang mungkin muncul
- Kodelesi **1p/19q** bersama mutasi IDH khas oligodendroglioma. °
- Amplifikasi **EGFR** khas glioblastoma primer (IDH wild-type). °
- Gen NF2 terletak di kromosom 22, jadi meningioma juga sering terkait NF2. °
- Medulloblastoma punya kelompok lain, misalnya SHH. Kelompok WNT prognosisnya paling baik. °
@pa3
## Patogenesis Alzheimer
Protein prekursor amiloid dipotong tidak normal sehingga terbentuk **amiloid-β** yang menumpuk menjadi plak di luar neuron. Penumpukan ini memicu radang dan gangguan sinaps. Di dalam neuron, protein **tau** terfosforilasi berlebihan, lepas dari mikrotubulus, lalu menggumpal menjadi **neurofibrillary tangles**. Transpor akson gagal dan neuron mati, terutama di hipokampus dan neuron kolinergik nukleus basalis. Akibatnya asetilkolin turun dan memori baru hilang lebih dulu. °
Pada slide, otak tampak atrofi merata dengan hidrosefalus kompensatorik. Mikroskopisnya neurofibrillary tangles, badan Hirano, dan amiloid di dinding pembuluh.
## Patogenesis Parkinson
**α-sinuklein** salah melipat dan menggumpal menjadi **badan Lewy** di neuron substansia nigra pars kompakta. Neuron berpigmen mati sehingga substansia nigra pucat dan dopamin di striatum turun. Hambatan ganglia basalis terhadap talamus menjadi berlebihan, sehingga gerakan sulit dimulai dan lambat. Pengaruh asetilkolin yang relatif berlebih ikut menimbulkan tremor dan rigiditas.
## Pembanding
- **Pick:** atrofi setempat frontal/temporal, sel Pick yang bengkak, dan badan Pick.
- **Huntington:** autosomal dominan, korea dan gangguan mental, mulai sekitar dekade 4.
@j1
## Etiologi
Gangguan jiwa bersifat multifaktorial. **Biologis:** genetik, neurotransmiter, kelainan otak, penyakit fisik, dan zat. **Psikologis:** trauma, kepribadian maladaptif, dan mekanisme ego yang tidak matang. **Sosial:** konflik keluarga, ekonomi, isolasi, dan stigma.
Urutannya: faktor predisposisi menyiapkan kerentanan, faktor presipitasi memicu, neurotransmiter terganggu, regulasi emosi dan kognisi kacau, lalu gejala muncul.
## Empat jalur dopamin
- **Mesolimbik** naik: gejala positif.
- **Mesokortikal** turun: gejala negatif dan kognitif.
- **Nigrostriatal** turun karena obat: EPS.
- **Tuberoinfundibular** turun karena obat: prolaktin naik.
## Depresi
Minimal 2 minggu. Gejala utamanya afek depresif, hilang minat, dan mudah lelah.
- **Ringan:** 2 utama + 2 gejala lain.
- **Sedang:** 2 utama + 3–4 gejala lain.
- **Berat:** 3 utama + minimal 4 gejala lain; dengan psikotik bila ada waham, halusinasi, atau stupor.
## Mania
Minimal 1 minggu. Energi naik, tidur berkurang, bicara cepat, dan ide kebesaran sampai pekerjaan kacau. **Hipomania** lebih ringan, beberapa hari, tanpa psikotik.
## Skizofrenia
- **Positif:** waham, halusinasi, disorganisasi.
- **Negatif (5A):** alogia, afek tumpul, asosialitas, anhedonia, avolisi.
- Menurut PPDGJ-III gejalanya minimal 1 bulan.
## Ketergantungan zat
Zat menaikkan dopamin di jalur reward sehingga perilaku memakainya diperkuat. Pemakaian lama menimbulkan toleransi dan gejala putus zat. PPDGJ-III mensyaratkan minimal 3 gejala dalam setahun terakhir, misalnya craving, sulit mengendalikan, toleransi, putus zat, mengabaikan kegiatan lain, dan tetap memakai walau tahu bahayanya. °
- **Opioid:** intoksikasi pupil pinpoint dan napas lambat; putus zat pupil lebar, berair mata, diare. °
- **Stimulan:** intoksikasi pupil lebar, takikardia, paranoid; putus zat lemas dan banyak tidur. °
- **Alkohol:** putus zat tremor, kejang, sampai delirium tremens. °
@j2
## Konsep
Mekanisme pertahanan ego dipakai untuk mengurangi kecemasan dan umumnya **tidak disadari**. Yang disadari adalah **supresi**.
## Primitif
- **Denial:** menyangkal kenyataan.
- **Proyeksi:** impuls sendiri dituduhkan ke orang lain.
- **Regresi:** kembali ke perilaku tahap sebelumnya.
- **Splitting:** orang dilihat hanya baik atau buruk, khas kepribadian ambang.
- **Acting out:** impuls langsung menjadi tindakan.
- **Somatisasi:** konflik muncul sebagai keluhan fisik.
## Neurotik
- **Represi:** hal menyakitkan terlupakan tanpa sadar.
- **Displacement:** emosi dipindah ke sasaran lain.
- **Reaksi formasi:** menampilkan sikap yang berlawanan.
- **Rasionalisasi:** mencari alasan pembenar.
- **Isolasi afek:** bercerita tanpa emosi.
- **Undoing:** tindakan simbolik untuk menghapus.
- **Identifikasi / introjeksi:** meniru / memasukkan sifat orang lain ke dalam diri.
## Matur
Supresi, altruisme, sublimasi, antisipasi, dan humor.
@j3
## Daya nilai realitas (RTA)
RTA adalah kemampuan menilai kenyataan yang menentukan persepsi, emosi, dan perilaku. RTA terganggu berat bila ada **waham, halusinasi, atau perilaku kacau**. Karena itu RTA menjadi pembeda utama gangguan psikotik dan nonpsikotik.
## Daya nilai dan tilikan
Daya nilai sosial adalah bertindak sesuai norma. Uji daya nilai memakai situasi imajiner.
- **Tilikan 1:** menyangkal total.
- **Tilikan 2:** ambivalen.
- **Tilikan 3:** menyalahkan faktor lain.
- **Tilikan 4:** sadar sakit, tidak paham sebabnya.
- **Tilikan 5:** paham faktor penyebab, belum diterapkan.
- **Tilikan 6:** sadar penuh dan termotivasi berubah.
## Taraf kecerdasan
Dinilai dari pengetahuan umum, berhitung, berpikir abstrak (arti peribahasa), dan disesuaikan dengan pendidikan serta budaya. °
- **Ringan (F70):** IQ 50–69, masih bisa mandiri dan bekerja sederhana. °
- **Sedang (F71):** IQ 35–49, perlu pengawasan. °
- **Berat (F72):** IQ 20–34. °
- **Sangat berat (F73):** IQ <20. °
Retardasi mental dicatat di **Aksis II**. MMSE bernilai total 30 dan menilai kognisi, bukan IQ.
@j4
## Persepsi
**Ilusi** adalah salah tafsir terhadap stimulus nyata. **Halusinasi** adalah persepsi tanpa stimulus dan dirasakan nyata. Halusinasi hipnagogik (mulai tidur) dan hipnopompik (mulai bangun) tidak selalu patologis. **Depersonalisasi** berarti diri terasa asing, **derealisasi** berarti lingkungan terasa asing.
## Isi pikir: waham
Waham adalah keyakinan keliru yang tidak sesuai budaya dan tidak bisa dipatahkan dengan fakta.
- **Kejar:** akan dicelakai.
- **Rujukan:** kejadian netral tertuju padanya.
- **Kebesaran:** merasa sangat berkuasa atau hebat.
- **Cemburu:** pasangan tidak setia.
- **Erotomania:** merasa dicintai orang tertentu.
- **Nihilistik:** diri atau dunia tidak ada.
- **Somatik:** tubuh rusak atau berubah.
- **Dikendalikan:** pikiran atau gerak dikendalikan dari luar.
## Gangguan kepemilikan pikiran
**Echo** bergema, **insertion** disisipi, **withdrawal** ditarik, **broadcasting** tersiar. Semuanya gejala khas skizofrenia menurut PPDGJ-III.
## Proses pikir
- **Sirkumstansial:** berputar tetapi sampai.
- **Tangensial:** tidak pernah sampai.
- **Asosiasi longgar:** antaride tidak terkait.
- **Flight of ideas:** sangat cepat, masih ada kaitan, khas mania.
- **Inkoherensi:** tidak bisa dimengerti.
- **Blocking:** tiba-tiba terhenti. **Neologisme:** kata ciptaan sendiri. **Clang:** dihubungkan oleh bunyi.
@j5
## Urutan berpikir
1) Singkirkan penyebab organik dan zat. 2) Ada psikotik? 3) Ada gejala mood yang menonjol? 4) Berapa lama? 5) Ada pencetus? 6) Seberapa terganggu fungsinya?
Urutan ini mengikuti hierarki ICD-10: F0 dan F1 disingkirkan sebelum F2, lalu F3, F4, dan seterusnya.
## Kelompok psikotik
- **Psikotik akut:** onset gejala <2 minggu.
- **Lir-skizofrenia akut (F23.2):** gejala skizofrenia <1 bulan.
- **Skizofrenia (F20):** ≥1 bulan.
- **Gangguan waham:** waham menonjol tanpa gejala skizofrenia lain, ≥3 bulan. °
- **Skizoafektif:** gejala skizofrenia dan mood sama-sama menonjol pada episode yang sama. °
DSM-5 memakai batas 6 bulan untuk skizofrenia dan 1–6 bulan untuk skizofreniform.
## Subtipe skizofrenia
- **Paranoid:** waham dan halusinasi menonjol.
- **Hebefrenik:** afek tidak serasi, perilaku tak terduga.
- **Katatonik:** stupor, fleksibilitas serea, negativisme.
- **Residual:** gejala negatif menetap setelah episode aktif.
- **Simpleks:** gejala negatif perlahan tanpa psikotik sebelumnya.
## Kelompok stres dan cemas
- **Reaksi stres akut (F43.0):** segera setelah stresor, reda dalam jam sampai hari.
- **PTSD (F43.1):** muncul setelah masa laten, ada flashback dan penghindaran.
- **Gangguan penyesuaian (F43.2):** respons terhadap perubahan hidup, muncul dalam sekitar 1 bulan. °
- **Panik:** serangan mendadak berulang. **Cemas menyeluruh:** cemas mengambang hampir setiap hari. °
## Multiaksial
Aksis I gangguan klinis, II kepribadian dan retardasi mental, III medis umum, IV psikososial, V GAF.
@j6
## Definisi
Gangguan kepribadian adalah pola yang menetap, kaku, menyimpang dari budaya, dan menimbulkan hendaya atau penderitaan. Mulainya sejak remaja atau dewasa muda, didiagnosis pada usia **>18 tahun**, dan dicatat di Aksis II. **Ciri kepribadian** masih fleksibel.
## Kluster A, aneh
- **Paranoid:** curiga dan sulit percaya, tanpa waham.
- **Skizoid:** dingin, menyendiri, tidak butuh hubungan.
- **Skizotipal:** pikiran magis, bicara janggal, eksentrik.
## Kluster B, dramatik
- **Antisosial:** melanggar norma, berbohong, tanpa penyesalan.
- **Ambang:** mood, hubungan, dan citra diri tidak stabil; sering melukai diri.
- **Histrionik:** dramatik, menggoda, mencari perhatian.
- **Narsistik:** merasa superior, eksploitatif, tanpa empati.
## Kluster C, cemas
- **Menghindar:** ingin berteman tetapi takut ditolak.
- **Dependen:** pasif, tidak mampu mandiri.
- **Anankastik:** perfeksionis, kaku, terpaku aturan.
## Tips skenario
Cari **motif** di balik perilaku, bukan perilakunya saja. Dua orang yang sama-sama menyendiri bisa berbeda diagnosis karena alasannya berbeda.
@n1
## Lapisan pembungkus otak
Dari luar: tulang, duramater, araknoid, piamater, lalu otak. **Epidural** berada di luar dura, **subdural** di antara dura dan araknoid, **subaraknoid** di antara araknoid dan pia serta berisi LCS dan pembuluh besar.
## Letak nukleus dan lubang keluar
- **I:** lamina kribrosa. **II:** kanalis optikus.
- **III:** mesensefalon setinggi kolikulus superior, fisura orbitalis superior.
- **IV:** mesensefalon setinggi kolikulus inferior, keluar dari **dorsal**, fisura orbitalis superior.
- **V:** pons lateral; V1 fisura orbitalis superior, V2 foramen rotundum, V3 foramen ovale.
- **VI:** pons dekat garis tengah, kanal Dorello, fisura orbitalis superior.
- **VII:** pons, kanalis akustikus interna, keluar di foramen stilomastoid.
- **VIII:** pons bawah, kanalis akustikus interna.
- **IX, X, XI:** medula, foramen jugulare. XI juga dari kornu anterior servikal atas.
- **XII:** medula, kanalis hipoglosus.
## Sinus kavernosus
Dilewati III, IV, V1, V2, dan VI. N. VI berada paling tengah sehingga sering terkena lebih dulu. °
@n2
## Gambaran klinis
- **Meningitis:** demam, nyeri kepala, kaku kuduk.
- **Ensefalitis:** perubahan status mental, kejang, gejala fokal.
- **Abses:** seperti ensefalitis ditambah tanda TIK naik.
- **Mielitis:** gangguan motorik, sensorik, dan otonom.
## Rangsang meningeal
- **Kaku kuduk:** tahanan saat leher difleksikan.
- **Brudzinski I:** leher difleksikan, lutut ikut fleksi.
- **Brudzinski II:** satu tungkai difleksikan, tungkai lain ikut fleksi.
- **Kernig:** lutut diluruskan dari posisi paha fleksi, tertahan <135°.
- **Laseque:** tungkai lurus diangkat, nyeri <60–70°.
Tandanya muncul karena meningen dan radiks saraf yang meradang ikut teregang saat digerakkan. °
## Jalan masuk kuman
Hematogen paling sering. Lainnya perkontinuitatum (sinus, telinga, gigi), inokulasi (trauma), dan lewat saraf (HSV, VZV, rabies).
## Alur penunjang
Demam + nyeri kepala, lalu nilai status mental, edema papil, dan defisit fokal. Bila salah satu ada: kultur darah, terapi empirik, CT dulu. Bila tidak ada: langsung LP. Setelah LCS keluar, pola bakterial diterapi sebagai bakteri, pola nonbakterial dilanjutkan PCR atau kultur virus. MRI dan EEG membantu bila curiga ensefalitis.
@n3
## Stroke: diagnosis
Defisit neurologis mendadak >24 jam karena penyebab vaskular. **TIA** pulih <24 jam tanpa infark. **CT polos** adalah pemeriksaan utama. Siriraj dipakai bila tidak ada CT: >1 hemoragik, <−1 iskemik.
## Patofisiologi singkat
Pada stroke iskemik, sumbatan menurunkan aliran darah sehingga terbentuk inti yang mati dan **penumbra** yang masih bisa diselamatkan. Pada stroke hemoragik, darah merusak jaringan dan mendesak otak sehingga TIK naik.
## Stroke iskemik: terapi
- rTPA 0,9 mg/kgBB, onset <3 jam sampai 4,5 jam, bila tidak ada kontraindikasi.
- Tekanan darah diturunkan bila ≥210/120, maksimal 15% MAP. Calon rTPA: sistolik <180.
- Aspirin, neuroproteksi, koreksi gula darah, rehabilitasi. Aspirin ditunda 24 jam setelah rTPA. °
## Stroke hemoragik: terapi
- Tekanan darah ke 140/90 dengan obat IV.
- Turunkan TIK, dapat memakai manitol 20%.
- Bedah bila hematoma besar, GCS <13, atau GCS makin turun.
- SAH: nimodipin untuk mencegah iskemia akibat vasospasme. °
## Tetanus
Tetanospasmin naik lewat akson motorik ke medula spinalis, memotong sinaptobrevin, dan menghambat pelepasan **GABA dan glisin**. Neuron motorik kehilangan rem sehingga timbul trismus, risus sardonikus, opistotonus, dan spasme. Diagnosisnya klinis; uji spatula positif bila rahang menggigit.
- **Netralkan toksin:** TIG 3.000–10.000 unit IM, atau ATS bila tidak ada.
- **Bunuh kuman:** metronidazol. **Buang sumber:** debridemen.
- **Atasi spasme:** diazepam, ruang tenang dan minim rangsang.
- **Ablett:** I tanpa spasme; II spasme singkat dan napas >30; III spasme lama, napas >40, nadi >120; IV ditambah gangguan otonom berat.
## Indikasi pungsi lumbal
**Diagnostik:** infeksi SSP, SAH dengan CT negatif, GBS, vaskulitis, sel ganas. **Terapeutik:** hipertensi intrakranial benigna, hidrosefalus komunikans akut, meningitis kriptokokus. Juga untuk obat intratekal.
@n4
## Doktrin Monro-Kellie
Kranium kaku dan berisi otak, LCS, dan darah di dalam pembuluh. Bila satu bertambah, yang lain harus berkurang. Awalnya LCS dan darah vena bergeser sehingga TIK masih normal. Setelah cadangan habis, sedikit tambahan volume membuat TIK melonjak. °
## Rumus
**MAP = (sistolik + 2 × diastolik) ÷ 3** dan **CPP = MAP − TIK**. TIK normal dewasa sekitar 5–15 mmHg. °
Contoh: TD 120/90 dan TIK 25. MAP 100, CPP 75 mmHg.
## Autoregulasi
Aliran darah otak normal 50 mL/100 g/menit dan dijaga tetap pada CPP 40–140 mmHg. Pada otak sakit mekanisme ini gagal, jadi aliran bergantung langsung pada CPP dan dibutuhkan CPP >70. Di bawah 18 mL/100 g/menit kerusakan menjadi ireversibel.
## Tanda TIK naik
Nyeri kepala yang memberat pagi hari, muntah proyektil tanpa mual, dan kesadaran turun sebagai tanda paling sensitif. **Trias Cushing** (sistolik naik, bradikardia, napas ireguler) adalah tanda lambat. Pupil melebar karena N. III tertekan.
## Terapi
- Kepala 15–30°, suhu <37,5 °C, atasi nyeri dan kejang.
- Manitol, tidak lebih dari 3 hari, pantau ginjal.
- Hiperventilasi menurunkan PaCO₂ sehingga pembuluh menyempit; hanya sementara. °
- Deksametason untuk edema vasogenik, misalnya tumor. Tidak dipakai rutin pada trauma atau stroke. °
- Drainase LCS atau bedah sesuai penyebab.
@n5
## Jenis saraf
**Sensorik:** I, II, VIII. **Motorik:** III, IV, VI, XI, XII. **Campuran:** V, VII, IX, X. **Membawa parasimpatis:** III, VII, IX, X.
## Fungsi utama
- **III:** sebagian besar otot mata, kelopak, dan konstriksi pupil.
- **IV:** m. obliquus superior. **VI:** m. rectus lateralis.
- **V:** sensasi wajah dan kornea, otot kunyah.
- **VII:** mimik, kecap 2/3 anterior, kelenjar air mata, submandibula, sublingual.
- **VIII:** pendengaran dan keseimbangan.
- **IX:** kecap 1/3 posterior, sensasi faring, kelenjar parotis. °
- **X:** menelan, suara, dan organ dalam.
- **XI:** menoleh dan mengangkat bahu. **XII:** gerak lidah.
## Refleks
- **Kornea:** masuk V1, keluar VII.
- **Pupil:** masuk II, keluar III. °
- **Gag:** masuk IX, keluar X. °
- **Doll’s eye dan kalori:** masuk VIII, keluar III dan VI. °
Catatan: tabel slide menulis kecap 2/3 “belakang” untuk N. VII, padahal lazimnya **anterior**.
@n6
## Saraf mata
- **III:** ptosis, pupil lebar, bola mata ke bawah-luar.
- **IV:** diplopia vertikal, berat saat turun tangga.
- **VI:** tidak bisa melirik ke lateral, diplopia horizontal.
Bila pupil lebar menonjol, pikirkan **kompresi** (aneurisma, herniasi), karena serabut parasimpatis berada di tepi saraf. Pada DM pupil sering selamat. °
## Saraf wajah
Otot dahi mendapat perintah dari dua hemisfer, sedangkan wajah bawah dari sisi berlawanan saja. Karena itu lesi **sentral** menyelamatkan dahi, sedangkan lesi **perifer** melumpuhkan satu sisi penuh, mata tidak menutup, dan bisa disertai hiperakusis serta gangguan kecap.
## Saraf bawah
- **IX, X:** disfagia, suara serak, uvula tertarik ke sisi **sehat**. °
- **XI:** bahu turun, sulit menoleh ke sisi **berlawanan**. °
- **XII perifer:** lidah deviasi ke sisi **lesi** dan atrofi. Bila sentral, deviasi ke sisi berlawanan. °
## Otonom
Simpatis berasal dari **T1–L2**: pupil lebar, nadi cepat, bronkus melebar, usus melambat. Parasimpatis **kraniosakral**: pupil kecil, nadi lambat, saliva dan peristaltik naik. Lesi simpatis ke wajah menimbulkan **Horner**: ptosis ringan, miosis, anhidrosis. °
Dosen di rekaman kuliah menyebut simpatis dan parasimpatis mungkin keluar, jadi hafalkan bagian ini.
@n7
## Jaras motorik
Girus presentralis, korona radiata, **krus posterior kapsula interna**, mesensefalon, pons, medula oblongata, menyilang di **dekusasio piramidalis**, traktus kortikospinal lateral, lalu kornu anterior. Setelah itu saraf tepi menuju otot. Jalur sampai kornu anterior adalah UMN; dari sel kornu anterior ke otot adalah LMN.
Untuk saraf kranial, jalurnya traktus **kortikobulbar** dan batasnya di nukleus batang otak.
## Jaras sensorik
- **Spinotalamikus (nyeri, suhu, raba kasar):** bersinaps di kornu posterior, menyilang di medula spinalis, naik ke talamus. °
- **Kolumna dorsalis (getar, posisi, raba halus):** naik di sisi yang sama lewat fasikulus grasilis (tungkai) dan kuneatus (lengan), menyilang di medula oblongata, lalu lemniskus medialis ke talamus. °
Keduanya berakhir di **girus postsentralis**.
## Peta korteks
Homunkulus: tungkai di medial (a. serebri anterior), wajah dan tangan di lateral (a. serebri media). °
- **Area 4:** motorik primer. **Area 6:** premotor.
- **Area 3, 1, 2:** sensorik primer. °
- **Broca (44, 45):** produksi bicara. **Wernicke (22):** pemahaman. **Area 17:** penglihatan. °
@n8
## Mengapa UMN spastik
Pusat biasanya mengirim hambatan ke refleks spinal. Bila jalurnya rusak, refleks kehilangan rem: tonus naik, refleks fisiologis meningkat, klonus dan Babinski muncul. Atrofinya ringan karena otot masih mendapat saraf. °
## Mengapa LMN flaksid
Busur refleks terputus sehingga tonus dan refleks hilang. Otot kehilangan persarafan sehingga cepat mengecil dan muncul fasikulasi. °
## Pola lokasi
- **Korteks:** kelemahan tidak merata (wajah-lengan atau tungkai saja), bisa disertai afasia. °
- **Kapsula interna:** wajah, lengan, tungkai sama berat, motorik murni.
- **Talamus:** sensorik murni.
- **Batang otak:** saraf kranial sesisi, anggota gerak sisi berlawanan (alternans). °
- **Medula spinalis:** paraparesis dengan batas sensorik yang jelas, gangguan BAK/BAB. °
- **Brown-Séquard:** sesisi lemah dan hilang getar, sisi lawan hilang nyeri-suhu. °
- **Polineuropati:** pola sarung tangan-kaus kaki. °
## Pleksus brakialis
**Erb (C5–C6):** bahu dan lengan atas lemah, genggaman masih ada. **Klumpke (C8–T1):** otot kecil tangan lemah.
@n9
## Epilepsi: diagnosis
Ditegakkan bila ada ≥2 bangkitan tanpa provokasi berjarak >24 jam, atau 1 bangkitan dengan risiko berulang tinggi, atau sudah ada sindrom epilepsi. Anamnesis saksi paling penting: sebelum, selama, dan sesudah bangkitan. Penunjangnya EEG dan MRI.
## ILAE 2017
Tentukan **onset** (fokal, umum, tidak diketahui), lalu **kesadaran** untuk fokal, lalu **motorik atau nonmotorik**.
## Status epileptikus
Bangkitan >30 menit atau ≥2 bangkitan tanpa pulih sadar. Penanganan dimulai jauh sebelum 30 menit.
- **Awal:** ABC, gula darah, akses IV.
- **5–20 menit:** diazepam IV 0,15–0,2 mg/kgBB (maks 10 mg), boleh diulang 1 kali.
- **20–40 menit:** fenitoin 15–18 mg/kgBB, valproat, atau levetirasetam.
- **40–60 menit:** ulangi lini kedua atau anestesi di ICU.
## Parkinson: diagnosis
Tanda utamanya TRAP: tremor istirahat, rigiditas, akinesia/bradikinesia, postural. Kriteria Hughes: possible 1 gejala utama, probable 2, definite 3. Respons nyata terhadap levodopa mendukung.
Hoehn-Yahr: 1 unilateral, 2 bilateral, 3 postural, 4 cenderung jatuh, 5 kursi roda.
## Parkinson: terapi
- **Levodopa** (dengan karbidopa/benserazid) paling efektif; lama-lama bisa timbul diskinesia. °
- **Agonis dopamin** (pramipeksol, ropinirol) sering dipilih pada pasien lebih muda. °
- **Antikolinergik** (triheksifenidil) untuk tremor; hindari pada lansia karena bingung dan retensi urin. °
- Nonobat: latihan, edukasi, nutrisi, deep brain stimulation.
@f1
## Mekanisme
Obat epilepsi bekerja dengan menghambat kanal Na⁺ (fenitoin, karbamazepin), menghambat kanal Ca²⁺, memperkuat GABA (benzodiazepin, fenobarbital, vigabatrin, tiagabin), menurunkan glutamat (topiramat, felbamat), atau mengikat SV2A (levetirasetam).
## Pilihan menurut bangkitan
- **Fokal:** karbamazepin, levetirasetam, fenitoin, lamotrigin, okskarbazepin.
- **Tonik-klonik umum:** valproat, lamotrigin, levetirasetam, fenitoin, topiramat.
- **Absans:** etosuksimid, valproat, lamotrigin.
- **Mioklonik:** valproat, levetirasetam, topiramat.
- **Atonik:** valproat, lamotrigin, zonisamid.
Karbamazepin, fenitoin, gabapentin, tiagabin, dan vigabatrin bisa **memperburuk absans dan mioklonik**.
## Menurut pasien
- **Hamil:** monoterapi, hindari valproat, asam folat 0,4–5 mg/hari. Obat jangan dihentikan sendiri karena kejang juga berbahaya bagi janin. °
- **Kontrasepsi oral:** hindari penginduksi enzim (fenobarbital, fenitoin, karbamazepin, topiramat, okskarbazepin).
- **Lansia:** lamotrigin atau gabapentin, mulai dosis rendah.
- **Anak >2–3 tahun:** dosis per kgBB sering lebih tinggi dari dewasa.
## Efek samping khas
- **Fenitoin:** hiperplasia gusi, hirsutisme, ataksia. °
- **Karbamazepin:** hiponatremia, SJS. °
- **Valproat:** hepatotoksik, berat badan naik, teratogenik. °
- **Lamotrigin:** ruam sampai SJS, terutama bila dosis naik cepat atau bersama valproat. °
- **Topiramat:** batu ginjal, berat badan turun, sulit konsentrasi. °
- **Levetirasetam:** iritabel, perubahan perilaku. °
@f2
## Kapan mengganti
Cek dulu diagnosis, kepatuhan, dan dosis. Ganti bila dosis maksimal yang ditoleransi tidak mengendalikan kejang, atau efek samping tidak bisa diterima.
## Langkah mengganti
1) Mulai obat baru dosis rendah. 2) Naikkan bertahap beberapa minggu. 3) Setelah mencapai dosis efektif minimal, turunkan obat lama bertahap. 4) Lanjutkan menaikkan obat baru ke target. 5) Pantau kejang, efek samping, dan interaksi.
Selama masa transisi kedua obat tumpang tindih. Tujuannya pasien tidak pernah tanpa perlindungan.
## Kapan menghentikan
Pertimbangkan bila bebas kejang **2–5 tahun**, pemeriksaan neurologis normal, IQ normal, hanya satu jenis kejang, dan EEG normal dengan terapi. Yang memenuhi semua punya peluang 61% tetap bebas kejang. Penghentian selalu bertahap.
## Resisten obat
Gagal **dua regimen** yang tepat, ditoleransi, dan dipakai benar.
@f3
## Antipsikotik: reseptor
- Blok **D2:** gejala positif reda, risikonya EPS dan prolaktin naik.
- Blok **5-HT2A:** EPS berkurang, membantu gejala negatif.
- Blok **H1:** mengantuk dan berat badan naik.
- Blok **α1:** hipotensi ortostatik. Blok **muskarinik:** mulut kering, konstipasi.
## Memilih antipsikotik
- **Haloperidol:** potensi tinggi, EPS tinggi.
- **Olanzapin, klozapin:** berat badan dan metabolik tinggi.
- **Aripiprazol:** agonis parsial D2, metabolik rendah, ada efek antidepresan.
- **Klozapin:** untuk resisten; pantau leukosit karena agranulositosis 0,5–2%.
- **Injeksi kerja panjang:** untuk ketidakpatuhan.
Terapi rumatan minimal 12 bulan setelah remisi episode pertama.
## EPS dan penanganannya
- **Distonia akut (24–96 jam):** difenhidramin 50 mg IM, lalu triheksifenidil.
- **Akatisia:** propranolol atau klonazepam.
- **Parkinsonisme:** turunkan atau ganti obat, triheksifenidil.
- **Tardive dyskinesia:** ganti ke klozapin atau kuetiapin; antikolinergik dapat memperburuk. °
- **SNM:** demam, rigiditas, kesadaran turun, CK naik. Hentikan obat, rawat intensif. °
## Memilih antidepresan
- **SSRI:** lini pertama, aman saat overdosis; efek 2–4 minggu atau lebih.
- **SNRI:** pantau tekanan darah.
- **Bupropion:** membantu berhenti merokok, jarang mengganggu seksual; kontraindikasi pada riwayat kejang atau gangguan makan. °
- **TCA:** hindari pada penyakit jantung dan risiko overdosis.
- **Mirtazapin:** berguna bila sulit tidur dan nafsu makan turun. °
- **Bipolar:** jangan antidepresan tunggal.
- **Hamil:** fluoksetin, sitalopram, atau TCA punya data terbanyak.
## Fase terapi depresi
Akut 6–12 minggu untuk remisi, lanjutan 4–9 bulan untuk mencegah relaps, rumatan 12–36 bulan untuk mencegah rekurensi.
@r1
## Dasar densitas
**Hiperdens (putih):** darah baru, tulang, kalsifikasi. **Hipodens (gelap):** infark, edema, LCS, udara. Darah makin gelap seiring waktu: akut putih, subakut sama dengan otak, kronik gelap. °
## Epidural
Biasanya karena robeknya **a. meningea media** akibat fraktur temporal. Bentuknya bikonveks karena dura melekat pada sutura sehingga darah tidak bisa menyebar. Khasnya lucid interval. °
## Subdural
Robeknya **bridging vein**. Darah menyebar bebas di bawah dura sehingga berbentuk sabit dan melewati sutura. Sering pada lansia dan peminum alkohol karena otak mengecil. °
## Subaraknoid
Darah mengisi sulkus dan sisterna basal, sering karena aneurisma pecah. Bila CT negatif tetapi kecurigaan tinggi, lakukan pungsi lumbal.
## Intraserebral
Gumpalan putih di dalam parenkim dengan edema di tepinya. Pada hipertensi sering di ganglia basalis, talamus, pons, dan serebelum. °
## Infark
CT awal bisa normal; 60% terlihat dalam 3–6 jam dan hampir semua dalam 24 jam. Tanda dini: nukleus lentiformis kabur, sulkus mendatar, insular ribbon, dan **dense MCA sign**.
## Abses dan tumor
Abses: cincin menyangat dengan edema, pilihan utama MRI kontras. Tumor: MRI. Lesi cincin multipel pada HIV: toksoplasmosis. °
## Memilih alat
Trauma dan stroke akut: CT tanpa kontras. Abses dan tumor: MRI. Bayi dengan ubun-ubun terbuka: USG.
@m1
## Tiga fase
**Akut** selama perawatan, **subakut** sampai 6 bulan, **kronis** setelah 6 bulan. Pada fase subakut neuroplastisitas dimanfaatkan maksimal. Pada fase kronis latihannya lebih banyak kompensasi dan adaptasi.
## Fase akut
Tujuannya memperkecil gejala sisa dan mencegah komplikasi tirah baring: dekubitus, kontraktur, pneumonia aspirasi, DVT, ISK, dan nyeri bahu.
Mobilisasi dini setelah **24 jam** bila stabil: MAP <130, gula darah >90 dan <250 mg/dL, SpO₂ >95% tanpa oksigen.
## Latihan menurut kekuatan
- **0–1:** ROM pasif. **2–3:** aktif dibantu. **4–5:** latihan beban. °
- Tahap: di tempat tidur, keluar dari tempat tidur, lalu duduk, berdiri, dan berjalan.
## Siapa menangani apa
- **Fisioterapis:** kekuatan, keseimbangan, jalan. °
- **Terapis okupasi:** makan, berpakaian, mandi. °
- **Terapis wicara:** bicara dan menelan. °
- **Ortotis prostetis:** alat seperti AFO. °
- **Psikolog:** depresi pascastroke. °
Kateter dilepas dalam 48 jam bila memungkinkan. DVT dicegah dengan mobilisasi dan kompresi pneumatik intermiten.
@m2
## Menelan
Curigai disfagia bila batuk saat minum, suara basah, atau makanan tertinggal di mulut. **Jangan beri makan, minum, atau obat oral sebelum penapisan.** Bila abnormal, lanjut VFSS atau FEES. Nutrisi enteral tidak ditunda lebih dari 3 hari, NGT sekitar 3 minggu, dan PEG dini dihindari.
Strategi: ubah tekstur makanan, duduk tegak, dagu menunduk, suapan kecil. °
## Afasia
Nilai tiga hal: kelancaran, pemahaman, dan pengulangan. °
- **Broca:** tidak lancar, paham, sulit mengulang. °
- **Wernicke:** lancar, tidak paham, sulit mengulang. °
- **Konduksi:** lancar, paham, tetapi sulit mengulang. °
- **Global:** semuanya terganggu. °
Rehabilitasi bicara optimal dimulai setelah 48 jam.
## Disartria
Gangguan pada otot bicara, bukan bahasa. Pasien masih bisa menulis dan memahami dengan baik. °
## Tonus
- **Spastisitas:** tergantung kecepatan, seperti pisau lipat, lesi UMN. °
- **Rigiditas:** sama sepanjang gerakan, seperti pipa timah, lesi ekstrapiramidal. °
- **Flaksid:** fase awal stroke atau lesi LMN; bahu perlu disangga agar tidak subluksasi. °
Spastisitas ditangani dengan peregangan, posisi, splint, baklofen, atau injeksi botulinum. Derajatnya dinilai dengan skala Ashworth. °
@p1
## Naegleria fowleri
Hidup di air tawar hangat. Masuk lewat hidung, menembus lamina kribrosa mengikuti n. olfaktorius ke otak, lalu menimbulkan **meningoensefalitis amuba primer (PAM)**. Mengenai orang muda sehat dan memburuk dalam hitungan hari. Amfoterisin B dipakai, tetapi kematiannya sangat tinggi. °
## Acanthamoeba
Masuk lewat kulit atau saluran napas, lalu menyebar lewat darah. Menimbulkan **ensefalitis amuba granulomatosa** yang subakut sampai kronis pada pasien imunokompromais. Juga menyebabkan keratitis pada pemakai lensa kontak. °
## Toxoplasma gondii
Penularan lewat daging kurang matang, ookista dari kucing, atau ibu ke janin. Pada HIV, kista laten aktif kembali dan membentuk lesi cincin multipel. Terapi pirimetamin + sulfadiazin + asam folinat. °
## Taenia solium
Larvanya membentuk kista di otak dan menimbulkan kejang. Pencitraan: kista dengan skoleks atau kalsifikasi. Slide menulis prazikuantel 25 mg/kgBB/hari selama 3–4 hari. Pedoman umum untuk neurosistiserkosis memakai albendazol dengan kortikosteroid dan obat antikejang. °
## Malaria serebral
Eritrosit berparasit *P. falciparum* menempel di endotel lewat PfEMP-1 dan ICAM-1 sehingga menyumbat pembuluh kecil otak. Definisi WHO: koma ≥1 jam setelah kejang atau hipoglikemia diatasi, ada bentuk aseksual falciparum, dan tidak ada penyebab lain. Terapi artesunat IV. °
@p2
## Amuba
- **Naegleria:** trofozoit ameboid, **flagelata** dengan 2 flagel, dan kista. Di jaringan otak hanya trofozoit.
- **Acanthamoeba:** trofozoit dengan pseudopodia berduri (akantopodia) dan kista berdinding ganda keriput. Keduanya bisa ditemukan di jaringan.
## Toxoplasma
**Takizoit** membelah cepat (akut), **bradizoit** lambat di dalam kista jaringan (laten), **ookista** dari feses kucing.
## Taenia solium
- Makan **sistiserkus** dalam daging babi: menjadi cacing dewasa di usus (taeniasis).
- Menelan **telur:** larva menembus usus dan menyebar, termasuk ke otak (sistiserkosis). °
Manusia adalah hospes definitif, babi hospes perantara.
## Plasmodium
- **Falciparum:** eritrosit normal, cincin halus bisa ganda, bintik Maurer, gametosit pisang.
- **Vivax:** eritrosit membesar, bintik Schüffner, trofozoit ameboid.
- **Malariae:** bintik Ziemann, bentuk pita, skizon roset.
- **Ovale:** eritrosit membesar dan lonjong.
Siklus demam: falciparum, vivax, ovale sekitar 48 jam; malariae 72 jam.
@k1
## Menurut usia
- **<1 bulan:** S. agalactiae, E. coli, Listeria. Terapi ampisilin + sefotaksim.
- **1–23 bulan:** pneumokokus, meningokokus, H. influenzae. Vankomisin + sefalosporin generasi 3.
- **2–50 tahun:** meningokokus, pneumokokus. Vankomisin + sefalosporin generasi 3.
- **>50 tahun:** ditambah Listeria. Tambahkan ampisilin.
- **Trauma tembus, pascabedah, shunt:** Staphylococcus, Gram negatif termasuk Pseudomonas. Vankomisin + sefepim/seftazidim/meropenem.
## Bakteri
- **N. meningitidis:** diplokokus Gram (−), katalase dan oksidase (+), agar cokelat atau Thayer-Martin. Ruam petekie.
- **S. pneumoniae:** diplokokus Gram (+), α-hemolitik, sensitif optokin, larut empedu.
- **H. influenzae:** kokobasil Gram (−), butuh faktor X dan V, fenomena satelit.
- **M. tuberculosis:** tahan asam (Ziehl-Neelsen), tumbuh di Lowenstein-Jensen, TCM.
- **C. tetani:** batang Gram (+) dengan spora terminal, anaerob.
## Jamur
- **Cryptococcus:** ragi berkapsul, tinta India, Bird Seed Agar cokelat. Terapi amfoterisin B, flukonazol.
- **Candida:** ragi tanpa kapsul, germ tube (+) untuk C. albicans.
- **Histoplasma:** dimorfik, ragi kecil di dalam sel.
- **Coccidioides:** dimorfik, spherule berisi endospora.
## Virus
- **HSV-1:** lobus temporal, PCR, asiklovir.
- **Rabies:** bentuk peluru, gigitan anjing, hidrofobia. °
- **Polio:** lumpuh layuh asimetris, menyerang kornu anterior. °
- **JE:** nyamuk Culex, reservoir babi dan burung air.
## Uji pembeda cepat
Katalase: Staphylococcus (+), Streptococcus (−). Koagulase: S. aureus (+). Oksidase: Neisseria (+).
'''
import sys;sys.path.insert(0,H)
K=json.loads(re.search(r'const KISI=(.*);\n',open(H+'/../kisi.js',encoding='utf-8').read()).group(1))
C={}
for blok in T.strip().split('\n@'):
    a=blok.lstrip('@').split('\n');C[a[0].strip()]=[x.strip().replace('*P. falciparum*','P. falciparum') for x in a[1:] if x.strip()]
assert list(C)==[k['id'] for k in K],set(k['id'] for k in K)^set(C)
for i,L in C.items():
    for x in L:assert x.count('**')%2==0,(i,x)
open(H+'/../catatan.js','w',encoding='utf-8').write('/* dibuat oleh tools/build_catatan.py, jangan diedit langsung */\nconst CATATAN='+json.dumps(C,ensure_ascii=False)+';\n')
print(len(C),'submateri',sum(len(' '.join(v).split()) for v in C.values()),'kata',sum(x.endswith('°') for v in C.values() for x in v),'baris umum')
