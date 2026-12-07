"""Read every catalog page, extract originals and build visual review sheets."""
from pathlib import Path
import json, subprocess, math, sys, shutil
import pymupdf as fitz
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'out' / 'analysis'
OUT.mkdir(parents=True, exist_ok=True)
def media_tool(name):
    local=next((ROOT/'.tools/ffmpeg').glob(f'*/bin/{name}.exe'),None)
    system=shutil.which(name)
    bundled=ROOT/f'node_modules/@remotion/compositor-win32-x64-msvc/{name}.exe'
    return local or (Path(system) if system else bundled)

FFMPEG = media_tool('ffmpeg')
FFPROBE = media_tool('ffprobe')

def sheet(items, target, cols=4, tw=260, th=365):
    canvas = Image.new('RGB', (cols*tw, math.ceil(len(items)/cols)*(th+30)), '#15202b')
    draw = ImageDraw.Draw(canvas)
    for i, (path, label) in enumerate(items):
        im = Image.open(path).convert('RGB')
        im.thumbnail((tw-12, th-8))
        x, y = (i%cols)*tw, (i//cols)*(th+30)
        canvas.paste(im, (x+(tw-im.width)//2,y+4))
        draw.text((x+8,y+th+3),label,fill='white')
    canvas.save(target,quality=90)

def main():
    inventory = {}
    for pdf in ([] if '--video-only' in sys.argv else sorted((ROOT/'materiais/catalogos').glob('*.pdf'))):
        category = 'feminino' if 'FEMININO' in pdf.name else 'masculino' if 'MASCULINO' in pdf.name else 'kids'
        folder = OUT/category
        (folder/'pages').mkdir(parents=True,exist_ok=True)
        (folder/'images').mkdir(exist_ok=True)
        doc=fitz.open(pdf)
        pages=[]; extracted={}; thumbs=[]
        for index,page in enumerate(doc):
            thumb=folder/'pages'/f'{index+1:03}.jpg'
            page.get_pixmap(matrix=fitz.Matrix(0.5,0.5),alpha=False).pil_save(thumb)
            thumbs.append((thumb,f'{category} p.{index+1}'))
            images=[]
            for entry in page.get_images(full=True):
                xref,smask,w,h=entry[:4]
                if min(w,h)<200 or w*h<150000: continue
                if xref not in extracted:
                    data=doc.extract_image(xref)
                    dest=folder/'images'/f'x{xref}.{data["ext"]}'
                    if smask:
                        pix=fitz.Pixmap(fitz.Pixmap(doc,xref),fitz.Pixmap(doc,smask))
                        dest=dest.with_suffix('.png'); pix.save(dest)
                    else: dest.write_bytes(data['image'])
                    extracted[xref]=str(dest.relative_to(ROOT)).replace('\\','/')
                images.append({'xref':xref,'width':w,'height':h,'path':extracted[xref],
                               'rects':[list(r) for r in page.get_image_rects(xref)]})
            pages.append({'page':index+1,'size':list(page.rect),'text':page.get_text(),'images':images})
        for start in range(0,len(thumbs),16):
            sheet(thumbs[start:start+16],OUT/f'{category}-pages-{start+1:03}.jpg')
        unique=[(ROOT/p,f'{category} x{x}') for x,p in extracted.items()]
        for start in range(0,len(unique),30):
            sheet(unique[start:start+30],folder/f'photos-{start+1:03}.jpg',cols=5,tw=220,th=280)
        inventory[category]={'source':str(pdf.relative_to(ROOT)),'page_count':len(doc),'pages':pages}
        print(category,len(doc),'pages',len(extracted),'images',flush=True)
    if inventory:
        (OUT/'catalog-inventory.json').write_text(json.dumps(inventory,ensure_ascii=False,indent=2),encoding='utf-8')
    video=next((ROOT/'materiais/videos').glob('*.mp4'))
    meta=subprocess.check_output([str(FFPROBE),'-v','error','-show_format','-show_streams','-of','json',str(video)])
    (OUT/'original-metadata.json').write_bytes(meta)
    frames=OUT/'original-frames'; frames.mkdir(exist_ok=True)
    for sec in range(0,38,2):
        subprocess.run([str(FFMPEG),'-y','-ss',str(sec),'-i',str(video),'-frames:v','1','-vf','scale=270:480',str(frames/f'{sec:03}.png')],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    sheet([(p,f'{int(p.stem):02}s') for p in sorted(frames.glob('*.png'))],OUT/'original-contact.jpg',cols=5,tw=270,th=480)
    import numpy as np
    pcm=subprocess.check_output([str(FFMPEG),'-v','error','-i',str(video),'-vn','-f','f32le','-ac','1','-ar','22050','pipe:1'])
    samples=np.frombuffer(pcm,dtype=np.float32)
    audio={'peak_dbfs':float(20*np.log10(max(abs(samples))+1e-12)),
           'rms_dbfs':float(20*np.log10(np.sqrt(np.mean(samples**2))+1e-12)),
           'rms_per_second':[float(np.sqrt(np.mean(samples[i:i+22050]**2))) for i in range(0,len(samples),22050)],
           'license':'No license or track attribution provided; not reused.'}
    (OUT/'audio-analysis.json').write_text(json.dumps(audio,indent=2),encoding='utf-8')
    logos=[]
    for p in (ROOT/'materiais/logos').glob('*'):
        im=Image.open(p)
        logos.append({'file':str(p.relative_to(ROOT)),'format':im.format,'size':im.size,'mode':im.mode,'extrema':im.getextrema()})
    (OUT/'logos.json').write_text(json.dumps(logos,indent=2),encoding='utf-8')

if __name__=='__main__': main()
