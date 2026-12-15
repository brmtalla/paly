# usage: overlay.py outdir name "hook text" [mode]   mode: hook | end
import sys, subprocess, os, html
out, name, text = sys.argv[1], sys.argv[2], sys.argv[3]
mode = sys.argv[4] if len(sys.argv) > 4 else 'hook'
edge = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
if mode == 'hook':
    body = f'<div class="hook">{html.escape(text)}</div>'
else:
    body = ('<div class="end"><div class="logo">Paly</div><div class="l1">'
            + html.escape(text) + '</div><div class="l2">free on iPhone · link in bio</div></div>')
page = f'''<!doctype html><html><head><meta charset="utf-8"><style>
html,body{{margin:0;width:1080px;height:1920px;background:transparent;overflow:hidden}}
body{{font-family:"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased}}
.hook{{position:absolute;top:250px;left:90px;right:150px;background:rgba(255,255,255,.96);color:#0e1630;
font-size:58px;font-weight:800;line-height:1.16;padding:30px 38px;border-radius:30px;letter-spacing:-.5px;
box-shadow:0 10px 40px rgba(0,0,0,.35)}}
.end{{position:absolute;inset:0;background:linear-gradient(160deg,#1b2f7a,#0b1238);color:#fff;display:flex;
flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 110px}}
.logo{{font-size:150px;font-weight:800;letter-spacing:-4px}}
.l1{{font-size:56px;font-weight:700;margin-top:30px;line-height:1.2}}
.l2{{font-size:44px;margin-top:40px;color:#7fe3d4;font-weight:600}}
</style></head><body>{body}</body></html>'''
hp = os.path.join(out, name + '.html')
open(hp, 'w', encoding='utf-8').write(page)
png = os.path.join(out, name + '.png')
subprocess.run([edge, '--headless=old', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
                '--window-size=1080,1920', '--screenshot=' + png, 'file:///' + hp.replace('\\', '/')],
               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print(png, os.path.exists(png))
