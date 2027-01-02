/* MEDLEARN 3.3 — logika aplikasi. Progres disimpan di localStorage; bila dibuka di Claude dan masuk akun, juga disinkronkan ke ruang data pribadi akun (db artifact). */
const K='ml33.v1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
let DATA={inv:[],q:[]}, S=null;

const DEF=()=>({
  uam:'', mat:{}, att:[], wrong:[], fc:{}, pbl:{}, skill:{}, plan:{}, notes:{}, lastBackup:''
});
let FRESH=false;
function load(){ try{const r=localStorage.getItem(K); FRESH=!r; S=r?Object.assign(DEF(),JSON.parse(r)):DEF();}catch(e){S=DEF();} }
function save(){ S._t=Date.now(); try{localStorage.setItem(K,JSON.stringify(S));}catch(e){toast('Gagal menyimpan ke browser ini.');} syncSoon(); }
function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('on'); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('on'),2600); }

/* ---------- data statis dari dokumen resmi ---------- */
const TUTOR=[
 {n:1,j:'Nyeri kepala',s1:'30 Nov 2026',s2:'2 Des 2026',t1:'drg. Muhammad Noer Arief, MHPE',t2:'Imam Arif Mindiono, S.Ked, M.Kes, AIFO-K'},
 {n:2,j:'Berdiam diri dan bunuh diri',s1:'7 Des 2026',s2:'9 Des 2026',t1:'Dr. Siti Maisyaroh Bakti P, S.KM., M.Kes',t2:'drg. Muhammad Noer Arief, MHPE'},
 {n:3,j:'Lemah separuh badan',s1:'14 Des 2026',s2:'16 Des 2026',t1:'Imam Arif Mindiono, S.Ked, M.Kes, AIFO-K',t2:'dr. Ratna Widyaningrum, S.Ked., M.H'},
 {n:4,j:'Sering marah dan bicara sendiri',s1:'21 Des 2026',s2:'23 Des 2026',t1:'dr. Shaktana Kusumaningrat, M.Biomed',t2:'dr. Dian Inayati, M.Kes'},
 {n:5,j:'Penurunan kesadaran',s1:'28 Des 2026',s2:'30 Des 2026',t1:'dr. Ahmad Muhyi, M.Biomed',t2:'dr. Syarifah Zahra, M.Gz'}];
const SK_TEKS={
 1:'Seorang mahasiswi, 21 tahun, dibawa ke IGD dengan keluhan nyeri kepala. Nyeri kepala dirasakan berulang 6-7 kali dalam beberapa hari ini, setiap serangan berlangsung selama 4–6 jam. Nyeri dirasakan unilateral, dengan kualitas berdenyut, dan intensitas sedang atau berat. Nyeri dirasakan makin sering terutama saat menjelang ujian. Penderita juga merasakan mual, fotofobia dan fonofobia. Pada pemeriksaan fisik didapatkan Keadaan umum tampak sakit berat, GCS E4M6V5, NPRS 7-8. Tensi 130/80 mmHg. Nadi 100 x/mnt RR 20 x/mnt, suhu 36,5 °C. Riwayat hipertensi dan Diabetes Mellitus disangkal.',
 2:'Seorang pria berusia 30 tahun dibawa keluarganya ke Poli Jiwa karena dalam seminggu terakhir hanya berdiam diri di kamar dan tidak mau bicara. Pasien merasakan mudah lelah meskipun tanpa aktivitas dan tidak minat melakukan aktivitas meskipun hobinya. Pasien beberapa ingin melakukan bunuh diri namun bisa digagalkan oleh keluarganya. Berdasarkan keterangan keluarga pasien mengalami gejala tersebut setelah dinyatakan tidak lolos dari pekerjaan yang diminati. Pada hasil pemeriksaan psikiatri ditemukan mood hipotim, afek terbatas, delusi (-), halusinasi (-).',
 3:'Seorang laki-laki 54 tahun dibawa ke dokter praktek swasta karena tiba-tiba mengalami lemah separuh badan kiri dengan mulut mencong ke kanan 2 jam sebelum masuk rumah sakit. Sebelumnya pasien mengeluh nyeri kepala dan muntah-muntah. Beberapa saat setelah mengalami lemah separuh badan, penderita sulit diajak komunikasi dan kelihatan mengantuk. Pasien selama ini mempunyai riwayat darah tinggi dan penyakit kolesterol namun tidak rutin berobat. Pada pemeriksaan fisik kesadaran somnolen, TD 150/90 mmHg, Nadi 110 kali/menit kuat reguler, RR 24 kali/menit. Suhu 36,7 °C, saturasi O2 98%. Pada pemeriksaan fisik ditemukan hemiparese sinistra.',
 4:'Pasien laki-laki usia 35 tahun sejak 6 bulan terakhir sering marah-marah di rumah pada istri dan anaknya, hingga membanting barang-barang, serta menuduh istrinya ingin meracuninya. Saat ini ia pun sering tidak mau mandi dan berganti pakaian dan sudah tidak mau lagi pergi ke pasar, tempat selama ini ia berjualan, karena menurutnya ada orang-orang jahat yang ingin membunuhnya. Sejak 3 bulan terakhir ini, istrinya sering memergokinya tengah bicara sendiri di kamar, dan belakangan ini semakin sering. Sebelumnya pasien memang sering berprasangka buruk terhadap orang lain dan mudah curiga, namun tidak pernah sampai menuduh istrinya sendiri ingin membunuhnya, ia juga orang yang suka menyendiri. Tidak ada keluarga menderita penyakit serupa. Dari hasil pemeriksaan psikiatri didapatkan: tought of echo, waham kejar, halusinasi auditorial.',
 5:'Seorang laki-laki umur 25 tahun datang ke rumah sakit diantar keluarganya karena tidak sadarkan diri. Berdasarkan keterangan dari keluarga pasien menderita demam, nyeri kepala dan muntah. Memiliki riwayat kejang demam saat berusia 4 tahun. Pada pemeriksaan fisik ditemukan Tensi 120/80 mmHg. Nadi 100 x/mnt RR 20 x/mnt, suhu 38 °C, kesadaran E3M5V4, pemeriksaan kaku kuduk (+). Dokter menduga mengalami infeksi pada susunan saraf pusat dan untuk menegakkan diagnosa diambil sampel cairan serebrospinal.'};
const JUMPS=['Klarifikasi istilah dan konsep','Identifikasi dan penetapan masalah','Brainstorming dan identifikasi potensi solusi','Menginventarisasi hasil langkah 3 (peta konsep)','Merumuskan sasaran pembelajaran (LO)','Mengumpulkan informasi tambahan (belajar mandiri)','Sintesis dan pengujian informasi'];
const SKILLS=[{"k": "s1", "n": "Anamnesa psikiatri", "jn": "Wawancara psikiatri", "h": 24, "hc": 27, "t": "Memperoleh informasi kondisi dan riwayat psikiatrik pasien melalui wawancara yang sistematis.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan wawancara dan meminta persetujuan", "Menanyakan keluhan utama pasien", "Menanyakan onset munculnya gejala", "Menanyakan kronologi faktor pencetus sampai timbulnya gejala", "Menanyakan perkembangan gejala dan perubahan perilaku pasien", "Menanyakan dampak gejala dengan kehidupan sekarang", "Menanyakan keluhan penyerta termasuk gejala fisik yang muncul", "Menanyakan pengobatan saat ini; jika sudah berobat, tanyakan obatnya dan respon terapinya", "Menanyakan riwayat psikiatri sebelumnya, termasuk riwayat pengobatan meliputi nama obat, tempat berobat dan respon terapi", "Menanyakan riwayat penyakit medis", "Menanyakan riwayat penggunaan zat psikotropika, narkotika, alkohol", "Menanyakan riwayat perkembangan perilaku pada masa anak, remaja sampai dewasa", "Menanyakan riwayat penyakit psikiatri pada keluarga", "Menanyakan kebiasaan perilaku buruk pasien seperti antisosial, temperamental, terlibat kekerasan, berjudi dan perilaku lain yang melanggar norma hukum dan sosial", "Merangkum hasil wawancara", "Mengakhiri sesi wawancara, mengucapkan terimakasih dan salam"], "sec": {}, "mx": 36}, {"k": "s2", "n": "Pemeriksaan status psikiatri", "jn": "Pemeriksaan status psikiatri", "h": 29, "hc": 35, "t": "Menilai status mental pasien secara sistematis, dari deskripsi umum sampai tilikan.", "c": ["Memberi salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Ekspresi wajah", "Postur dan gerakan", "Kerapihan (pakaian dan dandanan)", "Sikap terhadap pemeriksa", "Mood", "Afek", "Keserasian", "Produktivitas pikiran", "Arus pikiran", "Gangguan pengucapan/bahasa", "Halusinasi (persepsi tanpa objek)", "Ilusi (kesalahan mempersepsikan objek)", "Depersonalisasi (persepsi diri yang salah)", "Derealisasi (persepsi terhadap lingkungan yang salah)", "Isi pikiran: waham, obsesi, preokupasi", "Orientasi waktu", "Orientasi tempat", "Orientasi orang", "Daya ingat segera", "Daya ingat jangka pendek", "Daya ingat jangka panjang", "Konsentrasi dan perhatian", "Pikiran abstrak", "Intelegensi dan kemampuan informasi (tingkat pengetahuan)", "Daya nilai sosial", "Daya nilai realitas", "Uji daya nilai", "Tilikan", "Mengucapkan salam dan terimakasih"], "sec": {"3": "Deskripsi umum — penampilan", "6": "Perilaku dan aktivitas psikomotorik", "7": "Mood, afek, keserasian", "10": "Bentuk pikiran", "13": "Gangguan persepsi", "17": "Isi pikiran", "18": "Orientasi", "21": "Daya ingat", "27": "Daya nilai"}, "mx": 64}, {"k": "s3", "n": "Pemeriksaan patriks dan kontrapatriks", "jn": "Pemeriksaan Patrick dan kontrapatrick", "h": 37, "hc": 39, "t": "Menilai kelainan sendi sakroiliaka dan koksae.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Minta pasien berbaring di meja periksa dengan kedua tungkai diluruskan", "Melakukan cuci tangan sebelum pemeriksaan", "Lakukan fleksi sendi lutut, abduksi dan internal rotasi pada salah satu tungkai pasien", "Satu tangan pemeriksa menahan bagian anterior superior os iliaka, sementara tangan satunya menekan lutut pasien yang sedang dalam posisi fleksi", "Nilai adakah nyeri dan lokasinya, bandingkan tungkai kanan dan kiri", "Lakukan fleksi sendi lutut, abduksi dan eksternal rotasi pada salah satu tungkai pasien", "Satu tangan pemeriksa menahan bagian anterior superior os iliaka, sementara tangan satunya menekan lutut pasien yang sedang dalam posisi fleksi", "Nilai adakah nyeri dan lokasinya, bandingkan tungkai kanan dan kiri", "Melakukan cuci tangan setelah pemeriksaan", "Mengakhiri sesi pemeriksaan, mengucapkan terimakasih dan salam"], "sec": {"5": "Patrick's sign", "8": "Contra-patrick's sign"}, "mx": 26}, {"k": "s4", "n": "Pemeriksaan kesadaran pada psikiatri", "jn": "Pemeriksaan kesadaran pada psikiatri", "h": 41, "hc": 45, "t": "Menilai kesadaran secara kuantitatif dan kualitatif, termasuk orientasi dan fluktuasi kesadaran.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Lakukan observasi pada pasien meliputi kontak mata, respons terhadap sapaan, postur tubuh, dan kewaspadaan terhadap lingkungan sekitar", "Melakukan pemeriksaan kesadaran kuantitatif dengan respon verbal dan respon nyeri jika tidak ada respon dengan verbal", "Tentukan derajat kesadaran pada pasien: komposmentis/apatis/somnolen/sopor/koma. Jika sopor atau koma, segera cek GCS, tanda vital, dan pemeriksaan fisik lainnya. Jika tidak sopor atau koma, lanjutkan dengan pemeriksaan kesadaran kualitatif", "Lakukan penilaian kejernihan sensorium", "Lakukan penilaian atensi/perhatian", "Lakukan penilaian orientasi", "Lakukan penilaian fluktuasi kesadaran", "Lakukan interpretasi hasil pemeriksaan untuk menentukan kategori kesadaran", "Mengakhiri sesi pemeriksaan, mengucapkan terimakasih dan salam"], "sec": {"5": "Pemeriksaan derajat kesadaran kuantitatif", "6": "Pemeriksaan derajat kesadaran kualitatif"}, "mx": 24}, {"k": "s5", "n": "Pemeriksaan sensorik", "jn": "Pemeriksaan sensorik", "h": 47, "hc": 53, "t": "Menilai rasa raba, nyeri, suhu, rasa gerak dan posisi, getar, serta sensibilitas diskriminasi.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Melakukan cuci tangan sebelum pemeriksaan", "Melakukan pemeriksaan sensorik raba", "Melakukan pemeriksaan sensorik nyeri", "Melakukan pemeriksaan sensorik suhu", "Melakukan pemeriksaan rasa gerak dan rasa sikap/posisi", "Melakukan pemeriksaan rasa getar", "Melakukan pemeriksaan rasa tekan dalam", "Melakukan pemeriksaan rasa nyeri dalam", "Melakukan pemeriksaan sensibilitas diskriminasi", "Melakukan interpretasi hasil pemeriksaan", "Melakukan cuci tangan setelah pemeriksaan", "Mengakhiri sesi pemeriksaan, mengucapkan terimakasih dan salam"], "sec": {"4": "Pemeriksaan sensibilitas eksteroseptif", "7": "Pemeriksaan sensibilitas proprioseptif"}, "mx": 30}, {"k": "s6", "n": "Pemeriksaan refleks fisiologis", "jn": "Pemeriksaan refleks fisiologis", "h": 56, "hc": 61, "t": "Mengevaluasi refleks superfisial dan refleks dalam serta mendeteksi gangguannya.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Melakukan cuci tangan sebelum pemeriksaan", "Melakukan pemeriksaan refleks abdomen", "Melakukan pemeriksaan refleks anal", "Melakukan pemeriksaan refleks kremaster", "Melakukan pemeriksaan refleks biseps", "Melakukan pemeriksaan refleks triseps", "Melakukan pemeriksaan refleks brachioradialis", "Melakukan pemeriksaan refleks patella", "Melakukan pemeriksaan refleks achiles", "Melakukan interpretasi hasil pemeriksaan", "Melakukan cuci tangan setelah pemeriksaan", "Mengakhiri sesi pemeriksaan, mengucapkan terimakasih dan salam"], "sec": {"4": "Pemeriksaan refleks superfisial", "7": "Pemeriksaan refleks dalam"}, "mx": 30}, {"k": "s7", "n": "Pemeriksaan refleks patologis 1", "jn": "Pemeriksaan refleks patologis 1", "h": 63, "hc": 67, "t": "Mendeteksi refleks patologis kelompok pertama: Hoffman, Tromner, klonus, Rossolimo, Mendel-Bechterew.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Melakukan cuci tangan sebelum pemeriksaan", "Melakukan pemeriksaan refleks hoffman", "Melakukan pemeriksaan refleks tromner", "Melakukan pemeriksaan klonus patella", "Melakukan pemeriksaan klonus achilles", "Melakukan pemeriksaan refleks rossolimo", "Melakukan pemeriksaan refleks Mendel Beckhterew", "Melakukan interpretasi hasil pemeriksaan", "Melakukan cuci tangan setelah pemeriksaan", "Mengakhiri sesi pemeriksaan, mengucapkan terimakasih dan salam"], "sec": {}, "mx": 26}, {"k": "s8", "n": "Pemeriksaan refleks patologis 2", "jn": "Pemeriksaan refleks patologis 2", "h": 69, "hc": 73, "t": "Mendeteksi kelompok refleks Babinski: Babinski, Chaddock, Oppenheim, Gordon, Gonda, Schaeffer.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Melakukan cuci tangan sebelum pemeriksaan", "Melakukan pemeriksaan refleks babinski", "Melakukan pemeriksaan refleks chaddock", "Melakukan pemeriksaan refleks oppenheim", "Melakukan pemeriksaan refleks gordon", "Melakukan pemeriksaan refleks gonda", "Melakukan pemeriksaan refleks scaeffer", "Melakukan interpretasi hasil pemeriksaan", "Melakukan cuci tangan setelah pemeriksaan", "Mengakhiri sesi pemeriksaan, mengucapkan terimakasih dan salam"], "sec": {}, "mx": 26}, {"k": "s9", "n": "Pemeriksaan rangsang meningeal", "jn": "Pemeriksaan rangsang meningeal", "h": 76, "hc": 79, "t": "Menilai tanda rangsang meningeal: kaku kuduk, Brudzinski I dan II, Kernig, Laseque.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Melakukan cuci tangan sebelum pemeriksaan", "Melakukan pemeriksaan kaku kuduk", "Melakukan pemeriksaan brudzinski I", "Melakukan pemeriksaan brudzinski II", "Melakukan pemeriksaan kerniq", "Melakukan pemeriksaan laseque", "Melakukan interpretasi hasil pemeriksaan", "Melakukan cuci tangan setelah pemeriksaan", "Mengakhiri sesi pemeriksaan, mengucapkan terimakasih dan salam"], "sec": {}, "mx": 24}, {"k": "s10", "n": "Pemeriksaan motorik", "jn": "Pemeriksaan motorik", "h": 81, "hc": 83, "t": "Menilai postur dan habitus, gerakan involunter, tonus otot, dan kekuatan otot.", "c": ["Memberikan salam dan memperkenalkan diri", "Menanyakan identitas pasien", "Menjelaskan tujuan pemeriksaan dan meminta persetujuan", "Melakukan cuci tangan sebelum pemeriksaan", "Meminta pasien berdiri dengan santai, amati bentuk tubuh dan tonus otot", "Amati ada tidaknya gerakan involunter", "Melakukan pemeriksaan tonus otot", "Melakukan pemeriksaan kekuatan otot", "Melakukan interpretasi hasil pemeriksaan", "Melakukan cuci tangan setelah pemeriksaan", "Mengakhiri sesi pemeriksaan, mengucapkan terimakasih dan salam"], "sec": {}, "mx": 22}];
const SKILLAB=[
 ['2026-12-04','08.50-11.20','Pemeriksaan sensorik','dr. Yustiana Arie Suwanto, M.Biomed, SpMK','s5'],
 ['2026-12-04','14.40-17.10','Anamnesa psikiatri','dr. Syarifah Zahra, M.Gz','s1'],
 ['2026-12-11','08.50-11.20','Pemeriksaan status psikiatri','dr. Sri Mastuti, M.Biomed','s2'],
 ['2026-12-11','14.40-17.10','Pemeriksaan patriks dan kontrapatriks','dr. Ahmad Muhyi, M.Biomed','s3'],
 ['2026-12-18','08.50-11.20','Pemeriksaan kesadaran pada psikiatri','Dr. dr. Nurul Ummu Rofiah, MH, Sp FM','s4'],
 ['2026-12-18','14.40-17.10','Pemeriksaan motorik','dr. Penggalih Mahardika Herlambang, M.Kom','s10'],
 ['2026-12-22','13.50-16.20','Pemeriksaan refleks fisiologis','dr. Widi Fatmawati, Sp OG','s6'],
 ['2026-12-24','10.30-13.00','Pemeriksaan refleks patologis 1','dr. Aslani Thereestiana Sari, Sp P, M.Kes','s7'],
 ['2026-12-29','13.50-16.20','Pemeriksaan refleks patologis 2','dr. Ratna Widyaningrum, S.Ked., M.H','s8'],
 ['2026-12-31','10.30-13.00','Pemeriksaan rangsang meningeal','Dr. dr. Rinna Dwi Lestari, SH, MH, MARS, Sp.KFR','s9']];
const slOn=ds=>SKILLAB.filter(x=>x[0]===ds);
const slOf=k=>SKILLAB.find(x=>x[4]===k);
const ERRK=['Tidak memahami konsep','Salah mengingat fakta','Salah membaca soal','Bingung membedakan diagnosis','Salah memahami mekanisme','Kurang teliti','Menebak jawaban'];
const STATUS=['Belum dipelajari','Sedang dipelajari','Sudah dipelajari','Perlu diulang','Dikuasai'];
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const RUTIN={1:['Tutorial sesi 1 (14.40–16.20)','Catat rumusan masalah dan brainstorming','Tetapkan learning objective','Susun rencana belajar mandiri'],
 2:['Belajar mandiri menjawab LO','Baca PPT dan referensi','Buat catatan','Siapkan materi untuk tutor kedua'],
 3:['Tutorial sesi 2 (14.40–16.20)','Presentasi hasil belajar mandiri','Diskusi dan evaluasi','Catat koreksi tutor'],
 4:['Review materi kuliah minggu ini','Persiapan skill lab','Pelajari prosedur dan ceklist'],
 5:['Skill lab pagi (08.50–11.20)','Skill lab siang (13.00–15.30)','Evaluasi keterampilan dan catat kesalahan'],
 6:['Review materi mingguan','Latihan soal','Active recall'],
 0:['Review ringan','Persiapan minggu depan','Istirahat']};
const WEEKS=[['2026-11-30',1],['2026-12-07',2],['2026-12-14',3],['2026-12-21',4],['2026-12-28',5]];

/* ---------- util ---------- */
const matOf=k=>DATA.inv.find(m=>m.k===k);
const st=k=>S.mat[k]||{s:0,paham:0,catatan:0,last:''};
const qOf=k=>DATA.q.filter(q=>q.m===k);
const UQ=()=>(typeof UAMQ!=='undefined'?UAMQ:[]);
const CQ=()=>(typeof CERQ!=='undefined'?CERQ:[]);
const qById=id=>DATA.q.find(x=>x.id===id)||UQ().find(x=>x.id===id)||CQ().find(x=>x.id===id)||DQ().find(x=>x.id===id)||AQ().find(x=>x.id===id)||KQ().find(x=>x.id===id);
const DQ=()=>(typeof DRVQ!=='undefined'?DRVQ:[]);
const AQ=p=>(typeof ALDQ!=='undefined'?ALDQ:[]).filter(q=>!p||q.ald===p);
const KQ=()=>(typeof KISIQ!=='undefined'?KISIQ:[]);
const kisiOf=id=>KISI.find(k=>k.id===id);
const bedaH=q=>q.beda?`<p class="beda"><b>Cara membedakan:</b> ${esc(q.beda)}</p>`:'';
const ALDN={uam:'UAM Aldosteron',uas:'UAS Aldosteron'};
const ALDA={pdf:'Soal dan opsi dari PDF',sebagian:'Soal dari PDF, sebagian opsi dilengkapi',susun:'Disusun ulang dari potongan di PDF'};
const ALDK={pdf:'kunci sesuai tanda di PDF',kosong:'tidak ditandai di PDF, kunci ditentukan dari slide atau pengetahuan umum',koreksi:'kunci di PDF diganti'};
const pict=q=>q.img?`<img class="qimg" src="${q.img}" alt="Gambar soal nomor ${esc(q.no)}">`:'';
const ASAL={asli:'Stem dan semua opsi dari recall',sebagian:'Stem dari recall, sebagian opsi dilengkapi',disusun:'Disusun ulang dari catatan recall',perkiraan:'Soal perkiraan: topik dari butir recall yang terpotong, kalimat dan opsi ditulis ulang'};
const UT=()=>(typeof UAM_TOPIK!=='undefined'?UAM_TOPIK:{labels:[],map:{}});
const topikUam=q=>(UT().map[q.id]||[]).map(i=>UT().labels[i]);
function srcLine(q){const m=matOf(q.m);
  if(q.kisi){const k=kisiOf(q.kisi);return 'Kisi-kisi dosen · '+esc(k.dep)+' · '+esc(k.j)+' · Materi terkait: '+esc(m.topik)+(q.umum?'<br><b class="kor">Catatan:</b> dasar kunci dari pengetahuan umum, belum ditemukan di catatan slide.':'');}
  if(q.ald)return 'Recall '+ALDN[q.ald]+' 2025, nomor '+esc(q.no)+' · '+ALDA[q.asal]+' · '+ALDK[q.kunci]+' · Materi terkait: '+esc(m.topik)+(q.catatan?'<br><b class="kor">Catatan:</b> '+esc(q.catatan):'')+(q.koreksi?'<br><b class="kor">Koreksi:</b> '+esc(q.koreksi):'');
  if(q.drv){const f=DRV_FILE[q.fi];return 'Soal Drive · <a href="'+gdUrl(f.g)+'" target="_blank" rel="noopener">'+esc(f.j)+'</a>, nomor '+q.no+' · Materi terkait: '+esc(m.topik)+(q.catatan?'<br><b class="kor">Catatan:</b> '+esc(q.catatan):'');}
  if(q.cer)return 'Latihan UAM 3.3 Cerebrum, soal nomor '+q.no+' · '+esc(CER_BAG[q.bag])+'<br>'+(q.slide?'Kunci cocok dengan materi: '+esc(q.ref):'Kunci dari PDF, belum ditemukan padanannya di slide')+' · Materi terkait: '+esc(m.topik)+(q.catatan?'<br><i>Catatan: '+esc(q.catatan)+'</i>':'')+(q.koreksi?'<br><b class="kor">Koreksi:</b> '+esc(q.koreksi):'');
  if(!q.uam){const tp=topikUam(q);return 'Sumber: '+esc(m.file)+', '+esc(q.ref)+(q.enrich?' · <i>Pengayaan: '+esc(q.enrich)+'</i>':'')+(tp.length?'<br>Topik yang keluar di UAM angkatan lalu: '+esc(tp.join('; ')):'');}
  return (q.asal==='perkiraan'?'Perkiraan dari recall UAM 3.3 (UAM 3.3.pdf) · ':'Recall UAM 3.3 (UAM 3.3.pdf) · ')+esc(ASAL[q.asal]||q.asal)+' · dilaporkan '+q.lapor+' mahasiswa<br>Dasar kunci: '+esc(q.ref)+' · Materi terkait: '+esc(m.topik)+(q.recall?'<br>Jawaban di recall: '+esc(q.recall):'')+(q.catatan?'<br><i>'+esc(q.catatan)+'</i>':'')+(q.koreksi?'<br><b class="kor">Koreksi:</b> '+esc(q.koreksi):'');}
const today=()=>new Date().toISOString().slice(0,10);
function dstr(d){return d.toISOString().slice(0,10);}
function fmt(ds){const d=new Date(ds+'T00:00:00');return HARI[d.getDay()]+', '+d.getDate()+' '+['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][d.getMonth()]+' '+d.getFullYear();}
function scoreOf(k){const a=S.att.filter(x=>x.mats.includes(k));if(!a.length)return null;
  let b=0,t=0;a.forEach(x=>x.items.forEach(i=>{if(i.m===k){t++;if(i.ok)b++;}}));return t?Math.round(b/t*100):null;}
function allScore(){let b=0,t=0;S.att.forEach(a=>a.items.forEach(i=>{t++;if(i.ok)b++;}));return{b,t,p:t?Math.round(b/t*100):0};}
function daysLeft(){const u=S.uam||UAM_START;const d=Math.ceil((new Date(u+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5);return d;}

/* ---------- navigasi ---------- */
const PAGES={dash:'Dashboard',plan:'Study Planner',mat:'Materi & PPT Tracker',map:'Peta Konsep',bank:'Question Bank',exam:'Exam Simulator',kisi:'Kisi-kisi Dosen',catat:'Catatan Kisi-kisi',uam:'Recall UAM',cer:'UAM Cerebrum',drive:'Soal Drive 3.3',alduam:'UAM Aldosteron',alduas:'UAS Aldosteron',fc:'Flashcard',wrong:'Catatan Salah',pbl:'Tutorial PBL',kasus:'Simulator Kasus',pre:'Pretest Parasit',skill:'Skill Lab',glos:'Glosarium',train:'Nalar Klinis',ref:'Referensi',perf:'Performance',cov:'Coverage Matrix',set:'Data & Backup'};
function go(p){location.hash=p;}
function router(){const p=(location.hash||'#dash').slice(1);const f=({dash:vDash,plan:vPlan,mat:vMat,map:vMap,bank:vBank,exam:vExam,kisi:vKisi,catat:vCatat,uam:vUam,cer:vCer,drive:vDrive,alduam:()=>vAld('uam'),alduas:()=>vAld('uas'),fc:vFc,wrong:vWrong,pbl:vPbl,kasus:vKasus,pre:vPre,skill:vSkill,glos:vGlos,train:vTrain,ref:vRef,perf:vPerf,cov:vCov,set:vSet})[p]||vDash;
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+p));
  if(p!=='train')TR=null; if(p!=='kasus')KS=null; if(p!=='pre')PR=null;
  $('#pt').textContent=PAGES[p]||'Dashboard'; $('#main').scrollTop=0; f(); $('#sb').classList.remove('open');}

/* ---------- dashboard ---------- */
function rec(){
  const out=[];const d=new Date();const dow=d.getDay();
  const wk=WEEKS.filter(w=>w[0]<=today()).pop();
  const sk=wk?wk[1]:null;
  if(sk&&(dow===1||dow===2)) out.push(`Siapkan tutorial Skenario ${sk} (${TUTOR[sk-1].j}): isi Step 1–5 di halaman Tutorial PBL.`);
  if(sk&&dow===3) out.push(`Tutorial sesi 2 Skenario ${sk} hari ini. Bawa jawaban Step 6 dengan referensi.`);
  const bsk=new Date(); bsk.setDate(bsk.getDate()+1);
  const sl=slOn(dstr(bsk)); if(sl.length) out.push(`Besok skill lab: ${sl.map(x=>x[2]).join(' dan ')}. Baca prosedur dan ceklist di halaman Skill Lab.`);
  const slh=slOn(today()); if(slh.length) out.push(`Hari ini skill lab ${slh.map(x=>x[2]+' ('+x[1]+')').join(' dan ')}.`);
  const belum=DATA.inv.filter(m=>qOf(m.k).length&&st(m.k).s===0);
  if(belum.length) out.push(`Mulai materi yang belum dibuka: ${belum.slice(0,2).map(m=>m.topik).join(', ')}.`);
  const low=DATA.inv.map(m=>({m,s:scoreOf(m.k)})).filter(x=>x.s!==null&&x.s<70).sort((a,b)=>a.s-b.s);
  if(low.length) out.push(`Nilai latihan rendah di ${low[0].m.topik} (${low[0].s}%). Ulangi materinya lalu kerjakan ulang soalnya.`);
  if(S.wrong.length>=5) out.push(`Ada ${S.wrong.length} soal yang pernah salah. Kerjakan ulang lewat Exam Simulator mode "soal pernah salah".`);
  const due=fcDue().length; if(due) out.push(`${due} flashcard jatuh tempo untuk diulang hari ini.`);
  const dl=daysLeft();
  if(dl!==null&&dl<=10&&dl>=0) out.push(`UAM tinggal ${dl} hari. Prioritaskan materi berstatus "Perlu diulang".`);
  if(dl!==null&&dl<=21&&dl>=0&&UQ().length&&!S.att.some(a=>a.uam)) out.push(`Coba ${UQ().length} soal Recall UAM 3.3 dari angkatan lalu di halaman Recall UAM.`);
  if(!out.length) out.push('Belum ada data cukup. Mulai dari Materi & PPT Tracker, lalu kerjakan latihan soalnya.');
  return out.slice(0,4);
}
function vDash(){
  const dl=daysLeft(), a=allScore();
  const sel=DATA.inv.filter(m=>qOf(m.k).length);
  const dipelajari=DATA.inv.filter(m=>st(m.k).s>=2).length;
  const h=`
  <div class="grid4">
    ${card('Hari ini',fmt(today()),'')}
    ${card('UAM', dl===null?'—':(dl>=0?dl+' hari lagi':'sudah lewat'), S.uam?fmt(S.uam):'Minggu UAM '+UAM_EST+' · dihitung ke hari pertama')}
    ${card('Materi dipelajari',dipelajari+' / '+DATA.inv.length,'status ≥ Sudah dipelajari')}
    ${card('Akurasi latihan',a.t?a.p+'%':'—',a.t?a.b+' benar dari '+a.t+' soal':'belum ada percobaan')}
  </div>
  <section class="card"><h2>Prioritas belajar hari ini</h2><ol class="rec">${rec().map(r=>`<li>${esc(r)}</li>`).join('')}</ol></section>
  <div class="two">
  <section class="card"><h2>Jadwal pekan ini</h2>${weekTable()}</section>
  <section class="card"><h2>Status bank soal</h2>
    <p class="muted">Bank soal dibangun bertahap. Baru <b>${sel.length} dari ${DATA.inv.length}</b> materi yang punya 20 soal tervalidasi (${DATA.q.length} dari ${DATA.inv.length*20} soal).</p>
    <div class="bar"><i style="width:${Math.round(DATA.q.length/(DATA.inv.length*20)*100)}%"></i></div>
    <p class="muted">Materi siap dilatih: ${sel.map(m=>esc(m.topik)).join(', ')||'—'}.</p>
    <a class="btn" href="#cov">Lihat coverage matrix</a></section>
  </div>`;
  $('#v').innerHTML=h;
}
const card=(l,v,s)=>`<div class="kpi"><span>${esc(l)}</span><b>${esc(v)}</b><i>${esc(s||'')}</i></div>`;
function weekTable(){
  const t=new Date(); const mon=new Date(t); mon.setDate(t.getDate()-((t.getDay()+6)%7));
  let r='<table class="stack"><thead><tr><th>Hari</th><th>Tanggal</th><th>Kegiatan</th></tr></thead><tbody>';
  for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);const ds=dstr(d);
    const tut=TUTOR.find(x=>parseDate(x.s1)===ds||parseDate(x.s2)===ds);
    let li=(RUTIN[d.getDay()]||[]).slice();
    if(tut)li=[`Skenario ${tut.n}: ${tut.j} — ${parseDate(tut.s1)===ds?tut.t1:tut.t2}`].concat(li.slice(1));
    const sl=slOn(ds); if(sl.length)li=sl.map(x=>`Skill lab ${x[1]}: ${x[2]} — ${x[3]}`).concat(li.filter(x=>!/Skill lab/.test(x)));
    r+=`<tr${ds===today()?' class="now"':''}><td>${HARI[d.getDay()]}</td><td>${d.getDate()}/${d.getMonth()+1}</td><td>${li.map(x=>esc(x)).join('<br>')}</td></tr>`;}
  return r+'</tbody></table>';
}
function parseDate(s){const M={'Nov':'11','Des':'12','Jan':'01'};const p=s.split(' ');return p[2]+'-'+M[p[1]]+'-'+String(p[0]).padStart(2,'0');}

/* ---------- planner ---------- */
function vPlan(){
  let h=`<section class="card"><h2>Kalender modul</h2><p class="muted">Jadwal tutorial dan tutor diambil dari "JADWAL TUTORIAL MODUL 3.3 KELAS B". Jam tutorial, skill lab, praktikum, dan pleno dari matriks pembelajaran Kelas B di buku panduan. Jadwal skill lab diambil dari "JADWAL SKILLAB KELAS B MODUL 3.3" untuk Kelompok 5B; sebagian sesi jatuh pada Selasa dan Kamis, bukan Jumat.</p></section>`;
  WEEKS.forEach(([start,n])=>{
    const t=TUTOR[n-1];
    h+=`<section class="card"><h2>Minggu ${n} — Skenario ${n}: ${esc(t.j)}</h2><table class="stack"><thead><tr><th>Hari</th><th>Tanggal</th><th>Agenda</th><th>Selesai</th></tr></thead><tbody>`;
    for(let i=0;i<7;i++){
      const d=new Date(start+'T00:00:00'); d.setDate(d.getDate()+i); const ds=dstr(d);
      let ag=(RUTIN[d.getDay()]||[]).slice();
      if(d.getDay()===1) ag[0]=`Tutorial sesi 1 (14.40–16.20) — ${t.t1}`;
      if(d.getDay()===3) ag[0]=`Tutorial sesi 2 (14.40–16.20) — ${t.t2}`;
      const sl=slOn(ds);
      if(sl.length) ag=sl.map(x=>`Skill lab ${x[1]}: ${x[2]} — ${x[3]}`).concat(['Evaluasi keterampilan dan catat kesalahan']);
      else if(d.getDay()===5) ag=['Tidak ada skill lab terjadwal','Review materi dan latihan soal'];
      if((d.getDay()===2||d.getDay()===4)&&!sl.length) ag=ag.concat(['Praktikum bila dijadwalkan (10.30–13.00)']);
      if(d.getDay()===6) ag=['Pleno (08.00–09.40)'].concat(ag);
      h+=`<tr${ds===today()?' class="now"':''}><td>${HARI[d.getDay()]}</td><td>${d.getDate()}/${d.getMonth()+1}</td><td>${ag.map((x,j)=>`<label class="ck"><input type="checkbox" data-plan="${ds}|${j}"${(S.plan[ds+'|'+j]?' checked':'')}> ${esc(x)}</label>`).join('')}</td><td class="tr">${ag.filter((x,j)=>S.plan[ds+'|'+j]).length}/${ag.length}</td></tr>`;
    }
    h+='</tbody></table></section>';
  });
  h+=`<section class="card"><h2>Target belajar mandiri</h2><p class="muted">Target maksimal 3 jam per hari. Pada hari dengan tutorial dan skill lab, cukup kerjakan agenda di atas tanpa menambah jam belajar.</p></section>`;
  $('#v').innerHTML=h;
  document.querySelectorAll('[data-plan]').forEach(c=>c.onchange=()=>{S.plan[c.dataset.plan]=c.checked;save();vPlan();});
}

/* ---------- materi ---------- */
function vMat(){
  const deps=[...new Set(DATA.inv.map(m=>m.dep))];
  let h=`<section class="card"><h2>Inventaris materi</h2><p class="muted">${DATA.inv.length} file dari folder Drive "3.3", dikelompokkan per departemen dan dicocokkan dengan daftar materi kuliah di buku panduan.</p>
  <div class="row"><input id="fq" placeholder="Cari topik atau nama file…" class="in"><select id="fd" class="in"><option value="">Semua departemen</option>${deps.map(d=>`<option>${esc(d)}</option>`).join('')}</select></div></section><div id="ml"></div>`;
  $('#v').innerHTML=h;
  const draw=()=>{
    const q=($('#fq').value||'').toLowerCase(), d=$('#fd').value;
    const list=DATA.inv.filter(m=>(!d||m.dep===d)&&(!q||(m.topik+' '+m.file).toLowerCase().includes(q)));
    $('#ml').innerHTML=deps.filter(dp=>list.some(m=>m.dep===dp)).map(dp=>`<section class="card"><h2>${esc(dp)}</h2><table class="stack"><thead><tr><th>Topik</th><th>File</th><th>Ukuran</th><th>Status</th><th>Soal</th><th>Nilai</th><th>Buka</th></tr></thead><tbody>`+
      list.filter(m=>m.dep===dp).map(m=>{const s=st(m.k),n=qOf(m.k).length,sc=scoreOf(m.k);
      return `<tr><td><b>${esc(m.topik)}</b></td><td class="mono">${esc(m.file)}</td><td>${m.n?m.n+' '+m.unit:'<span class="warn">belum terbaca</span>'}</td>
      <td><select class="in sm" data-ms="${m.k}">${STATUS.map((x,i)=>`<option value="${i}"${s.s==i?' selected':''}>${x}</option>`).join('')}</select></td>
      <td>${n?n+' soal':'<span class="warn">belum ada</span>'}</td><td>${sc===null?'—':sc+'%'}</td>
      <td><a class="btn sm" href="#mat/${m.k}" data-det="${m.k}">Detail</a> <a class="btn sm" href="${gdUrl(m.gd)}" target="_blank" rel="noopener">Drive</a></td></tr>`;}).join('')+'</tbody></table></section>').join('');
    document.querySelectorAll('[data-ms]').forEach(s=>s.onchange=()=>{const k=s.dataset.ms;S.mat[k]=Object.assign(st(k),{s:+s.value,last:today()});save();draw();});
    document.querySelectorAll('[data-det]').forEach(a=>a.onclick=e=>{e.preventDefault();detail(a.dataset.det);});
  };
  $('#fq').oninput=draw; $('#fd').onchange=draw; draw();
}
const gdUrl=id=>'https://drive.google.com/file/d/'+id+'/view';
const gdFolder=id=>'https://drive.google.com/drive/folders/'+id;
function outlineBlock(m){
  if(!m.out||!m.out.length)
    return `<p class="warn">Outline otomatis tidak tersedia untuk file ini${m.n?' (teks slide hampir seluruhnya berupa gambar)':' (file belum bisa diunduh lewat konektor Drive)'}. Buka langsung di Drive.</p>`;
  return (m.thin?`<p class="warn">Sebagian besar slide materi ini berupa gambar, jadi daftar di bawah hanya memuat ${m.out.length} judul yang teksnya terbaca — bukan seluruh isi slide.</p>`:'')+
   `<ol class="rec">${m.out.map(([pg,t])=>`<li><span class="nm">${pg}</span> ${esc(t)}</li>`).join('')}</ol>`;
}
function detail(k){
  const m=matOf(k),s=st(k),n=qOf(k).length,sc=scoreOf(k);
  const skn=m.sk.map(x=>`Skenario ${x}: ${TUTOR[x-1].j}`);
  $('#v').innerHTML=`<section class="card"><a class="btn sm" id="bk">← Kembali</a><h2>${esc(m.topik)}</h2>
  <p class="mono muted">${esc(m.file)}</p>
  <table class="stack"><tbody>
  <tr><td>Departemen</td><td>${esc(m.dep)}</td></tr>
  <tr><td>Jumlah ${m.unit}</td><td>${m.n||'belum terbaca di sini'}</td></tr>
  <tr><td>Terkait skenario</td><td>${skn.length?esc(skn.join(' · ')):'tidak dipetakan ke skenario tertentu'}</td></tr>
  <tr><td>Status</td><td>${STATUS[s.s]}</td></tr>
  <tr><td>Terakhir dipelajari</td><td>${s.last||'—'}</td></tr>
  <tr><td>Nilai latihan</td><td>${sc===null?'belum pernah':sc+'%'}</td></tr>
  <tr><td>Bank soal</td><td>${n?n+' soal tervalidasi':'belum tersedia'}</td></tr></tbody></table>
  <div class="row"><a class="btn pri" href="${gdUrl(m.gd)}" target="_blank" rel="noopener">Buka file di Drive</a>
  ${m.folder?`<a class="btn" href="${gdFolder(m.folder)}" target="_blank" rel="noopener">Folder ${esc(m.dep)}</a>`:''}
  ${(m.extra||[]).map(x=>`<a class="btn" href="${gdUrl(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join('')}</div>
  ${m.sum&&m.sum.length?`<h3>Ringkasan isi materi</h3><p class="muted">Disusun per poin dari seluruh isi slide (${m.sum.reduce((a,x)=>a+x.p.length,0)} poin). Ketuk judul bagian untuk membuka.</p>${m.sum.map((x,i)=>`<details class="sumd"${i<2?' open':''}><summary>${esc(x.h)}</summary><ul class="sum">${x.p.map(t=>t.startsWith('↳ ')?`<li class="sub">${esc(t.slice(2))}</li>`:`<li>${esc(t)}</li>`).join('')}</ul></details>`).join('')}<div class="row"><button class="btn sm" id="sumall">Buka semua bagian</button></div>`:m.note?`<h3>Ringkasan isi materi</h3><p>${esc(m.note)}</p><p class="muted">Ringkasan ini disusun dari isi slide saat menyusun bank soal materi ini.</p>`:
    '<h3>Ringkasan isi materi</h3><p class="warn">Belum ada ringkasan untuk materi ini. Ringkasan baru ditulis setelah seluruh slidenya dibaca untuk menyusun bank soal, supaya isinya tidak dikarang.</p>'}
  <h3>Daftar isi slide${m.n?` (${m.n} ${esc(m.unit)})`:''}</h3>
  ${outlineBlock(m)}
  <h3>Tingkat pemahaman sendiri</h3><div class="row">${[1,2,3,4,5].map(i=>`<button class="btn sm${s.paham==i?' pri':''}" data-p="${i}">${i}</button>`).join('')}</div>
  <h3>Catatan</h3><textarea class="in ta" id="nt" placeholder="Catatan belajar untuk materi ini…">${esc(S.notes[k]||'')}</textarea>
  <div class="row">${n?`<button class="btn pri" id="lat">Latihan ${n} soal</button><button class="btn" id="fcb">Flashcard materi ini</button>`:'<span class="warn">Bank soal materi ini belum dibuat.</span>'}</div></section>`;
  $('#bk').onclick=()=>vMat();
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{S.mat[k]=Object.assign(st(k),{paham:+b.dataset.p});save();detail(k);});
  const sa=document.getElementById('sumall'); if(sa)sa.onclick=()=>document.querySelectorAll('details.sumd').forEach(d=>d.open=true);
  $('#nt').onchange=e=>{S.notes[k]=e.target.value;S.mat[k]=Object.assign(st(k),{catatan:e.target.value?1:0});save();toast('Catatan disimpan.');};
  if(n){$('#lat').onclick=()=>startSesi({mats:[k],mode:'practice',n:qOf(k).length});$('#fcb').onclick=()=>{go('fc');setTimeout(()=>{$('#fcm').value=k;$('#fcm').onchange();},50);};}
}

/* ---------- bank soal (practice) ---------- */
let SES=null;
function vBank(){
  const sel=DATA.inv.filter(m=>qOf(m.k).length);
  $('#v').innerHTML=`<section class="card"><h2>Latihan per materi</h2>
  <p class="muted">Mode latihan menampilkan satu soal, memberi umpan balik langsung beserta pembahasan dan alasan tiap opsi lain salah.</p>
  ${sel.length?`<table class="stack"><thead><tr><th>Materi</th><th>Soal</th><th>Nilai terakhir</th><th></th></tr></thead><tbody>${sel.map(m=>{const sc=scoreOf(m.k);return `<tr><td><b>${esc(m.topik)}</b><br><span class="muted">${esc(m.dep)}</span></td><td>${qOf(m.k).length}</td><td>${sc===null?'—':sc+'%'}</td><td><button class="btn pri sm" data-go="${m.k}">Mulai</button></td></tr>`;}).join('')}</tbody></table>`:'<p class="warn">Belum ada materi dengan bank soal.</p>'}
  </section>
  <section class="card"><h2>Materi yang belum punya soal</h2><p class="muted">${DATA.inv.filter(m=>!qOf(m.k).length).map(m=>esc(m.topik)).join(' · ')}</p></section>`;
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>startSesi({mats:[b.dataset.go],mode:'practice',n:qOf(b.dataset.go).length}));
}
function pick(opt){
  let pool=(opt.kisi?KQ():opt.ald?AQ(opt.ald):opt.drv?DQ():opt.cer?CQ():opt.uam?UQ():opt.only==='wrong'?DATA.q.concat(UQ(),CQ(),DQ(),AQ(),KQ()):DATA.q).slice();
  if(opt.asal) pool=pool.filter(q=>opt.asal.includes(q.asal));
  if(opt.freq) pool=pool.filter(q=>q.lapor>=2);
  if(opt.mats&&opt.mats.length) pool=pool.filter(q=>opt.mats.includes(q.m));
  if(opt.dep) pool=pool.filter(q=>matOf(q.m).dep===opt.dep);
  if(opt.sk) pool=pool.filter(q=>matOf(q.m).sk.includes(+opt.sk));
  if(opt.diff) pool=pool.filter(q=>q.diff===opt.diff);
  if(opt.only==='wrong'){const ids=new Set(S.wrong.map(w=>w.id));pool=pool.filter(q=>ids.has(q.id));}
  if(opt.only==='new'){const done=new Set();S.att.forEach(a=>a.items.forEach(i=>done.add(i.id)));pool=pool.filter(q=>!done.has(q.id));}
  if(opt.only==='hard') pool=pool.filter(q=>q.diff==='sulit');
  if(opt.ids){const ids=new Set(opt.ids);pool=pool.filter(q=>ids.has(q.id));}
  if(opt.urut)return pool.slice(0,opt.n||20);
  pool=pool.slice(); for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]];}
  return pool.slice(0,opt.n||20);
}
function startSesi(opt){
  const qs=pick(opt);
  if(!qs.length){toast('Tidak ada soal yang cocok dengan filter itu.');return;}
  SES={mode:opt.mode,qs,i:0,ans:Array(qs.length).fill(null),flag:Array(qs.length).fill(false),t0:Date.now(),timer:opt.timer||0,label:opt.label||''};
  SES.ord=qs.map(q=>{const o=q.opts.map((t,i)=>({t,i,wn:q.whyNot[i]}));for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]];}return o;});
  renderQ();
}
function renderQ(){
  const s=SES,q=s.qs[s.i],o=s.ord[s.i],a=s.ans[s.i];
  const m=matOf(q.m);
  let h=`<section class="card quiz">
   <div class="qhead"><span>${esc(s.label||m.topik)} · soal ${s.i+1}/${s.qs.length}</span>
   <span>${s.mode==='exam'?`<b id="clk"></b> · `:''}${q.kisi?'<span class="tag">Kisi-kisi</span> ':q.ald?'<span class="tag">'+ALDN[q.ald]+'</span> ':q.drv?'<span class="tag">Soal Drive</span> ':q.cer?'<span class="tag">UAM Cerebrum</span> ':q.uam?'<span class="tag">'+(q.asal==='perkiraan'?'perkiraan UAM':'recall UAM')+'</span> ':topikUam(q).length?'<span class="tag">topik UAM</span> ':''}${q.diff?`<span class="tag">${q.diff}</span> <span class="tag">${q.cat}</span>`:''}</span></div>
   <p class="stem">${esc(q.stem)}</p>${pict(q)}
   <div class="opts">${o.map((x,i)=>{
     let cls='';
     if(s.mode==='practice'&&a!==null){ if(x.i===q.ans)cls=' ok'; else if(i===a)cls=' no'; }
     else if(a===i)cls=' sel';
     return `<button class="opt${cls}" data-o="${i}"${s.mode==='practice'&&a!==null?' disabled':''}><b>${'ABCDEF'[i]}</b> ${esc(x.t)}</button>`;}).join('')}</div>`;
  if(s.mode==='practice'&&a!==null){
    const benar=o[a].i===q.ans;
    h+=`<div class="fb ${benar?'good':'bad'}"><b>${benar?'Benar.':'Belum tepat.'}</b> Kunci: ${'ABCDEF'[o.findIndex(x=>x.i===q.ans)]}.
    <p>${esc(q.why)}</p>
    ${bedaH(q)}${q.drv||q.ald||q.kisi?'':`<details><summary>Mengapa opsi lain salah</summary><ul>${o.map((x,i)=>x.i===q.ans?'':`<li><b>${'ABCDEF'[i]}</b> ${esc(x.wn)}</li>`).join('')}</ul></details>`}
    <p class="muted">${q.drv||q.kisi?'':'Konsep: '+esc(q.concept)+' · '}${srcLine(q)}</p></div>`;
  }
  h+=`<div class="qnav">
    <button class="btn" id="prev"${s.i?'':' disabled'}>Sebelumnya</button>
    ${s.mode==='exam'?`<button class="btn${s.flag[s.i]?' pri':''}" id="flag">${s.flag[s.i]?'Ditandai':'Tandai'}</button>`:''}
    <button class="btn" id="next"${s.i<s.qs.length-1?'':' disabled'}>Berikutnya</button>
    <button class="btn pri" id="fin">Selesai & nilai</button></div>`;
  if(s.mode==='exam'){h+=`<div class="pal">${s.qs.map((_,i)=>`<button class="pb${i===s.i?' cur':''}${s.ans[i]!==null?' done':''}${s.flag[i]?' fl':''}" data-j="${i}">${i+1}</button>`).join('')}</div>
   <p class="muted">Kunci jawaban tidak ditampilkan sampai ujian diserahkan.</p>`;}
  h+='</section>';
  $('#v').innerHTML=h;
  document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{s.ans[s.i]=+b.dataset.o;
    if(s.mode==='practice')renderQ(); else {renderQ();}});
  $('#prev').onclick=()=>{s.i--;renderQ();};
  $('#next').onclick=()=>{s.i++;renderQ();};
  $('#fin').onclick=()=>finish();
  if(s.mode==='exam'){ $('#flag').onclick=()=>{s.flag[s.i]=!s.flag[s.i];renderQ();};
    document.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{s.i=+b.dataset.j;renderQ();});
    tick(); }
}
function tick(){ if(!SES||SES.mode!=='exam')return; const el=$('#clk'); if(!el)return;
  const sec=Math.floor((Date.now()-SES.t0)/1000); el.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
  clearTimeout(SES._k); SES._k=setTimeout(tick,1000); }
function finish(){
  const s=SES; const un=s.ans.filter(a=>a===null).length;
  if(un&&!confirm(`${un} soal belum dijawab. Tetap serahkan?`))return;
  const items=s.qs.map((q,i)=>{const sel=s.ans[i];const ok=sel!==null&&s.ord[i][sel].i===q.ans;
    return {id:q.id,m:q.m,ok,sel:sel===null?null:s.ord[i][sel].i};});
  const att={d:new Date().toISOString(),label:s.label||matOf(s.qs[0].m).topik,mode:s.mode,
    mats:[...new Set(s.qs.map(q=>q.m))],items,sec:Math.round((Date.now()-s.t0)/1000)};
  if(s.qs.every(q=>q.uam))att.uam=true;
  if(s.qs.every(q=>q.cer))att.cer=true;
  if(s.qs.every(q=>q.drv))att.drv=true;
  if(s.qs[0].ald&&s.qs.every(q=>q.ald===s.qs[0].ald))att.ald=s.qs[0].ald;
  if(s.qs.every(q=>q.kisi))att.kisi=true;
  S.att.push(att);
  items.forEach((it,i)=>{ const q=s.qs[i];
    if(!it.ok){ const ex=S.wrong.find(w=>w.id===q.id);
      const rec={id:q.id,m:q.m,d:today(),sel:it.sel,n:(ex?ex.n+1:1),why:ex?ex.why:''};
      if(ex)Object.assign(ex,rec); else S.wrong.push(rec); }
    else { const j=S.wrong.findIndex(w=>w.id===q.id); if(j>=0)S.wrong[j].fixed=today(); }});
  save(); result(att,s);
}
function result(att,s){
  const b=att.items.filter(i=>i.ok).length,t=att.items.length,p=Math.round(b/t*100);
  let h=`<section class="card"><h2>Hasil: ${esc(att.label)}</h2>
  <div class="grid4">${card('Nilai',p+'%','')}${card('Benar',b+' / '+t,'')}${card('Waktu',Math.floor(att.sec/60)+'m '+att.sec%60+'s','')}${card('Rata-rata/soal',Math.round(att.sec/t)+' detik','')}</div>
  <h3>Pembahasan</h3>`;
  s.qs.forEach((q,i)=>{const it=att.items[i],o=s.ord[i],ki=o.findIndex(x=>x.i===q.ans);
    h+=`<details class="rev ${it.ok?'good':'bad'}"><summary>${i+1}. ${it.ok?'Benar':'Salah'} — ${esc(q.concept)}</summary>
    <p class="stem">${esc(q.stem)}</p>${pict(q)}<ul class="rl">${o.map((x,j)=>`<li class="${x.i===q.ans?'ok':''}${it.sel===x.i&&!it.ok?' no':''}"><b>${'ABCDEF'[j]}</b> ${esc(x.t)}${x.i===q.ans?' <span class="tag">kunci</span>':''}</li>`).join('')}</ul>
    <p>${esc(q.why)}</p>${bedaH(q)}${q.drv||q.ald||q.kisi?'':`<ul>${o.map((x,j)=>x.i===q.ans?'':`<li><b>${'ABCDEF'[j]}</b> ${esc(x.wn)}</li>`).join('')}</ul>`}
    <p class="muted">${srcLine(q)}${q.diff?' · '+q.diff:''}</p></details>`;});
  const wrongHere=att.items.filter(i=>!i.ok);
  if(wrongHere.length)h+=`<h3>Klasifikasi kesalahan</h3><p class="muted">Pilih penyebab tiap kesalahan supaya Catatan Salah menyimpan alasannya, bukan hanya skor.</p>`+
    wrongHere.map(i=>{const q=qById(i.id);return `<div class="row ec"><span>${esc(q.concept)}</span><select class="in sm" data-ew="${i.id}"><option value="">— pilih penyebab —</option>${ERRK.map(e=>`<option${(S.wrong.find(w=>w.id===i.id)||{}).why===e?' selected':''}>${e}</option>`).join('')}</select></div>`;}).join('');
  h+=`<div class="row"><button class="btn pri" id="again">Ulangi sesi ini</button><a class="btn" href="#perf">Lihat performance</a><a class="btn" href="#wrong">Catatan salah</a></div></section>`;
  $('#v').innerHTML=h;
  document.querySelectorAll('[data-ew]').forEach(se=>se.onchange=()=>{const w=S.wrong.find(x=>x.id===se.dataset.ew);if(w){w.why=se.value;save();toast('Penyebab kesalahan disimpan.');}});
  $('#again').onclick=()=>startSesi(att.uam||att.cer||att.drv||att.ald||att.kisi?{kisi:!!att.kisi,ald:att.ald||'',uam:!!att.uam,cer:!!att.cer,drv:!!att.drv,ids:s.qs.map(q=>q.id),mode:s.mode,n:t,label:att.label}:{mats:att.mats,mode:s.mode,n:t,label:att.label});
}

/* ---------- recall UAM ---------- */
const UAM_FILE='1UfE7AGtH_leiGM1ZnBYkCxQM92ai2Ob7';
function vUam(){
  const ALL=UQ();
  if(!ALL.length){$('#v').innerHTML='<section class="card"><h2>Recall UAM</h2><p class="warn">uam.js tidak termuat.</p></section>';return;}
  const Q=ALL.filter(q=>q.asal!=='perkiraan'), P=ALL.filter(q=>q.asal==='perkiraan');
  const TB=UT(), bankIds=Object.keys(TB.map).filter(id=>DATA.q.some(x=>x.id===id));
  const n=k=>Q.filter(q=>q.asal===k).length, kor=ALL.filter(q=>q.koreksi).length;
  const deps=[...new Set(Q.map(q=>matOf(q.m).dep))];
  const att=S.att.filter(a=>a.uam);
  const last=att.length?att[att.length-1]:null;
  const lp=last?Math.round(last.items.filter(i=>i.ok).length/last.items.length*100):null;
  const ok=new Set(),done=new Set();S.att.forEach(a=>a.items.forEach(i=>{done.add(i.id);if(i.ok)ok.add(i.id);else ok.delete(i.id);}));
  const tcount=TB.labels.map((l,i)=>bankIds.filter(id=>TB.map[id].includes(i)).length);
  const row=(q,i)=>`<tr data-uq="${q.id}"><td>${i+1}</td><td>${esc(q.concept)}${q.koreksi?' <span class="tag">koreksi</span>':''}</td><td>${esc(matOf(q.m).topik)}</td><td>${q.asal}</td><td>${q.lapor}</td><td>${ok.has(q.id)?'benar':done.has(q.id)?'salah':'—'}</td></tr>`;
  $('#v').innerHTML=`<section class="card"><h2>Recall UAM 3.3</h2>
  <p>Soal dari catatan recall UAM Modul 3.3 angkatan sebelumnya (file <a href="${gdUrl(UAM_FILE)}" target="_blank" rel="noopener">UAM 3.3.pdf</a> di Drive). Ini bukan soal resmi: kalimat dan opsi bergantung pada ingatan mahasiswa. Ada tiga kelompok yang sengaja dipisah:</p>
  <p>Paket latihan lain: <a href="#cer"><b>UAM Cerebrum, ${CQ().length} soal</b></a>. Nilai dan statusnya terpisah dari halaman ini.</p>
  <div class="grid4">${card('Recall pasti',Q.length,n('asli')+' opsi asli · '+n('sebagian')+' sebagian · '+n('disusun')+' disusun ulang')}${card('Soal perkiraan',P.length,'dari butir recall yang terpotong')}${card('Bank slide bertopik UAM',bankIds.length,'soal slide dengan topik yang sama')}${card('Nilai terakhir',lp===null?'—':lp+'%',last?att.length+'× dikerjakan':'belum dikerjakan')}</div>
  <p class="muted"><b>Recall pasti</b>: soal yang memang tercatat di recall, kuncinya dicocokkan dengan slide. <b>Soal perkiraan</b>: butir recall yang kalimatnya terpotong atau opsinya hilang; topiknya dari recall, tetapi kalimat dan opsinya ditulis ulang, jadi bisa berbeda dari soal ujian. <b>Bank slide bertopik UAM</b>: soal latihan dari slide kuliah yang topiknya muncul di recall (dicocokkan lewat kata kunci, jadi sebagian kecil bisa agak melenceng). ${kor} soal diberi label <b>Koreksi</b> karena jawaban di recall berbeda dari slide.</p>
  <div class="form">
   <label>Pilih soal<select id="uf" class="in">
    <optgroup label="Recall pasti"><option value="all">Semua recall pasti (${Q.length})</option><option value="freq">Sering keluar: dilaporkan ≥2 mahasiswa (${Q.filter(q=>q.lapor>=2).length})</option><option value="asli">Hanya opsi asli/sebagian (${n('asli')+n('sebagian')})</option><option value="new">Belum pernah dikerjakan (${Q.filter(q=>!done.has(q.id)).length})</option><option value="salah">Belum pernah benar (${Q.filter(q=>!ok.has(q.id)).length})</option>${deps.map(d=>`<option value="d:${esc(d)}">${esc(d)} (${Q.filter(q=>matOf(q.m).dep===d).length})</option>`).join('')}</optgroup>
    <optgroup label="Soal perkiraan"><option value="perk">Soal perkiraan saja (${P.length})</option><option value="gab">Recall pasti + perkiraan (${ALL.length})</option></optgroup>
    <optgroup label="Bank slide bertopik UAM"><option value="bank">Semua topik UAM (${bankIds.length})</option>${TB.labels.map((l,i)=>tcount[i]?`<option value="t:${i}">${esc(l)} (${tcount[i]})</option>`:'').join('')}</optgroup>
   </select></label>
   <label>Jumlah soal bank slide<input id="un" class="in" type="number" min="5" max="300" value="40"></label>
   <label>Cara kerja<select id="ut" class="in"><option value="practice">Latihan (pembahasan langsung)</option><option value="exam">Simulasi ujian (kunci setelah diserahkan)</option></select></label>
  </div>
  <p id="uinfo" class="muted"></p>
  <button class="btn pri" id="ugo">Mulai</button></section>
  <section class="card"><h2>Recall pasti (${Q.length})</h2><table class="stack"><thead><tr><th>#</th><th>Konsep</th><th>Materi terkait</th><th>Asal</th><th>Laporan</th><th>Status</th></tr></thead><tbody>${Q.map(row).join('')}</tbody></table></section>
  <section class="card"><h2>Soal perkiraan (${P.length})</h2><p class="muted">Butir recall yang kalimatnya terpotong. Topiknya dari recall, kalimat dan opsinya ditulis ulang, kunci dari slide. Jangan dianggap sama persis dengan soal ujian.</p><table class="stack"><thead><tr><th>#</th><th>Konsep</th><th>Materi terkait</th><th>Asal</th><th>Laporan</th><th>Status</th></tr></thead><tbody>${P.map(row).join('')}</tbody></table></section>
  <section class="card"><h2>Bank slide bertopik UAM (${bankIds.length})</h2><table class="stack"><thead><tr><th>Topik dari recall</th><th>Soal di bank</th></tr></thead><tbody>${TB.labels.map((l,i)=>`<tr><td>${esc(l)}</td><td>${tcount[i]}</td></tr>`).join('')}</tbody></table></section>
  <section class="card"><h2>Tips dari recall</h2><ul>${UAM_TIPS.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>
  ${UAM_TIDAK.length?`<section class="card"><h2>Catatan recall yang tidak dijadikan soal</h2><ul>${UAM_TIDAK.map(t=>`<li><b>${esc(t[0])}</b> — ${esc(t[1])}</li>`).join('')}</ul></section>`:''}`;
  const opt=()=>{const f=$('#uf').value,mode=$('#ut').value;let o={uam:true,mode,n:ALL.length,label:'Recall UAM 3.3',ids:Q.map(q=>q.id)};
    if(f==='freq'){o.freq=1;o.label+=' · sering keluar';}
    else if(f==='asli'){o.asal=['asli','sebagian'];o.label+=' · opsi asli';}
    else if(f==='new'){o.ids=Q.filter(q=>!done.has(q.id)).map(q=>q.id);o.label+=' · belum dikerjakan';}
    else if(f==='salah'){o.ids=Q.filter(q=>!ok.has(q.id)).map(q=>q.id);o.label+=' · belum benar';}
    else if(f.startsWith('d:')){const d=f.slice(2);o.ids=Q.filter(q=>matOf(q.m).dep===d).map(q=>q.id);o.label+=' · '+d;}
    else if(f==='perk'){o.ids=P.map(q=>q.id);o.label='Perkiraan UAM 3.3';}
    else if(f==='gab'){o.ids=ALL.map(q=>q.id);o.label+=' + perkiraan';}
    else if(f==='bank'||f.startsWith('t:')){const t=f==='bank'?null:+f.slice(2);
      o={mode,n:Math.max(5,+$('#un').value||40),ids:bankIds.filter(id=>t===null||TB.map[id].includes(t)),label:'Bank slide bertopik UAM'+(t===null?'':' · '+TB.labels[t])};}
    return o;};
  const sync=()=>{const f=$('#uf').value,b=f==='bank'||f.startsWith('t:');$('#un').closest('label').style.display=b?'':'none';
    const c=pick(opt()).length;$('#uinfo').textContent=c?c+' soal, urutan dan opsinya diacak.':'Tidak ada soal untuk pilihan ini.';};
  ['uf','ut','un'].forEach(i=>$('#'+i).onchange=sync);sync();
  $('#ugo').onclick=()=>startSesi(opt());
}

/* ---------- UAM Cerebrum ---------- */
function vCer(){
  const Q=CQ();
  if(!Q.length){$('#v').innerHTML='<section class="card"><h2>UAM Cerebrum</h2><p class="warn">cerebrum.js tidak termuat.</p></section>';return;}
  const st={};S.att.forEach(a=>a.items.forEach(i=>{if(i.id.startsWith('cer-'))st[i.id]=i.ok;}));
  const att=S.att.filter(a=>a.cer),nil=a=>Math.round(a.items.filter(i=>i.ok).length/a.items.length*100),last=att[att.length-1];
  const benar=Q.filter(q=>st[q.id]).length,dikerjakan=Q.filter(q=>q.id in st).length;
  const F={all:['Semua soal',Q],baru:['Belum dikerjakan',Q.filter(q=>!(q.id in st))],salah:['Terakhir dijawab salah',Q.filter(q=>st[q.id]===false)],cek:['Bertanda perlu dicek',Q.filter(q=>q.cek)]};
  CER_BAG.forEach((b,i)=>F['b'+i]=[b,Q.filter(q=>q.bag===i)]);
  $('#v').innerHTML=`<section class="card"><h2>UAM Cerebrum</h2>
  <p>${Q.length} soal dari file <b>UAM_3.3_Cerebrum.pdf</b>, disusun dari rekapan. Ini latihan, bukan soal resmi UAM.</p>
  <div class="grid4">${card('Dikerjakan',dikerjakan+' / '+Q.length,'')}${card('Dijawab benar',benar,'pada percobaan terakhir')}${card('Nilai terakhir',last?nil(last)+'%':'—',last?esc(last.label):'belum dikerjakan')}${card('Nilai terbaik',att.length?Math.max(...att.map(nil))+'%':'—',att.length+' sesi')}</div>
  <div class="form">
   <label>Pilih soal<select id="cf" class="in">${['all','baru','salah','cek'].map(k=>`<option value="${k}">${F[k][0]} (${F[k][1].length})</option>`).join('')}<optgroup label="Per bagian">${CER_BAG.map((b,i)=>`<option value="b${i}">${esc(b)} (${F['b'+i][1].length})</option>`).join('')}</optgroup></select></label>
   <label>Cara kerja<select id="ct" class="in"><option value="practice">Latihan (pembahasan langsung)</option><option value="exam">Simulasi ujian (kunci setelah diserahkan)</option></select></label>
   <label>Urutan soal<select id="co" class="in"><option value="acak">Acak</option><option value="urut">Sesuai nomor di PDF</option></select></label>
  </div>
  <p id="cinfo" class="muted"></p>
  <button class="btn pri" id="cgo">Mulai</button></section>
  <section class="card"><h2>Kunci yang perlu diperhatikan</h2>
  <p>${Q.filter(q=>q.slide).length} kunci cocok dengan materi kuliah. ${Q.filter(q=>!q.slide).length} kunci belum ditemukan padanannya di slide. ${Q.filter(q=>q.cek).length} soal bertanda (!) di PDF karena rekapannya keliru, bertentangan, atau disusun ulang.</p>
  <ul>${Q.filter(q=>q.koreksi).map(q=>`<li><b>Nomor ${q.no}, kunci diubah.</b> ${esc(q.koreksi)}</li>`).join('')}</ul></section>
  ${CER_BAG.map((b,i)=>`<details class="card"><summary><b>${esc(b)}</b> (${F['b'+i][1].filter(q=>st[q.id]).length}/${F['b'+i][1].length} benar)</summary><table class="stack"><thead><tr><th>No.</th><th>Konsep</th><th>Kunci dicek ke slide</th><th>Status</th></tr></thead><tbody>${F['b'+i][1].map(q=>`<tr data-cq="${q.id}"><td>${q.no}</td><td>${esc(q.concept)}${q.koreksi?' <span class="tag">koreksi</span>':q.cek?' <span class="tag">perlu dicek</span>':''}</td><td>${q.slide?'cocok':'belum ketemu'}</td><td>${q.id in st?(st[q.id]?'benar':'salah'):'—'}</td></tr>`).join('')}</tbody></table></details>`).join('')}`;
  const sync=()=>{const n=F[$('#cf').value][1].length;$('#cinfo').textContent=n?n+' soal. Opsi selalu diacak.':'Tidak ada soal untuk pilihan ini.';};
  $('#cf').onchange=sync;sync();
  $('#cgo').onclick=()=>{const k=$('#cf').value,f=F[k];if(!f[1].length){toast('Tidak ada soal untuk pilihan ini.');return;}
    startSesi({cer:true,ids:f[1].map(q=>q.id),n:f[1].length,mode:$('#ct').value,urut:$('#co').value==='urut',label:'UAM Cerebrum'+(k==='all'?'':' · '+f[0])});};
}

/* ---------- Soal Drive 3.3 ---------- */
function vDrive(){
  const Q=DQ();
  if(!Q.length){$('#v').innerHTML='<section class="card"><h2>Soal Drive 3.3</h2><p class="warn">drive.js tidak termuat.</p></section>';return;}
  const st={};S.att.forEach(a=>a.items.forEach(i=>{if(i.id.startsWith('drv-'))st[i.id]=i.ok;}));
  const att=S.att.filter(a=>a.drv),nil=a=>Math.round(a.items.filter(i=>i.ok).length/a.items.length*100),last=att[att.length-1];
  const fol=[...new Set(DRV_FILE.map(f=>f.f))],per=DRV_FILE.map((f,i)=>Q.filter(q=>q.fi===i));
  const done=Q.filter(q=>q.id in st).length,ok=Q.filter(q=>st[q.id]).length;
  $('#v').innerHTML=`<section class="card"><h2>Soal Drive 3.3</h2>
  <p>${Q.length} soal dari ${DRV_FILE.length} PDF catatan belajar di folder Drive <a href="https://drive.google.com/drive/folders/1DneeaEJkV4ymtfVOPAJCDthmgNGO04lD" target="_blank" rel="noopener">3.3</a>. Ini soal latihan dari catatan, bukan soal resmi UAM. PDF UAM Cerebrum dari folder yang sama ada di halaman <a href="#cer">UAM Cerebrum</a>.</p>
  <div class="grid4">${card('Dikerjakan',done+' / '+Q.length,'')}${card('Dijawab benar',ok,'pada percobaan terakhir')}${card('Nilai terakhir',last?nil(last)+'%':'—',last?esc(last.label):'belum dikerjakan')}${card('Sesi',att.length,'')}</div>
  <div class="form">
   <label>Materi<select id="df" class="in"><option value="all">Semua materi (${Q.length})</option>${fol.map(d=>`<optgroup label="${esc(d)}">${DRV_FILE.filter(f=>f.f===d).length>1?`<option value="f:${esc(d)}">Semua ${esc(d)} (${Q.filter(q=>DRV_FILE[q.fi].f===d).length})</option>`:''}${DRV_FILE.map((f,i)=>f.f===d?`<option value="${i}">${esc(f.j)} (${per[i].length})</option>`:'').join('')}</optgroup>`).join('')}</select></label>
   <label>Pilih soal<select id="dp" class="in"><option value="all">Semua</option><option value="baru">Belum dikerjakan</option><option value="salah">Terakhir dijawab salah</option><option value="cek">Yang punya catatan (${Q.filter(q=>q.catatan).length})</option></select></label>
   <label>Jumlah soal<input id="dn" class="in" type="number" min="1" max="${Q.length}" value="20"></label>
   <label>Cara kerja<select id="dt" class="in"><option value="practice">Latihan (pembahasan langsung)</option><option value="exam">Simulasi ujian (kunci setelah diserahkan)</option></select></label>
   <label>Urutan soal<select id="do" class="in"><option value="acak">Acak</option><option value="urut">Sesuai nomor di PDF</option></select></label>
  </div>
  <p id="dinfo" class="muted"></p>
  <button class="btn pri" id="dgo">Mulai</button></section>
  <section class="card"><h2>Per materi</h2>
  <p class="muted">Tombol Mulai membuka semua soal materi itu dalam mode latihan, urut sesuai PDF.</p>
  <table class="stack"><thead><tr><th>Materi</th><th>Folder</th><th>Dikerjakan</th><th>Benar</th><th></th></tr></thead><tbody>${DRV_FILE.map((f,i)=>`<tr data-dq="${i}"><td><a href="${gdUrl(f.g)}" target="_blank" rel="noopener">${esc(f.j)}</a></td><td>${esc(f.f)}</td><td>${per[i].filter(q=>q.id in st).length}/${per[i].length}</td><td>${per[i].filter(q=>st[q.id]).length}</td><td><button class="btn pri sm" data-dgo="${i}">Mulai</button></td></tr>`).join('')}</tbody></table></section>
  <section class="card"><h2>Tentang kuncinya</h2><p>Kunci dan pembahasan diambil dari PDF dan tidak ada yang diubah. ${Q.filter(q=>q.catatan).length} soal diberi catatan karena slide atau PDF berbeda dari rujukan umum. Untuk ujian, ikuti slide dosen. PDF tidak memuat alasan tiap opsi salah, jadi bagian itu tidak ditampilkan.</p></section>`;
  const sel=()=>{const k=$('#df').value,p=$('#dp').value;return Q.filter(q=>(k==='all'||(k.startsWith('f:')?DRV_FILE[q.fi].f===k.slice(2):q.fi===+k))&&(p==='all'||(p==='baru'?!(q.id in st):p==='salah'?st[q.id]===false:!!q.catatan)));};
  const sync=()=>{const n=sel().length,m=Math.min(n,Math.max(1,+$('#dn').value||20));$('#dinfo').textContent=n?m+' soal dari '+n+' yang cocok. Opsi selalu diacak.':'Tidak ada soal untuk pilihan ini.';};
  ['df','dp','dn'].forEach(i=>$('#'+i).onchange=sync);sync();
  $('#dgo').onclick=()=>{const L=sel(),k=$('#df').value;if(!L.length){toast('Tidak ada soal untuk pilihan ini.');return;}
    startSesi({drv:true,ids:L.map(q=>q.id),n:Math.max(1,+$('#dn').value||20),mode:$('#dt').value,urut:$('#do').value==='urut',label:'Soal Drive'+(k==='all'?'':' · '+(k.startsWith('f:')?k.slice(2):DRV_FILE[+k].j))});};
  document.querySelectorAll('[data-dgo]').forEach(b=>b.onclick=()=>{const i=+b.dataset.dgo;startSesi({drv:true,ids:per[i].map(q=>q.id),n:per[i].length,mode:'practice',urut:true,label:'Soal Drive · '+DRV_FILE[i].j});});
}

/* ---------- kisi-kisi dosen ---------- */
function vKisi(){
  const Q=KQ();
  if(!Q.length){$('#v').innerHTML='<section class="card"><h2>Kisi-kisi Dosen</h2><p class="warn">kisi.js tidak termuat.</p></section>';return;}
  const st={};S.att.forEach(a=>a.items.forEach(i=>{if(i.id.startsWith('kisi-'))st[i.id]=i.ok;}));
  const att=S.att.filter(a=>a.kisi),nil=a=>Math.round(a.items.filter(i=>i.ok).length/a.items.length*100),last=att[att.length-1];
  const deps=[...new Set(KISI.map(k=>k.dep))],per=id=>Q.filter(q=>q.kisi===id),perD=d=>Q.filter(q=>kisiOf(q.kisi).dep===d);
  $('#v').innerHTML=`<section class="card"><h2>Kisi-kisi Dosen UAM & UAS 3.3</h2>
  <p>${Q.length} soal baru untuk ${KISI.length} submateri di kisi-kisi. Soalnya disusun dari kisi-kisi dan catatan slide, tidak diambil dari recall. Tiap submateri punya beberapa soal yang mirip supaya kelihatan pembedanya. Ini latihan, bukan bocoran soal ujian.</p>
  <div class="grid4">${card('Dikerjakan',Q.filter(q=>q.id in st).length+' / '+Q.length,'')}${card('Dijawab benar',Q.filter(q=>st[q.id]).length,'pada percobaan terakhir')}${card('Nilai terakhir',last?nil(last)+'%':'—',last?esc(last.label):'belum dikerjakan')}${card('Sesi',att.length,'')}</div>
  <div class="form">
   <label>Departemen<select id="kd" class="in"><option value="all">Semua (${Q.length})</option>${deps.map(d=>`<option value="${esc(d)}">${esc(d)} (${perD(d).length})</option>`).join('')}</select></label>
   <label>Pilih soal<select id="kp" class="in"><option value="all">Semua</option><option value="baru">Belum dikerjakan</option><option value="salah">Terakhir dijawab salah</option><option value="img">Soal gambar</option></select></label>
   <label>Jumlah soal<input id="kn" class="in" type="number" min="1" max="${Q.length}" value="30"></label>
   <label>Cara kerja<select id="kt" class="in"><option value="practice">Latihan (pembahasan langsung)</option><option value="exam">Simulasi ujian (kunci setelah diserahkan)</option></select></label>
  </div>
  <p id="kinfo" class="muted"></p>
  <button class="btn pri" id="kgo">Mulai campuran</button></section>
  ${deps.map(d=>`<h2 class="kdep">${esc(d)}</h2>${KISI.filter(k=>k.dep===d).map(k=>{const L=per(k.id);return `<details class="card" data-ks="${k.id}"><summary><b>${esc(k.j)}</b> <span class="muted">${L.filter(q=>st[q.id]).length}/${L.length} benar</span></summary>
   <div class="ktw"><table class="stack"><thead><tr>${k.h.map(x=>`<th>${esc(x)||'&nbsp;'}</th>`).join('')}</tr></thead><tbody>${k.r.map(r=>`<tr>${r.map((c,i)=>`<td>${i?esc(c)||'–':c?'<b>'+esc(c)+'</b>':'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <p><b>Cara membedakan</b></p><ul>${k.t.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
   <button class="btn pri" data-kgo="${k.id}">Latihan ${L.length} soal</button> <button class="btn" data-kcat="${k.id}">Baca catatan lengkap</button></details>`;}).join('')}`).join('')}
  <section class="card"><h2>Sumber</h2><p>Catatan dan kunci mengikuti catatan slide yang ada di aplikasi ini. ${Q.filter(q=>q.umum).length} soal memakai pengetahuan umum karena belum ditemukan di slide, dan diberi tanda di pembahasannya. Gambar CT adalah skema buatan, bukan foto asli. Gambar histopatologi yang bertuliskan “Skema” juga buatan.</p></section>`;
  const sel=()=>{const d=$('#kd').value,p=$('#kp').value;return (d==='all'?Q:perD(d)).filter(q=>p==='all'||(p==='baru'?!(q.id in st):p==='salah'?st[q.id]===false:!!q.img));};
  const n=()=>Math.max(1,+$('#kn').value||30);
  const sync=()=>{const c=sel().length;$('#kinfo').textContent=c?Math.min(c,n())+' soal dari '+c+' yang cocok. Soal dan opsi diacak.':'Tidak ada soal untuk pilihan ini.';};
  ['kd','kp','kn'].forEach(i=>$('#'+i).onchange=sync);sync();
  $('#kgo').onclick=()=>{const L=sel(),d=$('#kd').value;if(!L.length){toast('Tidak ada soal untuk pilihan ini.');return;}
    startSesi({kisi:true,ids:L.map(q=>q.id),n:n(),mode:$('#kt').value,label:'Kisi-kisi'+(d==='all'?'':' · '+d)});};
  document.querySelectorAll('[data-kcat]').forEach(b=>b.onclick=()=>{CATBUKA=b.dataset.kcat;location.hash='#catat';});
  document.querySelectorAll('[data-kgo]').forEach(b=>b.onclick=()=>{const k=kisiOf(b.dataset.kgo),L=per(k.id);startSesi({kisi:true,ids:L.map(q=>q.id),n:L.length,mode:'practice',urut:true,label:'Kisi-kisi · '+k.j});});
}

/* ---------- catatan materi kisi-kisi ---------- */
let CATBUKA='';
function catHtml(L){
  let o='',ul=false;const f=x=>{const u=x.endsWith('°');if(u)x=x.slice(0,-1).trim();return esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')+(u?' <abbr class="umum" title="Memuat pengetahuan umum, tidak ditemukan di catatan slide">°</abbr>':'');};
  L.forEach(x=>{const b=x.startsWith('- ');if(ul&&!b){o+='</ul>';ul=false;}
    if(x.startsWith('## '))o+='<h3>'+f(x.slice(3))+'</h3>';else if(b){if(!ul){o+='<ul>';ul=true;}o+='<li>'+f(x.slice(2))+'</li>';}else o+='<p>'+f(x)+'</p>';});
  return o+(ul?'</ul>':'');
}
const galeri=id=>{const L=typeof GAMBAR_PA!=='undefined'&&GAMBAR_PA[id];return L?`<h3>Gambar</h3><div class="gal">${L.map(g=>`<figure><img src="${g.src}" alt="${esc(g.j)}" loading="lazy"><figcaption><b>${esc(g.j)}</b><br>${esc(g.c)}<br><span class="muted">${esc(g.s)}</span></figcaption></figure>`).join('')}</div>`:'';};
function vCatat(){
  if(typeof CATATAN==='undefined'||typeof KISI==='undefined'){$('#v').innerHTML='<section class="card"><h2>Catatan Kisi-kisi</h2><p class="warn">catatan.js tidak termuat.</p></section>';return;}
  const deps=[...new Set(KISI.map(k=>k.dep))];
  $('#v').innerHTML=`<section class="card"><h2>Catatan materi kisi-kisi</h2>
  <p>Catatan untuk ${KISI.length} submateri di kisi-kisi dosen, disusun dari catatan slide. Tanda <abbr class="umum">°</abbr> berarti baris itu memuat pengetahuan umum yang tidak ditemukan di catatan slide, jadi cocokkan dengan dosen bila berbeda.</p>
  <div class="form"><label>Departemen<select id="cd" class="in"><option value="all">Semua</option>${deps.map(d=>`<option>${esc(d)}</option>`).join('')}</select></label>
  <label>Cari di catatan<input id="cq" class="in" type="search" placeholder="misalnya: Horner"></label></div>
  <button class="btn" id="cb">Buka semua</button> <button class="btn" id="ct">Tutup semua</button><p id="cinfo" class="muted"></p></section>
  ${KISI.map(k=>`<details class="card catat" data-cat="${k.id}"${CATBUKA===k.id?' open':''}><summary><b>${esc(k.j)}</b> <span class="muted">${esc(k.dep)}</span></summary>${catHtml(CATATAN[k.id])}${galeri(k.id)}
   <h3>Tabel ringkas</h3><div class="ktw"><table class="stack"><thead><tr>${k.h.map(x=>`<th>${esc(x)||'&nbsp;'}</th>`).join('')}</tr></thead><tbody>${k.r.map(r=>`<tr>${r.map((c,i)=>`<td>${i?esc(c)||'–':c?'<b>'+esc(c)+'</b>':'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <h3>Cara membedakan</h3><ul>${k.t.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
   <button class="btn pri" data-cgo="${k.id}">Latihan ${KQ().filter(q=>q.kisi===k.id).length} soal</button></details>`).join('')}`;
  const D=[...document.querySelectorAll('[data-cat]')];
  const saring=()=>{const d=$('#cd').value,s=$('#cq').value.trim().toLowerCase();let n=0;D.forEach(x=>{const k=kisiOf(x.dataset.cat),ok=(d==='all'||k.dep===d)&&(!s||x.textContent.toLowerCase().includes(s));x.hidden=!ok;if(ok)n++;});$('#cinfo').textContent=n+' submateri'+(s?' memuat “'+$('#cq').value.trim()+'”':'')+'.';};
  $('#cd').onchange=saring;$('#cq').oninput=saring;saring();
  $('#cb').onclick=()=>D.forEach(x=>{if(!x.hidden)x.open=true;});$('#ct').onclick=()=>D.forEach(x=>x.open=false);
  document.querySelectorAll('[data-cgo]').forEach(b=>b.onclick=()=>{const k=kisiOf(b.dataset.cgo),L=KQ().filter(q=>q.kisi===k.id);startSesi({kisi:true,ids:L.map(q=>q.id),n:L.length,mode:'practice',urut:true,label:'Kisi-kisi · '+k.j});});
  if(CATBUKA){const x=document.querySelector('[data-cat="'+CATBUKA+'"]');CATBUKA='';if(x)setTimeout(()=>x.scrollIntoView({block:'start'}),0);}
}

/* ---------- recall Aldosteron: UAM dan UAS terpisah ---------- */
function vAld(p){
  const Q=AQ(p),nm=ALDN[p],ot=p==='uam'?'uas':'uam';
  if(!Q.length){$('#v').innerHTML='<section class="card"><h2>'+nm+'</h2><p class="warn">aldosteron.js tidak termuat.</p></section>';return;}
  const st={};S.att.forEach(a=>a.items.forEach(i=>{if(i.id.startsWith('ald-'+p+'-'))st[i.id]=i.ok;}));
  const att=S.att.filter(a=>a.ald===p),nil=a=>Math.round(a.items.filter(i=>i.ok).length/a.items.length*100),last=att[att.length-1];
  const F={all:['Semua soal',Q],baru:['Belum dikerjakan',Q.filter(q=>!(q.id in st))],salah:['Terakhir dijawab salah',Q.filter(q=>st[q.id]===false)],kor:['Kuncinya dikoreksi',Q.filter(q=>q.koreksi)],asli:['Soal dan opsi dari PDF saja',Q.filter(q=>q.asal==='pdf')]};
  const sisa=ALD_SISA.filter(x=>x.p===p);
  $('#v').innerHTML=`<section class="card"><h2>${nm} 2025</h2>
  <p>${Q.length} soal dari PDF recall ${p.toUpperCase()} modul 3.3 angkatan Aldosteron. Semua nomor dipertahankan, termasuk yang berulang atau sudah ada di Recall UAM. Ini catatan mahasiswa, bukan soal resmi. Paket ${ALDN[ot]} ada di <a href="#ald${ot}">halamannya sendiri</a>.</p>
  <div class="grid4">${card('Dikerjakan',Q.filter(q=>q.id in st).length+' / '+Q.length,'')}${card('Dijawab benar',Q.filter(q=>st[q.id]).length,'pada percobaan terakhir')}${card('Nilai terakhir',last?nil(last)+'%':'—',last?esc(last.label):'belum dikerjakan')}${card('Nilai terbaik',att.length?Math.max(...att.map(nil))+'%':'—',att.length+' sesi')}</div>
  <div class="form">
   <label>Pilih soal<select id="af" class="in">${Object.keys(F).map(k=>`<option value="${k}">${F[k][0]} (${F[k][1].length})</option>`).join('')}</select></label>
   <label>Cara kerja<select id="at" class="in"><option value="practice">Latihan (pembahasan langsung)</option><option value="exam">Simulasi ujian (kunci setelah diserahkan)</option></select></label>
   <label>Urutan soal<select id="ao" class="in"><option value="urut">Sesuai nomor di PDF</option><option value="acak">Acak</option></select></label>
  </div>
  <p id="ainfo" class="muted"></p>
  <button class="btn pri" id="ago">Mulai</button></section>
  <section class="card"><h2>Kunci yang dikoreksi</h2><ul>${F.kor[1].map(q=>`<li><b>Nomor ${esc(q.no)}, ${esc(q.concept)}.</b> ${esc(q.koreksi)}</li>`).join('')}</ul></section>
  ${sisa.length?`<section class="card"><h2>Nomor yang tidak bisa dijadikan soal</h2><ul>${sisa.map(x=>`<li><b>Nomor ${esc(x.no)}.</b> ${esc(x.t)}<br><span class="muted">${esc(x.k)}</span>${pict(x)}</li>`).join('')}</ul></section>`:''}
  <details class="card"><summary><b>Daftar semua soal</b> (${Q.filter(q=>st[q.id]).length}/${Q.length} benar)</summary><table class="stack"><thead><tr><th>No.</th><th>Konsep</th><th>Asal</th><th>Kunci</th><th>Status</th></tr></thead><tbody>${Q.map(q=>`<tr data-aq="${q.id}"><td>${esc(q.no)}</td><td>${esc(q.concept)}</td><td>${{pdf:'PDF',sebagian:'sebagian',susun:'disusun'}[q.asal]}</td><td>${{pdf:'dari PDF',kosong:'tidak ditandai',koreksi:'dikoreksi'}[q.kunci]}</td><td>${q.id in st?(st[q.id]?'benar':'salah'):'—'}</td></tr>`).join('')}</tbody></table></details>`;
  const sync=()=>{const n=F[$('#af').value][1].length;$('#ainfo').textContent=n?n+' soal. Opsi selalu diacak.':'Tidak ada soal untuk pilihan ini.';};
  $('#af').onchange=sync;sync();
  $('#ago').onclick=()=>{const k=$('#af').value,f=F[k];if(!f[1].length){toast('Tidak ada soal untuk pilihan ini.');return;}
    startSesi({ald:p,ids:f[1].map(q=>q.id),n:f[1].length,mode:$('#at').value,urut:$('#ao').value==='urut',label:nm+(k==='all'?'':' · '+f[0])});};
}

/* ---------- exam simulator ---------- */
function vExam(){
  const deps=[...new Set(DATA.inv.filter(m=>qOf(m.k).length).map(m=>m.dep))];
  const mats=DATA.inv.filter(m=>qOf(m.k).length);
  $('#v').innerHTML=`<section class="card"><h2>Custom exam builder</h2>
  <p class="muted">Soal dan opsi diacak. Dalam mode ujian, kunci dan pembahasan baru muncul setelah diserahkan.</p>
  <div class="form">
   <label>Mode<select id="xmode" class="in"><option value="all">Gabungan semua materi</option><option value="dep">Per departemen</option><option value="mat">Per materi</option><option value="sk">Per skenario PBL</option><option value="wrong">Soal yang pernah salah</option><option value="new">Soal yang belum pernah dikerjakan</option><option value="hard">Khusus soal sulit</option><option value="kisi">Kisi-kisi Dosen (${KQ().length} soal)</option><option value="uam">Recall UAM 3.3 (pasti + perkiraan)</option><option value="cer">UAM Cerebrum (73 soal)</option><option value="drv">Soal Drive 3.3 (522 soal)</option><option value="alduam">UAM Aldosteron (${AQ('uam').length} soal)</option><option value="alduas">UAS Aldosteron (${AQ('uas').length} soal)</option><option value="uamtopik">Bank slide bertopik UAM</option></select></label>
   <label id="lbD" hidden>Departemen<select id="xdep" class="in">${deps.map(d=>`<option>${esc(d)}</option>`).join('')}</select></label>
   <label id="lbM" hidden>Materi<select id="xmat" class="in">${mats.map(m=>`<option value="${m.k}">${esc(m.topik)}</option>`).join('')}</select></label>
   <label id="lbS" hidden>Skenario<select id="xsk" class="in">${TUTOR.map(t=>`<option value="${t.n}">${t.n}. ${esc(t.j)}</option>`).join('')}</select></label>
   <label>Tingkat kesulitan<select id="xdiff" class="in"><option value="">Semua</option><option>mudah</option><option>sedang</option><option>sulit</option></select></label>
   <label>Jumlah soal<input id="xn" class="in" type="number" min="1" max="100" value="20"></label>
   <label>Cara kerja<select id="xtype" class="in"><option value="exam">Exam mode (kunci disembunyikan)</option><option value="practice">Practice mode (umpan balik langsung)</option></select></label>
  </div>
  <p id="xinfo" class="muted"></p>
  <button class="btn pri" id="xgo">Mulai ujian</button></section>
  <section class="card"><h2>Riwayat ujian</h2>${histTable()}</section>`;
  const sync=()=>{const m=$('#xmode').value;
    $('#lbD').hidden=m!=='dep'; $('#lbM').hidden=m!=='mat'; $('#lbS').hidden=m!=='sk';
    const n=pick(opt()).length; $('#xinfo').textContent=n?`${n} soal tersedia untuk filter ini.`:'Tidak ada soal yang cocok. Longgarkan filter atau tunggu bank soal materi itu dibuat.';};
  const opt=()=>{const m=$('#xmode').value;const o={mode:$('#xtype').value,n:+$('#xn').value,diff:$('#xdiff').value};
    if(m==='dep'){o.dep=$('#xdep').value;o.label='Ujian '+o.dep;}
    else if(m==='mat'){o.mats=[$('#xmat').value];o.label=matOf($('#xmat').value).topik;}
    else if(m==='sk'){o.sk=$('#xsk').value;o.label='Skenario '+o.sk+': '+TUTOR[+o.sk-1].j;}
    else if(m==='uam'){o.uam=true;o.label='Recall UAM 3.3';}
    else if(m==='drv'){o.drv=true;o.label='Soal Drive 3.3';}
    else if(m==='kisi'){o.kisi=true;o.label='Kisi-kisi Dosen';}
    else if(m==='alduam'||m==='alduas'){o.ald=m.slice(3);o.label=ALDN[o.ald];}
    else if(m==='cer'){o.cer=true;o.label='UAM Cerebrum';}
    else if(m==='uamtopik'){o.ids=Object.keys(UT().map);o.label='Bank slide bertopik UAM';}
    else if(['wrong','new','hard'].includes(m)){o.only=m;o.label={wrong:'Soal pernah salah',new:'Soal baru',hard:'Soal sulit'}[m];}
    else o.label='Ujian gabungan';
    return o;};
  ['xmode','xdep','xmat','xsk','xdiff','xn','xtype'].forEach(i=>$('#'+i).onchange=sync);
  $('#xgo').onclick=()=>startSesi(opt()); sync();
}
function histTable(){
  if(!S.att.length)return '<p class="muted">Belum ada percobaan.</p>';
  return `<table class="stack"><thead><tr><th>Tanggal</th><th>Sesi</th><th>Mode</th><th>Nilai</th><th>Waktu</th></tr></thead><tbody>`+
  S.att.slice().reverse().map(a=>{const b=a.items.filter(i=>i.ok).length;
   return `<tr><td>${a.d.slice(0,10)}</td><td>${esc(a.label)}</td><td>${a.mode}</td><td><b>${Math.round(b/a.items.length*100)}%</b> (${b}/${a.items.length})</td><td>${Math.floor(a.sec/60)}m ${a.sec%60}s</td></tr>`;}).join('')+'</tbody></table>';
}

/* ---------- flashcard ---------- */
const IVL=[0,1,3,7,16,35];
function fcDue(){const t=today();return DATA.q.filter(q=>{const c=S.fc[q.id];return !c||c.due<=t;});}
function vFc(){
  const mats=DATA.inv.filter(m=>qOf(m.k).length);
  $('#v').innerHTML=`<section class="card"><h2>Flashcard dan pengulangan terjadwal</h2>
  <p class="muted">Kartu dibuat dari bank soal: depan konsep dan pertanyaan, belakang jawaban, penjelasan, dan sumber slide. Kartu yang sulit kembali lebih cepat.</p>
  <div class="row"><select id="fcm" class="in"><option value="">Semua materi</option>${mats.map(m=>`<option value="${m.k}">${esc(m.topik)}</option>`).join('')}<option value="__w">Khusus materi yang sering salah</option></select>
  <button class="btn pri" id="fcs">Mulai</button></div>
  <p class="muted">${fcDue().length} kartu jatuh tempo hari ini dari ${DATA.q.length} kartu.</p></section><div id="fcbox"></div>`;
  $('#fcm').onchange=()=>{}; $('#fcs').onclick=()=>{
    const v=$('#fcm').value; let pool;
    if(v==='__w'){const ids=new Set(S.wrong.map(w=>w.id));pool=DATA.q.filter(q=>ids.has(q.id));}
    else pool=v?qOf(v):DATA.q.slice();
    const t=today(); const due=pool.filter(q=>{const c=S.fc[q.id];return !c||c.due<=t;});
    const use=(due.length?due:pool).slice();
    for(let i=use.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[use[i],use[j]]=[use[j],use[i]];}
    fcRun(use,0);};
}
function fcRun(list,i){
  if(i>=list.length){$('#fcbox').innerHTML='<section class="card"><h2>Selesai</h2><p>Semua kartu pada sesi ini sudah dinilai.</p></section>';return;}
  const q=list[i],m=matOf(q.m);
  $('#fcbox').innerHTML=`<section class="card fc"><div class="qhead"><span>${esc(m.topik)} · kartu ${i+1}/${list.length}</span><span class="tag">${q.diff}</span></div>
  <p class="muted">${esc(q.concept)}</p><p class="stem">${esc(q.stem)}</p>${pict(q)}
  <button class="btn pri" id="flip">Lihat jawaban</button><div id="back" hidden>
   <p class="ansx"><b>Jawaban:</b> ${esc(q.opts[q.ans])}</p><p>${esc(q.why)}</p>
   <p class="muted">${esc(m.file)}, ${esc(q.ref)}</p>
   <div class="row">${['Belum paham','Sulit','Cukup paham','Sudah paham'].map((l,g)=>`<button class="btn" data-g="${g}">${l}</button>`).join('')}</div></div></section>`;
  $('#flip').onclick=()=>{$('#back').hidden=false;$('#flip').hidden=true;};
  document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{
    const g=+b.dataset.g,c=S.fc[q.id]||{lv:0};
    c.lv=g===0?0:(g===1?Math.max(0,c.lv-1):Math.min(IVL.length-1,c.lv+1));
    const d=new Date();d.setDate(d.getDate()+IVL[c.lv]);
    c.due=dstr(d);c.last=today();S.fc[q.id]=c;save();fcRun(list,i+1);});
}

/* ---------- catatan salah ---------- */
function vWrong(){
  if(!S.wrong.length){$('#v').innerHTML='<section class="card"><h2>Catatan salah</h2><p class="muted">Belum ada jawaban salah yang tercatat. Catatan ini terisi otomatis setiap kali sesi latihan atau ujian diserahkan.</p></section>';return;}
  const byW={};S.wrong.forEach(w=>{const k=w.why||'Belum diklasifikasi';(byW[k]=byW[k]||[]).push(w);});
  let h=`<section class="card"><h2>Ringkasan penyebab</h2><table class="stack"><thead><tr><th>Penyebab</th><th>Jumlah</th></tr></thead><tbody>${Object.entries(byW).sort((a,b)=>b[1].length-a[1].length).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v.length}</td></tr>`).join('')}</tbody></table>
  <div class="row"><button class="btn pri" id="redo">Kerjakan ulang semua soal yang pernah salah (${S.wrong.length})</button></div></section>`;
  h+=S.wrong.slice().reverse().map(w=>{const q=qById(w.id);if(!q)return'';const m=matOf(q.m);
   return `<details class="card rev bad"><summary>${esc(m.topik)} — ${esc(q.concept)}${q.kisi?' <span class="tag">Kisi-kisi</span>':q.ald?' <span class="tag">'+ALDN[q.ald]+'</span>':q.drv?' <span class="tag">Soal Drive</span>':q.cer?' <span class="tag">UAM Cerebrum</span>':q.uam?' <span class="tag">recall UAM</span>':''}${w.fixed?' <span class="tag">sudah benar '+w.fixed+'</span>':''}</summary>
   <p class="stem">${esc(q.stem)}</p>${pict(q)}
   <p><b>Jawaban saya:</b> ${w.sel===null?'kosong':esc(q.opts[w.sel])}<br><b>Jawaban benar:</b> ${esc(q.opts[q.ans])}</p>
   <p>${esc(q.why)}</p>${bedaH(q)}
   <p class="muted">${srcLine(q)} · Salah ${w.n}× · Terakhir ${w.d}</p>
   <label>Penyebab: <select class="in sm" data-w2="${w.id}"><option value="">—</option>${ERRK.map(e=>`<option${w.why===e?' selected':''}>${e}</option>`).join('')}</select></label></details>`;}).join('');
  $('#v').innerHTML=h;
  $('#redo').onclick=()=>startSesi({only:'wrong',mode:'practice',n:S.wrong.length,label:'Ulang soal pernah salah'});
  document.querySelectorAll('[data-w2]').forEach(s=>s.onchange=()=>{const w=S.wrong.find(x=>x.id===s.dataset.w2);w.why=s.value;save();toast('Disimpan.');});
}

/* ---------- pembahasan Step 4–6 tutorial ---------- */
function tsSrc(arr){return (arr||[]).map(x=>{const m=DATA.inv.find(i=>i.k===x);
  if(!m) return esc(x);
  return m.gd?`<a href="https://drive.google.com/file/d/${esc(m.gd)}/view" target="_blank" rel="noopener">PPT ${esc(m.topik)}</a>`:'PPT '+esc(m.topik);}).join(' · ');}
function tstepBlock(n){
 const d=(typeof TSTEP!=='undefined')&&TSTEP[n]; if(!d) return '';
 const usl=d.loSrc==='usulan';
 const badge=usl?'<span class="tsbadge usl">LO usulan</span>':'<span class="tsbadge kel">LO kelompok</span>';
 const peta=d.peta.map((b,i)=>`${i?'<div class="tsarr">↓</div>':''}<div class="tsnode"><b>${esc(b.h)}</b><ul>${b.i.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
 const s6=d.lo.map((l,i)=>`<details><summary>LO ${i+1}. ${esc(l.t)}</summary>
   <div class="tsinti"><b>Inti:</b> ${esc(l.inti)}</div>
   <ul>${l.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <div class="tskait"><b>Kaitan dengan pasien:</b> ${esc(l.k)}</div>
   <p class="tssrc">Sumber: ${tsSrc(l.src)}</p></details>`).join('');
 const refs=(d.keys||[]).length?`<p class="tssrc"><b>PPT yang dipakai:</b> ${tsSrc(d.keys)}</p>`:'<p class="tssrc">Belum ada PPT kuliah untuk skenario ini di MEDLEARN.</p>';
 const ext=(d.ext||[]).length?`<p class="tssrc"><b>Sumber lain:</b> ${d.ext.map(esc).join(' · ')}</p>`:'';
 return `<details class="ts" data-ts="${n}"><summary>Pembahasan Step 4–6</summary>
  <div class="tsdx"><b>Diagnosis kerja:</b> ${esc(d.dx)}</div>
  <details open><summary>Step 4 — Peta konsep</summary><div class="tsflow">${peta}</div></details>
  <details><summary>Step 5 — Learning objective ${badge}</summary>
   ${usl?'<p class="muted">Kelompok belum menulis LO skenario ini. LO di bawah disusun mengikuti pola LO kelompok di Skenario 1 dan 2; sesuaikan dengan hasil diskusi.</p>':'<p class="muted">LO persis seperti di dokumen kelompok.</p>'}
   <ol class="tslo">${d.lo.map(l=>`<li>${esc(l.t)}</li>`).join('')}</ol></details>
  <details><summary>Step 6 — Belajar mandiri (${d.lo.length} LO)</summary>${s6}</details>
  <details><summary>Jebakan klinis</summary><ul class="tsjeb">${d.jeb.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
  ${refs}${ext}
 </details>`;
}

/* ---------- PBL ---------- */
function vPbl(){
  let h='';
  TUTOR.forEach(t=>{const p=S.pbl[t.n]||{};
   h+=`<section class="card"><h2>Skenario ${t.n}: ${esc(t.j)}</h2>
   <table class="stack"><tbody><tr><td>Sesi 1</td><td>${esc(t.s1)} · ${esc(t.t1)}</td></tr><tr><td>Sesi 2</td><td>${esc(t.s2)} · ${esc(t.t2)}</td></tr></tbody></table>
   <details><summary>Teks skenario</summary><p class="stem">${esc(SK_TEKS[t.n])}</p></details>
   ${tstepBlock(t.n)}
   <h3>Ceklist seven jumps</h3><div class="jl">${JUMPS.map((j,i)=>`<label class="ck"><input type="checkbox" data-j7="${t.n}|${i}"${p['j'+i]?' checked':''}> Step ${i+1}. ${esc(j)}</label>`).join('')}</div>
   <h3>Catatan</h3>
   ${[['kata','Kata sulit dan klarifikasi istilah'],['rm','Rumusan masalah'],['bs','Brainstorming'],['peta','Peta konsep'],['lo','Learning objective'],['ref','Referensi'],['mandiri','Hasil belajar mandiri'],['disk','Hasil diskusi dan koreksi tutor'],['ev','Evaluasi akhir']].map(([k,l])=>
     `<label class="fl"><span>${l}</span><textarea class="in ta" data-pb="${t.n}|${k}" placeholder="…">${esc(p[k]||'')}</textarea></label>`).join('')}
   <h3>Materi terkait</h3><p class="muted">${DATA.inv.filter(m=>m.sk.includes(t.n)).map(m=>esc(m.topik)).join(' · ')||'belum dipetakan'}</p>
   ${DATA.q.some(q=>matOf(q.m).sk.includes(t.n))?`<button class="btn pri" data-sx="${t.n}">Latihan soal skenario ini</button>`:'<p class="warn">Bank soal untuk materi skenario ini belum lengkap.</p>'}
   </section>`;});
  $('#v').innerHTML=h;
  document.querySelectorAll('[data-j7]').forEach(c=>c.onchange=()=>{const[n,i]=c.dataset.j7.split('|');S.pbl[n]=S.pbl[n]||{};S.pbl[n]['j'+i]=c.checked;save();});
  document.querySelectorAll('[data-pb]').forEach(t=>t.onchange=()=>{const[n,k]=t.dataset.pb.split('|');S.pbl[n]=S.pbl[n]||{};S.pbl[n][k]=t.value;save();toast('Catatan skenario disimpan.');});
  document.querySelectorAll('[data-sx]').forEach(b=>b.onclick=()=>startSesi({sk:b.dataset.sx,mode:'practice',n:20,label:'Skenario '+b.dataset.sx}));
}


/* ---------- video pembelajaran skill lab ---------- */
let VOPEN=null;
const AGRO='https://www.youtube.com/@agromedis';
const ytAgro=q=>AGRO+'/search?query='+encodeURIComponent(q);
const ytCari=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
// VID[k] = {q: kata kunci pencarian, v: [{u:url, t:judul, ch:kanal, n:cakupan}]}
// v hanya berisi video yang sudah diverifikasi judul dan kanalnya. Jangan tambah link tanpa verifikasi.
const VID={
 s1:{q:'anamnesis psikiatri wawancara psikiatri',v:[]},
 s2:{q:'pemeriksaan status mental psikiatri',v:[
   {u:'https://www.youtube.com/watch?v=awEgBvsTy_c',t:'Cara Cek status Mental (Anamnesis Psikiatri) | PANDUAN OSCE MEDTOOLS.ID',ch:'MEDTOOLS ID | Prepare a Doctor',n:'Durasi 6:49. Isi menurut bab video: cara menilai status mental secara sistematis dengan dua jembatan keledai, lalu interpretasi dan simulasi'}]},
 s3:{q:'pemeriksaan patrick kontra patrick sakroiliaka',v:[
   {u:'https://www.youtube.com/watch?v=7EDRQbg24_4',t:'TRAMED TES PATRICK DAN KONTRA PATRICK Vajra Yeshie Kusala 060601221041 || FKUC',ch:'Vajra Yeshie',n:'Durasi 1:34. Peragaan tes Patrick dan kontra Patrick'}]},
 s4:{q:'pemeriksaan tingkat kesadaran kualitatif kuantitatif',v:[]},
 s5:{q:'pemeriksaan sensorik neurologi raba nyeri suhu propioseptif',v:[
   {u:'https://www.youtube.com/watch?v=pBWgx0Y5IEk',t:'Cara Periksa Sensorik Lengkap (Mapping Dermatom & Teknik Raba Nyeri Suhu) | PANDUAN MEDTOOLS.ID',ch:'MEDTOOLS ID | Prepare a Doctor',n:'Durasi 4:20. Mapping dermatom, raba, nyeri, suhu, simulasi dan interpretasi'}]},
 s6:{q:'pemeriksaan refleks fisiologis biseps triseps patella achilles',v:[
   {u:'https://www.youtube.com/watch?v=XGoIrz1Sj8w',t:'Pendpro Class: Keterampilan Klinis Pemeriksaan Refleks Fisiologis, Patologis, dan Primitif',ch:'BEM FK UBAYA',n:'Refleks biseps, triseps, brachioradialis, patella, achilles'}]},
 s7:{q:'pemeriksaan refleks patologis hoffman tromner klonus rossolimo',v:[
   {u:'https://www.youtube.com/watch?v=XGoIrz1Sj8w',t:'Pendpro Class: Keterampilan Klinis Pemeriksaan Refleks Fisiologis, Patologis, dan Primitif',ch:'BEM FK UBAYA',n:'Mencakup Hoffmann-Tromner; Rossolimo dan Mendel-Bechterew tidak disebut di deskripsi'},
   {u:'https://www.youtube.com/watch?v=Pbt1b5noY3Y',t:'TRAKLINDAS 5 - PEMERIKSAAN REFLEK PATOLOGIS',ch:'Agromedis TV',n:'Durasi 16:08. Peragaan pemeriksaan refleks patologis'},
   {u:'https://www.youtube.com/watch?v=PcMjdzx2TIY',t:'Pemeriksaan Reflek Patologis bersama DR. dr. Herpan Syafii Harahap, Sp.N., Subsp.NGD(K)., M.Biomed',ch:'prodi Neurologi FKIK UNRAM',n:'Durasi 2:29. Peragaan refleks patologis oleh dokter spesialis saraf'}]},
 s8:{q:'pemeriksaan refleks patologis babinski chaddock oppenheim gordon schaeffer',v:[
   {u:'https://www.youtube.com/watch?v=XGoIrz1Sj8w',t:'Pendpro Class: Keterampilan Klinis Pemeriksaan Refleks Fisiologis, Patologis, dan Primitif',ch:'BEM FK UBAYA',n:'Mencakup Babinski, Chaddock, Oppenheim, Gordon, Schaeffer, Gonda'},
   {u:'https://www.youtube.com/watch?v=Pbt1b5noY3Y',t:'TRAKLINDAS 5 - PEMERIKSAAN REFLEK PATOLOGIS',ch:'Agromedis TV',n:'Durasi 16:08. Peragaan pemeriksaan refleks patologis'},
   {u:'https://www.youtube.com/watch?v=PcMjdzx2TIY',t:'Pemeriksaan Reflek Patologis bersama DR. dr. Herpan Syafii Harahap, Sp.N., Subsp.NGD(K)., M.Biomed',ch:'prodi Neurologi FKIK UNRAM',n:'Durasi 2:29. Peragaan refleks patologis oleh dokter spesialis saraf'}]},
 s9:{q:'pemeriksaan rangsang meningeal kaku kuduk brudzinski kernig laseque',v:[
   {u:'https://www.youtube.com/watch?v=cPV_MAFJAe0',t:'TRAKLINDAS 5 - PEMERIKSAAN TANDA MENINGEAL',ch:'Agromedis TV',n:'Durasi 9:26. Peragaan pemeriksaan tanda meningeal'}]},
 s10:{q:'pemeriksaan motorik tonus kekuatan otot neurologi',v:[]}
};
const ytId=u=>{const m=String(u).match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:'';};
/* Modul keterampilan tertulis dari kampus lain, isinya dicek lewat pembacaan langsung (Des 2026).
   Bukan ceklist resmi FK UNWAHAS; ceklist resmi tetap yang ada di halaman ini. */
const BACA_SRC={
 unej1:{t:'Modul Keterampilan Medik Semester 5: Neuropsikiatri 1 (FK Universitas Jember, 2019)',u:'https://repository.unej.ac.id/jspui/bitstream/123456789/93227/1/F.%20K_Modul_Nindya%20Shinta%20R_Neuropsikiatri%201.pdf'},
 unej2:{t:'Modul Keterampilan Medik Semester 5: Neuropsikiatri 2 (FK Universitas Jember, 2019)',u:'https://repository.unej.ac.id/jspui/bitstream/123456789/93228/1/F.%20K_Modul_Nindya%20Shinta%20R_Neuropsikiatri%202.pdf'},
 unhas6:{t:'Manual 6 CSL IV Neurologi: Pemeriksaan Neurologik Lainnya (FK Universitas Hasanuddin, 2018)',u:'https://kedokteran.med.unhas.ac.id/wp-content/uploads/2018/08/MANUAL-6-CSL-IV-NEUROLOGI.pdf'},
 unsoed:{t:'Modul Skillab: Pemeriksaan Sensorik, Posisi, Keseimbangan dan Koordinasi (Lab. Keterampilan Medik Unsoed)',u:'https://fk.unsoed.ac.id/wp-content/uploads/modul%20labskill/modul%20B3/Modul%20B3%20-%20Pemeriksaan%20Sensorik.pdf'}};
const BACA={s1:[['unej1','Anamnesis psikiatri dan pemeriksaan status mental tercantum sebagai kompetensi'],['unej2','Kompetensi yang sama, jilid 2']],
 s2:[['unej1','Anamnesis psikiatri dan pemeriksaan status mental'],['unej2','Jilid 2']],
 s3:[['unhas6','Penuntun langkah demi langkah tes Patrick dan kontra-Patrick, beserta interpretasi']],
 s4:[],
 s5:[['unsoed','Raba, nyeri, suhu, getar, posisi, stereognosis, grafestesia, diskriminasi dua titik; ceklist skala 0–2 untuk raba, nyeri superfisial, posisi, keseimbangan-koordinasi'],['unej1','Pemeriksaan sistem sensoris tercantum sebagai kompetensi']],
 s6:[['unej1','Pemeriksaan refleks fisiologis dan patologis tercantum sebagai kompetensi']],
 s7:[['unej1','Pemeriksaan refleks fisiologis dan patologis']],
 s8:[['unej1','Pemeriksaan refleks fisiologis dan patologis']],
 s9:[['unhas6','Penuntun kaku kuduk, Kernig, Brudzinski I–IV, Laseque'],['unej1','Pemeriksaan tanda meningeal tercantum sebagai kompetensi']],
 s10:[['unej1','Pemeriksaan sistem motorik dan koordinasi tercantum sebagai kompetensi'],['unsoed','Bagian keseimbangan dan koordinasi beserta ceklistnya']]};
function bacaBlock(k){const L=BACA[k]||[];
 return `<details class="vid baca"><summary>Bacaan pendamping (${L.length})</summary>${L.length?`<ul class="rec2">${L.map(([s,n])=>`<li><a href="${esc(BACA_SRC[s].u)}" target="_blank" rel="noopener">${esc(BACA_SRC[s].t)}</a><br><span class="muted">${esc(n)}</span></li>`).join('')}</ul>
 <p class="muted">Modul kampus lain untuk memahami langkah pemeriksaan. Penilaian OSCE tetap mengikuti ceklist resmi FK UNWAHAS di atas.</p>`:'<p class="warn">Belum ada modul tertulis yang terverifikasi untuk keterampilan ini.</p>'}</details>`;}
function vidBlock(k){
 const d=VID[k]||{q:'',v:[]}, pin=(S.skill[k]||{}).vid||'';
 const list=d.v.map(x=>`<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>
   <span class="muted"> — ${esc(x.ch)}</span><br><span class="muted">${esc(x.n)}</span></li>`).join('');
 return `<details class="vid"${VOPEN===k?' open':''}><summary>Video pembelajaran</summary>
  <div class="row"><a class="btn" href="${esc(ytAgro(d.q))}" target="_blank" rel="noopener">Cari di Agromedis TV</a>
  <a class="btn" href="${esc(ytCari(d.q+' skill lab kedokteran'))}" target="_blank" rel="noopener">Cari di YouTube</a></div>
  ${list?`<p class="muted" style="margin-top:10px">Video terverifikasi:</p><ul class="rec2">${list}</ul>`
        :`<p class="warn" style="margin-top:10px">Belum ada video terverifikasi. Cari lewat tombol di atas, lalu sematkan di bawah.</p>`}
  <label class="fl"><span>Sematkan video pilihan saya (tempel URL YouTube)</span>
   <input class="in" data-sv="${k}" value="${esc(pin)}" placeholder="https://www.youtube.com/watch?v=..."></label>
  ${pin&&ytId(pin)?`<p><a href="${esc(pin)}" target="_blank" rel="noopener">Buka video yang saya sematkan</a></p>`
    :(pin?`<p class="warn">URL itu bukan tautan video YouTube yang dikenali.</p>`:'')}
 </details>`;
}


/* ---------- peta konsep ---------- */
let MAPSK=null;
const DEPCOL={'Patologi Klinik':1,'Mikrobiologi':2,'Patologi Anatomi':3,'Parasitologi':4,'Farmakologi':5,
 'Radiologi':6,'Rehab Medik':7,'Psikiatri':8,'IKM':9,'Saraf':10};
function mapSvg(sk){
  const mats=DATA.inv.filter(m=>m.sk.includes(sk));
  if(!mats.length) return '<p class="warn">Tidak ada materi yang dipetakan ke skenario ini.</p>';
  const deps=[...new Set(mats.map(m=>m.dep))];
  const rowH=34, pad=26, H=Math.max(deps.length*70, mats.length*rowH)+pad*2;
  const xs=70, xd=255, xm=430, W=760;
  let rows=[], y=pad+16;
  deps.forEach(d=>{const ms=mats.filter(m=>m.dep===d); const y0=y;
    ms.forEach(m=>{rows.push({d:d,m:m,y:y}); y+=rowH;});
    rows.filter(r=>r.d===d).forEach(r=>r.dy=(y0+y-rowH)/2);});
  const Hf=y+pad;
  const ymid=Hf/2;
  const col=d=>'var(--c'+(DEPCOL[d]||1)+')';
  let g='';
  deps.forEach(d=>{const r=rows.find(x=>x.d===d);
    g+=`<path d="M${xs+78} ${ymid} C${xs+150} ${ymid}, ${xd-80} ${r.dy}, ${xd-6} ${r.dy}" fill="none" stroke="${col(d)}" stroke-width="1.6" opacity=".55"/>`;});
  rows.forEach(r=>{
    g+=`<path d="M${xd+92} ${r.dy} C${xd+140} ${r.dy}, ${xm-40} ${r.y}, ${xm-6} ${r.y}" fill="none" stroke="${col(r.d)}" stroke-width="1.4" opacity=".4"/>`;});
  deps.forEach(d=>{const r=rows.find(x=>x.d===d);
    g+=`<g><rect x="${xd-6}" y="${r.dy-15}" width="98" height="30" rx="8" fill="${col(d)}" opacity=".15"/>
    <rect x="${xd-6}" y="${r.dy-15}" width="98" height="30" rx="8" fill="none" stroke="${col(d)}" stroke-width="1.4"/>
    <text x="${xd+43}" y="${r.dy+4}" text-anchor="middle" font-size="11" fill="var(--ink)">${esc(d.length>14?d.slice(0,13)+'…':d)}</text></g>`;});
  rows.forEach(r=>{const n=qOf(r.m.k).length, sc=scoreOf(r.m.k);
    const lbl=r.m.topik.length>44?r.m.topik.slice(0,43)+'…':r.m.topik;
    g+=`<g class="mn" data-mk="${r.m.k}" style="cursor:pointer">
    <rect x="${xm-6}" y="${r.y-13}" width="${W-xm-14}" height="26" rx="7" fill="var(--pa)" stroke="${col(r.d)}" stroke-width="1.2"/>
    <text x="${xm+6}" y="${r.y+4}" font-size="11.5" fill="var(--ink)">${esc(lbl)}</text>
    <text x="${W-24}" y="${r.y+4}" text-anchor="end" font-size="10.5" fill="var(--mut)">${n?n+' soal':'—'}${sc===null?'':' · '+sc+'%'}</text></g>`;});
  const t=TUTOR[sk-1];
  g=`<g><rect x="${xs-62}" y="${ymid-30}" width="140" height="60" rx="10" fill="var(--ac)" opacity=".12"/>
   <rect x="${xs-62}" y="${ymid-30}" width="140" height="60" rx="10" fill="none" stroke="var(--ac)" stroke-width="1.8"/>
   <text x="${xs+8}" y="${ymid-6}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Skenario ${sk}</text>
   <text x="${xs+8}" y="${ymid+12}" text-anchor="middle" font-size="10" fill="var(--mut)">${esc(t.j.length>18?t.j.slice(0,17)+'…':t.j)}</text></g>`+g;
  return `<svg viewBox="0 0 ${W} ${Hf}" class="cmap" role="img" aria-label="Peta konsep skenario ${sk}">${g}</svg>`;
}
function vMap(){
  const sks=TUTOR.map(t=>t.n).filter(n=>DATA.inv.some(m=>m.sk.includes(n)));
  if(MAPSK===null) MAPSK=sks[0];
  const orphan=DATA.inv.filter(m=>!m.sk.length);
  $('#v').innerHTML=`<section class="card"><h2>Peta konsep modul</h2>
  <p class="muted">Peta ini dibentuk dari pemetaan materi ke skenario di inventaris, bukan dari hubungan antarkonsep yang dikarang. Garis berarti "materi ini dipakai pada skenario tersebut". Ketuk kotak materi untuk membuka detailnya.</p>
  <div class="row">${sks.map(n=>`<button class="btn${n===MAPSK?' pri':''}" data-mp="${n}">Skenario ${n}</button>`).join('')}</div>
  <p style="margin:12px 0 4px"><b>${esc(TUTOR[MAPSK-1].j)}</b></p>
  <div class="mapw">${mapSvg(MAPSK)}</div>
  <p class="muted">${DATA.inv.filter(m=>m.sk.includes(MAPSK)).length} materi dari ${[...new Set(DATA.inv.filter(m=>m.sk.includes(MAPSK)).map(m=>m.dep))].length} departemen.</p></section>
  ${orphan.length?`<section class="card"><h2>Belum dipetakan ke skenario mana pun</h2>
   <p class="muted">${orphan.map(m=>esc(m.topik)).join(' · ')}</p>
   <p class="muted">Materi ini tetap punya bank soal, hanya saja buku panduan tidak mengaitkannya ke satu skenario tertentu.</p></section>`:''}`;
  document.querySelectorAll('[data-mp]').forEach(b=>b.onclick=()=>{MAPSK=+b.dataset.mp;vMap();});
  document.querySelectorAll('.mn').forEach(g=>g.onclick=()=>{const k=g.dataset.mk;location.hash='#mat';setTimeout(()=>detail(k),0);});
}

/* ---------- referensi ---------- */
// Sumber yang benar-benar tercetak di dalam slide atau buku panduan. Jangan tambah entri
// yang tidak terbaca langsung dari berkasnya.
const SUMBER=[
 {m:'saraf-infeksi',t:'Jannis J, Hendrik F. Med J Indonesia 2006;15:236-41',n:'Angka mortalitas meningitis 41,8% dan prediktor kematian'},
 {m:'mikro-virus',t:'Kemenkes RI. Buku Tata Laksana GPHR Rabies 2023 REV-3',n:'Kategori pajanan WHO dan alur tata laksana gigitan hewan penular rabies'},
 {m:'mikro-virus',t:'Murray PR et al. Medical Microbiology, 9th ed., Figure 54-4',n:'Bagan patogenesis infeksi enterovirus'},
 {m:'mikro-virus',t:'Tahmina A. JOJ Public Health 2017;1(4)',n:'Gambar poliovirus'},
 {m:'ikm-keluarga',t:'UU No 10 tahun 1992',n:'Batasan keluarga dan metoda APGAR Keluarga'},
 {m:'ikm-keluarga',t:'PP No 21 tahun 1994',n:'Delapan fungsi keluarga'},
 {m:'ikm-keluarga',t:'Goldenberg, 1980',n:'Sembilan bentuk keluarga'},
 {m:'ikm-keluarga',t:'Sussman, 1970',n:'Keluarga tradisional dan non tradisional'},
 {m:'ikm-keluarga',t:'Tikhan dan Voorlies, 1972',n:'Batasan keluarga sebagai kelompok yang terikat emosi sama'},
 {m:'ikm-keluarga',t:'Dela Cruz. Fundamental of Family Medicine, 1977',n:'Definisi pendekatan keluarga'},
 {m:'ikm-keluarga',t:'Anies, 2001',n:'Pola kesakitan dan kematian menurut status perkawinan'},
 {m:'parasit-saraf',t:'WHO, 2010',n:'Ambang hiperparasitemia menurut intensitas transmisi'},
 {m:'parasit-saraf',t:'Cheesbrough',n:'Derajat parasitemia pada sediaan darah tebal'}
];
function vRef(){
  const deps=[...new Set(DATA.inv.map(m=>m.dep))];
  const tot=DATA.inv.length, withNote=DATA.inv.filter(m=>(m.sum&&m.sum.length)||(m.note&&m.note.length)).length;
  const withOut=DATA.inv.filter(m=>m.out&&m.out.length).length;
  let h=`<section class="card"><h2>Berkas materi</h2>
  <p class="muted">${tot} berkas dari folder Drive "3.3". ${withOut} punya outline slide otomatis, ${withNote} punya ringkasan isi. Kolom tautan membuka berkas aslinya di Drive.</p>
  <div class="row"><input id="rq" class="in" placeholder="Cari topik, file, atau departemen…"></div>
  <div id="rl"></div></section>
  <section class="card"><h2>Sumber yang dikutip di dalam slide</h2>
  <p class="muted">Hanya memuat sumber yang benar-benar tercetak pada slide atau buku panduan dan sudah dibaca langsung. Daftar ini bukan daftar pustaka resmi modul, dan belum tentu lengkap untuk tiap materi.</p>
  <table class="stack"><thead><tr><th>Sumber</th><th>Dipakai untuk</th><th>Materi</th></tr></thead><tbody>
  ${SUMBER.map(x=>{const m=matOf(x.m);return `<tr><td><b>${esc(x.t)}</b></td><td>${esc(x.n)}</td><td>${m?esc(m.topik):esc(x.m)}</td></tr>`;}).join('')}
  </tbody></table></section>
  <section class="card"><h2>Buku panduan modul</h2>
  <p class="muted">Rujukan halaman yang dipakai aplikasi ini, semuanya dari buku panduan Modul 3.3.</p>
  <table class="stack"><thead><tr><th>Bagian</th><th>Halaman</th></tr></thead><tbody>
  ${SKILLS.map(s=>`<tr><td>${esc(s.n)}</td><td>materi hlm. ${s.h} · ceklist hlm. ${s.hc}</td></tr>`).join('')}
  <tr><td>Skenario tutorial</td><td>${TUTOR.map(t=>'Skenario '+t.n).join(', ')}</td></tr>
  </tbody></table></section>`;
  $('#v').innerHTML=h;
  const draw=()=>{const q=($('#rq').value||'').toLowerCase();
   const list=DATA.inv.filter(m=>!q||(m.topik+' '+m.file+' '+m.dep).toLowerCase().includes(q));
   $('#rl').innerHTML=!list.length?'<p class="warn">Tidak ada berkas yang cocok.</p>':
    deps.filter(d=>list.some(m=>m.dep===d)).map(d=>`<h3>${esc(d)}</h3>
    <table class="stack"><thead><tr><th>Topik</th><th>Berkas</th><th>Isi</th><th>Tautan</th></tr></thead><tbody>
    ${list.filter(m=>m.dep===d).map(m=>`<tr>
      <td><b>${esc(m.topik)}</b>${m.sk.length?`<br><span class="muted">Skenario ${m.sk.join(', ')}</span>`:''}</td>
      <td class="mono">${esc(m.file)}</td>
      <td>${m.n?m.n+' '+m.unit:'<span class="warn">belum terbaca</span>'}<br>
        <span class="muted">${qOf(m.k).length} soal · ${(m.sum&&m.sum.length)?'ringkasan berpoin':(m.note&&m.note.length?'ringkasan singkat':'tanpa ringkasan')}</span></td>
      <td><a class="btn sm" href="${gdUrl(m.gd)}" target="_blank" rel="noopener">Drive</a>
        ${m.folder?` <a class="btn sm" href="${gdFolder(m.folder)}" target="_blank" rel="noopener">Folder</a>`:''}</td></tr>`).join('')}
    </tbody></table>`).join('');};
  $('#rq').oninput=draw; draw();
}


/* ---------- latihan nalar klinis ---------- */
let TR=null;
function trPool(id){
  const ts=id==='all'?TRAIN:TRAIN.filter(t=>t.id===id);
  const pool=[];ts.forEach(t=>t.items.forEach((it,i)=>pool.push({t:t,f:it[0],a:it[1],i:i})));
  return pool;
}
function trStart(id){
  const pool=trPool(id);
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  TR={id:id,q:pool,i:0,ok:0,miss:[]}; vTrain();
}
function vTrain(){
  if(!TR){
    const best=S.train||{};
    $('#v').innerHTML=`<section class="card"><h2>Latihan nalar klinis</h2>
    <p class="muted">Tiap butir disalin dari tabel pembanding yang tercetak di slide atau buku panduan, lalu diacak. Tugasmu menentukan butir itu milik sisi yang mana. Ini melatih hal yang paling sering jadi jebakan ujian: membedakan dua hal yang mirip.</p>
    <div class="row"><button class="btn pri" data-tr="all">Campur semua (${trPool('all').length} butir)</button></div></section>
    <section class="card"><h2>Pilih satu topik</h2><table class="stack"><thead><tr><th>Topik</th><th>Butir</th><th>Nilai terakhir</th><th></th></tr></thead><tbody>
    ${TRAIN.map(t=>`<tr><td><b>${esc(t.n)}</b><br><span class="muted">${esc(t.ref)}</span></td>
     <td>${t.items.length}</td><td>${best[t.id]!=null?best[t.id]+'%':'—'}</td>
     <td><button class="btn pri sm" data-tr="${t.id}">Mulai</button></td></tr>`).join('')}
    </tbody></table></section>`;
    document.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>trStart(b.dataset.tr));
    return;
  }
  if(TR.i>=TR.q.length){
    const pct=Math.round(TR.ok/TR.q.length*100);
    S.train=S.train||{}; S.train[TR.id]=pct; save();
    const byT={};TR.miss.forEach(m=>{(byT[m.t.n]=byT[m.t.n]||[]).push(m);});
    $('#v').innerHTML=`<section class="card"><h2>Selesai</h2>
    <p class="big">${TR.ok} dari ${TR.q.length} benar · ${pct}%</p>
    ${TR.miss.length?`<h3>Yang masih tertukar</h3>${Object.entries(byT).map(([n,ms])=>
      `<p><b>${esc(n)}</b></p><ul class="rec2">${ms.map(m=>`<li>${esc(m.f)}<br><span class="muted">Jawaban benar: ${esc(m.t.sides[m.a])}</span></li>`).join('')}</ul>`).join('')}`
      :'<p>Tidak ada yang tertukar.</p>'}
    <div class="row"><button class="btn pri" id="tagain">Ulangi</button><button class="btn" id="tback">Pilih topik lain</button></div></section>
    ${(TR.id==='all'?TRAIN:TRAIN.filter(t=>t.id===TR.id)).map(trTable).join('')}`;
    $('#tagain').onclick=()=>trStart(TR.id);
    $('#tback').onclick=()=>{TR=null;vTrain();};
    return;
  }
  const q=TR.q[TR.i];
  $('#v').innerHTML=`<section class="card">
   <p class="muted">Butir ${TR.i+1} dari ${TR.q.length} · benar ${TR.ok}</p>
   <p class="muted">${esc(q.t.n)}</p>
   ${q.t.warn?`<p class="warn">${esc(q.t.warn)}</p>`:''}
   <p class="stem">${esc(q.f)}</p>
   <div id="tops">${q.t.sides.map((sd,i)=>`<button class="opt" data-ta="${i}">${esc(sd)}</button>`).join('')}</div>
   <div id="tfb"></div></section>`;
  document.querySelectorAll('[data-ta]').forEach(b=>b.onclick=()=>{
    const pick=+b.dataset.ta, ok=pick===q.a;
    if(ok)TR.ok++; else TR.miss.push(q);
    document.querySelectorAll('[data-ta]').forEach(x=>{x.disabled=true;
      if(+x.dataset.ta===q.a)x.classList.add('ok'); else if(x===b)x.classList.add('no');});
    $('#tfb').innerHTML=`<div class="fb ${ok?'y':'n'}"><b>${ok?'Benar.':'Belum tepat.'}</b>
     Butir ini milik <b>${esc(q.t.sides[q.a])}</b>.<br><span class="muted">Sumber: ${esc(q.t.ref)}</span></div>
     <div class="row"><button class="btn pri" id="tnext">${TR.i+1>=TR.q.length?'Lihat hasil':'Lanjut'}</button></div>`;
    $('#tnext').onclick=()=>{TR.i++;vTrain();};});
}
function trTable(t){
  const rows=t.sides.map((sd,i)=>`<tr><td><b>${esc(sd)}</b></td><td>${t.items.filter(x=>x[1]===i).map(x=>esc(x[0])).join('<br>')||'—'}</td></tr>`).join('');
  return `<section class="card"><h2>${esc(t.n)}</h2>
  ${t.warn?`<p class="warn">${esc(t.warn)}</p>`:''}
  <p class="muted">Sumber: ${esc(t.ref)}</p>
  <table class="stack"><tbody>${rows}</tbody></table></section>`;
}


/* ---------- simulator kasus klinis ---------- */
let KS=null;
function ksStart(sk){const k=KASUS.find(x=>x.sk===sk);KS={k:k,i:0,ok:0,ans:[]};vKasus();}
function vKasus(){
  if(!KS){
    const best=S.kasus||{};
    const unmapped=TUTOR.filter(t=>!KASUS.some(k=>k.sk===t.n));
    $('#v').innerHTML=`<section class="card"><h2>Simulator kasus klinis</h2>
    <p class="muted">Tiap kasus memakai teks skenario tutorial apa adanya, lalu menuntunmu melewati langkah penalaran satu per satu. Pembahasan tiap langkah berpijak pada data yang tertulis di skenario atau pada materi kuliah modul ini, bukan pada temuan yang dikarang.</p>
    <table class="stack"><thead><tr><th>Kasus</th><th>Langkah</th><th>Nilai terakhir</th><th></th></tr></thead><tbody>
    ${KASUS.map(k=>`<tr><td><b>Skenario ${k.sk}: ${esc(k.n)}</b></td><td>${k.steps.length}</td>
     <td>${best[k.sk]!=null?best[k.sk]+'%':'—'}</td>
     <td><button class="btn pri sm" data-ks="${k.sk}">Mulai</button></td></tr>`).join('')}
    </tbody></table></section>
    ${unmapped.length?`<section class="card"><h2>Belum ada simulator</h2>
     <p class="muted">${unmapped.map(t=>`Skenario ${t.n}: ${esc(t.j)}`).join(' · ')}</p>
     <p class="muted">Inventaris tidak memetakan satu pun materi kuliah ke skenario ini, jadi tidak ada bahan untuk menyusun langkah penalarannya tanpa mengarang.</p></section>`:''}`;
    document.querySelectorAll('[data-ks]').forEach(b=>b.onclick=()=>ksStart(+b.dataset.ks));
    return;
  }
  const k=KS.k;
  if(KS.i>=k.steps.length){
    const pct=Math.round(KS.ok/k.steps.length*100);
    S.kasus=S.kasus||{}; S.kasus[k.sk]=pct; save();
    $('#v').innerHTML=`<section class="card"><h2>Selesai — Skenario ${k.sk}</h2>
    <p class="big">${KS.ok} dari ${k.steps.length} benar · ${pct}%</p>
    <div class="row"><button class="btn pri" id="kagain">Ulangi</button><button class="btn" id="kback">Kasus lain</button></div></section>
    ${k.steps.map((st,i)=>`<section class="card"><p class="muted">Langkah ${i+1}${KS.ans[i]===st.a?'':' · jawabanmu belum tepat'}</p>
     <p class="stem">${esc(st.q)}</p><p><b>${esc(st.o[st.a])}</b></p><p>${esc(st.w)}</p>
     <p class="ref">${st.src?'Sumber: '+esc(st.src):'Materi: '+esc((matOf(st.r)||{}).topik||st.r)}</p></section>`).join('')}`;
    $('#kagain').onclick=()=>ksStart(k.sk);
    $('#kback').onclick=()=>{KS=null;vKasus();};
    return;
  }
  const st=k.steps[KS.i];
  $('#v').innerHTML=`<section class="card"><p class="muted">Skenario ${k.sk} · langkah ${KS.i+1} dari ${k.steps.length} · benar ${KS.ok}</p>
   ${k.note&&!KS.i?`<p class="muted">${esc(k.note)}</p>`:''}<details${KS.i?'':' open'}><summary>Teks skenario</summary><p class="stem">${esc(SK_TEKS[k.sk])}</p></details></section>
   <section class="card"><p class="stem">${esc(st.q)}</p>
   <div>${st.o.map((o,i)=>`<button class="opt" data-ka="${i}">${esc(o)}</button>`).join('')}</div>
   <div id="kfb"></div></section>`;
  document.querySelectorAll('[data-ka]').forEach(b=>b.onclick=()=>{
    const pick=+b.dataset.ka, ok=pick===st.a; KS.ans[KS.i]=pick; if(ok)KS.ok++;
    document.querySelectorAll('[data-ka]').forEach(x=>{x.disabled=true;
      if(+x.dataset.ka===st.a)x.classList.add('ok'); else if(x===b)x.classList.add('no');});
    $('#kfb').innerHTML=`<div class="fb ${ok?'y':'n'}"><b>${ok?'Tepat.':'Belum tepat.'}</b> ${esc(st.w)}
     <br><span class="ref">${st.src?'Sumber: '+esc(st.src):'Materi: '+esc((matOf(st.r)||{}).topik||st.r)}</span></div>
     <div class="row"><button class="btn pri" id="knext">${KS.i+1>=k.steps.length?'Lihat hasil':'Langkah berikutnya'}</button></div>`;
    $('#knext').onclick=()=>{KS.i++;vKasus();};});
}

/* ---------- skill lab + OSCE ---------- */
let OSCE=null;
function vSkill(){
  const ord=SKILLS.slice().sort((x,y)=>{const p=slOf(x.k),q=slOf(y.k);return !p||!q?0:(p[0]+p[1]).localeCompare(q[0]+q[1]);});
  let h=`<section class="card"><h2>Jadwal Skill Lab Kelompok 5B</h2>
  <p class="muted">Dari "JADWAL SKILLAB KELAS B MODUL 3.3 TA 2026/2027". Perhatikan: empat sesi terakhir jatuh pada Selasa dan Kamis, bukan Jumat.</p>
  <table class="stack"><thead><tr><th>Tanggal</th><th>Waktu</th><th>Keterampilan</th><th>Instruktur</th></tr></thead><tbody>
  ${SKILLAB.map(x=>`<tr${x[0]===today()?' class="now"':''}><td>${esc(fmt(x[0]))}</td><td>${esc(x[1])}</td><td><b>${esc(x[2])}</b></td><td>${esc(x[3])}</td></tr>`).join('')}
  </tbody></table>
  <label class="fl"><span>Catatan tambahan</span><textarea class="in ta" id="sjad" placeholder="Ruangan, perubahan jadwal, dsb.">${esc(S.notes.__skilljadwal||'')}</textarea></label>
  <p class="muted">Tiap keterampilan punya blok <b>Video pembelajaran</b>. Per 14 Desember 2026 sudah ada dua video keterampilan klinis dari kanal <b>Agromedis TV FK UNEJ</b> yang terverifikasi: <i>Traklindas 5</i> refleks patologis dan tanda meningeal. Untuk keterampilan lain, video di kanal itu belum ditemukan, jadi tombolnya tetap melakukan <i>pencarian</i> di kanal tersebut, bukan menautkan video yang belum tentu ada. Total sekarang 7 dari 10 keterampilan punya minimal satu video terverifikasi; anamnesa psikiatri, kesadaran, dan motorik belum. Kalau kamu menemukan videonya, tempel URL-nya di kolom sematan supaya tersimpan.</p>
  <p class="muted">Seluruh keterampilan modul ini berada pada level kompetensi 4A. Ceklist di bawah disalin dari lembar penilaian resmi buku panduan, dengan skor 0 = tidak dilakukan, 1 = dilakukan tapi kurang lengkap, 2 = dilakukan lengkap.</p></section>`;
  ord.forEach(s=>{const d=S.skill[s.k]||{}, jd=slOf(s.k), sc=skScore(s.k);
   h+=`<section class="card"><h2>${esc(s.n)}</h2>
   ${jd?`<p><span class="tag ok">${esc(fmt(jd[0]))} · ${esc(jd[1])}</span> ${esc(jd[3])}</p>`:''}
   <p class="muted">Ceklist resmi buku panduan hlm. ${s.hc} · materi mulai hlm. ${s.h} · ${s.c.length} langkah · nilai maksimum ${s.mx}${s.jn!==s.n?` · di buku panduan tertulis "${esc(s.jn)}"`:''}</p>
   <p>${esc(s.t)}</p>
   <div class="row"><button class="btn pri" data-osce="${s.k}">Mulai latihan OSCE bertimer</button>
   ${sc?`<span class="tag ok">Latihan terakhir ${sc}%</span>`:''}</div>
   ${vidBlock(s.k)}${bacaBlock(s.k)}
   <details><summary>Lihat ${s.c.length} langkah ceklist</summary>${ckList(s,d,false)}</details>
   <label class="fl"><span>Kesalahan saya saat latihan</span><textarea class="in ta" data-sn="${s.k}" placeholder="…">${esc(d.note||'')}</textarea></label>
   <label class="fl"><span>Evaluasi</span><select class="in" data-se="${s.k}"><option value="">— belum dilatih —</option>${['Belum bisa','Bisa dengan bantuan','Bisa mandiri','Lancar dan runtut'].map(x=>`<option${d.ev===x?' selected':''}>${x}</option>`).join('')}</select></label></section>`;});
  $('#v').innerHTML=h;
  $('#sjad').onchange=e=>{S.notes.__skilljadwal=e.target.value;save();toast('Disimpan.');};
  document.querySelectorAll('[data-sn]').forEach(t=>t.onchange=()=>{const k=t.dataset.sn;S.skill[k]=S.skill[k]||{};S.skill[k].note=t.value;save();toast('Disimpan.');});
  document.querySelectorAll('[data-se]').forEach(t=>t.onchange=()=>{const k=t.dataset.se;S.skill[k]=S.skill[k]||{};S.skill[k].ev=t.value;save();});
  document.querySelectorAll('[data-sv]').forEach(t=>t.onchange=()=>{const k=t.dataset.sv;S.skill[k]=S.skill[k]||{};S.skill[k].vid=t.value.trim();VOPEN=k;save();toast(t.value.trim()?'Video disematkan.':'Sematan dihapus.');vSkill();});
  document.querySelectorAll('[data-osce]').forEach(b=>b.onclick=()=>osceStart(b.dataset.osce));
}
const skOf=k=>SKILLS.find(x=>x.k===k);
function skScore(k){const d=S.skill[k];if(!d||!d.last)return null;return d.last;}
function ckList(s,d,live){
  return '<div class="jl">'+s.c.map((x,i)=>{
    const hd=s.sec[String(i)]?`<div class="sech">${esc(s.sec[String(i)])}</div>`:'';
    if(!live) return hd+`<div class="ck"><span class="nm">${i+1}</span> ${esc(x)}</div>`;
    const v=(d.sc||{})[i];
    return hd+`<div class="ck sk"><span class="nm">${i+1}</span><span class="tx">${esc(x)}</span>
     <span class="sc">${[0,1,2].map(n=>`<button class="pb${v===n?' cur':''}" data-sk="${i}|${n}">${n}</button>`).join('')}</span></div>`;}).join('')+'</div>';
}
function osceStart(k){
  const s=skOf(k);
  OSCE={k,sc:{},t0:Date.now(),mode:'belajar'};
  osceRender();
}
function osceRender(){
  const s=skOf(OSCE.k), n=s.c.length, done=Object.keys(OSCE.sc).length;
  const tot=Object.values(OSCE.sc).reduce((a,b)=>a+b,0), pct=Math.round(tot/s.mx*100);
  $('#v').innerHTML=`<section class="card"><div class="qhead"><span>Latihan OSCE · ${esc(s.n)}</span><span><b id="oclk">00:00</b></span></div>
  <h2>${esc(s.n)}</h2>
  <p class="muted">Ceklist resmi buku panduan hlm. ${s.hc}. Nilai 0 = tidak dilakukan, 1 = kurang lengkap, 2 = lengkap. Nilai akhir = total ÷ ${s.mx} × 100%.</p>
  <div class="grid4">${card('Langkah dinilai',done+' / '+n,'')}${card('Skor',tot+' / '+s.mx,'')}${card('Nilai',pct+'%','')}${card('Mode','latihan mandiri','bukan penilaian resmi')}</div>
  ${ckList(s,{sc:OSCE.sc},true)}
  <div class="row"><button class="btn" id="oall2">Tandai semua lengkap</button><button class="btn" id="oclr">Kosongkan</button>
  <button class="btn pri" id="ofin">Selesai & simpan nilai</button><button class="btn" id="obk">Kembali</button></div></section>`;
  document.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const[i,n2]=b.dataset.sk.split('|').map(Number);
    if(OSCE.sc[i]===n2)delete OSCE.sc[i]; else OSCE.sc[i]=n2; osceRender();});
  $('#oall2').onclick=()=>{s.c.forEach((_,i)=>OSCE.sc[i]=2);osceRender();};
  $('#oclr').onclick=()=>{OSCE.sc={};osceRender();};
  $('#obk').onclick=()=>{OSCE=null;vSkill();};
  $('#ofin').onclick=()=>{
    const d=S.skill[OSCE.k]||{}; d.last=pct; d.sc=OSCE.sc; d.lastD=today();
    d.sec=Math.round((Date.now()-OSCE.t0)/1000);
    S.skill[OSCE.k]=d; save();
    const miss=s.c.map((x,i)=>({x,v:OSCE.sc[i]})).filter(o=>o.v===undefined||o.v<2);
    $('#v').innerHTML=`<section class="card"><h2>Hasil latihan: ${esc(s.n)}</h2>
     <div class="grid4">${card('Nilai',pct+'%','')}${card('Skor',tot+' / '+s.mx,'')}${card('Waktu',Math.floor(d.sec/60)+'m '+d.sec%60+'s','')}${card('Langkah lengkap',Object.values(OSCE.sc).filter(v=>v===2).length+' / '+n,'')}</div>
     ${miss.length?`<h3>Langkah yang perlu diperbaiki</h3><ul class="rec">${miss.map(o=>`<li>${esc(o.x)} <span class="tag ${o.v===undefined?'no':'mid'}">${o.v===undefined?'belum dinilai':'skor '+o.v}</span></li>`).join('')}</ul>`:'<p>Seluruh langkah dinilai lengkap.</p>'}
     <p class="muted">Nilai ini hasil penilaian sendiri untuk latihan, bukan nilai resmi dari instruktur.</p>
     <div class="row"><button class="btn pri" id="oag">Ulangi</button><button class="btn" id="obk2">Kembali ke Skill Lab</button></div></section>`;
    $('#oag').onclick=()=>osceStart(OSCE.k); $('#obk2').onclick=()=>{OSCE=null;vSkill();};};
  otick();
}
function otick(){ if(!OSCE)return; const el=$('#oclk'); if(!el)return;
  const sec=Math.floor((Date.now()-OSCE.t0)/1000);
  el.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
  clearTimeout(OSCE._k); OSCE._k=setTimeout(otick,1000); }

/* ---------- glosarium ---------- */
function vGlos(){
  const terms={};
  DATA.q.forEach(q=>{const m=matOf(q.m);
    (terms[q.concept]=terms[q.concept]||{dep:m.dep,topik:m.topik,file:m.file,items:[]}).items.push(q);});
  const deps=[...new Set(Object.values(terms).map(t=>t.dep))];
  $('#v').innerHTML=`<section class="card"><h2>Glosarium konsep</h2>
  <p class="muted">${Object.keys(terms).length} konsep yang benar-benar muncul di materi dosen, diambil dari bank soal beserta penjelasan dan rujukan slidenya. Daftar ini tumbuh seiring bank soal bertambah.</p>
  <div class="row"><input id="gq" class="in" placeholder="Cari istilah…"><select id="gd" class="in"><option value="">Semua departemen</option>${deps.map(d=>`<option>${esc(d)}</option>`).join('')}</select></div></section><div id="gl"></div>`;
  const draw=()=>{const q=($('#gq').value||'').toLowerCase(), d=$('#gd').value;
    const ks=Object.keys(terms).filter(k=>(!d||terms[k].dep===d)&&(!q||k.toLowerCase().includes(q)||terms[k].topik.toLowerCase().includes(q))).sort((a,b)=>a.localeCompare(b));
    $('#gl').innerHTML=ks.length?ks.map(k=>{const t=terms[k],q0=t.items[0];
      return `<details class="card"><summary><b>${esc(k)}</b> <span class="tag">${esc(t.dep)}</span></summary>
      <p>${esc(q0.why)}</p>
      <p class="muted">Muncul di ${esc(t.topik)} — ${esc(q0.ref)}${t.items.length>1?` · ${t.items.length} soal terkait`:''}</p>
      <button class="btn sm" data-gq="${esc(q0.m)}">Latihan materi ini</button></details>`;}).join('')
      :'<section class="card"><p class="muted">Tidak ada istilah yang cocok.</p></section>';
    document.querySelectorAll('[data-gq]').forEach(b=>b.onclick=()=>startSesi({mats:[b.dataset.gq],mode:'practice',n:20}));};
  $('#gq').oninput=draw; $('#gd').onchange=draw; draw();
}

/* ---------- performance ---------- */
function vPerf(){
  const a=allScore();
  if(!S.att.length){$('#v').innerHTML='<section class="card"><h2>Performance</h2><p class="muted">Belum ada percobaan. Kerjakan latihan dulu di Question Bank atau Exam Simulator.</p></section>';return;}
  const perMat=DATA.inv.map(m=>({m,s:scoreOf(m.k),n:S.att.filter(x=>x.mats.includes(m.k)).length})).filter(x=>x.s!==null);
  const perDep={};perMat.forEach(x=>{(perDep[x.m.dep]=perDep[x.m.dep]||[]).push(x.s);});
  const scores=S.att.map(x=>Math.round(x.items.filter(i=>i.ok).length/x.items.length*100));
  const avgT=Math.round(S.att.reduce((s,x)=>s+x.sec,0)/S.att.reduce((s,x)=>s+x.items.length,0));
  const best=perMat.slice().sort((x,y)=>y.s-x.s)[0], worst=perMat.slice().sort((x,y)=>x.s-y.s)[0];
  let h=`<div class="grid4">${card('Rata-rata',Math.round(scores.reduce((s,x)=>s+x,0)/scores.length)+'%','dari '+scores.length+' percobaan')}
   ${card('Tertinggi',Math.max(...scores)+'%','')}${card('Akurasi total',a.p+'%',a.b+'/'+a.t+' soal')}${card('Waktu/soal',avgT+' detik','')}</div>
  <section class="card"><h2>Perkembangan nilai</h2>${spark(scores)}</section>
  <section class="card"><h2>Nilai per materi</h2><table class="stack"><thead><tr><th>Materi</th><th>Departemen</th><th>Percobaan</th><th>Nilai</th></tr></thead><tbody>
  ${perMat.sort((x,y)=>x.s-y.s).map(x=>`<tr><td>${esc(x.m.topik)}</td><td>${esc(x.m.dep)}</td><td>${x.n}</td><td><div class="bar sm"><i style="width:${x.s}%"></i></div> ${x.s}%</td></tr>`).join('')}</tbody></table></section>
  <section class="card"><h2>Nilai per departemen</h2><table class="stack"><thead><tr><th>Departemen</th><th>Rata-rata</th></tr></thead><tbody>
  ${Object.entries(perDep).map(([d,v])=>`<tr><td>${esc(d)}</td><td>${Math.round(v.reduce((s,x)=>s+x,0)/v.length)}%</td></tr>`).join('')}</tbody></table></section>
  <section class="card"><h2>Rekomendasi</h2><ul class="rec">
   ${worst&&worst.s<70?`<li>Pelajari ulang <b>${esc(worst.m.topik)}</b> (${worst.s}%), lalu kerjakan soalnya lagi.</li>`:''}
   ${perMat.filter(x=>x.s>=50&&x.s<80).length?`<li>Perlu latihan tambahan: ${perMat.filter(x=>x.s>=50&&x.s<80).map(x=>esc(x.m.topik)).join(', ')}.</li>`:''}
   ${perMat.filter(x=>x.s>=85&&x.n>=2).length?`<li>Sudah dikuasai (nilai ≥85% pada ≥2 percobaan): ${perMat.filter(x=>x.s>=85&&x.n>=2).map(x=>esc(x.m.topik)).join(', ')}.</li>`:'<li>Belum ada materi yang bisa disebut dikuasai; penilaian butuh minimal dua percobaan.</li>'}
   ${S.wrong.length?`<li>Prioritas sebelum ujian: ${S.wrong.length} soal di Catatan Salah.</li>`:''}
  </ul></section>`;
  $('#v').innerHTML=h;
}
function spark(v){
  const w=600,hh=140,mx=100,st=v.length>1?w/(v.length-1):0;
  const pts=v.map((x,i)=>`${i*st},${hh-(x/mx)*hh}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${hh}" class="spark" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="3"/>${v.map((x,i)=>`<circle cx="${i*st}" cy="${hh-(x/mx)*hh}" r="4"/>`).join('')}</svg><p class="muted">${v.map(x=>x+'%').join(' → ')}</p>`;
}

/* ---------- coverage ---------- */
function vCov(){
  const need=DATA.inv.length*20, have=DATA.q.length;
  const deps=[...new Set(DATA.inv.map(m=>m.dep))];
  $('#v').innerHTML=`<section class="card"><h2>Kebutuhan bank soal</h2>
  <p>Rumus: ${DATA.inv.length} materi × 20 soal = <b>${need} soal</b>. Tersedia dan tervalidasi: <b>${have}</b>. Kurang <b>${need-have}</b>.</p>
  <div class="bar"><i style="width:${Math.round(have/need*100)}%"></i></div>
  ${DATA.inv.every(m=>qOf(m.k).length>=20)?`<p class="ok2">Bank soal lengkap: 20 soal tervalidasi untuk seluruh ${DATA.inv.length} materi. Soal disusun dari isi slide kuliah, bukan dari soal ujian asli, jadi tetap baca materinya langsung.</p>`:`<p class="warn">Bank soal belum lengkap (${DATA.inv.filter(m=>qOf(m.k).length>=20).length} dari ${DATA.inv.length} materi). Jangan anggap aplikasi ini mencakup seluruh materi modul.</p>`}</section>`+
  deps.map(d=>`<section class="card"><h2>${esc(d)}</h2><table class="stack"><thead><tr><th>Materi</th><th>Soal</th><th>Tervalidasi</th><th>Status belajar</th><th>Terakhir</th></tr></thead><tbody>`+
   DATA.inv.filter(m=>m.dep===d).map(m=>{const n=qOf(m.k).length,s=st(m.k);
    return `<tr><td>${esc(m.topik)}</td><td>${n}/20</td><td>${n?'<span class="tag ok">'+n+'</span>':'<span class="warn">0</span>'}</td><td>${STATUS[s.s]}</td><td>${s.last||'—'}</td></tr>`;}).join('')+'</tbody></table></section>').join('');
}

/* ---------- settings ---------- */
function vSet(){
  $('#v').innerHTML=`<section class="card"><h2>Tanggal ujian</h2>
  <label class="fl"><span>Tanggal UAM (kosongkan bila belum diumumkan)</span><input type="date" id="uam" class="in" value="${esc(S.uam||'')}"></label>
  <p class="muted">Buku panduan menyebut modul berjalan 6 minggu: 5 minggu efektif dan 1 minggu ujian, tetapi tidak mencantumkan tanggal UAM. Minggu UAM sudah diketahui: <b>${esc(UAM_EST)}</b>. Selama tanggal pasti belum diisi, countdown dihitung ke hari pertama (4 Januari) supaya persiapan tidak telat. Bila jadwal per hari sudah keluar, isi tanggalnya di sini.</p></section>
  <section class="card"><h2>Sinkronisasi antar perangkat</h2>
  <p>Status: <b id="syncst">${esc(SYNC.msg)}</b></p>
  <p class="muted">Bila MEDLEARN dibuka di Claude (tautan artifact) dan kamu masuk akun, progres disimpan juga di ruang data pribadi akunmu pada artifact ini, sehingga muncul di HP dan laptop. Ruang ini tidak bisa dibaca orang lain, termasuk pemilik artifact. Bila dua perangkat mengubah data hampir bersamaan, versi yang terakhir disimpan yang dipakai. Versi GitHub Pages tidak ikut sinkron, jadi tetap ekspor backup berkala.</p></section>
  <section class="card"><h2>Backup data</h2>
  <p class="muted">Salinan lokal ada di localStorage browser perangkat ini dan bisa hilang jika data situs dihapus. Ekspor berkala, terutama bila memakai versi GitHub Pages.</p>
  <p>Backup terakhir: <b>${S.lastBackup||'belum pernah'}</b></p>
  <div class="row"><button class="btn pri" id="exp">Ekspor data (JSON)</button><button class="btn" id="cop">Salin ke clipboard</button>
  <label class="btn" for="imp">Impor data</label><input type="file" id="imp" accept="application/json" hidden></div>
  <label class="fl"><span>Atau tempel JSON backup di sini</span><textarea class="in ta" id="pst" placeholder='{"uam":…}'></textarea></label>
  <button class="btn" id="pgo">Impor dari teks</button></section>
  <section class="card"><h2>Reset</h2><p class="muted">Menghapus seluruh progres di perangkat ini. Bank soal dan inventaris materi tidak terhapus.</p>
  <button class="btn dang" id="rst">Hapus semua progres</button></section>
  <section class="card"><h2>Status fitur</h2>${featTable()}</section>`;
  $('#uam').onchange=e=>{S.uam=e.target.value;save();toast('Tanggal UAM disimpan.');};
  const blob=()=>JSON.stringify(S);
  $('#exp').onclick=async()=>{const name='medlearn33-backup-'+today()+'.json';
    try{if(typeof claude!=='undefined'&&claude&&claude.use){const d=await claude.use('downloads');
      if(d){await d.save({filename:name,data:blob()});S.lastBackup=today();save();toast('File backup tersimpan.');return;}}}catch(e){}
    try{await navigator.clipboard.writeText(blob());S.lastBackup=today();save();toast('Unduhan tidak tersedia di sini; data disalin ke clipboard.');}
    catch(e){$('#pst').value=blob();toast('Data ditampilkan di kotak teks; salin manual.');}};
  $('#cop').onclick=async()=>{try{await navigator.clipboard.writeText(blob());S.lastBackup=today();save();toast('Disalin.');}catch(e){$('#pst').value=blob();toast('Salin manual dari kotak teks.');}};
  $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>doImp(r.result);r.readAsText(f);};
  $('#pgo').onclick=()=>doImp($('#pst').value);
  $('#rst').onclick=()=>{if(confirm('Hapus semua progres di perangkat ini? Tindakan ini tidak bisa dibatalkan.')){S=DEF();save();toast('Progres dihapus.');vSet();}};
}
function doImp(txt){try{const o=JSON.parse(txt);if(typeof o!=='object')throw 0;S=Object.assign(DEF(),o);save();toast('Data berhasil diimpor.');router();}catch(e){toast('Gagal: format JSON tidak valid.');}}
function featTable(){
  const F=[['Dashboard dan rekomendasi','selesai'],['Study planner dan ceklist harian','selesai'],['Materi & PPT tracker','selesai'],
   ['Bank soal 20 per materi',(DATA.inv.every(m=>qOf(m.k).length>=20)?'selesai — ':'sebagian — ')+DATA.inv.filter(m=>qOf(m.k).length>=20).length+' dari '+DATA.inv.length+' materi ('+DATA.q.length+'/'+(DATA.inv.length*20)+' soal)'],['Practice mode','selesai'],['Exam mode dan simulator','selesai'],
   ['Wrong answer notebook','selesai'],['Flashcard spaced repetition','selesai'],['Tutor PBL tracker','selesai'],
   ['Skill lab tracker','selesai — jadwal dan 10 ceklist resmi'],['Performance dan weakness tracker','selesai'],
   ['Coverage matrix','selesai'],['Ekspor/impor backup','selesai'],
   ['Clinical case simulator','selesai — '+KASUS.length+' kasus, '+KASUS.reduce((a,k)=>a+k.steps.length,0)+' langkah'],
   ['Pretest praktikum parasitologi','selesai — '+PRE.length+' soal, '+PRE.filter(q=>q.f).length+' bergambar'],
   ['Clinical reasoning trainer','selesai — '+TRAIN.length+' topik, '+TRAIN.reduce((a,t)=>a+t.items.length,0)+' butir'],
   ['Reference manager','selesai — berkas, sumber slide, rujukan buku panduan'],
   ['Video pembelajaran skill lab','sebagian — pencarian kanal dan sematan manual; video terverifikasi masih 1'],
   ['Bacaan pendamping skill lab','selesai — 4 modul kampus lain terverifikasi untuk 9 dari 10 keterampilan'],
   ['Ringkasan isi materi berpoin',(DATA.inv.every(m=>m.sum&&m.sum.length)?'selesai — ':'sebagian — ')+DATA.inv.filter(m=>m.sum&&m.sum.length).length+' dari '+DATA.inv.length+' materi'],
   ['Medical glossary','selesai — dari bank soal'],['Concept map interaktif','selesai — per skenario, dari pemetaan inventaris'],['OSCE timer mode','selesai'],['Sinkronisasi antar perangkat',SYNC.on?'selesai — aktif lewat akun Claude':'sebagian — aktif hanya bila dibuka di Claude dan masuk akun']];
  return `<table class="stack"><thead><tr><th>Fitur</th><th>Status</th></tr></thead><tbody>${F.map(([a,b])=>`<tr><td>${esc(a)}</td><td><span class="tag ${b.startsWith('selesai')?'ok':(b.startsWith('sebagian')?'mid':'no')}">${esc(b)}</span></td></tr>`).join('')}</tbody></table>`;
}

/* ---------- sinkronisasi lewat ruang data pribadi akun Claude ---------- */
const UAM_EST='4–8 Januari 2027';
const UAM_START='2027-01-04';
let SYNC={on:false,msg:'Memeriksa…',ref:null,busy:false,dirty:false},syncT=null;
const SAFE_RERENDER=['dash','plan','mat','perf','cov','set','wrong','skill','pbl','glos','ref','map'];
function syncUi(){const el=document.getElementById('syncst');if(el)el.textContent=SYNC.msg;}
function syncSoon(){if(!SYNC.ref)return;clearTimeout(syncT);syncT=setTimeout(syncPush,2000);}
function syncPush(){
  if(!SYNC.ref)return; if(SYNC.busy){SYNC.dirty=true;return;}
  const j=JSON.stringify(S); if(j.length>250000){SYNC.msg='Data terlalu besar untuk disinkron (>250 KB). Ekspor backup manual.';syncUi();return;}
  SYNC.busy=true;
  SYNC.ref.set({t:S._t||0,j:j}).then(()=>{SYNC.msg='Tersinkron dengan akun Claude';SYNC.on=true;})
   .catch(e=>{const c=e&&e.code;SYNC.msg=c==='invalid_argument'?'Akun ini tidak punya izin menulis di artifact ini; progres hanya tersimpan lokal.':'Gagal sinkron ('+(c||'error')+'); progres tetap tersimpan lokal.';})
   .finally(()=>{SYNC.busy=false;syncUi();if(SYNC.dirty){SYNC.dirty=false;syncPush();}});
}
async function syncInit(){
  if(typeof claude==='undefined'||!claude||!claude.use){SYNC.msg='Tidak aktif: dibuka di luar Claude. Progres hanya di browser ini.';syncUi();return;}
  try{
    const db=await claude.use('db'), user=await claude.use('user'), id=db&&user?await user.id():null;
    if(!db||!id){SYNC.msg='Tidak aktif: masuk ke akun Claude untuk menyinkronkan.';syncUi();return;}
    SYNC.ref=db.doc('data/users/'+id+'/ml33');
    let wait=true; const to=setTimeout(()=>{if(wait){SYNC.msg='Server sinkron belum menjawab; progres tetap tersimpan di perangkat ini.';syncUi();}},10000);
    SYNC.ref.onSnapshot(snap=>{
      if(snap.metadata.hasPendingWrites)return;
      const d=snap.exists?snap.data():null, rt=d&&typeof d.t==='number'?d.t:0, lt=S._t||0;
      if(!snap.metadata.fromCache){wait=false;clearTimeout(to);}
      if(d&&typeof d.j==='string'&&(rt>lt||(FRESH&&!snap.metadata.fromCache))){ FRESH=false;
        try{S=Object.assign(DEF(),JSON.parse(d.j));localStorage.setItem(K,d.j);SYNC.on=true;SYNC.msg='Tersinkron: data terbaru dari perangkat lain dimuat';
          const p=(location.hash||'#dash').slice(1); if(SAFE_RERENDER.includes(p))router();}catch(e){}
      }else if(!snap.metadata.fromCache){ FRESH=false;
        if(rt<lt)syncPush(); else {SYNC.on=true;SYNC.msg='Tersinkron dengan akun Claude';}
      }
      syncUi();
    },e=>{clearTimeout(to);SYNC.ref=null;SYNC.msg='Sinkron berhenti ('+(e&&e.code||'error')+'); progres tetap tersimpan lokal.';syncUi();});
  }catch(e){SYNC.msg='Tidak aktif ('+(e&&e.code||'error')+'); progres tersimpan lokal.';syncUi();}
}

/* ---------- init ---------- */
fetch('data.json').then(r=>r.json()).then(d=>{DATA=d;load();
  $('#nav').innerHTML=Object.entries(PAGES).map(([k,v])=>`<a href="#${k}">${v}</a>`).join('');
  // Klik menu halaman yang sedang terbuka tetap memuat ulang halaman itu
  // (hashchange tidak menyala bila hash tidak berubah, misalnya setelah hasil ujian).
  document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{ if(location.hash===a.getAttribute('href')) setTimeout(router,0); });
  window.addEventListener('hashchange',router); router(); syncInit();
  $('#burger').onclick=()=>$('#sb').classList.toggle('open');
}).catch(e=>{$('#v').innerHTML='<section class="card"><h2>Gagal memuat data</h2><p>data.json tidak terbaca.</p></section>';});
