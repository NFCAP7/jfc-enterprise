import base64,json,mimetypes,shutil
from pathlib import Path
out=Path('dist'); (out/'server').mkdir(parents=True,exist_ok=True)
assets={'/'+p.name:[mimetypes.guess_type(p.name)[0] or 'application/octet-stream',base64.b64encode(p.read_bytes()).decode()] for p in sorted(Path('public').iterdir()) if p.is_file()}
(out/'server/index.js').write_text('const assets = '+json.dumps(assets)+';\n'+Path('worker/handler.mjs').read_text())
(out/'.openai').mkdir(exist_ok=True)
shutil.copy('.openai/hosting.json',out/'.openai/hosting.json')
shutil.copytree('drizzle',out/'drizzle',dirs_exist_ok=True)
