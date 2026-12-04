/* Pretest praktikum parasitologi sistem saraf: gambar skematik buatan sendiri (bukan foto) + soal berpijak pada slide "Kuliah parasit sistem saraf 3.3". */
const PFIG=(function(){
// ---- helper drawing primitives (original schematic illustrations) ----
const S=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const C=(cx,cy,r,f,s,sw)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${sw||1.5}"`:''}/>`;
const E=(cx,cy,rx,ry,f,s,sw,rot)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${sw||1.5}"`:''}${rot?` transform="rotate(${rot} ${cx} ${cy})"`:''}/>`;
const P=(d,f,s,sw)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${sw||1.5}"`:''} stroke-linejoin="round"/>`;
const T=(x,y,t,sz,anc,col)=>`<text x="${x}" y="${y}" font-size="${sz||12}" text-anchor="${anc||'middle'}" fill="${col||'#6b6762'}" font-family="sans-serif">${t}</text>`;
// scattered stippling inside a circle, deterministic
function dots(cx,cy,r,n,rad,col,seed){let o='',s=seed||7;for(let i=0;i<n;i++){s=(s*1103515245+12345)%2147483648;const a=(s/2147483648)*Math.PI*2;s=(s*1103515245+12345)%2147483648;const d=Math.sqrt(s/2147483648)*r;o+=C(+(cx+Math.cos(a)*d).toFixed(1),+(cy+Math.sin(a)*d).toFixed(1),rad,col);}return o;}
// ring of merozoites
function rosette(cx,cy,R,n,mr,start){let o='';for(let i=0;i<n;i++){const a=(start||0)+i*2*Math.PI/n,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;o+=C(x.toFixed(1),y.toFixed(1),mr,'var(--cyto)','var(--cytos)',1.4)+C((x+mr*.25).toFixed(1),(y-mr*.25).toFixed(1),mr*.42,'var(--chr)');}return o;}
// radial striations between two radii
function striae(cx,cy,r1,r2,n){let o='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n;o+=`<line x1="${(cx+Math.cos(a)*r1).toFixed(1)}" y1="${(cy+Math.sin(a)*r1).toFixed(1)}" x2="${(cx+Math.cos(a)*r2).toFixed(1)}" y2="${(cy+Math.sin(a)*r2).toFixed(1)}" stroke="var(--wall)" stroke-width="2.4"/>`;}return o;}
// wavy closed path (wrinkled cyst wall)
function wavy(cx,cy,R,lobes,amp,ph){let d='';const N=lobes*14;for(let i=0;i<=N;i++){const t=i/N*Math.PI*2,rr=R+Math.sin(t*lobes+(ph||0))*amp,x=cx+Math.cos(t)*rr,y=cy+Math.sin(t)*rr;d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1);}return d+'Z';}
// spiky pseudopodia (acanthopodia)
function spikes(cx,cy,R,n,len,seed){let o='',s=seed||3;for(let i=0;i<n;i++){const a=i*2*Math.PI/n;s=(s*1103515245+12345)%2147483648;const L=len*(0.55+0.45*(s/2147483648));const x1=cx+Math.cos(a)*(R-3),y1=cy+Math.sin(a)*(R-3),x2=cx+Math.cos(a)*(R+L),y2=cy+Math.sin(a)*(R+L);const px=-Math.sin(a),py=Math.cos(a);o+=P(`M${(x1+px*5).toFixed(1)},${(y1+py*5).toFixed(1)} Q${((x1+x2)/2+px*3).toFixed(1)},${((y1+y2)/2+py*3).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} Q${((x1+x2)/2-px*3).toFixed(1)},${((y1+y2)/2-py*3).toFixed(1)} ${(x1-px*5).toFixed(1)},${(y1-py*5).toFixed(1)} Z`,'var(--cyto)','var(--cytos)',1.3);}return o;}
// nucleus with big central karyosome + clear halo
const nuc=(cx,cy,r)=>C(cx,cy,r*1.55,'#ffffff','none')+C(cx,cy,r,'#efe6f5','#6b4b9a',1.6)+C(cx,cy,r*.46,'#5b3a8c');
// a sucker (batil isap) drawn as a cup
const sucker=(cx,cy,r)=>C(cx,cy,r,'#f3e9dc','var(--wall)',2)+C(cx,cy,r*.5,'#e2d2bb','var(--wall)',1.2);
// 3 pairs of oncosphere hooklets, radiating with curled tips
function hooks3(cx,cy,r0,r1){let o='';const base=[-Math.PI/2,Math.PI/6,5*Math.PI/6];for(const g of base)for(const off of [-0.30,0.30]){const a=g+off,b=a+(off<0?-0.34:0.34);
 o+=P(`M${(cx+Math.cos(a)*r0).toFixed(1)},${(cy+Math.sin(a)*r0).toFixed(1)} Q${(cx+Math.cos(a)*(r1*.85)).toFixed(1)},${(cy+Math.sin(a)*(r1*.85)).toFixed(1)} ${(cx+Math.cos(b)*r1).toFixed(1)},${(cy+Math.sin(b)*r1).toFixed(1)}`,'none','var(--chr)',2.8);}
 return o;}
const FIG={};

// 1. Naegleria fowleri — trofozoit (ameboid)
FIG.nagTro=()=>S(300,170,
 P('M24,88 C66,42 126,34 170,38 A52,52 0 1 1 170,138 C126,142 66,134 24,88 Z','var(--cyto)','var(--cytos)',2)
 +P('M196,42 A52,52 0 0 1 196,134','none','#eaf2fb',9)
 +nuc(128,86,19)
 +C(76,74,8,'#eaf2fb','var(--cytos)',1.2)
 +dots(150,96,52,16,1.6,'#9db8dc',11));

// 2. Naegleria fowleri — stadium flagelata
FIG.nagFla=()=>S(300,170,
 P('M70,84 C70,44 112,28 160,28 C214,28 248,52 248,84 C248,116 214,140 160,140 C112,140 70,124 70,84 Z','var(--cyto)','var(--cytos)',2)
 +P('M70,84 C52,78 40,74 26,70','none','var(--cytos)',2.2)
 +P('M70,84 C52,90 40,96 26,104','none','var(--cytos)',2.2)
 +C(26,70,4,'var(--cytos)')+C(26,104,4,'var(--cytos)')
 +nuc(176,84,19)
 +dots(170,96,46,12,1.6,'#9db8dc',5));

// 3. Naegleria fowleri — kista
FIG.nagKis=()=>S(300,180,
 C(150,90,66,'#f4efe4','var(--wall)',3)
 +C(150,90,57,'var(--cyto)','var(--wall)',2.2)
 +nuc(150,90,20)
 +C(150,24,5,'#fff','var(--wall)',2)+C(216,90,5,'#fff','var(--wall)',2)
 +C(150,156,5,'#fff','var(--wall)',2)+C(84,90,5,'#fff','var(--wall)',2));

// 4. Acanthamoeba — trofozoit (ameboid)
FIG.acaTro=()=>S(300,190,
 spikes(150,95,56,15,30,9)
 +C(150,95,56,'var(--cyto)','var(--cytos)',2)
 +nuc(150,95,21)
 +C(106,64,9,'#eaf2fb','var(--cytos)',1.2)
 +dots(150,108,44,14,1.7,'#9db8dc',13));

// 5. Acanthamoeba — kista
FIG.acaKis=()=>S(300,180,
 P(wavy(150,90,66,11,7,0),'#f4efe4','var(--wall)',2.6)
 +P('M150,27 L203,53 L210,110 L168,150 L112,147 L82,100 L104,46 Z','var(--cyto)','var(--wall)',2.2)
 +nuc(150,92,19));

// 6. P. falciparum — trofozoit muda (ring, splitting + multiple infection)
FIG.pfRing=()=>S(320,180,
 C(90,92,56,'var(--rbc)','var(--rbcs)',1.8)+dots(90,92,48,22,1.7,'#b08aa0',3)
 +C(102,70,17,'none','var(--cytos)',6)+C(118,58,7,'var(--chr)')+C(86,80,7,'var(--chr)')
 +C(232,96,56,'var(--rbc)','var(--rbcs)',1.8)+dots(232,96,48,22,1.7,'#b08aa0',17)
 +C(212,72,15,'none','var(--cytos)',5.5)+C(225,60,6.5,'var(--chr)')
 +C(252,120,15,'none','var(--cytos)',5.5)+C(265,110,6.5,'var(--chr)'));

// 7. P. falciparum — gametosit
FIG.pfGam=()=>S(320,170,
 P('M44,118 C50,44 148,16 272,40 C186,60 118,104 96,154 C72,146 52,134 44,118 Z','var(--cyto)','var(--cytos)',2)
 +E(150,74,26,17,'var(--chr)','none',0,-18)
 +dots(150,74,40,14,2.6,'var(--pig)',23));

// 8. P. vivax — schizont
FIG.pvSch=()=>S(300,190,
 C(150,95,78,'var(--rbc)','var(--rbcs)',1.8)+dots(150,95,70,34,2,'#c47f9c',31)
 +rosette(150,95,48,10,15,0.3)+rosette(150,95,23,5,14,0.9)
 +C(150,95,11,'var(--pig)'));

// 9. P. malariae — trofozoit tua (bentuk pita)
FIG.pmBand=()=>S(300,180,
 C(150,90,62,'var(--rbc)','var(--rbcs)',1.8)+dots(150,90,54,16,1.6,'#b4879a',41)
 +P('M92,70 L208,70 L208,104 L92,104 Z','var(--cyto)','var(--cytos)',2)
 +C(196,87,11,'var(--chr)')
 +dots(140,87,44,9,2.3,'var(--pig)',53));

// 10. P. malariae — schizont (roset bunga seruni)
FIG.pmSch=()=>S(300,180,
 C(150,90,62,'var(--rbc)','var(--rbcs)',1.8)+dots(150,90,54,14,1.6,'#b4879a',61)
 +rosette(150,90,36,10,14,-1.57)
 +C(150,90,12,'var(--pig)'));

// 11. P. ovale — trofozoit muda (eritrosit oval, tepi fimbriated)
FIG.poRing=()=>S(300,180,
 P('M60,90 C60,46 100,26 148,26 C196,26 236,46 236,90 C236,134 196,154 148,154 C100,154 60,134 60,90 Z','var(--rbc)','var(--rbcs)',1.8)
 +P('M236,60 L256,52 M238,76 L260,72 M238,96 L260,100 M234,112 L254,122 M228,128 L244,142','none','var(--rbcs)',2.6)
 +dots(146,90,56,26,2,'#c47f9c',71)
 +C(132,74,22,'none','var(--cytos)',7)+C(150,58,9,'var(--chr)'));

// 12. Taenia solium — telur
FIG.tsTelur=()=>S(300,190,
 C(150,95,72,'#efe4cf','var(--wall)',2.5)+striae(150,95,58,72,46)
 +C(150,95,58,'#f7f2e6','var(--wall)',2)
 +C(150,95,44,'#e8eef7','var(--cytos)',1.6)
 +hooks3(150,95,8,25));

// 13. Taenia solium — skoleks
FIG.tsScolex=()=>S(300,215,
 P('M122,150 C118,178 116,192 114,208 L186,208 C184,192 182,178 178,150 Z','#f7f0e4','var(--wall)',2.2)
 +P('M150,28 C176,28 190,44 190,62 C190,74 182,82 170,86 L130,86 C118,82 110,74 110,62 C110,44 124,28 150,28 Z','#f3e9dc','var(--wall)',2.2)
 +P('M118,52 l-9,-11 M132,42 l-6,-13 M150,38 l0,-14 M168,42 l6,-13 M182,52 l9,-11 M124,64 l-10,-7 M150,58 l0,-12 M176,64 l10,-7','none','var(--chr)',2.6)
 +C(150,118,62,'#f7f0e4','var(--wall)',2.4)
 +sucker(114,96,19)+sucker(186,96,19)+sucker(110,142,19)+sucker(190,142,19)
);

// 14. Cysticercus cellulosae
FIG.cystic=()=>S(320,190,
 E(160,95,124,74,'#eaf3fa','var(--cytos)',2.4)
 +E(160,95,116,66,'none','#bcd6ea',1.2)
 +P('M224,66 C196,80 186,92 182,104','none','var(--cytos)',2.2)
 +C(180,114,34,'#f7f0e4','var(--wall)',2.2)
 +sucker(166,102,11)+sucker(196,102,11)+sucker(166,128,11)+sucker(196,128,11)
 +C(180,88,9,'#f3e9dc','var(--wall)',1.8)
 +dots(120,100,56,10,2,'#cfe0f5',83));

// 15. Toxoplasma gondii — takizoit
FIG.toxo=()=>S(320,170,
 P('M40,56 C96,20 180,24 232,62 C180,44 106,46 56,76 C46,70 42,63 40,56 Z','var(--cyto)','var(--cytos)',2)
 +C(96,52,11,'#5b3a8c')
 +P('M70,122 C126,86 210,90 262,128 C210,110 136,112 86,142 C76,136 72,129 70,122 Z','var(--cyto)','var(--cytos)',2)
 +C(126,118,11,'#5b3a8c'));
return FIG;})();
// o: 5 pilihan, a: indeks kunci, w: pembahasan, s: slide acuan di PDF kuliah parasitologi
const PRE=[
{f:'nagTro',cap:'Sediaan cairan serebrospinal, perbesaran kuat',q:'Ameba pada gambar tampak memanjang, melebar di anterior dan meruncing di posterior, dengan satu inti berkariosom besar. Organisme dan stadiumnya adalah…',
 o:['Acanthamoeba sp., trofozoit','Naegleria fowleri, trofozoit (ameboid)','Naegleria fowleri, stadium flagelata','Entamoeba histolytica, trofozoit','Toxoplasma gondii, takizoit'],a:1,
 w:'Trofozoit N. fowleri digambarkan memanjang, meluas di anterior dan meruncing di posterior. Acanthamoeba justru membentuk pseudopodia runcing seperti duri (acanthopodia), sedangkan stadium flagelata berbentuk seperti buah pir dengan flagel.',s:'12'},
{f:'nagFla',cap:'Biakan setelah dipindah ke air suling',q:'Stadium pada gambar (bentuk seperti buah pir dengan dua flagel) memiliki sifat…',
 o:['Bentuk infektif yang menembus sawar darah otak','Bentuk sementara yang tidak makan dan tidak membelah','Bentuk dorman tahan kekeringan','Bentuk yang ditemukan di jaringan otak','Bentuk yang membelah dengan skizogoni'],a:1,
 w:'Slide menyebut stadium ameboflagelata sebagai bentuk sementara yang tidak makan dan tidak membelah. Stadium ini hanya bertahan beberapa jam, lalu kembali menjadi bentuk ameboid.',s:'10, 15'},
{f:'nagKis',cap:'Kista bulat, diameter sekitar 7–10 µm',q:'Ciri pada gambar yang membedakan kista Naegleria fowleri dari kista Acanthamoeba adalah…',
 o:['Inti lebih dari satu','Dinding ganda yang licin dengan pori','Dinding luar berkerut dan dinding dalam poligonal','Ukuran lebih dari 25 µm','Adanya flagel di permukaan'],a:1,
 w:'Kista N. fowleri bulat, 7–10 µm, berdinding dua lapis yang licin dengan pori. Kista Acanthamoeba juga berdinding ganda, tetapi dinding luarnya berkerut.',s:'11, 26'},
{f:'acaTro',cap:'Biopsi lesi otak pasien imunokompromais',q:'Tonjolan sitoplasma runcing seperti duri di sekeliling ameba pada gambar disebut acanthopodia. Organisme ini adalah…',
 o:['Naegleria fowleri','Acanthamoeba sp.','Balamuthia mandrillaris','Entamoeba histolytica','Sappinia pedata'],a:1,
 w:'Trofozoit Acanthamoeba dikenali dari pseudopodia seperti duri (spike-like pseudopods). Inilah asal namanya (acantha = duri).',s:'3, 27'},
{f:'acaKis',cap:'Kista dengan dinding ganda',q:'Organisme dengan kista seperti gambar menyebabkan infeksi SSP yang terutama terjadi pada penderita lemah atau imunosupresi, yaitu…',
 o:['Primary Amoebic Meningoencephalitis yang fulminan','Granulomatous Amoebic Encephalitis yang subakut','Malaria serebral','Neurosistiserkosis','Ensefalitis toksoplasma kongenital'],a:1,
 w:'Kista Acanthamoeba berdinding dua lapis dengan dinding luar berkerut. Infeksi otaknya berupa ensefalitis granulomatosa yang subakut pada pasien lemah atau imunosupresi. PAM yang akut dan fulminan disebabkan Naegleria pada orang sehat.',s:'4, 25, 26'},
{f:'pfRing',cap:'Apus darah tipis, Giemsa',q:'Eritrosit tidak membesar, cincin kecil sekitar ¼ eritrosit, ada cincin dengan 2 titik inti, dan satu eritrosit berisi 2 cincin. Spesies dan stadiumnya adalah…',
 o:['P. vivax, trofozoit muda','P. falciparum, trofozoit muda','P. malariae, trofozoit muda','P. ovale, trofozoit muda','P. falciparum, skizon muda'],a:1,
 w:'Trofozoit muda P. falciparum: eritrosit normal, cincin ¼ eritrosit, kadang 2 inti dalam satu cincin, dan kadang satu eritrosit berisi 2 cincin (infeksi multipel). P. vivax dan P. ovale membuat eritrosit membesar dengan cincin ⅓ eritrosit.',s:'34'},
{f:'pfGam',cap:'Apus darah tipis, Giemsa',q:'Gametosit berbentuk pisang pada gambar memiliki kromatin kompak di tengah. Gametosit ini adalah…',
 o:['Mikrogametosit P. falciparum','Makrogametosit P. falciparum','Makrogametosit P. vivax','Skizon tua P. falciparum','Trofozoit tua P. malariae'],a:1,
 w:'Gametosit P. falciparum berbentuk seperti pisang dan sering ditemukan di darah tepi. Kromatin kompak di tengah menunjukkan makrogametosit, sedangkan mikrogametosit memiliki kromatin tersebar.',s:'37'},
{f:'pvSch',cap:'Apus darah tipis, Giemsa',q:'Eritrosit membesar dan terisi skizon dengan sekitar 18 merozoit, pigmen berkumpul di tengah. Spesies yang paling sesuai adalah…',
 o:['P. falciparum','P. vivax','P. malariae','P. ovale','P. knowlesi'],a:1,
 w:'Skizon P. vivax bulat, mengisi eritrosit yang membesar, berisi 12–24 merozoit dengan pigmen di tengah. P. malariae (8–12) dan P. ovale (6–14) merozoitnya lebih sedikit, sedangkan skizon P. falciparum jarang ditemukan di darah tepi.',s:'38, 40'},
{f:'pmBand',cap:'Apus darah tipis, Giemsa',q:'Trofozoit tua dengan sitoplasma melintang di eritrosit membentuk pita (band form). Spesies ini adalah…',
 o:['P. falciparum','P. vivax','P. malariae','P. ovale','Babesia sp.'],a:2,
 w:'Bentuk pita yang melintang di eritrosit adalah ciri trofozoit tua P. malariae. Trofozoit tua P. vivax berbentuk ameboid tidak beraturan dan masih tampak vakuola.',s:'39, 43'},
{f:'pmSch',cap:'Apus darah tipis, Giemsa',q:'Skizon pada gambar berisi 8–12 merozoit tersusun roset seperti bunga seruni dengan pigmen di tengah, pada eritrosit yang tidak membesar. Siklus aseksual spesies ini dalam darah adalah…',
 o:['36 jam','48 jam','50 jam','72 jam','24 jam'],a:3,
 w:'Gambar sesuai skizon P. malariae. Tabel karakter spesies mencantumkan siklus aseksual dalam darah 72 jam untuk P. malariae, sehingga demamnya kuartana. P. falciparum dan P. vivax 48 jam, P. ovale 50 jam.',s:'30, 44'},
{f:'poRing',cap:'Apus darah tipis, Giemsa',q:'Eritrosit membesar, lonjong dengan tepi berumbai seperti bendera, berisi cincin sekitar ⅓ eritrosit. Spesiesnya adalah…',
 o:['P. falciparum','P. vivax','P. malariae','P. ovale','P. knowlesi'],a:3,
 w:'Trofozoit muda P. ovale: eritrosit membesar dan berbentuk oval atau seperti bendera, cincin ⅓ eritrosit dengan sitoplasma tebal.',s:'46'},
{f:'tsTelur',cap:'Sediaan tinja, perbesaran kuat',q:'Telur bulat berdiameter 30–40 µm dengan dinding tebal bergaris radier. Struktur di bagian dalamnya adalah…',
 o:['Larva rhabditiform','Onkosfer dengan 3 pasang kait','Mirasidium bersilia','Skoleks dengan 4 batil isap','Sporokista dengan 4 sporozoit'],a:1,
 w:'Telur Taenia bulat, diameter 30–40 µm, dinding bergaris radier, dan berisi onkosfer dengan 3 pasang kait. Telur T. solium dan T. saginata tidak dapat dibedakan secara mikroskopis.',s:'66'},
{f:'tsScolex',cap:'Sediaan awetan skoleks',q:'Skoleks dengan 4 batil isap berbentuk mangkuk dan rostelum berisi 2 baris kait. Cacing ini adalah…',
 o:['Taenia saginata','Taenia solium','Diphyllobothrium latum','Hymenolepis nana','Echinococcus granulosus'],a:1,
 w:'Skoleks T. solium berdiameter sekitar 1 mm, dengan 4 batil isap dan rostelum yang memiliki 2 baris kait (25–30 buah). T. saginata tidak memiliki rostelum dan kait.',s:'66'},
{f:'cystic',cap:'Gambaran larva dalam jaringan',q:'Larva pada gambar (gelembung berisi skoleks yang tertanam) ditemukan di korteks serebri. Gejala yang paling mungkin timbul adalah…',
 o:['Diare kronik dan malabsorpsi','Kejang menyerupai epilepsi','Anemia megaloblastik','Hepatomegali dan ikterus','Keratitis kronik'],a:1,
 w:'Ini sistiserkus selulosa (larva T. solium). Bila berada di korteks serebri, meninges, atau ventrikel, gejalanya menyerupai epilepsi disertai gangguan sensori dan mental.',s:'65, 68, 70'},
{f:'toxo',cap:'Bentuk bulan sabit, inti di tengah',q:'Bentuk Toxoplasma gondii pada gambar adalah stadium yang memasuki SSP dan menginfeksi astrosit, neuron, serta mikroglia. Stadium ini disebut…',
 o:['Ookista','Bradizoit','Takizoit','Sporozoit','Kista jaringan'],a:2,
 w:'Takizoit berbentuk bulan sabit dan berkembang biak cepat. Slide menjelaskan takizoit masuk ke SSP, menginfeksi astrosit, neuron, dan mikroglia, lalu diikuti influks limfosit CD4+ dan CD8+.',s:'58, 61'},
{q:'Seorang remaja demam tinggi, nyeri kepala, dan kaku kuduk 5 hari setelah berenang di kolam air tawar. Ameba patogen masuk ke tubuhnya melalui…',
 o:['Tertelan bersama air lalu menembus usus','Rongga hidung saat air masuk ke hidung','Gigitan nyamuk Anopheles','Luka kulit saat berenang','Konjungtiva lewat lensa kontak'],a:1,
 w:'Pada PAM, trofozoit N. fowleri masuk ke rongga hidung saat seseorang mencebur ke air atau saat air masuk lewat hidung. Infeksi ini dominan pada anak dan remaja yang bermain di danau atau kolam.',s:'17'},
{q:'Sediaan darah tebal malaria dinyatakan negatif bila tidak ditemukan parasit pada…',
 o:['10 lapang pandang, perbesaran 400×','50 lapang pandang, perbesaran 1000×','100 lapang pandang, perbesaran 1000×','200 lapang pandang, perbesaran 400×','1000 eritrosit pada sediaan tipis'],a:2,
 w:'Slide diagnosis lab menyebut hasil negatif bila tidak ditemukan parasit pada 100 lapang pandang darah tebal dengan perbesaran 1000×.',s:'53'},
{q:'Pada sediaan darah tipis ditemukan 50 parasit per 1.000 eritrosit. Dengan asumsi jumlah eritrosit 4.500.000/µl, hitung parasit adalah…',
 o:['22.500/µl','45.000/µl','225.000/µl','2.250.000/µl','4.500/µl'],a:2,
 w:'Hitung parasit = 4.500.000 × 50 / 1.000 = 225.000 parasit/µl. Ini persis contoh pada slide.',s:'55'},
{q:'Pada sediaan darah tebal dihitung 40 parasit aseksual per 200 leukosit. Dengan asumsi leukosit 8.000/µl, kepadatan parasit adalah…',
 o:['320/µl','1.600/µl','3.200/µl','16.000/µl','400/µl'],a:1,
 w:'Rumus: jumlah parasit aseksual × 8.000 / jumlah leukosit yang dihitung = 40 × 8.000 / 200 = 1.600 parasit/µl.',s:'54'},
{q:'Menurut definisi WHO pada slide, malaria serebral ditegakkan bila terdapat…',
 o:['Kejang demam dan parasitemia apa pun','Koma minimal 1 jam setelah kejang berhenti atau hipoglikemia dikoreksi, bentuk aseksual P. falciparum di darah tepi, dan tidak ada penyebab koma lain','Penurunan kesadaran dengan gametosit P. falciparum di darah tepi','Nyeri kepala hebat dengan parasitemia >5%','Koma dengan P. vivax di darah tepi'],a:1,
 w:'Definisi WHO: sindrom klinis berupa koma minimal 1 jam setelah kejang berhenti atau setelah hipoglikemia dikoreksi, ditemukan bentuk aseksual P. falciparum di darah tepi, dan tidak ada penyebab lain yang menjelaskan koma.',s:'51'}
];
// acak urutan pilihan secara deterministik agar posisi kunci tersebar
(function(){let s=11;PRE.forEach(q=>{const idx=[0,1,2,3,4];for(let i=4;i>0;i--){s=(s*1103515245+12345)%2147483648;const j=Math.floor(s/2147483648*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}q.o=idx.map(k=>q.o[k]);q.a=idx.indexOf(q.a);});})();
let PR=null;
function preStart(){const ord=PRE.map((_,i)=>i);PR={ord:ord,i:0,ok:0,ans:[]};vPre();}
function preFig(q){return q.f?`<figure class="pfig">${PFIG[q.f]()}<figcaption>${esc(q.cap)} · ilustrasi skematik, bukan foto</figcaption></figure>`:'';}
function vPre(){
  const nf=PRE.filter(q=>q.f).length;
  if(!PR){
    const last=S.pre;
    $('#v').innerHTML=`<section class="card"><h2>Pretest praktikum parasitologi sistem saraf</h2>
    <p>${PRE.length} soal, ${nf} di antaranya berbasis gambar: Naegleria, Acanthamoeba, Plasmodium, Taenia solium, sistiserkus, dan Toxoplasma.</p>
    <p class="muted">Gambar adalah ilustrasi skematik yang digambar ulang dari ciri morfologi di slide, bukan foto mikroskop. Warna dan proporsi disederhanakan. Saat praktikum, cocokkan juga dengan sediaan asli. Setiap pembahasan mencantumkan nomor slide di PDF "Kuliah parasit sistem saraf 3.3".</p>
    <p>Nilai terakhir: <b>${last!=null?last+'%':'belum pernah'}</b></p>
    <div class="row"><button class="btn pri" id="pgo">Mulai pretest</button></div></section>`;
    $('#pgo').onclick=preStart; return;
  }
  if(PR.i>=PRE.length){
    const pct=Math.round(PR.ok/PRE.length*100); S.pre=pct; save();
    const miss=PRE.map((q,i)=>[q,i]).filter(([q,i])=>PR.ans[i]!==q.a);
    $('#v').innerHTML=`<section class="card"><h2>Hasil pretest</h2><p class="big">${PR.ok} dari ${PRE.length} benar · ${pct}%</p>
     <div class="row"><button class="btn pri" id="pagain">Ulangi</button><button class="btn" id="pback">Kembali</button></div></section>
     ${miss.length?`<section class="card"><h2>Yang perlu diulang (${miss.length})</h2></section>`+miss.map(([q,i])=>`<section class="card">${preFig(q)}<p class="stem">${i+1}. ${esc(q.q)}</p>
      <p><b>${esc(q.o[q.a])}</b></p><p>${esc(q.w)}</p><p class="ref">Slide ${esc(q.s)}</p></section>`).join(''):'<section class="card"><p>Semua benar.</p></section>'}`;
    $('#pagain').onclick=preStart; $('#pback').onclick=()=>{PR=null;vPre();}; return;
  }
  const q=PRE[PR.i];
  $('#v').innerHTML=`<section class="card"><p class="muted">Soal ${PR.i+1} dari ${PRE.length} · benar ${PR.ok}</p>
   ${preFig(q)}<p class="stem">${esc(q.q)}</p>
   <div>${q.o.map((o,i)=>`<button class="opt" data-pa="${i}">${'ABCDE'[i]}. ${esc(o)}</button>`).join('')}</div><div id="pfb"></div></section>`;
  document.querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>{
    const pick=+b.dataset.pa,ok=pick===q.a; PR.ans[PR.i]=pick; if(ok)PR.ok++;
    document.querySelectorAll('[data-pa]').forEach(x=>{x.disabled=true;if(+x.dataset.pa===q.a)x.classList.add('ok');else if(x===b)x.classList.add('no');});
    $('#pfb').innerHTML=`<div class="fb ${ok?'y':'n'}"><b>${ok?'Tepat.':'Belum tepat.'}</b> ${esc(q.w)}<br><span class="ref">Slide ${esc(q.s)}</span></div>
     <div class="row"><button class="btn pri" id="pnext">${PR.i+1>=PRE.length?'Lihat hasil':'Soal berikutnya'}</button></div>`;
    $('#pnext').onclick=()=>{PR.i++;vPre();};});
}
