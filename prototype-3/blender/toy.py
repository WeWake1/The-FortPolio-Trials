"""Modelling helpers for the little city. Coordinates are the site's own: x forwards, y up, z to the right, metres.

Everything is built twice from the same description: once in full (FINE) and once plainly, for when it is small on the screen.
"""
import json
import math
import pathlib

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt, tessellate_polygon

HERE = pathlib.Path(__file__).parent
OUT = HERE / "build"; OUT.mkdir(exist_ok=True)
LIST = json.loads((HERE.parent / "src/world/materials.json").read_text(encoding="utf8"))
MAT = {m["n"]: i for i, m in enumerate(LIST)}
ATLAS = json.loads((HERE.parent / "src/world/atlas.json").read_text(encoding="utf8"))
FINE = True                                      # set by build()

bpy.ops.wm.read_factory_settings(use_empty=True)
SCENE = bpy.context.scene
SLOTS = [bpy.data.materials.new(m["n"]) for m in LIST]


def seg(fine, plain):
    return fine if FINE else plain


# --------------------------------------------------------------------------
# meshes in and out of Blender's modifiers
def _object(bm):
    me = bpy.data.meshes.new("t"); bm.to_mesh(me)
    for m in SLOTS:
        me.materials.append(m)
    ob = bpy.data.objects.new("t", me); SCENE.collection.objects.link(ob); return ob


def modify(bm, *mods, drop=()):
    """Run modifiers, each (type, {settings}), and hand back the result as a new bmesh."""
    ob = _object(bm); bm.free()
    for kind, o in mods:
        m = ob.modifiers.new(kind, kind)
        for k, v in o.items():
            setattr(m, k, v)
    dg = bpy.context.evaluated_depsgraph_get(); dg.update(); ev = ob.evaluated_get(dg); me = bpy.data.meshes.new_from_object(ev)
    out = bmesh.new(); out.from_mesh(me)
    for o in [ob, *drop]:
        d = o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(d)
    bpy.data.meshes.remove(me); return out


def subsurf(bm, level):
    return modify(bm, ("SUBSURF", dict(levels=level, render_levels=level))) if level else bm


def cut(bm, *tools):
    """Take the tools away from the solid; the new walls keep the tool's material."""
    obs = [_object(t) for t in tools]
    for t in tools:
        t.free()
    return modify(bm, *[("BOOLEAN", dict(object=o, operation="DIFFERENCE", solver="EXACT")) for o in obs], drop=obs)


def paint(bm, mat):
    i = MAT[mat]
    for f in bm.faces:
        f.material_index = i
    return bm


def tree_of(bm):
    return BVHTree.FromBMesh(bm)


# --------------------------------------------------------------------------
# shapes
def box(x0, x1, y0, y1, z0, z1, mat, r=.02, n=None, top=(0, 0, 0), bottom=(0, 0, 0)):
    """top / bottom: how far that face is pulled in at (back, front, sides)"""
    bm = bmesh.new(); v = []
    for y, (b, f, s) in ((y0, bottom), (y1, top)):
        v += [bm.verts.new(p) for p in ((x0 + b, y, z0 + s), (x1 - f, y, z0 + s), (x1 - f, y, z1 - s), (x0 + b, y, z1 - s))]
    for q in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)):
        bm.faces.new([v[i] for i in q])
    return soften(paint(bm, mat), r, n)


def soften(bm, r, n=None, angle=20):
    n = seg(2, 0) if n is None else (n if FINE else min(n, 1))
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if r and n:
        e = [e for e in bm.edges if e.is_manifold and e.calc_face_angle(0) > math.radians(angle)]
        bmesh.ops.bevel(bm, geom=e, offset=r, offset_type="OFFSET", segments=n, profile=.5, affect="EDGES", clamp_overlap=True, material=-1)
    return bm


def prism(poly, a, b, mat, r=.02, n=None, axis="z"):
    """A flat outline given thickness. axis z: outline in (x, y); axis x: in (z, y); axis y: in (x, z)."""
    bm = bmesh.new(); put = {"z": lambda p, h: (p[0], p[1], h), "x": lambda p, h: (h, p[1], p[0]), "y": lambda p, h: (p[0], h, p[1])}[axis]
    lo = [bm.verts.new(put(p, a)) for p in poly]; hi = [bm.verts.new(put(p, b)) for p in poly]; k = len(poly)
    bm.faces.new(lo); bm.faces.new(hi[::-1])
    for i in range(k):
        bm.faces.new((lo[i], hi[i], hi[(i + 1) % k], lo[(i + 1) % k]))
    return soften(paint(bm, mat), r, n)


def shell(stations, mat, level=2, caps=(True, True)):
    """A smooth body through cross-sections: [(x, [(y, z), ...])], each running from the middle underneath, round the right side, to the middle on top."""
    bm = bmesh.new(); rings = []
    for x, half in stations:
        right = [bm.verts.new((x if len(p) < 3 else p[2], p[0], p[1])) for p in half]
        left = [bm.verts.new((v.co.x, v.co.y, -v.co.z)) if abs(v.co.z) > 1e-6 else v for v in right]; rings.append((right, left))
    for (r0, l0), (r1, l1) in zip(rings, rings[1:]):
        for i in range(len(r0) - 1):
            bm.faces.new((r0[i], r1[i], r1[i + 1], r0[i + 1])); bm.faces.new((l0[i], l0[i + 1], l1[i + 1], l1[i]))
    for (r, l), on, flip in ((rings[0], caps[0], 0), (rings[-1], caps[1], 1)):
        if on:
            for i in range(len(r) - 1):
                q = list(dict.fromkeys((r[i], r[i + 1], l[i + 1], l[i]))); bm.faces.new(q[::-1] if flip else q)
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); paint(bm, mat); return subsurf(bm, min(level, seg(2, 1)))


def tower(levels, mat, level=2, r=.10, bow=.04):
    """A cabin or a roof, floor by floor: [(y, back, front, half width)]. bow: how far the ends bulge."""
    bm = bmesh.new(); rows = []
    for y, x0, x1, w in levels:
        q = min(r, w * .45, (x1 - x0) * .3); R = [(x0, w - q), (x0 + q, w), ((x0 + x1) / 2, w + bow * .4), (x1 - q, w), (x1, w - q)]
        rows.append(([bm.verts.new((x, y, z)) for x, z in R], [bm.verts.new((x, y, -z)) for x, z in R], bm.verts.new((x0 - bow, y, 0)), bm.verts.new((x1 + bow, y, 0))))
    ring = lambda q: [*q[0], q[3], *q[1][::-1], q[2]]
    for A, B in zip(rows, rows[1:]):
        a, b = ring(A), ring(B)
        for i in range(12):
            bm.faces.new((a[i], a[(i + 1) % 12], b[(i + 1) % 12], b[i]))
    for q, up in ((rows[-1], 1), (rows[0], 0)):
        for i in range(4):
            bm.faces.new((q[0][i], q[0][i + 1], q[1][i + 1], q[1][i]))
        bm.faces.new((q[0][4], q[3], q[1][4])); bm.faces.new((q[0][0], q[2], q[1][0]))
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); paint(bm, mat); return subsurf(bm, min(level, seg(2, 1)))


def dye(bm, y0, y1, mat):
    """Colour everything between two heights."""
    for y in (y0, y1):
        bmesh.ops.bisect_plane(bm, geom=[*bm.verts, *bm.edges, *bm.faces], plane_co=(0, y, 0), plane_no=(0, 1, 0), dist=1e-5)
    for f in bm.faces:
        if y0 < f.calc_center_median().y < y1 and abs(f.normal.y) < .8:
            f.material_index = MAT[mat]
    return bm


def arch(x, y, r, z, w=.5):
    """what to cut away for a wheel, on the right"""
    return lathe([(0, z), (r, z), (r, z + w), (0, z + w)], (x, y, 0), "dark", "z", seg(28, 12))


def arches(bm, xs, y, r, z):
    return cut(bm, *[arch(x, y, r, s * z if s > 0 else -z - .5) for x in xs for s in (1, -1)])


def flare(x, y, r, z, mat, w=.05, a0=-15, a1=195, t=.03):
    return lathe([(r, z), (r + t, z), (r + t, z + w * .6), (r + t * .6, z + w), (r, z + w)], (x, y, 0), mat, "z", seg(20, 8), math.radians(a0), math.radians(a1))


def lathe(profile, c, mat, axis="y", n=None, a0=0., a1=2 * math.pi, squash=1.):
    """profile: [(radius, along)], turned about an axis through c"""
    n = n or seg(24, 10); bm = bmesh.new(); full = abs(a1 - a0 - 2 * math.pi) < 1e-6; rows = []
    put = {"y": lambda r, h, t: (c[0] + r * math.cos(t), c[1] + h, c[2] + r * math.sin(t) * squash), "x": lambda r, h, t: (c[0] + h, c[1] + r * math.cos(t), c[2] + r * math.sin(t) * squash), "z": lambda r, h, t: (c[0] + r * math.cos(t), c[1] + r * math.sin(t) * squash, c[2] + h)}[axis]
    for r, h in profile:
        rows.append([bm.verts.new(put(0, h, 0))] if r < 1e-6 else [bm.verts.new(put(r, h, a0 + (a1 - a0) * i / n)) for i in range(n if full else n + 1)])
    for A, B in zip(rows, rows[1:]):
        for i in range(n):
            j = (i + 1) % n if full else i + 1; q = [A[i % len(A)], A[j % len(A)], B[j % len(B)], B[i % len(B)]]; q = list(dict.fromkeys(q))
            if len(q) > 2:
                bm.faces.new(q)
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return paint(bm, mat)


def ball(c, r, mat, n=None, squash=(1, 1, 1)):
    bm = bmesh.new(); n = n or seg(16, 8); bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(5, n * 2 // 3), radius=1)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(c) @ Matrix.Diagonal((r * squash[0], r * squash[1], r * squash[2], 1)) @ Matrix.Rotation(-math.pi / 2, 4, "X"), verts=bm.verts); return paint(bm, mat)


def tube(pts, r, mat, n=None, closed=False, caps=True):
    """A pipe through points; r may be one number or one for each point."""
    P = [Vector(p) for p in pts]; n = n or seg(8, 4); R = r if hasattr(r, "__len__") else [r] * len(P); bm = bmesh.new(); rows = []; k = len(P)
    t0 = (P[1] - P[0]).normalized(); u = t0.cross(Vector((0, 1, 0)) if abs(t0.y) < .9 else Vector((1, 0, 0))).normalized()
    for i, p in enumerate(P):
        a = P[(i - 1) % k] if closed or i else P[0]; b = P[(i + 1) % k] if closed or i < k - 1 else P[-1]; t = (b - a).normalized(); u = (u - t * u.dot(t)).normalized(); w = t.cross(u)
        rows.append([bm.verts.new(p + (u * math.cos(q) + w * math.sin(q)) * R[i]) for q in (2 * math.pi * j / n for j in range(n))])
    for i in range(k if closed else k - 1):
        A, B = rows[i], rows[(i + 1) % k]
        for j in range(n):
            bm.faces.new((A[j], A[(j + 1) % n], B[(j + 1) % n], B[j]))
    if caps and not closed:
        bm.faces.new(rows[0][::-1]); bm.faces.new(rows[-1])
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return paint(bm, mat)


def limb(a, b, ra, rb, mat, n=None):
    """A rounded sausage: arms, legs, fingers of fate."""
    a, b = Vector(a), Vector(b); d = (b - a).normalized(); s = seg(4, 1); pts, rad = [], []
    for i in range(s + 1):
        t = i / s * math.pi / 2; pts.append(a - d * ra * math.cos(t)); rad.append(max(ra * math.sin(t), .002))
    for i in range(s + 1):
        t = i / s * math.pi / 2; pts.append(b + d * rb * math.sin(t)); rad.append(max(rb * math.cos(t), .002))
    return tube(pts, rad, mat, n or seg(10, 5))


def smooth_path(pts, k=6):
    """Catmull-Rom through the points"""
    P = [Vector(p) for p in pts]; P = [P[0] * 2 - P[1], *P, P[-1] * 2 - P[-2]]; out = []; k = seg(k, max(1, k // 3))
    for i in range(1, len(P) - 2):
        a, b, c, d = P[i - 1:i + 3]
        for j in range(k):
            t = j / k; out.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t ** 3))
    return out + [P[-2]]


def move(bm, at=(0, 0, 0), turn=0, pitch=0, roll=0, size=1):
    """roll about x, then pitch about z, then turn about y (all degrees), then move"""
    m = Matrix.Translation(at) @ Matrix.Rotation(math.radians(turn), 4, "Y") @ Matrix.Rotation(math.radians(pitch), 4, "Z") @ Matrix.Rotation(math.radians(roll), 4, "X") @ (Matrix.Diagonal((*size, 1)) if hasattr(size, "__len__") else Matrix.Scale(size, 4))
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    if m.determinant() < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    return bm


def mirrored(bm):
    """the same thing on the left"""
    c = bm.copy(); bmesh.ops.transform(c, matrix=Matrix.Diagonal((1, 1, -1, 1)), verts=c.verts); bmesh.ops.reverse_faces(c, faces=c.faces); return c


def bend(bm, f):
    for v in bm.verts:
        v.co = Vector(f(*v.co))
    bm.normal_update(); return bm


# --------------------------------------------------------------------------
# things laid on a surface
def rounded(poly, r, n=4):
    n = seg(n, 1); out = []; k = len(poly); R = r if hasattr(r, "__len__") else [r] * k
    for i in range(k):
        p, a, b = (np.array(poly[j], float) for j in (i, i - 1, (i + 1) % k)); u, w = a - p, b - p; lu, lw = np.linalg.norm(u), np.linalg.norm(w); q = min(R[i], lu * .49, lw * .49)
        if q < 1e-5:
            out.append(tuple(p)); continue
        s, e = p + u / lu * q, p + w / lw * q
        for j in range(n + 1):
            t = j / n; out.append(tuple((1 - t) ** 2 * s + 2 * t * (1 - t) * p + t * t * e))
    return out


def rect(a0, a1, b0, b1, r=0):
    q = [(a0, b0), (a1, b0), (a1, b1), (a0, b1)]; return rounded(q, r) if r else q


AXES = {"z": (Vector((0, 0, 1)), lambda a, b: Vector((a, b, 0))), "-z": (Vector((0, 0, -1)), lambda a, b: Vector((a, b, 0))), "x": (Vector((1, 0, 0)), lambda a, b: Vector((0, b, a))), "-x": (Vector((-1, 0, 0)), lambda a, b: Vector((0, b, a))), "y": (Vector((0, 1, 0)), lambda a, b: Vector((a, 0, b)))}


def _drop(onto, axis, a, b, lift):
    d, put = AXES[axis]; o = put(a, b) + d * 20; hit = onto.ray_cast(o, -d)
    if hit[0] is None:
        near = onto.find_nearest(put(a, b) + d * .5); return near[0] + near[1] * lift
    n = hit[1] if hit[1].dot(d) > 0 else -hit[1]; return hit[0] + n * lift


def patch(onto, poly, axis, mat, lift=.004, step=.09, uv=None, art=None, flip=False):
    """Lay an outline on a surface, seen along an axis (z, -z, x, -x, y). z: (x, y); x: (z, y); y: (x, z).
    art: name of a picture in the atlas to stretch over it."""
    step = step if FINE else step * 2.6; P = []; k = len(poly)
    for i in range(k):
        a, b = np.array(poly[i], float), np.array(poly[(i + 1) % k], float); m = max(1, int(np.linalg.norm(b - a) / step))
        P += [a + (b - a) * j / m for j in range(m)]
    n = len(P); A = np.array(P); lo, hi = A.min(0), A.max(0); g = [(x, y) for x in np.arange(lo[0] + step * .6, hi[0] - step * .3, step) for y in np.arange(lo[1] + step * .6, hi[1] - step * .3, step)]
    if g:
        G = np.array(g); a, b = A, np.roll(A, -1, 0); inside = np.zeros(len(G), bool); near = np.full(len(G), 9.)
        for p, q in zip(a, b):
            c = ((p[1] > G[:, 1]) != (q[1] > G[:, 1])) & (G[:, 0] < (q[0] - p[0]) * (G[:, 1] - p[1]) / (q[1] - p[1] + 1e-12) + p[0]); inside ^= c
            e = q - p; t = np.clip(((G - p) @ e) / max(e @ e, 1e-12), 0, 1); near = np.minimum(near, np.linalg.norm(G - p - t[:, None] * e, axis=1))
        g = G[inside & (near > step * .4)]
    V, _, F, *_ = delaunay_2d_cdt([Vector(p) for p in P] + [Vector(p) for p in g], [], [list(range(n))], 1, 1e-6)
    bm = bmesh.new(); vs = [bm.verts.new(_drop(onto, axis, p[0], p[1], lift)) for p in V]; lay = bm.loops.layers.uv.new("uv"); d = AXES[axis][0]
    if art:
        x, y, w, h = ATLAS[art]; W, H = ATLAS["size"]; uv = ((x + 1.5) / W, (y + 1.5) / H, (w - 3) / W, (h - 3) / H)
    for t in F:
        q = [vs[i] for i in t]
        if (q[1].co - q[0].co).cross(q[2].co - q[0].co).dot(d) < 0:
            q = q[::-1]; t = t[::-1]
        if (q[1].co - q[0].co).cross(q[2].co - q[0].co).length < 1e-9:
            continue
        try:
            f = bm.faces.new(q)
        except ValueError:
            continue
        for l, i in zip(f.loops, t):
            s = (V[i][0] - lo[0]) / (hi[0] - lo[0]); w = 1 - (V[i][1] - lo[1]) / (hi[1] - lo[1])
            if flip:
                s = 1 - s
            l[lay].uv = (uv[0] + uv[2] * s, uv[1] + uv[3] * w) if uv else (s, w)
    bm.normal_update(); return paint(bm, mat)


def line(onto, pts, axis, width, mat, lift=.003, closed=False, step=.05):
    """A thin stripe on a surface: door gaps, trim, seams."""
    P = [np.array(p, float) for p in pts]; Q = []; step = step if FINE else step * 3
    for a, b in zip(P, P[1:] + ([P[0]] if closed else [])):
        m = max(1, int(np.linalg.norm(b - a) / step)); Q += [a + (b - a) * j / m for j in range(m)]
    if not closed:
        Q.append(P[-1])
    bm = bmesh.new(); k = len(Q); rows = []; d = AXES[axis][0]
    for i, p in enumerate(Q):
        a = Q[(i - 1) % k] if closed or i else p; b = Q[(i + 1) % k] if closed or i < k - 1 else p; t = b - a; t = t / (np.linalg.norm(t) + 1e-12); s = np.array([-t[1], t[0]]) * width / 2
        rows.append([bm.verts.new(_drop(onto, axis, *(p + s), lift)), bm.verts.new(_drop(onto, axis, *(p - s), lift))])
    for i in range(k if closed else k - 1):
        A, B = rows[i], rows[(i + 1) % k]; q = [A[0], A[1], B[1], B[0]]
        if (q[1].co - q[0].co).cross(q[2].co - q[0].co).dot(d) < 0:
            q = q[::-1]
        bm.faces.new(q)
    bm.normal_update(); return paint(bm, mat)


def card(c, w, h, art, face="-x", mat="decal", tilt=0):
    """A flat picture. face: where it looks."""
    x, y, aw, ah = ATLAS[art]; x, y, aw, ah = x + 1.5, y + 1.5, aw - 3, ah - 3; W, H = ATLAS["size"]; bm = bmesh.new(); lay = bm.loops.layers.uv.new("uv"); right = {"-x": Vector((0, 0, 1)), "x": Vector((0, 0, -1)), "z": Vector((1, 0, 0)), "-z": Vector((-1, 0, 0))}[face]; up = Vector((0, 1, 0)); c = Vector(c)
    if tilt:
        up = (up * math.cos(math.radians(tilt)) - AXES[face][0] * math.sin(math.radians(tilt)))
    m, n = max(1, round(w / .3)), max(1, round(h / .3))                          # enough corners for the shading to be darker at the edge than in the middle
    V = [[bm.verts.new(c + right * (i / m - .5) * w + up * (j / n - .5) * h) for i in range(m + 1)] for j in range(n + 1)]
    for j in range(n):
        for i in range(m):
            f = bm.faces.new((V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]))
            for l, (a, b) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))):
                l[lay].uv = ((x + 1 + (aw - 2) * a / m) / W, (y + 1 + (ah - 2) * (1 - b / n)) / H)
    bm.normal_update(); bm.faces.ensure_lookup_table()
    if bm.faces[0].normal.dot(AXES[face][0]) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    return paint(bm, mat)


# --------------------------------------------------------------------------
# parts that everything shares
def wheel(T, x, z, r, w, hub="steel", cap=None, y=None):
    """z is the middle of the tyre; the outside faces away from the middle of the vehicle"""
    y = r if y is None else y; s = 1 if z >= 0 else -1; h = w / 2; n = seg(28, 12)
    t = [(r * .60, h * .92), (r * .80, h), (r * .93, h * .88), (r, h * .55), (r, -h * .55), (r * .93, -h * .88), (r * .80, -h)] if FINE else [(r * .62, h), (r * .95, h), (r, h * .5), (r, -h), (r * .6, -h)]
    T.add(lathe([(a, b * s) for a, b in t], (x, y, z), "tyre", "z", n), tag=1, sharp=50)
    d = [(r * .60, h * .92), (r * .585, h * .70), (r * .50, h * .52), (r * .30, h * .66), (r * .17, h * .74), (0, h * .74)] if FINE else [(r * .62, h), (r * .5, h * .7), (0, h * .8)]
    T.add(lathe([(a, b * s) for a, b in d], (x, y, z), hub, "z", n), tag=1, sharp=40)
    if FINE:
        T.add(lathe([(r * .15, h * .7 * s), (r * .15, h * .92 * s), (r * .10, h * 1.0 * s), (0, h * 1.0 * s)], (x, y, z), cap or hub, "z", 12), tag=1)
        for i in range(5):
            a = i * 2 * math.pi / 5; T.add(lathe([(.012, h * .6 * s), (.012, h * .76 * s), (0, h * .78 * s)], (x + r * .24 * math.cos(a), y + r * .24 * math.sin(a), z), "trim", "z", 6), tag=1)


def plate(T, c, w, h, art, mat, face="-x"):
    d = AXES[face][0]; x, y, z = c; t = .012
    if face in ("x", "-x"):
        T.add(box(x - t / 2, x + t / 2, y - h / 2, y + h / 2, z - w / 2, z + w / 2, mat, .004, 1))
    if FINE:
        T.add(card(Vector(c) + d * (t / 2 + .003), w * .94, h * .9, art, face))


def lamp(T, c, r, mat, face="-x", depth=.03, rim="chrome", squash=1.):
    s = 1 if face == "x" else -1; n = seg(20, 8)
    T.add(lathe([(r, 0), (r * .96, depth * .55 * s), (r * .62, depth * .95 * s), (0, depth * 1.15 * s)], c, mat, "x", n, squash=squash))
    if FINE and rim:
        T.add(lathe([(r * 1.02, -.02 * s), (r * 1.16, .0), (r * 1.16, depth * .4 * s), (r * 1.0, depth * .5 * s)], c, rim, "x", n, squash=squash), sharp=50)


def person(T, hip, lean, hands, knees, feet, top="cloth", legs="cloth2", head="helmet", tag=0, big=1.12, look=0., shoe="trim", girth=1.):
    """Somebody sitting. hip: middle of the seat; lean: degrees forwards; hands, knees, feet: for the right side, sideways from the hip, mirrored unless six numbers are given."""
    H = Vector(hip); a = math.radians(lean); up = Vector((math.sin(a), math.cos(a), 0)); chest = H + up * .40; neck = H + up * .54; pair = lambda p: (Vector((p[0], p[1], H.z + p[2])), Vector((p[3], p[4], H.z + p[5]) if len(p) == 6 else (p[0], p[1], H.z - p[2])))
    g = girth; f = Vector((up.y, -up.x, 0)); bm = bmesh.new(); rows = []
    for d, w, h, fwd in ((.105 * g, .150 * g, -.13, 0), (.135 * g, .175 * g, -.05, 0), (.125 * g, .165 * g, .10, .004), (.130 * g, .180 * g, .27, .010), (.118, .205, .40, .006), (.085, .165, .475, -.004), (.058, .080, .525, -.004), (.054, .066, .555, 0)):
        c = H + up * h + f * fwd; rows.append([bm.verts.new(c + f * d * math.copysign(abs(math.cos(t)) ** .8, math.cos(t)) + Vector((0, 0, 1)) * w * math.copysign(abs(math.sin(t)) ** .8, math.sin(t))) for t in (2 * math.pi * j / 8 for j in range(8))])
    for A, B in zip(rows, rows[1:]):
        for j in range(8):
            bm.faces.new((A[j], A[(j + 1) % 8], B[(j + 1) % 8], B[j]))
    bm.faces.new(rows[0]); bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); T.add(subsurf(paint(bm, top), seg(2, 0)), tag=tag, sharp=80 if FINE else 60)
    for s, h in zip((1, -1), pair(hands)):
        S = chest + up * .025 + Vector((0, 0, .172 * s)); mid = (S + h) / 2; d = (h - S).length; drop = math.sqrt(max(.0, .275 ** 2 - (d / 2) ** 2)); E = mid + Vector((-.25, -.9, .45 * s)).normalized() * drop
        T.add(limb(S, E, .066, .052, top), tag=tag, sharp=80); T.add(limb(E, h, .047, .036, "skin"), tag=tag, sharp=80); T.add(ball(h, .046, "skin", seg(10, 6)), tag=tag, sharp=80)
    for s, k, f in zip((1, -1), pair(knees), pair(feet)):
        T.add(limb(H + Vector((.02, -.02, .085 * s)), k, .088, .068, legs), tag=tag, sharp=80); T.add(limb(k, f, .065, .046, legs), tag=tag, sharp=80); T.add(limb(f + Vector((-.03, -.015, 0)), f + Vector((.13, -.03, .01 * s)), .045, .04, shoe), tag=tag, sharp=80)
    top_ = neck + up * .145 * big + Vector((.02, 0, 0)); r = .115 * big; T.add(limb(neck - up * .04, neck + up * .06, .05, .05, "skin"), tag=tag, sharp=80)
    if head == "helmet":
        T.add(ball(top_ + Vector((0, .012, 0)), r * 1.16, "helmet", seg(18, 8), (1.06, 1.02, .98)), tag=tag, sharp=80); T.add(lathe([(r * 1.19, -.5 * r), (r * 1.2, .16 * r)], top_ + Vector((.012, .0, 0)), "glass", "y", seg(12, 5), -1.15 + look, 1.15 + look), tag=tag, sharp=80)
    else:
        T.add(ball(top_, r, "skin", seg(16, 8), (.94, 1.08, .9)), tag=tag, sharp=80)
        T.add(ball(top_ + Vector((-.016, .028, 0)), r * 1.07, head, seg(16, 8), (.95, 1.0, .95)), tag=tag, sharp=80)
        if FINE:
            T.add(ball(top_ + Vector((r * .92, -.01, 0)), .02, "skin", 8), tag=tag)
            T.add(limb(top_ + Vector((r * .80, -.052, .028)), top_ + Vector((r * .80, -.052, -.028)), .013, .013, "hair", 6), tag=tag)
            for s in (1, -1):
                T.add(ball(top_ + Vector((r * .80, .022, .04 * s)), .013, "trim", 8), tag=tag); T.add(ball(top_ + Vector((-.005, -.005, r * .88 * s)), .024, "skin", 8, (.7, 1.1, .6)), tag=tag)
    return top_


# --------------------------------------------------------------------------
class Toy:
    """Collects finished pieces, works out normals and how much sky each corner sees, and writes the lot."""
    def __init__(self, name):
        self.name = name; self.P, self.N, self.M, self.G, self.U, self.I = [], [], [], [], [], []; self.at = 0; self.extra = {}

    def add(self, bm, tag=0, sharp=34, both=False, free=True, flat=False):
        """sharp: angles above this stay crisp; both: also on the left"""
        if both:
            self.add(mirrored(bm), tag, sharp, flat=flat)
        bm.normal_update(); lay = bm.loops.layers.uv.active; cosine = math.cos(math.radians(sharp)); area = {f: max(f.calc_area(), 1e-9) for f in bm.faces}; seen = {}
        bm.verts.index_update()
        for v in bm.verts:                                   # large faces win: bevels bend the light, flats stay flat
            fs = list(v.link_faces); left = set(fs)
            while left:
                fan = [left.pop()]; group = [fan[0]]
                while fan:
                    f = fan.pop()
                    for e in f.edges:
                        if v in e.verts:
                            for g in e.link_faces:
                                if g in left and not flat and f.normal.dot(g.normal) > cosine:
                                    left.discard(g); fan.append(g); group.append(g)
                n = Vector((0, 0, 0))
                for f in group:
                    n += f.normal * area[f]
                n = n.normalized() if n.length > 1e-12 else group[0].normal
                for f in group:
                    seen[(v.index, f)] = n
        store = {}
        for f in bm.faces:
            ids = []
            for l in f.loops:
                n = seen[(l.vert.index, f)]; uv = tuple(l[lay].uv) if lay else (0., 0.); key = (l.vert.index, round(n.x, 2), round(n.y, 2), round(n.z, 2), f.material_index, round(uv[0], 5), round(uv[1], 5))
                if key not in store:
                    store[key] = self.at; self.at += 1; self.P.append(tuple(l.vert.co)); self.N.append(tuple(n)); self.M.append(f.material_index); self.G.append(tag); self.U.append(uv)
                ids.append(store[key])
            if len(ids) == 3:
                self.I.append(ids)
            elif len(ids) == 4:
                c = [l.vert.co for l in f.loops]
                self.I += [[ids[0], ids[1], ids[2]], [ids[0], ids[2], ids[3]]] if (c[0] - c[2]).length <= (c[1] - c[3]).length else [[ids[0], ids[1], ids[3]], [ids[1], ids[2], ids[3]]]
            else:
                for t in tessellate_polygon([[l.vert.co for l in f.loops]]):
                    a, b, c = (f.loops[i].vert.co for i in t); t = t if (b - a).cross(c - a).dot(f.normal) > 0 else t[::-1]; self.I.append([ids[i] for i in t])
        if free:
            bm.free()

    def bake(self, rays=72, reach=1.4, ground=True):
        P, N = np.array(self.P), np.array(self.N); tree = BVHTree.FromPolygons([tuple(p) for p in P], [tuple(t) for t in self.I]); lo, hi = P.min(0), P.max(0); rng = np.random.default_rng(5); i = np.arange(rays) + .5
        r = np.sqrt(i / rays); a = i * 2.399963; D = np.c_[r * np.cos(a), r * np.sin(a), np.sqrt(np.maximum(1 - r * r, 0))]; out = np.empty(len(P)); cache = {}
        for k, (p, n) in enumerate(zip(P, N)):
            key = tuple(np.round(np.r_[p, n * .1], 2 + (not FINE) * 0)) if not FINE else None
            if key in cache and key is not None:
                out[k] = cache[key]; continue
            t = np.cross(n, [0, 1, 0] if abs(n[1]) < .9 else [1, 0, 0]); t /= np.linalg.norm(t); b = np.cross(n, t); s = rng.random() * 6.2832; c_, s_ = math.cos(s), math.sin(s); d = (D[:, :1] * c_ - D[:, 1:2] * s_) * t + (D[:, :1] * s_ + D[:, 1:2] * c_) * b + D[:, 2:] * n
            o = p + n * .006; free = 0.
            for q in d:
                hit = tree.ray_cast(Vector(o), Vector(q), reach); see = 1.
                if hit[0] is not None:
                    see = .55 * (hit[3] / reach) ** 1.5
                elif ground and q[1] < -.02:
                    g = o - q * (o[1] / q[1])
                    if lo[0] - .1 < g[0] < hi[0] + .1 and lo[2] - .1 < g[2] < hi[2] + .1:
                        see = .30
                free += see
            out[k] = free / rays
            if key is not None:
                cache[key] = out[k]
        self.O = out; return self

    def save(self, level, **meta):
        P = np.array(self.P, np.float32); np.savez(OUT / f"{self.name}.{level}.npz", p=P, n=np.array(self.N, np.float32), m=np.array(self.M, np.uint8), g=np.array(self.G, np.uint8), u=np.array(self.U, np.float32), o=self.O.astype(np.float32), i=np.array(self.I, np.uint32), meta=json.dumps({**self.extra, **meta}))
        print(f"{self.name}.{level}: {len(self.I)} triangles, {len(P)} corners, x {P[:, 0].min():.2f}..{P[:, 0].max():.2f} y {P[:, 1].min():.2f}..{P[:, 1].max():.2f} z {P[:, 2].min():.2f}..{P[:, 2].max():.2f}", flush=True)


def build(name, make, levels=(0, 1), rays=72, **o):
    """make(T) fills a Toy; it is called once for each level of detail"""
    global FINE
    for lv in levels:
        FINE = lv == 0; T = Toy(name); make(T); T.bake(rays if FINE else 40, **o).save(lv)
    FINE = True
