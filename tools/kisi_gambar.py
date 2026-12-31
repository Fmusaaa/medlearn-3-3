# -*- coding: utf-8 -*-
"""Skema SVG buatan sendiri untuk soal gambar kisi-kisi. Bukan foto CT atau sediaan asli."""
import base64,math,random
def uri(s):return 'data:image/svg+xml;base64,'+base64.b64encode(s.encode()).decode()
def ct(isi):
    return uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 340" width="300" height="340"><rect width="300" height="340" fill="#000"/><defs><clipPath id="k"><ellipse cx="150" cy="170" rx="112" ry="142"/></clipPath></defs><ellipse cx="150" cy="170" rx="124" ry="154" fill="#f4f4f4"/><ellipse cx="150" cy="170" rx="112" ry="142" fill="#6b6b6b"/><g clip-path="url(#k)"><path d="M150 28V120M150 225V312" stroke="#858585" stroke-width="2"/>'+isi+'</g><text x="8" y="332" fill="#aaa" font-size="11" font-family="sans-serif">Skema, bukan foto CT</text></svg>')
VEN='<path d="M144 125q-24 10-20 48q2 28-10 40q24-8 26-42zM156 125q24 10 20 48q-2 28 10 40q-24-8-26-42z" fill="#1d1d1d"/>'
VSH='<g transform="translate(-20 0)">'+VEN+'</g>'
SUL=''.join(f'<path d="M{150+112*math.cos(a):.0f} {170+142*math.sin(a):.0f}L{150+88*math.cos(a+.07):.0f} {170+114*math.sin(a+.07):.0f}" stroke="COL" stroke-width="5" fill="none"/>' for a in [i*math.pi/9 for i in range(18)])
G={
'edh':ct(VSH+'<path d="M243 88Q178 165 250 238Q300 165 243 88Z" fill="#fff"/>'),
'sdh':ct(VSH+'<path d="M170 28Q272 60 262 190Q255 270 190 310Q236 255 238 180Q240 80 170 28Z" fill="#fff"/>'),
'sah':ct(VEN+SUL.replace('COL','#fff')+'<path d="M112 240L150 212L188 240L178 262L150 250L122 262Z" fill="#fff"/><path d="M52 205Q92 190 118 236M248 205Q208 190 182 236" stroke="#fff" stroke-width="8" fill="none"/>'),
'ich':ct(VSH+'<ellipse cx="206" cy="165" rx="37" ry="28" fill="#3e3e3e"/><ellipse cx="206" cy="165" rx="28" ry="20" fill="#fff"/>'),
'inf':ct(VEN+'<path d="M190 130L262 95Q275 170 255 240L196 205Z" fill="#383838"/>'),
'abs':ct(VSH+'<ellipse cx="205" cy="120" rx="52" ry="46" fill="#404040"/><circle cx="205" cy="120" r="25" fill="#1c1c1c" stroke="#fff" stroke-width="5"/>'),
}
def hist(isi,bg='#f7dfe6'):
    return uri(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280"><rect width="400" height="280" fill="{bg}"/>{isi}<rect y="260" width="170" height="20" fill="#fff" opacity=".85"/><text x="6" y="274" fill="#444" font-size="11" font-family="sans-serif">Skema, bukan foto sediaan</text></svg>')
R=random.Random(5)
def sel(x,y,r=5,c='#5b3a8c',e=1.0,rot=0):return f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{r*e:.1f}" ry="{r:.1f}" fill="{c}" transform="rotate({rot:.0f} {x:.0f} {y:.0f})"/>'
def sebar(n,fn,hindar=()):
    o=''
    for _ in range(n):
        x,y=R.uniform(5,395),R.uniform(5,275)
        if all((x-a)**2+(y-b)**2>r*r for a,b,r in hindar):o+=fn(x,y)
    return o
pus=[(110,90,58),(280,170,62)]
o=sebar(330,lambda x,y:sel(x,y),pus)
for a,b,r in pus:
    o+=f'<circle cx="{a}" cy="{b}" r="15" fill="#e58a9b" stroke="#b03a52" stroke-width="3"/><circle cx="{a}" cy="{b}" r="7" fill="#fff"/>'
    for i in range(22):
        t=i*2*math.pi/22;o+=f'<path d="M{a+18*math.cos(t):.0f} {b+18*math.sin(t):.0f}L{a+(r-10)*math.cos(t):.0f} {b+(r-10)*math.sin(t):.0f}" stroke="#d79ab0" stroke-width="1.5"/>'+sel(a+(r-4)*math.cos(t),b+(r-4)*math.sin(t))
G['epen']=hist(o)
o=''
for a,b in [(95,80),(255,70),(150,195),(320,190)]:
    for k in range(1,6):
        for i in range(5+k*4):
            t=i*2*math.pi/(5+k*4)+k*.35;o+=sel(a+k*13*math.cos(t),b+k*13*math.sin(t),3,'#6a4a9a',2.4,math.degrees(t)+90)
for a,b in [(95,80),(320,190)]:
    for r,c in [(17,'#8a5fb0'),(12,'#c7a4da'),(7,'#6d3f96')]:o+=f'<circle cx="{a}" cy="{b}" r="{r}" fill="{c}"/>'
G['meni']=hist(o)
o=''
for i in range(11):
    for j in range(8):
        x,y=18+i*37+(j%2)*18,18+j*36;o+=f'<circle cx="{x}" cy="{y}" r="16" fill="#fff" stroke="#c9849b" stroke-width="2"/>'+sel(x,y,6)
o+='<path d="M20 250Q120 150 200 170T390 40M200 170Q230 210 330 250" stroke="#c0506c" stroke-width="2.5" fill="none"/>'
G['olig']=hist(o,'#f3cfda')
o=sebar(260,lambda x,y:sel(x,y,R.uniform(3,9),R.choice(['#5b3a8c','#3d2470','#7a55a8']),R.uniform(.7,1.9),R.uniform(0,180)),[(200,140,105)])
o+='<path d="M110 150Q130 100 190 105T290 130Q300 175 240 180T150 190Q105 185 110 150Z" fill="#f0a9b8"/>'
for i in range(64):
    t=i*2*math.pi/64;r=1+.09*math.sin(3*t)
    for d in (0,13):o+=sel(200+(106+d)*r*math.cos(t),146+(58+d)*r*math.sin(t),3,'#3d2470',2.6,math.degrees(t))
G['gbm']=hist(o)
if __name__=='__main__':
    for k,v in G.items():open(f'/tmp/kg_{k}.svg','wb').write(base64.b64decode(v.split(',')[1]))
