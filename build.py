from pathlib import Path
if Path('data/original.json').read_bytes()!=Path('data/mestre.json').read_bytes():raise ValueError('Catálogos divergentes. Atualize catalog21 antes de gerar.')
import json,base64,re
def load(k):
    root=Path(k+'.js')
    return (root if root.is_file() else Path('src/'+k+'.js')).read_text()
data=''.join('<script type="application/json" id="data21-'+f.stem+'">'+json.dumps(json.loads(f.read_text()),separators=(',',':'),ensure_ascii=False).replace('<',r'\u003c')+'</script>' for f in sorted(Path('data').glob('*.json')) if f.stem!='original')
for i,n in [('lib','pdf'),('worker','pdf.worker')]:
 data+='<script type="application/octet-stream" id="pdf-'+i+'21">'+base64.b64encode(Path('vendor/compat.js').read_bytes()+b'\n'+Path('vendor/'+n+'.min.mjs').read_bytes()).decode()+'</script>'
s=re.sub(r'@@(\w+)@@',lambda m:data if m[1]=='catalog' else load(m[1]),Path('template.html').read_text())
fonts=''
for f in sorted(Path('vendor').glob('*.ttf')):
 family=f.stem.split('_')[0]
 style='italic' if 'Italic' in f.stem else 'normal'
 w='700' if '700' in f.stem else '400'
 fonts+="@font-face{font-family:"+family+";font-weight:"+w+";font-style:"+style+";font-display:swap;src:url(data:font/ttf;base64,"+base64.b64encode(f.read_bytes()).decode()+") format('truetype')}"
for f in sorted(Path('vendor').glob('*.txt')):fonts+="/*"+f.read_text().replace('*/','* /')+"*/"
s=re.sub(r"@import url\(['\"]https://fonts.googleapis.com/.*?\);",lambda _:fonts,s,count=1)
Path('APROVA-mais-v21-11.html').write_text(s)
Path('app/index.html').write_text(s.replace('</head>','<link rel="manifest" href="./manifest.webmanifest"><meta name="theme-color" content="#0b213d"></head>').replace('</body>',"""<script>if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn)</script></body>"""))
import hashlib
Path('app/sw.js').write_text(Path('sw.template').read_text().replace('@HASH@',hashlib.sha256(Path('app/index.html').read_bytes()).hexdigest()[:16]))
