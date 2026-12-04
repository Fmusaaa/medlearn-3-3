# Bangun ringkasan berpoin dari notes/<key>.md ke data.json (field 'sum': [{h, p:[...]}])
import json,os,re
D='/home/claude/app/data.json'; d=json.load(open(D))
for m in d['inv']:
    f=f"/home/claude/ml/notes/{m['k']}.md"
    if not os.path.exists(f): m.pop('sum',None); continue
    secs=[];cur=None
    for ln in open(f,encoding='utf8'):
        ln=ln.rstrip()
        if ln.startswith('## '): cur={'h':ln[3:].strip(),'p':[]}; secs.append(cur)
        elif ln.startswith('- '): cur['p'].append(ln[2:].strip())
        elif ln.startswith('  - '): cur['p'].append('↳ '+ln[4:].strip())
        elif ln.strip() and cur and cur['p']: cur['p'][-1]+=' '+ln.strip()
    m['sum']=secs
json.dump(d,open(D,'w'),ensure_ascii=False,separators=(',',':'))
print('ringkasan berpoin:',sum(1 for m in d['inv'] if m.get('sum')),'/',len(d['inv']),
      'poin total:',sum(len(s['p']) for m in d['inv'] for s in m.get('sum',[])))
