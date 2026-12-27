"""Vivek's guitar, borrowed from prototype 2 and made light enough to strap to the back of an auto. Upright, strings facing backwards (-x), foot of the body at the origin."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from toy import *
import toy

SRC = HERE.parent.parent / "blender/guitar.blend"
NAMES = dict(paint="candy", wood="maple", maple="maple", jatoba="jatoba", plastic="pearl", black="trim", chrome="chrome", steel="steel", pearl="pearl", decal="trim", gold="brass")


SKIP = ("body", "guard", "spring", "bolt", "bushing", "back", "block")          # hidden, or in pieces: the whole body and guard stand in for theirs
FINE_ONLY = ("screw", "pole", "ferrule", "tree", "strap", "saddle", "slab")


def make(T):
    with bpy.data.libraries.load(str(SRC)) as (a, b): b.collections = [c for c in a.collections if c in ("Whole", "Guitar")]
    obs = []
    for c in b.collections:
        for o in c.all_objects:
            kind = o.name.split(".")[0].split("_")[0]
            if o.type != "MESH" or c.name.startswith("Guitar") and (kind in SKIP or not toy.FINE and kind in FINE_ONLY): continue
            obs.append((o, kind)); SCENE.collection.objects.link(o) if o.name not in SCENE.collection.all_objects else None
    bpy.context.view_layer.update(); at = {}; todo = []
    for o, kind in obs:
        me = o.data.copy(); me.transform(o.matrix_world); names = [m.name.split(".")[0] if m else "paint" for m in me.materials] or ["paint"]; bm = bmesh.new(); bm.from_mesh(me)
        for f in bm.faces: f.material_index = MAT[NAMES.get(names[min(f.material_index, len(names) - 1)], "trim")]
        for l in list(bm.loops.layers.uv): bm.loops.layers.uv.remove(l)
        P = np.array([v.co for v in bm.verts]); at.setdefault(kind, []).append((P.min(0) + P.max(0)) / 2); todo.append((bm, kind, float(np.linalg.norm(P.max(0) - P.min(0)))))
    share = dict(whole=seg(5200, 420), neck=seg(1500, 160), slab=500, pickup=seg(700, 60), fret=seg(500, 88), tuner=seg(1500, 120), screw=500, pole=300, saddle=300, trem=seg(400, 60), bridge=seg(300, 30), arm=seg(200, 20), knob=seg(300, 40), nut=30, switch=seg(120, 12), strap=100, ferrule=60, tree=40, jack=seg(120, 12)); count = {}
    for bm, k, _ in todo: count[k] = count.get(k, 0) + sum(len(f.verts) - 2 for f in bm.faces)
    K = 1.08 / 9.886; low = -1.419
    for bm, k, _ in todo:                               # up the neck, across, out of the face; a little larger than life
        r = share.get(k, 100) / count[k]
        if r < .95: bm = modify(bm, ("DECIMATE", dict(decimate_type="COLLAPSE", ratio=r)))
        bend(bm, lambda x, y, z: (-z * K, (x - low) * K, -y * K)); T.add(bm, sharp=40)
    if toy.FINE:
        S = sorted(at["saddle"], key=lambda p: p[1]); N = at["nut"][0]; n0, n1 = -.175, .175
        for i, p in enumerate(S): q = np.array([N[0], n0 + (n1 - n0) * i / 5, N[2] + .05]); e = p + np.array([0, 0, .06]); T.add(tube([(-e[2] * K, (e[0] - low) * K, -e[1] * K), (-q[2] * K, (q[0] - low) * K, -q[1] * K)], .0009, "steel", 4), sharp=80)
    print({k: v[0].round(2).tolist() for k, v in at.items()})


if __name__ == "__main__":
    build("guitar", make, ground=False)
