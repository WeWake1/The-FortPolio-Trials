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
import time

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.geometry import delaunay_2d_cdt

T0 = time.time()
HERE = pathlib.Path(__file__).parent
OUT = HERE / "build"
OUT.mkdir(exist_ok=True)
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

MATS = ["paint", "wood", "maple", "jatoba", "plastic", "black", "chrome", "steel", "pearl", "decal", "gold"]

# --------------------------------------------------------------------------
# scene and helpers
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
COL = bpy.data.collections.new("Guitar"); scene.collection.children.link(COL)
WHOLE = bpy.data.collections.new("Whole"); scene.collection.children.link(WHOLE)
TMP = bpy.data.collections.new("Tmp"); scene.collection.children.link(TMP)

PREVIEW = dict(paint=(.045, .24, .33), wood=(.62, .43, .23), maple=(.80, .58, .30), jatoba=(.19, .065, .03),
               plastic=(.86, .86, .83), black=(.012, .012, .014), chrome=(.75, .77, .8), steel=(.6, .61, .63),
               pearl=(.85, .84, .8), decal=(.01, .01, .012), gold=(.45, .30, .12))
MAT = {}
for name in MATS:
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*PREVIEW[name], 1)
    metal = name in ("chrome", "steel")
    b.inputs["Metallic"].default_value = 1.0 if metal else (0.55 if name == "paint" else 0.0)
    b.inputs["Roughness"].default_value = dict(chrome=.08, steel=.22, paint=.3, plastic=.25, black=.35).get(name, .6)
    if name == "paint":
        b.inputs["Coat Weight"].default_value = 1.0
    m.diffuse_color = (*PREVIEW[name], 1)
    MAT[name] = m

PARTS = []                     # the ledger


def cross2(a, b):
    return a[0] * b[1] - a[1] * b[0]


def link(ob, col=COL):
    col.objects.link(ob); return ob


def mesh_from(name, verts, faces, mats=("wood",), face_mat=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(map(float, v)) for v in verts], [], [tuple(int(i) for i in f) for f in faces])
    for m in mats:
        me.materials.append(MAT[m])
    if face_mat is not None:
        me.polygons.foreach_set("material_index", np.asarray(face_mat, dtype=np.int32))
    me.validate(clean_customdata=False); me.update()
    return me


def bm_mesh(name, bm, mats):
    me = bpy.data.meshes.new(name); bm.normal_update(); bm.to_mesh(me); bm.free()
    for m in mats:
        me.materials.append(MAT[m])
    return me


def shade(me, angle=35.0):
    """Smooth across soft angles, crisp across hard ones."""
    me.shade_smooth()
    me.set_sharp_from_angle(angle=math.radians(angle))
    return me


def add_part(name, me, family, loc=(0, 0, 0), rot=None, kind=None, **extra):
    ob = bpy.data.objects.new(name, me)
    ob.location = loc
    if rot is not None:
        ob.rotation_mode = "QUATERNION"; ob.rotation_quaternion = rot
    link(ob)
    co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
    lo, hi = co.min(0), co.max(0)
    PARTS.append(dict(name=name, family=family, kind=kind, lo=lo.round(3).tolist(), hi=hi.round(3).tolist(), **extra))
    return ob


def recenter(me, c=None):
    co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
    if c is None:
        c = (co.min(0) + co.max(0)) / 2
    me.vertices.foreach_set("co", (co - c).ravel()); me.update()
    return Vector(c)


# --------------------------------------------------------------------------
# outlines as distance fields
def sdf(poly, pts):
    """Signed distance to a closed polygon, negative inside."""
    a = poly; b = np.roll(poly, -1, 0); e = b - a; ee = (e * e).sum(1)
    out = np.empty(len(pts))
    for i in range(0, len(pts), 3000):
        p = pts[i:i + 3000, None, :]
        w = p - a[None]
        t = np.clip((w * e).sum(2) / ee, 0, 1)
        d = w - e[None] * t[..., None]
        dist = np.sqrt((d * d).sum(2).min(1))
        y0, y1 = a[None, :, 1], b[None, :, 1]; py = p[..., 1]
        cross = ((y0 > py) != (y1 > py)) & (p[..., 0] < (b[None, :, 0] - a[None, :, 0]) * (py - y0) / (y1 - y0 + 1e-12) + a[None, :, 0])
        inside = cross.sum(1) % 2 == 1
        out[i:i + 3000] = np.where(inside, -dist, dist)
    return out


def resample(poly, step):
    seg = np.linalg.norm(np.roll(poly, -1, 0) - poly, axis=1); s = np.r_[0, seg.cumsum()]
    n = max(8, int(round(s[-1] / step))); t = np.linspace(0, s[-1], n, endpoint=False)
    q = np.vstack([poly, poly[:1]])
    return np.c_[np.interp(t, s, q[:, 0]), np.interp(t, s, q[:, 1])]


def smax(a, b, k):
    h = np.clip(.5 + .5 * (a - b) / k, 0, 1)
    return b + (a - b) * h + k * h * (1 - h)


def smin(a, b, k):
    return -smax(-a, -b, k)


def solid(name, outline, field, zmid, zhi, zlo, rings, grid, extra=None, mats=("paint",), step=3.0, creases=()):
    """Mesh a shape that has one top and one bottom over every point inside `outline`.

    `field(d2, x, y, z)` is negative inside; d2 is the distance to the outline.
    The vertices sit exactly on the surface and carry its true normals, so the
    shading is smooth however coarse the triangles are.
    """
    rim = resample(outline, step)
    nxt, prv = np.roll(rim, -1, 0), np.roll(rim, 1, 0)
    tan = nxt - prv; tan /= np.linalg.norm(tan, axis=1)[:, None]
    nor = np.c_[-tan[:, 1], tan[:, 0]]                         # inward, outline is counter-clockwise
    pts = []
    for k, d in enumerate(rings):
        q = rim[(k % 2)::(1 if d < 4 else 2)] + nor[(k % 2)::(1 if d < 4 else 2)] * d
        ok = sdf(outline, q) < -d * 0.96
        pts.append(q[ok])
    lo, hi = outline.min(0), outline.max(0)
    gx, gy = np.meshgrid(np.arange(lo[0], hi[0], grid), np.arange(lo[1], hi[1], grid))
    g = np.c_[gx.ravel() + (gy.ravel() / grid % 2) * grid / 2, gy.ravel()]
    pts.append(g[sdf(outline, g) < -(rings[-1] + grid * .55)])
    if extra is not None and len(extra):
        pts.append(extra[sdf(outline, extra) < -1.0])
    inner = np.vstack(pts)
    lines, cedges = [], []
    if len(creases):                                           # keep triangles from straddling a crease
        mid = np.mean(creases, axis=0); a_, b_ = mid[0], mid[-1]; ab = b_ - a_
        t_ = np.clip(((inner - a_) @ ab) / (ab @ ab), 0, 1)
        inner = inner[np.linalg.norm(inner - (a_ + t_[:, None] * ab), axis=1) > np.linalg.norm(creases[0][0] - mid[0]) + 1.2]
    allp = np.vstack([rim, inner]); n = len(rim); at = len(allp)
    for c_ in creases:
        keep = sdf(outline, c_) < -.6; ids = np.full(len(c_), -1); ids[keep] = at + np.arange(keep.sum())
        lines.append(c_[keep]); at += int(keep.sum())
        cedges += [(int(i), int(j)) for i, j in zip(ids, ids[1:]) if i >= 0 and j >= 0]
    allp = np.vstack([allp] + lines)
    res = delaunay_2d_cdt([Vector(p) for p in allp], [(i, (i + 1) % n) for i in range(n)] + cedges, [list(range(n))], 1, 1e-4)
    vs = np.array([tuple(v) for v in res[0]]); tris = [list(t) for t in res[2]]
    # which output vertices are on the rim, in order
    src = res[3]; rim_of = {}
    for i, o in enumerate(src):
        for s_ in o:
            if s_ < n:
                rim_of[s_] = i
    order = [rim_of[i] for i in range(n)]
    d2 = np.minimum(sdf(outline, vs), -0.02)

    def surface(sign, limit):
        a = np.full(len(vs), float(zmid)); b = np.full(len(vs), float(limit))
        for _ in range(34):
            m = (a + b) / 2; inside = field(d2, vs[:, 0], vs[:, 1], m) < 0
            a = np.where(inside, m, a); b = np.where(inside, b, m)
        return a

    top, bot = surface(1, zhi), surface(-1, zlo)
    nv = len(vs)
    V = np.vstack([np.c_[vs, top], np.c_[vs, bot]])
    F = []
    for t in tris:
        p = vs[t]; ccw = cross2(p[1] - p[0], p[2] - p[0]) > 0
        t = t if ccw else t[::-1]
        F.append(t); F.append([i + nv for i in t[::-1]])
    for i in range(n):
        a, b = order[i], order[(i + 1) % n]
        F.append([a, a + nv, b + nv, b])
    return mesh_from(name, V, F, mats)


def field_normals(me, field, outline, skip=lambda f: False, limit=55):
    """True surface normals on the faces that belong to the field, flat ones elsewhere."""
    nl = len(me.loops)
    co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
    h = 0.05

    def f(p):
        d2 = sdf(outline, p[:, :2])
        return field(d2, p[:, 0], p[:, 1], p[:, 2])
    g = np.empty_like(co)
    for a in range(3):
        e = np.zeros(3); e[a] = h
        g[:, a] = f(co + e) - f(co - e)
    g /= np.linalg.norm(g, axis=1)[:, None] + 1e-12
    vi = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", vi)
    fn = np.empty(len(me.polygons) * 3); me.polygons.foreach_get("normal", fn); fn = fn.reshape(-1, 3)
    mi = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("material_index", mi)
    tot = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("loop_total", tot)
    lf = np.repeat(np.arange(len(me.polygons)), tot)
    N = fn[lf].copy(); cand = g[vi]
    use = (mi[lf] == 0) & ((cand * N).sum(1) > math.cos(math.radians(limit)))
    N[use] = cand[use]
    me.shade_smooth()
    me.normals_split_custom_set([tuple(v) for v in N])


def boolean(me, cutter, op, keep_mats=True):
    a = link(bpy.data.objects.new("a", me), TMP); b = link(bpy.data.objects.new("b", cutter), TMP)
    m = a.modifiers.new("b", "BOOLEAN"); m.object = b; m.operation = op
    m.solver = "MANIFOLD" if "MANIFOLD" in {e.identifier for e in m.bl_rna.properties["solver"].enum_items} else "EXACT"
    dg = bpy.context.evaluated_depsgraph_get()
    out = bpy.data.meshes.new_from_object(a.evaluated_get(dg), depsgraph=dg)
    if (len(out.polygons) == 0 and op == "INTERSECT") or (op == "DIFFERENCE" and len(out.polygons) == len(me.polygons)):
        m.solver = "EXACT"; dg.update()
        out = bpy.data.meshes.new_from_object(a.evaluated_get(dg), depsgraph=dg)
    bpy.data.objects.remove(a); bpy.data.objects.remove(b)
    return out


def chamfer_box(lo, hi, c, mats, index=0, name="box"):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    lo, hi = np.array(lo, float), np.array(hi, float)
    for v in bm.verts:
        v.co = Vector((np.array(v.co) + .5) * (hi - lo) + lo)
    if c > 0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=c, segments=1, profile=.5, affect="EDGES")
    for f in bm.faces:
        f.material_index = index
    return bm_mesh(name, bm, mats)


def cyl(bm, r0, r1, z0, z1, seg=20, mat=0, cap=True, chamfer=0.0, center=(0, 0)):
    """A turned shape between two heights, chamfered on top if asked."""
    prof = [(r0, z0)] + ([(r1, z1 - chamfer), (r1 - chamfer, z1)] if chamfer else [(r1, z1)])
    lathe(bm, prof, seg, mat, cap, center)


def lathe(bm, prof, seg=24, mat=0, cap=True, center=(0, 0), wob=None):
    rings = []
    for k, (r, z) in enumerate(prof):
        rings.append([bm.verts.new((center[0] + (r + (wob(k, i) if wob else 0)) * math.cos(2 * math.pi * i / seg),
                                    center[1] + (r + (wob(k, i) if wob else 0)) * math.sin(2 * math.pi * i / seg), z)) for i in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg):
            f = bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i])); f.material_index = mat
    if cap:
        f = bm.faces.new(rings[-1]); f.material_index = mat
        f = bm.faces.new(rings[0][::-1]); f.material_index = mat


def prism(bm, outline, z0, z1, chamfer=0.0, mat=0, side_mat=None):
    """Extrude a small convex-ish outline, chamfered on both faces."""
    o = np.array(outline, float); c = o.mean(0)
    if cross2(o[1] - o[0], o[2] - o[1]) < 0:
        o = o[::-1]
    lv = [(z0, chamfer), (z0 + chamfer, 0), (z1 - chamfer, 0), (z1, chamfer)] if chamfer else [(z0, 0), (z1, 0)]
    rings = []
    for z, ins in lv:
        d = o - c; L = np.linalg.norm(d, axis=1)[:, None]
        rings.append([bm.verts.new((*(c + d * (1 - ins / L))[i], z)) for i in range(len(o))])
    n = len(o)
    for a, b in zip(rings, rings[1:]):
        for i in range(n):
            f = bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i])); f.material_index = mat if side_mat is None else side_mat
    f = bm.faces.new(rings[-1]); f.material_index = mat
    f = bm.faces.new(rings[0][::-1]); f.material_index = mat


def stadium(w, l, seg=10):
    r = w / 2; a = l / 2 - r
    t = np.linspace(0, math.pi, seg + 1)
    top = np.c_[r * np.cos(t), a + r * np.sin(t)]
    return np.vstack([top, -top])


def rrect(w, h, r, seg=4):
    out = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for t in np.linspace(a0, a0 + 90, seg + 1):
            out.append((cx + r * math.cos(math.radians(t)), cy + r * math.sin(math.radians(t))))
    return np.array(out)


def tube(path, r, seg=12, mats=("chrome",), name="tube", taper=None):
    P = np.array(path, float); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
    up = np.array([0, 0, 1.0]); N = np.cross(T[0], up); N /= np.linalg.norm(N) + 1e-9
    V, F = [], []
    for i in range(len(P)):
        N = N - T[i] * (N @ T[i]); N /= np.linalg.norm(N); B = np.cross(T[i], N)
        rr = r if taper is None else r * taper[i]
        for k in range(seg):
            a = 2 * math.pi * k / seg; V.append(P[i] + rr * (math.cos(a) * N + math.sin(a) * B))
    for i in range(len(P) - 1):
        for k in range(seg):
            a, b = i * seg + k, i * seg + (k + 1) % seg
            F.append((a, b, b + seg, a + seg))
    F.append(tuple(range(seg))[::-1]); F.append(tuple((len(P) - 1) * seg + k for k in range(seg)))
    me = mesh_from(name, V, F, mats)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    return shade(me, 50)


def spline(ctrl, n):
    c = np.array(ctrl, float); c = np.vstack([2 * c[0] - c[1], c, 2 * c[-1] - c[-2]]); out = []
    m = len(c) - 3
    for u in np.linspace(0, m, n):
        i = min(int(u), m - 1); t = u - i; p0, p1, p2, p3 = c[i:i + 4]
        out.append(.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    return np.array(out)


FONT = {}


def text_mesh(body, size, font="SairaStencilOne-Regular.ttf", mat="decal", res=3, shear=0.0, depth=0.0):
    if font not in FONT:
        FONT[font] = bpy.data.fonts.load(str(HERE / "fonts" / font))
    cu = bpy.data.curves.new("t", "FONT"); cu.body = body; cu.size = size; cu.font = FONT[font]
    cu.align_x = "CENTER"; cu.align_y = "CENTER"; cu.resolution_u = res; cu.shear = shear; cu.extrude = depth
    ob = link(bpy.data.objects.new("t", cu), TMP); dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), depsgraph=dg)
    bpy.data.objects.remove(ob); me.materials.clear(); me.materials.append(MAT[mat])
    return me


def join(name, items, mats):
    """Merge (mesh, matrix) pairs, mapping every material by name."""
    bm = bmesh.new(); idx = {m: i for i, m in enumerate(mats)}
    for me, mx in items:
        t = bmesh.new(); t.from_mesh(me); t.transform(mx or Matrix())
        names = [m.name for m in me.materials]
        for f in t.faces:
            f.material_index = idx[names[f.material_index]]
        tmp = bpy.data.meshes.new("j"); t.to_mesh(tmp); t.free(); bm.from_mesh(tmp); bpy.data.meshes.remove(tmp)
    return bm_mesh(name, bm, mats)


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
logo = text_mesh("VIVEK", 27, shear=.22, res=4)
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
def cover(w, l, z0, z1, mat, name, seg=10):
    o = stadium(w, l, seg); bm = bmesh.new(); n = len(o); c = 1.6
    lv = [(z0, 0), (z1 - c, 0), (z1 - c * .45, c * .16), (z1 - c * .12, c * .5), (z1, c)]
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
POLE = bmesh.new(); cyl(POLE, 2.45, 2.45, -13, .35, 18, 0, chamfer=.25); POLE = shade(bm_mesh("pole", POLE, ("steel",)), 30)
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
