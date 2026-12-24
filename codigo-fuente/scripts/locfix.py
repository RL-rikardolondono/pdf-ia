import json,os,sys,shutil
modo=sys.argv[1]; root=sys.argv[2]; src='/home/claude/ext/bentopdf/dist'
claves=['en-us','en','en-gb','es','es-es','es-co','es-419','es-mx','es-us','es-ar','es-cl','es-ve','es-pe','es-ec']
for v in ['pdfjs-viewer/locale','pdfjs-annotation-viewer/web/locale']:
    d=os.path.join(root,v); os.makedirs(os.path.join(d,'es-ES'),exist_ok=True)
    if modo=='dist':
        m=json.load(open(os.path.join(d,'locale.json')))
        for k in claves: m[k]='es-ES/viewer.ftl'
    else:
        shutil.copy(os.path.join(src,v,'es-ES/viewer.ftl'),os.path.join(d,'es-ES/viewer.txt'))
        m={k:'es-ES/viewer.txt' for k in claves}
    json.dump(m,open(os.path.join(d,'locale.json'),'w'),separators=(',',':'))
print('ok',modo)
