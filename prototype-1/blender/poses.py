"""Where every part of the guitar goes in each shape.

    python blender/poses.py            (needs only numpy; runs in a second or two)

Reads build/parts.json, writes ../public/model/poses.json. Every shape has to
place every part: `Shape.done()` fails if one is missing, used twice, or if
anything was scaled. That is the site's one rule, so it is checked here.

Shapes are laid out in millimetres in a workshop frame: X right, Y away from
the viewer, Z up. The site wants Y up and decimetres; `Shape.done()` converts.
"""
import json
import math
import pathlib
import sys

import numpy as np

from outlines import area, outline
from packing import Board

HERE = pathlib.Path(__file__).parent
DATA = json.loads((HERE / "build" / "parts.json").read_text())
PARTS = DATA["parts"]
BY = {p["name"]: p for p in PARTS}
ML, MW, MT = (v * 100 for v in DATA["module"])           # 76 x 38 x 10.5 mm
TO_THREE = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float)
I = np.eye(3)
rng = np.random.default_rng(40)


def rx(d): c, s = math.cos(math.radians(d)), math.sin(math.radians(d)); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
def ry(d): c, s = math.cos(math.radians(d)), math.sin(math.radians(d)); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def rz(d): c, s = math.cos(math.radians(d)), math.sin(math.radians(d)); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])


def quat(R):
    """Rotation matrix to (x, y, z, w)."""
    t = np.trace(R)
    if t > 0:
        s = math.sqrt(t + 1) * 2; q = [(R[2, 1] - R[1, 2]) / s, (R[0, 2] - R[2, 0]) / s, (R[1, 0] - R[0, 1]) / s, s / 4]
    else:
        i = int(np.argmax(np.diag(R))); j, k = (i + 1) % 3, (i + 2) % 3
        s = math.sqrt(max(1e-12, R[i, i] - R[j, j] - R[k, k] + 1)) * 2; q = [0, 0, 0, (R[k, j] - R[j, k]) / s]
        q[i] = s / 4; q[j] = (R[j, i] + R[i, j]) / s; q[k] = (R[k, i] + R[i, k]) / s
    q = np.array(q); return q / np.linalg.norm(q)


def mat(q):
    x, y, z, w = np.asarray(q, float) / np.linalg.norm(q)
    return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                     [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                     [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


REST_P = {p["name"]: np.array(p["p"]) * 100 for p in PARTS}
REST_R = {p["name"]: mat(p["q"]) for p in PARTS}
SIZE = {p["name"]: (np.array(p["hi"]) - np.array(p["lo"])) * 100 for p in PARTS}


def flat(name, paint="up"):
    """Lay a body block down with its painted face up or down."""
    lay = BY[name].get("layer")
    if lay == 0: return I if paint == "up" else rx(180)
    if lay == 3: return rx(180) if paint == "up" else I
    return I


def painted(name):
    return BY[name].get("layer") in (0, 3)


class Shape:
    def __init__(self, name):
        self.name, self.pose, self.free = name, {}, {p["name"] for p in PARTS}
        self.strings, self.anchors, self.notes, self.groups, self.flex, self.subject = None, {}, {}, {}, {}, None

    def put(self, name, p, R=I, order=0.5, come=(0, 0, 70)):
        if name not in self.free:
            raise KeyError(f"{self.name}: {name} is already placed or does not exist")
        assert abs(np.linalg.det(R) - 1) < 1e-6 and np.allclose(R @ R.T, I, atol=1e-6), f"{name}: not a rigid move"
        self.free.discard(name); self.pose[name] = (np.asarray(p, float), R, float(order), np.asarray(come, float))
        return name

    def rigid(self, names, T, R=I, order=0.5, come=(0, 0, 70)):
        """Move some parts together, keeping them assembled as they are on the guitar."""
        for n in names:
            self.put(n, R @ REST_P[n] + np.asarray(T, float), R @ REST_R[n], order, come)

    def take(self, n=None, key=None, **want):
        out = [p for p in PARTS if p["name"] in self.free and all((p.get(k) in v) if isinstance(v, (tuple, list, set)) else p.get(k) == v for k, v in want.items())]
        if key: out.sort(key=key)
        out = [p["name"] for p in out]
        if n is not None:
            if len(out) < n: raise ValueError(f"{self.name}: wanted {n} of {want}, only {len(out)} left")
            out = out[:n]
        return out

    def done(self):
        assert not self.free, f"{self.name}: {len(self.free)} parts not placed, e.g. {sorted(self.free)[:6]}"
        P, Q, O, C = [], [], [], []
        for p in PARTS:
            pos, R, o, c = self.pose[p["name"]]
            P.append((TO_THREE @ pos * .01).round(4).tolist()); Q.append(quat(TO_THREE @ R).round(5).tolist())
            O.append(round(o, 3)); C.append((TO_THREE @ c * .01).round(3).tolist())
        o = np.array(O); O = ((o - o.min()) / max(1e-6, np.ptp(o))).round(3).tolist()
        return dict(p=P, q=Q, order=O, come=C, strings=[resample(s) for s in self.strings],
                    anchors={k: (TO_THREE @ np.asarray(v, float) * .01).round(4).tolist() for k, v in self.anchors.items()},
                    notes=self.notes, groups=self.groups,
                    subject=[i for i, p in enumerate(PARTS) if self.subject is None or p["name"] in self.subject],
                    **({"flex": [round(self.flex.get(p["name"], 0.0), 3) for p in PARTS]} if self.flex else {}))


def resample(path, n=72):
    p = np.array(path, float); d = np.r_[0, np.linalg.norm(np.diff(p, axis=0), axis=1).cumsum()]
    t = np.linspace(0, d[-1], n); q = np.c_[[np.interp(t, d, p[:, k]) for k in range(3)]].T
    return (q @ TO_THREE.T * .01).round(4).tolist()


def bez(a, b, c, d, n=24):
    t = np.linspace(0, 1, n)[:, None]; a, b, c, d = (np.array(v, float) for v in (a, b, c, d))
    return (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d


NECK = ["neck", "nut"] + [f"slab_{i:02d}" for i in range(1, 23)]
FRETS = [f"fret_{i:02d}" for i in range(1, 23)]
WHEEL = [n for i in range(6) for n in (f"tuner_{i}", f"bushing_{i}")]
CENTER = np.array([92.0, 0, 0])                          # middle of the body
from_center = lambda p: float(np.hypot(*(np.array(p["p"][:2]) * 100 - CENTER[:2])))
CELLS = {}
for _p in PARTS:
    if _p["family"] == "body": CELLS.setdefault(tuple(_p["cell"]), {})[_p["layer"]] = _p
WHOLE = [c for c, l in CELLS.items() if len(l) == 4 and all(p["kind"] == "full" for p in l.values())]


LO = {p["name"]: np.array(p["lo"]) * 100 for p in PARTS}
HI = {p["name"]: np.array(p["hi"]) * 100 for p in PARTS}
SCAN = [["pickup_neck"] + [f"pole_neck_{i}" for i in range(6)], ["pickup_middle"] + [f"pole_middle_{i}" for i in range(6)],
        ["pickup_bobbin_a"] + [f"pole_bridgea_{i}" for i in range(6)], ["pickup_bobbin_b"] + [f"pole_bridgeb_{i}" for i in range(6)]]
BRIDGE = ["bridge_plate", "block", "arm"] + [f"saddle_{i}" for i in range(6)] + [f"spring_{i}" for i in range(6)]
EDGES = lambda p: -abs(from_center(p))


def span(name, R=I):
    """Bounding box of a part about its own origin after turning it."""
    c = np.array([[a, b, c] for a in (LO[name][0], HI[name][0]) for b in (LO[name][1], HI[name][1]) for c in (LO[name][2], HI[name][2])]) @ R.T
    return c.min(0), c.max(0)


def seat(name, x, y, z, R=I):
    """Position that centres a part on (x, y) with its lowest point at z."""
    lo, hi = span(name, R)
    return np.array([x - (lo[0] + hi[0]) / 2, y - (lo[1] + hi[1]) / 2, z - lo[2]])


def ghost(s, at, turn=0.0, order=.05):
    """Whatever has no job in this shape stays where it was in the guitar, set
    down on the floor, so the outline of the guitar is still there to be read."""
    R = rz(turn); at = np.array([at[0], at[1], 0.0]); tops = []; stack = {}
    def level(names):
        lo = np.min([REST_P[n] + REST_R_LO[n][0] for n in names], axis=0); hi = np.max([REST_P[n] + REST_R_LO[n][1] for n in names], axis=0)
        hit = [t for (a, b, t) in tops if a[0] < hi[0] - 1 and b[0] > lo[0] + 1 and a[1] < hi[1] - 1 and b[1] > lo[1] + 1]
        return max(hit, default=0.0), lo, hi
    def down(names, o):
        base, lo, hi = level(names); lift = base - lo[2]
        for n in names:
            q = REST_P[n] - [CENTER[0], 0, 0]
            s.put(n, R @ (q + [0, 0, lift]) + at, R @ REST_R[n], o, R @ np.array([q[0] * .25, q[1] * .4, 60]))
        tops.append((lo[:2], hi[:2], hi[2] + lift))
    for n in sorted(s.take(family="body"), key=lambda n: -BY[n]["layer"]):
        c = tuple(BY[n]["cell"]); k = stack.get(c, 0.0); q = REST_P[n] - [CENTER[0], 0, 0]
        s.put(n, R @ np.array([q[0], q[1], k - LO[n][2]]) + at, R, order + .06 * rng.random(), R @ np.array([q[0] * .4, q[1] * .6, 50])); stack[c] = k + HI[n][2] - LO[n][2]
        tops.append((REST_P[n][:2] + LO[n][:2], REST_P[n][:2] + HI[n][:2], stack[c]))
    free = lambda *f: [n for n in s.take() if any(n.startswith(x) for x in f)]
    groups = [free("neck", "nut", "slab_", "fret_", "tuner_", "bushing_", "tree_"), free("guard_", "pickup_", "pole_", "knob_", "switch_", "screw_guard", "screw_switch", "screw_pickup"),
              [n for n in BRIDGE if n in s.free]]
    taken = {n for g in groups for n in g}; groups += [[n] for n in s.take() if n not in taken]
    low = lambda g: min(REST_P[n][2] + REST_R_LO[n][0][2] for n in g)
    for g in sorted((g for g in groups if g), key=low): down(g, order + .06)


REST_R_LO = {}
for _p in PARTS:
    _n = _p["name"]; REST_R_LO[_n] = span(_n, REST_R[_n])


def rope(center, r, y, phase, turns=1.0, wind=6, thick=2.1, n=90):
    """One strand of a six-strand ring lying in the x-z plane."""
    out = []
    for u in np.linspace(0, turns, n):
        a = 2 * math.pi * u; w = wind * a + phase; rr = r + thick * math.cos(w)
        out.append((center[0] + rr * math.sin(a), y + thick * math.sin(w), center[2] + rr * math.cos(a)))
    return out


# ==========================================================================
def pallet():
    s = Shape("pallet"); L, W = 5 * ML, 253.0
    gap = (W - 5 * MW) / 4
    ys = [-W / 2 + MW / 2 + i * (MW + gap) for i in range(5)]
    xs3 = [-L / 2 + ML / 2, 0, L / 2 - ML / 2]; ys3 = [ys[0], 0, ys[4]]
    full = lambda n, **k: s.take(n, key=from_center, family="body", kind="full", **k)
    # deck: clean poplar, nothing painted
    deck = full(25, layer=(1, 2))
    for b, y in enumerate(ys):
        for m in range(5):
            s.flex[deck[0]] = (b - 2) / 2; s.put(deck.pop(0), (-L / 2 + ML * (m + .5), y, 57.75), I, .62 + .05 * b + .012 * m, (-160, 0, 60))
    # bearers: two blocks wide
    pool = full(15, layer=(1, 2)) + full(3, layer=(0, 3))
    for i, x in enumerate(xs3):
        for k in range(2):
            for m in range(3):
                n = pool.pop(0); s.flex[n] = m - 1
                s.put(n, (x + (k - .5) * MW, (m - 1) * (ML + 12.5), 47.25), rz(90) @ flat(n, "down"), .5 + .02 * i + .01 * m, (0, 0, 110))
    # bottom boards, paint side down
    pool = full(15)
    for j, y in enumerate(ys3):
        for m in range(5):
            n = pool.pop(0); s.flex[n] = j - 1; s.put(n, (-L / 2 + ML * (m + .5), y, 5.25), flat(n, "down"), .05 + .04 * j + .01 * m, (-150, 0, 40))
    # nine blocks of three. The fourteen whole ones go where they can be seen
    fits = lambda p: p["kind"] == "near" and SIZE[p["name"]][0] < ML + .6 and SIZE[p["name"]][1] < MW + .6
    pool = full(14) + [p["name"] for p in sorted([p for p in PARTS if p["name"] in s.free and p["family"] == "body" and fits(p)], key=lambda p: -p["volume"])[:13]]
    seen = sorted([(i, j, z) for j in range(3) for i in range(3) for z in range(3)], key=lambda t: (t[1] != 0 and t[0] != 2, t[1], -t[0]))
    for k, (i, j, z) in enumerate(seen):
        n = pool.pop(0); s.flex[n] = j - 1; s.put(n, (xs3[i], ys3[j], 15.75 + MT * z), flat(n, "down"), .28 + .02 * (i + 3 * j) + .008 * z, (0, 0, 90))
    # exactly 45 screws, exactly 15 crossings: three nails each
    scr = sorted(s.take(family="screw"), key=lambda n: -SIZE[n][2]); k = 0
    for x in xs3:
        for b, y in enumerate(ys):
            for dx, dy in ((-23, -8), (0, 8), (23, -8)):
                s.flex[scr[k]] = (b - 2) / 2; s.put(scr[k], (x + dx, y + dy, 63.05), rz(37 * k), .9 + .1 * k / 45, (0, 0, 120)); k += 1
    s.notes = dict(length=L, width=W, height=63.0, timber_cm3=round(sum(BY[n].get("volume", 0) for n in s.pose if BY[n]["family"] == "body") / 1000), nails=45, boards=11, blocks=9)
    # the neck is the ruler, frets and all, lined up with the front edge
    ruler = NECK + FRETS + WHEEL + ["tree_0", "tree_1"]; s.rigid(ruler, (-L / 2 - 174.4, -232, 13.6), I, .12, (0, -120, 20)); s.subject = set(s.pose)
    s.flex.update({n: -1.0 for n in ruler}); before = set(s.pose); ghost(s, (40, 400), 0); s.flex.update({n: 1.0 for n in s.pose if n not in before})
    # strings are the dimension lines of the drawing
    o = 26; z = 63; e = 8; a, b = L / 2, W / 2
    s.strings = [
        [(-a, -b - e, z), (-a, -b - o, z), (a, -b - o, z), (a, -b - e, z)],
        [(a + e, -b, z), (a + o, -b, z), (a + o, b, z), (a + e, b, z)],
        [(a + e, -b - e, 0), (a + o * .72, -b - o * .72, 0), (a + o * .72, -b - o * .72, z), (a + e, -b - e, z)],
        [(-a - e, ys[0] - MW / 2, z), (-a - o, ys[0] - MW / 2, z), (-a - o, ys[0] + MW / 2, z), (-a - e, ys[0] + MW / 2, z)],
        [(-a - e, ys[1] - MW / 2, z), (-a - o, ys[1] - MW / 2, z), (-a - o, ys[1] + MW / 2, z), (-a - e, ys[1] + MW / 2, z)],
        [(-a + ML, -b - e * .4, 11), (-a + ML, -b - o * .6, 11), (-ML / 2, -b - o * .6, 11), (-ML / 2, -b - e * .4, 11)]]
    s.anchors = dict(length=(0, -b - o, z), width=(a + o, 0, z), height=(a + o * .72, -b - o * .72, z / 2), focus=(0, 0, 40))
    return s


# ==========================================================================
def conveyor():
    s = Shape("conveyor"); pitch = 17.2; leg = ML; top = leg + MW          # rails stand on 76 mm legs
    order = list(reversed(FRETS)); xs = [pitch * (k - 10.5) for k in range(22)]
    wide = np.polyfit(xs, [SIZE[n][1] for n in order], 1)                   # frets get shorter, so the rails close in
    side = lambda x: np.polyval(wide, x) / 2 - 3.0 + MT / 2; tilt = math.degrees(math.atan(-wide[0] / 2))
    for k, n in enumerate(order): s.put(n, (xs[k], 0, top + 2.2), I, .46 + .008 * k, (0, 0, 60))
    s.groups["rollers"] = order
    # ten parcels, each a whole block of the body: paint top and bottom, wood round the sides
    keep = sorted(WHOLE, key=lambda c: from_center(CELLS[c][0]))[:10]; boxes = [[CELLS[c][l]["name"] for l in range(4)] for c in keep]
    kept = {n for b in boxes for n in b}
    def full(n, paint):
        out = [m for m in s.take(key=from_center, family="body", kind="full", layer=(0, 3) if paint else (1, 2)) if m not in kept][:n]
        assert len(out) == n, (n, paint, len(out)); return out
    upright = lambda sg: ry(90) @ rx(90)
    rails = full(10, True)
    for sg in (-1, 1):
        for m in range(5):
            n = rails.pop(0); x = ML * (m - 2); out = rx(90) if sg < 0 else rx(-90)
            s.put(n, (x, sg * side(x), leg + MW / 2), rz(-sg * -tilt) @ out @ flat(n, "up"), .2 + .02 * m, (-120, 0, 0))
        for x, n in zip((-165, 0, 165), full(3, False)): s.put(n, (x, sg * side(x), leg / 2), upright(sg), .12, (0, 0, -60))
    # four gantries reach over the line from behind, a pickup under each one
    st = [-144.0, -48.0, 48.0, 144.0]; back = 38 + 2 + MT / 2; arm_z = top + 82
    for g, x in enumerate(st):
        o = .55 + .03 * g; a, b, c = full(3, False) if len([m for m in s.take(family="body", kind="full", layer=(1, 2)) if m not in kept]) >= 3 else full(3, True)
        s.put(a, (x, back, arm_z - ML * .5), upright(1), o, (0, 0, 80)); s.put(b, (x, back, arm_z - ML * 1.5), upright(1), o, (0, 0, 80))
        s.put(c, (x, back + MT / 2 - ML / 2, arm_z + MT / 2), rz(90) @ flat(c, "up"), o + .02, (0, 0, 120))
        R = rx(180); q = REST_P[SCAN[g][0]]; hi = span(SCAN[g][0], R)[1][2]
        s.rigid(SCAN[g], np.array([x, -2, arm_z - hi]) - R @ q, R, o + .04, (0, 0, -30))
    belt = top + 4.2
    spots = [(x, 0, belt, 90) for x in st] + [(-282, -34, 0, 6), (-280, 26, 0, -5), (-284, -4, 42.2, 14), (268, -20, 0, 84), (322, -14, 0, 95), (294, -18, 42.2, 80)]
    for b, (names, (x, y, z, r)) in enumerate(zip(boxes, spots)):
        for l, n in enumerate(names): s.put(n, (x, y, z + 42 - MT * (l + .5)), rz(r), .7 + .02 * b, (0, 0, 110))
    s.groups["parcels"] = boxes[:4]; s.notes = dict(stations=st, belt=belt)
    # tuners are the drive motors down the front rail
    for i in range(6):
        x = -170 + 68 * i; y = -side(x) - MT / 2
        s.put(f"tuner_{i}", (x, y - 1, leg + 19), rx(90), .5 + .01 * i, (0, -70, 0)); s.put(f"bushing_{i}", (x, y - .2, leg + 19), rx(90), .49 + .01 * i, (0, -70, 0))
    s.subject = set(s.pose); at = (30, 370); ghost(s, at, 0)
    # strings are the cables, down to the controls that are still on the pickguard
    plug = lambda n: s.pose[n][0] + [0, 0, 8]
    ends = [plug("knob_volume"), plug("knob_tone"), plug("switch_tip"), plug("knob_volume") + [4, 3, 0]]; s.strings = []
    for g, x in enumerate(st):
        e = ends[g]; a = np.array([x, back + MT, arm_z - 6]); s.strings.append(bez(a, a + [0, 60, 30], (a + e) / 2 + [0, 30, -60], e + [0, -10, 60]))
    for x in (-170, 170):
        a = np.array([x, -side(x) - 24, leg + 10.0]); s.strings.append(bez(a, a + [0, -30, -70], (x * .9, -10, 6), (x * .7, back + 40, 1.5)))
    s.anchors = dict(focus=(0, 0, 110), **{f"s{g}": (x, back, arm_z + MT + 4) for g, x in enumerate(st)})
    return s


# ==========================================================================
def vault():
    s = Shape("vault"); H = MW * 6.5
    # polar placement on the door: `a` from 12 o'clock, clockwise; `out` is towards the viewer
    def polar(r, a, out, spin=0.0):
        t = math.radians(a); R = np.array([[math.cos(t), math.sin(t), 0], [0, 0, -1], [-math.sin(t), math.cos(t), 0]])
        return np.array([r * math.sin(t), -out, H + r * math.cos(t)]), R @ rz(spin)
    up = lambda p: p - np.array([0, 0, H])
    face = lambda n: flat(n, "up"); away = lambda n: flat(n, "down")
    door = s.groups.setdefault("door", [])
    def fit(n, p, R, o, c): s.put(n, p, R, o, c); door.append(n)
    blue = s.take(32, family="body", kind="full", layer=(0, 3)); square = lambda p: -area(outline(p["name"])) / (SIZE[p["name"]][0] * SIZE[p["name"]][1]) - (SIZE[p["name"]][0] > 60)
    near = s.take(family="body", kind="near", layer=(0, 3), key=square)
    core = [near.pop(0) for _ in range(10)]
    A, B = 16.2, 5.6                                                        # two layers of the door, in front of the wall
    r12 = MW / 2 + ML / 2 / math.tan(math.radians(15)) + .3; r8 = MW / 2 + ML / 2 / math.tan(math.radians(22.5)) + .3
    for i in range(12):
        n = blue.pop(0); p, R = polar(r12, 30 * i + 15, A); fit(n, p, R @ face(n), .42 + .012 * i, up(p) * .8)
        n = blue.pop(0); p, R = polar(r12, 30 * i, B); fit(n, p, R @ face(n), .3 + .01 * i, up(p) * .8)
    for i in range(8):
        n = blue.pop(0); p, R = polar(r8, 45 * i + 22.5, A); fit(n, p, R @ face(n), .5 + .012 * i, (0, -110, 0))
        n = near.pop(0); p, R = polar(r8, 45 * i, B); fit(n, p, R @ face(n), .36 + .01 * i, (0, -110, 0))
    for i in range(10):                                                     # the core, behind the wheel
        n = core.pop(0); fit(n, ((i % 2 - .5) * ML, 5.2, H + (i // 2 - 2) * MW), np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float) @ face(n), .28 + .01 * i, (0, -90, 0))
    # rivets: two pole pieces and two screws on every block of the rim, two screws on the inner ring
    poles = s.take(family="pole"); scr = s.take(family="screw", kind=None); bolts = s.take(family="screw", kind="bolt")
    for i in range(12):
        for d in (-1, 1):
            a = 30 * i + 15 + d * 9.6; p, R = polar(r12 + 9, a, A + MT / 2 + 1.4 - HI[poles[0]][2]); fit(poles.pop(0), p, R, .84 + .004 * i, (0, -90, 0))
            a = 30 * i + 15 + d * 11.2; p, R = polar(r12 - 9, a, A + MT / 2 + .1); fit(scr.pop(0), p, R @ rz(31 * i), .88 + .004 * i, (0, -90, 0))
    for i in range(8):
        for d in (-1, 1): p, R = polar(r8 + 6, 45 * i + 22.5 + d * 13, A + MT / 2 + .1); fit(scr.pop(0), p, R @ rz(31 * i), .9, (0, -90, 0))
    # hand wheel: six frets are spokes, six tuners are grips, the six strings are its rim
    longest = list(reversed(FRETS)); W, rim = 58.0, 70.0
    for i in range(6):
        a = 60 * i; f = longest.pop(0); w = SIZE[f][1]; p, R = polar(rim - w / 2, a, W); fit(f, p, R, .7 + .01 * i, (0, -120, 0))
        by = BY[f"tuner_{i}"]["button"]; p, R = polar(rim + 13, a, W); fit(f"tuner_{i}", p - R @ np.array([by[0], by[1] if len(by) > 1 else 0, -18.6]), R, .74 + .01 * i, (0, -140, 0))
        p, R = polar(24, a, A + MT / 2 + 4); fit(f"bushing_{i}", p, R, .66, (0, -120, 0))
    s.groups["wheel"] = [f for f in list(reversed(FRETS))[:6]] + [f"tuner_{i}" for i in range(6)]
    c, R = polar(0, 0, 0)
    fit("back_cover", (0, -4, H), R @ rz(90), .5, (0, -80, 0))
    q = R @ rz(90) @ REST_R["block"]; lo, hi = span("block", q); fit("block", (-(lo[0] + hi[0]) / 2, -W + 6 - lo[1], H - (lo[2] + hi[2]) / 2), q, .6, (0, -120, 0))
    fit("knob_volume", (0, -W - 2, H), R, .8, (0, -150, 0)); s.groups["wheel"].append("knob_volume")
    for i, n in enumerate(bolts): fit(n, (46 * (-1) ** i, -5.2, H + 26 * (-1) ** (i // 2)), R, .56, (0, -90, 0))
    # twelve frets in the seams of the rim, four round the inner ring
    for i in range(12): p, Q = polar(r12 + 4, 30 * i, B + MT / 2 + .4); fit(longest.pop(0), p, Q, .6 + .01 * i, (0, -80, 0))
    for i in range(4): p, Q = polar(r8 + 2, 90 * i + 45, B + MT / 2 + .4); fit(longest.pop(0), p, Q, .6, (0, -80, 0))
    p, Q = polar(r8 + 1, 67.5, A + MT / 2); fit("knob_tone", p, Q @ rz(20), .82, (0, -120, 0))
    s.groups["bolts"] = []
    for i in range(6): p, Q = polar(r12 + 27, 60 * i + 30, B - .4); fit(f"saddle_{i}", p, Q @ rz(90), .92, up(p) * .5); s.groups["bolts"].append(f"saddle_{i}")
    # the wall is plain brickwork in raw wood; anything the door would hide is left out
    raw = s.take(family="body", kind="full", layer=(1, 2)) + sorted(s.take(family="body", kind="near", layer=(1, 2)) + near, key=lambda n: square(BY[n]))
    face_y = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float); spots = []
    for j in range(13):
        for i in range(-4, 4):
            x = ML * (i + .5) + (19 if j % 2 else -19); z = MW * (j + .5)
            if abs(x) > 3 * ML + 1: continue
            far = math.hypot(abs(x) + ML / 2, abs(z - H) + MW / 2)
            if far > 158: spots.append((-far, x, z, j))
    spots.sort(key=lambda t: (t[0]))
    for (f, x, z, j) in spots:
        n = raw.pop(0); Q = face_y @ away(n); s.put(n, seat_c(n, (x, MT / 2 + .2, z), Q), Q, .02 + .2 * j / 13, (x * .5, 90, 0))
    # whatever still shows through the door is closed from behind with offcuts
    b = Board(-190, H - 190, 190, H + 190); disc = np.hypot(b.X, b.Y - H) < 176; FY = face_y.T
    def lay(n): P, Q, *_ = s.pose[n]; Q = FY @ Q; b.lay(outline(n, R=Q), P[0], P[2])
    for n in door:
        if BY[n]["family"] == "body": lay(n)
    holes = lambda: int((disc & ~b.covered).sum() / b.px ** 2); before = holes(); used = 0
    for n in s.take(family="body", key=lambda p: -area(outline(p["name"]))):
        gain = np.where(disc, np.where(b.covered, 0, 1.0), -4.0)
        if holes() < 60: break
        v, at = b.best(outline(n, R=face(n)), gain, rng, n=500, wobble=60)
        if at is None or v / b.px ** 2 < 25: continue
        z = 5.2 + MT * (1 + used % 2) + .3; used += 1; Q = face_y @ rz(at[2]) @ face(n); fit(n, (at[0], z, at[1]), Q, .24 + .001 * used, (0, 90, 0)); lay(n)
    print(f"          vault door: {before} mm2 of holes, {holes()} after {used} offcuts")
    s.notes = dict(center=[0, H * .01, 0], wall=len(spots), short=max(0, len(spots) - 62))
    s.subject = set(s.pose)
    # the neck is the hinge post, and the pickup covers are its straps
    R = np.array([[0, -1, 0], [0, 0, -1], [1, 0, 0]], float); hx = -232.0
    s.rigid(NECK + ["tree_0", "tree_1"], np.array([hx, -12, 4]) - R @ np.array([174.4, 0, 0]), R, .1, (-160, 0, 0))
    for n, dz in zip(("pickup_neck", "pickup_bobbin_a", "pickup_bobbin_b", "pickup_middle"), (118, 84, -84, -118)):
        Q = face_y @ rz(90); s.put(n, seat_c(n, (hx + 46, -30, H + dz), Q), Q, .4, (-90, -40, 0))
    ghost(s, (505, 40), -8)
    ropes = [rope((0, 0, H), rim, -W, k * math.pi / 3) for k in range(6)]; s.strings = ropes
    s.anchors = dict(focus=(0, 0, H), wheel=(0, -W, H), lock=(r12 + 30, 0, H), hinge=(hx + 14, 0, H))
    return s


def seat_c(name, p, R=I):
    lo, hi = span(name, R); return np.asarray(p, float) - (lo + hi) / 2


# ==========================================================================
def plane():
    s = Shape("plane"); Z = 262.0; tip_up = ry(-6)
    # aircraft frame: nose +X, left wing +Y, up +Z. The neck is the fuselage, headstock at the tail.
    air = lambda p: tip_up @ np.array(p, float) + [0, 0, Z]
    def fly(n, p, R, o, c): s.put(n, air(p), tip_up @ R, o, c)
    F = rz(180); org = np.array([174.4 + 250, 0, 0]); s.rigid(NECK + FRETS + ["tree_0", "tree_1"], air((0, 0, 0)) - tip_up @ F @ org, tip_up @ F, .15, (260, 0, 0))
    full = lambda n, **k: s.take(n, family="body", kind="full", **k)
    blue = full(32, layer=(0, 3)); raw = full(40, layer=(1, 2))
    for m in range(6):                                                      # belly under the neck
        for k in range(2): fly(raw.pop(0), (250 - ML * (m + .5), 0, -12.3 - MT * (k + .5)), I, .2 + .01 * m, (0, 0, -90))
    # nose: the tip of the upper horn, all four layers of it
    horn = [CELLS[(6, 6)][l]["name"] for l in range(4)] + ([CELLS[(6, 7)][l]["name"] for l in range(4)] if (6, 7) in CELLS else [])
    lo = np.min([REST_P[n] + LO[n] for n in horn], axis=0); hi = np.max([REST_P[n] + HI[n] for n in horn], axis=0); R = I
    for n in horn: fly(n, REST_P[n] - [lo[0], (lo[1] + hi[1]) / 2, 0] + [250.3, 0, 8.6], R, .3, (160, 0, 0))
    lo, hi = span("jack", ry(52)); fly("jack", (252 + 16, 0, 12), ry(24), .5, (80, 0, 60))     # windscreen
    # wings: swept planks, painted side up
    sw = 27.0; cs = math.cos(math.radians(sw))
    for sg in (1, -1):
        R = rz(sg * (90 + sw)); d = R @ np.array([1, 0, 0]); q0 = np.array([98, sg * 12, -19.0])
        for row, cnt in enumerate((5, 4, 3)):
            for m in range(cnt):
                n = blue.pop(0); fly(n, q0 + np.array([-row * MW / cs, 0, 5 * (m + .5)]) + d * ML * (m + .5), R @ flat(n, "up"), .45 + .03 * m + .01 * row, (0, sg * 160, 30))
        for m in range(3): fly(raw.pop(0), q0 + np.array([-(1 if m == 2 else m) * MW / cs - 10, 0, -MT + 5 * (.5 if m < 2 else 1.5)]) + d * ML * (.5 if m < 2 else 1.5), R, .4, (0, sg * 160, -30))
        # tailplane
        st = 32.0; Rt = rz(sg * (90 + st)); dt = Rt @ np.array([1, 0, 0])
        for row, cnt in enumerate((2, 1)):
            for m in range(cnt): n = blue.pop(0); fly(n, np.array([-306 - row * MW / math.cos(math.radians(st)), sg * 10, -17]) + dt * ML * (m + .5), Rt @ flat(n, "up"), .62 + .02 * m, (0, sg * 120, 40))
        # a winglet, standing on the tip
        n = blue.pop(0); tip = q0 + np.array([-6, 0, 5 * 5]) + d * (ML * 5 - 2); fly(n, tip + [-14, sg * 5, 16], rz(sg * 4) @ rx(90 if sg < 0 else -90) @ flat(n, "up"), .7, (0, sg * 80, 60))
    # fin: a block from the lower bout, then the horn of the pickguard. One curve from the headstock to the tip
    aft, z = -352.0, 1.6; stand = np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0]], float); drop = np.array([[-1, 0, 0], [0, 0, -1], [0, -1, 0]], float)
    for k, (n, Q, x) in enumerate((("body_0_1_1", drop, 0), ("guard_2_1", stand, -4.8), ("guard_2_2", stand, -4.8))):
        w, h = SIZE[n][:2]; fly(n, seat_c(n, (aft + x + w / 2, 0, z + h / 2), Q), Q, .7 + .04 * k, (0, 0, 120)); z += h
    # engines: four coils, each with a tuner nut for an intake
    trail = []
    for k, (cov, y, sg) in enumerate((("pickup_neck", 122, 1), ("pickup_middle", 122, -1), ("pickup_bobbin_a", 214, 1), ("pickup_bobbin_b", 214, -1))):
        x = 98 - math.tan(math.radians(sw)) * y + 12; z = -38 + 5 * y / ML; R = rz(-90) @ ry(180); fly(cov, seat_c(cov, (x, sg * y, z), R), R, .8 + .02 * k, (0, 0, -90))
        fly(f"bushing_{k}", (x + 35.5, sg * y, z), ry(90), .86, (90, 0, 0)); trail.append((x - 36, sg * y, z))
    # 24 pole pieces are the cabin windows
    poles = s.take(family="pole"); Hh = HI[poles[0]][2]
    for sg in (1, -1):
        for i in range(12): n = poles.pop(0); fly(n, (232 - 24 * i, sg * (MW / 2 + 1.0 - Hh), -20), rx(-90 * sg), .88 + .004 * i, (0, sg * 60, 0))
    # landing gear: neck bolts for struts, both knobs and a strap button for wheels
    b = s.take(family="screw", kind="bolt"); L = lambda n: HI[n][2] - LO[n][2]
    for sg, k in ((1, "knob_volume"), (-1, "knob_tone")):
        n = b.pop(0); fly(n, (36, sg * 58, -30 - HI[n][2]), I, .9, (0, 0, -70)); R = rx(-90 * sg); fly(k, seat_c(k, (36, sg * 66, -30 - L(n) - 3), R), R, .92, (0, 0, -70))
    n = b.pop(0); fly(n, (214, 0, -32 - HI[n][2]), I, .9, (0, 0, -70))
    for sg, k in ((1, "strap_tail"), (-1, "strap_horn")): R = rx(-90 * sg); fly(k, seat_c(k, (214, sg * 8, -32 - L(n) - 1), R), R, .92, (0, 0, -70))
    tip = 12 + ML * 5 * math.cos(math.radians(sw)); trail += [(98 - math.tan(math.radians(sw)) * tip - 60, tip, 8), (98 - math.tan(math.radians(sw)) * tip - 60, -tip, 8)]
    # runway: raw planks, white dashes, a screw for every edge light
    flush = lambda n: area(outline(n)) / (SIZE[n][0] * SIZE[n][1])
    more = sorted([n for n in s.take(family="body", kind="near") if SIZE[n][0] > 70 and SIZE[n][1] < 39 and flush(n) > .925], key=lambda n: -flush(n))
    strip = raw + more; cols = len(strip) // 3; strip = strip[:cols * 3]; x0 = -ML * cols / 2 - 60; s.groups["land"] = list(strip)
    cells = sorted([(c, r) for c in range(cols) for r in range(3)], key=lambda t: (t[0] in (0, cols - 1), t[1] == 1))
    for n, (c, r) in zip(strip, cells): Q = flat(n, "down"); s.put(n, seat(n, x0 + ML * (c + .5), (r - 1) * MW, 0, Q), Q, .02 + .1 * rng.random(), (0, 0, -40))
    dash = [n for n in ("guard_2_3", "guard_2_4", "guard_2_5") if n in s.free]                # centre line
    for k, n in enumerate(dash): Q = rz(90); s.put(n, seat(n, x0 + ML * (3 + 2.4 * k), 0, MT + .1, Q), Q, .14, (0, 0, 40)); s.groups["land"].append(n)
    scr = s.take(family="screw")
    for k, n in enumerate(scr):
        side = 1 if k % 2 else -1; s.put(n, (x0 + ML * cols * (k // 2 + .5) / ((len(scr) + 1) // 2), side * (1.5 * MW + 13), -LO[n][2]), I, .16, (0, 0, 40))
    ghost(s, (60, 420), 0)
    s.strings = []
    for k, (x, y, z) in enumerate(trail):
        t = np.linspace(0, 1, 30); s.strings.append([tuple(air((x - 560 * u, y * (1 + .10 * u), z + 10 * math.sin(u * 7 + k) * u))) for u in t])
    s.groups["plane"] = [n for n, v in s.pose.items() if v[0][2] > 90 and n not in s.groups["land"]]; s.subject = set(s.groups["plane"])
    s.anchors = dict(focus=(0, 0, Z), nose=(310, 0, Z + 30)); s.notes = dict(altitude=Z * .01)
    return s


# ==========================================================================
def guitar():
    """Hanging on the wall: headstock up, face to the viewer."""
    s = Shape("guitar"); R = np.array([[0, -1, 0], [0, 0, -1], [1, 0, 0]], float)
    base = np.array([0, 0, 420.0])
    for n in sorted(s.free): s.put(n, R @ REST_P[n] + base, R @ REST_R[n], .5 - .5 * np.tanh((REST_P[n][2] + 10) / 30) + .15 * rng.random(), R @ (np.sign(REST_P[n]) * [30, 30, 90]))
    s.strings = [[tuple(R @ (np.array(p) * 100) + base) for p in st["rest"]] for st in DATA["strings"]]
    s.anchors = dict(focus=tuple(R @ np.array([92, 0, 0]) + base)); s.notes = dict(base=(base * .01).tolist())
    return s


if __name__ == "__main__":
    want = sys.argv[1:]
    makers = dict(guitar=guitar, pallet=pallet, conveyor=conveyor, vault=vault, plane=plane)
    try:
        from face import face
        makers["face"] = face
    except ImportError:
        pass
    out_f = HERE.parent / "public" / "model" / "poses.json"
    out = json.loads(out_f.read_text()) if want and out_f.exists() else {}
    for k, f in makers.items():
        if want and k not in want: continue
        out[k] = f().done(); print(f"{k:9s} all {len(PARTS)} parts placed, none scaled", {a: b for a, b in out[k]["notes"].items() if not isinstance(b, list)})
    out_f.parent.mkdir(parents=True, exist_ok=True); out_f.write_text(json.dumps(out, separators=(",", ":")))
    print("poses.json", round(out_f.stat().st_size / 1024), "KB")
