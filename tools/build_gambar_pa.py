# -*- coding: utf-8 -*-
"""Foto dari slide KULIAH PATOLOGI SSP 2 -> gambar_pa.js. Materi dosen: untuk belajar pribadi, jangan masuk repo publik."""
import base64,json,os,sys,importlib
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from kisi_gambar import G as SK
def im(n):return 'data:image/jpeg;base64,'+base64.b64encode(open(f'{H}/pa_img/{n}.jpg','rb').read()).decode()
def g(n,sl,j,c):return dict(src=im(n),j=j,c=c,s=f'KULIAH PATOLOGI SSP 2, slide {sl}')
D={'pa1':[
 g('image5',7,'Astrositoma fibrilar','Sel glia tersebar renggang di latar penuh serabut halus seperti sarang laba-laba. Tidak ada nekrosis atau pusaran.'),
 g('image7',8,'Glioblastoma','Area pucat di tengah adalah nekrosis. Di tepinya sel gelap berjajar rapat seperti pagar (palisading).'),
 g('image9',10,'Ependimoma (pembesaran kecil)','Cari pembuluh darah yang dikelilingi zona pucat tanpa inti. Itulah pseudoroset.'),
 g('image11',11,'Ependimoma (pembesaran lebih besar)','Di kiri-tengah ada sel yang melingkari lumen kecil. Selnya bulat-lonjong dan cukup seragam.'),
 dict(src=SK['olig'],j='Oligodendroglioma (skema)',c='Slide tidak punya fotonya, jadi ini skema buatan. Cirinya inti bulat di tengah dengan halo jernih, seperti telur ceplok.',s='skema buatan, bukan foto sediaan'),
 g('image13',14,'Medulloblastoma','Sel kecil, gelap, dan padat, sebagian lonjong seperti wortel. Sel tersusun mengelilingi pusat merah muda berserabut.'),
 dict(src=im('dosen_medullo'),j='Medulloblastoma (foto layar kuliah 2026)',c='Kiri: potongan otak, massa pucat membesar di serebelum. Kanan: sel kecil biru gelap yang padat.',s='foto layar SSP 2 2026 modul 3.3, dari catatan kuliah teman'),
 g('image15',17,'Meningioma (makroskopis)','Benjolan bulat berbatas tegas yang menempel pada selaput otak, terpisah dari jaringan otak.'),
 g('image17',18,'Meningioma transisional','Sel gelendong melingkar membentuk pusaran (whorl) seperti konde.'),
 g('image19',19,'Meningioma transisional dengan badan psamoma','Banyak pusaran, dan di pusat beberapa pusaran ada kalsifikasi ungu tua (badan psamoma).')],
'pa3':[
 g('image22',33,'Alzheimer: neurofibrillary tangles','Panah biru: gumpalan kebiruan di badan neuron pada H&E. Panah hijau: bentuk seperti nyala api pada pulasan perak.'),
 g('image23',33,'Alzheimer: amiloid di dinding pembuluh','Panah biru: dinding pembuluh menebal dan tampak berlapis dua. Panah hijau: amiloid tampak cokelat pada imunohistokimia.'),
 g('image24',33,'Alzheimer: badan Hirano','Panah biru: batang merah muda terang di dalam atau di samping neuron, sering di hipokampus.'),
 g('image25',35,'Penyakit Pick: badan Pick','Neuron dengan struktur ungu di sitoplasma dan celah putih di sekelilingnya.'),
 g('image26',39,'Substansia nigra normal','Banyak neuron besar berisi pigmen cokelat (neuromelanin).'),
 g('image27',40,'Substansia nigra pada Parkinson','Neuron berpigmen jauh berkurang. Bandingkan dengan gambar normal.'),
 g('image28',40,'Parkinson: badan Lewy','Bola bulat berhalo di dalam sitoplasma, mendesak pigmen cokelat ke tepi. Lingkaran di bawahnya adalah inti sel.')]}
SOAL={'kisi-pa1-1':im('image19'),'kisi-pa1-2':im('image9'),'kisi-pa1-4':im('image7')}
open(H+'/../gambar_pa.js','w',encoding='utf-8').write('/* dibuat oleh tools/build_gambar_pa.py. Foto milik dosen, jangan dipublikasikan. */\nconst GAMBAR_PA='+json.dumps(D,ensure_ascii=False)+';\nconst SOAL_PA='+json.dumps(SOAL)+";\nif(typeof KISIQ!=='undefined')KISIQ.forEach(q=>{if(SOAL_PA[q.id]){q.img=SOAL_PA[q.id];q.stem=q.stem.replace('Perhatikan skema histopatologi','Perhatikan foto histopatologi');}});\n")
