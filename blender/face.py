"""A face from one spot, loose junk from anywhere else.

Every piece faces a fixed eye point E and may sit at any distance from it. A
piece twice as far away looks half as big, so its size in the picture is chosen
by moving it, never by scaling it. From E the pieces close up into a portrait.
Step aside and they are spread over a metre and a half of empty air.

The portrait is posterised: poplar is lit skin, blue paint is shadow and hair,
jatoba is brows and lips, white plastic is eyes and shirt. The light and dark
come from Blender's CC0 "Planar Head" base mesh, lit from the left
(reference/face_light.png). It is nobody in particular.

    python blender/face.py out.png     (draws a flat preview, takes about 10 s)
"""
import hashlib
import json
import math
import pathlib
import sys

import cv2
import numpy as np

from outlines import area, mesh, outline
from packing import Board

HERE = pathlib.Path(__file__).parent
D = 1200.0                       # the picture plane is this far from the eye
H = 1000.0                       # height of the eye above the floor
E = np.array([0.0, -D, H])       # workshop frame: X right, Y away, Z up
rng = np.random.default_rng(11)


def basis(X, Y):
    """Axes of something that faces the eye from picture point (X, Y)."""
    v = np.array([X, D, Y]); v /= np.linalg.norm(v); r = np.array([D, -X, 0.0]); r /= np.linalg.norm(r)
    return np.c_[r, np.cross(-v, r), -v]


def spot(X, Y, k): return E + k * np.array([X, D, Y])


def poly(b, pts):
    im = np.zeros(b.shape, np.uint8); cv2.fillPoly(im, [np.round((np.array(pts, float) - b.o) * b.px * 16).astype(np.int32)], 1, shift=4); return im.astype(bool)


def regions(b):
    """What colour the picture wants at every point."""
    im = cv2.imread(str(HERE / "reference" / "face_light.png"), cv2.IMREAD_UNCHANGED).astype(np.float32) / 255; im = im[::-1]
    mx = (b.X + 280).astype(np.float32); my = (b.Y + 280).astype(np.float32)
    take = lambda c, s: cv2.remap(cv2.GaussianBlur(im[..., c], (0, 0), s), mx, my, cv2.INTER_LINEAR, borderValue=0)
    head = take(3, 1.5) > .5; dark = head & (take(0, 5.0) < .40)
    grow = lambda m, rx, ry: cv2.dilate(m.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(rx * 2 * b.px) | 1, int(ry * 2 * b.px) | 1))).astype(bool)
    skull = head & (b.Y > 22) & (np.abs(b.X) < 158)
    line = np.interp(b.X, [-175, -154, -128, -84, -34, 18, 66, 108, 136, 156, 175], [18, 62, 138, 176, 184, 170, 146, 122, 92, 40, 18])
    hair = grow(skull, 13, 27) & (b.Y > line)
    head &= ~hair; dark &= ~hair
    neck = poly(b, [(-80, -180), (-86, -300), (-104, -330), (104, -330), (86, -300), (80, -180)]) & ~head
    lit = neck & (b.X < -4) & (b.Y < -246 - (b.X + 86) * .72)
    vee = poly(b, [(-104, -326), (-62, -306), (0, -372), (62, -306), (104, -326), (12, -425), (-12, -425)])
    coat = poly(b, [(-86, -306), (-190, -338), (-280, -366), (-322, -396), (-330, -425), (330, -425), (322, -396), (280, -366), (190, -338), (86, -306), (30, -425), (-30, -425)]) & ~vee
    neck &= ~vee & ~coat; lit &= neck
    return dict(light=(head & ~dark) | lit, dark=dark | (neck & ~lit), hair=hair, vee=vee & ~neck, coat=coat)


def flow(b, masks):
    """Tiles run along the nearest edge of their region, the way a mosaic is laid."""
    gx, gy = np.zeros(b.shape, np.float32), np.zeros(b.shape, np.float32)
    for m in masks:
        d = cv2.GaussianBlur(cv2.distanceTransform(m.astype(np.uint8), cv2.DIST_L2, 5), (0, 0), 9 * b.px)
        x, y = cv2.Sobel(d, cv2.CV_32F, 1, 0), cv2.Sobel(d, cv2.CV_32F, 0, 1); gx[m] = x[m]; gy[m] = y[m]
    ang = np.degrees(np.arctan2(gy, gx)) + 90
    def at(x, y):
        j = int(np.clip((x - b.o[0]) * b.px, 0, b.shape[1] - 1)); i = int(np.clip((y - b.o[1]) * b.px, 0, b.shape[0] - 1)); return float(ang[i, j])
    return at


class Tile:
    __slots__ = ("n", "X", "Y", "k", "turn", "R", "tilt", "sl", "m", "kind", "fixed")
    def __init__(self, n, X, Y, k, turn, R, tilt, kind, fixed): self.n, self.X, self.Y, self.k, self.turn, self.R, self.tilt, self.kind, self.fixed, self.sl, self.m = n, X, Y, k, turn, R, tilt, kind, fixed, None, None


HEEL = np.array([[-28.6, -8.3], [28.6, -8.3], [28.6, 8.3], [-28.6, 8.3]])          # butt end of the neck
BLUE, WOOD, WHITE = ("dark", "hair", "coat"), ("light",), ("vee",)


def solve(P, rounds=2):
    """P is the poses module. Returns the tiles, the board and what each region wanted."""
    b = Board(-350, -430, 350, 300, px=.5); want = regions(b); BY = P.BY; tiles = []; free = set(BY)
    any_ = np.any(list(want.values()), axis=0); at = flow(b, [want[k] for k in ("light", "dark", "hair", "vee", "coat")])
    face_up = lambda n: P.flat(n, "up") if BY[n]["family"] == "body" else P.I
    pick = lambda kinds: np.any([want[k] for k in kinds], axis=0)

    def put(n, X, Y, k, turn=0.0, R=None, tilt=0.0, kind=None, fixed=True, shape=None):
        t = Tile(n, X, Y, k, turn, face_up(n) if R is None else R, tilt, kind, fixed); r = b.stamp(shape or outline(n, R=t.R), X, Y, turn, 1 / k); free.discard(n)
        if r: t.sl, t.m = r; b.covered[t.sl] |= t.m
        tiles.append(t); return t

    # ---- features, placed by hand -----------------------------------------------------
    Y90 = P.rz(90); slab = lambda i: f"slab_{i:02d}"
    for sg, whites in ((-1, ("pickup_neck", "pickup_bobbin_a")), (1, ("pickup_middle", "pickup_bobbin_b"))):
        for n, dy, k in zip(whites, (3.5, -15.5), (.90, .93)): put(n, sg * 79, dy, k, 0, Y90)
    for i, x in enumerate((-77, 80)): put(f"ferrule_{i}", x, -5, .56, 0, P.I, 17); put(f"bolt_{i}", x, -5, .5585, 0, P.I, 17)
    # brows of two short slabs each, and the lids under them
    for i, x, y, a, k in ((19, -106, 33, 16, .98), (20, -60, 42, -5, 1.0), (18, 106, 37, -14, .98), (21, 60, 42, 8, 1.0), (16, -80, 20, 1, 1.06), (15, 80, 20, -1, 1.06)): put(slab(i), x, y, k, a, Y90)
    # the nose is the neck, pointing straight at you, with its fretboard side underneath
    heel = P.rz(180) @ np.array([[0, -1, 0], [0, 0, 1], [-1, 0, 0]], float); nose = put("neck", -4, -92, 1.04, 0, heel, shape=[HEEL])
    tube = np.zeros(b.shape, bool); tube[nose.sl] |= nose.m; put(slab(22), -4, -106.5, 1.03, 0, Y90)
    # upper lip from two slabs, the nut for the line, a half-moon offcut below
    put(slab(14), -31, -160, .99, 11, Y90); put(slab(13), 25, -160, .99, -11, Y90); put("nut", -4, -169, .82, 0, Y90); put("body_1_5_0", -3, -180.5, 1.02); put(slab(17), 0, -203, 1.12, 0, Y90)

    # ---- everything else is found by trying -------------------------------------------
    def gain_for(kinds, k, bad, skip=None):
        """Points per pixel for a tile at distance k: nearer tiles hide it, farther ones it hides."""
        near = np.zeros(b.shape, bool); far = np.zeros(b.shape, bool)
        for t in tiles:
            if t is skip or t.sl is None: continue
            (near if t.k <= k else far)[t.sl] |= t.m
        good = pick(kinds); g = np.where(good, 1.0, np.where(any_, -bad, -bad * 1.25)); g[far & good] = 0.0; g[near] = 0.0
        if 1.0 < k < 1.68: g[tube] = -6.0
        return g

    def fill(names, kinds, ks, bad=2.2, wob=6.0, tries=600):
        for n, k in sorted(zip(names, ks), key=lambda t: t[1]):
            R = face_up(n) if not n.startswith("slab") else Y90; v, best = b.best(outline(n, R=R), gain_for(kinds, k, bad), rng, n=tries, turns=(0, 0, 0, 90, 180), wobble=wob, k=1 / k, field=at) or (0, None)
            if best is None or v / b.px ** 2 < 60: rest.append((n, kinds)); continue
            put(n, best[0], best[1], k, best[2], R, kind=(kinds, bad), fixed=False)

    rest = []; body = [p for p in P.PARTS if p["family"] == "body" and p["name"] in free]
    get = lambda layers, *kinds: [p["name"] for p in sorted(body, key=lambda p: -p["volume"]) if p["layer"] in layers and p["kind"] in kinds and p["name"] in free]
    ramp = lambda a, c, n: np.linspace(a, c, n) + rng.normal(0, .02, n)
    def go(names, kinds, a, c, **o): fill(names, kinds, ramp(a, c, len(names)), **o)
    full, near, odd = get((0, 3), "full"), get((0, 3), "near"), get((0, 3), "odd")
    go(full[:14], ["coat"], .92, 1.16, bad=1.6); go(full[14:28], ["hair"], 1.10, 1.42); go(full[28:] + near, ["dark"], 1.04, 1.52)
    go(odd[:20], ["dark"], 1.15, 1.75); go(odd[20:], list(BLUE), 1.2, 1.8)
    guard = P_guard(P, free); go(guard, ["vee"], 1.05, 1.6, bad=1.6)
    raw = get((1, 2), "full", "near"); go(raw, ["light"], 1.45, 2.28); go(get((1, 2), "odd"), ["light"], 1.5, 2.3)
    slabs = [slab(i) for i in range(1, 23) if slab(i) in free]; go(slabs, ["dark"], 1.3, 1.9)
    for r in range(rounds):                                                          # lift the least useful tiles and try them again
        order = []
        for t in tiles:
            if t.fixed: continue
            order.append((float(gain_for(t.kind[0], t.k, t.kind[1], t)[t.sl][t.m].sum()), t))
        for v0, t in sorted(order, key=lambda q: q[0])[:int(len(order) * .62)]:
            g = gain_for(t.kind[0], t.k, 1.7, t); v0 = float(g[t.sl][t.m].sum()); v, best = b.best(outline(t.n, R=t.R), g, rng, n=420, turns=(0, 0, 90, 180), wobble=10, k=1 / t.k, field=at) or (0, None)
            if best and v > v0 + 8: t.X, t.Y, t.turn = best; t.sl, t.m = b.stamp(outline(t.n, R=t.R), *best, 1 / t.k)
        b.covered[:] = False
        for t in tiles:
            if t.sl: b.covered[t.sl] |= t.m
    # black parts deep in the shadow, then anything that is still in hand
    left = rest[:]; rest.clear()
    for n, k in (("back_cover", 1.95), ("pickup_base", 1.85), ("jack", 1.7)): fill([n], list(BLUE), [k], bad=1.2, wob=60, tries=900)
    for n, kinds in sorted(left, key=lambda t: -area(outline(t[0]))): fill([n], kinds, [1.72 + .5 * rng.random()], bad=1.0, wob=40, tries=700)
    # two tiles that overlap in the picture must not be in the same place in the air
    for _ in range(6):
        for i, t in enumerate(tiles):
            for u in tiles[i + 1:]:
                if t.sl is None or u.sl is None or abs(t.k - u.k) > .0105 or (t.fixed and u.fixed): continue
                y0, y1 = max(t.sl[0].start, u.sl[0].start), min(t.sl[0].stop, u.sl[0].stop); x0, x1 = max(t.sl[1].start, u.sl[1].start), min(t.sl[1].stop, u.sl[1].stop)
                if y1 <= y0 or x1 <= x0: continue
                a = t.m[y0 - t.sl[0].start:y1 - t.sl[0].start, x0 - t.sl[1].start:x1 - t.sl[1].start]; c = u.m[y0 - u.sl[0].start:y1 - u.sl[0].start, x0 - u.sl[1].start:x1 - u.sl[1].start]
                if (a & c).any(): w = u if not u.fixed else t; w.k += .0115 if w.k >= (t if w is u else u).k else -.0115
    return tiles, b, want, free


def frame(P, tiles, free):
    """The frets are a face detector's box: two to every arm of the four corners."""
    X0, X1, Y0, Y1 = -214, 214, -286, 300; fr = sorted((n for n in free if n.startswith("fret_")), key=lambda n: (-P.SIZE[n][1], n))
    for cx, sx in ((X0, 1), (X1, -1)):
        for cy, sy in ((Y0, 1), (Y1, -1)):
            for flat in (True, False):
                run = 0.0
                for i in range(2):
                    n = fr.pop(0); k = float(rng.uniform(.72, 1.18)); w = P.SIZE[n][1] / k; c = run + w / 2; run += w + 1
                    x, y = (cx + sx * c, cy) if flat else (cx, cy + sy * c); tiles.append(Tile(n, x, y, k, 0, P.rz(90) if flat else P.I, 0, None, True)); free.discard(n)


def hide(P, b, tiles, free):
    """Everything else waits behind something, where the front view cannot see it."""
    lost = 0
    for n in sorted(free, key=lambda n: (-float(np.prod(sorted(P.SIZE[n])[1:])), n)):      # by name too, so that every run gives the same face
        done = False; big = max(P.SIZE[n])
        for attempt in range(260):
            q = rng.normal(size=4); R = P.mat(q / np.linalg.norm(q)) if big < 90 else P.rz(rng.uniform(0, 360)) @ P.rx(rng.uniform(-25, 25)); k = float(rng.uniform(1.25, 2.62)); half = np.abs(R[2]) @ P.SIZE[n] / 2 / D
            cover = np.zeros(b.shape, bool)
            for t in tiles:
                if t.sl is not None and t.k < k - half - .012: cover[t.sl] |= t.m
            ys, xs = np.nonzero(cv2.erode(cover.astype(np.uint8), np.ones((5, 5), np.uint8))); shape = outline(n, R=R, px=2.0)
            for i in rng.integers(len(ys), size=24):
                c = np.mean([(p.min(0) + p.max(0)) / 2 for p in shape], axis=0) / k; X, Y = b.o + np.array([xs[i], ys[i]]) / b.px - c; r = b.stamp(shape, X, Y, 0, 1 / k)
                if r is None or r[1].sum() < sum(map(lambda p: cv2.contourArea(p.astype(np.float32)), shape)) / k ** 2 * b.px ** 2 * .6 or not cover[r[0]][r[1]].all(): continue
                if any(t.sl is not None and abs(t.k - k) < half + .008 and _hit(t, r) for t in tiles): continue
                t = Tile(n, X, Y, k, 0, R, 0, None, True); tiles.append(t); t.sl, t.m = r; done = True; break
            if done: break
        if not done: lost += 1; tiles.append(Tile(n, 0, -60, 2.7 + .01 * lost, 0, P.I, 0, None, True))
    free.clear(); return lost


def _hit(t, r):
    y0, y1 = max(t.sl[0].start, r[0][0].start), min(t.sl[0].stop, r[0][0].stop); x0, x1 = max(t.sl[1].start, r[0][1].start), min(t.sl[1].stop, r[0][1].stop)
    return y1 > y0 and x1 > x0 and bool((t.m[y0 - t.sl[0].start:y1 - t.sl[0].start, x0 - t.sl[1].start:x1 - t.sl[1].start] & r[1][y0 - r[0][0].start:y1 - r[0][0].start, x0 - r[0][1].start:x1 - r[0][1].start]).any())


def solved(P):
    """The search takes about 25 s, so its answer is kept until the code or the parts change."""
    key = hashlib.sha1((HERE / "face.py").read_text(encoding="utf-8").split("def solved(P)")[0].encode() + (HERE / "build" / "parts.json").read_bytes()).hexdigest(); f = HERE / "build" / "face.json"
    if f.exists() and (d := json.loads(f.read_text()))["key"] == key: return d["tiles"], d["note"]
    tiles, b, want, free = solve(P); any_ = np.any(list(want.values()), axis=0); seen = {t.n for t in tiles}; frame(P, tiles, free); lost = hide(P, b, tiles, free)
    note = f"{len(seen)} parts make the picture, {100 * (any_ & ~b.covered).sum() / any_.sum():.1f}% still open, {lost} could not be hidden"
    out = [dict(n=t.n, X=float(t.X), Y=float(t.Y), k=float(t.k), turn=float(t.turn), R=np.asarray(t.R).tolist(), tilt=t.tilt, kind=t.kind[0][0] if t.kind else None, seen=t.n in seen) for t in tiles]
    f.write_text(json.dumps(dict(key=key, note=note, tiles=out))); return out, note


class Obj:
    def __init__(self, d): self.__dict__.update(d); self.R = np.array(self.R)


def face():
    import poses as P
    s = P.Shape("face"); tiles, note = solved(P); tiles = [Obj(t) for t in tiles]; print("          face:", note); rng = np.random.default_rng(5)
    late = {"coat": .06, "vee": .14, "hair": .24, "dark": .36, "light": .5}
    for t in tiles:
        # nothing faces the lamp quite squarely: lacquer would throw it straight back at you
        lean, way = (t.tilt, 0.0) if t.tilt or not t.kind else (rng.uniform(11, 19) if t.kind in BLUE else rng.uniform(3, 11), rng.uniform(0, 360))
        B = basis(t.X, t.Y); R = B @ P.rz(way) @ P.rx(lean) @ P.rz(t.turn - way) @ t.R; pos = spot(t.X, t.Y, t.k)
        if t.n == "neck": pos = pos - R @ np.array([174.4, 0, (P.HI["neck"][2] * 0 + 4.5 - 12.1) / 2])
        o = late.get(t.kind, .4) + .16 * rng.random() if t.kind else .82 + .1 * rng.random() if t.seen else .02 + .3 * rng.random()
        s.put(t.n, pos, R, o, (rng.normal(0, 90), rng.normal(0, 60), rng.normal(0, 90)))
    s.subject = {t.n for t in tiles if t.seen or t.n.startswith('fret_')}
    # strings: the edges of the detector's box, and two stray hairs. Straight from the front, a tangle from the side
    def wire(pts, seed):
        pts = np.array(pts, float); t = np.linspace(0, 1, len(pts)); u = np.linspace(0, 1, 60); xy = np.c_[np.interp(u, t, pts[:, 0]), np.interp(u, t, pts[:, 1])]
        return [tuple(spot(x, y, 1.15 + .32 * math.sin(v * 9 + seed) + .12 * math.sin(v * 23 + seed * 2))) for (x, y), v in zip(xy, u)]
    X0, X1, Y0, Y1 = -214, 214, -286, 300; arc = lambda cx, cy, rx_, ry_, a, c: [(cx + rx_ * math.cos(math.radians(q)), cy + ry_ * math.sin(math.radians(q))) for q in np.linspace(a, c, 30)]
    s.strings = [wire([(X0, Y0), (X0, Y1)], 0), wire([(X0, Y1), (X1, Y1)], 1.3), wire([(X1, Y1), (X1, Y0)], 2.6), wire([(X1, Y0), (X0, Y0)], 3.9), wire(arc(10, 150, 168, 140, 168, 70), 5), wire(arc(40, 176, 120, 118, 150, 30), 6)]
    mid = spot(0, -66, 1.45); s.anchors = dict(focus=tuple(mid), eye=tuple(E), aim=tuple(spot(0, -66, 1))); s.notes = dict(plane=D * .01, top=3.0, bottom=-4.25, half=2.14)
    return s


def P_guard(P, free): return [p["name"] for p in sorted(P.PARTS, key=lambda p: -(p.get("volume") or 0)) if p["family"] == "guard" and p["name"] in free]


INK = dict(paint=(120, 82, 24), wood=(150, 196, 222), maple=(158, 208, 236), jatoba=(28, 58, 118), plastic=(232, 238, 240), black=(20, 18, 17), chrome=(150, 146, 140), steel=(160, 158, 150))


def preview(tiles, b, path, s=1.6):
    from outlines import _PARTS
    W, Hh = int(700 * s), int(730 * s); im = np.zeros((Hh, W, 3), np.uint8); im[:] = (16, 62, 140)
    for t in sorted(tiles, key=lambda t: -t.k):
        polys = [HEEL] if t.n == "neck" else outline(t.n, R=t.R); c, q = math.cos(math.radians(t.turn)) / t.k, math.sin(math.radians(t.turn)) / t.k; M = np.array([[c, -q], [q, c]]); mats = _PARTS[t.n]["mats"]
        col = np.array(INK.get("wood" if BY_LAYER(t.n) == "raw" else "maple" if t.n == "neck" else mats[0], (128, 128, 128)), float) * (1 + .06 * math.sin(hash(t.n) % 97))
        for p in polys:
            q2 = np.round(((p @ M.T + [t.X, t.Y] - b.o) * [s, -s] + [0, Hh]) * 16).astype(np.int32)
            cv2.fillPoly(im, [q2], np.clip(col, 0, 255).tolist(), cv2.LINE_AA, 4); cv2.polylines(im, [q2], True, (col * .62).tolist(), 1, cv2.LINE_AA, 4)
    cv2.imwrite(path, im)


def BY_LAYER(n):
    from outlines import _PARTS
    return "raw" if _PARTS[n]["family"] == "body" and _PARTS[n]["layer"] in (1, 2) else ""


if __name__ == "__main__":
    import time
    import poses as P
    t0 = time.time(); tiles, b, want, free = solve(P); any_ = np.any(list(want.values()), axis=0)
    print("placed", len(tiles), "left", len(free), "open", round(100 * (any_ & ~b.covered).sum() / any_.sum(), 1), "%", round(time.time() - t0, 1), "s", {k: f"{100 * (m & ~b.covered).sum() / m.sum():.1f}%" for k, m in want.items()})
    frame(P, tiles, free); print("could not hide", hide(P, b, tiles, free), round(time.time() - t0, 1), "s"); preview(tiles, b, sys.argv[1] if len(sys.argv) > 1 else "face.png")
