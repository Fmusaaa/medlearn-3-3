import json
# dep, key, judul topik (dari buku panduan bila cocok), nama file asli, unit, jumlah, skenario terkait
I = [
("Patologi Klinik","pk-lcs","Analisa cairan otak (LCS)","Analisis LCS.pdf","halaman",33,[5]),
("Mikrobiologi","mikro-bakteri","Bakteri penyebab infeksi saraf","MIKRO 3.3.1 (2025) Bakteri Sistem saraf.pdf","halaman",47,[5]),
("Mikrobiologi","mikro-virus","Virus penyebab infeksi saraf","MIKRO 3.3.2 (2025) Virus penyebab infeksi sistem saraf.pdf","halaman",54,[5]),
("Mikrobiologi","mikro-jamur","Jamur penyebab infeksi saraf","MIKRO 3.3.3 (2025) Jamur penyebab infeksi sistem saraf.pdf","halaman",30,[5]),
("Mikrobiologi","mikro-praktikum","Petunjuk praktikum identifikasi mikroorganisme (2023)","3.3 PETUNJUK PRAKTIKUM MIKROBIOLOGI ... (2023).pdf","halaman",21,[]),
("Mikrobiologi","mikro-imvic","Uji IMViC (praktikum)","uji imvic.pptx","slide",31,[]),
("Patologi Anatomi","pa-ssp1","Peningkatan TIK, kongenital, trauma kepala, degeneratif","KULIAH PATOLOGI SSP 1 Unwahas.pdf","halaman",57,[3,5]),
("Patologi Anatomi","pa-ssp2","Tumor intraserebral dan infeksi SSP","KULIAH PATOLOGI SSP 2.pptx","slide",41,[5]),
("Parasitologi","parasit-saraf","Parasit penyebab infeksi saraf","Kuliah parasit sistem saraf 3.3.pdf","halaman",None,[5]),
("Farmakologi","farmako-antipsi","Antipsikotik dan antidepresan","Antidepressant and Antipsycotic.pdf","halaman",50,[2,4]),
("Farmakologi","farmako-antiepi","Antiepilepsi","Antiepilepsi.pptx","slide",23,[5]),
("Radiologi","rad-cns","Pemeriksaan radiologi penyakit saraf","Seeing the Central Nervous System - ranm.pdf","halaman",50,[3,5]),
("Rehab Medik","rehab-stroke","Rehabilitasi pasien post-stroke","Rehabilitasi Medik.pdf","halaman",14,[3]),
("Psikiatri","jiwa-konsep","Konsep psikiatri, penyebab dan klasifikasi gangguan jiwa","Konsep Umum Psikiatri dan Klasifikasi Gangguan Jiwa dr mufli.pptx","slide",51,[2,4]),
("Psikiatri","jiwa-pemeriksaan","Psikopatologi, simptomatologi, pemeriksaan psikiatrik","Pemeriksaan Psikiatri dan Simptomatologi dr Mufli.pptx","slide",64,[2,4]),
("Psikiatri","jiwa-pertahanan","Stres dan mekanisme adaptasi","Mekanisme Pertahanan Jiwa dr Mufli.pptx / .pdf","slide",32,[2]),
("Psikiatri","jiwa-mood","Gangguan mood","Gangguan Mood dr Mufli.pptx","slide",23,[2]),
("Psikiatri","jiwa-cemas","Gangguan neurotik: cemas","Gangguan Cemas dr Mufli.pdf","halaman",46,[2]),
("Psikiatri","jiwa-somatoform","Gangguan neurotik: somatoform","Somatoform dr Mufli.pdf","halaman",40,[2]),
("Psikiatri","jiwa-kepribadian","Gangguan kepribadian","Gangguan Kepribadian dr mufli.pptx","slide",49,[4]),
("Psikiatri","jiwa-skizofrenia","Skizofrenia","SKIZOFRENIA salinan.pdf (dr. Muflihatunnaimah, Sp.KJ)","halaman",None,[4]),
("IKM","ikm-keluarga","Kedokteran keluarga","KEDOKTERAN KELUARGA.pptx","slide",47,[]),
("Saraf","saraf-tik","TIK dan sindrom herniasi otak, SOL","kuliah peningkatan TIK[1].pdf","halaman",16,[3,5]),
("Saraf","saraf-infeksi","Penyakit neuroinfeksi","ANLS infeksi.pdf","halaman",49,[5]),
("Saraf","saraf-tetanus","Neuroinfeksi: tetanus","TETANUS.pdf","halaman",35,[5]),
("Saraf","saraf-epilepsi","Epilepsi","How to Diagnose Epilepsy (1).pdf","halaman",37,[5]),
("Saraf","saraf-epilepsi-tx","Epilepsi: diagnosis, pilihan OAB, status epileptikus","EPILEPSI.pdf (dr. Rima Asmarani, Sp.N)","halaman",None,[5]),
("Saraf","saraf-kranial","Gangguan motorik umum dan saraf kranial","kuliah saraf cranial[1].pdf","halaman",11,[3]),
("Saraf","saraf-motorik","Penyakit gangguan motorik","kuliah motorik.pdf (duplikat: kuliah motorik (1).pdf)","halaman",38,[3]),
("Saraf","saraf-mbo","Mati batang otak","MBO.ppt","slide",10,[5]),
("Saraf","saraf-movement","Movement disorder","kuliah movement disorder.pdf","halaman",26,[3]),
("Saraf","saraf-stroke","Penyakit neurovaskuler (stroke)","kuliah stroke (2).pdf","halaman",26,[3]),
]
out=[dict(dep=d,k=k,topik=t,file=f,unit=u,n=n,sk=s) for d,k,t,f,u,n,s in I]
json.dump(out,open("/home/claude/ml/inv.json","w"),ensure_ascii=False)
print(len(out),"materi;", len(out)*20,"soal dibutuhkan")
