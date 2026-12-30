"""tools/soal_drive_mentah.json (hasil baca 26 PDF folder Drive "3.3") -> drive.js"""
import json,re,os,sys
D=os.path.dirname(os.path.abspath(__file__));R=json.load(open(D+'/soal_drive_mentah.json'))
inv={m['k']:m for m in json.load(open(D+'/../data.json'))['inv']}
# kunci file, judul tampil, folder, materi, id Drive
F=[('Peningkatan TIK','Peningkatan TIK','Saraf','saraf-tik','18QzYSQqmb6HMRL0Yb3Rrh7O6ACP1n_2_'),
('Saraf Kranial','Saraf Kranial','Saraf','saraf-kranial','12GfG3fR1ls6W7RgUpbIJ-jakq_m79KRA'),
('Motorik','Motorik','Saraf','saraf-motorik','1ltfY7zfjvGMKG2mIwILDIs6MFJPA5aIb'),
('Stroke','Stroke','Saraf','saraf-stroke','1exf5LbwVKLiH73FnLRBYNfEvdVgko2hV'),
('ANLS','ANLS (infeksi SSP)','Saraf','saraf-infeksi','1jUuWd8gQYEaZRqNwj7w8vZ8uFfsyp8Dn'),
('Tetanus','Tetanus','Saraf','saraf-tetanus','14YWzCPRNbSNOBtle1CJHwHEyt5sex7py'),
('Diagnosis Epilepsi','Diagnosis Epilepsi','Saraf','saraf-epilepsi','1XBcyPA0w4EkMnyExP9KK6GE1Sln3UwLU'),
('Movement Disorder','Movement Disorder','Saraf','saraf-movement','1PR3-JLZ74yFX9w_mquf1h4DBOm7Fb-80'),
('Mati Batang Otak','Mati Batang Otak','Saraf','saraf-mbo','142xDFgZHWgIP0tB_jq2Ly15b-WQQIpyo'),
('Konsep Psikiatri Klasifikasi','Konsep dan Klasifikasi Psikiatri','Jiwa','jiwa-konsep','1PTYRq6qZy5C8CAClASXHd5hzyQ5YJLKv'),
('Pemeriksaan Psikiatri Simptomatologi','Pemeriksaan Psikiatri dan Simptomatologi','Jiwa','jiwa-pemeriksaan','1P_9sxrzCC1XJ-niHbys6SAhCRqwwPLIv'),
('Mekanisme Pertahanan Jiwa','Mekanisme Pertahanan Jiwa','Jiwa','jiwa-pertahanan','1sBFsT5JGQ84xtB2ZX559bfulC8JzTYFw'),
('Gangguan Mood','Gangguan Mood','Jiwa','jiwa-mood','1z7zpVa-Au3bs6UXGCUfAOAFw5SQmqcjx'),
('Gangguan Cemas','Gangguan Cemas','Jiwa','jiwa-cemas','1eeRuKbN5-s1h2Txp6_FJivOCU_hzRsaF'),
('Gangguan Somatoform','Gangguan Somatoform','Jiwa','jiwa-somatoform','1PBi_ig-oKDcExWg_UsKl7CLNFbpNcg6o'),
('Gangguan Kepribadian','Gangguan Kepribadian','Jiwa','jiwa-kepribadian','1i-m2sAEAOnvTFK82uEVFOlgwcgZKtB_l'),
('1 Bakteri Sistem Saraf','Bakteri Sistem Saraf','Mikrobiologi','mikro-bakteri','1c9GHF8KYiDKf6W0hBCFoMK9uhN4CCAVj'),
('2 Virus n jamur penyebab infeksi','Virus n jamur (isi soalnya bakteri)','Mikrobiologi','mikro-bakteri','1T9cnoMwfjm0sp1PoY9Sm7gxAKqZfX-Zt'),
('parasit1','Parasit Sistem Saraf','Parasitologi','parasit-saraf','1Xjio-M5oiRPCbPHvCw3P_cKgPHjg-_zd'),
('Antidepresan Antipsikotik','Antidepresan dan Antipsikotik','Farmakologi','farmako-antipsi','1jpl36ofmNrY7hFjtkqRuK8Uc9xr64Z7A'),
('Antiepilepsi1','Antiepilepsi','Farmakologi','farmako-antiepi','1thqXnkC9c-iwl3EqOXndMMpIra18kEET'),
('Patologi SSP 1','Patologi SSP 1','Patologi Anatomi','pa-ssp1','1McjOrqial5j7tZL_KGcARzDKMeGCGsYA'),
('Patologi SSP 2','Patologi SSP 2','Patologi Anatomi','pa-ssp2','1gI0XVnXBLs--2VsfppiFNrHbCcYfMl0w'),
('Analisis LCS','Analisis LCS','Patologi Klinik','pk-lcs','1JH-4-xYKJ9g9kWHZhFidjBfK2chrwLzv'),
('Neuroimaging SSP','Neuroimaging SSP','Radiologi','rad-cns','1JCcad8QUBBlfxds9_3TwndFkXWbWaVk4'),
('Kedokteran Keluarga','Kedokteran Keluarga','IKM','ikm-keluarga','1rJEmB9TN9HC4Vlioxn-P-W4odWl7WBD0')]
# catatan pemeriksaan kunci (pengetahuan umum, belum dicek ke pedoman). Kunci TIDAK diubah.
C={('parasit1',16):'Kunci mengikuti slide. Rujukan umum neurosistiserkosis memakai albendazol, sering dengan prazikuantel dan steroid. Kriteria skoleks di tinja berlaku untuk taeniasis usus.',
('ANLS',13):'PCO2 25-30 mengikuti slide. Banyak pedoman menyarankan sekitar 30-35 mmHg dan hanya sementara.',
('ANLS',14):'Pupil miosis mengikuti slide. Herniasi unkus klasiknya memberi midriasis di sisi lesi.',
('ANLS',19):'Dopamin mengikuti slide. Pedoman sepsis terbaru memilih norepinefrin sebagai vasopresor lini pertama.',
('Stroke',15):'Slide menulis 210/120 mmHg. Pedoman luar umumnya memakai batas 220/120 mmHg.',
('Stroke',16):'Slide menulis <180 mmHg. Pedoman luar umumnya memakai <185/110 mmHg sebelum trombolisis.',
('Diagnosis Epilepsi',3):'Angka 75% mengikuti slide. Definisi ILAE memakai risiko berulang minimal 60% dalam 10 tahun.',
('Movement Disorder',19):'Diazepam mengikuti slide ini. Soal distonia akut di paket Antidepresan dan Antipsikotik memakai antimuskarinik, yang umumnya lini pertama.',
('Antidepresan Antipsikotik',18):'Paket Movement Disorder memakai diazepam untuk kasus serupa karena mengikuti slide yang berbeda.',
('Movement Disorder',6):'Rasio 3:1 mengikuti slide. Banyak rujukan menulis sekitar 1,5:1.',
('Tetanus',17):'Dosis mengikuti slide. Rujukan lain memakai dosis berbeda, misalnya 500 unit IM.',
('Saraf Kranial',20):'Kunci mengikuti tabel slide. Sindrom Gradenigo klasik mengenai N. V dan N. VI.',
('Pemeriksaan Psikiatri Simptomatologi',7):'Contoh ini mengikuti slide. Salah mengenali tempat biasanya disebut disorientasi tempat.',
('Peningkatan TIK',3):'Batas 18 ml/100 g/menit mengikuti slide. Rujukan lain menempatkan kerusakan ireversibel di sekitar 10 ml/100 g/menit.',
('Kedokteran Keluarga',4):'UU No. 10/1992 sudah diganti UU No. 52/2009. Jawab sesuai slide.',
('Kedokteran Keluarga',9):'PP No. 21/1994 sudah diganti PP No. 87/2014. Jawab sesuai slide.',
('Kedokteran Keluarga',20):'UU No. 29/2004 sudah diganti UU No. 17/2023. Jawab sesuai slide.'}
def rapi(o): return re.sub(r'^pa (?=\d+$)','',o)
out=[];fl=[]
for fi,(k,j,fd,m,gid) in enumerate(F):
    assert m in inv,m
    r=R[k];fl.append(dict(j=j,f=fd,m=m,g=gid))
    for i,(st,op) in enumerate(r['q']):
        n=i+1;kk,w=r['a'][str(n)];op=[rapi(x) for x in op];a='ABCDE'.index(kk)
        w=re.split(r'\s*Ringkasan kilat sebelum ujian',w)[0]
        def ganti(mm):
            L=re.findall(r'[A-E]',mm[2]);return 'Opsi '+' dan '.join('"'+op['ABCDE'.index(x)]+'"' for x in L)
        w=re.sub(r'\b(Pilihan|Opsi)\s+([A-E](?:\s*(?:&|dan|,)\s*[A-E])*)\b',ganti,w)
        assert a<len(op) and all(op) and st and w,(k,n)
        c=st if len(st)<=90 else st[:88].rsplit(' ',1)[0]+' …'
        out.append(dict(id=f'drv-{fi+1:02d}-{n:02d}',drv=True,fi=fi,no=n,m=m,stem=st,opts=op,ans=a,why=w,whyNot=['']*len(op),concept=c,diff='',cat='',ref='',catatan=C.get((k,n),'')))
assert len(R)==len(F) and sum(bool(q['catatan']) for q in out)==len(C)
open(D+'/../drive.js','w').write('/* dibuat oleh tools/build_drive.py, jangan diedit langsung */\nconst DRVQ='+json.dumps(out,ensure_ascii=False)+';\nconst DRV_FILE='+json.dumps(fl,ensure_ascii=False)+';\n')
print(len(F),'file',len(out),'soal',sum(bool(q['catatan']) for q in out),'catatan')
