"""Select original embedded photographs; never regenerate people or products."""
from pathlib import Path
import json, shutil
import numpy as np
from PIL import Image
from analyze_materials import sheet

ROOT=Path(__file__).resolve().parents[1]
inventory=json.loads((ROOT/'out/analysis/catalog-inventory.json').read_text(encoding='utf-8'))
ASSETS=ROOT/'public/assets'
for folder in ['logos','produtos','tecnologias','audio']: (ASSETS/folder).mkdir(parents=True,exist_ok=True)

# name, catalog, page, xref, categories, product documented on source page
SELECTION=[
 ('fitness-roxo','feminino',34,391,['fitness','fotografias-publicitarias'],'Fotografia editorial; código não inferido'),
 ('treino-masculino','masculino',22,263,['treinamento','masculino'],'Fotografia editorial; código não inferido'),
 ('running-feminino','feminino',16,153,['running','feminino'],'Fotografia editorial; código não inferido'),
 ('calcao-1050','masculino',5,19,['futebol','calcoes-tradicionais'],'1.050'),
 ('calcao-1051','masculino',6,32,['futebol','calcoes-tradicionais'],'1.051'),
 ('calcao-1052','masculino',7,62,['futebol','calcoes-tradicionais'],'1.052'),
 ('flex-macaquinho','feminino',19,186,['fitness','tecnologias'],'129.411 — FLEX / MULTISPORT, página 19'),
 ('dry-camiseta','masculino',53,707,['masculino','tecnologias'],'135.556 — DRY LINE, fotografia associada na página 53'),
 ('aero-running','masculino',34,438,['running','tecnologias'],'31.537 — AERO / FLEX / MULTISPORT aplicados ao short'),
 ('hidro','feminino',52,622,['hidro','tecnologias'],'119.389 — HIDRO / MULTISPORT, fotografia associada na página 52'),
 ('inverno-casal','masculino',79,1010,['inverno','fotografias-publicitarias'],'Fotografia editorial; código não inferido'),
 ('kids-dupla','kids',13,188,['kids'],'Fotografia editorial; código não inferido'),
 ('plus-feminino','feminino',32,380,['plus-size','feminino','tecnologias'],'129.483 top / 129.488 legging — UV50+ / FLEX / MULTISPORT para o top'),
 ('plus-masculino','masculino',21,250,['plus-size','masculino'],'23.291 bermudão / camiseta exibida na foto'),
]
manifest=[]
for name,cat,page,xref,categories,product in SELECTION:
    rec=next(i for i in inventory[cat]['pages'][page-1]['images'] if i['xref']==xref)
    src=ROOT/rec['path']; dest=ASSETS/'produtos'/f'{name}{src.suffix}'
    shutil.copyfile(src,dest)
    manifest.append({'asset':str(dest.relative_to(ROOT)).replace('\\','/'),'source':inventory[cat]['source'].replace('\\','/'),
                     'page':page,'xref':xref,'pixels':[rec['width'],rec['height']],'categories':categories,'product':product,'treatment':'Extração binária original, sem retoque. Recorte de enquadramento apenas na composição.'})

# Original alpha is valid. Crop transparent margins; discard only peripheral noise.
for source,name,box in [('LOGO NOVA.png','elite-oficial.png',(190,195,1375,730)),
 ('91d7deb4-8b30-4577-8abc-2517c807a486.png','simbolo-oficial.png',(0,315,1024,660))]:
    im=Image.open(ROOT/'materiais/logos'/source).convert('RGBA').crop(box)
    im.save(ASSETS/'logos'/name)
    manifest.append({'asset':f'public/assets/logos/{name}','source':f'materiais/logos/{source}','crop_pixels':box,
                     'treatment':'Somente recorte de margens transparentes. RGBA e desenho original preservados.'})

# The technology page is rasterized inside the PDF. Isolate its exact blue ink,
# including the original pictogram/name/tagline, using chroma-derived alpha.
im=Image.open(ROOT/'out/analysis/masculino/images/x4.jpeg').convert('RGB')
boxes={'aero':(688,96,829,224),'dry-line':(927,103,1055,224),
 'flex':(695,354,826,477),'uv50':(927,351,1065,472),
 'multisport':(695,599,840,723),'hidro':(927,597,1070,719)}
for name,box in boxes.items():
    pixels=np.asarray(im.crop(box)).astype(float)
    alpha=np.clip((pixels[:,:,2]-pixels[:,:,0]-15)/120,0,1)*255
    # Keep original RGB; transparent background only, no icon reconstruction.
    rgba=np.dstack([pixels,alpha]).astype('uint8')
    Image.fromarray(rgba).save(ASSETS/'tecnologias'/f'{name}.png')
    manifest.append({'asset':f'public/assets/tecnologias/{name}.png','source':inventory['masculino']['source'].replace('\\','/'),
                     'page':2,'xref':4,'crop_pixels':box,'treatment':'Recorte do pictograma, nome e assinatura originais; fundo neutralizado por máscara cromática azul.'})
(ROOT/'docs/asset-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
sheet([(ROOT/r['asset'],Path(r['asset']).stem) for r in manifest],ROOT/'out/analysis/selected-assets.jpg',cols=5,tw=230,th=330)
print('Prepared',len(manifest),'assets')
