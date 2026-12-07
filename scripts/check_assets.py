"""Verify selected image fidelity, available fonts, and UTF-8 source sanity."""
import json, hashlib
from pathlib import Path
from PIL import Image
import pymupdf

ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads((ROOT/'docs/asset-manifest.json').read_text(encoding='utf-8'))
for item in manifest:
    asset=ROOT/item['asset']; source=ROOT/item['source']
    assert asset.is_file() and source.is_file(), item
    im=Image.open(asset); im.verify()
    if '/produtos/' in item['asset']:
        doc=pymupdf.open(source)
        original=doc.extract_image(item['xref'])['image']
        assert hashlib.sha256(asset.read_bytes()).digest()==hashlib.sha256(original).digest(),f'Changed source photo: {asset}'
    if '/logos/' in item['asset']:
        original=Image.open(source).convert('RGBA').crop(item['crop_pixels'])
        assert Image.open(asset).tobytes()==original.tobytes(), f'Changed logo: {asset}'
for name in ['BarlowCondensed-Bold.ttf','Inter.ttf','BarlowCondensed-OFL.txt','Inter-OFL.txt']:
    assert (ROOT/'public/assets/fontes'/name).stat().st_size>1000
for path in (ROOT/'src').rglob('*'):
    if path.suffix not in ['.ts','.tsx']: continue
    text=path.read_text(encoding='utf-8-sig')
    assert '\ufffd' not in text and '\u00c3\u0087' not in text and '\u00c3\u2021' not in text, f'Encoding damage: {path}'
print(f'Passed: {len(manifest)} assets, source photograph equality, exact logo crops, fonts and UTF-8.')
