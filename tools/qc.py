import json,random,sys
from collections import Counter
f=sys.argv[1]; B=json.load(open(f)); random.seed(33); bad=0
for k,qs in B.items():
    t=[i%5 for i in range(len(qs))]; random.shuffle(t)
    for q,tt in zip(qs,t):
        o,w,a=q['opts'],q['whyNot'],q['ans']; idx=list(range(5)); idx.remove(a); random.shuffle(idx); idx.insert(tt,a)
        q['opts']=[o[i] for i in idx]; q['whyNot']=[w[i] for i in idx]; q['ans']=tt
    st=set()
    for q in qs:
        L=[len(x) for x in q['opts']]; c=L[q['ans']]; mo=max(l for i,l in enumerate(L) if i!=q['ans'])
        if c>mo*1.15 and c-mo>6: print('PANJANG',q['id'],L); bad+=1
        assert q['stem'] not in st; st.add(q['stem'])
        assert len(set(q['opts']))==5
        assert q['whyNot'][q['ans']]=='' and all(q['whyNot'][i] for i in range(5) if i!=q['ans'])
    print(k,dict(Counter(q['ans'] for q in qs)),dict(Counter(q['diff'] for q in qs)),dict(Counter(q['cat'] for q in qs)))
json.dump(B,open(f,'w'),ensure_ascii=False); print('issues',bad)
