# Bank soal "Recall UAM 3.3" untuk MEDLEARN.
# Sumber satu-satunya untuk stem/topik: Drive "UAM 3.3.pdf" (catatan recall angkatan sebelumnya, 23 hlm).
# asal: 'asli'     = stem dan semua opsi tercatat di recall
#       'sebagian' = stem asli, sebagian opsi tercatat; opsi yang hilang dilengkapi (ditandai di catatan)
#       'disusun'  = recall hanya mencatat topik/pertanyaan + jawaban; stem dan opsi disusun ulang
# lapor: berapa entri mahasiswa di dokumen yang menyebut soal/topik ini
# dasar: rujukan kunci ke slide kuliah (nama materi MEDLEARN) atau "pengetahuan standar" bila slide tidak memuatnya
import json, sys

Q = []
def q(id, m, asal, lapor, stem, opts, ans, why, whyNot, concept, diff, cat, dasar, recall='', koreksi='', catatan=''):
    assert len(opts) == 5 and len(whyNot) == 5, id
    assert 0 <= ans < 5 and whyNot[ans] == '', id
    assert len(set(opts)) == 5, id
    Q.append(dict(id='uam-'+id, m=m, uam=True, asal=asal, lapor=lapor, stem=stem, opts=opts, ans=ans, why=why,
                  whyNot=whyNot, concept=concept, diff=diff, cat=cat, ref=dasar, recall=recall, koreksi=koreksi,
                  catatan=catatan, enrich='', status='recall'))

# ---------------- NEUROLOGI: TIK, CPP ----------------
q('01','saraf-tik','asli',3,
 'Seorang pria 60 tahun dibawa keluarga ke IGD dengan penurunan kesadaran mendadak. Sebelumnya pasien nyeri kepala dan muntah. GCS E2M4V2, lateralisasi ke kiri. TD 220/120 mmHg, suhu 36,7 °C, nadi 76x/menit, RR 22x/menit. CT scan kepala: perdarahan otak. Untuk menjaga aliran darah otak atau CPP yang optimal, kondisi ideal yang diharapkan adalah …',
 ['MAP yang optimal dan TIK yang rendah','MAP yang rendah dan TIK yang tinggi','MAP yang optimal dan TIK yang tinggi','MAP yang rendah dan TIK yang rendah','MAP yang tinggi dan TIK yang tinggi'],0,
 'CPP = MAP − TIK. Aliran darah otak terjaga bila MAP cukup (tidak terlalu rendah, tidak dibiarkan sangat tinggi) dan TIK serendah mungkin, sehingga selisihnya optimal.',
 ['','MAP rendah dan TIK tinggi sama-sama mengecilkan CPP, jadi ini kondisi terburuk.','TIK tinggi mengurangi CPP walaupun MAP sudah optimal.','MAP yang rendah menurunkan CPP dan memperberat iskemia.','MAP sangat tinggi menambah risiko perdarahan meluas dan TIK tinggi tetap menekan CPP.'],
 'CPP = MAP − TIK','sedang','klinis','Slide TIK (saraf-tik): CPP = MAP − ICP; ADO butuh MAP optimal dan TIK rendah',
 recall='MAP optimal dan TIK rendah')
q('02','saraf-tik','asli',2,
 'Pasien yang sama (pria 60 tahun, perdarahan otak, GCS E2M4V2). Dokter neurologi menginstruksikan untuk menurunkan TIK agar CPP terjaga. Definisi CPP adalah …',
 ['Selisih mean arterial pressure dengan TIK (MAP − TIK)','Selisih TIK dengan MAP (TIK − MAP)','Dua kali diastole dibagi satu sistole','MAP dibagi TIK','TIK dibagi MAP'],0,
 'Tekanan perfusi serebral adalah tekanan pendorong darah ke otak: tekanan arteri rata-rata dikurangi tekanan yang melawannya di dalam kranium, yaitu TIK.',
 ['','Urutannya terbalik; hasilnya negatif pada keadaan normal.','Itu mirip komponen rumus MAP (2 diastole + 1 sistole, dibagi 3), bukan CPP.','CPP adalah selisih, bukan rasio.','CPP adalah selisih, bukan rasio, dan urutannya juga terbalik.'],
 'Definisi CPP','mudah','konsep','Slide TIK (saraf-tik): CPP merupakan selisih MAP dengan TIK',
 recall='CPP = MAP − TIK')
q('03','saraf-tik','asli',2,
 'Pasien pria 60 tahun dengan perdarahan otak (GCS E2M4V2, TD 220/120 mmHg). Isi dari kranium yang normal adalah …',
 ['Jaringan otak, medula spinalis, kulit kepala','Jaringan otak, LCS, dan darah baik di luar maupun di dalam pembuluh darah','Jaringan otak, LCS, dan darah dalam pembuluh darah','Jaringan otak, vena, sinus sigmoid dan transversus','Jaringan otak dan arteri'],2,
 'Doktrin Monro-Kellie: isi kranium normal adalah otak, LCS, dan darah di dalam pembuluh darah. Darah di luar pembuluh (hematoma) adalah massa tambahan yang menaikkan TIK, bukan isi normal.',
 ['Medula spinalis dan kulit kepala bukan isi rongga kranium.','Darah di luar pembuluh darah adalah perdarahan, yaitu kondisi patologis.','','Vena dan sinus hanya bagian dari kompartemen darah; LCS tidak disebut.','Tidak menyebut LCS dan vena.'],
 'Isi kranium (Monro-Kellie)','mudah','konsep','Slide TIK (saraf-tik), slide 2: isi cranium = otak, LCS, darah dalam pembuluh darah',
 recall='Ada yang menulis "pembuluh darah, LCS, darah di pembuluh darah otak"')
q('04','pa-ssp1','disusun',1,
 'Seorang pasien dengan space occupying lesion (SOL) intrakranial mengalami peningkatan TIK yang terus memburuk. Komplikasi terburuk yang paling ditakutkan dari keadaan ini adalah …',
 ['Herniasi otak','Hidrosefalus komunikans ringan','Nyeri kepala kronik','Kejang fokal tunggal','Papiledema'],0,
 'Bila kenaikan volume melebihi batas kompensasi, jaringan otak terdorong melewati sekat (falks, tentorium, foramen magnum). Herniasi tonsilar menekan pusat napas di batang otak sehingga fatal.',
 ['','Hidrosefalus bisa menyertai, tetapi bukan komplikasi paling fatal.','Nyeri kepala adalah gejala, bukan komplikasi terburuk.','Kejang dapat terjadi, tetapi tidak seberat herniasi.','Papiledema adalah tanda peningkatan TIK, bukan komplikasi terminal.'],
 'Komplikasi SOL','mudah','mekanisme','Slide PA SSP (pa-ssp1): komplikasi TIK meninggi, herniasi otak, edema, hidrosefalus; herniasi tonsilaris menekan pusat respirasi',
 recall='Herniasi otak')

# ---------------- NEUROLOGI: MOTORIK, UMN/LMN, KRANIAL ----------------
q('05','saraf-motorik','asli',4,
 'Laki-laki 21 tahun jatuh dari ketinggian 5 meter saat membetulkan atap. Nyeri pinggang (+), kedua kaki terasa berat (+). Dokter IGD ingin membedakan apakah lesinya UMN atau LMN. Perbedaan lesi UMN dan LMN adalah …',
 ['Lesi UMN spastik (refleks fisiologis meningkat, patologis +, klonus +); lesi LMN flaksid (refleks fisiologis menurun, atrofi, tanpa refleks patologis maupun klonus)','Lesi UMN atrofi, lesi LMN disuse atrophy','Lesi UMN terjadi pada saraf tepi, lesi LMN pada saraf pusat','Lesi UMN tidak terdapat refleks patologis, lesi LMN terdapat refleks patologis','Refleks fisiologis menurun pada lesi UMN dan meningkat pada lesi LMN'],0,
 'UMN menghambat refleks segmental; bila terputus, refleks lepas kendali sehingga tonus dan refleks meningkat, muncul Babinski dan klonus. LMN adalah jalur akhir ke otot; bila rusak, otot kehilangan persarafan sehingga lumpuh lemas dan atrofi.',
 ['','Atrofi nyata adalah ciri LMN; pada UMN yang terjadi paling-paling disuse atrophy ringan.','Terbalik: UMN di SSP, LMN dari kornu anterior ke saraf tepi.','Terbalik: refleks patologis adalah ciri UMN.','Terbalik: refleks fisiologis meningkat pada UMN dan menurun pada LMN.'],
 'UMN vs LMN','mudah','konsep','Slide motorik (saraf-motorik) dan skill lab refleks; ciri spastik vs flaksid',
 recall='Pilihan a')
q('06','saraf-motorik','disusun',3,
 'Batas antara upper motor neuron (UMN) dan lower motor neuron (LMN) untuk sistem motorik spinal adalah …',
 ['Kornu anterior medula spinalis','Kornu posterior medula spinalis','Kapsula interna','Ganglion radiks dorsalis','Neuromuscular junction'],0,
 'Dari korteks sampai kornu anterior medula spinalis disebut UMN; dari sel kornu anterior, akar ventral, saraf tepi sampai otot disebut LMN. Karena itu polio yang menyerang kornu anterior memberi gambaran LMN.',
 ['','Kornu posterior adalah jalur sensorik.','Kapsula interna masih bagian UMN (traktus kortikospinal).','Ganglion radiks dorsalis berisi neuron sensorik.','NMJ adalah ujung LMN, bukan batasnya dengan UMN.'],
 'Batas UMN–LMN spinal','mudah','konsep','Slide sistem saraf pusat (saraf-motorik): batas UMN dan LMN adalah kornu anterior medula spinalis',
 recall='Kornu anterior medula spinalis', koreksi='Satu catatan recall menulis "UMN itu kalau gangguan saraf simpatiknya lebih terasa". Itu tidak tepat; UMN/LMN adalah jalur motorik somatik, bukan simpatik.')
q('07','saraf-kranial','asli',4,
 'Laki-laki 55 tahun datang dengan wajah perot ke kiri, bicara pelo, dan lidah deviasi ke kanan sejak dua hari. Dokter ingin mengetahui apakah lesi nervus kranialisnya sentral atau perifer (UMN atau LMN). Batas antara lesi UMN dan LMN untuk nn. kraniales adalah …',
 ['Ganglia basalis','Korteks serebri','Serebelum','Talamus','Nukleus nn. kraniales di batang otak'],4,
 'Untuk saraf kranial, sel motorik "LMN" berada di nukleus nervus kranialis di batang otak. Lesi di atas nukleus (korteks, kapsula interna, traktus kortikobulbar) adalah UMN; lesi di nukleus atau serabut sarafnya adalah LMN.',
 ['Ganglia basalis adalah sistem ekstrapiramidal, bukan batas UMN–LMN.','Korteks adalah asal UMN, bukan batasnya.','Serebelum mengatur koordinasi, bukan batas UMN–LMN.','Talamus adalah stasiun relai sensorik.',''],
 'Batas UMN–LMN kranial','sedang','klinis','Slide saraf kranial (saraf-kranial): nukleus nervus kranialis di batang otak',
 recall='Nukleus nn. kraniales di batang otak')
q('08','saraf-motorik','asli',2,
 'Laki-laki 67 tahun mendadak lemah anggota gerak kiri sejak 2 jam. Dokter IGD menyebut pasien terkena stroke di otak kanan. Jaras motorik dimulai dari area motorik korteks serebri lalu ke traktus piramidalis. Area korteks motorik primer adalah …',
 ['Girus postsentral','Girus presentral','Girus temporalis inferior','Sulkus kalkarina','Girus temporalis superior'],1,
 'Korteks motorik primer (area 4 Brodmann) ada di girus presentralis lobus frontal. Girus postsentralis adalah korteks sensorik primer.',
 ['Girus postsentral adalah korteks somatosensorik primer.','','Girus temporalis inferior berperan dalam pengenalan visual.','Sulkus kalkarina adalah korteks visual primer.','Girus temporalis superior memuat korteks auditorik.'],
 'Korteks motorik primer','mudah','konsep','Slide motorik (saraf-motorik): serabut kortikospinal sebagian besar dari girus presentralis',
 recall='Girus presentral (motorik); girus postsentral (sensorik)')
q('09','saraf-kranial','disusun',2,
 'Nervus kranialis yang menggerakkan bola mata adalah …',
 ['N. III (okulomotorius), N. IV (troklearis), N. VI (abdusens)','N. II, N. III, N. IV','N. III, N. V, N. VII','N. IV, N. VI, N. VIII','N. II, N. V, N. VI'],0,
 'Otot ekstraokular dipersarafi N. III (sebagian besar otot), N. IV (obliquus superior), dan N. VI (rektus lateralis).',
 ['','N. II adalah saraf sensorik penglihatan, bukan penggerak.','N. V dan N. VII tidak menggerakkan bola mata.','N. VIII adalah saraf pendengaran dan keseimbangan.','N. II dan N. V tidak menggerakkan bola mata.'],
 'Saraf penggerak bola mata','mudah','konsep','Slide saraf kranial (saraf-kranial), tabel 2: N. IV obliquus superior, N. VI rektus lateralis',
 recall='N. okulomotorius, troklearis, abdusens')
q('10','saraf-kranial','disusun',2,
 'Nervus kranialis dengan jaras terpanjang yang mempersarafi berbagai organ dalam seperti jantung dan paru-paru adalah …',
 ['N. vagus (X)','N. glosofaringeus (IX)','N. aksesorius (XI)','N. frenikus','N. hipoglosus (XII)'],0,
 'N. vagus keluar dari medula oblongata lewat foramen jugulare lalu berjalan sampai toraks dan abdomen, membawa persarafan parasimpatis ke jantung, paru, dan saluran cerna.',
 ['','N. IX mempersarafi faring dan sepertiga posterior lidah, tidak sampai jantung.','N. XI mempersarafi sternokleidomastoideus dan trapezius.','N. frenikus adalah saraf spinal (C3–C5), bukan nervus kranialis.','N. XII mempersarafi otot lidah.'],
 'Nervus vagus','mudah','konsep','Pengetahuan anatomi standar (slide saraf kranial memuat jalur N. X lewat foramen jugulare)',
 recall='Nervus vagus')
q('11','saraf-motorik','disusun',1,
 'Seorang bayi mengalami kelemahan dan kelumpuhan bahu-lengan atas setelah persalinan sulit karena ibunya memiliki panggul sempit. Diagnosis yang paling mungkin adalah …',
 ["Erb's palsy",
  "Klumpke's palsy",'Bell\'s palsy','Palsi serebral','Palsi nervus radialis'],0,
 'Tarikan berlebihan pada leher-bahu saat persalinan mencederai pleksus brakialis bagian atas (pars supraklavikularis, C5–C6) sehingga otot singulum superior lumpuh dan lengan sulit diangkat.',
 ['','Klumpke mengenai pleksus bawah (C8–T1) dengan gangguan otot kecil tangan.','Bell\'s palsy adalah kelumpuhan N. VII perifer di wajah.','Palsi serebral adalah lesi otak, tidak terbatas pada bahu-lengan.','Palsi radialis memberi wrist drop, bukan kelemahan bahu.'],
 "Erb's palsy",'sedang','klinis','Slide pleksus (saraf-motorik): cedera pars supraklavikularis = Erb\'s palsy, dapat terjadi saat persalinan',
 recall="Erb's palsy")

# ---------------- MBO ----------------
q('12','saraf-mbo','asli',2,
 'Perempuan 65 tahun dirawat di ICU karena stroke hemoragik selama 30 hari dalam keadaan koma, tidak berespons terhadap rangsang apa pun, dan bergantung pada ventilator. Tim ICU berencana memeriksa refleks batang otak. Refleks yang dipakai dalam tes mati batang otak (MBO) adalah …',
 ['Refleks fisiologis, refleks patologis Babinski, Gonda, dan Oppenheim','Jaw reflex, Hoffman-Trommer, dan gag reflex','Refleks kornea, Chaddock, Oppenheim, dan Hoffman-Trommer','Refleks okulovestibular, kornea, dan biseps-triseps','Refleks pupil, kornea, okulosefalik, okulovestibular, dan gag reflex'],4,
 'Tes MBO menilai refleks yang pusatnya di batang otak: pupil (N II–III, mesensefalon), kornea (N V–VII, pons), okulosefalik dan okulovestibular (N III, VI, VIII), serta muntah/gag (N IX–X, medula).',
 ['Refleks fisiologis dan patologis tungkai berpusat di medula spinalis.','Hoffman-Trommer adalah refleks patologis ekstremitas, bukan refleks batang otak.','Chaddock, Oppenheim, dan Hoffman-Trommer adalah refleks patologis ekstremitas.','Biseps-triseps adalah refleks spinal.',''],
 'Refleks tes MBO','sedang','klinis','Slide MBO (saraf-mbo): tabel tes fungsi batang otak',
 recall='Pilihan e')

# ---------------- STROKE & RADIOLOGI ----------------
q('13','saraf-stroke','asli',1,
 'Onset pada penyakit serebrovaskular (stroke) bersifat …',
 ['Kronis','Progresif','Kronis dan progresif','Pelan-pelan','Mendadak'],4,
 'Definisi stroke menekankan defisit neurologis fokal yang timbul mendadak akibat gangguan peredaran darah otak.',
 ['Kronis lebih sesuai untuk proses degeneratif atau tumor.','Progresif perlahan khas tumor atau penyakit degeneratif.','Kronis-progresif mengarah ke SOL atau demensia.','Onset pelan-pelan bukan ciri stroke.',''],
 'Onset stroke','mudah','konsep','Slide stroke (saraf-stroke): definisi WHO, defisit neurologis yang timbul mendadak',
 recall='(jawaban tidak dicatat)')
q('14','rad-cns','disusun',3,
 'Pasien dengan stroke hemoragik akibat perdarahan intraserebral menjalani CT scan kepala tanpa kontras pada fase akut. Gambaran yang diharapkan pada lesi perdarahan adalah …',
 ['Area hiperdens (putih/terang), dapat disertai edema dan midline shift','Area hipodens (gelap) sesuai teritori vaskular','Gambaran normal pada jam-jam pertama','Lesi ring-enhancing dengan edema perifokal','Hilangnya batas substansia grisea–alba dan sulkus mendangkal'],0,
 'Darah segar memiliki densitas lebih tinggi daripada jaringan otak sehingga tampak hiperdens. Sebaliknya infark tampak hipodens dan sering masih normal pada jam-jam awal.',
 ['','Hipodens sesuai teritori vaskular adalah gambaran infark (stroke iskemik).','CT normal pada jam awal adalah ciri stroke iskemik, bukan perdarahan.','Ring-enhancing dengan kontras khas abses atau tumor.','Hilangnya batas grisea–alba dan efacement sulkus adalah tanda dini infark.'],
 'CT perdarahan intraserebral','mudah','klinis','Pengetahuan radiologi standar; topik slide radiologi CNS (rad-cns)',
 recall='Hemoragik: hiperdens; iskemik: hipodens / awal bisa normal')
q('15','pa-ssp2','disusun',1,
 'Pasien trauma kepala sempat pingsan, lalu sadar kembali beberapa saat, kemudian kesadarannya menurun lagi. Fenomena ini dan jenis perdarahan yang paling khas adalah …',
 ['Lucid interval pada perdarahan epidural','Lucid interval pada perdarahan subaraknoid','Konkusio pada perdarahan subdural kronik','Lucid interval pada perdarahan intraserebral hipertensif','Koma akibat herniasi pada perdarahan intraventrikel'],0,
 'Perdarahan epidural biasanya karena robeknya a. meningea media (sering bersama fraktur temporal). Setelah pingsan singkat, pasien sadar (lucid interval) sementara hematoma arteri terus membesar, lalu jatuh koma.',
 ['','PSA khas nyeri kepala hebat mendadak ("worst headache"), bukan lucid interval.','Subdural kronik berjalan perlahan dalam hari sampai minggu.','PIS hipertensif tidak didahului trauma dan tidak khas lucid interval.','Perdarahan intraventrikel tidak khas lucid interval.'],
 'Lucid interval','mudah','klinis','Slide PA SSP (pa-ssp2): perdarahan epidural a. meningea media, pingsan–lucid interval–koma',
 recall='Lucid interval, perdarahan epidural')

# ---------------- PATOLOGI ANATOMI / NEURODEGENERATIF / KONGENITAL ----------------
q('16','pa-ssp2','sebagian',3,
 'Tanda histopatologi demensia senilis/presenilis (penyakit Alzheimer) adalah …',
 ['Lewy bodies','Depigmentasi substansia nigra','Lipofusin','Neurofibrillary tangles','Negri bodies'],3,
 'Alzheimer secara mikroskopik ditandai neurofibrillary tangles, plak senilis (β-amiloid), Hirano bodies, dan deposisi amiloid di dinding pembuluh darah.',
 ['Lewy bodies khas penyakit Parkinson (dan demensia Lewy body).','Depigmentasi substansia nigra adalah gambaran makroskopik Parkinson.','Lipofusin adalah pigmen penuaan yang tidak khas untuk Alzheimer.','','Negri bodies khas rabies.'],
 'Histopatologi Alzheimer','sedang','konsep','Slide PA SSP (pa-ssp2), slide 32: NFT, Hirano bodies, deposisi amiloid',
 recall='Neurofibrillary tangles (opsi a–d tercatat)', catatan='Opsi e ditambahkan; recall hanya mencatat empat opsi.')
q('17','pa-ssp2','disusun',1,
 'Penyakit neurodegeneratif yang ditandai atrofi otak merata (difus) adalah …',
 ['Penyakit Alzheimer','Penyakit Parkinson','Chorea Huntington','Chorea minor Sydenham','Hemibalismus'],0,
 'Makroskopik Alzheimer berupa atrofi merata korteks sehingga sulkus melebar dan timbul hidrosefalus kompensatorik (ex vacuo).',
 ['','Parkinson mengenai substansia nigra secara selektif, bukan atrofi otak menyeluruh.','Huntington terutama atrofi nukleus kaudatus.','Sydenham adalah gangguan autoimun pascastreptokokus tanpa atrofi difus.','Hemibalismus karena lesi nukleus subtalamikus.'],
 'Atrofi difus Alzheimer','mudah','konsep','Slide PA SSP (pa-ssp2): Alzheimer makroskopik atrofi merata',
 recall='Pilihan tercatat hanya "Parkinson" dan "Alzheimer"')
q('18','saraf-movement','disusun',2,
 'Pada penyakit Parkinson, bagian otak yang terkena adalah …',
 ['Substansia nigra pars kompakta','Nukleus kaudatus','Nukleus subtalamikus','Serebelum','Girus presentralis'],0,
 'Parkinson disebabkan hilangnya neuron dopaminergik berpigmen di substansia nigra pars kompakta (tampak depigmentasi) dengan Lewy body α-sinuklein, sehingga dopamin di striatum menurun.',
 ['','Lesi nukleus kaudatus khas Huntington (chorea).','Lesi nukleus subtalamikus menimbulkan hemibalismus.','Lesi serebelum memberi ataksia dan tremor intensi.','Girus presentralis adalah korteks motorik primer (UMN).'],
 'Lesi Parkinson','mudah','konsep','Slide gerak (saraf-movement) dan PA SSP (pa-ssp2): substansia nigra pars kompakta',
 recall='Substansia nigra pars kompakta (depigmentasi)')
q('19','saraf-movement','disusun',1,
 'Seorang anak mengalami gerakan involunter yang cepat, tidak teratur, dan berpindah-pindah seperti menari. Diagnosis yang paling mungkin adalah …',
 ['Chorea minor (Sydenham)','Chorea Huntington','Hemibalismus','Tremor esensial','Distonia'],0,
 'Chorea Sydenham adalah gangguan gerak autoimun setelah infeksi Streptococcus beta hemolitikus grup A, paling banyak pada anak 5–15 tahun, dengan gerakan chorea yang tampak seperti menari.',
 ['','Huntington autosomal dominan dan umumnya timbul pada dekade keempat, bukan anak.','Hemibalismus berupa gerakan melempar satu sisi tubuh.','Tremor bersifat ritmis, bukan gerakan menari tak teratur.','Distonia berupa kontraksi menetap dengan postur abnormal.'],
 'Chorea Sydenham','mudah','klinis','Slide gerak (saraf-movement): chorea minor pascainfeksi streptokokus, usia 5–15 tahun',
 recall='Chorea minor / Sydenham')
q('20','pa-ssp1','disusun',3,
 'Lapisan penyusun meningens dari luar ke dalam adalah …',
 ['Duramater, arakhnoid, piamater','Piamater, arakhnoid, duramater','Periosteum, galea aponeurotika, duramater','Duramater, ependima, piamater','Arakhnoid, duramater, piamater'],0,
 'Meningens terdiri atas duramater (pakimeningens, tebal) di luar, lalu leptomeningens yaitu arakhnoid dan piamater yang melekat pada permukaan otak.',
 ['','Urutannya terbalik (dalam ke luar).','Periosteum dan galea adalah lapisan kulit kepala/tulang, bukan meningens.','Ependima melapisi ventrikel, bukan bagian meningens.','Urutan arakhnoid dan duramater tertukar.'],
 'Lapisan meningens','mudah','konsep','Slide PA SSP (pa-ssp1): selaput otak tiga lapis',
 recall='Duramater, arakhnoid, piamater')
q('21','pa-ssp1','disusun',1,
 'Kelainan kranium bifidum di mana yang menonjol keluar adalah selaput otak beserta jaringan otak disebut …',
 ['Meningokel','Meningoensefalokel','Meningomielokel','Spina bifida okulta','Anensefali'],1,
 'Pada kranium bifidum terjadi gangguan penutupan tulang tengkorak. Bila hanya selaput otak yang menonjol disebut meningokel; bila selaput dan jaringan otak ikut menonjol disebut meningoensefalokel.',
 ['Meningokel hanya berisi selaput otak (dan LCS).','','Meningomielokel adalah bentuk spina bifida berisi meningen dan medula spinalis.','Spina bifida okulta adalah celah vertebra tanpa penonjolan.','Anensefali adalah tidak terbentuknya sebagian besar otak dan tengkorak.'],
 'Kranium bifidum','sedang','konsep','Slide PA SSP (pa-ssp1): kranium bifidum, meningokel vs meningo-ensefalokel',
 recall='Meningen dan otak keluar')
q('22','pa-ssp1','disusun',2,
 'Pengertian spina bifida yang tepat adalah …',
 ['Gangguan penutupan arkus posterior (dorsal) vertebra sehingga terbentuk celah','Fraktur kompresi korpus vertebra pada bayi','Penyempitan kanalis spinalis bawaan','Pembesaran ventrikel akibat sumbatan LCS','Kegagalan penutupan tulang tengkorak'],0,
 'Spina bifida terjadi karena gangguan pembentukan vertebra saat perkembangan janin sehingga bagian dorsal (arkus posterior) tidak menutup. Bentuknya dari okulta (hanya celah) sampai meningokel dan meningomielokel.',
 ['','Fraktur adalah cedera, bukan kelainan kongenital penutupan.','Stenosis kanal bukan definisi spina bifida.','Itu definisi hidrosefalus.','Itu kranium bifidum, bukan spina bifida.'],
 'Spina bifida','mudah','konsep','Slide PA SSP (pa-ssp1): spina bifida, celah vertebra akibat gangguan pembentukan',
 recall='Dorsal vertebra tidak menutup sempurna')
q('23','pa-ssp2','disusun',1,
 'Tumor ganas primer otak hampir tidak pernah bermetastasis ke organ di luar SSP. Mekanisme yang paling sering diajarkan sebagai dasarnya adalah …',
 ['Otak tidak memiliki sistem pembuluh limfe seperti organ lain','Sel tumor otak tidak mampu membelah','Tumor otak selalu jinak','Sawar darah-otak menghancurkan semua sel tumor','Tumor otak tidak memiliki pembuluh darah'],0,
 'Jalur metastasis tersering keluar organ adalah limfogen dan hematogen. Parenkim otak tidak punya jaringan limfe klasik, dan pasien biasanya meninggal karena efek massa lokal sebelum metastasis jauh sempat terjadi.',
 ['','Sel tumor ganas jelas membelah aktif.','Banyak tumor otak primer yang ganas (misalnya glioblastoma).','Sawar darah-otak tidak menghancurkan sel tumor.','Tumor otak ganas justru kaya pembuluh darah (neovaskularisasi).'],
 'Metastasis tumor otak','sedang','mekanisme','Jawaban recall; tidak ditemukan di slide PA. Catatan: riset baru menemukan pembuluh limfatik meningeal, tetapi jawaban ujian mengikuti konsep klasik',
 recall='Tidak ada pembuluh limfe')

# ---------------- PATOLOGI KLINIK: LCS ----------------
q('24','pk-lcs','asli',4,
 'Pemeriksaan analisis cairan serebrospinal dapat menggunakan beberapa tabung. Tabung kedua digunakan untuk pemeriksaan …',
 ['Kimia klinik','Serologi','Hematologi','Mikrobiologi','Imunologi'],3,
 'Pada penampungan tiga tabung: tabung 1 untuk kimia klinik dan serologi, tabung 2 untuk mikrobiologi (harus paling steril), dan tabung 3 untuk hematologi (hitung sel, paling sedikit kontaminasi darah traumatik).',
 ['Kimia klinik memakai tabung pertama.','Serologi memakai tabung pertama.','Hematologi memakai tabung ketiga.','','Imunologi tidak diberi tabung khusus pada skema tiga tabung di kuliah.'],
 'Urutan tabung LCS','mudah','konsep','Slide analisis LCS (pk-lcs) dan kuliah mikrobiologi: tabung 2 untuk mikrobiologi',
 recall='Mikrobiologi')
q('25','pk-lcs','asli',4,
 'Laki-laki 30 tahun dibawa ke IGD tidak sadar setelah kecelakaan lalu lintas. MSCT kepala polos menunjukkan perdarahan subaraknoid. Bila dilakukan pungsi lumbal, kemungkinan LCS yang didapat berwarna …',
 ['Abu-abu','Keruh','Putih','Merah','Xantokrom'],3,
 'Pada fase akut perdarahan subaraknoid, eritrosit tercampur di LCS sehingga cairan merah dan konsentrasinya sama pada semua tabung. Xantokromia (kuning) baru muncul setelah eritrosit lisis, kira-kira lebih dari 8–12 jam.',
 ['Abu-abu tidak khas perdarahan.','Keruh khas pleositosis atau infeksi bakteri.','LCS normal jernih, bukan putih.','','Xantokrom muncul setelah >8–12 jam; kasus ini akut setelah kecelakaan.'],
 'Warna LCS pada PSA','sedang','klinis','Slide analisis LCS (pk-lcs), hlm. 20: tabel PSA vs trauma pungsi, xantokromia >8–12 jam',
 recall='Merah', catatan='Jebakan: bila soal menyebut kejadian sudah lebih dari 12 jam, jawabannya bisa bergeser ke xantokrom.')
q('26','pk-lcs','disusun',1,
 'Analisis LCS sebaiknya dikerjakan segera setelah pengambilan. Bila terpaksa ditunda, spesimen untuk hitung jenis sel sebaiknya disimpan pada suhu …',
 ['2–8 °C','−15 sampai −30 °C','19–26 °C','37 °C di inkubator','56 °C'],0,
 'Kuliah membedakan suhu simpan menurut pemeriksaan: hitung sel dan serologi 2–8 °C; kimia dan imunologi −15 sampai −30 °C; mikrobiologi suhu ruang 19–26 °C.',
 ['','Suhu beku untuk kimia dan imunologi; sel akan rusak.','Suhu ruang dipakai untuk mikrobiologi.','37 °C mempercepat lisis sel.','56 °C merusak sel dan protein.'],
 'Penyimpanan LCS','sedang','konsep','Slide analisis LCS (pk-lcs): penanganan spesimen bila ditunda >1 jam',
 recall='2–8 °C')
q('27','saraf-infeksi','asli',2,
 'Pasien dibawa keluarga karena bicara ngelantur, demam, dan nyeri kepala. Kesadaran sopor, kaku kuduk (+), motorik lateralisasi ke kanan. Riwayat berat badan turun dalam 6 bulan dan keringat malam (+). Pasien sedang menjalani pengobatan batuk lama. Pemeriksaan penunjang yang tepat untuk menegakkan diagnosis adalah …',
 ['Elektroensefalografi (EEG)','Pungsi lumbal','Foto rontgen kepala','Pemeriksaan … (teks opsi terpotong di recall)','Elektromiografi (EMG)'],1,
 'Gambaran mengarah ke meningitis tuberkulosis (kaku kuduk, riwayat TB paru). Diagnosis ditegakkan dari analisis LCS: limfosit dominan, protein naik, glukosa sangat rendah, dan pemeriksaan mikrobiologi M. tuberculosis.',
 ['EEG menilai aktivitas listrik otak, tidak menegakkan meningitis.','','Foto kepala tidak menilai infeksi meningen.','Teks opsi tidak lengkap di catatan recall.','EMG menilai otot dan saraf tepi.'],
 'Diagnosis meningitis TB','sedang','klinis','Slide LCS (pk-lcs, mikro-bakteri): tabel LCS meningitis TB',
 recall='Lumbal punksi', catatan='Dalam praktik, adanya lateralisasi dan penurunan kesadaran membuat CT kepala dikerjakan dulu sebelum pungsi lumbal untuk menyingkirkan risiko herniasi. Di soal ini CT tidak ada di pilihan.')

# ---------------- MIKROBIOLOGI ----------------
q('28','mikro-virus','disusun',2,
 'Lesi vesikel akibat infeksi virus herpes dikerok dan diperiksa, ditemukan multinucleated giant cells. Pemeriksaan yang dimaksud adalah …',
 ['Tzanck smear','Pengecatan Gram','Pengecatan tinta India','Pemeriksaan KOH','Pengecatan Ziehl-Neelsen'],0,
 'Tzanck smear adalah kerokan dasar vesikel yang diwarnai (Giemsa/Wright); infeksi HSV dan VZV menimbulkan sel raksasa berinti banyak. Pemeriksaan ini tidak bisa membedakan HSV dari VZV.',
 ['','Gram untuk bakteri.','Tinta India untuk kapsul Cryptococcus.','KOH untuk elemen jamur.','Ziehl-Neelsen untuk basil tahan asam.'],
 'Tzanck smear','mudah','konsep','Pengetahuan mikrobiologi standar (tidak ditemukan di slide yang dirangkum MEDLEARN)',
 recall='"Truzen smear" (maksudnya Tzanck smear)')
q('29','mikro-virus','disusun',1,
 'Pasien dengan lesi vesikel berkelompok yang besar dan hanya terdapat pada satu sisi tubuh mengikuti dermatom. Virus penyebabnya adalah …',
 ['Varicella-zoster virus (VZV)','Herpes simplex virus tipe 1','Herpes simplex virus tipe 2','Cytomegalovirus','Epstein-Barr virus'],0,
 'Herpes zoster adalah reaktivasi VZV yang laten di ganglion radiks dorsalis; lesinya unilateral mengikuti satu dermatom dan tidak melewati garis tengah.',
 ['','HSV-1 laten di ganglion trigeminal dan khas lesi orolabial.','HSV-2 laten di ganglion sakral dan khas lesi genital.','CMV tidak menimbulkan vesikel dermatomal.','EBV menimbulkan mononukleosis, bukan vesikel dermatomal.'],
 'Herpes zoster','mudah','klinis','Slide virus (mikro-virus): VZV laten di ganglion radiks dorsalis',
 recall='VZV')
q('30','mikro-jamur','disusun',1,
 'Pensiunan guru yang sehari-hari memelihara burung dara tiba-tiba pingsan dan kejang sampai tidak sadar, lalu dirawat di ICU. Pemeriksaan mikrobiologi LCS menunjukkan sel ragi berkapsul tebal pada pengecatan tinta India. Penyebab penyakit pasien adalah …',
 ['Cryptococcus neoformans','Histoplasma capsulatum','Candida albicans','Aspergillus fumigatus','Coccidioides immitis'],0,
 'Faktor risiko kriptokokosis menurut kuliah adalah HIV dan memelihara burung (kotoran merpati). Kapsul polisakaridanya tampak sebagai halo pada tinta India, dan manifestasi utamanya meningoensefalitis.',
 ['','Histoplasma tidak berkapsul pada tinta India dan terkait kotoran kelelawar/burung di gua.','Candida tidak berkapsul tebal dan jarang meningitis pada orang imunokompeten.','Aspergillus berupa hifa bersekat bercabang lancip.','Coccidioides membentuk spherule dan endemik di daerah kering Amerika.'],
 'Cryptococcus neoformans','mudah','klinis','Slide jamur (mikro-jamur): faktor risiko memelihara burung, tinta India',
 recall='Cryptococcus neoformans', catatan='Soal asli memakai gambar mikroskopis; di sini gambar diganti keterangan tertulis.')
q('31','mikro-jamur','disusun',2,
 'Yang dimaksud organisme (jamur) dimorfik adalah …',
 ['Jamur yang mempunyai dua bentuk, yaitu yeast dan mold, tergantung suhu','Jamur yang hanya hidup dalam bentuk yeast','Jamur yang berkembang biak secara seksual dan aseksual','Jamur yang hidup di dua inang berbeda','Jamur yang mempunyai dua jenis kapsul'],0,
 'Jamur dimorfik (misalnya Histoplasma, Coccidioides) tumbuh sebagai mold di alam (suhu ruang) dan berubah menjadi yeast/spherule di jaringan tubuh pada suhu 35–37 °C.',
 ['','Hanya satu bentuk berarti monomorfik.','Cara reproduksi bukan dasar istilah dimorfik.','Dua inang adalah istilah siklus hidup parasit.','Kapsul tidak menentukan dimorfisme.'],
 'Jamur dimorfik','mudah','konsep','Slide jamur (mikro-jamur): Histoplasma dan Coccidioides bersifat dimorfik',
 recall='Jamur yang mempunyai dua bentuk yaitu yeast dan mold')
q('32','mikro-jamur','disusun',2,
 'Jamur dimorfik yang ditularkan melalui spora dari kotoran burung atau kelelawar dan dapat menginfeksi SSP adalah Histoplasma capsulatum. Tatalaksana yang disebut di kuliah untuk infeksi ini adalah …',
 ['Amfoterisin B, itrakonazol, atau flukonazol','Penisilin G dosis tinggi','Albendazol','Asiklovir intravena','Isoniazid dan rifampisin'],0,
 'Slide terapi Histoplasma menyebut amfoterisin B, itrakonazol 200–400 mg/hari minimal 6 bulan, dan flukonazol; pencegahannya memakai masker.',
 ['','Penisilin adalah antibakteri, tidak efektif untuk jamur.','Albendazol adalah antihelmintik.','Asiklovir adalah antivirus herpes.','INH-rifampisin adalah obat TB.'],
 'Terapi histoplasmosis','sedang','klinis','Slide jamur (mikro-jamur): terapi Histoplasma capsulatum',
 recall='Amphotericin B (dengan tanda tanya)')
q('33','mikro-bakteri','disusun',1,
 'Anak laki-laki usia 3 tahun dengan meningitis bakterial. Bakteri penyebab yang paling sesuai dengan kelompok usianya menurut kuliah adalah …',
 ['Haemophilus influenzae','Escherichia coli','Streptococcus grup B','Listeria monocytogenes','Neisseria meningitidis'],0,
 'Kuliah membagi penyebab menurut usia: E. coli dan streptokokus grup B pada neonatus; H. influenzae pada bayi dan anak; N. meningitidis pada remaja dan dewasa muda; S. pneumoniae dan Listeria pada lansia.',
 ['','E. coli khas neonatus.','Streptokokus grup B khas neonatus.','Listeria khas neonatus dan lansia.','N. meningitidis khas remaja dan dewasa muda.'],
 'Etiologi meningitis per usia','mudah','klinis','Slide PA SSP (pa-ssp1), slide 49: penyebab meningitis bakterial menurut usia',
 recall='Haemophilus influenzae')
q('34','mikro-praktikum','disusun',1,
 'Dari LCS anak dengan kaku kuduk ditemukan kokobasil Gram negatif. Bakteri ini tidak tumbuh pada agar darah biasa (kecuali satelit di sekitar S. aureus) tetapi tumbuh baik pada agar coklat. Bakteri yang dimaksud adalah …',
 ['Haemophilus influenzae','Streptococcus pneumoniae','Neisseria meningitidis','Listeria monocytogenes','Escherichia coli'],0,
 'H. influenzae butuh faktor X (hemin) dan faktor V (NAD). Agar darah biasa mengandung hemin tetapi NAD terikat dalam eritrosit dan dirusak NADase; pemanasan 80 °C pada agar coklat melepas NAD sehingga kuman tumbuh.',
 ['','S. pneumoniae adalah diplokokus Gram positif dan tumbuh di agar darah (hemolisis alfa).','N. meningitidis adalah diplokokus Gram negatif.','Listeria adalah batang Gram positif.','E. coli tumbuh di agar darah dan media biasa.'],
 'Haemophilus influenzae','sedang','klinis','Buku praktikum mikrobiologi (mikro-praktikum), hlm. 8: faktor X dan V, agar coklat',
 recall='Butir recall: "bakteri kokobasil gram (−), kaku kuduk" dan "bakteri yang tidak bisa di darah tapi bisa di agar coklat"', catatan='Dua butir recall digabung menjadi satu soal.')
q('35','mikro-imvic','disusun',1,
 'Uji biokimia untuk membedakan Staphylococcus dari Streptococcus adalah …',
 ['Uji katalase','Uji koagulase','Uji optokin','Uji indol','Uji urease'],0,
 'Koloni dicampur H2O2; Staphylococcus memiliki katalase sehingga muncul gelembung (H2O + O2), sedangkan Streptococcus katalase negatif.',
 ['','Koagulase membedakan S. aureus dari Staphylococcus lain.','Optokin membedakan S. pneumoniae dari Streptococcus viridans.','Indol adalah bagian uji IMViC untuk Enterobacteriaceae.','Urease dipakai untuk Proteus, H. pylori, dan lain-lain.'],
 'Uji katalase','mudah','konsep','Slide uji biokimia (mikro-imvic), slide 5',
 recall='Katalase')
q('36','mikro-praktikum','disusun',1,
 'Poliomielitis menimbulkan lumpuh layuh (flaksid) karena virus menyerang …',
 ['Sel kornu anterior medula spinalis','Kornu posterior medula spinalis','Korteks motorik','Neuromuscular junction','Selubung mielin saraf tepi'],0,
 'Poliovirus menginfeksi neuron motorik kornu anterior. Karena kornu anterior adalah awal LMN, kelumpuhannya flaksid, asimetris, tanpa gangguan sensorik.',
 ['','Kornu posterior adalah jalur sensorik; polio tidak menimbulkan gangguan sensorik.','Lesi korteks memberi gambaran UMN (spastik).','Gangguan NMJ khas miastenia gravis atau botulisme.','Demielinisasi saraf tepi khas Guillain-Barré.'],
 'Patogenesis polio','mudah','mekanisme','Buku praktikum mikrobiologi (mikro-praktikum), hlm. 16: anterior horn cells',
 recall='Kornu anterior medula spinalis (sekaligus batas UMN–LMN)')
q('37','saraf-tetanus','disusun',1,
 'Ciri khas klinis tetanus adalah …',
 ['Trismus, risus sardonicus, opistotonus, dan spasme generalisata','Kaku kuduk, tanda Kernig, dan Brudzinski','Lumpuh layuh asimetris tanpa gangguan sensorik','Hidrofobia dan aerofobia','Vesikel unilateral mengikuti dermatom'],0,
 'Tetanospasmin memblok pelepasan glisin dan GABA dari neuron inhibitori, sehingga otot kaku dan spasme: trismus (kaku rahang), risus sardonicus, opistotonus, sampai spasme umum.',
 ['','Itu tanda rangsang meningeal pada meningitis.','Itu gambaran poliomielitis.','Itu gambaran rabies.','Itu gambaran herpes zoster.'],
 'Gejala tetanus','mudah','klinis','Slide tetanus (saraf-tetanus): definisi WHO trismus, risus sardonicus, kontraksi otot nyeri; opistotonus',
 recall='Trismus, risus sardonicus, opistotonus, spasme generalisata')

# ---------------- PARASITOLOGI ----------------
q('38','parasit-saraf','sebagian',7,
 'Seorang anak demam sejak 3 hari setelah berenang di kolam, lalu mengalami tanda meningoensefalitis. Dicurigai primary amebic meningoencephalitis (PAM) akibat Naegleria fowleri. Parasit ini masuk ke tubuh melalui …',
 ['Mukosa hidung','Luka di kulit','Hubungan seksual','Saluran pencernaan (fekal-oral)','Gigitan nyamuk'],0,
 'Air yang mengandung N. fowleri masuk ke hidung saat berenang, menyelam, atau mencuci hidung. Trofozoit menembus mukosa olfaktorius dan lamina kribrosa, mengikuti n. olfaktorius ke otak.',
 ['','Luka kulit adalah jalur masuk Acanthamoeba dan Balamuthia (GAE), bukan Naegleria.','Naegleria tidak ditularkan secara seksual.','Naegleria tidak menginfeksi lewat jalur fekal-oral; menelan air tidak menimbulkan PAM.','Gigitan nyamuk adalah jalur Plasmodium, bukan amoeba bebas.'],
 'Jalur masuk Naegleria','sedang','mekanisme','Slide parasit SSP (parasit-saraf), slide 15, 17, 20: rute nasal → lamina kribrosa → n. olfaktorius → otak',
 recall='Beberapa catatan menulis "fekal oral"', koreksi='Tiga catatan recall menulis jalur fekal-oral. Itu salah: slide kuliah dan literatur menyebut jalur nasal. Opsi luka kulit, hubungan seksual, pencernaan, dan mukosa hidung memang tercatat di recall; opsi gigitan nyamuk ditambahkan.')
q('39','parasit-saraf','disusun',3,
 'Ciri stadium flagelata Naegleria fowleri adalah …',
 ['Memiliki dua flagel dan bersifat sementara (tidak membelah)','Memiliki satu flagel panjang dan membentuk kista berdinding ganda','Memiliki banyak flagel di seluruh permukaan','Memiliki acanthopodia seperti duri','Merupakan stadium infektif yang selalu ditemukan di jaringan otak'],0,
 'Naegleria punya tiga stadium: trofozoit amoeboid, flagelata, dan kista. Stadium flagelata berbentuk buah pir dengan dua flagel, muncul sementara di air tanpa nutrien dan tidak membelah. Acanthamoeba tidak punya stadium flagelata.',
 ['','Jumlah flagelnya dua, dan kista bukan bagian dari stadium flagelata.','Bukan multiflagel.','Acanthopodia adalah ciri trofozoit Acanthamoeba.','Di jaringan otak yang ditemukan adalah trofozoit amoeboid, bukan flagelata.'],
 'Stadium flagelata Naegleria','sedang','konsep','Slide parasit SSP (parasit-saraf): tiga stadium Naegleria; jumlah flagel dari pengetahuan parasitologi standar',
 recall='Punya 2 flagel')

# ---------------- FARMAKOLOGI ----------------
q('40','farmako-antiepi','sebagian',2,
 'Laki-laki 65 tahun menderita epilepsi dan hipertensi. Saat ini ia rutin minum amlodipin 1 × 10 mg. Obat antiepilepsi yang paling aman diberikan terkait interaksi obat adalah …',
 ['Diazepam','Karbamazepin','Fenitoin','Levetirasetam','Fenobarbital'],3,
 'Amlodipin dimetabolisme CYP3A4. Karbamazepin, fenitoin, dan fenobarbital adalah penginduksi CYP450 sehingga menurunkan kadar amlodipin dan tekanan darah sulit terkontrol. Levetirasetam diekskresi lewat ginjal dan hampir tidak berinteraksi lewat CYP450, cocok untuk lansia dengan banyak obat.',
 ['Diazepam dipakai untuk menghentikan kejang akut, bukan obat rumatan epilepsi.','Karbamazepin menginduksi CYP450 sehingga menurunkan kadar amlodipin.','Fenitoin menginduksi CYP450 sehingga menurunkan kadar amlodipin.','','Fenobarbital menginduksi CYP450 dan bersifat sedatif kuat pada lansia.'],
 'Interaksi antiepilepsi–amlodipin','sulit','analisis','Slide antiepilepsi (farmako-antiepi), slide 18: karbamazepin, fenitoin, valproat, fenobarbital memengaruhi CYP450 pada lansia',
 recall='Tidak jelas (tertulis "carba…" yang tidak terbaca)', catatan='Opsi a–c tercatat di recall; opsi d–e ditambahkan. Kunci disusun dari slide farmakologi, bukan dari recall, karena jawaban recall tidak terbaca.')
q('41','farmako-antiepi','disusun',1,
 'Obat antiepilepsi yang bekerja meningkatkan kadar GABA dengan cara mencegah degradasi GABA adalah …',
 ['Vigabatrin','Tiagabin','Fenitoin','Etosuksimid','Levetirasetam'],0,
 'Vigabatrin menghambat GABA transaminase secara ireversibel. Enzim ini memecah GABA, sehingga bila dihambat kadar GABA di sinaps meningkat.',
 ['','Tiagabin menghambat ambilan kembali GABA (transporter GAT-1), bukan degradasinya.','Fenitoin menghambat kanal natrium.','Etosuksimid menghambat kanal kalsium tipe T.','Levetirasetam mengikat protein vesikel SV2A.'],
 'Vigabatrin','sedang','mekanisme','Slide antiepilepsi (farmako-antiepi): skema sinaps inhibitorik',
 recall='Vigabatrin')
q('42','farmako-antiepi','disusun',1,
 'Epilepsi disebut lebih sering mengenai pria daripada wanita. Hormon pada wanita yang bersifat protektif terhadap bangkitan adalah …',
 ['Progesteron','Estrogen','Prolaktin','Oksitosin','Testosteron'],0,
 'Kuliah menyebut estrogen bersifat mengaktifkan bangkitan, sedangkan progesteron bersifat protektif.',
 ['','Estrogen justru bersifat prokonvulsan.','Prolaktin dapat naik setelah bangkitan, bukan pelindung.','Oksitosin tidak disebut sebagai pelindung bangkitan.','Testosteron bukan hormon dominan wanita.'],
 'Hormon dan bangkitan','mudah','konsep','Slide antiepilepsi (farmako-antiepi): ASD in pregnancy, estrogen vs progesteron',
 recall='Progesteron')
q('43','farmako-antipsi','disusun',2,
 'Pasien skizofrenia paranoid sering melamun karena jarang dijenguk keluarga. Dokter ingin obat yang bekerja sebagai antipsikotik sekaligus membantu mencegah depresi. Pilihan yang paling sesuai adalah …',
 ['Aripiprazol','Haloperidol','Klorpromazin','Klozapin','Fluoksetin'],0,
 'Aripiprazol adalah antipsikotik generasi ketiga (agonis parsial D2) yang juga dipakai sebagai terapi tambahan depresi, dan kenaikan berat badannya minimal.',
 ['','Haloperidol hanya antipsikotik tipikal, tanpa efek antidepresan.','Klorpromazin antipsikotik tipikal dengan sedasi kuat.','Klozapin dicadangkan untuk skizofrenia resisten karena risiko agranulositosis.','Fluoksetin adalah SSRI tanpa efek antipsikotik.'],
 'Aripiprazol','sedang','klinis','Slide mood dan antipsikotik (jiwa-mood, farmako-antipsi); indikasi tambahan depresi dari pengetahuan farmakologi standar',
 recall='Aripiprazol')
q('44','farmako-antipsi','disusun',1,
 'Pasien skizofrenia sudah mendapat risperidon dengan dosis dan durasi yang adekuat, tetapi gejalanya tidak membaik. Antipsikotik yang paling efektif untuk keadaan ini adalah …',
 ['Klozapin','Haloperidol','Klorpromazin','Diazepam','Sertralin'],0,
 'Klozapin adalah antipsikotik paling efektif untuk skizofrenia resisten terapi, tetapi menjadi lini kedua karena risiko agranulositosis sehingga leukosit harus dipantau.',
 ['','Haloperidol antipsikotik tipikal, tidak lebih unggul pada kasus resisten.','Klorpromazin antipsikotik tipikal, tidak lebih unggul pada kasus resisten.','Diazepam adalah benzodiazepin, bukan antipsikotik.','Sertralin adalah SSRI, bukan antipsikotik.'],
 'Klozapin pada skizofrenia resisten','mudah','klinis','Slide antipsikotik (farmako-antipsi): klozapin paling efektif, lini kedua karena agranulositosis',
 recall='Klozapin')

# ---------------- PSIKIATRI ----------------
q('45','jiwa-mood','asli',3,
 'Episode depresi mayor minimal berlangsung selama …',
 ['1 bulan','2 minggu','6 bulan','1 minggu','3 hari'],1,
 'Episode depresif memerlukan durasi minimal 2 minggu untuk semua derajat (PPDGJ/ICD-10 F32 dan DSM).',
 ['Satu bulan bukan syarat minimal.','','Enam bulan adalah syarat beberapa gangguan lain, misalnya hipokondriasis.','Satu minggu adalah syarat episode manik, bukan depresi.','Tiga hari terlalu singkat.'],
 'Durasi episode depresif','mudah','konsep','Slide mood (jiwa-mood): F32 durasi minimal 2 minggu',
 recall='2 minggu', catatan='Opsi a–d tercatat di recall; opsi e ditambahkan.')
q('46','jiwa-pertahanan','sebagian',3,
 'Seorang mahasiswi tidak bisa tidur setelah mendapat nilai ujian jelek, padahal ia berekspektasi tinggi. Ia menyalahkan dosen yang dianggap tidak bisa mengajar dan berkata materi kuliah itu tidak terlalu penting bagi kedokteran. Mekanisme pertahanan jiwa yang tepat adalah …',
 ['Intelektualisasi','Denial','Rasionalisasi','Reaksi formasi','Disosiasi'],2,
 'Rasionalisasi adalah memberi alasan yang tampak masuk akal untuk membenarkan kegagalan atau perilaku yang tidak dapat diterima ("dosennya tidak jelas", "materinya tidak penting").',
 ['Intelektualisasi berarti membahas hal emosional secara abstrak dan intelektual untuk menjauhi perasaan.','Denial berarti menolak mengakui kenyataan; di sini ia mengakui nilainya jelek.','','Reaksi formasi berarti bersikap berlawanan dengan impuls aslinya.','Disosiasi adalah terputusnya fungsi kesadaran, memori, atau identitas.'],
 'Rasionalisasi','sedang','klinis','Slide mekanisme pertahanan (jiwa-pertahanan): rasionalisasi kelompok neurotik',
 recall='Pilihan yang tercatat: intelijensi (intelektualisasi), denial, rasionalisasi, reaksi formasi, disosiasi', catatan='Opsi diambil dari dua catatan recall dengan kasus yang sama. Recall juga memberi tips: "pelajari semua mekanisme pertahanan jiwa karena banyak keluar".')
q('47','jiwa-kepribadian','disusun',2,
 'Gangguan kepribadian cluster A dalam DSM bersifat …',
 ['Aneh dan eksentrik','Dramatik, emosional, dan tidak menentu','Cemas dan ketakutan','Agresif dan depresif','Impulsif tanpa rasa bersalah saja'],0,
 'Cluster A (paranoid, skizoid, skizotipal) bersifat aneh dan eksentrik; cluster B (antisosial, ambang, histrionik, narsistik) dramatik dan emosional; cluster C (menghindar, dependen, anankastik) cemas dan takut.',
 ['','Itu ciri cluster B.','Itu ciri cluster C.','Agresif dan depresif adalah GK yang tidak ditentukan.','Itu menggambarkan sebagian GK antisosial (cluster B).'],
 'Cluster gangguan kepribadian','mudah','konsep','Slide kepribadian (jiwa-kepribadian), slide 22–23',
 recall='Cluster A aneh, eksentrik; cluster B dramatik, emosional, irritable')
q('48','jiwa-kepribadian','disusun',2,
 'Laki-laki 35 tahun datang ke poli psikiatri. Ia merasa dirinya paling benar dan paling unggul di antara teman-temannya, sulit menerima kritik, sering membanggakan diri, dan meminta diperlakukan berbeda. Diagnosis yang paling sesuai adalah …',
 ['Gangguan kepribadian narsistik','Gangguan kepribadian paranoid','Gangguan kepribadian histrionik','Gangguan kepribadian antisosial','Gangguan kepribadian anankastik'],0,
 'GK narsistik ditandai rasa kebesaran diri, kebutuhan dikagumi, merasa berhak mendapat perlakuan khusus, dan sangat peka terhadap kritik.',
 ['','GK paranoid dominan curiga dan tidak percaya orang lain.','GK histrionik dominan mencari perhatian dengan emosi dramatis dan dangkal.','GK antisosial dominan melanggar hak orang lain tanpa rasa bersalah.','GK anankastik dominan perfeksionis, kaku, dan teratur berlebihan.'],
 'GK narsistik','mudah','klinis','Slide kepribadian (jiwa-kepribadian): GK narsistik termasuk cluster B',
 recall='Gangguan kepribadian narsistik')
q('49','jiwa-pemeriksaan','disusun',1,
 'Saat diwawancara, pasien bicara cepat dan idenya berpindah-pindah dari satu topik ke topik lain secara beruntun; antartopik masih ada hubungannya, tetapi pembicaraan tidak kembali ke pertanyaan awal. Gangguan arus pikir ini disebut …',
 ['Flight of ideas','Sirkumstansial','Inkoherensi','Blocking','Perseverasi'],0,
 'Flight of ideas adalah lompatan ide yang cepat dan beruntun dengan hubungan antar-ide yang masih bisa diikuti, khas mania.',
 ['','Sirkumstansial berbelit-belit tetapi akhirnya menjawab pertanyaan.','Inkoherensi tidak memiliki hubungan logis antarkata atau kalimat.','Blocking adalah arus pikir yang tiba-tiba terhenti.','Perseverasi adalah mengulang jawaban atau ide yang sama.'],
 'Flight of ideas','sedang','klinis','Topik slide pemeriksaan psikiatri (jiwa-pemeriksaan); definisi dari pengetahuan psikiatri standar',
 recall='Flight of ideas', catatan='Recall menulis "ga nyambung, lompat-lompat idenya tapi terjawab pertanyaannya". Bila soal menekankan "berputar-putar tetapi akhirnya menjawab", jawabannya sirkumstansial, bukan flight of ideas. Baca stem dengan teliti.')
q('50','jiwa-pemeriksaan','disusun',1,
 'Pasien yakin teman-teman dan orang di sekitarnya membicarakan hal buruk tentang dirinya, bahkan berencana membunuhnya, meskipun tidak ada bukti. Jenis waham ini adalah …',
 ['Waham kejar (persekutorik)','Waham kebesaran','Waham bizar','Waham nihilistik','Waham cemburu'],0,
 'Waham kejar adalah keyakinan salah bahwa dirinya diganggu, diikuti, atau akan dicelakai orang lain.',
 ['','Waham kebesaran adalah keyakinan dirinya punya kemampuan atau kedudukan istimewa.','Waham bizar adalah keyakinan yang mustahil secara budaya, misalnya pikirannya dikendalikan alien. Isi kasus ini tidak mustahil.','Waham nihilistik adalah keyakinan dirinya atau dunia sudah tidak ada.','Waham cemburu adalah keyakinan pasangannya berselingkuh.'],
 'Waham kejar','mudah','klinis','Slide pemeriksaan dan mood (jiwa-pemeriksaan, jiwa-mood): jenis waham, waham kejar',
 recall='"Waham bazar" (bizar)', koreksi='Satu catatan recall menjawab waham bizar. Isi waham dibicarakan buruk dan ingin dibunuh adalah waham kejar; tidak mustahil, jadi tidak bizar.')

# ---------------- SOAL PERKIRAAN (asal='perkiraan') ----------------
# Dari butir recall yang kalimatnya terpotong / opsinya tidak tercatat. Topiknya dari recall,
# kalimat dan opsi ditulis sendiri, kunci dari slide kuliah. Dipisah dari 50 soal di atas.
def p(id, m, lapor, stem, opts, ans, why, whyNot, concept, diff, cat, dasar, recall='', koreksi='', catatan=''):
    q('p'+id, m, 'perkiraan', lapor, stem, opts, ans, why, whyNot, concept, diff, cat, dasar, recall, koreksi, catatan)

p('01','pk-lcs',2,
 'Pada persiapan alat pungsi lumbal untuk analisis LCS, selain tabung steril plastik, kuliah menyebut satu tabung berisi antikoagulan. Antikoagulan yang dimaksud adalah …',
 ['Natrium sitrat','EDTA','Heparin','Natrium fluorida','Kalium oksalat'],0,
 'Daftar alat pada slide: 4 tabung steril plastik (hindari gelas) dan 1 tabung natrium sitrat (larutan Na sitrat 20%).',
 ['','EDTA tidak disebut di daftar alat pungsi lumbal pada kuliah.','Heparin tidak disebut di daftar alat pungsi lumbal pada kuliah.','Natrium fluorida adalah pengawet glukosa darah, tidak disebut untuk LCS.','Kalium oksalat tidak disebut untuk LCS.'],
 'Antikoagulan tabung LCS','sedang','konsep','Slide analisis LCS (pk-lcs): alat dan tabung, 1 tabung natrium sitrat 20%',
 recall='Dua catatan menjawab EDTA dan heparin', koreksi='Jawaban recall (EDTA/heparin) tidak sesuai slide; slide menyebut natrium sitrat. Opsi asli soal ini tidak tercatat, jadi bisa saja kata-katanya berbeda saat ujian.')
p('02','pk-lcs',2,
 'Seorang pasien direncanakan pungsi lumbal. Menurut kuliah, kondisi berikut yang termasuk kontraindikasi RELATIF adalah …',
 ['Trombosit 20.000–40.000/mm³','Trombosit <20.000/mm³','Infeksi kulit lokal di lokasi pungsi','Hidrosefalus obstruktif nonkomunikans','Sedang dalam terapi antikoagulan'],0,
 'Slide membagi kontraindikasi: relatif = trombosit 20.000–40.000/mm³ dan terapi tienopiridin; absolut = hidrosefalus obstruktif, diatesis perdarahan belum dikoreksi, terapi antikoagulan, trombosit <20.000/mm³, stenosis kanal atau kompresi medula di atas level pungsi, infeksi kulit lokal.',
 ['','Trombosit <20.000/mm³ adalah kontraindikasi absolut.','Infeksi kulit lokal adalah kontraindikasi absolut.','Hidrosefalus obstruktif adalah kontraindikasi absolut (risiko herniasi).','Terapi antikoagulan adalah kontraindikasi absolut; waktu pungsi menunggu obat dihentikan.'],
 'Kontraindikasi relatif pungsi lumbal','sedang','konsep','Slide analisis LCS (pk-lcs): kontraindikasi relatif vs absolut',
 recall='Satu catatan: "TIK ringan–sedang"; satu catatan: "trombosit 20.000–40.000"', catatan='Jawaban "trombosit 20.000–40.000" sesuai slide. "TIK ringan–sedang" tidak ada di daftar kontraindikasi relatif; slide hanya menyebut hati-hati pada peningkatan TIK.')
p('03','mikro-virus',3,
 'Pernyataan yang tepat tentang infeksi Japanese encephalitis virus (JEV) menurut kuliah adalah …',
 ['Tidak ada antivirus spesifik; tata laksana bersifat suportif dan simptomatik','Tidak ada vaksin yang tersedia untuk mencegahnya','Diterapi dengan asiklovir intravena','Ribavirin terbukti efektif secara klinis','Ditularkan langsung dari manusia ke manusia melalui droplet'],0,
 'Slide tata laksana JEV: tidak ada obat antivirus spesifik; ribavirin maupun interferon tidak terbukti efektif secara klinis; penanganan suportif dan simptomatik. JEV ditularkan nyamuk Culex dengan babi dan burung air sebagai amplifier.',
 ['','Vaksin JE tersedia (WHO merekomendasikannya di daerah endemis). Yang tidak ada adalah antivirus spesifik.','Asiklovir adalah terapi ensefalitis HSV, bukan JEV.','Slide menyebut ribavirin tidak terbukti efektif.','Manusia adalah dead-end host; penularan lewat nyamuk, bukan antarmanusia.'],
 'Tata laksana JEV','sedang','konsep','Slide virus (mikro-virus): tata laksana JEV; keberadaan vaksin JE dari pengetahuan standar (WHO position paper)',
 recall='"Virus tidak punya vaksin: JEV"', koreksi='Recall menjawab JEV tidak punya vaksin. Yang benar: JEV tidak punya antivirus spesifik, sedangkan vaksinnya ada.')
p('04','farmako-antipsi',1,
 'Pasien skizofrenia juga rutin minum amlodipin untuk hipertensi. Antipsikotik yang paling perlu diwaspadai dan dititrasi lambat karena risiko hipotensi adalah …',
 ['Klozapin','Aripiprazol','Haloperidol','Sulpirid','Trifluoperazin'],0,
 'Hipotensi ortostatik antipsikotik terjadi lewat blokade reseptor alfa-1 adrenergik. Kuliah menyebut klozapin dititrasi lebih lambat karena hipotensi (dosis uji 12,5 mg, dinaikkan bila tanpa hipotensi). Bersama amlodipin efek penurunan tekanan darahnya bertambah.',
 ['','Aripiprazol (generasi ketiga) efek alfa-1-nya rendah.','Haloperidol potensi tinggi dengan efek alfa-1 rendah; masalah utamanya EPS.','Sulpirid hampir tidak memblokade alfa-1.','Trifluoperazin potensi tinggi dengan efek hipotensi rendah.'],
 'Antipsikotik dan hipotensi','sulit','analisis','Slide antipsikotik (farmako-antipsi): antagonisme alfa-1 → hipotensi ortostatik; klozapin titrasi lambat karena hipotensi',
 recall='"Olanzapin/risperidon aman, klozapin tidak boleh"', catatan='Stem disusun ulang dari topik recall. Bentuk soal asli mungkin "mana yang aman" atau "mana yang dihindari".')
p('05','saraf-movement',1,
 'Pasien Parkinson dengan tremor dominan diberi pramipeksol. Menurut pembagian terapi farmakologis Parkinson di kuliah, obat ini bekerja dengan cara …',
 ['Mengaktifkan reseptor dopamin secara langsung (agonis dopamin)','Menaikkan dopamin endogen sebagai prekursor','Menekan aktivitas kolinergik','Menghambat MAO-B','Menghambat COMT di perifer'],0,
 'Kuliah membagi terapi farmakologis Parkinson menjadi tiga prinsip: menaikkan dopamin endogen (levodopa), mengaktifkan reseptor dengan agonis dopamin (misalnya pramipeksol), dan menekan aktivitas kolinergik (antikolinergik, misalnya triheksifenidil).',
 ['','Itu cara kerja levodopa.','Itu cara kerja antikolinergik seperti triheksifenidil.','Penghambat MAO-B adalah selegilin atau rasagilin.','Penghambat COMT adalah entakapon.'],
 'Golongan obat Parkinson','sedang','konsep','Slide gangguan gerak (saraf-movement): tiga prinsip terapi farmakologis; golongan pramipeksol dari pengetahuan farmakologi standar',
 recall='"Tremor dominan: pramipeksol / levodopa"', catatan='Recall mencatat pilihan pramipeksol dan levodopa tanpa stem lengkap. Soal ini menguji golongannya, bukan pilihan obat per usia.')
p('06','parasit-saraf',1,
 'Pasien dari daerah endemis malaria datang dengan koma (GCS <11) yang menetap setelah kejang berhenti dan hipoglikemia dikoreksi. Spesies Plasmodium yang ditemukan pada apusan darah tepi pasien ini adalah …',
 ['Plasmodium falciparum','Plasmodium vivax','Plasmodium ovale','Plasmodium malariae','Plasmodium knowlesi'],0,
 'Definisi WHO malaria serebral dalam kuliah: koma minimal 1 jam setelah kejang berhenti atau hipoglikemia dikoreksi, dengan bentuk aseksual P. falciparum di darah tepi, tanpa penyebab koma lain. Mekanismenya sekuestrasi eritrosit terinfeksi (PfEMP-1 ke ICAM-1).',
 ['','P. vivax dapat menimbulkan malaria berat, tetapi definisi malaria serebral di kuliah memakai P. falciparum.','P. ovale tidak menimbulkan malaria serebral khas.','P. malariae terkait sindrom nefrotik, bukan malaria serebral.','P. knowlesi tidak dibahas sebagai penyebab malaria serebral di kuliah.'],
 'Malaria serebral','mudah','klinis','Slide parasit SSP (parasit-saraf), slide 50–52: definisi WHO malaria serebral dan sekuestrasi',
 recall='"Kasus malaria paling banyak" (stem tidak lengkap)', catatan='Recall hanya menulis "spesies malaria terbanyak". Dalam konteks modul saraf, soal paling mungkin tentang malaria serebral.')
p('07','jiwa-pemeriksaan',2,
 'Saat pemeriksaan status mental, dokter menyebutkan sebuah nama dan alamat, lalu meminta pasien mengulanginya kembali setelah 5 menit. Fungsi yang dinilai adalah …',
 ['Memori jangka pendek','Memori segera','Memori jangka panjang','Orientasi','Pikiran abstrak'],0,
 'Kuliah membagi rentang memori: segera (15–30 detik, misalnya mengeja DUNIA dari belakang atau rentang digit), jangka pendek (mengulang nama/alamat setelah 5 menit), dan jangka panjang (kejadian penting masa lalu).',
 ['','Memori segera dinilai dalam 15–30 detik, bukan 5 menit.','Memori jangka panjang menilai kejadian masa lalu, misalnya sekolah dulu di mana.','Orientasi menilai waktu, tempat, dan orang.','Pikiran abstrak dinilai dengan peribahasa atau persamaan.'],
 'Pemeriksaan memori','sedang','konsep','Slide pemeriksaan psikiatri (jiwa-pemeriksaan): rentang memori',
 recall='"Melakukan pertanyaan 2× pada pasien berguna untuk? (konsentrasi?)" dan "mengulang pernyataan pasien masuk ke apa? (validasi?)"', catatan='Dua butir recall ini tidak jelas maksudnya. Soal ini adalah tafsiran terdekat yang ada di slide (mengulang informasi untuk menilai memori). Kalau di ujian maksudnya teknik wawancara, jawabannya bisa berbeda.')
p('08','jiwa-cemas',1,
 'Perempuan 32 tahun merasa cemas hampir setiap hari selama 6 bulan terakhir tentang banyak hal (pekerjaan, keluarga, kesehatan). Ia gelisah, sering sakit kepala, sulit santai, berkeringat, berdebar, dan mulutnya kering. Tidak ada serangan panik mendadak dan tidak ada peristiwa traumatik. Diagnosis yang paling sesuai adalah …',
 ['Gangguan cemas menyeluruh (F41.1)','Gangguan panik','Fobia sosial','Gangguan stres pascatrauma','Gangguan penyesuaian'],0,
 'F41.1 di kuliah: anxietas primer hampir setiap hari selama beberapa minggu, biasanya beberapa bulan, mencakup kecemasan masa depan, ketegangan motorik (gelisah, sakit kepala, tidak bisa santai), dan overaktivitas otonom (berkeringat, takikardia, mulut kering).',
 ['','Gangguan panik ditandai serangan cemas berat yang datang mendadak dan berulang.','Fobia sosial terbatas pada situasi sosial tertentu.','PTSD memerlukan peristiwa traumatik luar biasa.','Gangguan penyesuaian berawal dalam 1 bulan setelah perubahan hidup atau stresor bermakna.'],
 'Gangguan cemas menyeluruh','mudah','klinis','Slide cemas (jiwa-cemas): kriteria F41.1',
 recall='"Pasien merasa cemas selama 6 bulan terakhir dan … termasuk gangguan apa" (kalimat terpotong)')
p('09','rehab-stroke',1,
 'Laki-laki 62 tahun dirawat karena stroke hemisfer kanan dengan hemiparesis kiri, kondisi sudah stabil. Menurut kuliah rehabilitasi stroke, mobilisasi pada fase akut dianjurkan dimulai …',
 ['Setelah 24 jam, kecuali ada kontraindikasi','Segera dalam 6 jam pertama pada semua pasien','Setelah 2 minggu tirah baring','Setelah pasien bisa berjalan sendiri','Setelah fase subakut selesai'],0,
 'Slide early mobilization: definisinya belum disepakati tetapi dipertimbangkan dalam 72 jam pertama; rekomendasi mobilisasi setelah 24 jam kecuali ada kontraindikasi. Tujuannya mencegah komplikasi sekunder seperti dekubitus, kontraktur, DVT, dan nyeri bahu sisi lumpuh.',
 ['','Mobilisasi sangat dini dalam 24 jam pertama tidak dianjurkan.','Tirah baring lama justru menambah komplikasi sekunder.','Menunggu pasien bisa berjalan sendiri akan menunda rehabilitasi.','Rehabilitasi sudah dimulai di fase akut, bukan menunggu fase subakut selesai.'],
 'Mobilisasi dini pasca stroke','sedang','klinis','Slide rehabilitasi stroke (rehab-stroke): early mobilization, mobilisasi setelah 24 jam',
 recall='"Rehabilitasi medik pasca stroke hemisfer kanan …" (kalimat terpotong)', catatan='Isi pertanyaan asli tidak tercatat. Topik rehabilitasi yang paling sering diuji dari slide adalah waktu mobilisasi dan pencegahan komplikasi sekunder.')
p('10','mikro-bakteri',1,
 'Dari LCS pasien meningitis ditemukan diplokokus Gram positif berbentuk lanset, pada agar darah tampak hemolisis alfa. Uji lanjutan untuk memastikan Streptococcus pneumoniae adalah …',
 ['Uji optokin (dan kelarutan dalam garam empedu)','Uji koagulase','Uji basitrasin','Uji CAMP','Uji indol'],0,
 'S. pneumoniae dan S. viridans sama-sama hemolisis alfa. S. pneumoniae sensitif optokin (ada zona hambat) dan larut dalam garam empedu, sedangkan S. viridans resisten.',
 ['','Koagulase untuk membedakan S. aureus dari Staphylococcus lain.','Basitrasin untuk Streptococcus grup A (hemolisis beta).','CAMP untuk Streptococcus grup B.','Indol untuk Enterobacteriaceae.'],
 'Identifikasi S. pneumoniae','mudah','konsep','Slide bakteri (mikro-bakteri) dan buku praktikum (mikro-praktikum): optokin dan garam empedu',
 recall='"Uji selanjutnya setelah diketahui S. pneumoniae" (tanpa stem lengkap)')
p('11','saraf-infeksi',1,
 'Rute penyebaran infeksi ke sistem saraf pusat (termasuk meningoensefalitis) yang paling sering menurut kuliah adalah …',
 ['Hematogen','Perkontinuitatum dari sinus atau telinga','Inokulasi langsung akibat trauma','Melalui saraf tepi','Limfogen'],0,
 'Kuliah menyebut hematogen sebagai rute tersering, lalu perkontinuitatum dari sinus, telinga, mata, dan gigi, inokulasi akibat trauma, serta lewat saraf (HSV, VZV, rabies).',
 ['','Perkontinuitatum lebih jarang daripada hematogen.','Inokulasi trauma lebih jarang.','Jalur saraf khas virus tertentu (HSV, VZV, rabies).','Limfogen tidak disebut; otak tidak punya jaringan limfe klasik.'],
 'Rute infeksi SSP','mudah','mekanisme','Slide infeksi SSP (saraf-infeksi): rute penyebaran; PA SSP (pa-ssp1) juga menyebut hematogen',
 recall='"Mekanisme meningoensefalitis" (hanya topik)')

# ---------- catatan recall yang TIDAK dijadikan soal berkunci ----------
TIDAK = [
 ['"Mengulang pernyataan pasien masuk ke apa?" (teknik wawancara)','Tidak ditemukan di slide; tafsiran terdekat (pemeriksaan memori) dijadikan soal perkiraan uam-p07.'],
]
TIPS = [
 'Pelajari semua mekanisme pertahanan jiwa (matur dan imatur): disebut banyak keluar.',
 'Terapi umum dan terapi khusus peningkatan TIK.',
 'Terapi stroke infark dan stroke hemoragik.',
 'Jenis spina bifida (meningokel, meningomielokel) dan kranium bifidum (meningoensefalokel).',
 'Klasifikasi epilepsi ILAE 2017: focal onset, generalized onset, unknown onset.',
 'Radiologi: satu catatan menulis "belajar radiologi … tiba-tiba keluar lumayan banyak".',
]

# ---------- topik UAM pada bank slide (pencocokan kata kunci per materi) ----------
T=[ # (label, materi list, regex)
 ('TIK, CPP, Monro-Kellie, herniasi',['saraf-tik','pa-ssp1'],r'CPP|MAP|Monro|isi (kranium|cranium|rongga)|herniasi|SOL|space occupying'),
 ('UMN vs LMN, jaras motorik, pleksus',['saraf-motorik'],r'UMN|LMN|presentral|kornu anterior|spastik|flaksid|Erb|Klumpke|supraklavikular'),
 ('Saraf kranial: batas UMN-LMN, penggerak mata, vagus',['saraf-kranial'],r'nukleus|batang otak|UMN|LMN|okulomotor|troklear|abdusen|bola mata|vagus|sentral|perifer'),
 ('Mati batang otak',['saraf-mbo'],r'refleks|batang otak|apnea|pupil|kornea|okulo|gag|muntah'),
 ('Stroke: onset, hemoragik vs iskemik',['saraf-stroke'],r'mendadak|onset|definisi|hemoragik|perdarahan|Siriraj|tekanan darah|hipertensi'),
 ('CT/radiologi stroke dan trauma',['rad-cns'],r'hiperdens|hipodens|perdarahan|infark|stroke|epidural|subdural|CT'),
 ('Rehabilitasi stroke: mobilisasi dan komplikasi',['rehab-stroke'],r'mobilisasi|komplikasi sekunder|nyeri bahu'),
 ('Neurodegeneratif dan gangguan gerak',['saraf-movement','pa-ssp2'],r'substansia nigra|Lewy|Alzheimer|neurofibril|Hirano|senil|Sydenham|chorea minor|agonis dopamin|levodopa'),
 ('Trauma kepala dan perdarahan intrakranial',['pa-ssp2'],r'epidural|subdural|lucid|meningea media|subaraknoid'),
 ('Meningens, kelainan kongenital, metastasis',['pa-ssp1','pa-ssp2'],r'duramater|arakhnoid|piamater|selaput otak|spina bifida|meningokel|ensefalokel|kranium bifidum|metasta|limfe'),
 ('Meningitis: etiologi per usia, rute infeksi',['pa-ssp1','mikro-bakteri','saraf-infeksi'],r'influenzae|neonatus|anak|hematogen|rute penyebaran|penjalaran'),
 ('Analisis LCS: tabung, warna, penyimpanan, kontraindikasi',['pk-lcs'],r'tabung|merah|xantokrom|subaraknoid|PSA|suhu|simpan|kontraindikasi|trombosit|sitrat|antikoagul|tuberkulo'),
 ('Meningitis TB',['saraf-infeksi','mikro-bakteri'],r'tuberkulo|TB'),
 ('Virus SSP: herpes, VZV, JEV, polio',['mikro-virus','mikro-praktikum'],r'HSV|herpes|VZV|zoster|Tzanck|JEV|Japanese|polio|kornu anterior'),
 ('Jamur SSP: Cryptococcus, Histoplasma',['mikro-jamur'],r'Cryptococcus|kriptokok|Histoplasma|dimorfik|amfoterisin|burung|tinta India'),
 ('Identifikasi bakteri: katalase, optokin, agar coklat',['mikro-imvic','mikro-praktikum','mikro-bakteri'],r'katalase|optokin|optochin|coklat|cokelat|faktor X|faktor V|Haemophilus|empedu'),
 ('Tetanus: gejala khas',['saraf-tetanus'],r'trismus|risus|opistotonus|spasme|gejala|definisi|kaku'),
 ('Naegleria, Acanthamoeba, malaria serebral',['parasit-saraf'],r'Naegleria|PAM|flagel|Acanthamoeba|malaria serebral|falciparum|hidung|olfakt'),
 ('Antiepilepsi: mekanisme, interaksi, lansia',['farmako-antiepi','saraf-epilepsi-tx'],r'vigabatrin|GABA|CYP|induk|lansia|amlodipin|karbamazepin|fenitoin|levetirasetam|progesteron|estrogen|valproat'),
 ('Klasifikasi epilepsi ILAE',['saraf-epilepsi'],r'ILAE|fokal|focal|umum|generalized|unknown|klasifikasi'),
 ('Antipsikotik dan antidepresan',['farmako-antipsi'],r'klozapin|aripiprazol|risperidon|olanzapin|alfa-1|hipotensi|resisten|agranulosit'),
 ('Depresi dan mood',['jiwa-mood'],r'2 minggu|dua minggu|episode depresi|F32|waham|aripiprazol'),
 ('Mekanisme pertahanan jiwa',['jiwa-pertahanan'],r'rasionalisasi|intelektual|denial|penyangkalan|reaksi formasi|disosiasi|proyeksi|represi|sublimasi|displacement'),
 ('Gangguan kepribadian',['jiwa-kepribadian'],r'cluster|klaster|narsis|eksentrik|dramatik|paranoid|histrionik|antisosial'),
 ('Pemeriksaan psikiatri: arus pikir, waham, memori',['jiwa-pemeriksaan'],r'flight|arus pikir|sirkumstansial|tangensial|waham|memori|inkoheren'),
 ('Gangguan cemas menyeluruh',['jiwa-cemas'],r'F41\.1|menyeluruh|GAD'),
]

def topik_map(data_path):
    import re
    d=json.load(open(data_path)); M={}
    for i,(lab,ms,rx) in enumerate(T):
        for x in d['q']:
            if x['m'] not in ms: continue
            txt=' '.join([x['stem'],x['concept'],x['opts'][x['ans']],x['why']])
            if re.search(rx,txt,re.I): M.setdefault(x['id'],[]).append(i)
    return M

if __name__ == '__main__':
    ids=[x['id'] for x in Q]; assert len(ids)==len(set(ids))
    out = '/* Recall UAM 3.3 — dari Drive "UAM 3.3.pdf" (catatan recall angkatan sebelumnya). Dibangkitkan oleh tools/build_uam.py; jangan diedit manual. */\n'
    out += 'const UAMQ=' + json.dumps(Q, ensure_ascii=False) + ';\n'
    out += 'const UAM_TIDAK=' + json.dumps(TIDAK, ensure_ascii=False) + ';\n'
    out += 'const UAM_TIPS=' + json.dumps(TIPS, ensure_ascii=False) + ';\n'
    M=topik_map(sys.argv[2] if len(sys.argv)>2 else 'data.json')
    out += 'const UAM_TOPIK=' + json.dumps({'labels':[x[0] for x in T],'map':M}, ensure_ascii=False) + ';\n'
    open(sys.argv[1], 'w').write(out)
    print('bank bertopik UAM:', len(M))
    from collections import Counter
    print(len(Q), Counter(x['asal'] for x in Q), Counter(x['m'] for x in Q))
