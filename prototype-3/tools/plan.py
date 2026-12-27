"""Lays out the city. Reads the traced outline of the guitar and writes where everything stands:
     python tools/plan.py [preview.png]
   One millimetre of guitar is S metres of road. East (+x) runs up the neck, south (+z) is the thin-string side."""
import hashlib, json, math, pathlib, sys, time
from concurrent.futures import ThreadPoolExecutor
import cv2
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "city"; OUT.mkdir(parents=True, exist_ok=True)
REF = json.load(open(ROOT / "blender" / "reference" / "outline.json"))
rng = np.random.default_rng(40_45_50)
T0 = time.time()
S = .55
W = lambda p: np.asarray(p, float) * [S, -S]                       # guitar millimetres -> metres on the ground
SCALE = 648.0
fret = lambda n: SCALE * 2 ** (-n / 12) * S
BR, NU = 10.43, 7.0                                                 # string spacing at the bridge and at the nut
spacing = lambda x: (BR + (NU - BR) * np.clip(np.asarray(x, float) / (SCALE * S), -.2, 1.12)) * S
neck_half = lambda x: (42 + 15 * (SCALE - np.asarray(x, float) / S) / (SCALE - 181.84)) * S / 2
FB0, NUT = 174.4 * S, SCALE * S
body, guard, head = W(REF["body"]), W(REF["pickguard"]), W(REF["headstock"])
P = {k: W(v) for k, v in REF["points"].items()}

# ------------------------------------------------------------------ distance fields
class Field:
    """Signed distance to the edge of a region, negative inside."""
    def __init__(s, x0, x1, z0, z1, step):
        s.x0, s.z0, s.step = x0, z0, step; s.w, s.h = int((x1 - x0) / step), int((z1 - z0) / step)
    def px(s, p): return ((np.asarray(p, float) - [s.x0, s.z0]) / s.step - .5)
    def mask(s, polys):
        m = np.zeros((s.h, s.w), np.uint8)
        for q in polys: cv2.fillPoly(m, [np.round(s.px(q) * 16).astype(np.int32)], 1, lineType=8, shift=4)
        return m
    def sdf(s, m, soft=1.0):
        d = (distance_transform_edt(m == 0) - distance_transform_edt(m)) * s.step
        d += np.where(m, .5, -.5) * s.step; return gaussian_filter(d, soft)
    def at(s, a, p, order=1):
        q = s.px(p); return map_coordinates(a, [q[..., 1], q[..., 0]], order=order, mode="nearest")

xs = np.linspace(FB0, NUT + 4, 80)
neck = np.vstack([np.c_[xs, -neck_half(xs)], np.c_[xs, neck_half(xs)][::-1]])
F = Field(-420, 900, -440, 440, .25)
# distances are slow to work out and hardly ever change, so they are kept
KEEP = ROOT / "blender" / "build"; KEEP.mkdir(parents=True, exist_ok=True); tag = hashlib.md5(b"2" + b"".join(np.round(a, 4).tobytes() for a in (body, guard, head, neck))).hexdigest()[:10]; saved = KEEP / f"fields-{tag}.npy"
if saved.exists(): ROAD, GUARD, BODY = np.load(saved)
else:
    with ThreadPoolExecutor(3) as pool: ROAD, GUARD, BODY = pool.map(lambda a: F.sdf(F.mask(a[0]), a[1]), (([body, neck, head], 2.4), ([guard], 1.6), ([body], 1.6)))
    np.save(saved, np.stack([ROAD, GUARD, BODY]))
gz, gx = np.gradient(ROAD, F.step)
def outline(level):
    c, _ = cv2.findContours((ROAD < level).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(c, key=len)[:, 0, :].astype(float) * F.step + [F.x0 + F.step / 2, F.z0 + F.step / 2]
    for _ in range(3):                                              # pull the stair-steps onto the true contour
        d = F.at(ROAD, c) - level; g = np.c_[F.at(gx, c), F.at(gz, c)]; g /= np.linalg.norm(g, axis=1)[:, None] + 1e-9; c = c - g * d[:, None]
    k = np.exp(-np.linspace(-2, 2, 17) ** 2); k /= k.sum(); n = len(c)
    return np.c_[[np.convolve(np.r_[c[-8:, i], c[:, i], c[:8, i]], k, "valid") for i in (0, 1)]].T[:n]
def walk(poly, step):
    q = np.vstack([poly, poly[:1]]); s = np.r_[0, np.linalg.norm(np.diff(q, axis=0), axis=1).cumsum()]; n = max(3, round(s[-1] / step)); t = np.linspace(0, s[-1], n, endpoint=False)
    return np.c_[np.interp(t, s, q[:, 0]), np.interp(t, s, q[:, 1])], s[-1]
print(f"[{time.time()-T0:4.1f}s] fields")

# ------------------------------------------------------------------ boxes that must not overlap
class Boxes:
    def __init__(s, cell): s.cell, s.grid, s.all = cell, {}, []
    @staticmethod
    def corners(x, z, yaw, l, w, pad=0):
        c, n = math.cos(yaw), math.sin(yaw); a, b = l / 2 + pad, w / 2 + pad
        return np.array([[x + c * i * a - n * j * b, z + n * i * a + c * j * b] for i, j in ((1, 1), (1, -1), (-1, -1), (-1, 1))])
    def keys(s, k): lo, hi = np.floor(k.min(0) / s.cell).astype(int), np.floor(k.max(0) / s.cell).astype(int); return [(i, j) for i in range(lo[0], hi[0] + 1) for j in range(lo[1], hi[1] + 1)]
    def hits(s, x, z, yaw, l, w, pad=0):
        k = s.corners(x, z, yaw, l, w, pad); seen = set()
        for key in s.keys(k):
            for i in s.grid.get(key, ()):
                if i in seen: continue
                seen.add(i); q, qy = s.all[i]
                for a in (yaw, qy):
                    for ax in ((math.cos(a), math.sin(a)), (-math.sin(a), math.cos(a))):
                        p, r = k @ ax, q @ ax
                        if p.max() <= r.min() or r.max() <= p.min(): break
                    else: continue
                    break
                else: return True
        return False
    def add(s, x, z, yaw, l, w):
        k = s.corners(x, z, yaw, l, w); i = len(s.all); s.all.append((k, yaw))
        for key in s.keys(k): s.grid.setdefault(key, []).append(i)

# ------------------------------------------------------------------ the jam
TYPES = ["auto", "hatch", "sedan", "suv", "bus", "truck", "scooter", "bike"]
SIZE = dict(auto=(2.75, 1.38), hatch=(3.6, 1.62), sedan=(4.15, 1.7), suv=(4.3, 1.8), bus=(10.2, 2.5), truck=(7.6, 2.42), scooter=(1.85, .74), bike=(2.05, .78))
STOP = 117.0                                                        # the stop line, where the neck begins
station = (-15.5, 9.0, -20.5, 26.0)
knobs = [(*P["volume"][0], 6.6), (*P["tone"][0], 6.6)]
sw0, sw1 = P["switch"]; sw = ((sw0 + sw1) / 2, math.atan2(*(sw1 - sw0)[::-1]))
# the few that stand near the visitor are placed by hand: type, x, z, yaw in degrees, name
HERO = json.load(open(ROOT / "tools" / "front-row.json"))
jam, box = [], Boxes(6.0)
def free(x, z, yaw, l, w, margin, pad=.12):
    k = Boxes.corners(x, z, yaw, l, w); mid = np.vstack([k, (k + np.roll(k, -1, 0)) / 2])
    if F.at(BODY, mid).max() > -margin or (k[:, 0].max() > STOP - .4 and abs(k[:, 1]).min() < 17.5): return False
    if (k[:, 0].max() > station[0] - 1.5) and (k[:, 0].min() < station[1] + 1.5) and (k[:, 1].max() > station[2] - 1.5) and (k[:, 1].min() < station[3] + 1.5): return False
    for kx, kz, r in knobs:
        if np.hypot(mid[:, 0] - kx, mid[:, 1] - kz).min() < r + 5.2: return False
    d = np.array([x, z]) - sw[0]; u = np.array([math.cos(sw[1]), math.sin(sw[1])]); a, b = d @ u, d @ [-u[1], u[0]]
    if abs(a) < 9 + l / 2 and abs(b) < 1.6 + w / 2 + .2: return False
    return not box.hits(x, z, yaw, l, w, pad)
def put(t, x, z, yaw, name=""): l, w = SIZE[t]; box.add(x, z, yaw, l, w); jam.append((TYPES.index(t), x, z, yaw, name))
clear = HERO["clear"]                                               # nothing else may stand in the visitor's view
for h in HERO["row"]:
    if h["type"] in SIZE: put(h["type"], h["x"], h["z"], math.radians(h.get("yaw", 0)), h["name"])
    else: box.add(h["x"], h["z"], math.radians(h.get("yaw", 0)), *h["size"])
def blocked(x, z, l, w): return any(x + l / 2 > a and x - l / 2 < b and z + w / 2 > c and z - w / 2 < d for a, b, c, d in clear)
names = ["auto", "hatch", "sedan", "suv", "bus", "truck", "two"]
for k in range(-36, 36):
    col = lambda x: (k + .5) * spacing(x) / 2
    x = 175.0
    while x > -76:
        c = float(spacing(x)) / 2; big = c > 2.62
        w = np.array([.31, .27, .14, .12, .05 * big, .055 * big, .07]); t = rng.choice(names, p=w / w.sum())
        for t in dict.fromkeys([t, "hatch", "auto", "two"]):
            if t == "two":
                got = False
                for o in (-.62, .62):
                    q = ["scooter", "bike"][rng.random() < .4]; l, wd = SIZE[q]; z = col(x - l / 2) + o; yaw = rng.normal(0, .05)
                    if not blocked(x - l / 2, z, l, wd) and free(x - l / 2, z, yaw, l, wd, .7): put(q, x - l / 2, z, yaw); got = True
                if got: x -= 2.1 + rng.uniform(.3, .8); break
                continue
            l, wd = SIZE[t]; z = col(x - l / 2) + rng.normal(0, .09); slope = math.atan2(float(col(x) - col(x - l)), l)
            yaw = slope + (rng.normal(0, .035) if rng.random() > .07 else rng.choice([-1, 1]) * rng.uniform(.12, .3))
            if not blocked(x - l / 2, z, l, wd) and free(x - l / 2, z, yaw, l, wd, 1.25): put(t, x - l / 2, z, yaw); x -= l + rng.uniform(.55, 1.5); break
        else: x -= .7
n0 = len(jam)
for _ in range(26000):                                              # two-wheelers squeeze into whatever is left
    x, z = rng.uniform(-70, 172), rng.uniform(-86, 86); s = float(spacing(x)); r = z / s - .5
    if abs(z) < 3.1 * s and abs(r - round(r)) * s < .75: continue    # but not on top of a string
    t = "scooter" if rng.random() < .62 else "bike"; l, w = SIZE[t]; yaw = rng.normal(0, .09)
    if not blocked(x, z, l, w) and free(x, z, yaw, l, w, .7, .13): put(t, x, z, yaw)
J = np.array([j[:4] for j in jam]); inside_guard = F.at(GUARD, J[:, 1:3]) < 0
# who leaves first when the light turns, and up which string: neighbours keep their order, so nobody crosses over
order = np.argsort(-J[:, 1]); lane = np.zeros(len(J), int); turn = np.zeros(len(J), int)
for a in range(0, len(J), 36):
    g = order[a:a + 36]; g = g[np.argsort(J[g, 2])]; lane[g] = np.arange(len(g)) * 6 // len(g)
for l in range(6): g = np.flatnonzero(lane == l); turn[g[np.argsort(-J[g, 1])]] = np.arange(len(g))
print(f"[{time.time()-T0:4.1f}s] {len(jam)} vehicles ({len(jam)-n0} squeezed in), {inside_guard.sum()} on the pickguard, longest queue {turn.max()+1}:", {t: int((J[:, 0] == i).sum()) for i, t in enumerate(TYPES)})

# ------------------------------------------------------------------ lamps and trees along the edge
rng = np.random.default_rng(60)                                    # from here on nothing depends on who parked where
edge, long = walk(outline(2.2), 11.0); lamps = [(x, z, math.atan2(-F.at(gz, np.array([[x, z]]))[0], -F.at(gx, np.array([[x, z]]))[0])) for x, z in edge]
inlay = [(fret(n) + fret(n - 1)) / 2 for n in (3, 5, 7, 9, 15, 17, 19)]
dots = [(x, 0.0) for x in inlay] + [((fret(12) + fret(11)) / 2, s * 1.0 * float(spacing(fret(12)))) for s in (-1, 1)]
trees = [(x, z, 1.0, 0) for x, z in dots]                            # x, z, size, 0 pink / 1 green
e2, _ = walk(outline(3.6), 5.5)
for i, (x, z) in enumerate(e2):
    if i % 2: trees.append((x + rng.normal(0, .3), z + rng.normal(0, .3), rng.uniform(.62, 1.0), 0 if rng.random() < .42 else 1))

# ------------------------------------------------------------------ the city: rings of houses that follow the guitar, then a grid that has lost its ruler
cable = [(-37.4, 82.8), (-46, 110), (-30, 146), (20, 160), (90, 156), (170, 163), (232, 176)]
AMP = (262.0, 180.0, 46.0, 30.0)                                    # centre, width, depth
LAKE = (70.0, -205.0, 74.0, 40.0)
METRO_X = NUT + 1.2
def curve(c, n):
    c = np.array(c, float); c = np.vstack([2 * c[0] - c[1], c, 2 * c[-1] - c[-2]]); o = []
    for u in np.linspace(0, len(c) - 3, n):
        i = min(int(u), len(c) - 4); t = u - i; a, b, d, e = c[i:i + 4]; o.append(.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - 3 * d + e - a) * t ** 3))
    return np.array(o)
cable = curve(cable, 160); arm = curve(P["arm"], 60)
def reserved(p, pad):
    p = np.asarray(p, float); x, z = p[..., 0], p[..., 1]
    lake = np.hypot((x - LAKE[0]) / (LAKE[2] + pad), (z - LAKE[1]) / (LAKE[3] + pad)) < 1
    amp = (abs(x - AMP[0]) < AMP[3] / 2 + 12 + pad) & (abs(z - AMP[1]) < AMP[2] / 2 + 8 + pad)
    met = abs(x - METRO_X) < 5.5 + pad; d = np.min(np.hypot(x[..., None] - cable[:, 0], z[..., None] - cable[:, 1]), -1) < 5 + pad
    way = (x > NUT) & (abs(z) < 13 + pad) & (x > 440)
    return lake | amp | met | d | way
houses, hb = [], Boxes(24.0)
def house(x, z, yaw, w, d, h, kind): houses.append((x, z, yaw, w, d, h, kind)); hb.add(x, z, yaw, d, w)
def grad(p): g = np.array([F.at(gx, np.array([p]))[0], F.at(gz, np.array([p]))[0]]); return g / (np.linalg.norm(g) + 1e-9)
front = 7.2
for ring, (off, depth, floors, gap) in enumerate([(front, 11, (2, 4), .3), (front + 14.5, 11, (2, 5), .5), (front + 35, 12, (2, 6), .5), (front + 50, 12, (2, 7), .6), (front + 71, 12, (2, 6), .8)]):
    line, long = walk(outline(off + depth / 2), .5); i, since = 0, 0.0
    while i < len(line) - 24:
        w = float(rng.uniform(8.5, 15)); j = i + int(w / 2 / .5); p = line[min(j, len(line) - 1)]; d = depth + float(rng.uniform(-1.5, 1)); g = grad(p); yaw = math.atan2(g[1], g[0])
        near = g[0] < -.25 or g[1] > .35                              # these stand between the camera in the sky and the guitar: keep them low
        h = int(rng.integers(floors[0], floors[1] + (0 if near and ring < 2 else 1))); kind = 0
        if ring >= 2 and not near and rng.random() < .05: h, kind = int(rng.integers(9, 17)), 1
        k = Boxes.corners(*p, yaw, d, w)
        if F.at(ROAD, k).min() > off - 2.4 and not reserved(k, 1.5).any() and not hb.hits(*p, yaw, d, w, -.25):
            house(p[0], p[1], yaw, w, d, h, kind); i += int((w + gap) / .5) + 1; since += w
            if since > 46: i += 16; since = 0.0                        # a side street
        else: i += 5
nr = len(houses)
def noise2(n, seed, lo, hi, cells):
    r = np.random.default_rng(seed); g = gaussian_filter(r.normal(size=(cells, cells)), 1.1); g /= abs(g).max()
    def at(p):
        p = np.asarray(p, float); q = (np.atleast_2d(p) - lo) / (hi - lo) * (cells - 1); return map_coordinates(g, [q[..., 1], q[..., 0]], order=3, mode="nearest").reshape(p.shape[:-1])
    return at
nx, nz = noise2(0, 5, -1500, 1500, 15), noise2(0, 9, -1500, 1500, 15); AMPL = 60.0
warp = lambda q: np.asarray(q, float) + AMPL * np.stack([nx(q), nz(q)], -1)
def streets(lo, hi, a, b, seed):
    r = np.random.default_rng(seed); o, x, i = [], lo, 0
    while x < hi: big = i % 4 == 0; o.append((x, 12.0 if big else 6.5)); x += r.uniform(a, b) + (12.0 if big else 6.5); i += 1
    return o
U, V = streets(-1000, 1500, 62, 96, 3), streets(-1150, 1150, 30, 38, 4)
for (u0, wu), (u1, wv) in zip(U, U[1:]):
    for (v0, a), (v1, b) in zip(V, V[1:]):
        ua, ub, va, vb = u0 + wu / 2 + 1.5, u1 - wv / 2 - 1.5, v0 + a / 2 + 1.5, v1 - b / 2 - 1.5; mid = warp([(ua + ub) / 2, (va + vb) / 2])
        far = math.hypot(mid[0] - 200, mid[1])
        if far > 1050 or mid[0] < -520: continue
        if rng.random() < .035 and far > 180: trees += [(*warp([rng.uniform(ua, ub), rng.uniform(va, vb)]), rng.uniform(.8, 1.5), 1) for _ in range(12)]; continue
        for side in (0, 1):
            u = ua; dv = (vb - va) / 2 - .6; v = va + dv / 2 if side == 0 else vb - dv / 2
            while u < ub - 7:
                w = min(float(rng.uniform(9, 17)) * (1.5 if far > 480 else 1), ub - u); q = np.array([u + w / 2, v]); p = warp(q); e = warp(q + [1, 0]) - p; yaw = math.atan2(e[1], e[0]) + math.pi / 2 * (1 if side else -1)
                dd = dv * float(rng.uniform(.82, .98)); u += w + (.5 if rng.random() < .7 else 2.5)
                if rng.random() < .06: continue
                k = Boxes.corners(p[0], p[1], yaw, dd, w - .4)
                if -400 < p[0] < 880 and abs(p[1]) < 425 and F.at(ROAD, k).min() < 21: continue
                if reserved(k, 2).any() or (far < 420 and hb.hits(p[0], p[1], yaw, dd, w - .4, .2)): continue
                r = rng.random(); h, kind = (int(rng.integers(2, 6)), 0) if r < .86 else (int(rng.integers(5, 9)), 0) if r < .965 else (int(rng.integers(10, 24)), 1)
                if p[0] < -60 and h > 5: h = 4
                house(p[0], p[1], yaw, w - .4, dd, h, kind)
H = np.array(houses); print(f"[{time.time()-T0:4.1f}s] {nr} houses in rings, {len(H)-nr} in the grid, {len(trees)} trees, {len(lamps)} lamps")

# ------------------------------------------------------------------ the town at night: streets that carry traffic, and the lamps along them
lines, posts = [], []
def cutup(p, keep, big):
    """the parts of a line where it is allowed to be"""
    i = 0
    while i < len(p):
        if not keep[i]: i += 1; continue
        j = i
        while j < len(p) and keep[j]: j += 1
        if j - i > 5: lines.append((p[i:j], big))
        i = j
def allowed(p): inf = (p[:, 0] > -415) & (p[:, 0] < 895) & (abs(p[:, 1]) < 435); r = np.full(len(p), 200.0); r[inf] = F.at(ROAD, p[inf]); return (r > front + 84) & ~reserved(p, -3) & (np.hypot(p[:, 0] - 200, p[:, 1]) < 1000) & (p[:, 0] > -560)
for u, w in U: p = warp(np.stack([np.full(170, u), np.linspace(-1100, 1100, 170)], -1)); cutup(p, allowed(p), w > 9)
for v, w in V: p = warp(np.stack([np.linspace(-1000, 1400, 185), np.full(185, v)], -1)); cutup(p, allowed(p), w > 9)
for off in (front + 30.2, front + 66.1): p = walk(outline(off), 9.0)[0]; p = np.vstack([p, p[:1]]); cutup(p, ~reserved(p, -3), True)
for k, (p, big) in enumerate(lines):
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; cool = big and k % 3 == 1
    for j, a in enumerate(np.arange(6 + k * 7 % 12, s[-1], 24 if big else 30)):
        i = min(np.searchsorted(s, a, "right") - 1, len(p) - 2); t = (a - s[i]) / (s[i + 1] - s[i]); d = p[i + 1] - p[i]; d = d / np.hypot(*d); q = p[i] + (p[i + 1] - p[i]) * t + np.array([-d[1], d[0]]) * (4.6 if big else 2.4) * (1 if j % 2 else -1)
        if math.hypot(q[0] - 200, q[1]) < (1000 if big else 560): posts.append((q[0], q[1], 1 if cool else 0, 1 if big else 0))
posts = np.array(posts); print(f"[{time.time()-T0:4.1f}s] {len(lines)} streets, {len(posts)} lamps along them")

# ------------------------------------------------------------------ pictures the ground reads: near distances, far streets
N = Field(-110, 530, -130, 130, 640 / 2048); G = Field(-800, 1200, -1000, 1000, 2000 / 2048)
def s_src(): t = pathlib.Path(__file__).read_text(encoding="utf8"); return t[t.index("def pictures"):t.index("stamp = KEEP")].encode()
def pictures():
    gy_, gx_ = np.mgrid[0:N.h, 0:N.w]; pts = np.stack([N.x0 + (gx_ + .5) * N.step, N.z0 + (gy_ + .5) * N.step], -1)
    enc = lambda d: np.clip(np.round(128 + d * 10), 0, 255).astype(np.uint8)       # ten steps a metre, 128 is the edge
    hm = np.zeros((N.h, N.w), np.float32)
    for x, z, yaw, w, d, h, k in H:
        if -130 < x < 550 and abs(z) < 150: cv2.fillPoly(hm, [np.round(N.px(Boxes.corners(x, z, yaw, d, w)) * 16).astype(np.int32)], 1.0, lineType=8, shift=4)
    near = np.dstack([enc(F.at(ROAD, pts)), enc(F.at(GUARD, pts)), np.clip(gaussian_filter(hm, 5) * 255, 0, 255).astype(np.uint8)])
    gy_, gx_ = np.mgrid[0:G.h, 0:G.w]; pts = np.stack([G.x0 + (gx_ + .5) * G.step, G.z0 + (gy_ + .5) * G.step], -1)
    q = pts.copy()
    for _ in range(5): q = pts - AMPL * np.stack([nx(q), nz(q)], -1)
    def dist(v, st): c = np.array([s[0] for s in st]); w = np.array([s[1] for s in st]); i = np.clip(np.searchsorted(c, v), 1, len(c) - 1); a, b = i - 1, i; return np.minimum(abs(v - c[a]) - w[a] / 2, abs(v - c[b]) - w[b] / 2), np.where(abs(v - c[a]) < abs(v - c[b]), w[a], w[b])
    du, wu = dist(q[..., 0], U); dv, wv = dist(q[..., 1], V); road = np.clip(.5 - np.minimum(du, dv) / 1.5, 0, 1)
    hm = np.zeros((G.h, G.w), np.float32)
    for x, z, yaw, w, d, h, k in H: cv2.fillPoly(hm, [np.round(G.px(Boxes.corners(x, z, yaw, d, w)) * 16).astype(np.int32)], 1.0, lineType=8, shift=4)
    ring = F.at(ROAD, pts); inF = (pts[..., 0] > -415) & (pts[..., 0] < 895) & (abs(pts[..., 1]) < 435); ring = np.where(inF, ring, 200)
    for lo, hi in ((front + 26.8, front + 33.6), (front + 62.6, front + 69.6)): road = np.where((ring > lo) & (ring < hi), 1, np.where(ring < front + 84, np.where((ring > lo) & (ring < hi), 1, road * (hm < .5)), road))
    pool = np.zeros((G.h, G.w), np.float32); big = np.zeros_like(pool); ij = np.round(G.px(posts[:, :2])).astype(int); ok = (ij >= 0).all(1) & (ij[:, 0] < G.w) & (ij[:, 1] < G.h); np.add.at(pool, (ij[ok, 1], ij[ok, 0]), .7 + .5 * posts[ok, 3]); np.add.at(big, (ij[ok, 1], ij[ok, 0]), 1.0)
    glow = gaussian_filter(pool, 4.2) * 82 * (.35 + .65 * np.clip(gaussian_filter(road, 1.2) * 1.4, 0, 1)) + gaussian_filter(road, 1.6) * .10; lk = np.hypot((pts[..., 0] - LAKE[0]) / LAKE[2], (pts[..., 1] - LAKE[1]) / LAKE[3])
    wob = 1 + .16 * np.sin(np.arctan2(pts[..., 1] - LAKE[1], pts[..., 0] - LAKE[0]) * 3 + 1) + .07 * np.sin(np.arctan2(pts[..., 1] - LAKE[1], pts[..., 0] - LAKE[0]) * 7)
    lake = np.clip((wob * .9 - lk) * 24, 0, 1); far = np.dstack([road * 255 * (lake < .5), np.clip(glow * 210, 0, 255), lake * 255]).astype(np.uint8)
    return near, far
stamp = KEEP / "pictures.txt"; now = hashlib.md5(H.round(3).tobytes() + posts.round(2).tobytes() + tag.encode() + s_src()).hexdigest()
if not (stamp.exists() and stamp.read_text() == now and (OUT / "near.webp").exists() and (OUT / "far.webp").exists()):
    near, far = pictures()
    with ThreadPoolExecutor(2) as pool: list(pool.map(lambda a: Image.fromarray(a[1]).save(OUT / a[0], "WEBP", lossless=True, quality=100, method=6), (("near.webp", near), ("far.webp", far))))
    stamp.write_text(now)

# ------------------------------------------------------------------ numbers
def i16(a, k): return np.clip(np.round(np.asarray(a, float) * k), -32768, 32767).astype("<i2")
blobs, at, idx = [], 0, {}
def blob(name, cols):
    global at
    a = np.stack(cols, 1); b = a.tobytes(); idx[name] = dict(at=at, n=len(a), k=a.shape[1]); blobs.append(b); at += len(b)
turnpi = lambda a: (np.asarray(a) + math.pi) % (2 * math.pi) - math.pi
blob("jam", [i16(J[:, 0], 1), i16(J[:, 1], 150), i16(J[:, 2], 150), i16(turnpi(J[:, 3]), 10000), i16(inside_guard, 1), i16(lane, 1), i16(turn, 1)])
blob("houses", [i16(H[:, 0], 20), i16(H[:, 1], 20), i16(turnpi(H[:, 2]), 10000), i16(H[:, 3], 100), i16(H[:, 4], 100), i16(H[:, 5], 1), i16(H[:, 6], 1)])
T = np.array(trees); blob("trees", [i16(T[:, 0], 20), i16(T[:, 1], 20), i16(T[:, 2], 1000), i16(T[:, 3], 1)])
L = np.array(lamps); blob("lamps", [i16(L[:, 0], 20), i16(L[:, 1], 20), i16(L[:, 2], 10000)])
blob("posts", [i16(posts[:, 0], 20), i16(posts[:, 1], 20), i16(posts[:, 2], 1)]); FL = [(q[0], q[1], k, b) for k, (p, b) in enumerate(lines) for q in p]; FL = np.array(FL, float); blob("flow", [i16(FL[:, 0], 20), i16(FL[:, 1], 20), i16(FL[:, 2], 1), i16(FL[:, 3], 1)])
e = walk(outline(0), .8)[0]; blob("edge", [i16(e[:, 0], 40), i16(e[:, 1], 40)]); blob("cable", [i16(cable[:, 0], 40), i16(cable[:, 1], 40)]); blob("arm", [i16(arm[:, 0], 100), i16(arm[:, 1], 100)])
(OUT / "plan.bin").write_bytes(b"".join(blobs))
R = lambda a: np.round(np.asarray(a, float), 3).tolist()
json.dump(dict(scale=S, types=TYPES, size=SIZE, stop=STOP, named={j[4]: i for i, j in enumerate(jam) if j[4]}, bridge=BR * S, nut=NU * S, nutX=NUT, board=FB0, frets=R([fret(n) for n in range(1, 23)]), dots=R(dots), station=station,
               knobs=R(knobs), switch=R([*sw[0], sw[1]]), jack=R(P["jack"][0]), straps=R(P["strap"]), posts=R(P["tuner_posts"]), buttons=R(P["tuner_buttons"]), pickups=R([[*np.sort(P[k][:, 0]), *np.sort(P[k][:, 1])] for k in ("humbucker", "middle", "neck_pu")]),
               amp=AMP, lake=LAKE, metro=METRO_X, near=[N.x0, N.z0, N.w * N.step, N.h * N.step], far=[G.x0, G.z0, G.w * G.step, G.h * G.step], blobs=idx), open(OUT / "plan.json", "w"), separators=(",", ":"))
print(f"[{time.time()-T0:4.1f}s]", {f.name: f"{f.stat().st_size/1024:.0f} KB" for f in sorted(OUT.iterdir())})

# ------------------------------------------------------------------ what it might look like from the sky
if len(sys.argv) > 1:
    A = Field(-110, 530, -150, 210, .3); im = np.zeros((A.h, A.w, 3), np.float32); im[:] = (.03, .028, .05)
    def poly(q, c, k=1.0): cv2.fillPoly(im, [np.round(A.px(q) * 16).astype(np.int32)], [float(v) * k for v in c], lineType=cv2.LINE_AA, shift=4)
    for x, z, yaw, w, d, h, k in H:
        if -140 < x < 560 and -170 < z < 230: poly(Boxes.corners(x, z, yaw, d, w), (.10, .09, .15), .7 + .5 * ((x * 7.7 + z * 3.1) % 1))
    poly(body, (.05, .02, .02)); poly(neck, (.16, .085, .04)); poly(head, (.30, .22, .13))
    for n in range(1, 23): poly(np.array([[fret(n) - .3, -neck_half(fret(n))], [fret(n) + .3, -neck_half(fret(n))], [fret(n) + .3, neck_half(fret(n))], [fret(n) - .3, neck_half(fret(n))]]), (.6, .5, .35))
    light = np.zeros_like(im)
    for (t, x, z, yaw, _), g in zip(jam, inside_guard):
        l, w = SIZE[TYPES[t]]; d = np.array([math.cos(yaw), math.sin(yaw)]); poly(Boxes.corners(x, z, yaw, l, w), (.30, .28, .27) if g else (.17, .05, .05))
        p = np.array([x, z]) + d * (l / 2 + 1 if g else -l / 2 - .4); c = tuple(int(v) for v in np.round(A.px(p))); cv2.circle(light, c, 3 if w > 1 else 2, (1.0, .92, .78) if g else (1.6, .05, .03), -1)
    for x, z, a in lamps: cv2.circle(light, tuple(int(v) for v in np.round(A.px((x, z)))), 2, (2.2, 1.1, .3), -1)
    for s in (-2.5, -1.5, -.5, .5, 1.5, 2.5):
        q = np.array([[x, s * float(spacing(x))] for x in np.linspace(3, NUT, 220)])
        for p in q: cv2.circle(light, tuple(int(v) for v in np.round(A.px(p))), 1, (.9, 1.2, 1.4), -1)
    for x0, x1, z0, z1 in [np.r_[np.sort(P[k][:, 0]), np.sort(P[k][:, 1])] for k in ("humbucker", "middle", "neck_pu")]: poly(np.array([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]), (.62, .62, .66))
    poly(np.array([[station[0], station[2]], [station[1], station[2]], [station[1], station[3]], [station[0], station[3]]]), (.4, .44, .52))
    for x, z, r in knobs: cv2.circle(im, tuple(int(v) for v in np.round(A.px((x, z)))), int(r / .3), (.85, .85, .8), -1, cv2.LINE_AA)
    for x, z in dots: cv2.circle(im, tuple(int(v) for v in np.round(A.px((x, z)))), int(3 / .3), (.95, .45, .62), -1, cv2.LINE_AA)
    for q, c, w in ((cable, (.4, .55, .7), 7), (arm, (.75, .75, .8), 5)): cv2.polylines(im, [np.round(A.px(q) * 16).astype(np.int32)], False, c, int(w / .3 / 2), cv2.LINE_AA, 4)
    im += light + gaussian_filter(light, (4, 4, 0)) * 2.6 + gaussian_filter(light, (18, 18, 0)) * 1.8
    im = 1 - np.exp(-im * 1.25); cv2.imwrite(sys.argv[1], (np.clip(im, 0, 1) ** (1 / 2.0) * 255).astype(np.uint8)[..., ::-1])
