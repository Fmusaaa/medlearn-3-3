import json, re, subprocess
LF = {
 "pk-lcs":"pk_lcs.pdf","mikro-bakteri":"mikro_bakteri.pdf","mikro-virus":"mikro_virus.pdf",
 "mikro-jamur":"mikro_jamur.pdf","mikro-praktikum":"mikro_petunjuk_praktikum.pdf","mikro-imvic":"mikro_imvic.pdf",
 "pa-ssp1":"pa_ssp1.pdf","pa-ssp2":"pa_ssp2.pdf","parasit-saraf":None,
 "farmako-antipsi":"farmako_antidep_antipsi.pdf","farmako-antiepi":"farmako_antiepilepsi.pdf",
 "rad-cns":"rad_cns.pdf","rehab-stroke":"rehab.pdf","jiwa-konsep":"jiwa_konsep.pdf",
 "jiwa-pemeriksaan":"jiwa_pemeriksaan.pdf","jiwa-pertahanan":"jiwa_pertahanan.pdf","jiwa-mood":"jiwa_mood.pdf",
 "jiwa-cemas":"jiwa_cemas.pdf","jiwa-somatoform":"jiwa_somatoform.pdf","jiwa-kepribadian":"jiwa_kepribadian.pdf",
 "ikm-keluarga":"ikm_kedokteran_keluarga.pdf","saraf-tik":"saraf_tik.pdf","saraf-infeksi":"saraf_anls.pdf",
 "saraf-tetanus":"saraf_tetanus.pdf","saraf-epilepsi":"saraf_epilepsi.pdf","saraf-kranial":"saraf_kranial.pdf",
 "saraf-motorik":"saraf_motorik.pdf","saraf-mbo":"saraf_mbo.pdf","saraf-movement":"saraf_movement.pdf",
 "saraf-stroke":"saraf_stroke.pdf"}

def pages(f):
    n=int(re.search(r'Pages:\s+(\d+)',subprocess.run(['pdfinfo','src/'+f],capture_output=True,text=True).stdout).group(1))
    out=[]
    txt=subprocess.run(['pdftotext','-layout','src/'+f,'-'],capture_output=True,text=True).stdout
    for i,pg in enumerate(txt.split('\f')[:n],1):
        lines=[re.sub(r'\s+',' ',l).strip(' ••-\t') for l in pg.split('\n')]
        lines=[l for l in lines if len(l)>2 and not re.fullmatch(r'[\d\W_]+',l)]
        t=lines[0] if lines else ''
        if len(t)>90: t=t[:88].rsplit(' ',1)[0]+'…'
        out.append([i,t])
    # buang judul yang sama persis dengan halaman sebelumnya
    res=[]
    for i,t in out:
        if res and res[-1][1]==t: continue
        res.append([i,t])
    return n,res

O={}
for k,f in LF.items():
    if not f: O[k]={"n":None,"out":[]}; continue
    n,o=pages(f); O[k]={"n":n,"out":o}
    print(k,n,'->',len(o),'judul')
json.dump(O,open('outline.json','w'),ensure_ascii=False)
