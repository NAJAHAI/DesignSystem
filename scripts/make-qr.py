"""Generates vCard QR codes (SVG + PNG) for brand/people/people.json. Run when contact data changes."""
import json, pathlib, qrcode, qrcode.image.svg
root = pathlib.Path(__file__).resolve().parent.parent
data = json.loads((root / 'brand/people/people.json').read_text())
co = data['company']
out = root / 'brand/people/qr'; out.mkdir(parents=True, exist_ok=True)
for p in data['people']:
    v = '\n'.join(['BEGIN:VCARD', 'VERSION:3.0', f"N:{p['last']};{p['first']};;;", f"FN:{p['name']}",
        f"ORG:{co['brand']}", f"TITLE:{p['title']}", f"TEL;TYPE=CELL:{p['phone'].replace(' ','')}",
        f"EMAIL:{p['email']}", f"URL:{co['url']}", 'END:VCARD'])
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0, box_size=10)
    q.add_data(v); q.make(fit=True)
    q.make_image(fill_color='#080808', back_color='#ffffff').save(out / f"{p['id']}.png")
    svg = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0); svg.add_data(v); svg.make(fit=True)
    img = svg.make_image(image_factory=qrcode.image.svg.SvgPathImage)
    s = img.to_string().decode()
    s = s.replace('<path ', '<path fill="#080808" ', 1).replace('width="57mm" height="57mm" ', '')
    (out / f"{p['id']}.svg").write_text(s)
print('qr ok')

# email-signature raster assets (2x of the displayed 140x38 logo and 96x96 QR)
from PIL import Image
sig = root / 'brand/email-signatures/src/assets'; sig.mkdir(parents=True, exist_ok=True)
Image.open(root / 'assets/logos/najah-logo-compact.png').convert('RGB').resize((280, 76), Image.LANCZOS).save(sig / 'logo-280x76.png', optimize=True)
for p in data['people']:
    Image.open(out / f"{p['id']}.png").convert('RGB').resize((192, 192), Image.NEAREST).save(sig / f"qr-{p['id']}-192.png", optimize=True)
print('signature assets ok')
