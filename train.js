/* Latihan nalar klinis — setiap butir disalin dari tabel pembanding yang benar-benar
   tercetak di slide atau buku panduan. Jangan tambah butir tanpa sumbernya. */
const TRAIN=[
{id:'t1',n:'Ensefalitis vs meningitis viral',ref:'Virus penyebab infeksi sistem saraf',
 sides:['Ensefalitis','Meningitis viral','Keduanya'],
 items:[
 ['Inflamasi di parenkim otak',0],['Inflamasi di meninges',1],
 ['Demam dan nyeri kepala',2],
 ['Kaku kuduk sangat khas',1],['Kaku kuduk tidak dominan',0],
 ['Perubahan status mental khas dan berat',0],['Perubahan status mental minimal',1],
 ['Kejang sering terjadi',0],['Kejang jarang terjadi',1],
 ['Ada defisit neurologis fokal berupa paresis dan CN palsy',0],
 ['EEG dan pencitraan normal',1],
 ['Ciri kunci: disfungsi otak',0],['Ciri kunci: iritasi meningeal',1]]},

{id:'t2',n:'Poliomielitis vs Guillain-Barre',ref:'Virus penyebab infeksi sistem saraf',
 sides:['Poliomielitis','Guillain-Barre'],
 items:[
 ['Disebabkan Poliovirus, Enterovirus RNA positif',0],
 ['Autoimun pascainfeksi Campylobacter jejuni, CMV, EBV, influenza',1],
 ['Menular secara fekal-oral',0],['Tidak menular',1],
 ['Pola kelemahan asimetris',0],['Pola kelemahan simetris',1],
 ['Flasid tanpa gangguan sensorik',0],['Flasid disertai gangguan sensorik',1],
 ['Bisa menetap dengan atrofi otot',0],['Umumnya pulih',1],
 ['Terapi utama suportif',0],['Terapi utama IVIG atau plasmaferesis',1],
 ['Dicegah dengan vaksin OPV atau IPV',0],['Belum ada vaksinnya',1]]},

{id:'t3',n:'Rabies vs tetanus vs polio',ref:'Virus penyebab infeksi sistem saraf',
 sides:['Rabies','Tetanus','Polio'],
 items:[
 ['Lyssavirus, RNA negatif',0],['Clostridium tetani, bakteri anaerob',1],['Enterovirus, RNA positif',2],
 ['Sumber infeksi gigitan hewan',0],['Sumber infeksi luka kotor dan tanah',1],['Sumber infeksi fekal-oral antarmanusia',2],
 ['Tidak menular antarmanusia',1],
 ['Target utama neuron motorik spinal',2],['Mencapai SSP secara retrograde',0],['Bekerja lewat tetanospasmin',1],
 ['Masa inkubasi hari sampai bulan',0],['Masa inkubasi 3 sampai 21 hari',1],['Masa inkubasi 7 sampai 14 hari',2],
 ['Gejala awal nyeri atau parestesia di bekas gigitan',0],['Gejala awal kaku rahang',1],['Gejala awal demam ringan',2],
 ['Kelumpuhan spastik',1],['Kelumpuhan flasid',2],['Kelumpuhan fluktuatif lalu paralitik',0],
 ['Hidrofobia dan aerofobia',0],['Trismus dan risus sardonicus',1],['Kelumpuhan asimetris',2],
 ['Dicegah dengan vaksin ditambah RIG',0],['Dicegah dengan toksoid',1]]},

{id:'t4',n:'HSV-1 vs HSV-2',ref:'Virus penyebab infeksi sistem saraf',
 sides:['HSV-1','HSV-2'],
 items:[
 ['Lokasi utama orofaring',0],['Lokasi utama genital',1],
 ['Lesi oral',0],['Lesi genital',1],
 ['Transmisi droplet',0],['Transmisi kontak dan seksual',1],
 ['Menyebabkan 80% ensefalitis herpes',0],['Menyebabkan 10% ensefalitis herpes',1],
 ['Area otak tersering di lobus temporal',0],['Area otak difus atau menyebar',1],
 ['Dikaitkan dengan meningitis dan herpes neonatal',1],
 ['Herpes gingivostomatitis dan herpes labialis',0]]},

{id:'t5',n:'Jalur sensorik DRG vs jalur motorik NMJ',ref:'Virus penyebab infeksi sistem saraf',
 sides:['Jalur sensorik DRG','Jalur motorik NMJ'],
 items:[
 ['Masuk lewat kulit atau mukosa',0],['Masuk lewat otot',1],
 ['Sasarannya neuron sensorik di ganglion dorsalis atau trigeminal',0],
 ['Sasarannya neuron motorik anterior horn menuju NMJ',1],
 ['Mengalami latensi',0],['Tidak mengalami latensi',1],
 ['Contohnya HSV, VZV, PRV',0],['Contohnya rabies dan polio',1],
 ['Manifestasinya lesi kulit dan nyeri dermatom',0],
 ['Manifestasinya ensefalitis rabies dan paralisis flaksid',1]]},

{id:'t6',n:'Naegleria vs Acanthamoeba',ref:'Parasit penyebab infeksi saraf',
 sides:['Naegleria fowleri','Acanthamoeba'],
 items:[
 ['Punya stadium flagelata',0],['Tidak punya stadium flagelata',1],
 ['Pseudopodium tunggal ke satu arah dengan gerakan cepat',0],
 ['Pseudopodium serentak ke beberapa arah, lebih lebar, gerakan sangat lambat',1],
 ['Masuk lewat hidung menembus lamina kribrosa dan nervus olfaktorius',0],
 ['Masuk lewat traktus respiratorius bawah atau kulit berulserasi lalu hematogen',1],
 ['Menyebabkan PAM yang akut dan fulminan',0],
 ['Menyebabkan GAE yang subakut sampai kronik',1],
 ['Kista berdinding double layer licin setebal satu mikron',0],
 ['Kista berdinding rangkap dengan lapisan luar berkerut',1],
 ['Kista berukuran 7 sampai 10 mikron',0],['Kista berukuran sekitar 20 mikron',1],
 ['Khas didahului riwayat berenang di air alami atau kolam renang',0],
 ['Umumnya menyerang penderita imunodefisiensi',1]]},

{id:'t7',n:'Manitol vs glukokortikoid pada edema otak',ref:'Peningkatan TIK dan herniasi batang otak',
 sides:['Manitol','Glukokortikoid'],
 items:[
 ['Untuk edema sitotoksik',0],['Untuk edema vasogenik',1],
 ['Butuh fungsi ginjal yang baik, ureum dan kreatinin dicek',0],
 ['Efek diuresisnya dapat menyebabkan dehidrasi',0],
 ['Jangan diberikan melebihi 3 hari dan hindari drip kontinyu',0],
 ['Efektif pada edema yang menyertai tumor, meningitis, dan lesi otak lain',1],
 ['Dosis awal 10 mg IV lalu 4 mg tiap 6 jam',1]]},

{id:'t8',n:'Kesadaran kuantitatif vs kualitatif',ref:'Buku panduan, ceklist pemeriksaan kesadaran pada psikiatri',
 sides:['Kuantitatif','Kualitatif'],
 items:[
 ['Dinilai dengan respon verbal, lalu respon nyeri bila tidak ada respon verbal',0],
 ['Menentukan komposmentis, apatis, somnolen, sopor, atau koma',0],
 ['Menilai kejernihan sensorium',1],
 ['Menilai atensi atau perhatian',1],
 ['Menilai orientasi',1],
 ['Menilai fluktuasi kesadaran',1],
 ['Bila hasilnya sopor atau koma, segera cek GCS dan tanda vital',0]]},

{id:'t9',n:'Nocardia vs Actinomyces',ref:'Petunjuk praktikum identifikasi mikroorganisme',
 sides:['Nocardia','Actinomyces'],
 items:[
 ['Bersifat aerob',0],['Bersifat anaerob fakultatif atau obligat',1],
 ['Partially acid-fast karena mycolic acid',0],['Non-acid-fast',1],
 ['Sering menyebabkan abses otak multipel',0],['Jarang menyebabkan abses otak dan berjalan kronik',1],
 ['Host utamanya penderita imunokompromais',0],['Mengenai orang sehat atau dengan gangguan dental',1],
 ['Menyebar secara hematogen dari paru',0],['Menyebar langsung dari rongga mulut',1],
 ['Diterapi sulfonamid atau TMP-SMX',0],['Diterapi penisilin G jangka panjang',1],
 ['Pusnya mengandung sulfur granules',1]]},

{id:'t10',n:'Patrick vs kontra-Patrick',ref:'Buku panduan, ceklist pemeriksaan Patrick dan kontrapatrick',
 warn:'Buku panduan menuliskan Patrick dengan rotasi INTERNAL dan kontra-Patrick dengan rotasi EKSTERNAL. Urutan ini terbalik dibanding definisi FABER yang lazim dipakai di literatur. Latihan ini mengikuti buku panduan apa adanya; konfirmasikan ke instruktur.',
 sides:['Patrick','Kontra-Patrick','Keduanya'],
 items:[
 ['Fleksi sendi lutut, abduksi, dan rotasi internal',0],
 ['Fleksi sendi lutut, abduksi, dan rotasi eksternal',1],
 ['Satu tangan menahan SIAS, tangan lain menekan lutut yang sedang fleksi',2],
 ['Nilai ada tidaknya nyeri dan lokasinya, bandingkan tungkai kanan dan kiri',2]]}
];
