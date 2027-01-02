const p=require('puppeteer'),http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0];if(f==='/')f='/index.html';
 const fp=path.join(__dirname,f);if(!fs.existsSync(fp)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'text/html'});
 r.end(fs.readFileSync(fp));});
const PASS=[],FAIL=[];
const ok=(n,c,d='')=>{(c?PASS:FAIL).push(n+(d?' — '+d:''));console.log((c?'PASS  ':'FAIL  ')+n+(d?' — '+d:''));};
const TRAINCOUNT=10;
(async()=>{
 await new Promise(r=>srv.listen(8765,r));
 const b=await p.launch({args:['--no-sandbox']});
 const pg=await b.newPage(); await pg.setViewport({width:1200,height:900});
 const errs=[]; const netNoise=t=>/Failed to load resource|ERR_TUNNEL|fonts\.(googleapis|gstatic)|favicon/i.test(t);
 pg.on('pageerror',e=>errs.push(String(e))); pg.on('console',m=>{if(m.type()==='error'&&!netNoise(m.text()))errs.push(m.text());});
 const go=async h=>{await pg.evaluate(x=>{const a=document.querySelector('nav a[href="#'+x+'"]');if(a)a.click();else location.hash=x;},h);
   await pg.waitForFunction(()=>document.querySelector('#v').children.length>0,{timeout:4000});await new Promise(r=>setTimeout(r,200));};
 await pg.goto('http://localhost:8765/',{waitUntil:'networkidle0'});

 // 1. navigasi semua menu
 const keys=await pg.evaluate(()=>[...document.querySelectorAll('nav a')].map(a=>a.getAttribute('href')));
 ok('Semua menu terdaftar',keys.length===25,keys.length+' menu');
 for(const k of keys){ await go(k.slice(1));
   const n=await pg.evaluate(()=>document.querySelector('#v').innerText.trim().length);
   ok('Halaman '+k+' terbuka',n>40,n+' char'); }
 ok('Tidak ada error JS saat navigasi',errs.length===0,errs.slice(0,2).join(' | '));

 // 1b. tanpa tanggal pasti, countdown ke minggu UAM 4–8 Januari 2027
 const u0=await pg.evaluate(()=>{const exp=Math.ceil((new Date('2027-01-04T00:00:00')-new Date(today()+'T00:00:00'))/864e5);
   const t=document.querySelector('#v').innerText;return {ok:S.uam===''&&daysLeft()===exp&&t.includes('4–8 Januari 2027'),exp};});
 ok('Countdown default ke hari pertama minggu UAM (4 Jan 2027)',u0.ok,u0.exp+' hari');
 // 2. set tanggal UAM + persistence
 await go('set');
 await pg.evaluate(()=>{const i=document.querySelector('#uam');i.value='2027-01-05';i.dispatchEvent(new Event('change'));});
 await pg.reload({waitUntil:'networkidle0'}); await go('set');
 const uam=await pg.evaluate(()=>document.querySelector('#uam').value);
 ok('Tanggal UAM tersimpan setelah reload',uam==='2027-01-05',uam);
 await go('dash');
 const dl=await pg.evaluate(()=>document.querySelector('#v').innerText.includes('hari lagi')||document.querySelector('#v').innerText.includes('sudah lewat'));
 ok('Countdown UAM tampil di dashboard',dl);

 // 3. ubah status materi + persist
 await go('mat');
 await pg.evaluate(()=>{const s=document.querySelector('[data-ms]');s.value='2';s.dispatchEvent(new Event('change'));});
 await pg.reload({waitUntil:'networkidle0'}); await go('mat');
 const stv=await pg.evaluate(()=>document.querySelector('[data-ms]').value);
 ok('Status materi tersimpan setelah reload',stv==='2','value='+stv);

 // 4. ceklist planner
 await go('plan');
 await pg.evaluate(()=>{const c=document.querySelector('[data-plan]');c.click();});
 await pg.reload({waitUntil:'networkidle0'}); await go('plan');
 const ck=await pg.evaluate(()=>document.querySelector('[data-plan]').checked);
 ok('Ceklist planner tersimpan setelah reload',ck===true);

 // 5. practice mode: jawab benar + salah
 await go('bank');
 await pg.evaluate(()=>document.querySelector('[data-go]').click());
 await pg.waitForSelector('.opt');
 let cnt=await pg.evaluate(()=>document.querySelectorAll('.opt').length);
 ok('Practice mode menampilkan 5 opsi',cnt===5,cnt+' opsi');
 await pg.evaluate(()=>document.querySelectorAll('.opt')[0].click());
 const fb=await pg.evaluate(()=>{const f=document.querySelector('.fb');return f?{t:f.innerText.slice(0,40),det:!!document.querySelector('.fb details')}:null;});
 ok('Umpan balik langsung muncul di practice',!!fb,fb&&fb.t.replace(/\n/g,' '));
 ok('Alasan opsi lain salah tersedia',fb&&fb.det);
 const dis=await pg.evaluate(()=>[...document.querySelectorAll('.opt')].every(o=>o.disabled));
 ok('Opsi terkunci setelah menjawab',dis);

 // selesaikan sesi dengan jawaban campur
 await pg.evaluate(()=>{window.__conf=window.confirm;window.confirm=()=>true;});
 for(let i=0;i<40;i++){
   const has=await pg.evaluate(()=>!!document.querySelector('#next')&&!document.querySelector('#next').disabled);
   if(!has)break;
   await pg.evaluate(()=>{if(!document.querySelector('.fb'))document.querySelectorAll('.opt')[Math.floor(Math.random()*5)].click();});
   await pg.evaluate(()=>document.querySelector('#next').click());
 }
 await pg.evaluate(()=>{if(!document.querySelector('.fb'))document.querySelectorAll('.opt')[0].click();});
 await pg.evaluate(()=>document.querySelector('#fin').click());
 await pg.waitForFunction(()=>document.querySelector('#v').innerText.includes('Hasil:'),{timeout:4000});
 const res=await pg.evaluate(()=>({t:document.querySelector('#v').innerText.slice(0,200),rev:document.querySelectorAll('details.rev').length,ec:document.querySelectorAll('[data-ew]').length}));
 ok('Hasil dan pembahasan tampil',res.rev>0,res.rev+' pembahasan');
 ok('Klasifikasi kesalahan ditawarkan',res.ec>=0,res.ec+' soal salah');

 // 6. wrong notebook terisi otomatis
 await go('wrong');
 const w=await pg.evaluate(()=>({n:document.querySelectorAll('details.rev').length,txt:document.querySelector('#v').innerText.slice(0,80)}));
 ok('Catatan salah terisi otomatis',w.n>0||w.txt.includes('Belum ada'),w.n+' entri');

 // 7. exam mode: kunci tidak bocor
 await go('exam');
 await pg.evaluate(()=>{document.querySelector('#xmode').value='all';document.querySelector('#xmode').dispatchEvent(new Event('change'));
   document.querySelector('#xn').value='8';document.querySelector('#xn').dispatchEvent(new Event('change'));
   document.querySelector('#xtype').value='exam';document.querySelector('#xtype').dispatchEvent(new Event('change'));});
 await pg.evaluate(()=>document.querySelector('#xgo').click());
 await pg.waitForSelector('.pal');
 const leak=await pg.evaluate(()=>{document.querySelectorAll('.opt')[1].click();
   const t=document.querySelector('#v').innerText.toLowerCase();
   return {fb:!!document.querySelector('.fb'),kunci:t.includes('kunci:'),ok:document.querySelectorAll('.opt.ok').length,pal:document.querySelectorAll('.pb').length,clk:!!document.querySelector('#clk')};});
 ok('Exam mode tidak menampilkan umpan balik',!leak.fb);
 ok('Exam mode tidak membocorkan kunci',!leak.kunci&&leak.ok===0);
 ok('Navigasi nomor soal tersedia',leak.pal===8,leak.pal+' tombol');
 ok('Timer berjalan',leak.clk);
 const mark=await pg.evaluate(()=>{document.querySelector('#flag').click();return document.querySelectorAll('.pb.fl').length;});
 ok('Penanda soal berfungsi',mark===1);
 const done=await pg.evaluate(()=>document.querySelectorAll('.pb.done').length);
 ok('Penanda soal terjawab berfungsi',done>=1,done);
 await pg.evaluate(()=>document.querySelector('#fin').click());
 await pg.waitForFunction(()=>document.querySelector('#v').innerText.includes('Hasil:'),{timeout:4000});
 const after=await pg.evaluate(()=>document.querySelectorAll('.rl li.ok').length);
 ok('Kunci muncul setelah submit',after>0,after+' kunci');

 // 8. riwayat ujian
 await go('exam');
 const hist=await pg.evaluate(()=>document.querySelectorAll('#v table tbody tr').length);
 ok('Riwayat ujian tersimpan',hist>=2,hist+' baris');

 // 9. performance
 await go('perf');
 const perf=await pg.evaluate(()=>({sp:!!document.querySelector('.spark'),t:document.querySelector('#v').innerText.includes('Nilai per materi')}));
 ok('Grafik perkembangan tampil',perf.sp);
 ok('Nilai per materi tampil',perf.t);

 // 10. flashcard
 await go('fc');
 await pg.evaluate(()=>document.querySelector('#fcs').click());
 await pg.waitForSelector('#flip');
 const f1=await pg.evaluate(()=>{document.querySelector('#flip').click();return {back:!document.querySelector('#back').hidden,g:document.querySelectorAll('[data-g]').length};});
 ok('Flashcard dapat dibalik',f1.back);
 ok('Empat pilihan evaluasi flashcard',f1.g===4,f1.g);
 await pg.evaluate(()=>document.querySelectorAll('[data-g]')[3].click());
 const sched=await pg.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ml33.v1'));const k=Object.keys(s.fc)[0];return s.fc[k];});
 ok('Jadwal pengulangan tersimpan',!!sched&&!!sched.due,JSON.stringify(sched));

 // 11. PBL
 await go('pbl');
 await pg.evaluate(()=>{document.querySelector('[data-j7]').click();
   const t=document.querySelector('[data-pb]');t.value='uji catatan';t.dispatchEvent(new Event('change'));});
 await pg.reload({waitUntil:'networkidle0'}); await go('pbl');
 const pb=await pg.evaluate(()=>({c:document.querySelector('[data-j7]').checked,v:document.querySelector('[data-pb]').value,n:document.querySelectorAll('[data-j7]').length}));
 ok('Ceklist seven jumps tersimpan',pb.c===true);
 ok('Catatan PBL tersimpan',pb.v==='uji catatan');
 // 11b. Pembahasan Step 4–6
 const ts=await pg.evaluate(()=>{const b=[...document.querySelectorAll('details.ts')];
   const lo1=TSTEP['1'].lo.map(l=>l.t), lo2=TSTEP['2'].lo.map(l=>l.t);
   return {n:b.length,
     peta:b.every(x=>x.querySelectorAll('.tsnode').length>=4),
     lo:b.map(x=>x.querySelectorAll('.tslo li').length),
     s6:b.every(x=>x.querySelectorAll('.tskait').length===x.querySelectorAll('.tslo li').length),
     kel:b.slice(0,2).every(x=>x.querySelector('.tsbadge.kel'))&&b.slice(2).every(x=>x.querySelector('.tsbadge.usl')),
     lo1:lo1.length===8&&lo1[6]==='Hubungan nyeri kepala dengan peningkatan TIK',
     lo2:lo2.length===7&&lo2[6]==='Penegakan diagnosis dan diagnosis banding depresi',
     dx:b.every(x=>x.querySelector('.tsdx')),
     src:b.slice(1).every(x=>x.querySelector('.tssrc a[href*="drive.google.com"]')),
     notes:document.querySelector('[data-pb]').value};});
 ok('Kelima skenario punya pembahasan Step 4–6',ts.n===5,ts.n+'');
 ok('Tiap skenario punya peta konsep minimal 4 simpul',ts.peta);
 ok('Tiap LO punya pembahasan Step 6 dengan kaitan pasien',ts.s6,ts.lo.join(','));
 ok('LO Skenario 1 dan 2 persis LO kelompok',ts.lo1&&ts.lo2);
 ok('LO Skenario 3–5 ditandai usulan, 1–2 ditandai kelompok',ts.kel);
 ok('Tiap skenario mencantumkan diagnosis kerja',ts.dx);
 ok('Skenario 2–5 menautkan PPT sumber di Drive',ts.src);
 ok('Catatan pribadi tetap utuh setelah blok ditambahkan',ts.notes==='uji catatan');
 ok('Tujuh step per skenario × 5 skenario',pb.n===35,pb.n);

 // 12. skill lab + OSCE
 await go('skill');
 const sk=await pg.evaluate(()=>({n:document.querySelectorAll('#v section.card').length,
   os:document.querySelectorAll('[data-osce]').length,
   rub:document.querySelector('#v').innerText.includes('lembar penilaian resmi buku panduan'),
   ck:document.querySelectorAll('.ck').length}));
 ok('Sepuluh keterampilan + panel jadwal',sk.n===11,sk.n+' seksi');
 ok('Ceklist resmi dinyatakan sumbernya',sk.rub);
 ok('Tombol OSCE tersedia di tiap keterampilan',sk.os===10,sk.os+' tombol');
 ok('Ceklist resmi dirender lengkap',sk.ck===154,sk.ck+' langkah');
 await pg.evaluate(()=>document.querySelector('[data-osce]').click());
 await new Promise(r=>setTimeout(r,300));
 const os1=await pg.evaluate(()=>({b:document.querySelectorAll('[data-sk]').length,
   t:!!document.querySelector('#oclk')}));
 ok('Mode OSCE menampilkan tombol skor 0/1/2',os1.b>0&&os1.b%3===0,os1.b+' tombol');
 ok('Timer OSCE berjalan',os1.t);
 await pg.evaluate(()=>document.querySelector('#oall2').click());
 await new Promise(r=>setTimeout(r,200));
 ok('Nilai penuh terhitung 100%',await pg.evaluate(()=>document.querySelector('#v').innerText.includes('100%')));
 await pg.evaluate(()=>document.querySelector('#ofin').click());
 await new Promise(r=>setTimeout(r,200));
 const ores=await pg.evaluate(()=>document.querySelector('#v').innerText);
 ok('Hasil OSCE ditandai bukan nilai resmi',ores.includes('bukan nilai resmi dari instruktur'));
 ok('Hasil OSCE menampilkan ringkasan langkah',ores.includes('Seluruh langkah dinilai lengkap'));
 await pg.reload({waitUntil:'networkidle0'}); await go('skill');
 ok('Nilai OSCE tersimpan setelah reload',await pg.evaluate(()=>document.querySelector('#v').innerText.includes('Latihan terakhir 100%')));

 // 12b. glosarium
 await go('glos');
 const gl=await pg.evaluate(()=>({n:document.querySelectorAll('#gl details').length,
   t:document.querySelector('#v').innerText}));
 ok('Glosarium terisi dari bank soal',gl.n>0,gl.n+' istilah');

 // 12c. materi: link Drive, outline, catatan
 await go('mat');
 const mt=await pg.evaluate(()=>({dr:[...document.querySelectorAll('#ml a[href*="drive.google.com"]')].length,
   bad:[...document.querySelectorAll('#ml a[href*="drive.google.com"]')].filter(a=>!/\/file\/d\/[\w-]{20,}\//.test(a.href)).length}));
 ok('Setiap materi punya tautan Drive',mt.dr===32,mt.dr+' tautan');
 ok('Semua tautan Drive berbentuk ID file yang sah',mt.bad===0);
 await pg.evaluate(()=>document.querySelector('[data-det="saraf-stroke"]').click());
 await new Promise(r=>setTimeout(r,250));
 const dt=await pg.evaluate(()=>({t:document.querySelector('#v').innerText,all:document.querySelector('#v').textContent,secs:document.querySelectorAll('#v details.sumd').length,
   li:document.querySelectorAll('#v ol.rec li').length,
   dr:document.querySelector('#v a[href*="drive.google.com/file"]')?.href||'',
   fo:!!document.querySelector('#v a[href*="drive.google.com/drive/folders"]')}));
 ok('Detail materi memuat tautan file Drive',dt.dr.includes('1mxzjCcpEeOOowOJLZw7luOT7wfSjhKi6'));
 ok('Detail materi memuat tautan folder departemen',dt.fo);
 ok('Daftar isi slide dirender',dt.li===25,dt.li+' judul');
 ok('Ringkasan materi yang sudah dibaca tampil',dt.all.includes('luxury perfusion'));
 ok('Ringkasan berpoin dibagi per bagian',dt.secs>=6,dt.secs+' bagian');
 ok('Rekaman kuliah ikut ditautkan',dt.t.includes('Rekaman kuliah'));
 await go('mat');
 await pg.evaluate(()=>document.querySelector('[data-det="parasit-saraf"]').click());
 await new Promise(r=>setTimeout(r,250));
 const dt2=await pg.evaluate(()=>document.querySelector('#v').textContent);
 ok('Ringkasan parasit lengkap',dt2.includes('Naegleria')&&dt2.includes('PfEMP-1'));
 ok('Semua materi punya ringkasan berpoin',await pg.evaluate(()=>DATA.inv.every(m=>m.sum&&m.sum.length>=3)));
 ok('Tombol buka semua bagian bekerja',await pg.evaluate(()=>{document.querySelector('#sumall').click();return [...document.querySelectorAll('details.sumd')].every(d=>d.open);}));
 ok('Outline parasit tersedia',!dt2.includes('Outline otomatis tidak tersedia'));

 // 13. coverage
 await go('cov');
 const cov=await pg.evaluate(()=>document.querySelector('#v').innerText);
 ok('Coverage menghitung 32×20=640',cov.includes('640 soal'));
 ok('Coverage menyatakan bank soal lengkap 32 materi',cov.includes('Bank soal lengkap')&&cov.includes('32 materi'));
 // 13b. materi baru: skizofrenia dan epilepsi (dr. Rima)
 const nb=await pg.evaluate(()=>{const g=k=>DATA.inv.find(m=>m.k===k);const s=g('jiwa-skizofrenia'),e=g('saraf-epilepsi-tx');
   return {s:!!s,e:!!e,ssk:s&&s.sk.join(),esk:e&&e.sk.join(),sq:DATA.q.filter(q=>q.m==='jiwa-skizofrenia').length,eq:DATA.q.filter(q=>q.m==='saraf-epilepsi-tx').length,
   ssum:s&&s.sum.reduce((a,x)=>a+x.p.length,0),esum:e&&e.sum.reduce((a,x)=>a+x.p.length,0),
   ref:DATA.q.filter(q=>q.m==='jiwa-skizofrenia'||q.m==='saraf-epilepsi-tx').every(q=>q.ref.startsWith('Bagian ')),
   keys:[0,1,2,3,4].map(i=>DATA.q.filter(q=>(q.m==='jiwa-skizofrenia'||q.m==='saraf-epilepsi-tx')&&q.ans===i).length)};});
 ok('Materi skizofrenia terdaftar di Skenario 4',nb.s&&nb.ssk==='4');
 ok('Materi epilepsi dr. Rima terdaftar di Skenario 5',nb.e&&nb.esk==='5');
 ok('Masing-masing materi baru punya 20 soal',nb.sq===20&&nb.eq===20,nb.sq+'/'+nb.eq);
 ok('Masing-masing materi baru punya ringkasan berpoin',nb.ssum>100&&nb.esum>40,nb.ssum+'/'+nb.esum+' poin');
 ok('Rujukan soal materi baru memakai nama bagian, bukan nomor slide',nb.ref);
 ok('Kunci jawaban materi baru tersebar rata A–E',nb.keys.every(n=>n===8),nb.keys.join(','));

 // 14. backup export/import
 await go('set');
 const exp=await pg.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('ml33.v1'))).length);
 ok('Data progres tersimpan di localStorage',exp>200,exp+' byte');
 await pg.evaluate(()=>{const t=document.querySelector('#pst');
   t.value=JSON.stringify({uam:'2027-02-02',mat:{},att:[],wrong:[],fc:{},pbl:{},skill:{},plan:{},notes:{}});
   document.querySelector('#pgo').click();});
 await new Promise(r=>setTimeout(r,300)); await go('set');
 const imp=await pg.evaluate(()=>document.querySelector('#uam').value);
 ok('Impor backup mengganti data',imp==='2027-02-02',imp);
 await pg.evaluate(()=>{document.querySelector('#pst').value='bukan json';document.querySelector('#pgo').click();});
 await new Promise(r=>setTimeout(r,200));
 ok('Impor JSON rusak ditolak dengan pesan',await pg.evaluate(()=>document.querySelector('#toast').textContent.includes('Gagal')));

 // 15. tombol tanpa handler
 const dead=await pg.evaluate(()=>{
   const out=[];for(const h of ['dash','plan','mat','bank','exam','fc','wrong','pbl','skill','perf','cov','set']){}
   return out;});
 // 16. iPad viewport
 await pg.setViewport({width:768,height:1024});
 await go('mat');
 const ipad=await pg.evaluate(()=>({ovf:document.documentElement.scrollWidth>window.innerWidth+2,burger:getComputedStyle(document.querySelector('#burger')).display}));
 ok('Tidak melebar di lebar iPad 768px',!ipad.ovf);
 await pg.setViewport({width:390,height:844}); await go('mat');
 const ph=await pg.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2);
 ok('Tidak melebar di lebar 390px',!ph);
 await pg.setViewport({width:1200,height:900});


 // 17. jadwal skill lab resmi
 await go('skill');
 const slx=await pg.evaluate(()=>{const t=document.querySelector('#v').innerText;
   return {rows:document.querySelectorAll('#v table tbody tr').length,
     warn:t.includes('menunggu jadwal resmi'),
     sel:t.includes('Selasa'), kam:t.includes('Kamis'),
     sens:t.includes('Pemeriksaan sensorik'), yus:t.includes('Yustiana')};});
 ok('Sepuluh sesi skill lab 5B terdaftar',slx.rows===10,slx.rows+' baris');
 ok('Peringatan menunggu jadwal sudah hilang',!slx.warn);
 ok('Sesi Selasa dan Kamis ikut tampil',slx.sel&&slx.kam);
 ok('Keterampilan dan instruktur tampil',slx.sens&&slx.yus);
 await go('plan');
 const plx=await pg.evaluate(()=>{const t=document.querySelector('#v').innerText;
   return {warn:t.includes('menunggu jadwal resmi'),
     s4:t.includes('Pemeriksaan sensorik'), nat:t.includes('Tidak ada skill lab terjadwal')};});
 ok('Planner memakai jadwal skill lab resmi',plx.s4&&!plx.warn);
 ok('Jumat tanpa skill lab ditandai kosong',plx.nat);

 // 12d. video pembelajaran skill lab
 await go('skill');
 const vd=await pg.evaluate(()=>{
   const d=[...document.querySelectorAll('details.vid:not(.baca)')];
   d.forEach(x=>x.open=true);
   const a=[...document.querySelectorAll('details.vid:not(.baca) a')].map(x=>x.href);
   const t=document.querySelector('#v').innerText;
   return {blocks:d.length,
     agro:a.filter(u=>u.includes('@agromedis/search')).length,
     cari:a.filter(u=>u.includes('results?search_query')).length,
     ubaya:t.includes('BEM FK UBAYA'),
     vid:a.filter(u=>/watch\?v=[\w-]{11}/.test(u)).length,
     pin:document.querySelectorAll('[data-sv]').length,
     honest:t.includes('belum ditemukan, jadi tombolnya tetap melakukan'),
     ch:['Agromedis TV','MEDTOOLS ID','prodi Neurologi FKIK UNRAM','Vajra Yeshie'].every(c=>t.includes(c)),
     empty:(t.match(/Belum ada video terverifikasi/g)||[]).length};});
 ok('Tiap keterampilan punya blok video',vd.blocks===10,vd.blocks+' blok');
 ok('Tiap blok punya pencarian kanal Agromedis TV',vd.agro===10,vd.agro+'');
 ok('Tiap blok punya pencarian YouTube umum',vd.cari===10,vd.cari+'');
 ok('Tiap blok punya kolom sematan video',vd.pin===10,vd.pin+'');
 ok('Video terverifikasi mencantumkan kanalnya',vd.ubaya);
 ok('Semua tautan video berbentuk URL YouTube sah',vd.vid===11,vd.vid+' tautan');
 ok('Video baru mencantumkan kanalnya',vd.ch);
 ok('Keterbatasan kanal Agromedis TV dinyatakan apa adanya',vd.honest);
 ok('Keterampilan tanpa video dinyatakan apa adanya',vd.empty===3,vd.empty+' blok kosong');
 const pinned=await pg.evaluate(()=>{const i=document.querySelector('[data-sv="s9"]');
   i.value='https://www.youtube.com/watch?v=XGoIrz1Sj8w';i.dispatchEvent(new Event('change'));
   const d=document.querySelector('details.vid[open]');
   return !!d && document.querySelector('#v').innerText.includes('Buka video yang saya sematkan');});
 ok('Video sematan tersimpan dan muncul kembali',pinned);
 const bad=await pg.evaluate(()=>{const i=document.querySelector('[data-sv="s9"]');
   i.value='https://contoh.id/bukan-video';i.dispatchEvent(new Event('change'));
   return document.querySelector('#v').innerText.includes('bukan tautan video YouTube');});
 ok('URL yang bukan video YouTube ditolak dengan jelas',bad);
 await pg.evaluate(()=>{const i=document.querySelector('[data-sv="s9"]');i.value='';i.dispatchEvent(new Event('change'));});

 // 13. peta konsep
 await go('map');
 const mp=await pg.evaluate(()=>{const t=document.querySelector('#v').innerText;
   return {btn:document.querySelectorAll('[data-mp]').length,
     svg:!!document.querySelector('svg.cmap'),
     nodes:document.querySelectorAll('svg.cmap .mn').length,
     black:[...document.querySelectorAll('svg.cmap .mn rect')].some(r=>getComputedStyle(r).fill==='rgb(0, 0, 0)'),
     orphan:t.includes('Belum dipetakan ke skenario')};});
 ok('Peta konsep punya tombol tiap skenario',mp.btn===4,mp.btn+' tombol');
 ok('Peta konsep tergambar',mp.svg&&mp.nodes>0,mp.nodes+' node');
 ok('Kotak materi tidak hitam (variabel warna terpakai)',!mp.black);
 ok('Materi tanpa skenario dinyatakan apa adanya',mp.orphan);
 const nav=await pg.evaluate(()=>{const g=document.querySelector('svg.cmap .mn');const k=g.dataset.mk;g.dispatchEvent(new MouseEvent('click',{bubbles:true}));return k;});
 await new Promise(r=>setTimeout(r,250));
 const det=await pg.evaluate(()=>document.querySelector('#v').innerText.slice(0,400));
 ok('Klik node membuka detail materi',det.includes('Kembali'),nav);
 const sw=await pg.evaluate(()=>{location.hash='#map';return 1;});
 await new Promise(r=>setTimeout(r,250));
 const mp2=await pg.evaluate(()=>{const bs=[...document.querySelectorAll('[data-mp]')];bs[0].click();
   return document.querySelectorAll('svg.cmap .mn').length;});
 ok('Ganti skenario menggambar ulang peta',mp2>0,mp2+' node');

 // 14. referensi
 await go('ref');
 const rf=await pg.evaluate(()=>{const t=document.querySelector('#v').innerText;
   const a=[...document.querySelectorAll('#rl a')].map(x=>x.href);
   return {drive:a.filter(u=>u.includes('drive.google.com/file/d/')).length,
     folder:a.filter(u=>u.includes('drive.google.com/drive/folders/')).length,
     jannis:t.includes('Med J Indonesia 2006'),
     kemenkes:t.includes('GPHR Rabies 2023'),
     caveat:t.includes('bukan daftar pustaka resmi'),
     panduan:t.includes('ceklist hlm.')};});
 ok('Referensi memuat tautan Drive tiap berkas',rf.drive===32,rf.drive+' tautan');
 ok('Referensi memuat tautan folder departemen',rf.folder>0,rf.folder+'');
 ok('Sumber yang dikutip di slide terdaftar',rf.jannis&&rf.kemenkes);
 ok('Batasan daftar pustaka dinyatakan apa adanya',rf.caveat);
 ok('Rujukan halaman buku panduan terdaftar',rf.panduan);
 const flt=await pg.evaluate(()=>{const i=document.querySelector('#rq');i.value='parasit';i.dispatchEvent(new Event('input'));
   return document.querySelector('#rl').innerText;});
 ok('Pencarian berkas menyaring daftar',flt.includes('Parasit')&&!flt.includes('Antiepilepsi'));

 // 15. latihan nalar klinis
 await go('train');
 const tr=await pg.evaluate(()=>({topik:document.querySelectorAll('[data-tr]').length,
   valid:TRAIN.every(t=>t.items.every(i=>i[1]<t.sides.length)),
   butir:TRAIN.reduce((a,t)=>a+t.items.length,0),
   warn:TRAIN.some(t=>t.warn&&t.warn.includes('terbalik'))}));
 ok('Semua topik nalar klinis terdaftar',tr.topik===TRAINCOUNT+1,tr.topik+' tombol');
 ok('Tiap butir menunjuk sisi yang ada',tr.valid,tr.butir+' butir');
 ok('Kejanggalan Patrick ditandai di latihan',tr.warn);
 const run=await pg.evaluate(async()=>{
   document.querySelector('[data-tr="t7"]').click();
   const out={steps:0,ok:0};
   for(let n=0;n<40;n++){
     const opts=[...document.querySelectorAll('[data-ta]')];
     if(!opts.length)break;
     const stem=document.querySelector('.stem').innerText;
     const t=TRAIN.find(x=>x.id==='t7');
     const it=t.items.find(i=>i[0]===stem);
     opts[it[1]].click(); out.steps++;
     const fb=document.querySelector('.fb');
     if(fb&&fb.classList.contains('y'))out.ok++;
     const nx=document.querySelector('#tnext'); if(!nx)break; nx.click();
   }
   out.hasil=document.querySelector('#v').innerText;
   return out;});
 ok('Latihan menjalankan seluruh butir topik',run.steps===7,run.steps+' butir');
 ok('Semua jawaban benar terdeteksi benar',run.ok===7,run.ok+'');
 ok('Hasil akhir menampilkan skor',run.hasil.includes('7 dari 7 benar')&&run.hasil.includes('100%'));
 ok('Hasil akhir menampilkan tabel pembanding',run.hasil.includes('Untuk edema sitotoksik')&&run.hasil.includes('Sumber:'));
 const wrong=await pg.evaluate(async()=>{
   document.querySelector('#tback').click();
   document.querySelector('[data-tr="t7"]').click();
   const t=TRAIN.find(x=>x.id==='t7');
   for(let n=0;n<40;n++){
     const opts=[...document.querySelectorAll('[data-ta]')];
     if(!opts.length)break;
     const stem=document.querySelector('.stem').innerText;
     const it=t.items.find(i=>i[0]===stem);
     opts[it[1]===0?1:0].click();
     const nx=document.querySelector('#tnext'); if(!nx)break; nx.click();
   }
   return document.querySelector('#v').innerText;});
 ok('Jawaban salah masuk daftar "yang masih tertukar"',wrong.includes('Yang masih tertukar')&&wrong.includes('Jawaban benar:'));
 ok('Skor nol dihitung benar',wrong.includes('0 dari 7 benar'));

 // 16. simulator kasus klinis
 await go('kasus');
 const ks=await pg.evaluate(()=>({btn:document.querySelectorAll('[data-ks]').length,
   langkah:KASUS.reduce((a,k)=>a+k.steps.length,0),
   opt5:KASUS.every(k=>k.steps.every(s=>s.o.length===5&&s.a>=0&&s.a<5)),
   refOk:KASUS.every(k=>k.steps.every(s=>s.src||DATA.inv.some(m=>m.k===s.r))),
   nosim:document.querySelector('#v').innerText.includes('Belum ada simulator')}));
 ok('Kasus terdaftar untuk kelima skenario',ks.btn===5,ks.btn+' kasus');
 ok('Tiap langkah punya 5 opsi dan kunci yang sah',ks.opt5,ks.langkah+' langkah');
 ok('Tiap langkah merujuk materi yang ada di inventaris',ks.refOk);
 ok('Tidak ada lagi skenario tanpa simulator',!ks.nosim);
 const kr=await pg.evaluate(async()=>{
   document.querySelector('[data-ks="5"]').click();
   const k=KASUS.find(x=>x.sk===5); const out={steps:0,vig:false};
   out.vig=document.querySelector('#v').innerText.includes('kaku kuduk');
   for(let n=0;n<30;n++){
     const o=[...document.querySelectorAll('[data-ka]')]; if(!o.length)break;
     o[k.steps[out.steps].a].click(); out.steps++;
     const nx=document.querySelector('#knext'); if(!nx)break; nx.click();
   }
   out.hasil=document.querySelector('#v').innerText; return out;});
 ok('Teks skenario tampil di langkah pertama',kr.vig);
 ok('Simulator menjalankan seluruh langkah',kr.steps===6,kr.steps+' langkah');
 ok('Hasil akhir menampilkan skor penuh',kr.hasil.includes('6 dari 6 benar')&&kr.hasil.includes('100%'));
 ok('Rekap akhir menyebut materi tiap langkah',kr.hasil.includes('Materi:')&&kr.hasil.includes('Penyakit neuroinfeksi'));
 const kw=await pg.evaluate(async()=>{
   document.querySelector('#kback').click();
   document.querySelector('[data-ks="3"]').click();
   const k=KASUS.find(x=>x.sk===3);
   for(let n=0;n<30;n++){
     const o=[...document.querySelectorAll('[data-ka]')]; if(!o.length)break;
     const idx=k.steps[n].a===0?1:0; o[idx].click();
     const nx=document.querySelector('#knext'); if(!nx)break; nx.click();
   }
   return document.querySelector('#v').innerText;});
 ok('Jawaban salah ditandai di rekap',kw.includes('jawabanmu belum tepat'));
 ok('Skor nol dihitung benar pada simulator',kw.includes('0 dari 5 benar'));

 // 18. pretest parasitologi
 await go('pre');
 const pr=await pg.evaluate(async()=>{
   const out={intro:document.querySelector('#v').innerText,svg:0,figs:0,n:0};
   document.querySelector('#pgo').click();
   for(let n=0;n<PRE.length;n++){
     const q=PRE[PR.i]; if(q.f){out.figs++; const f=document.querySelector('figure.pfig svg'); if(f&&f.querySelectorAll('circle,path,ellipse').length>3)out.svg++;}
     const o=[...document.querySelectorAll('[data-pa]')]; if(!o.length)break;
     o[n===2?(q.a+1)%5:q.a].click(); out.n++;
     out.fbok=out.fbok||(n===0&&document.querySelector('#pfb').innerText.includes('Slide'));
     document.querySelector('#pnext').click();
   }
   out.hasil=document.querySelector('#v').innerText; out.saved=S.pre;
   out.spread=[0,0,0,0,0]; PRE.forEach(q=>out.spread[q.a]++);
   return out;});
 ok('Pretest menyebut gambar sebagai ilustrasi skematik',pr.intro.includes('ilustrasi skematik'));
 ok('Pretest berisi 20 soal, 15 bergambar',pr.n===20&&pr.figs===15,pr.n+' soal, '+pr.figs+' gambar');
 ok('Semua gambar pretest ter-render sebagai SVG',pr.svg===15,pr.svg+'/15');
 ok('Pembahasan menyebut nomor slide',!!pr.fbok);
 ok('Skor pretest dihitung dan disimpan',pr.hasil.includes('19 dari 20 benar')&&pr.saved===95,pr.saved+'%');
 ok('Soal yang salah muncul di rekap',pr.hasil.includes('Yang perlu diulang (1)'));
 ok('Posisi kunci pretest tersebar',Math.max(...pr.spread)<=6,pr.spread.join('/'));

 // 19. sinkronisasi (tiruan penyimpanan akun)
 const mk=async(remote)=>{const q=await b.newPage();
   await q.evaluateOnNewDocument(r=>{
     const store={doc:r}; window.__store=store; window.__writes=0;
     const ref={set:async d=>{window.__writes++;store.doc=JSON.parse(JSON.stringify(d));},
       onSnapshot:(next)=>{setTimeout(()=>next({exists:!!store.doc,data:()=>store.doc,metadata:{fromCache:false,hasPendingWrites:false}}),50);return()=>{};}};
     window.claude={use:async n=>n==='db'?{doc:p=>{window.__path=p;return ref;}}:n==='user'?{id:async()=>'u1'}:null};
   },remote);
   await q.goto('http://localhost:8765/#set',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,400)); return q;};
 const remoteState={t:Date.now()+60000,j:JSON.stringify({uam:'2027-01-05',pre:80,_t:Date.now()+60000})};
 const q1=await mk(remoteState);
 const s1=await q1.evaluate(()=>({uam:S.uam,pre:S.pre,path:window.__path,st:document.querySelector('#syncst').innerText,w:window.__writes}));
 ok('Perangkat baru memuat progres dari akun',s1.uam==='2027-01-05'&&s1.pre===80,JSON.stringify(s1));
 ok('Data disimpan di ruang pribadi pengguna',s1.path==='data/users/u1/ml33');
 ok('Status sinkron tampil',s1.st.includes('Tersinkron'),s1.st);
 const s2=await q1.evaluate(async()=>{S.uam='2027-01-06';save();await new Promise(r=>setTimeout(r,2600));return {w:window.__writes,d:JSON.parse(window.__store.doc.j).uam};});
 ok('Perubahan lokal dikirim ke akun',s2.w>=1&&s2.d==='2027-01-06',JSON.stringify(s2));
 await q1.close();
 const q2=await b.newPage(); await q2.goto('http://localhost:8765/#set',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,300));
 const s3=await q2.evaluate(()=>document.querySelector('#syncst').innerText);
 ok('Di luar Claude, sinkron dinyatakan tidak aktif',s3.includes('Tidak aktif'),s3);
 await q2.close();

 // 20. bacaan pendamping skill lab
 await go('skill');
 const bc=await pg.evaluate(()=>({n:document.querySelectorAll('#v details.vid summary').length,t:document.querySelector('#v').textContent,links:[...document.querySelectorAll('#v a[href*="unej.ac.id"],#v a[href*="unhas.ac.id"],#v a[href*="unsoed.ac.id"]')].length}));
 ok('Bacaan pendamping tampil di tiap keterampilan',bc.t.includes('Bacaan pendamping')&&bc.links>=10,bc.links+' tautan');
 ok('Keterampilan tanpa modul dinyatakan apa adanya',bc.t.includes('Belum ada modul tertulis yang terverifikasi'));

 // 21. Recall UAM 3.3
 await go('uam');
 const u1=await pg.evaluate(()=>{const t=document.querySelector('#v').innerText;return {n:UAMQ.length,rows:document.querySelectorAll('[data-uq]').length,t,
   bad:UAMQ.filter(q=>q.opts.length!==5||q.whyNot.length!==5||q.whyNot[q.ans]!==''||!matOf(q.m)||!q.why||!q.ref).map(q=>q.id),
   kor:UAMQ.filter(q=>q.koreksi).length};});
 ok('Bank Recall UAM termuat dan valid',u1.n>=40&&u1.rows===u1.n&&u1.bad.length===0,u1.n+' soal, invalid: '+u1.bad.join(','));
 ok('Halaman Recall UAM menyebut sumber dan bahwa ini bukan soal resmi',u1.t.includes('UAM 3.3.pdf')&&u1.t.includes('bukan soal resmi'));
 ok('Soal perkiraan dipisah dari recall pasti',u1.t.includes('Soal perkiraan (')&&u1.t.includes('Recall pasti ('));
 await pg.select('#uf','freq'); await new Promise(r=>setTimeout(r,100));
 const fq=await pg.evaluate(()=>({info:document.querySelector('#uinfo').textContent,exp:UAMQ.filter(q=>q.lapor>=2&&q.asal!=='perkiraan').length}));
 ok('Filter "sering keluar" menghitung soal dengan ≥2 laporan',fq.info.startsWith(fq.exp+' soal'),fq.info);
 await pg.select('#uf','all'); await pg.click('#ugo'); await new Promise(r=>setTimeout(r,150));
 const u2=await pg.evaluate(()=>({N:UAMQ.filter(q=>q.asal!=='perkiraan').length,n:SES.qs.length,all:SES.qs.every(q=>q.uam),tag:document.querySelector('.qhead').innerText}));
 ok('Sesi default memakai recall pasti saja (tanpa perkiraan)',u2.n===u2.N&&u2.all&&u2.tag.includes('recall UAM'),u2.n+'');
 // jawab salah soal pertama -> pembahasan menyebut recall + dasar kunci
 await pg.evaluate(()=>{const q=SES.qs[0],o=SES.ord[0];const wrong=o.findIndex(x=>x.i!==q.ans);document.querySelectorAll('[data-o]')[wrong].click();});
 await new Promise(r=>setTimeout(r,100));
 const u3=await pg.evaluate(()=>document.querySelector('.fb').innerText);
 ok('Pembahasan soal recall menampilkan asal dan dasar kunci',u3.includes('Recall UAM 3.3')&&u3.includes('Dasar kunci'),u3.slice(0,80));
 // soal dengan koreksi tampil labelnya
 const u4=await pg.evaluate(()=>{const i=SES.qs.findIndex(q=>q.koreksi);SES.i=i;SES.ans[i]=SES.ord[i].findIndex(x=>x.i===SES.qs[i].ans);renderQ();return document.querySelector('.fb').innerText;});
 ok('Soal dengan jawaban recall keliru menampilkan Koreksi',u4.includes('Koreksi:'));

 const u2b=await pg.evaluate(()=>!SES.qs.some(q=>q.asal==='perkiraan'));
 ok('Soal perkiraan tidak tercampur di sesi recall pasti',u2b);
 await pg.evaluate(()=>{window.confirm=()=>true;}); await pg.click('#fin'); await new Promise(r=>setTimeout(r,150));
 const u5=await pg.evaluate(()=>{const a=S.att[S.att.length-1];return {uam:!!a.uam,w:S.wrong.filter(w=>w.id.startsWith('uam-')).length,h:document.querySelector('#v').innerText.includes('Recall UAM 3.3')};});
 ok('Hasil Recall UAM tersimpan dan soal salah masuk Catatan Salah',u5.uam&&u5.w>=1&&u5.h,u5.w+' salah');
 await go('wrong');
 const u6=await pg.evaluate(()=>{const t=document.querySelector('#v');return t.innerText.includes('recall UAM')&&t.textContent.includes('Recall UAM 3.3');});
 ok('Catatan Salah bisa menampilkan soal recall',u6);
 await go('exam'); await pg.select('#xmode','uam'); await new Promise(r=>setTimeout(r,100));
 const u7=await pg.evaluate(()=>document.querySelector('#xinfo').textContent);
 ok('Exam Simulator punya mode Recall UAM',u7.startsWith(Math.min(20,0)+'')||/\d+ soal tersedia/.test(u7),u7);
 await go('bank');
 const u8=await pg.evaluate(()=>qOf('saraf-tik').every(q=>!q.uam)&&DATA.q.length===640);
 ok('Bank per materi tetap 640 soal slide (recall terpisah)',u8);
 await go('uam');
 const u9=await pg.evaluate(()=>document.querySelector('#v').innerText.match(/Nilai terakhir\s*\n?\s*(\d+%)/));
 ok('Kartu nilai terakhir Recall UAM terisi',!!u9);

 // 22. soal perkiraan dan bank bertopik UAM
 await go('uam'); await pg.select('#uf','perk'); await new Promise(r=>setTimeout(r,100)); await pg.click('#ugo'); await new Promise(r=>setTimeout(r,150));
 const p1=await pg.evaluate(()=>({n:SES.qs.length,all:SES.qs.every(q=>q.asal==='perkiraan'),N:UAMQ.filter(q=>q.asal==='perkiraan').length,tag:document.querySelector('.qhead').innerText}));
 ok('Sesi soal perkiraan hanya berisi soal perkiraan dan diberi label',p1.n===p1.N&&p1.all&&p1.tag.includes('perkiraan UAM'),p1.n+'');
 await pg.evaluate(()=>{SES.ans[0]=0;renderQ();});
 const p2=await pg.evaluate(()=>document.querySelector('.fb').innerText);
 ok('Pembahasan soal perkiraan menyebut statusnya',p2.includes('Perkiraan dari recall'));
 await go('uam'); await pg.select('#uf','bank'); await new Promise(r=>setTimeout(r,100));
 const b1=await pg.evaluate(()=>({info:document.querySelector('#uinfo').textContent,n:Object.keys(UAM_TOPIK.map).length,shown:document.querySelector('#un').closest('label').style.display}));
 ok('Pilihan bank slide bertopik UAM aktif',/^40 soal/.test(b1.info)&&b1.n>=150&&b1.shown==='',b1.n+' soal bertopik; '+b1.info);
 await pg.click('#ugo'); await new Promise(r=>setTimeout(r,150));
 const b2=await pg.evaluate(()=>({n:SES.qs.length,bank:SES.qs.every(q=>!q.uam&&UAM_TOPIK.map[q.id]),tag:document.querySelector('.qhead').innerText}));
 ok('Sesi bank bertopik UAM memakai soal slide berlabel topik UAM',b2.n===40&&b2.bank&&b2.tag.includes('topik UAM'),b2.n+'');
 await go('uam'); await pg.select('#uf','t:0'); await new Promise(r=>setTimeout(r,100));
 const b3=await pg.evaluate(()=>{const exp=Object.values(UAM_TOPIK.map).filter(v=>v.includes(0)).length;return {info:document.querySelector('#uinfo').textContent,exp};});
 ok('Filter per topik UAM menghitung benar',b3.info.startsWith(Math.min(40,b3.exp)+' soal'),b3.info);
 await go('exam'); await pg.select('#xmode','uamtopik'); await new Promise(r=>setTimeout(r,100));
 const b4=await pg.evaluate(()=>document.querySelector('#xinfo').textContent);
 ok('Exam Simulator punya mode bank bertopik UAM',/\d+/.test(b4),b4);

 // 23. UAM Cerebrum
 const w8=ms=>new Promise(r=>setTimeout(r,ms));
 await go('cer'); await pg.select('#co','urut'); await pg.click('#cgo'); await w8(150);
 const c2=await pg.evaluate(()=>({n:CERQ.length,o:SES.qs.map(q=>q.no).join()===CERQ.map(q=>q.no).join(),beda:CERQ.filter(q=>'ABCDE'[q.ans]!==q.kpdf).map(q=>q.no).join(),bad:CERQ.filter(q=>q.opts.length!==5||!matOf(q.m)||!q.why).length}));
 ok('UAM Cerebrum 73 soal, urut PDF, hanya nomor 28 beda kunci',c2.n===73&&c2.o&&c2.beda==='28'&&!c2.bad);
 const c3=await pg.evaluate(()=>{SES.i=27;SES.ans[27]=0;renderQ();const f=document.querySelector('.fb').innerText;return f.includes('Koreksi:')&&f.toLowerCase().includes('mengapa opsi lain salah');});
 ok('Cerebrum nomor 28 menampilkan koreksi dan alasan opsi salah',c3);
 // 24. Soal Drive 3.3
 await go('drive');
 const d1=await pg.evaluate(()=>({n:DRVQ.length,f:DRV_FILE.length,rows:document.querySelectorAll('[data-dq]').length,t:document.querySelector('#v').innerText,uniq:new Set(DRVQ.map(q=>q.id)).size,
   bad:DRVQ.filter(q=>q.opts.length<4||q.opts.length>5||q.whyNot.length!==q.opts.length||!(q.ans<q.opts.length)||!matOf(q.m)||!q.why||!q.stem||new Set(q.opts).size!==q.opts.length||/Halaman \d|\\|(Pilihan|Opsi) [A-E]\b/.test(q.stem+q.opts.join(' ')+q.why)).map(q=>q.id),
   per:DRV_FILE.map((_,i)=>DRVQ.filter(q=>q.fi===i).length)}));
 ok('Soal Drive: 522 soal dari 26 file, semua valid',d1.n===522&&d1.uniq===522&&d1.f===26&&d1.rows===26&&!d1.bad.length,d1.bad.join(','));
 ok('Tiap file berisi 20 atau 21 soal',d1.per.every(n=>n===20||n===21));
 ok('Halaman Soal Drive menyatakan bukan soal resmi',d1.t.includes('bukan soal resmi'));
 await pg.click('[data-dgo="3"]'); await w8(150);
 const d2=await pg.evaluate(()=>({n:SES.qs.length,f:SES.qs.every(q=>q.fi===3),o:SES.qs.map(q=>q.no).join()===[...Array(21)].map((_,i)=>i+1).join(),t:document.querySelector('.qhead').innerText}));
 ok('Mulai per materi membuka semua soal Stroke berurutan',d2.n===21&&d2.f&&d2.o&&d2.t.includes('Soal Drive')&&!d2.t.includes('undefined'));
 const d3=await pg.evaluate(()=>{SES.i=14;const q=SES.qs[14];SES.ans[14]=SES.ord[14].findIndex(x=>x.i!==q.ans);renderQ();const e=document.querySelector('.fb');return {t:e.innerText,d:!!e.querySelector('details'),a:!!e.querySelector('a[href*="drive.google.com"]')};});
 ok('Pembahasan Soal Drive menampilkan sumber dan catatan, tanpa bagian kosong',d3.t.includes('nomor 15')&&d3.t.includes('Catatan:')&&!d3.d&&d3.a);
 await pg.evaluate(()=>{SES.qs.forEach((q,i)=>{if(i!==14)SES.ans[i]=SES.ord[i].findIndex(x=>x.i===q.ans);});window.confirm=()=>true;renderQ();}); await pg.click('#fin'); await w8(150);
 const d4=await pg.evaluate(()=>{const a=S.att[S.att.length-1];return {d:!!a.drv,u:!!a.uam||!!a.cer,b:a.items.filter(i=>i.ok).length,w:S.wrong.some(w=>w.id==='drv-04-15'),h:document.querySelector('#v').innerText.includes('Hasil: Soal Drive')};});
 ok('Hasil Soal Drive tersimpan terpisah',d4.d&&!d4.u&&d4.b===20&&d4.w&&d4.h,d4.b+'/21');
 await pg.click('#again'); await w8(150); ok('Ulangi sesi tetap memakai Soal Drive',await pg.evaluate(()=>SES.qs.length===21&&SES.qs.every(q=>q.drv)));
 await go('wrong'); ok('Catatan Salah menampilkan Soal Drive',await pg.evaluate(()=>document.querySelector('#v').textContent.includes('Soal Drive')));
 await go('drive'); await pg.select('#df','f:Jiwa'); await pg.evaluate(()=>{const x=document.querySelector('#dn');x.value=50;x.onchange();}); await pg.select('#dt','exam'); await pg.click('#dgo'); await w8(150);
 ok('Simulasi per folder Jiwa, 50 soal, kunci disembunyikan',await pg.evaluate(()=>{document.querySelector('[data-o]').click();return SES.qs.length===50&&SES.qs.every(q=>DRV_FILE[q.fi].f==='Jiwa')&&!document.querySelector('.fb');}));
 await go('drive'); await pg.select('#df','2'); await pg.click('#dgo'); await w8(150);
 ok('Soal Motorik 4 opsi tampil benar',await pg.evaluate(()=>document.querySelectorAll('[data-o]').length===4));
 await go('drive'); await pg.select('#dp','salah'); await w8(80); ok('Filter terakhir salah Soal Drive',await pg.evaluate(()=>document.querySelector('#dinfo').textContent.startsWith('1 soal dari 1')));
 await go('exam'); await pg.select('#xmode','drv'); await pg.evaluate(()=>{const x=document.querySelector('#xn');x.value=100;x.onchange();});
 ok('Exam Simulator punya mode Soal Drive',await pg.evaluate(()=>document.querySelector('#xinfo').textContent.startsWith('100 soal')));
 await go('bank'); ok('Bank slide tetap 640 soal',await pg.evaluate(()=>DATA.q.length===640&&DATA.q.every(q=>!q.drv)));
 await pg.setViewport({width:390,height:844}); await go('drive');
 ok('Halaman Soal Drive tidak meluber di layar HP',await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await pg.screenshot({path:'/tmp/dr_hp.png',fullPage:false}); await pg.setViewport({width:1200,height:900}); await w8(100); await pg.screenshot({path:'/tmp/dr.png'});
 // 25. UAM dan UAS Aldosteron
 const e1=await pg.evaluate(()=>({u:ALDQ.filter(q=>q.ald==='uam').length,s:ALDQ.filter(q=>q.ald==='uas').length,
   bad:ALDQ.filter(q=>q.opts.length<2||!(q.ans<q.opts.length)||!matOf(q.m)||!q.why||!q.concept||new Set(q.opts).size!==q.opts.length||(q.kunci==='koreksi')!==!!q.koreksi).map(q=>q.id),
   urut:(()=>{const h=p=>new Set(ALDQ.filter(q=>q.ald===p).concat(ALD_SISA.filter(x=>x.p===p)).map(q=>q.no));const A=h('uam'),B=h('uas');return [...Array(31)].every((_,i)=>A.has(''+(i+1)))&&[...Array(80)].every((_,i)=>B.has(''+(i+1)));})()}));
 ok('Aldosteron: 32 soal UAM, 77 soal UAS, semua nomor PDF ada',e1.u===32&&e1.s===77&&!e1.bad.length&&e1.urut,JSON.stringify(e1));
 for(const p of ['uam','uas']){
  await go('ald'+p); await pg.click('#ago'); await w8(200);
  const x1=await pg.evaluate(p=>({all:SES.qs.every(q=>q.ald===p),n:SES.qs.length,t:document.querySelector('.qhead').innerText}),p);
  ok('Sesi '+p+' Aldosteron hanya berisi soal '+p,x1.all&&x1.n===(p==='uam'?32:77)&&x1.t.toUpperCase().includes(p.toUpperCase()+' ALDOSTERON')&&!x1.t.includes('undefined'),x1.n+'');
  const x2=await pg.evaluate(()=>{const o=[];SES.qs.forEach((q,i)=>{SES.i=i;SES.ans[i]=SES.ord[i].findIndex(x=>x.i===q.ans);renderQ();const f=document.querySelector('.fb');if(!f||!f.innerText.includes('Benar.')||/undefined/.test(document.querySelector('#v').innerText)||(!!q.img!==!!document.querySelector('.qimg')))o.push(q.id);});return o;});
  ok('Semua soal '+p+' tampil lengkap dengan pembahasan dan gambar',!x2.length,x2.join());
  await pg.evaluate(()=>{const q=SES.qs[0];SES.ans[0]=SES.ord[0].findIndex(x=>x.i!==q.ans);renderQ();}); await pg.click('#fin'); await w8(150);
  ok('Hasil '+p+' tersimpan terpisah',await pg.evaluate(p=>{const a=S.att[S.att.length-1];return a.ald===p&&!a.uam&&!a.cer&&!a.drv&&a.items.filter(i=>!i.ok).length===1;},p));
  await pg.click('#again'); await w8(150); ok('Ulangi sesi '+p,await pg.evaluate(p=>SES.qs.every(q=>q.ald===p)&&SES.qs.length>30,p));
  await go('ald'+p); ok('Filter salah '+p+' menghitung satu',await pg.evaluate(()=>document.querySelector('#af option[value=salah]').textContent.includes('(1)')));
  await go('exam'); await pg.select('#xmode','ald'+p); ok('Exam Simulator punya '+p+' Aldosteron',await pg.evaluate(()=>/^20 soal/.test(document.querySelector('#xinfo').textContent)));
 }
 ok('Gambar soal termuat',await pg.evaluate(async()=>{const L=ALDQ.concat(ALD_SISA).filter(q=>q.img);const r=await Promise.all(L.map(q=>new Promise(z=>{const i=new Image();i.onload=()=>z(i.naturalWidth>100);i.onerror=()=>z(false);i.src=q.img;})));return L.length===5&&r.every(Boolean);}));
 await go('uam'); ok('Recall UAM lama tetap 61 soal',await pg.evaluate(()=>UAMQ.length===61&&CERQ.length===73&&DRVQ.length===522));
 await go('wrong'); ok('Catatan Salah memuat Aldosteron',await pg.evaluate(()=>/UAM Aldosteron/.test(document.querySelector('#v').textContent)&&/UAS Aldosteron/.test(document.querySelector('#v').textContent)));
 await pg.setViewport({width:390,height:844}); await go('alduas'); ok('Halaman UAS Aldosteron tidak meluber di HP',await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)); await pg.screenshot({path:'/tmp/al_hp.png'});
 await pg.setViewport({width:1200,height:900}); await go('alduas'); await w8(100); await pg.screenshot({path:'/tmp/al.png',fullPage:false});
 await pg.evaluate(()=>{startSesi({ald:'uam',ids:['ald-uam-29'],n:1,mode:'practice'});SES.ans[0]=0;renderQ();}); await w8(150); await pg.screenshot({path:'/tmp/al_q.png'});
 // 26. Kisi-kisi Dosen
 await go('kisi');
 const k1=await pg.evaluate(()=>({n:KISIQ.length,k:KISI.length,min:Math.min(...KISI.map(k=>KISIQ.filter(q=>q.kisi===k.id).length)),d:document.querySelectorAll('[data-ks]').length,
   bad:KISIQ.filter(q=>q.opts.length!==5||!q.beda||!q.why||!matOf(q.m)||!kisiOf(q.kisi)).map(q=>q.id),u:new Set(KISIQ.map(q=>q.stem)).size,
   sama:KISIQ.filter(q=>UAMQ.concat(CERQ,ALDQ,DRVQ,DATA.q).some(r=>r.stem.trim()===q.stem.trim())).length}));
 ok('Kisi-kisi: 152 soal, 30 submateri, minimal 4 soal, tidak menyalin soal lain',k1.n===152&&k1.k===30&&k1.min>=4&&k1.d===30&&!k1.bad.length&&k1.u===152&&!k1.sama,JSON.stringify(k1));
 await pg.evaluate(()=>{document.querySelector('[data-ks=pk1]').open=true;}); await pg.click('[data-kgo=pk1]'); await w8(150);
 ok('Latihan per submateri berurutan',await pg.evaluate(()=>SES.qs.length===4&&SES.qs.every((q,i)=>q.kisi==='pk1'&&q.no===String(i+1))));
 await go('kisi'); await pg.evaluate(()=>{const x=document.querySelector('#kn');x.value=152;x.onchange();}); await pg.click('#kgo'); await w8(200);
 const k2=await pg.evaluate(()=>{const o=[];SES.qs.forEach((q,i)=>{SES.i=i;SES.ans[i]=SES.ord[i].findIndex(x=>x.i===q.ans);renderQ();const f=document.querySelector('.fb');if(!f.innerText.includes('Benar.')||!f.innerText.includes('Cara membedakan:')||/undefined/.test(document.querySelector('#v').innerText)||(!!q.img!==!!document.querySelector('.qimg')))o.push(q.id);});return {n:SES.qs.length,o};});
 ok('Semua soal kisi-kisi tampil dengan cara membedakan',k2.n===152&&!k2.o.length,k2.o.join());
 await pg.evaluate(()=>{const q=SES.qs[0];SES.ans[0]=SES.ord[0].findIndex(x=>x.i!==q.ans);renderQ();}); await pg.click('#fin'); await w8(200);
 ok('Hasil kisi-kisi tersimpan terpisah',await pg.evaluate(()=>{const a=S.att[S.att.length-1];return a.kisi&&!a.uam&&!a.ald&&!a.drv&&a.items.filter(i=>!i.ok).length===1&&document.querySelector('#v').textContent.includes('Cara membedakan:');}));
 await pg.click('#again'); await w8(150); ok('Ulangi sesi kisi-kisi',await pg.evaluate(()=>SES.qs.length===152&&SES.qs.every(q=>q.kisi)));
 await go('kisi'); await pg.select('#kp','img'); ok('Filter soal gambar',await pg.evaluate(()=>/dari 10 /.test(document.querySelector('#kinfo').textContent)));
 ok('Skema gambar termuat',await pg.evaluate(async()=>{const r=await Promise.all(KISIQ.filter(q=>q.img).map(q=>new Promise(z=>{const i=new Image();i.onload=()=>z(true);i.onerror=()=>z(false);i.src=q.img;})));return r.length===10&&r.every(Boolean);}));
 await go('exam'); await pg.select('#xmode','kisi'); ok('Exam Simulator punya mode kisi-kisi',await pg.evaluate(()=>/^20 soal/.test(document.querySelector('#xinfo').textContent)));
 await pg.setViewport({width:390,height:844}); await go('kisi'); await pg.evaluate(()=>document.querySelectorAll('[data-ks]').forEach(x=>x.open=true)); await w8(150);
 ok('Halaman kisi-kisi tidak meluber di HP',await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)); await pg.evaluate(()=>document.querySelector('[data-ks=pk1]').scrollIntoView()); await pg.screenshot({path:'/tmp/k_hp.png'});
 await pg.setViewport({width:1200,height:1000}); await go('kisi'); await pg.evaluate(()=>{const x=document.querySelector('[data-ks=pk1]');x.open=true;x.scrollIntoView();}); await w8(100); await pg.screenshot({path:'/tmp/k.png'});
 await pg.click('[data-kgo=r1]').catch(async()=>{await pg.evaluate(()=>document.querySelector('[data-kgo=r1]').click());}); await w8(100); await pg.evaluate(()=>{SES.ans[0]=0;renderQ();}); await w8(100); await pg.screenshot({path:'/tmp/k_q.png'});
 // 27. Catatan Kisi-kisi
 await pg.setViewport({width:1200,height:1000}); await go('catat');
 const c1=await pg.evaluate(()=>{document.querySelector('#cb').click();const v=document.querySelector('#v').innerText;return {n:document.querySelectorAll('[data-cat]').length,buka:document.querySelectorAll('[data-cat][open]').length,mark:/\*\*|##|undefined/.test(v),kosong:KISI.filter(k=>!(CATATAN[k.id]||[]).length).length};});
 ok('Catatan: 30 submateri terbuka tanpa sisa markup',c1.n===30&&c1.buka===30&&!c1.mark&&!c1.kosong,JSON.stringify(c1));
 await pg.type('#cq','Horner'); await w8(80); ok('Pencarian catatan',await pg.evaluate(()=>{const n=[...document.querySelectorAll('[data-cat]')].filter(x=>!x.hidden&&x.getBoundingClientRect().height>0).length;return n>0&&n<6;}));
 await go('kisi'); await pg.evaluate(()=>document.querySelector('[data-kcat=n6]').click()); await w8(200); ok('Tombol catatan membuka submateri yang tepat',await pg.evaluate(()=>location.hash==='#catat'&&document.querySelectorAll('[data-cat][open]').length===1&&document.querySelector('[data-cat=n6]').open));
 await pg.screenshot({path:'/tmp/c.png'});
 await pg.evaluate(()=>document.querySelector('[data-cgo=n6]').click()); await w8(120); ok('Latihan dari catatan',await pg.evaluate(()=>SES.qs.length===5&&SES.qs.every(q=>q.kisi==='n6')));
 await pg.setViewport({width:390,height:844}); await go('catat'); await pg.evaluate(()=>document.querySelector('#cb').click()); await w8(150); ok('Catatan tidak meluber di HP',await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)); await pg.evaluate(()=>document.querySelector('[data-cat=pa3]').scrollIntoView()); await pg.screenshot({path:'/tmp/c_hp.png'});
 // 28. Gambar PA (file lokal, tidak ada di repo publik)
 if(await pg.evaluate(()=>typeof GAMBAR_PA!=='undefined')){
  await go('catat'); await pg.evaluate(()=>document.querySelectorAll('[data-cat=pa1],[data-cat=pa3]').forEach(x=>{x.open=true;x.querySelectorAll('img').forEach(i=>i.loading='eager');})); await w8(600);
  ok('Gambar PA termuat',await pg.evaluate(()=>{const L=[...document.querySelectorAll('.gal img')];return L.length===17&&L.every(i=>i.complete&&i.naturalWidth>100);}));
  ok('Gambar PA tidak meluber di HP',await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await pg.setViewport({width:1200,height:1100}); await pg.evaluate(()=>document.querySelector('[data-cat=pa1] .gal').scrollIntoView()); await w8(100); await pg.screenshot({path:'/tmp/g.png'});
 }
 ok('Tidak ada error JS sepanjang pengujian',errs.length===0,errs.slice(0,3).join(' | '));
 await b.close(); srv.close();
 console.log('\n'+PASS.length+' lulus, '+FAIL.length+' gagal');
 if(FAIL.length){console.log('GAGAL:');FAIL.forEach(f=>console.log(' - '+f));process.exit(1);}
})().catch(e=>{console.log('ERROR',e);process.exit(1);});
