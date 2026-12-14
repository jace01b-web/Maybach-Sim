"""Packs models/textures into .js "asset packs" so the game works from file://.
Run from the project folder:  python tools/pack_assets.py"""
import base64, json, os
def pack_binary(path):
    data = base64.b64encode(open(path, 'rb').read()).decode()
    with open(path + '.js', 'w') as f:
        f.write('(window.__ASSETS=window.__ASSETS||{})[%s]="%s";\n' % (json.dumps(path), data))
    print('packed', path)
def pack_textures(folder, out):
    entries = {}
    for name in sorted(os.listdir(folder)):
        if name.lower().endswith(('.png', '.jpg', '.jpeg')):
            mime = 'image/png' if name.lower().endswith('.png') else 'image/jpeg'
            entries[folder + '/' + name] = 'data:%s;base64,%s' % (mime, base64.b64encode(open(os.path.join(folder, name), 'rb').read()).decode())
    with open(out, 'w') as f:
        f.write('Object.assign(window.__ASSETS=window.__ASSETS||{},%s);\n' % json.dumps(entries))
    print('packed', len(entries), 'textures ->', out)
if __name__ == '__main__':
    pack_binary('models/maybach2021/maybach2021.fbx')
    pack_binary('models/maybach2022/maybach2022.glb')
    pack_textures('models/maybach2021/textures', 'models/maybach2021/textures.js')
