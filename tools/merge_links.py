import json
GD = {
 "pk-lcs":"1O3FReAtKmBYtENcN48RqmFtI2fsFc6X0","mikro-bakteri":"16nC4Eb3NN5iZyABmtxteCR1y6-JI2AVO",
 "mikro-virus":"15zWDRuP7OamHQCIuKW3y5tyvsE1Losqz","mikro-jamur":"17YXU1vOyMO34oOPQ6KKgQmHAJJ-snZ-H",
 "mikro-praktikum":"1uSr4XHujqPsh_veapmEB1kmCudVBRDUs","mikro-imvic":"1GtG_UfEuM-cxqm8KHCmcqm17fgvzYENj",
 "pa-ssp1":"1cpZwY9DSkWYuz3A-4TPXDEeALWEkzlK_","pa-ssp2":"1TiPwDTQ0zg4AiErLm2jduLjtG1TS4trQ",
 "parasit-saraf":"13YLHYU9Z-Yx2jDo7kkCYRe3PvGVFVQLt","farmako-antipsi":"1_G_u72Ft9O23G3EcqZ0o4SI-L_vpYG-n",
 "farmako-antiepi":"1qBu54biUPu0ENkkEkDQPAyFLdnN2wFIy","rad-cns":"1HjgI2S3LeXf9AIByszodu51BSegFM-iY",
 "rehab-stroke":"1Bt62-9VQNXPxA0sKwhWaoA3V_Xkw8iN2","jiwa-konsep":"1rl91drP8IF0sc65FWje2_fQ1uzu2VQrB",
 "jiwa-pemeriksaan":"1ylUecSLyOzqbnloqnl6BLC307HTLHuZ7","jiwa-pertahanan":"1OrS1VZlOgmMqsmjbYFh3H4UB01tVq21l",
 "jiwa-mood":"1yFrcd2GzL_YNY9laIVmq12pArpVUzryN","jiwa-cemas":"1O1S5l9RVbWWs1yi5echIge7b1dqhp1Ou",
 "jiwa-somatoform":"1SaIL6xU_qNgcT5S3GkRxKz1mk_7SP5x6","jiwa-kepribadian":"1pcrmnlL2DbvaEGjUDmkZqtnVrKtJwLPN",
 "ikm-keluarga":"1Ma3c1Rxr9RvhI5CLk1X4zU9VIMhAg0AO","saraf-tik":"11VLah96xtODywKBZbGitgGcsTE2WwJYh",
 "saraf-infeksi":"1iCNzZ6QFlAVZmoNvowedI6FVGlWCIHYO","saraf-tetanus":"1DHH3ZhptZYE2_KxP9BoL8w7_eKe3C-hC",
 "saraf-epilepsi":"1tNaiWZ1gaiqcwrYa69mIoACUX1NQ3rkr","saraf-kranial":"12yB36QfaLDAu57Up17RkJMXUwBR7o8QS",
 "saraf-motorik":"1_ksKMyfNBqvLb_syuMJGXnGDs8lunngM","saraf-mbo":"1tnM_NV7YGPt-9xWy_XKcmzmttP5fVyFD",
 "saraf-movement":"1FjiDoxLw5BteB4ER9JUo6B-pwHSrJNxt","saraf-stroke":"1mxzjCcpEeOOowOJLZw7luOT7wfSjhKi6"}
EXTRA = {"saraf-stroke":[["Rekaman kuliah stroke (mp4)","1EqxIyzeQ0COKJcGi_ExEptfCXz6UCC9q"]],
         "jiwa-pertahanan":[["Versi .pptx","1aNkkTJNNcrIonTU2xENHAown06oZKfBp"]],
         "jiwa-konsep":[["Versi .pptx","15bQqNlJ5ZROcibRoQ94sMJtCFSSO1RNU"]],
         "saraf-motorik":[["Versi (1).pdf — duplikat","1pHi0yXOrTbfjAiTei_MSkCdxH79M5OMc"]]}
FOLDER = {"Patologi Klinik":"1lyd7ZjNp3BeLInQbdStfSpS-3Z9sGk3T","Mikrobiologi":"1X8p0FMWIVmeNOrL67spC1IYcOaOtQkzx",
 "Patologi Anatomi":"1vr0YFE2zDGW92X8kd025kPQ45f7tADzn","Parasitologi":"1CQ8tr7D4DeI48waHP77ZWgz22cfZtkin",
 "Farmakologi":"1TWJhZpEXpT6iqfHv2DsjRDDO5-Cuffj1","Radiologi":"17yUGawCTpeclo0qWJR9vIGad1ATwgVnW",
 "Rehab Medik":"1ReafFRvs-pDLWKPOKesVw3JCR_AZcWNl","Psikiatri":"1TePokwGNBwXumzrHyWtq0iF1z8__Sz0P",
 "IKM":"11iMktCQOr8y0rCrC8NvdVWGIlUz6yDEq","Saraf":"1ppU1GZqfmXMcKYwPHYW-yeqOzQhxfQru"}
# Catatan hanya untuk materi yang isinya sudah dibaca penuh saat menyusun bank soal.
NOTE = {
 "pk-lcs":"70% LCS dari pleksus choroideus, sisanya sel ependim; volume dewasa 90–150 mL, bayi baru lahir 10–60 mL. Glukosa LCS 60–70% plasma; Na/Cl/Mg sama atau lebih tinggi dari plasma, bikarbonat/glukosa/urea lebih rendah. LP dewasa L3-4 ke bawah, anak L4-5 ke bawah; koreksi dulu bila trombosit <20.000/µL. Tiga tabung: 1 kimia-serologi, 2 mikrobiologi, 3 hematologi; tabung 4 untuk antigen kriptokokus, VDRL, elektroforesis, imunologi. Proses <30 menit. Pembeda SAH vs traumatic tap: darah merata di semua tabung, tanpa gumpalan, tekanan naik, xantokromia bila >8–12 jam.",
 "mikro-bakteri":"BBB sebagai imun bawaan; mikroglia melepas IL-1, IL-6, TNF-α. Infiltrasi: bakteri netrofil, virus limfosit, jamur makrofag-limfosit granulomatosa. Empat rute: hematogen, perkontinuitatum, kelainan anatomis (termasuk VP shunt), intraneural. Triad meningitis: nyeri kepala, demam, kaku kuduk. Lima bakteri: N. meningitidis, S. pneumoniae, H. influenzae, M. tuberculosis, C. tetani. Lama terapi: meningokokus 5–7 hari, Hib 7–10, pneumokokus 10–14, Listeria ≥21. Meningitis TB: HRZE 2 bulan lalu HR 9–12 bulan + deksametason. Hafalkan tabel LCS empat kolom dan tabel antibiotik empiris menurut usia.",
 "saraf-stroke":"Definisi WHO: defisit fokal/global, cepat, >24 jam, murni vaskuler. Iskemik menurut durasi: TIA, RIND, stroke in evolution, complete. Lakunar kapsula interna krus posterior = motorik murni; talamus = sensorik murni. AF menyumbang ~25% kardioemboli. Iskemia luas punya tiga lapisan: core, penumbra, luxury perfusion. Hemoragik 10–15% tapi mortalitas tinggi lewat peningkatan TIK. CT scan kepala polos baku emas; Siriraj hanya alat bantu (skor >1 hemoragik, <−1 iskemik). TD iskemik akut baru diturunkan bila ≥210/120 (maks −15% MAP), hemoragik target 140/90. r-TPA 0,9 mg/kgBB <3 jam (sampai 4,5 jam).",
 "jiwa-mood":"Kelainan fundamental = perubahan mood ke depresi atau elasi. Dibedakan menurut episode tunggal/multipel, keparahan, dan ada tidaknya gejala somatik. F30 hanya untuk episode manik pertama; berulang masuk F31. Durasi: hipomania beberapa hari, mania ≥1 minggu, depresi ≥2 minggu (boleh <2 minggu bila berat dan onset cepat). Tiga gejala utama depresi: afek depresif, hilang minat, energi berkurang; plus 7 gejala lain. F32.0 = 2+2, F32.1 = 2+3/4, F32.2 = semua utama + ≥4 lain. Antidepresan tidak boleh monoterapi pada bipolar, harus bersama mood stabilizer (litium, karbamazepin, valproat); aripiprazol dipilih karena weight gain minimal.",
 "saraf-tik":"Lihat bank soal untuk rincian; inti kuliah: doktrin Monro-Kellie, CPP = MAP − TIK dengan target CPP >70 mmHg pada patologi serebral, strategi penurunan TIK (posisi kepala, hiperventilasi dengan risiko alkalosis respiratorik, hemodilusi dengan batas hematokrit tidak turun di bawah 30%, manitol, drainase LCS), serta tatalaksana khusus lesi massa lewat pembedahan.",
 "jiwa-pertahanan":"Inti kuliah: tingkatan mekanisme pertahanan jiwa dari yang paling primitif sampai matang, beserta contoh klinisnya. Rincian per mekanisme ada di bank soal dan glosarium.",
}
inv=json.load(open('inv.json')); O=json.load(open('outline.json'))
miss=[m['k'] for m in inv if m['k'] not in GD]
assert not miss, miss
for m in inv:
    k=m['k']
    m['gd']=GD[k]
    m['folder']=FOLDER.get(m['dep'],'')
    m['extra']=EXTRA.get(k,[])
    o=O.get(k,{})
    m['out']=o.get('out',[])
    m['thin']=o.get('thin',False)
    m['note']=NOTE.get(k,'')
d=json.load(open('/home/claude/app/data.json')); d['inv']=inv
json.dump(d,open('/home/claude/app/data.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump(inv,open('inv.json','w'),ensure_ascii=False)
print('inv',len(inv),'punya link',sum(1 for m in inv if m['gd']),'punya outline',sum(1 for m in inv if m['out']),'punya catatan',sum(1 for m in inv if m['note']))
