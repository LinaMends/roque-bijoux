# Gera index.html autocontido (CSS, JS e imagens embutidos) a partir dos arquivos-fonte.
import re,base64,os
d=os.path.dirname(os.path.abspath(__file__)); r=lambda f:open(os.path.join(d,f),encoding='utf-8').read()
h=r('index.src.html')
def b64(m):
    return 'data:image/jpeg;base64,'+base64.b64encode(open(os.path.join(d,m.group(1)),'rb').read()).decode()
# embute imagens dentro do products.js e do html
js=r('products.js'); js=re.sub(r'(?<=")(img/[^"]+\.jpg)(?=")',lambda m:b64(m),js)
h=re.sub(r'(?<=")(img/[^"]+\.jpg)(?=")',lambda m:b64(m),h)
h=h.replace('<link rel="stylesheet" href="style.css">','<style>'+r('style.css')+'</style>')
h=h.replace('<script src="products.js"></script>','<script>'+js+'</script>').replace('<script src="app.js"></script>','<script>'+r('app.js')+'</script>')
open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(h)
print('ok',len(h)//1024,'KB')
