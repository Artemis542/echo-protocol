from pathlib import Path
import os,base64,json
from playwright.sync_api import sync_playwright
os.chdir(Path(__file__).resolve().parent.parent)
p=Path('Atlas.html')
p.write_text(Path('Sources/galerie.html').read_text().replace('/*ART*/',Path('Sources/art.js').read_text()))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(reduced_motion='reduce')
 page.on('pageerror',lambda e:print(e))
 page.set_content(p.read_text())
 data=page.evaluate("""()=>{for(let img of document.images){
 let a=canvas(img.naturalWidth,img.naturalHeight);c.drawImage(img,0,0);save('Logo/'+img.dataset.logo,a)
 if(img.dataset.logo=='icone')for(let n of [32,64,180,192,512,1024]){a=canvas(n,n);c.drawImage(img,0,0,n,n);save('Logo/app-'+n,a)}
 }return files}""")
 for name,val in data.items():
  f=Path(name);f.parent.mkdir(exist_ok=True)
  if name.endswith('.png'):f.write_bytes(base64.b64decode(val.split(',')[1]))
  else:f.write_text(val)
 for key,name in [('meta','Sprites/animations'),('colors','Palette')]:
  Path(name+'.json').write_text(json.dumps(page.evaluate(key),indent=2,ensure_ascii=False))
 page.pdf(path='Charte-Echo-Protocol.pdf',print_background=True,prefer_css_page_size=True)
 for w in [320,1920]:
  page.set_viewport_size(dict(width=w,height=900))
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('#pause').press('Enter')
  assert page.evaluate('running')==(w==320)
  page.select_option('#dir','nord')
 print(len(data),'exports')
 b.close()
# Export transparent frames and opaque previews with ImageMagick.
import subprocess
for name,m in json.loads(Path('Sprites/animations.json').read_text()).items():
 folder=Path('Images')/name
 folder.mkdir(parents=True,exist_ok=True)
 preview=Path('Animations')
 preview.mkdir(exist_ok=True)
 w,h=m['width'],m['height']
 subprocess.run(['convert','Sprites/'+name+'.png','-crop',f'{w}x{h}','+repage',str(folder/'%02d.png')],check=True)
 frames=sorted(folder.glob('*.png'))
 assert len(frames)==m['frames']
 if name=='sas': frames=frames+frames[::-1]
 subprocess.run(['convert','-delay',str(60 if name=='plaque' else round(100/m['fps'])),*map(str,frames),'-background','#07131F','-alpha','remove','-alpha','off','-sample','300%' if w>=64 else '600%','-loop','0',str(preview/(name+'.gif'))],check=True)
