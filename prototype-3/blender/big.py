"""The truck with a name on it, and the bus that is never empty."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from toy import *
import toy


def horn(T, x, y, z, l, r, mat="brass"):
    """an air horn, pointing forwards"""
    T.add(lathe([(r * .16, 0), (r * .18, l * .5), (r * .30, l * .75), (r * .60, l * .92), (r, l), (r * .94, l), (r * .5, l * .9), (0, l * .8)], (x, y, z), mat, "x", seg(20, 8)), sharp=50); T.add(lathe([(0, -.05), (r * .34, -.05), (r * .34, .02), (0, .03)], (x, y, z), "trim", "x", 10))


def pallet(T, x, y, z, turn=0):
    b = []
    for i in range(5): b.append(box(-.60, .60, .118, .14, -.5 + i * .2125, -.35 + i * .2125, "wood", 0))
    for i in (-1, 0, 1): b.append(box(-.05 + i * .55, .05 + i * .55, .022, .118, -.5, .5, "wood", 0)); b.append(box(-.60, .60, 0, .022, -.06 + i * .44, .06 + i * .44, "wood", 0))
    for m in b: T.add(move(m, (x, y, z), turn=turn))


def truck(T):
    f = toy.FINE; R = .47
    for z in (1.0, -1.0): wheel(T, 2.55, z, R, .27, "red", "yellow"); wheel(T, -2.10, z * 1.03, R, .25, "red", "yellow")
    for z in (.72, -.72): T.add(lathe([(R * .6, -.12), (R * .95, -.12), (R, -.07), (R, .07), (R * .95, .12), (R * .6, .12)], (-2.10, R, z), "tyre", "z", seg(24, 10)), tag=1)
    for z in (.42, -.42): T.add(box(-3.74, 3.4, .66, .86, z - .05, z + .05, "dark", .01, 1))
    for x in (2.55, -2.10): T.add(tube([(x, R, -.95), (x, R, .95)], .07, "dark"))
    T.add(lathe([(0, -.45), (.24, -.45), (.27, -.42), (.27, .42), (.24, .45), (0, .45)], (.55, .60, .86), "steel", "x", seg(22, 8)))
    # the bed
    B0, B1, W, H0, H1 = -3.74, 1.60, 1.18, .98, 2.26; T.add(box(B0, B1, .90, H0 + .06, -W, W, "paint", .015, 1)); T.add(box(B0 + .05, B1 - .05, H0 + .055, H0 + .065, -W + .05, W - .05, "wood", 0))
    for s in (1, -1):
        T.add(box(B0, B1, H0 + .04, H1, min(s * W, s * (W - .05)), max(s * W, s * (W - .05)), "paint", .01, 1)); T.add(box(B0 - .02, B1 + .02, H1, H1 + .09, s * W - .06, s * W + .06, "yellow", .02, 2)); T.add(box(B0 - .02, B1 + .02, .93, 1.05, s * W - .02, s * W + .05, "blue", .012, 1))
        n = 9
        for i in range(n):
            x = B0 + .04 + (B1 - B0 - .08) * i / (n - 1); T.add(box(x - .035, x + .035, .93, H1 + .02, s * W - .01, s * W + .06, "white" if i % 2 else "green", .012, 1))
        side = "z" if s > 0 else "-z"
        for i in range(2 if f else 0): T.add(card((B0 + 1.36 + i * 2.62, 1.66, s * (W + .012)), 2.36, .59, "side", side)); T.add(card((B0 + 1.36 + i * 2.62, 1.23, s * (W + .012)), 2.36, .13, "stripes", side))
        T.add(box(-1.3, 1.4, .50, .58, s * 1.10 - .02, s * 1.10 + .02, "steel", .01, 1)); T.add(box(-1.3, 1.4, .72, .78, s * 1.10 - .02, s * 1.10 + .02, "steel", .01, 1))
    T.add(box(B1 - .06, B1, H0, H1 + .42, -W, W, "paint", .015, 1))
    # the tailgate, which is the whole point of an Indian truck
    x = B0 - .03; T.add(box(x - .03, x + .04, H0 + .04, 2.17, -W + .01, W - .01, "yellow", .012, 1)); T.add(box(x - .03, x + .06, .93, H0 + .05, -W - .03, W + .03, "blue", .015, 1))
    for s in (1, -1): T.add(box(x - .05, x + .09, .93, 2.72, s * W - .06, s * W + .05, "red", .02, 2)); T.add(ball((x + .02, 2.77, s * (W - .005)), .07, "yellow", seg(16, 8)))
    T.add(box(x - .02, x + .05, 2.27, 2.68, -W + .05, W - .05, "yellow", .015, 1))
    if f:
        T.add(card((x - .0335, 1.595, 0), 2.28, 1.069, "tailgate")); T.add(card((x - .0235, 2.475, 0), 2.22, .347, "board"))
        for s in (1, -1):
            for y in (1.12, 2.08): T.add(box(x - .05, x - .02, y - .02, y + .02, s * 1.08 - .07, s * 1.08 + .05, "steel", .006, 1))
            T.add(tube([(x - .045, 2.05, s * 1.13), (x - .09, 1.6, s * 1.21), (x - .05, 1.10, s * 1.17)], .012, "steel", 5))
    # lamps, bumper, flaps, a lemon and some chillies against the evil eye
    T.add(box(-3.86, -3.78, .53, .72, -1.12, 1.12, "trim", .02, 2))
    for s, m in ((1, "right"), (-1, "left")):
        T.add(box(-3.86, -3.76, .765, .925, s * .85 - .24, s * .85 + .24, "trim", .02, 2)); lamp(T, (-3.862, .845, s * .93), .072, "tail"); lamp(T, (-3.862, .845, s * .74), .06, m)
        T.add(box(-2.93, -2.915, .18, .94, s * .885 - .30, s * .885 + .30, "trim", .004, 1)); T.add(ball((3.70, .74, s * 1.05), .05, m, seg(10, 6), (.6, 1, 1)))
        if f: T.add(card((-2.935, .54, s * .885), .46, .69, "flap"))
    if f:
        T.add(card((-3.8635, .625, 0), 2.16, .17, "stripes")); plate(T, (-3.80, .845, 0), .54, .125, "plate7", "plateY"); T.add(tube([(-3.80, .53, .30), (-3.80, .30, .30)], .004, "trim", 4)); T.add(ball((-3.80, .36, .30), .034, "yellow", 10, (1, 1.15, 1)))
        for i in range(5): T.add(tube([(-3.80, .42 + .022 * i, .30), (-3.80 + .06 * math.cos(i * 2.2), .39 + .022 * i, .30 + .06 * math.sin(i * 2.2))], [.011, .003], "green", 5))
    for i in range(4 if f else 0):
        for k in range(4): pallet(T, -3.02 + i * 1.28, 2.10 + k * .145, (-.52 if k % 2 else -.50), (i * 7 + k * 5) % 5 - 2); pallet(T, -3.02 + i * 1.28, 2.10 + k * .145 - (.145 if i == 2 else 0), .56, (i * 5 + k * 3) % 5 - 2)
    if f:
        for px in (-3.0, -1.7, -.4, .8): T.add(tube(smooth_path([(px, 2.30, -1.21), (px + .02, 2.70, -1.02), (px + .05, 2.72, 0), (px + .08, 2.70, 1.06), (px + .10, 2.30, 1.21)], 4), .014, "khaki", 5))
    else: T.add(box(-3.62, 1.44, 2.05, 2.66, -1.0, 1.06, "wood", 0))
    # the cab
    c = tower([(.74, 1.76, 3.70, 1.10), (.84, 1.74, 3.74, 1.13), (1.36, 1.74, 3.76, 1.15), (2.10, 1.78, 3.62, 1.12), (2.34, 1.82, 3.50, 1.06), (2.42, 2.0, 3.2, .8)], "paint", 2, .16, .05); t = tree_of(c); T.add(c, sharp=60)
    T.add(patch(t, rounded(rect(-1.0, 1.0, 1.42, 2.06), .08), "x", "glass", .006)); T.add(patch(t, rounded([(2.62, 1.42), (3.56, 1.42), (3.48, 2.02), (2.62, 2.02)], .06), "z", "glass", .006), both=True); T.add(patch(t, rect(-.62, .62, .92, 1.24, .05), "x", "trim", .006))
    T.add(box(3.70, 3.86, .50, .72, -1.14, 1.14, "white", .03, 2)); T.add(move(box(0, .26, -.012, .012, -1.05, 1.05, "yellow", .01, 1), (3.60, 2.20, 0), pitch=-22)); T.add(prism(rounded([(-1.0, 2.40), (1.0, 2.40), (1.0, 2.62), (.55, 2.70), (0, 2.86), (-.55, 2.70), (-1.0, 2.62)], .05), 3.26, 3.30, "yellow", .01, 1, "x"))
    for s in (1, -1):
        lamp(T, (3.755, 1.0, s * .90), .12, "head", "x", .04); T.add(tube([(3.55, 1.95, s * 1.12), (3.72, 1.92, s * 1.40), (3.72, 1.55, s * 1.40), (3.60, 1.45, s * 1.14)], .013, "trim", 5)); T.add(box(3.70, 3.74, 1.60, 1.90, s * 1.40 - .10, s * 1.40 + .10, "trim", .02, 2))
        if f: T.add(tube([(3.72, 1.55, s * 1.42), (3.72, 1.30, s * 1.42), (3.72, 1.10, s * 1.42)], [.012, .035, .045], "trim", 8)); T.add(tube([(3.72, 1.32, s * 1.42), (3.72, 1.28, s * 1.42)], .042, "red", 8))
    for i, (z, l) in enumerate(((-.34, .62), (0, .74), (.34, .54))): horn(T, 2.35, 2.52, z, l, .13)
    if f:
        for y in (.98, 1.08, 1.18): T.add(line(t, [(-.60, y), (.60, y)], "x", .022, "chrome", .014))
        T.add(line(t, [(0, 1.42), (0, 2.06)], "x", .035, "paint", .012)); T.add(card((3.306, 2.545, 0), 1.9, .20, "visor", "x")); T.add(card((3.868, .61, 0), 2.2, .17, "stripes", "x")); plate(T, (3.885, .61, 0), .5, .115, "plate7", "plateY", "x")
        T.add(line(t, [(2.55, .88), (2.55, 2.10), (3.52, 2.10), (3.62, .88)], "z", .012, "trim"), both=True); T.add(patch(t, rect(2.66, 2.82, 1.24, 1.28, .01), "z", "chrome", .014), both=True); T.add(line(t, [(1.80, 1.30), (3.62, 1.30)], "z", .06, "yellow", .005), both=True)
        for z in (-.5, .5): T.add(line(t, [(z - .25, 1.45), (z + .22, 1.56)], "x", .016, "trim", .02))


def bus(T):
    f = toy.FINE; R = .49; W = 1.25
    for x in (-2.9, 3.1):
        for z in (1.08, -1.08): wheel(T, x, z, R, .28, "steel", "trim")
    b = tower([(.36, -5.02, 5.04, 1.19), (.44, -5.08, 5.09, 1.235), (1.15, -5.10, 5.10, W), (2.30, -5.08, 5.05, 1.24), (2.72, -5.03, 4.95, 1.20), (2.94, -4.90, 4.76, 1.05), (3.0, -4.5, 4.3, .72)], "paint2", 2, .10, .03); dye(b, .50, 1.16, "paint")
    b = cut(b, *[arch(x, .46, .60, s * .80 if s > 0 else -1.6, .8) for x in (-2.9, 3.1) for s in (1, -1)]); t = tree_of(b); T.add(b, sharp=45)
    for s, ax in ((1, "z"), (-1, "-z")):
        T.add(line(t, [(-4.98, 1.24), (4.96, 1.24)], ax, .05, "yellow", .007)); T.add(patch(t, rounded(rect(-4.86, 4.72, 1.40, 2.26), .1), ax, "trim", .006, .3))
        for i in range(8):
            x0 = -4.78 + i * 1.185; door = s < 0 and i in (3, 7)
            if door:
                T.add(patch(t, rounded(rect(x0 + .02, x0 + 1.09, .52, 2.34), .05), ax, "trim", .010, .3)); [T.add(patch(t, rounded(rect(x0 + .08 + k * .49, x0 + .52 + k * .49, .70, 2.22), .05), ax, "inside", .016, .3)) for k in (0, 1)]
            else:
                T.add(patch(t, rounded(rect(x0, x0 + 1.11, 1.46, 2.20), .05), ax, "inside", .012, .3))
                if f:
                    T.add(line(t, [(x0, 1.93), (x0 + 1.11, 1.93)], ax, .02, "trim", .018))
                    for k in range(3):
                        h = math.sin(i * 7.3 + k * 4.1 + s) * .5 + .5; hx = x0 + .20 + k * .36 + h * .06; hy = 1.60 + h * .16
                        if (i * 3 + k * 5 + (s > 0)) % 7 < 5: T.add(patch(t, [(hx + .078 * math.cos(q), hy + .095 * math.sin(q)) for q in np.linspace(0, 2 * math.pi, 12, endpoint=False)], ax, "dark", .016, .2)); T.add(patch(t, rounded([(hx - .15, 1.465), (hx + .15, 1.465), (hx + .11, hy - .08), (hx - .11, hy - .08)], .05), ax, "dark", .015, .2))
        if f: T.add(patch(t, rect(-.9, 1.9, .62, 1.03), ax, "decal", .009, .4, art="busside", flip=s < 0))
    T.add(patch(t, rounded(rect(-1.06, 1.06, 1.20, 2.30), .12), "x", "glass", .008, .2)); T.add(patch(t, rounded(rect(-.86, .86, 1.52, 2.24), .10), "-x", "inside", .008, .2)); T.add(line(t, rounded(rect(-.88, .88, 1.50, 2.26), .11), "-x", .05, "trim", .012, True))
    T.add(patch(t, rounded(rect(-.92, .92, 2.42, 2.72), .04), "x", "trim", .008)); T.add(patch(t, rounded(rect(-.80, .80, 2.40, 2.68), .04), "-x", "trim", .008));
    T.add(box(-5.20, -5.02, .40, .60, -1.16, 1.16, "trim", .03, 2)); T.add(box(5.04, 5.21, .38, .60, -1.16, 1.16, "trim", .03, 2))
    for s, m in ((1, "right"), (-1, "left")):
        T.add(box(-5.125, -4.90, .72, 1.40, s * 1.06 - .11, s * 1.06 + .11, "trim", .03, 2))
        lamp(T, (-5.128, 1.02, s * 1.06), .08, "tail"); lamp(T, (-5.128, 1.24, s * 1.06), .07, "tail"); lamp(T, (-5.128, .84, s * 1.06), .06, m); lamp(T, (5.105, .74, s * .92), .11, "head", "x"); lamp(T, (5.09, .74, s * 1.10), .055, m, "x")
        T.add(tube([(4.90, 2.45, s * 1.18), (5.30, 2.35, s * 1.42), (5.30, 2.05, s * 1.42)], .016, "trim", 5)); T.add(box(5.27, 5.33, 1.72, 2.06, s * 1.42 - .10, s * 1.42 + .10, "trim", .03, 2))
    T.add(box(-3.6, -1.1, 2.94, 3.16, -.68, .68, "concrete", .06, 2)); T.add(box(.5, 1.2, 2.97, 3.06, -.35, .35, "white", .03, 2)); T.add(box(2.6, 3.3, 2.97, 3.06, -.35, .35, "white", .03, 2)); plate(T, (-5.165, .69, 0), .50, .12, "plate1", "plateY")
    if f:
        T.add(patch(t, rect(-.78, .78, 2.425, 2.655), "-x", "decal", .013, art="busroute")); T.add(patch(t, rect(-.90, .90, 2.445, 2.70), "x", "decal", .013, art="busroute", flip=True))
        for i in range(5): T.add(patch(t, rounded(rect(-.62, .62, .80 + i * .062, .835 + i * .062), .015), "-x", "trim", .010, .3))
        T.add(line(t, rounded(rect(-.72, .72, .76, 1.14), .05), "-x", .012, "trim", .008, True)); T.add(patch(t, rect(-.80, .80, 1.20, 1.46), "-x", "decal", .009, art="busside"))
        for z in (.93, 1.10): T.add(tube([(-5.06, 1.47, z), (-5.17, 1.54, z), (-5.15, 2.60, z * .99), (-4.98, 2.93, z * .92)], .014, "steel", 6))
        for y in (1.62, 1.86, 2.10, 2.34, 2.58): T.add(tube([(-5.165, y, .93), (-5.165, y, 1.10)], .012, "steel", 5))
        for z in (-.52, .52): T.add(line(t, [(z - .3, 1.26), (z + .30, 1.42)], "x", .02, "trim", .02))


if __name__ == "__main__":
    for a in sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ("truck", "bus"):
        build(a, dict(truck=truck, bus=bus)[a], rays=56)
