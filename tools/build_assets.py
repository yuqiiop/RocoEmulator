"""Rebuild assets/ from the local icon archive and indexed WebP files.

Usage (from the repository root):
    python -X utf8 tools/build_assets.py

The optional source archive is expected at 附加图标.zip in the repository root.
Runtime assets are already committed, so this is only needed after changing data.
"""
from pathlib import Path
import csv, io, json, zipfile
repo = Path(__file__).resolve().parent.parent
root = repo
archive = repo / '附加图标.zip'
def read(name):
    return (root/name).read_text(encoding='utf-8')
def table(name):
    return json.loads(read(name+'.js').splitlines()[0].split('=',1)[1].rstrip(';'))
D, _, T, _, info, *_ = table('data')
forms, _ = table('leaders')
pets = {i+'-1':v['name'] for i,v in D.items()}
pets.update({i:v['name'] for i,v in forms.items()})
assets = {}
with zipfile.ZipFile(archive) as z:
    def add(key, path):
        data = z.read(path)
        if key in assets or data[8:12]!=b'WEBP':
            raise ValueError((key,path))
        folder = next((f for f in ('art','face','type','skill') if key.startswith(f)), 'ui')
        filename = key[len(folder):] if folder!='ui' else key
        if not filename or any(not (c.isalnum() or c in '-·') for c in filename):
            raise ValueError(key)
        target = root/'assets'/folder/(filename+'.webp')
        target.parent.mkdir(parents=True,exist_ok=True)
        if not target.exists() or target.read_bytes()!=data:
            target.write_bytes(data)
        assets[key] = target.relative_to(root).as_posix()
    for kind, expected in [('宠物',pets),('属性',T),('技能',info)]:
        rows = csv.DictReader(io.StringIO(z.read('索引_'+kind+'.csv').decode('utf-8-sig')))
        seen = set()
        for r in rows:
            name, path = r['名称'],r['图片']
            if kind=='宠物':
                key = r['图鉴ID']+'-'+r['形态ID']
                if key not in pets: continue
                if name!=pets[key]: raise ValueError(r)
                add('art'+key,path.replace('宠物图片/','宠物立绘_大/'))
                add('face'+key,path.replace('宠物图片/','宠物头像/'))
            elif kind=='属性':
                key = r['属性ID']
                if r['简称']!=T[key]: raise ValueError(r)
                add('type'+key,path)
            else:
                key = name
                if key in info: add('skill'+key,path)
            seen.add(key)
        if expected.keys()-seen: raise ValueError(expected.keys()-seen)
        print(kind,len(expected))
    for path in z.namelist():
        if path.startswith('附加图标/') and path.endswith('.webp'):
            key = Path(path).stem.split('_')[-1]
            if key in '物理 魔法 状态 防御 能量 生命 物攻 魔攻 物防 魔防 速度'.split():
                add(key,path)
(root/'assets/index.js').write_text('const webp='+json.dumps(assets,ensure_ascii=False,indent=1)+';\n', encoding='utf-8')
print(len(assets),'WebP')
