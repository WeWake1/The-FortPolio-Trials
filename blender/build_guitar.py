"""Build the GRX40 as real, separate parts, then saw the body into blocks.

    blender -b -P build_guitar.py

Reads   reference/outline.json   (traced from the official photo)
Writes  guitar.blend             (open this one to look around)
        build/guitar_raw.glb     (squeezed into public/model by `npm run model`)
        build/parts.json         (what every part is, for poses.py and the site)

Units are millimetres while modelling and decimetres in the exported file.
Frame: origin on the string centre line at the saddles, +X to the headstock,
+Y to the bass side, +Z out of the front. The front of the body is z = 0.
"""
import json
import math
import pathlib
import sys
import time

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.geometry import delaunay_2d_cdt

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from kit import *  # noqa: E402,F401,F403

T0 = time.time()
REF = json.loads((HERE / "reference" / "outline.json").read_text())
PT = {k: np.array(v) for k, v in REF["points"].items()}
S = 0.01                       # mm -> dm

SCALE_LEN = 648.0
BODY_T = 42.0                  # body thickness
LAYERS = 4
LAYER_T = BODY_T / LAYERS      # 10.5 mm
MOD_L, MOD_W = 76.0, 38.0      # one sawn block
GRID_X0, GRID_Y0 = -194.7, -159.7
KERF = 0.12                    # a saw takes a little
CHAMFER = 0.55
GUARD_T = 2.3
FB_TOP = 10.5                  # fretboard surface above the body
FB_T = 6.0
POCKET = 10.5                  # neck pocket depth: exactly one layer

print(f"[{time.time() - T0:5.1f}s] helpers ready")

# --------------------------------------------------------------------------
# neck geometry shared by everything that touches it
def fret_x(n):
    return SCALE_LEN * 2 ** (-n / 12)


def neck_w(x):
    return 42.0 + 15.0 * (SCALE_LEN - np.asarray(x, float)) / (SCALE_LEN - fret_x(22))


FB_START = 174.4
FB_R = 305.0
crown = lambda y: FB_R - np.sqrt(FB_R ** 2 - np.asarray(y, float) ** 2)

# --------------------------------------------------------------------------
# body
BODY = np.array(REF["body"])
R = 7.5
p0, p1 = PT["bevel"]
u = np.array([-(p1 - p0)[1], (p1 - p0)[0]]); u /= np.linalg.norm(u)           # towards the outer edge
ARM = math.radians(8.6)
RIB = math.radians(12.0)
rib0 = p0 + np.array([28.0, 8.0])


def body_field(d2, x, y, z):
    qx, qz = d2 + R, np.abs(z + BODY_T / 2) - (BODY_T / 2 - R)
    d = np.minimum(np.maximum(qx, qz), 0) + np.hypot(np.maximum(qx, 0), np.maximum(qz, 0)) - R
    s = (x - p0[0]) * u[0] + (y - p0[1]) * u[1]
    arm = z * math.cos(ARM) + s * math.sin(ARM)                                # forearm bevel
    d = smax(d, arm, 1.6)
    s2 = (x - rib0[0]) * u[0] + (y - rib0[1]) * u[1]
    rib = -(z + BODY_T) * math.cos(RIB) + s2 * math.sin(RIB)                   # rib cut at the back
    return smax(d, rib, 9.0)


t = np.linspace(-.06, 1.06, 40)[:, None]
CREASE = [p0 + (p1 - p0) * t + u * o for o in (-5.2, -3.2, -1.2, 1.2, 3.2, 5.2)]
RINGS = [0.35, 1.0, 1.9, 3.1, 4.6, 6.2, 7.8]
body = solid("body_whole", BODY, body_field, -BODY_T / 2, 2.0, -BODY_T - 2, RINGS, 13.0, None, ("paint", "wood"), step=3.4, creases=CREASE)

# neck pocket, one layer deep, closed by the neck
xa, xb = FB_START - .2, 330.0
wa, wb = neck_w(xa) / 2 + .15, neck_w(xb) / 2 + .15
pk = bmesh.new()
prism(pk, [(xa, -wa), (xb, -wb), (xb, wb), (xa, wa)], -POCKET, 20.0, 0, 1)
body = boolean(body, bm_mesh("pocket", pk, ("paint", "wood")), "DIFFERENCE")
body.name = "body_whole"
field_normals(body, body_field, BODY)
print(f"[{time.time() - T0:5.1f}s] body: {len(body.polygons)} faces")

# --- the saw. Slivers stay with their neighbour, everything else becomes a block.
gx = np.arange(GRID_X0, BODY[:, 0].max(), MOD_L); gy = np.arange(GRID_Y0, BODY[:, 1].max(), MOD_W)
ss = 24
fx, fy = np.meshgrid((np.arange(ss) + .5) / ss, (np.arange(ss) + .5) / ss)
cells = {}
for i, x in enumerate(gx):
    for j, y in enumerate(gy):
        q = np.c_[x + fx.ravel() * MOD_L, y + fy.ravel() * MOD_W]
        cells[i, j] = float((sdf(BODY, q) < -.3).mean())
MERGE = .085
hosts = {k: [k] for k, a in cells.items() if a >= MERGE}
for (i, j), a in sorted(cells.items(), key=lambda kv: kv[1]):
    if 0.002 < a < MERGE:
        near = [(cells.get(k, 0), k) for k in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1))
                if k in hosts and len(hosts[k]) == 1]
        if near:
            hosts[max(near)[1]].append((i, j))

n_body = 0
for lay in range(LAYERS):
    z1 = -lay * LAYER_T; z0 = z1 - LAYER_T
    for host, group in sorted(hosts.items()):
        lo = np.array([min(gx[i] for i, _ in group), min(gy[j] for _, j in group), z0])
        hi = np.array([max(gx[i] for i, _ in group) + MOD_L, max(gy[j] for _, j in group) + MOD_W, z1])
        # let the outer layers run past the surface so the paint is what closes them
        lo_, hi_ = lo + KERF / 2, hi - KERF / 2
        if lay == 0: hi_[2] = 3.0
        if lay == LAYERS - 1: lo_[2] = -BODY_T - 3.0
        cut = chamfer_box(lo_, hi_, CHAMFER, ("paint", "wood"), 1)
        me = boolean(body, cut, "INTERSECT")
        if len(me.polygons) < 4:
            continue
        bm = bmesh.new(); bm.from_mesh(me)
        # a cut can leave loose islands (the pocket splits blocks): keep the biggest
        seen, isl = set(), []
        for f in bm.faces:
            if f in seen: continue
            st, grp = [f], []
            seen.add(f)
            while st:
                g_ = st.pop(); grp.append(g_)
                for e in g_.edges:
                    for h_ in e.link_faces:
                        if h_ not in seen: seen.add(h_); st.append(h_)
            isl.append(grp)
        if len(isl) > 1:
            isl.sort(key=lambda g_: -sum(f.calc_area() for f in g_))
            bmesh.ops.delete(bm, geom=[f for g_ in isl[1:] for f in g_], context="FACES")
        vol = abs(bm.calc_volume())
        if vol < 500:                                                         # under half a cm3: sawdust
            bm.free(); continue
        bm.to_mesh(me); bm.free()
        field_normals(me, body_field, BODY)
        area = np.zeros(6); painted = 0.0
        for p in me.polygons:
            if p.material_index == 0:
                painted += p.area; n_ = p.normal; a = int(np.argmax(np.abs(n_)))
                area[a * 2 + (n_[a] < 0)] += p.area
        c = recenter(me)
        dims = np.ptp(np.array([v.co for v in me.vertices]), axis=0)
        fill = vol / (MOD_L * MOD_W * LAYER_T)
        full = fill > .955 and dims[0] < MOD_L + .5 and dims[1] < MOD_W + .5
        kind = "full" if full else ("near" if fill > .55 else "odd")
        name = f"body_{lay}_{host[0]}_{host[1]}"
        me.name = name
        add_part(name, me, "body", c, kind=kind, layer=lay, cell=[int(host[0]), int(host[1])], volume=round(vol, 1),
                 paint=dict(px=round(area[0], 1), nx=round(area[1], 1), py=round(area[2], 1), ny=round(area[3], 1), pz=round(area[4], 1), nz=round(area[5], 1)))
        n_body += 1
kinds = {k: sum(1 for p in PARTS if p["kind"] == k) for k in ("full", "near", "odd")}
print(f"[{time.time() - T0:5.1f}s] body sawn into {n_body}: {kinds}")

# --------------------------------------------------------------------------
# pickguard: three-ply, bevelled, sawn on the same grid
GUARD = np.array(REF["pickguard"])


def guard_mesh():
    lv = [(0.0, 0.02), (0.0, .55), (-.45, 1.0), (-1.05, 1.6), (-1.75, GUARD_T)]
    rim = resample(GUARD, 2.6)
    d = np.roll(rim, -1, 0) - np.roll(rim, 1, 0); d /= np.linalg.norm(d, axis=1)[:, None]
    nor = np.c_[-d[:, 1], d[:, 0]]
    # the bevel narrows wherever the outline pinches to a point
    n = len(rim); V, F, M = [], [], []
    room = np.full(n, 1.75)
    for d_ in np.linspace(1.75, .1, 24):
        bad = sdf(GUARD, rim + nor * d_) > -d_ * .93
        room[bad] = np.minimum(room[bad], d_ * .8)
    for _ in range(3):                                  # and eases back out
        room = np.minimum(room, np.minimum(np.roll(room, 1), np.roll(room, -1)) + .12)
    for _ in range(2):
        room = np.minimum(room, (np.roll(room, 1) + room + np.roll(room, -1)) / 3)
    rings = []
    for off, z in lv:
        q = rim - nor * (off / 1.75 * room)[:, None]
        rings.append(q); V += [(x, y, z) for x, y in q]
    for k, m in ((0, 0), (1, 0), (2, 1), (3, 0)):
        for i in range(n):
            F.append((k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i)); M.append(m)
    for k, flip in ((0, True), (len(lv) - 1, False)):
        res = delaunay_2d_cdt([Vector(p) for p in rings[k]], [], [list(range(n))], 1, 1e-6)
        if len(res[0]) != n:
            raise RuntimeError("pickguard outline crosses itself")
        for t in res[2]:
            t = [res[3][i][0] for i in t]; p = rings[k][t]
            if (cross2(p[1] - p[0], p[2] - p[0]) > 0) == flip: t = t[::-1]
            F.append(tuple(k * n + i for i in t)); M.append(0)
    return mesh_from("guard_whole", V, F, ("plastic", "black"), M)


guard = guard_mesh()
n_g = 0
for host, group in sorted({(i, j): [(i, j)] for i in range(len(gx)) for j in range(len(gy))}.items()):
    x, y = gx[host[0]], gy[host[1]]
    me = boolean(guard, chamfer_box((x + .06, y + .06, -2), (x + MOD_L - .06, y + MOD_W - .06, 6), 0, ("plastic", "black"), 0), "INTERSECT")
    if len(me.polygons) < 4: continue
    bm = bmesh.new(); bm.from_mesh(me); vol = abs(bm.calc_volume()); bm.free()
    if vol < 180: continue
    shade(me, 20); c = recenter(me); name = f"guard_{host[0]}_{host[1]}"; me.name = name
    f_ = vol / (MOD_L * MOD_W * GUARD_T)
    add_part(name, me, "guard", c, kind="full" if f_ > .97 else ("near" if f_ > .5 else "odd"), volume=round(vol, 1)); n_g += 1
shade(guard, 20)
print(f"[{time.time() - T0:5.1f}s] pickguard sawn into {n_g}")

# --------------------------------------------------------------------------
# neck: one shape from heel to headstock
HEAD = np.array(REF["headstock"])
FB_BOT = FB_TOP - FB_T
HEAD_TOP = FB_BOT - 3.2
HEAD_T = 14.0
NECK_END = 662.6


def neck_depth(x):                                     # below the fretboard
    x = np.asarray(x, float)
    d = np.interp(x, [170, 250, 324, 611, 648, 700], [15.0, 15.0, 15.5, 13.5, 13.4, 13.4])
    return d


def neck_outline():
    xs = np.r_[np.linspace(FB_START, 652, 90)]
    up = np.c_[xs, neck_w(xs) / 2]
    h = HEAD[HEAD[:, 0] > 668]
    # walk the headstock from the lower corner round to the upper one
    st = np.argmin(np.hypot(h[:, 0] - 668, h[:, 1] + 21)); h = np.roll(h, -st, 0)
    if np.hypot(*(h[1] - h[0])) > 10: h = np.roll(h, -1, 0)
    if h[len(h) // 4, 1] > h[-len(h) // 4, 1]: h = h[::-1]
    lower = up * [1, -1]
    return np.vstack([lower, h, up[::-1]])


NECK = resample(neck_outline(), 1.2)
a2 = .5 * np.sum(NECK[:, 0] * np.roll(NECK[:, 1], -1) - np.roll(NECK[:, 0], -1) * NECK[:, 1])
if a2 < 0: NECK = NECK[::-1]


def step(x, a, b):
    t_ = np.clip((x - a) / (b - a), 0, 1); return t_ * t_ * (3 - 2 * t_)


def neck_field(d2, x, y, z):
    x = np.asarray(x, float)
    half = neck_w(np.minimum(x, 655)) / 2
    head = step(x, 657, 700)                           # 0 on the shaft, 1 on the headstock
    # top: flat under the fretboard, then a scoop down to the headstock face
    top = FB_BOT + (HEAD_TOP - FB_BOT) * step(x, NECK_END + .5, NECK_END + 20)
    # back: a rounded D on the shaft, square in the pocket, flat behind the head
    square = 1 - step(x, 238, 292)
    p = 2.35 + 9 * square
    dep = neck_depth(x)
    yy = np.minimum(np.abs(y) / half, 1.0)
    dshape = dep * np.power(np.clip(1 - yy ** p, 0, 1), 1 / p)
    back_shaft = FB_BOT - np.maximum(dshape, .9)
    er = 2.2
    e = np.clip((er + d2) / er, 0, 1)                  # headstock edge rounding
    back_head = HEAD_TOP - HEAD_T + er * (1 - np.sqrt(np.clip(1 - e * e, 0, 1)))
    back = back_shaft * (1 - head) + back_head * head
    et = np.clip((1.4 + d2) / 1.4, 0, 1) * head
    top = top - 1.4 * (1 - np.sqrt(np.clip(1 - et * et, 0, 1)))
    return np.maximum(z - top, back - z)


neck_me = solid("neck", NECK, neck_field, HEAD_TOP - 1.0, 12, -20, [.3, 1.0, 2.3, 4.4, 7.6, 12], 11.0,
                np.c_[np.repeat(np.linspace(NECK_END, NECK_END + 24, 9), 9), np.tile(np.linspace(-20, 20, 9), 9)], ("maple",), step=5.0)
field_normals(neck_me, neck_field, NECK, limit=60)
items = [(neck_me, None)]
# the strip of fretboard behind the nut stays with the neck
strip = chamfer_box((653.2, -21, FB_BOT), (NECK_END, 21, FB_TOP - .6), .3, ("jatoba",)); items.append((strip, None))
hole = bmesh.new(); cyl(hole, 3.4, 3.4, HEAD_TOP - .4, HEAD_TOP + .55, 18, 0)     # truss rod access
hm = bm_mesh("hole", hole, ("black",)); items.append((hm, Matrix.Translation((671.5, 0, -.05))))
logo = text_mesh("Vivek", 36, font="GrenzeGotisch-Black.ttf", res=6)
ang = math.radians(-6.5)
items.append((logo, Matrix.Translation((770, -19.5, HEAD_TOP + .06)) @ Matrix.Rotation(ang, 4, "Z")))
line = bmesh.new(); prism(line, [(0, 0), (62, 0), (60, 1.6), (-.6, 1.6)], 0, .05)
items.append((bm_mesh("line", line, ("decal",)), Matrix.Translation((742, -31.5, HEAD_TOP + .04)) @ Matrix.Rotation(ang * .55, 4, "Z")))
# join keeps custom normals only if we put them back afterwards
neck_all = join("neck", items, ("maple", "jatoba", "black", "decal"))
nl = len(neck_me.loops)


def join_normals(dst, src):
    a = np.empty(len(src.corner_normals) * 3); src.corner_normals.foreach_get("vector", a); a = a.reshape(-1, 3)
    b = np.empty(len(dst.corner_normals) * 3); shade(dst, 30); dst.corner_normals.foreach_get("vector", b); b = b.reshape(-1, 3)
    b[:len(a)] = a
    dst.shade_smooth(); dst.normals_split_custom_set([tuple(v) for v in b])


join_normals(neck_all, neck_me)
add_part("neck", neck_all, "neck", recenter(neck_all, (0, 0, 0)))
print(f"[{time.time() - T0:5.1f}s] neck: {len(neck_all.polygons)} faces")

# --------------------------------------------------------------------------
# fretboard slabs (sawn at the frets), frets and nut
DOTS = {3: [0], 5: [0], 7: [0], 9: [0], 12: [-13.6, 13.6], 15: [0], 17: [0], 19: [0], 21: [0]}


def slab(xa, xb, dots):
    ny = 12; bm = bmesh.new(); c = .28
    secs = [(xa, c), (xa + c, 0), (xb - c, 0), (xb, c)]
    rows = []
    for x, dz in secs:
        w = float(neck_w(x)) / 2 - .02
        ys = np.linspace(-w, w, ny + 1)
        rows.append(([bm.verts.new((x, y, FB_TOP - float(crown(y)) - dz)) for y in ys],
                     [bm.verts.new((x, y, FB_BOT + .02)) for y in (-w, w)]))
    for (a, ab), (b, bb) in zip(rows, rows[1:]):
        for i in range(ny): bm.faces.new((a[i], b[i], b[i + 1], a[i + 1]))
        bm.faces.new((ab[0], bb[0], b[0], a[0])); bm.faces.new((a[-1], b[-1], bb[1], ab[1])); bm.faces.new((ab[1], bb[1], bb[0], ab[0]))
    a, ab = rows[0]; bm.faces.new([ab[0]] + a + [ab[1]]); a, ab = rows[-1]; bm.faces.new(([ab[0]] + a + [ab[1]])[::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    for y in dots:
        d_ = bmesh.new(); cyl(d_, 3.1, 3.1, -1, .06, 22, 1)
        d_.transform(Matrix.Translation(((xa + xb) / 2, y, FB_TOP - float(crown(y)))) @ Matrix.Rotation(-math.asin(y / FB_R), 4, "X"))
        tm = bpy.data.meshes.new("d"); d_.to_mesh(tm); d_.free(); bm.from_mesh(tm); bpy.data.meshes.remove(tm)
    return shade(bm_mesh("slab", bm, ("jatoba", "pearl")), 28)


edges = [FB_START] + [fret_x(n) for n in range(21, 0, -1)] + [SCALE_LEN]
for k in range(22):
    n = 22 - k                                         # the slab in front of fret n (12 carries two dots)
    xa, xb = edges[k], edges[k + 1]
    dots = DOTS.get(n, []) if n != 22 else []
    me = slab(xa + .05, xb - .05, dots); c = recenter(me); nm = f"slab_{n:02d}"; me.name = nm
    add_part(nm, me, "slab", c, index=n, length=round(xb - xa, 2))


def fret(n):
    x = fret_x(n); w = float(neck_w(x)) / 2 - .15; seg = 10; ys = np.linspace(-w, w, seg + 1)
    prof = [(-.3, -2.0), (-.3, -.02), (-1.25, 0), (-1.2, .5), (-.72, .98), (0, 1.15), (.72, .98), (1.2, .5), (1.25, 0), (.3, -.02), (.3, -2.0)]
    bm = bmesh.new(); rows = []
    for i, y in enumerate(ys):
        z = -float(crown(y)); e = .55 if i in (0, seg) else 0
        rows.append([bm.verts.new((px, y + (e * (pz if pz > 0 else 0) * (1 if i == 0 else -1)), pz + z)) for px, pz in prof])
    m = len(prof)
    for a, b in zip(rows, rows[1:]):
        for i in range(m): bm.faces.new((a[i], a[(i + 1) % m], b[(i + 1) % m], b[i]))
    bm.faces.new(rows[0][::-1]); bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return shade(bm_mesh(f"fret_{n:02d}", bm, ("steel",)), 40), x, 2 * w


for n in range(1, 23):
    me, x, w = fret(n); add_part(me.name, me, "fret", (x, 0, FB_TOP), index=n, length=round(w, 2))

nut = chamfer_box((-2.4, -21, -3.5), (2.4, 21, 3.0), .6, ("black",)); add_part("nut", nut, "nut", (SCALE_LEN + 2.6, 0, FB_TOP - .6))

# --------------------------------------------------------------------------
# screws: one mesh, used everywhere
def screw(r, h, shaft_r, shaft_l, name):
    bm = bmesh.new()
    lathe(bm, [(shaft_r * .3, -shaft_l), (shaft_r, -shaft_l * .82), (shaft_r, -.2), (r, 0), (r, h * .35), (r * .82, h * .75), (r * .5, h)], 18, 0, True)
    me = bm_mesh(name, bm, ("chrome", "black"))
    for a in (0, 90):                                   # cross recess
        me = boolean(me, _bar(r, h, a), "DIFFERENCE")
    me.name = name
    return shade(me, 35)


def _bar(r, h, a):
    bm = bmesh.new(); prism(bm, [(-r * .62, -r * .13), (r * .62, -r * .13), (r * .62, r * .13), (-r * .62, r * .13)], h * .35, h * 2, 0, 1)
    bm.transform(Matrix.Rotation(math.radians(a + 20), 4, "Z")); return bm_mesh("bar", bm, ("chrome", "black"))


SCREW = screw(2.75, 1.5, 1.35, 13, "screw"); SCREW_S = screw(1.9, 1.1, .95, 9, "screw_small"); BOLT = screw(4.4, 2.4, 2.2, 38, "bolt")
Q = lambda ax, deg: Matrix.Rotation(math.radians(deg), 3, ax).to_quaternion()
for i, (x, y) in enumerate(PT["guard_screws"]): add_part(f"screw_guard_{i}", SCREW, "screw", (x, y, GUARD_T), Q("Z", 37 * i))
for i, (x, y) in enumerate(PT["pickup_screws"]): add_part(f"screw_pickup_{i}", SCREW_S if i < 2 else SCREW, "screw", (x, y, GUARD_T), Q("Z", 53 * i))
for i, (x, y) in enumerate(PT["switch_screws"]): add_part(f"screw_switch_{i}", SCREW, "screw", (x, y, GUARD_T), Q("Z", 20 + 60 * i))

# --------------------------------------------------------------------------
# pickups
def cover(w, l, z0, z1, mat, name, seg=22):
    o = stadium(w, l, seg); bm = bmesh.new(); n = len(o); c = 1.6
    lv = [(z0, 0), (z1 - c, 0)] + [(z1 - c * (1 - math.sin(a)), c * (1 - math.cos(a))) for a in np.linspace(0, math.pi / 2, 8)[1:]]
    rings = []
    nr = np.roll(o, -1, 0) - np.roll(o, 1, 0); nr /= np.linalg.norm(nr, axis=1)[:, None]; nr = np.c_[-nr[:, 1], nr[:, 0]]
    for z, ins in lv: rings.append([bm.verts.new((*(o[i] + nr[i] * ins), z)) for i in range(n)])
    for a, b in zip(rings, rings[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(rings[-1]); bm.faces.new(rings[0][::-1])
    return shade(bm_mesh(name, bm, (mat,)), 40)


PU_TOP = GUARD_T + 4.6
SY = PT["strings_bridge"][:, 1]
sy_at = lambda x: SY * (1 - np.clip(x, 0, 648) / 648) + np.linspace(17.5, -17.5, 6) * np.clip(x, 0, 648) / 648
POLE = bmesh.new(); lathe(POLE, [(2.45, -13), (2.45, .02), (2.42, .13), (2.33, .24), (2.2, .31), (2.02, .35)], 40, 0, True); POLE = shade(bm_mesh("pole", POLE, ("steel",)), 34)
COVER = cover(18.0, 70.4, -13.0, 0.0, "plastic", "single")
for nm, key in (("middle", "middle"), ("neck", "neck_pu")):
    x = PT[key][:, 0].mean(); y = PT[key][:, 1].mean()
    add_part(f"pickup_{nm}", COVER, "pickup", (x, y, PU_TOP), kind="single")
    for i, yy_ in enumerate(np.linspace(26, -26, 6)): add_part(f"pole_{nm}_{i}", POLE, "pole", (x, y + yy_, PU_TOP))
hb = PT["humbucker"]; hx, hy = hb.mean(0)
BOB = cover(16.7, 68.6, -12.0, 0.0, "plastic", "bobbin")
base = bmesh.new(); prism(base, rrect(38.6, 69.4, 3.0), -11.5, 0, .3); base = shade(bm_mesh("hb_base", base, ("black",)), 30)
add_part("pickup_base", base, "pickup", (hx, hy, GUARD_T + .12), kind="base")
for s_, nm in ((-1, "a"), (1, "b")):
    x = hx - 2.0 + s_ * 8.4
    add_part(f"pickup_bobbin_{nm}", BOB, "pickup", (x, hy, PU_TOP - .4), kind="bobbin")
    for i, yy_ in enumerate(np.linspace(25.6, -25.6, 6)): add_part(f"pole_bridge{nm}_{i}", POLE, "pole", (x, hy + yy_, PU_TOP - .4))

# --------------------------------------------------------------------------
# knobs and switch
def knob(label):
    bm = bmesh.new(); seg = 72
    prof = [(12.6, 0), (12.6, 1.0), (12.0, 1.7), (9.4, 4.4), (8.9, 5.2), (8.55, 12.6), (8.1, 13.5), (7.2, 13.9), (.01, 14.0)]
    lathe(bm, prof, seg, 0, False, wob=lambda k, i: (-.42 if (i % 3 == 0 and k in (5,)) else (-.42 if i % 3 == 0 and k == 4 else 0)))
    bm.faces.new([v for v in bm.verts if abs(v.co.z) < 1e-6][::-1])
    me = shade(bm_mesh("k", bm, ("plastic",)), 26); it = [(me, None)]
    tilt = math.atan2(4.4 - 1.7, 12.0 - 9.4)
    for n in range(1, 11):                             # 1-10 round the skirt
        a = math.radians(150 - (n - 1) * 33.0); tm = text_mesh(str(n), 3.1, mat="gold", res=1)
        mx = Matrix.Translation((10.75 * math.cos(a), 10.75 * math.sin(a), 3.12)) @ Matrix.Rotation(a, 4, "Z") @ Matrix.Rotation(tilt * .98, 4, "Y") @ Matrix.Rotation(math.radians(-90), 4, "Z")
        it.append((tm, mx))
    it.append((text_mesh(label, 3.4, mat="gold", res=1), Matrix.Translation((0, 0, 14.06))))
    tick = bmesh.new(); prism(tick, [(-.35, 0), (.35, 0), (.35, 2.6), (-.35, 2.6)], 0, .06); it.append((bm_mesh("tick", tick, ("gold",)), Matrix.Translation((0, 4.2, 14.0))))
    j = join(f"knob_{label.lower()}", it, ("plastic", "gold")); return shade(j, 26)


for lab, key in (("VOLUME", "volume"), ("TONE", "tone")):
    x, y = PT[key][0]; add_part(f"knob_{lab.lower()}", knob(lab), "knob", (x, y, GUARD_T + .3), Q("Z", 128))
sw = PT["switch"]; sc = sw.mean(0); sa = math.degrees(math.atan2(*(sw[1] - sw[0])[::-1]))
slot = bmesh.new(); prism(slot, rrect(27.5, 2.6, 1.2), -6, 0, 0); add_part("switch_slot", shade(bm_mesh("switch_slot", slot, ("black",)), 30), "switch", (*sc, GUARD_T + .05), Q("Z", sa), kind="slot")
tip = bmesh.new(); lathe(tip, [(1.1, -8), (1.1, 1.5), (2.5, 2.0), (3.0, 3.2), (2.7, 9.5), (2.1, 11.4), (1.1, 12.3), (.01, 12.5)], 20, 0, False)
add_part("switch_tip", shade(bm_mesh("switch_tip", tip, ("plastic",)), 45), "switch", (*sc, GUARD_T), Q("Z", sa), kind="tip")

# --------------------------------------------------------------------------
# bridge: plate, saddles, springs, screws, block and arm
bx0, bx1 = PT["bridge_plate"][:, 0]; by1, by0 = PT["bridge_plate"][:, 1]
plate = bmesh.new()
prism(plate, [(bx0, by1), (bx0, by0), (bx0 + 17, by0), (bx0 + 19.5, -38.5), (bx1 - 1.2, -38.5), (bx1, -37), (bx1, by1 - 1.2), (bx1 - 1.2, by1)][::-1], 0, 2.2, .5)
back = chamfer_box((bx0, -38.0, 1.8), (bx0 + 2.0, by1 - .6, 8.6), .5, ("chrome",))
pm = join("bridge_plate", [(bm_mesh("p", plate, ("chrome",)), None), (back, None)], ("chrome",)); shade(pm, 30)
c = recenter(pm); add_part("bridge_plate", pm, "bridge", (c.x, c.y, c.z + .02), kind="plate")


def saddle():
    b = chamfer_box((-14.5, -4.95, 0), (8.0, 4.95, 7.6), .8, ("chrome", "black"))
    s1 = bmesh.new(); prism(s1, rrect(12.5, 3.3, 1.5), 4.6, 12, 0, 1); b = boolean(b, bm_mesh("s", s1, ("chrome", "black")), "DIFFERENCE")
    s2 = chamfer_box((5.0, -6, 5.2), (12, 6, 12), 0, ("chrome", "black"), 0); b = boolean(b, s2, "DIFFERENCE")
    g_ = bmesh.new()
    for y in (-3.3, 3.3): cyl(g_, 1.35, 1.35, 2, 8.6, 12, 0, chamfer=.25, center=(5.2 - 2.2, y))
    return shade(join("saddle", [(b, None), (bm_mesh("g", g_, ("chrome",)), None)], ("chrome", "black")), 30)


SAD = saddle()
coil = [(math.cos(a) * 2.0, math.sin(a) * 2.0, a / (2 * math.pi) * 1.55) for a in np.linspace(0, 2 * math.pi * 5, 76)]
SPR = tube(coil, .38, 5, ("steel",), "spring"); recenter(SPR)
for i, y in enumerate(SY):
    j = [1.5, .4, -1.2, .8, -.6, -2.0][i]
    add_part(f"saddle_{i}", SAD, "saddle", (-1.0 + j, y, 2.3), index=i)
    add_part(f"spring_{i}", SPR, "spring", (-19.8 + j / 2, y, 6.2), Q("Y", 90))
    add_part(f"screw_saddle_{i}", SCREW_S, "screw", (bx0 - .1, y, 6.2), Q("Y", -90))
    add_part(f"screw_bridge_{i}", SCREW, "screw", (11.4, y, 2.25), Q("Z", 31 * i))
blk = chamfer_box((-9, -34, -36), (4, 34, 0), 1.0, ("steel",)); c = recenter(blk); blk.name = "block"; add_part("block", blk, "bridge", (c.x - 4, c.y, c.z - .1), kind="block")
arm = [tuple(p) for p in PT["arm"]]
az = [3.0, 11.5, 15.5, 17.0, 18.2, 18.8, 19.8, 22.5]
path = [(-17.5, -38.0, -9), (-17.5, -38.0, -2)] + [(-17.0, -38.0, 5)] + [(x, y, z) for (x, y), z in list(zip(arm, az))[1:]]
arm_me = tube(spline(path, 72), 2.55, 14, ("chrome",), "arm", np.r_[np.ones(69), .96, .8, .35]); c = recenter(arm_me)
add_part("arm", arm_me, "arm", c)
hook = [(0, 0, z) for z in np.linspace(0, 6, 4)]
tc = [(math.cos(a) * 3.6, math.sin(a) * 3.6, a / (2 * math.pi) * 1.9) for a in np.linspace(0, 2 * math.pi * 22, 22 * 12)]
TSP = tube(tc, .75, 5, ("steel",), "trem_spring"); recenter(TSP)
for i, y in enumerate((-15, 0, 15)): add_part(f"trem_spring_{i}", TSP, "spring", (58, y, -BODY_T + 7), Q("Y", 90), kind="trem")

# --------------------------------------------------------------------------
# back and sides
cov = bmesh.new(); prism(cov, rrect(112, 72, 4), 0, 1.8, .5); cov = bm_mesh("cover", cov, ("black",))
for (cx, cy, w, l) in ((-33, 0, 6, 46), (22, 13, 44, 7), (22, -10, 44, 7)):
    s_ = bmesh.new(); prism(s_, rrect(w, l, 2.9), -3, 5, 0, 0); s_.transform(Matrix.Translation((cx, cy, 0))); cov = boolean(cov, bm_mesh("s", s_, ("black",)), "DIFFERENCE")
cov.name = "back_cover"; add_part("back_cover", shade(cov, 30), "cover", (30, 0, -BODY_T), Q("X", 180))
for i, (x, y) in enumerate([(x, y) for x in (-21, 30, 81) for y in (-31.5, 31.5)]): add_part(f"screw_cover_{i}", SCREW, "screw", (x, y, -BODY_T - 1.8), Q("X", 180))
fer = bmesh.new(); lathe(fer, [(8.2, 0), (8.2, 1.1), (7.2, 2.1), (5.0, 2.1), (4.7, .8), (.01, .8)], 28, 0, False); FER = shade(bm_mesh("ferrule", fer, ("chrome",)), 35)
for i, (x, y) in enumerate([(196, 17), (233, 19), (196, -17), (222, -20)]):
    add_part(f"ferrule_{i}", FER, "bushing", (x, y, -BODY_T), Q("X", 180), kind="ferrule")
    add_part(f"bolt_{i}", BOLT, "screw", (x, y, -BODY_T - .9), Q("X", 180), kind="bolt")
jx, jy = PT["jack"][0]; k = np.argmin(np.hypot(*(BODY - [jx, jy]).T)); tg = BODY[(k + 5) % len(BODY)] - BODY[k - 5]; jd = math.degrees(math.atan2(tg[1], tg[0]))
jm = bmesh.new(); prism(jm, rrect(36, 26, 3), 0, 2.4, .6); lathe(jm, [(6.4, 2.4), (6.4, 4.0), (5.6, 4.6), (3.4, 4.6), (3.2, 2.0), (.01, 2.0)], 24, 1, False)
JACK = shade(bm_mesh("jack", jm, ("black", "chrome")), 30)
fr = Matrix(((math.cos(math.radians(jd)), 0, math.sin(math.radians(jd))), (math.sin(math.radians(jd)), 0, -math.cos(math.radians(jd))), (0, 1, 0)))
jq = fr.to_quaternion(); jc = Vector((*BODY[k], -BODY_T / 2)); add_part("jack", JACK, "jack", jc, jq)
for i, (a, b) in enumerate(((14.6, 9.4), (-14.6, 9.4), (14.6, -9.4), (-14.6, -9.4))): add_part(f"screw_jack_{i}", SCREW_S, "screw", jc + fr @ Vector((a, b, 2.2)), jq)
sb = bmesh.new(); lathe(sb, [(4.6, 0), (4.6, .8), (3.1, 2.4), (2.8, 7.5), (4.0, 9.4), (6.9, 10.6), (7.2, 11.8), (6.2, 13), (.01, 13.4)], 28, 0, False); STRAP = shade(bm_mesh("strap", sb, ("chrome",)), 40)
add_part("strap_tail", STRAP, "strap", (BODY[:, 0].min() + .2, 6.5, -BODY_T / 2), Q("Y", -90)); add_part("strap_horn", STRAP, "strap", (BODY[:, 0].max() - .4, 104.5, -BODY_T / 2), Q("Y", 82))

# --------------------------------------------------------------------------
# tuners and string trees
slope = math.atan2(-29.7 - 0, 101.6)                    # fall of the headstock's tuner edge
hexn = bmesh.new(); lathe(hexn, [(8.4, 0), (8.4, .5), (7.7, 1.0)], 28, 0, True); lathe(hexn, [(6.7, 1.0), (6.7, 2.7), (6.0, 3.2), (3.4, 3.2), (3.3, .9), (.01, .9)], 6, 0, False); HEX = shade(bm_mesh("bushing", hexn, ("chrome",)), 25)


def tuner(dx, dy):
    """Origin at the post on the headstock face; the button sits at (dx, dy)."""
    bm = bmesh.new()
    lathe(bm, [(3.0, -HEAD_T), (3.0, 8.0), (2.45, 10.0), (2.45, 11.2), (3.05, 12.8), (3.05, 14.4), (2.5, 15.0), (.01, 15.0)], 20, 0, False)
    zc = -HEAD_T - 4.6
    prism(bm, [(q[0] + dx * .55, q[1] + 1.0) for q in rrect(15, 19, 3.5)], zc - 4.6, zc + 4.6, 1.2)
    sh = bmesh.new(); lathe(sh, [(2.3, 0), (2.3, dy - 11), (3.1, dy - 9.5), (3.1, dy - 6.5), (2.2, dy - 5.5), (2.2, dy - 3)], 16, 0, True)
    sh.transform(Matrix.Translation((dx, 0, zc)) @ Matrix.Rotation(math.radians(-90), 4, "X"))
    bt = bmesh.new(); prism(bt, [(-4.2, -8.2), (4.2, -8.2), (9.2, -4.0), (9.2, 3.6), (5.8, 7.4), (-5.8, 7.4), (-9.2, 3.6), (-9.2, -4.0)], -3.3, 3.3, 1.5)
    bt.transform(Matrix.Translation((dx, dy, zc)))
    it = [(bm_mesh("a", bm, ("chrome",)), None), (bm_mesh("b", sh, ("chrome",)), None), (bm_mesh("c", bt, ("chrome",)), None)]
    return shade(join("tuner", it, ("chrome",)), 32)


rz = Matrix.Rotation(-slope, 2)
off = np.mean([np.array(rz @ Vector(b - a)) for a, b in zip(PT["tuner_posts"], PT["tuner_buttons"])], axis=0)
TUN = tuner(*off)
for i, (x, y) in enumerate(PT["tuner_posts"]):
    q = Matrix.Rotation(slope, 3, "Z").to_quaternion()
    add_part(f"tuner_{i}", TUN, "tuner", (x, y, HEAD_TOP), q, index=i, button=[round(float(v), 2) for v in off])
    add_part(f"bushing_{i}", HEX, "bushing", (x, y, HEAD_TOP + .02), Q("Z", 12 + 23 * i), kind="hex")
tr = bmesh.new(); prism(tr, rrect(5.6, 11.4, .8), 2.6, 3.9, .3); prism(tr, rrect(4.2, 4.2, .6), 0, 2.6, 0); TREE = shade(bm_mesh("tree", tr, ("chrome",)), 30)
for i, (x, y) in enumerate(PT["string_trees"]):
    add_part(f"tree_{i}", TREE, "tree", (x, y, HEAD_TOP), Q("Z", -4)); add_part(f"screw_tree_{i}", SCREW_S, "screw", (x, y, HEAD_TOP + 3.9))

print(f"[{time.time() - T0:5.1f}s] hardware done, {len(PARTS)} parts")

# --------------------------------------------------------------------------
# strings: the site bends these, so they leave here as paths
strings = []
gauges = [.042, .032, .024, .016, .011, .009]           # bass to treble, inches
zs = FB_TOP + 1.15
for i in range(6):
    y0, y1 = SY[i], np.linspace(17.5, -17.5, 6)[i]; px, py = PT["tuner_posts"][i]
    zb = FB_TOP + 4.2; zn = FB_TOP + 1.9
    path = [(-10, y0, 5.0), (-3.0, y0, zb - 1.4), (0, y0, zb)]
    path += [(x, y0 + (y1 - y0) * x / 648, zb + (zn - zb) * x / 648) for x in np.linspace(24, 648, 27)]
    path += [(655, y1, zn - .4)]
    if i in (2, 3) or i in (4, 5):
        t_ = PT["string_trees"][0 if i in (2, 3) else 1]; f = (t_[0] - 655) / (px - 655); path.append((t_[0], y1 + (py - y1) * f, HEAD_TOP + 4.6))
    a0 = math.atan2(py - y1, px - 655)
    for w_ in np.linspace(0, 2 * math.pi * 1.9, 20):     # wound round the post
        a = a0 + math.pi / 2 - w_; path.append((px + 3.0 * math.cos(a), py + 3.0 * math.sin(a), HEAD_TOP + 11.0 - w_ * .28))
    strings.append(dict(gauge_mm=round(gauges[i] * 25.4, 3), rest=[[round(float(v) * S, 5) for v in p] for p in path]))

# --------------------------------------------------------------------------
# whole versions for the moments when it is just a guitar
wb = bpy.data.objects.new("whole_body", body); link(wb, WHOLE)
wg = bpy.data.objects.new("whole_guard", guard); wg.location.z = 0; link(wg, WHOLE)

# scale to decimetres and export
root = Matrix.Scale(S, 4)
for me in {o.data for c_ in (COL, WHOLE) for o in c_.objects}:
    n = np.empty(len(me.corner_normals) * 3); me.corner_normals.foreach_get("vector", n)
    me.transform(root); me.normals_split_custom_set(n.reshape(-1, 3).tolist())
for ob in list(COL.objects) + list(WHOLE.objects): ob.location *= S
for p in PARTS:
    ob = COL.objects[p["name"]]; ob.rotation_mode = "QUATERNION"; bpy.context.view_layer.update()
    q = ob.rotation_quaternion; p["mesh"] = ob.data.name
    p["p"] = [round(v, 5) for v in ob.location]; p["q"] = [round(v, 6) for v in (q.x, q.y, q.z, q.w)]
    p["lo"] = [round(v * S, 5) for v in p["lo"]]; p["hi"] = [round(v * S, 5) for v in p["hi"]]
    p["mats"] = [m.name for m in ob.data.materials]
(OUT / "parts.json").write_text(json.dumps(dict(unit="dm", module=[MOD_L * S, MOD_W * S, LAYER_T * S], parts=PARTS, strings=strings,
                                                frets=[round(fret_x(n) * S, 5) for n in range(1, 23)], nut=SCALE_LEN * S,
                                                switch=dict(a=[round(float(v) * S, 5) for v in sw[0]], b=[round(float(v) * S, 5) for v in sw[1]]))))
bpy.data.collections.remove(TMP)
for me in [m for m in bpy.data.meshes if m.users == 0]: bpy.data.meshes.remove(me)
bpy.ops.export_scene.gltf(filepath=str(OUT / "guitar_raw.glb"), export_format="GLB", export_yup=False, export_apply=False,
                          export_materials="EXPORT", export_texcoords=False, export_normals=True, export_animations=False, export_extras=False)
bpy.ops.wm.save_as_mainfile(filepath=str(HERE / "guitar.blend"), compress=True)
tri = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in COL.objects)
fam = {}
for p in PARTS: fam[p["family"]] = fam.get(p["family"], 0) + 1
print(f"[{time.time() - T0:5.1f}s] PARTS {len(PARTS)} + 6 strings | {tri} triangles placed | {fam}")
print("glb", round((OUT / "guitar_raw.glb").stat().st_size / 1e6, 2), "MB")
