import glob
for f in glob.glob('/home/claude/ext/bentopdf/dist/*.html'):
    s=open(f,encoding='utf-8').read(); t=s.replace('"../../','"./').replace("'../../","'./")
    if t!=s: open(f,'w',encoding='utf-8').write(t)
# Abrir siempre con HTTPS (sin candado no funcionan Word a PDF ni la cámara)
import re
S='<script>if(location.protocol==="http:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1")location.replace("https:"+location.href.slice(5))</script>'
for f in glob.glob('/home/claude/ext/bentopdf/dist/**/*.html',recursive=True):
    t=open(f,encoding='utf-8').read()
    if 'location.protocol==="http:"' in t or '<head' not in t: continue
    open(f,'w',encoding='utf-8').write(re.sub(r'(<head[^>]*>)',lambda m:m.group(1)+S,t,count=1))
# Doble «atrás» para salir (norma de todas las apps): Vite quita el script clásico, se vuelve a poner
f='/home/claude/ext/bentopdf/dist/index.html'
t=open(f,encoding='utf-8').read()
if 'salida-doble.js' not in t:
    i=t.rfind('</body>'); t=t[:i]+'  <script src="salida-doble.js?v=3"></script>\n'+t[i:]; open(f,'w',encoding='utf-8').write(t)
