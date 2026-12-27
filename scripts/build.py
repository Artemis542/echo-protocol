from pathlib import Path
from base64 import b64encode
import json
root=Path(__file__).resolve().parents[1]
def uri(p):
    mime='svg+xml' if p.suffix=='.svg' else 'png'
    return 'data:image/'+mime+';base64,'+b64encode(p.read_bytes()).decode()
game=root/'game'
assets={'bg':uri(game/'sas.png')}
for p in (root/'Kit/Sprites').glob('*-*-*.png'):
    if '-est-' in p.name or '-ouest-' in p.name:
        assets[p.stem]=uri(p)
html=(game/'index.html').read_text()
for name in ['app-64.png','nuit.svg']:
    html=html.replace('Kit/Logo/'+name,uri(root/'Kit/Logo'/name))
html=html.replace('/*CORE*/',(game/'core.js').read_text()).replace('/*VIEW*/','const ASSETS='+json.dumps(assets)+';\n'+(game/'view.js').read_text())
(root/'index.html').write_text(html)
