import json,glob
from collections import Counter
q=[]
for f in sorted(glob.glob('/home/claude/ml/bank*.json')):
    B=json.load(open(f))
    for k in B: q+=B[k]
ids=[x['id'] for x in q]; assert len(set(ids))==len(ids), 'id duplikat'
d=json.load(open('/home/claude/app/data.json')); d['q']=q
json.dump(d,open('/home/claude/app/data.json','w'),ensure_ascii=False,separators=(',',':'))
c=Counter(x['m'] for x in q)
print(len(q),'soal /',len(d['inv'])*20,'—',len(c),'materi selesai')
print(sorted(c))
