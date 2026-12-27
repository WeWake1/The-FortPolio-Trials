"""The conductor, his stage, the percussion section, and the signal everybody is looking at."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from toy import *
import toy


def cop(T):
    """Traffic police, Bengaluru: white shirt, khaki trousers, and that hat. The arms are separate."""
    f = toy.FINE; n = seg(16, 8)
    for s in (1, -1):
        T.add(limb((0, .86, .095 * s), (.005, .48, .105 * s), .105, .078, "khaki", n), sharp=80); T.add(limb((.005, .48, .105 * s), (-.01, .12, .11 * s), .078, .066, "khaki", n), sharp=80)
        T.add(box(-.085, .175, .0, .055, .11 * s - .055, .11 * s + .055, "trim", .02, 2)); T.add(ball((.03, .085, .11 * s), .075, "trim", n, (1.35, .75, .78)), sharp=80)
    q = lambda w, d, y, dx=0: [(dx + d * math.copysign(abs(math.cos(t)) ** .75, math.cos(t)), y, w * math.copysign(abs(math.sin(t)) ** .75, math.sin(t))) for t in (2 * math.pi * j / 10 for j in range(10))]
    def stack(rows, mat, lv=2):
        bm = bmesh.new(); V = [[bm.verts.new(p) for p in r] for r in rows]
        for A, B in zip(V, V[1:]):
            for j in range(10): bm.faces.new((A[j], A[(j + 1) % 10], B[(j + 1) % 10], B[j]))
        bm.faces.new(V[0]); bm.faces.new(V[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return subsurf(paint(bm, mat), seg(lv, 1))
    T.add(stack([q(.15, .115, .82), q(.175, .135, .88), q(.17, .13, .97), q(.165, .125, 1.0)], "khaki"), sharp=80)
    b = stack([q(.16, .125, .975), q(.172, .137, 1.0), q(.165, .14, 1.10, .01), q(.185, .14, 1.26, .012), q(.21, .118, 1.38, .004), q(.165, .085, 1.455, -.004), q(.075, .062, 1.495), q(.066, .058, 1.53)], "white"); t = tree_of(b); T.add(b, sharp=80)
    T.add(lathe([(.178, -.032), (.186, -.028), (.186, .028), (.178, .032)], (.002, 1.005, 0), "trim", "y", n, squash=1.0) if False else stack([q(.180, .143, .975), q(.184, .147, .985), q(.184, .147, 1.025), q(.180, .143, 1.035)], "trim", 1), sharp=50); T.add(box(.135, .158, .975, 1.035, -.032, .032, "brass", .008, 2))
    if f:
        for i in range(4): T.add(ball((.152 - i * .004, 1.10 + i * .075, 0), .009, "brass", 8))
        T.add(patch(t, rect(.05, .125, 1.24, 1.30, .008), "x", "white", .008)); T.add(line(t, rect(.05, .125, 1.24, 1.30), "x", .006, "khaki", .010, True)); T.add(patch(t, rect(-.115, -.055, 1.255, 1.275), "x", "trim", .008)); T.add(tube(smooth_path([(.02, 1.40, .17), (.10, 1.34, .13), (.135, 1.27, .09)], 4), .006, "red", 6))
        for s in (1, -1): T.add(box(-.045, .045, 1.425, 1.44, .13 * s - .045, .13 * s + .045, "khaki", .006, 1))
    # a head with a moustache that has seen things
    T.add(limb((0, 1.48, 0), (.004, 1.58, 0), .056, .054, "skin", n), sharp=80); H = Vector((.012, 1.685, 0)); T.add(ball(H, .128, "skin", seg(20, 9), (.95, 1.10, .90)), sharp=80)
    T.add(ball(H + Vector((-.022, -.010, 0)), .131, "hair", seg(18, 8), (.88, .98, .93)), sharp=80); T.add(ball(H + Vector((.122, -.012, 0)), .024, "skin", seg(12, 6), (.9, 1.05, .9)), sharp=80)
    for s in (1, -1):
        T.add(tube(smooth_path([(.128, 1.642, .004 * s), (.124, 1.640, .035 * s), (.108, 1.634, .062 * s), (.095, 1.652, .080 * s)], 4), seg([.013, .0165, .0175, .017, .0165, .016, .015, .014, .012, .010, .008, .005, .004], [.014, .016, .014, .005]), "hair", seg(8, 5)), sharp=80)
        T.add(ball(H + Vector((-.004, -.012, .116 * s)), .028, "skin", 10, (.7, 1.15, .6)), sharp=80); T.add(ball(H + Vector((.108, .026, .044 * s)), .0145, "white", 10, (.6, 1, 1)), sharp=80); T.add(ball(H + Vector((.115, .026, .044 * s)), .0085, "hair", 8), sharp=80)
        T.add(limb(H + Vector((.112, .055, .022 * s)), H + Vector((.100, .057, .068 * s)), .007, .006, "hair", 6), sharp=80)
    T.add(limb(H + Vector((.112, -.075, .018)), H + Vector((.112, -.075, -.018)), .008, .008, "red", 6), sharp=80)
    # the slouch hat, one side pinned up
    def brim(x, y, z):
        r = math.hypot(x, z); a = math.atan2(z, x); up = max(0., math.sin(-a)) ** 2.2 * max(0, r - .125) * 1.35; return (x, y + up + .012 * math.cos(2 * a) * r / .2, z * (1 - up * .9))
    T.add(bend(lathe([(.10, 0), (.135, .003), (.17, .0), (.205, -.006), (.213, -.004), (.205, .004), (.17, .012), (.135, .018), (.10, .018)], (.004, 1.755, 0), "khaki", "y", seg(36, 14)), lambda x, y, z: brim(x, y, z)), sharp=70)
    T.add(lathe([(.135, 0), (.132, .05), (.122, .098), (.10, .122), (.06, .128), (.03, .116), (0, .112)], (.004, 1.76, 0), "khaki", "y", seg(28, 12), squash=.92), sharp=70); T.add(lathe([(.1365, .004), (.138, .008), (.136, .034), (.133, .038)], (.004, 1.76, 0), "green", "y", seg(28, 12), squash=.925), sharp=50)
    if f: T.add(lathe([(0, .012), (.018, .010), (.024, 0)], (.03, 1.815, -.128), "brass", "z", 12))
    T.extra["pivot"] = {"shoulder": [.004, 1.385, .195]}


def upper(T):
    """upper arm, along +x from the shoulder"""
    T.add(limb((0, 0, 0), (.26, 0, 0), .074, .056, "white", seg(14, 7)), sharp=80); T.add(lathe([(.060, 0), (.0655, .004), (.064, .03), (.058, .034)], (.225, 0, 0), "white", "x", seg(16, 8)), sharp=50)


def fore(T):
    """forearm and a white glove, along +x from the elbow; the baton is a whistle's length of bamboo"""
    T.add(limb((0, 0, 0), (.20, 0, 0), .051, .040, "skin", seg(14, 7)), sharp=80); T.add(lathe([(.044, 0), (.056, .004), (.053, .035), (.046, .05)], (.175, 0, 0), "white", "x", seg(16, 8)), sharp=60); T.add(ball((.265, 0, 0), .052, "white", seg(14, 8), (1.0, .62, .9)), sharp=80)
    for i in range(4 if toy.FINE else 0): z = -.034 + i * .0225; T.add(limb((.285, 0, z), (.352 - abs(i - 1.4) * .012, -.006, z * 1.12), .0135, .0115, "white", 8), sharp=80)
    if not toy.FINE: T.add(limb((.27, 0, 0), (.34, 0, 0), .035, .028, "white"), sharp=80)
    T.add(limb((.245, .012, -.045), (.295, .026, -.075), .0145, .012, "white", 8), sharp=80)


def baton(T):
    T.add(tube([(-.09, 0, 0), (0, 0, 0), (.40, 0, 0)], [.014, .013, .007], "wood", seg(8, 5))); T.add(tube([(-.115, 0, 0), (-.085, 0, 0)], .017, "red", seg(10, 5)))


def podium(T):
    f = toy.FINE; n = seg(36, 14)
    T.add(lathe([(.86, 0), (.88, .02), (.88, .10), (.86, .12), (.0, .12)], (0, 0, 0), "concrete", "y", n)); T.add(lathe([(.70, .12), (.72, .14), (.72, .44), (.70, .46), (0, .46)], (0, 0, 0), "white", "y", n))
    for i in range(12): a = i * 2 * math.pi / 12; T.add(lathe([(.723, .15), (.726, .16), (.726, .42), (.723, .43)], (0, 0, 0), "red" if i % 2 else "white", "y", seg(3, 1), a, a + 2 * math.pi / 12), sharp=20)
    T.add(tube([(.42, .46, 0), (.42, 2.86, 0)], .028, "steel", seg(12, 6))); T.add(ball((.42, 2.90, 0), .045, "brass", 12))
    k = 12
    for i in range(k):
        a0, a1 = 2 * math.pi * i / k, 2 * math.pi * (i + 1) / k; bm = bmesh.new(); m = seg(4, 1); R = [(.0, 2.86), (.35, 2.80), (.68, 2.68), (.95, 2.50), (1.06, 2.37)]; rows = []
        for r, y in R: rows.append([bm.verts.new((.42 + r * math.cos(a0 + (a1 - a0) * j / m) * (1 - .05 * math.sin(math.pi * j / m) * (r / 1.06)), y - .03 * (r > .9) * 0, r * math.sin(a0 + (a1 - a0) * j / m) * (1 - .05 * math.sin(math.pi * j / m) * (r / 1.06)))) for j in range(m + 1)] if r else [bm.verts.new((.42, y, 0))])
        for A, B in zip(rows, rows[1:]):
            for j in range(m): q = list(dict.fromkeys((A[j % len(A)], B[j], B[j + 1], A[(j + 1) % len(A)]))); bm.faces.new(q)
        bm.normal_update(); bm.faces.ensure_lookup_table()
        if bm.faces[0].normal.y < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        bm.normal_update(); bm = modify(paint(bm, "red" if i % 2 else "white"), ("SOLIDIFY", dict(thickness=.012, offset=-1))); T.add(bm, sharp=40)
        if f: T.add(tube([(.42 + .02 * math.cos(a0), 2.40, .02 * math.sin(a0)), (.42 + .62 * math.cos(a0), 2.68, .62 * math.sin(a0))], .006, "steel", 5)); T.add(ball((.42 + 1.06 * math.cos(a0), 2.35, 1.06 * math.sin(a0)), .02, "brass", 8))
    if f: T.add(card((-.733, .29, 0), .78, .24, "police")); T.add(box(-.728, -.70, .165, .415, -.40, .40, "white", .01, 1))


def cow(T):
    """She was here first."""
    f = toy.FINE; O = lambda y0, y1, w: [(y0, 0), (y0 + (y1 - y0) * .05, w * .5), (y0 + (y1 - y0) * .28, w * .93), (y0 + (y1 - y0) * .55, w), (y0 + (y1 - y0) * .82, w * .78), (y0 + (y1 - y0) * .97, w * .36), (y1, 0)]
    b = shell([(-.98, O(.98, 1.20, .10)), (-.94, O(.80, 1.30, .22)), (-.78, O(.68, 1.385, .315)), (-.45, O(.62, 1.375, .345)), (-.05, O(.57, 1.345, .36)), (.26, O(.59, 1.37, .345)), (.44, O(.62, 1.545, .30)), (.56, O(.66, 1.64, .24)), (.68, O(.72, 1.52, .205)), (.84, O(.82, 1.46, .165)), (1.0, O(1.0, 1.42, .12))], "hide", 2); t = tree_of(b); T.add(b, sharp=80)
    T.add(prism(rounded([(.52, .62), (.98, .98), (.92, 1.15), (.46, .90)], .08), -.020, .020, "hide", .014, 2), sharp=60)
    for x, z, k in ((.47, .185, 0), (.40, -.185, 1), (-.72, .20, 0), (-.78, -.20, 1)):
        back = x < 0; kx = x + (.07 if back else -.012)                    # a round shoulder first, so that the leg grows out of the body
        T.add(ball((x, .90 if back else .88, z * .82), .20 if back else .165, "hide", seg(18, 8), (.98, 1.18, .74)), sharp=80); T.add(limb((x, .84, z * .98), (kx, .47, z), .125 if back else .10, .066, "hide", seg(14, 7)), sharp=80); T.add(ball((kx, .465, z), .070, "hide", seg(12, 6)), sharp=80); T.add(limb((kx, .47, z), (x + (-.01 if back else .0), .12, z), .060, .046, "hide", seg(12, 6)), sharp=80); T.add(lathe([(.060, 0), (.064, .05), (.052, .10), (0, .11)], (x + (.0 if back else .012), 0, z), "trim", "y", seg(14, 6)), sharp=50)
    T.add(tube(smooth_path([(-.96, 1.27, 0), (-1.05, 1.20, .01), (-1.08, .95, .03), (-1.06, .66, .02)], 4), .020, "hide", seg(8, 4)), sharp=80); T.add(limb((-1.06, .64, .02), (-1.05, .48, .02), .040, .02, "hair", 8), sharp=80); T.add(ball((-.42, .59, 0), .12, "pink", seg(12, 6), (1.2, .7, .9)), sharp=80)
    if f: # registered, like everybody else
        T.add(box(-.46, .02, .955, 1.085, .352, .362, "plate", .004, 1)); T.add(card((-.22, 1.02, .366), .46, .118, "cowplate", "z")); T.add(line(t, [(-.46, 1.085), (-.52, 1.36)], "z", .012, "red", .004)); T.add(line(t, [(.02, 1.085), (.08, 1.33)], "z", .012, "red", .004))
        T.add(box(-.46, .02, .955, 1.085, -.362, -.352, "plate", .004, 1)); T.add(card((-.22, 1.02, -.366), .46, .118, "cowplate", "-z")); T.add(line(t, [(-.46, 1.085), (-.52, 1.36)], "-z", .012, "red", .004)); T.add(line(t, [(.02, 1.085), (.08, 1.33)], "-z", .012, "red", .004))
    T.extra["pivot"] = {"neck": [.90, 1.24, 0]}


def cowhead(T):
    """pivot where the neck begins; the bell hangs from the collar"""
    f = toy.FINE; O = lambda c, h, w: [(c - h, 0), (c - h * .82, w * .66), (c - h * .2, w), (c + h * .45, w * .95), (c + h * .88, w * .62), (c + h, 0)]
    T.add(shell([(-.08, O(-.03, .21, .135)), (.05, O(.04, .20, .135)), (.16, O(.115, .19, .150)), (.25, O(.145, .185, .162)), (.34, O(.125, .172, .150)), (.43, O(.070, .148, .122)), (.51, O(.022, .128, .110)), (.575, O(-.012, .116, .118)), (.625, O(-.032, .102, .116)), (.655, O(-.040, .078, .092)), (.665, O(-.042, .05, .06))], "hide", 2), sharp=80)
    T.add(ball((.618, -.012, 0), .112, "trim", seg(18, 8), (.50, .74, 1.02)), sharp=80)                      # a wet nose
    for s in (1, -1):
        T.add(tube(smooth_path([(.20, .285, .085 * s), (.18, .36, .165 * s), (.21, .48, .215 * s), (.29, .60, .185 * s)], 4), seg([.044, .042, .041, .039, .036, .033, .029, .025, .021, .016, .012, .007, .003], [.044, .036, .024, .004]), "blue", seg(12, 5)), sharp=80); T.add(ball((.292, .606, .184 * s), .021, "brass", 10))
        T.add(move(ball((0, 0, 0), .125, "hide", seg(16, 7), (.30, .42, 1.0)), (.145, .165, .245 * s), roll=20 * s, turn=14 * s), sharp=80)
        if f: T.add(move(ball((0, 0, 0), .100, "pink", 14, (.16, .30, .92)), (.172, .158, .252 * s), roll=20 * s, turn=14 * s), sharp=80)
        T.add(ball((.350, .185, .118 * s), .037, "hair", seg(14, 6)), sharp=80); T.add(ball((.336, .205, .120 * s), .043, "hide", seg(14, 6), (1.05, .62, .95)), sharp=80)   # half asleep
        if f: T.add(ball((.380, .186, .138 * s), .008, "white", 8)); T.add(ball((.668, .012, .046 * s), .017, "hair", 10, (.5, 1.1, .8))); T.add(ball((.29, .325, .0), .024, "red", 10, (.6, 1.1, .8)))
    if f: T.add(tube(smooth_path([(.622, -.078, .100), (.655, -.088, .05), (.664, -.090, 0), (.655, -.088, -.05), (.622, -.078, -.100)], 4), .006, "hair", 5))
    T.add(tube([(.06 + .20 * math.cos(a) * .34, .01 + .225 * math.sin(a), .150 * math.cos(a)) for a in np.linspace(0, 2 * math.pi, seg(24, 10), endpoint=False)], .015, "red", 6, closed=True))
    for i in range(seg(20, 7)):
        a = i * 2 * math.pi / seg(20, 7); T.add(ball((.02 + .10 * math.sin(a), -.005 + .245 * math.sin(a), .166 * math.cos(a)), .037, "orange" if i % 2 else "yellow", seg(9, 5)), sharp=80)
    T.add(lathe([(.026, .0), (.044, -.008), (.058, -.052), (.068, -.124), (.086, -.158), (.078, -.161), (.04, -.142), (0, -.13)], (.075, -.23, 0), "brass", "y", seg(22, 8)), sharp=50); T.add(ball((.075, -.385, 0), .022, "trim", 8)); T.add(tube([(.075, -.21, 0), (.075, -.24, 0)], .012, "steel", 6))


def dog(T):
    """asleep on the traffic island, as is the law"""
    T.add(ball((0, .13, 0), .17, "hide", seg(16, 8), (1.55, .78, 1.05)), sharp=80); T.add(ball((.24, .10, .12), .095, "hide", seg(14, 7), (1.2, .85, .95)), sharp=80); T.add(ball((.34, .075, .155), .05, "hide", seg(10, 6), (1.3, .75, .85)), sharp=80); T.add(ball((.395, .085, .165), .017, "hair", 8))
    for s in (.055, .185): T.add(ball((.20, .165, s), .045, "wood", 8, (.8, .35, 1)), sharp=80)
    T.add(limb((.12, .04, .20), (.30, .035, .26), .034, .028, "hide"), sharp=80); T.add(limb((-.16, .05, .16), (.02, .035, .27), .045, .028, "hide"), sharp=80); T.add(tube(smooth_path([(-.24, .10, .02), (-.33, .05, .10), (-.27, .035, .22), (-.14, .035, .27)], 4), .022, "hide", 6), sharp=80)


def signal(T):
    """origin at the foot of the pole; the box hangs over the road. The lights themselves are drawn by the site."""
    f = toy.FINE; T.add(box(-.95, -.32, -.86, .86, -.36, .36, "trim", .07, 3)) # the case, middle at its own centre
    for i in range(3):
        y = .56 - i * .56; T.add(lathe([(.232, -.33), (.258, -.33), (.258, -.60), (.246, -.60), (.232, -.36)], (-.62, y, 0), "trim", "x", seg(32, 14), math.radians(-118), math.radians(118)), sharp=50); T.add(lathe([(.262, -.31), (.262, -.345), (.236, -.345), (.236, -.325)], (-.62, y, 0), "steel", "x", seg(32, 14)), sharp=40)
    T.add(box(-.95, -.32, -1.62, -.92, -.62, .62, "trim", .05, 3)); T.add(tube([(-.64, .86, 0), (-.64, 1.35, 0)], .05, "steel", seg(12, 6))); T.add(box(-.70, -.58, -.93, -.85, -.1, .1, "steel", .02, 1))


if __name__ == "__main__":
    ALL = dict(cop=cop, upper=upper, fore=fore, baton=baton, podium=podium, cow=cow, cowhead=cowhead, dog=dog, signal=signal)
    for a in sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ALL:
        build(a, ALL[a], ground=a in ("cop", "podium", "cow", "dog"))
