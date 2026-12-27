"""Modelling helpers shared by build_guitar.py and build_rig.py. Importing this empties the Blender scene."""
import math
import pathlib

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.geometry import delaunay_2d_cdt

HERE = pathlib.Path(__file__).parent
OUT = HERE / "build"
OUT.mkdir(exist_ok=True)
MATS = ["paint", "wood", "maple", "jatoba", "plastic", "black", "chrome", "steel", "pearl", "decal", "gold"]

# --------------------------------------------------------------------------
# scene and helpers
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
COL = bpy.data.collections.new("Guitar"); scene.collection.children.link(COL)
WHOLE = bpy.data.collections.new("Whole"); scene.collection.children.link(WHOLE)
TMP = bpy.data.collections.new("Tmp"); scene.collection.children.link(TMP)

PREVIEW = dict(paint=(.42, .004, .008), wood=(.62, .43, .23), maple=(.80, .58, .30), jatoba=(.19, .065, .03),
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


def text_mesh(body, size, font="GrenzeGotisch-Bold.ttf", mat="decal", res=3, shear=0.0, depth=0.0):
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
