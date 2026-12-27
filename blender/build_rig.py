"""Build everything on stage that is not the guitar.

    blender -b -P blender/build_rig.py

Writes  build/rig_raw.glb   (squeezed into public/model by `npm run model`)
        build/bulbs.json    (where the bulbs sit in the sign)
        rig.blend           (open this one to look around)

Modelled in millimetres with z up and fronts facing -y; exported in decimetres
with y up and fronts facing +z.
"""
import json
import math
import pathlib
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.geometry import delaunay_2d_cdt

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import kit  # noqa: E402
from kit import *  # noqa: E402,F401,F403

for name, rgb in dict(tolex=(.012, .012, .013), piping=(.8, .77, .68), cloth=(.03, .03, .032), brass=(.55, .38, .14), jewel=(.8, .02, .01), glass=(.8, .85, .9),
                      plate=(.12, .12, .125), mica=(.6, .52, .4), silver=(.7, .7, .72), heater=(1, .3, .05), paper=(.02, .02, .021), rubber=(.01, .01, .01),
                      copper=(.7, .3, .12), signwall=(.35, .01, .01), signback=(.05, .005, .005), lens=(.9, .9, 1), alloy=(.5, .5, .52), white=(.85, .83, .78)).items():
    m = bpy.data.materials.new(name); m.use_nodes = True; m.diffuse_color = (*rgb, 1); MAT[name] = m
    m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*rgb, 1)

RX = lambda d: Matrix.Rotation(math.radians(d), 4, "X")
RY = lambda d: Matrix.Rotation(math.radians(d), 4, "Y")
RZ = lambda d: Matrix.Rotation(math.radians(d), 4, "Z")
AT = lambda x, y, z: Matrix.Translation((x, y, z))


def put(name, me):
    me.name = name; return link(bpy.data.objects.new(name, me))


def rbox(w, d, h, r, mat, seg=4, name="rbox"):
    """A box standing on z = 0 with every edge rounded."""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = Vector((v.co.x * w, v.co.y * d, (v.co.z + .5) * h))
    if r: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=seg, profile=.5, affect="EDGES", clamp_overlap=True)
    return shade(bm_mesh(name, bm, (mat,)), 40)


def frame(w, h, lip, depth, r, mat, seg=5, round_=3.0):
    """The front edge of a cabinet: a rounded rectangle with a hole in it, facing -y."""
    o, i = rrect(w, h, r, seg), rrect(w - 2 * lip, h - 2 * lip, max(r - lip * .5, 2), seg); n = len(o); bm = bmesh.new()
    c = round_; lv = [(o, 0, depth), (o, 0, c), (o, c * .3, c * .3), (o, c, 0), (i, -c, 0), (i, -c * .3, c * .3), (i, 0, c), (i, 0, depth)]; rings = []
    for shape, ins, y in lv:
        d = np.roll(shape, -1, 0) - np.roll(shape, 1, 0); d /= np.linalg.norm(d, axis=1)[:, None]; q = shape + np.c_[-d[:, 1], d[:, 0]] * ins
        rings.append([bm.verts.new((x, y, z)) for x, z in q])
    for a, b in zip(rings, rings[1:]):
        for k in range(n): bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return shade(bm_mesh("frame", bm, (mat,)), 40)


def tube_loop(pts, r, mat, seg=8):
    """A closed cord through the points."""
    P = np.array(pts, float); n = len(P); T = np.roll(P, -1, 0) - np.roll(P, 1, 0); T /= np.linalg.norm(T, axis=1)[:, None]
    up = np.array([0, 1.0, 0]); V, F = [], []
    for i in range(n):
        a = np.cross(T[i], up); a /= np.linalg.norm(a); b = np.cross(T[i], a)
        for k in range(seg): t = 2 * math.pi * k / seg; V.append(P[i] + r * (math.cos(t) * a + math.sin(t) * b))
    for i in range(n):
        for k in range(seg): a, b, c, d = i * seg + k, i * seg + (k + 1) % seg, ((i + 1) % n) * seg + (k + 1) % seg, ((i + 1) % n) * seg + k; F.append((a, b, c, d))
    me = mesh_from("cord", V, F, (mat,)); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return shade(me, 60)


def turned(prof, seg, mat, cap=False, name="turned"):
    bm = bmesh.new(); lathe(bm, prof, seg, 0, cap); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return shade(bm_mesh(name, bm, (mat,)), 40)


def panel(outline, y0, y1, mat, chamfer=0):
    """A flat plate facing -y."""
    bm = bmesh.new(); prism(bm, outline, 0, y1 - y0, chamfer); bm.transform(Matrix.Translation((0, y1, 0)) @ RX(90)); return shade(bm_mesh("panel", bm, (mat,)), 30)


def corner(sx, sz, w, h, y=0, r=22):
    """Moulded corner protector."""
    b = rbox(46, 46, 46, 15, "black", 4); return b, AT(sx * (w / 2 - 20.5), y + 20.5, h / 2 + sz * (h / 2 - 20.5) - 23 + sz * 0)


# --------------------------------------------------------------------------
# speaker cabinet, four twelves
W, H, D = 760, 750, 350
LIP, IN = 26, 24


def cab():
    it = [(rbox(W, D - 30, H, 16, "tolex", 4), AT(0, 30 + (D - 30) / 2, 0)), (frame(W, H, LIP, 60, 16, "tolex"), AT(0, 0, H / 2))]
    for sx in (-1, 1):
        for sz in (-1, 1): it.append(corner(sx, sz, W, H))
    o = rrect(W - 2 * LIP - 5, H - 2 * LIP - 5, 8, 6); it.append((tube_loop([(x, IN - 8, z + H / 2) for x, z in o], 3.2, "piping"), None))
    for sx in (-1, 1):                                  # recessed side handles
        it.append((rbox(8, 170, 96, 3.5, "black", 3), AT(sx * W / 2, D / 2 + 10, H * .58 - 48))); it.append((rbox(10, 118, 34, 12, "rubber", 3), AT(sx * (W / 2 + 3), D / 2 + 10, H * .58 - 8)))
    for sx in (-1, 1): it.append((turned([(19, 0), (19, 10), (16, 15), (10, 17), (.01, 17)], 24, "rubber"), AT(sx * (W / 2 - 60), 70, 0) @ RX(180)))
    return join("cab", it, ("tolex", "piping", "black", "rubber"))


def cloth(name, w, h, y):
    n = 24; v = [(w * (i / n - .5), y - 3.0 * math.sin(math.pi * i / n) * math.sin(math.pi * j / n), h * (j / n)) for j in range(n + 1) for i in range(n + 1)]
    f = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(n) for i in range(n)]
    return shade(mesh_from(name, v, f, ("cloth",)), 60)


put("cab", cab())
g = cloth("cab_cloth", W - 2 * LIP - 4, H - 2 * LIP - 4, IN - 4); g.transform(AT(0, 0, LIP + 2)); put("cab_cloth", g)
SPK = [(sx * 176, H / 2 + sz * 172) for sz in (1, -1) for sx in (-1, 1)]
board = rbox(W - 60, 18, H - 60, 0, "black"); hole = bmesh.new()
for x, z in SPK: lathe(hole, [(138, -40), (138, 40)], 72, 0, True, (x, -z))
hm = bm_mesh("hole", hole, ("black",)); hm.transform(RX(-90)); board.transform(AT(0, IN + 14, 30))
hm.transform(AT(0, IN + 14, 0)); put("cab_board", shade(boolean(board, hm, "DIFFERENCE"), 30))


# --------------------------------------------------------------------------
# the head: power, preamp, and a window on the valves
HW, HH, HD = 740, 290, 215


def pointer_knob():
    sk = turned([(13.5, 0), (13.5, 2.0), (12.6, 3.4), (10.6, 5.0), (10.0, 15.2), (9.2, 16.6), (.01, 16.6)], 40, "black"); cap = turned([(8.4, 16.6), (8.4, 17.3), (7.6, 17.8), (.01, 17.8)], 32, "brass")
    tick = rbox(1.5, 7.5, .5, 0, "white"); return join("k", [(sk, None), (cap, None), (tick, AT(0, 11.0, 3.6) @ RX(-20))], ("black", "brass", "white"))


def head():
    it = [(rbox(HW, HD - 26, HH, 15, "tolex", 4), AT(0, 26 + (HD - 26) / 2, 0)), (frame(HW, HH, 24, 44, 15, "tolex"), AT(0, 0, HH / 2))]
    for sx in (-1, 1):
        for sz in (-1, 1): it.append(corner(sx, sz, HW, HH))
    iw = HW - 48
    it.append((panel(rrect(iw - 6, 74, 3), -1, 4, "brass", .8), AT(0, 15, 24 + 40)))                # control plate
    up = rrect(iw - 5, HH - 48 - 84, 6, 5); zc = 24 + 82 + (HH - 48 - 84) / 2
    it.append((tube_loop([(x, 14, z + zc) for x, z in up], 2.8, "piping"), None))
    it.append((rbox(iw, 10, 7, 1.5, "black", 2), AT(0, 16, 24 + 77)))
    K = pointer_knob()
    for i in range(8): it.append((K, AT(-196 + i * 56, 14, 24 + 42) @ RX(90) @ RZ([-60, 95, 130, 20, -110, 75, 140, 110][i])))
    for x in (-306, -272):                                                                       # inputs
        it.append((turned([(9.6, 0), (9.6, 3.2), (8.2, 4.6), (4.2, 4.6), (3.6, 1.0), (3.5, -14)], 6, "alloy"), AT(x, 14, 24 + 42) @ RX(90))); it.append((turned([(3.6, -13), (.01, -13)], 20, "black"), AT(x, 14, 24 + 42) @ RX(90)))
    for x in (268, 304):                                                                         # power and standby
        it.append((turned([(9.0, 0), (9.0, 3.0), (7.4, 4.4), (4.4, 4.6), (4.2, 8), (.01, 8.4)], 6, "alloy"), AT(x, 14, 24 + 36) @ RX(90))); it.append((turned([(2.0, 0), (2.6, 14), (3.4, 20), (2.8, 23), (.01, 24)], 18, "alloy"), AT(x, 7, 24 + 36) @ RX(112)))
    it.append((turned([(10.5, 0), (10.5, 3), (8.8, 4.6), (7.6, 4.8)], 32, "alloy"), AT(238, 14, 24 + 42) @ RX(90)))
    it.append((rbox(236, 26, 9, 4, "rubber", 3), AT(0, HD / 2 + 10, HH + 15)))                      # carrying strap
    for sx in (-1, 1): it.append((rbox(26, 30, 24, 4, "brass", 3), AT(sx * 118, HD / 2 + 10, HH - 4)))
    for i in range(4): it.append((turned([(17, 0), (17, 9), (14, 13), (.01, 13)], 20, "rubber"), AT((-1) ** i * 300, 40 if i < 2 else HD - 30, 0) @ RX(180)))
    return join("head", it, ("tolex", "black", "brass", "piping", "alloy", "rubber", "white"))


put("head", head())
j = turned([(7.6, 0), (6.6, 4.4), (3.6, 7.2), (.01, 8.0)], 9, "jewel"); j.transform(AT(238, 10.5, 24 + 42) @ RX(90)); j.shade_flat(); put("head_jewel", j)
g = cloth("head_cloth", HW - 48 - 6, HH - 48 - 86, 18); g.transform(AT(0, 0, 24 + 83)); put("head_cloth", g)
logo = text_mesh("Vivek", 128, font="GrenzeGotisch-Black.ttf", mat="white", res=6, depth=4.2); logo.transform(AT(0, 6, 24 + 82 + 56) @ RX(90)); put("head_logo", shade(logo, 30))

# --------------------------------------------------------------------------
# twelve inch speaker, facing -y, origin where the voice coil meets the cone
bm = bmesh.new()
prof = [(23, 0)]
for r in np.linspace(24, 118, 48): prof.append((r, 58 * ((r - 23) / 95) ** 1.22))
f = turned([(152, 60), (152, 68), (148, 70), (137, 70), (135, 66), (135, 60)], 128, "rubber"); parts = [(f, None)]
bas = turned([(150, 62), (152, 58), (146, 50), (120, 14), (92, -16), (90, -30), (62, -30)], 96, "alloy"); parts.append((bas, None))
parts.append((turned([(62, -30), (78, -30), (78, -74), (74, -78), (.01, -78)], 64, "black"), None))
for a in range(8): parts.append((turned([(5, 0), (5, 3), (3.6, 4.6), (.01, 4.6)], 6, "alloy"), RZ(a * 45 + 22.5) @ AT(144.5, 0, 68)))
fm = join("speaker_frame", parts, ("rubber", "alloy", "black")); fm.transform(RX(90)); put("speaker_frame", fm)
ribs = []
for r in np.linspace(24, 119, 230):
    z = 58 * ((r - 23) / 96) ** 1.18
    for c in (78, 86, 94, 102): z += 1.5 * math.exp(-((r - c) / 1.6) ** 2)
    ribs.append((r, z))
for r in np.linspace(119.4, 136, 60): ribs.append((r, 58.4 + 3.0 * math.sin((r - 119.4) / 16.6 * math.pi * 3) * math.sin((r - 119.4) / 16.6 * math.pi) + (r - 119.4) * .42))
cone = turned(ribs, 144, "paper"); cap = turned([(44.5 * math.sin(a), 12.4 + 21 * math.cos(a) / 1.0) for a in np.linspace(math.pi / 2, .004, 34)], 96, "paper")
glue = turned([(44.4, 11.5), (45.3, 13.8), (47.4, 14.3), (48.6, 13.2)], 96, "rubber")
cm = join("speaker_cone", [(cone, None), (cap, None), (glue, None)], ("paper", "rubber")); cm.transform(RX(90)); put("speaker_cone", cm)

# --------------------------------------------------------------------------
# valves. EL34: big bottle, grey anode, orange heart.
SEG = 72
gl = [(15.6, 0), (16.0, 3), (16.2, 10), (16.4, 60)] + [(16.4 * math.cos(a) ** .9 + .01, 60 + 21 * math.sin(a)) for a in np.linspace(.06, math.pi / 2 - .02, 26)]
glass = turned(gl, SEG, "glass"); put("valve_glass", glass)
fl = [(r - .5, z - .5) for r, z in gl if z > 69]; put("valve_getter", turned(fl, SEG, "silver"))
base = turned([(16.6, -28), (17.4, -27), (17.6, -8), (17.2, -1), (16.4, 2.2), (15.6, 2.4)], SEG, "rubber"); ring = turned([(17.75, -9), (17.95, -8.4), (17.95, -3), (17.6, -2.4)], SEG, "alloy")
an = np.array([(-13.2, -.9), (-9, -1.1), (-8.2, -5.4), (-6.2, -7.4), (6.2, -7.4), (8.2, -5.4), (9, -1.1), (13.2, -.9), (13.2, .9), (9, 1.1), (8.2, 5.4), (6.2, 7.4), (-6.2, 7.4), (-8.2, 5.4), (-9, 1.1), (-13.2, .9)])
inn = an * [.9, .84]; bm = bmesh.new(); n = len(an); Z0, Z1 = 14, 57
for shape, flip in ((an, False), (inn, True)):
    a = [bm.verts.new((x, y, Z0)) for x, y in shape]; b = [bm.verts.new((x, y, Z1)) for x, y in shape]
    for i in range(n): q = (a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]); bm.faces.new(q[::-1] if flip else q)
bm.verts.ensure_lookup_table()
for z in (0, 1):
    for i in range(n):
        q = (bm.verts[z * n + i], bm.verts[z * n + (i + 1) % n], bm.verts[(2 + z) * n + (i + 1) % n], bm.verts[(2 + z) * n + i]); bm.faces.new(q)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); anode = bm_mesh("anode", bm, ("plate",))
for z in (24, 35.5, 47):                                 # windows punched in the anode
    c = bmesh.new(); prism(c, rrect(7.4, 5.6, 1.6), -20, 20); c.transform(AT(0, 0, z) @ RX(90)); anode = boolean(anode, bm_mesh("c", c, ("plate",)), "DIFFERENCE")
for z in (19, 30, 41.5, 52):                             # stiffening ribs
    b = rbox(10.5, 16.2, 1.0, .35, "plate", 2); anode = join("anode", [(anode, None), (b, AT(0, 0, z))], ("plate",))
it = [(base, None), (ring, None), (shade(anode, 30), None)]
for z in (12.4, 58.2):
    d = bmesh.new(); prism(d, stadium(21, 30.6, 14) @ np.array([[0, 1], [1, 0]]), 0, .7); it.append((shade(bm_mesh("mica", d, ("mica",)), 30), AT(0, 0, z)))
for x, y in ((-11.6, 0), (11.6, 0), (-3.4, 0), (3.4, 0), (0, 5.6), (0, -5.6)): it.append((turned([(.55, 3), (.55, 62.5), (.01, 62.6)], 10, "silver"), AT(x, y, 0)))
hal = tube([(8 * math.cos(a), 8 * math.sin(a), 68) for a in np.linspace(0, 2 * math.pi, 40)], .5, 8, ("silver",)); it.append((hal, None))
it.append((turned([(.5, 58), (.5, 68)], 8, "silver"), AT(8, 0, 0)))
put("valve", join("valve", it, ("rubber", "alloy", "plate", "mica", "silver")))
ht = join("heat", [(turned([(1.5, 11), (1.55, 61), (1.2, 61.6), (.01, 61.8)], 20, "heater"), AT(-2.2, 0, 0)), (turned([(1.5, 11), (1.55, 61), (1.2, 61.6), (.01, 61.8)], 20, "heater"), AT(2.2, 0, 0))], ("heater",)); put("valve_heater", ht)
# ECC83: the small ones, two triodes side by side
gs = [(9.6, 0), (10.0, 2), (10.1, 36)] + [(10.1 * math.cos(a) ** .8 + .01, 36 + 7 * math.sin(a)) for a in np.linspace(.1, 1.3, 12)] + [(1.6, 44.5), (1.2, 47), (.01, 47.6)]
put("small_glass", turned(gs, 48, "glass")); put("small_getter", turned([(r - .4, z - .4) for r, z in gs if z > 37][:12], 48, "silver"))
it = [(turned([(10.4, -14), (11.4, -13), (11.4, 0), (10.2, .6)], 48, "alloy"), None)]
for sx in (-1, 1):
    b = bmesh.new(); prism(b, rrect(7.6, 9.6, 2.2), 0, 21, .3); it.append((shade(bm_mesh("p", b, ("plate",)), 30), AT(sx * 4.4, 0, 9)))
for z in (7.4, 31): d = bmesh.new(); prism(d, stadium(12, 18.6, 10) @ np.array([[0, 1], [1, 0]]), 0, .5); it.append((shade(bm_mesh("mica", d, ("mica",)), 30), AT(0, 0, z)))
put("small", join("small", it, ("alloy", "plate", "mica")))
put("small_heater", join("sh", [(turned([(.8, 5), (.8, 33.6), (.01, 34)], 12, "heater"), AT(sx * 4.4, 0, 0)) for sx in (-1, 1)], ("heater",)))

# transformers and the tray everything stands on
lam = bmesh.new()
for i in range(26): prism(lam, rrect(92, 78, 2), i * 2.6, i * 2.6 + 2.2, .3)
tr = join("trafo", [(shade(bm_mesh("lam", lam, ("plate",)), 20), RX(90) @ AT(0, 39, -34)), (rbox(64, 96, 60, 10, "black", 4), AT(0, 0, 9)), (rbox(104, 74, 5, 1, "alloy", 2), None)], ("plate", "black", "alloy")); put("trafo", tr)
tray = rbox(640, 170, 60, 3, "alloy", 2); put("tray", tray)

# --------------------------------------------------------------------------
# quarter-inch plug: tip at -x end, cable leaves towards +x
prof = [(.01, -31.2), (1.1, -31), (2.5, -28.6), (3.1, -26.9), (3.1, -26.2), (2.1, -24.9), (2.05, -24.2), (3.1, -22.4), (3.12, -21.2)]
tipm = turned(prof, 40, "brass"); ins = turned([(3.12, -21.2), (3.14, -21.1), (3.14, -20.2), (3.12, -20.1)], 40, "rubber"); slv = turned([(3.12, -20.1), (3.15, -20), (3.15, 0)], 40, "brass")
brl = turned([(3.2, 0), (6.6, 0), (7.4, .8), (7.4, 4.5), (6.8, 5.2), (6.8, 6.4), (7.4, 7.0), (7.4, 38), (6.4, 40.4), (4.6, 41.2), (4.4, 41.2)], 48, "alloy")
rlf = turned([(4.4, 40)] + [(3.9 - .02 * i + (.35 if i % 4 < 2 else 0), 41 + i * 1.3) for i in range(22)], 32, "rubber")
pm = join("plug", [(tipm, None), (ins, None), (slv, None), (brl, None), (rlf, None)], ("brass", "rubber", "alloy")); pm.transform(RY(90)); put("plug", pm)

# --------------------------------------------------------------------------
# stage lamp hanging from its yoke: beam leaves along -z
can = turned([(.01, 128), (52, 126), (74, 112), (82, 92), (84, 20), (92, 10), (92, -72), (89, -78), (86, -78), (84, -70), (80, 10)], 48, "black")
fins = [(turned([(86, z), (90, z + 1), (90, z + 5), (86, z + 6)], 48, "black"), None) for z in (30, 42, 54, 66, 78)]
yk = [(rbox(10, 34, 150, 3, "black", 2), AT(sx * 102, 0, 0)) for sx in (-1, 1)] + [(rbox(214, 34, 10, 3, "black", 2), AT(0, 0, 146)), (turned([(16, 0), (16, 60), (.01, 60)], 20, "alloy"), AT(0, 0, 156))]
put("lamp", join("lamp", [(can, None), *fins, *yk], ("black", "alloy")))
put("lamp_lens", turned([(84, -66), (60, -70.5), (30, -73), (.01, -74)], 48, "lens"))

# one bay of truss, a metre long, running along x
TR = 145; it = []
for y in (-TR, TR):
    for z in (-TR, TR): c = turned([(24, 0), (24, 1000)], 14, "alloy"); it.append((c, AT(0, y, z) @ RY(90)))
def strut(a, b, r=9):
    a, b = Vector(a), Vector(b); d = b - a; it.append((turned([(r, 0), (r, d.length)], 8, "alloy"), Matrix.Translation(a) @ d.to_track_quat("Z", "Y").to_matrix().to_4x4()))
for s in (-TR, TR):
    for k in range(2):
        x = k * 500; strut((x, s, -TR), (x + 250, s, TR)); strut((x + 250, s, TR), (x + 500, s, -TR)); strut((x, -TR, s), (x + 250, TR, s)); strut((x + 250, TR, s), (x + 500, -TR, s))
put("truss", join("truss", it, ("alloy",)))

# --------------------------------------------------------------------------
# the sign: channel letters full of bulbs
bulbs = {}
for word in ("Vivek", "Patel"):
    size = 1250
    face = text_mesh(word, size, font="GrenzeGotisch-Black.ttf", mat="signback", res=5)
    co = np.array([v.co for v in face.vertices])[:, :2]; lo, hi = co.min(0), co.max(0)
    cu = bpy.data.curves.new("w", "FONT"); cu.body = word; cu.size = size; cu.font = kit.FONT["GrenzeGotisch-Black.ttf"]; cu.align_x = cu.align_y = "CENTER"; cu.resolution_u = 5; cu.extrude = 62; cu.fill_mode = "NONE"
    ob = link(bpy.data.objects.new("w", cu), TMP); dg = bpy.context.evaluated_depsgraph_get(); wall = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), depsgraph=dg); bpy.data.objects.remove(ob)
    wall.materials.clear(); wall.materials.append(MAT["signwall"])
    # triangles of the face, to test which points are inside it
    tri = []
    face.calc_loop_triangles()
    for t in face.loop_triangles: tri.append([tuple(face.vertices[i].co)[:2] for i in t.vertices])
    tri = np.array(tri)
    edges = {}
    for t in face.loop_triangles:
        for a, b in ((0, 1), (1, 2), (2, 0)): e = tuple(sorted((t.vertices[a], t.vertices[b]))); edges[e] = edges.get(e, 0) + 1
    rim = np.array([[tuple(face.vertices[i].co)[:2] for i in e] for e, c in edges.items() if c == 1])

    def inside(p):
        a, b, c = tri[:, 0], tri[:, 1], tri[:, 2]; s = lambda u, v, w: (u[:, 0] - w[:, 0]) * (v[:, 1] - w[:, 1]) - (v[:, 0] - w[:, 0]) * (u[:, 1] - w[:, 1])
        P = np.broadcast_to(p, a.shape); d1, d2, d3 = s(P, a, b), s(P, b, c), s(P, c, a); return bool((((d1 >= 0) & (d2 >= 0) & (d3 >= 0)) | ((d1 <= 0) & (d2 <= 0) & (d3 <= 0))).any())

    def edge_dist(p):
        a, b = rim[:, 0], rim[:, 1]; e = b - a; t = np.clip(((p - a) * e).sum(1) / (e * e).sum(1), 0, 1); return float(np.linalg.norm(a + e * t[:, None] - p, axis=1).min())
    # grow outwards from the fattest parts, keeping bulbs evenly apart
    rng = np.random.default_rng(7); step = 15; cand = []
    for x in np.arange(lo[0], hi[0], step):
        for y in np.arange(lo[1], hi[1], step):
            p = np.array([x, y])
            if inside(p):
                d = edge_dist(p)
                if d > 24: cand.append((min(d, 60) + rng.random() * 2, x, y))
    cand.sort(reverse=True); got = []
    for d, x, y in cand:
        if all((x - a) ** 2 + (y - b) ** 2 > 64 ** 2 for a, b in got): got.append((x, y))
    bulbs[word] = dict(w=round(float(hi[0] - lo[0]) * .01, 4), h=round(float(hi[1] - lo[1]) * .01, 4), at=[[round((x - (lo[0] + hi[0]) / 2) * .01, 4), round((y - (lo[1] + hi[1]) / 2) * .01, 4)] for x, y in sorted(got)])
    mid = AT(-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, 0)
    sg = join(f"sign_{word}", [(wall, mid), (face, AT(0, 0, -58) @ mid)], ("signwall", "signback")); sg.transform(RX(90)); put(f"sign_{word}", shade(sg, 30))
    print(word, len(got), "bulbs", bulbs[word]["w"], "x", bulbs[word]["h"], "dm")

(OUT / "bulbs.json").write_text(json.dumps(bulbs))
for me in {o.data for o in COL.objects}:
    n = np.empty(len(me.corner_normals) * 3); me.corner_normals.foreach_get("vector", n); me.transform(Matrix.Scale(.01, 4)); me.normals_split_custom_set(n.reshape(-1, 3).tolist())
bpy.data.collections.remove(TMP); bpy.data.collections.remove(WHOLE)
for me in [m for m in bpy.data.meshes if m.users == 0]: bpy.data.meshes.remove(me)
bpy.ops.export_scene.gltf(filepath=str(OUT / "rig_raw.glb"), export_format="GLB", export_yup=True, export_apply=False, export_materials="EXPORT", export_texcoords=False, export_normals=True, export_animations=False, export_extras=False)
bpy.ops.wm.save_as_mainfile(filepath=str(HERE / "rig.blend"), compress=True)
for o in COL.objects: print(f"  {o.name:16s} {sum(len(p.vertices) - 2 for p in o.data.polygons):7d} triangles  size {tuple(round(v, 2) for v in o.dimensions)}")
print("glb", round((OUT / "rig_raw.glb").stat().st_size / 1e6, 2), "MB")
