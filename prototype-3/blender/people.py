"""Passers-by. Tags 2 and 3 are the legs, 4 and 5 the arms: the site swings them."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from toy import *
import toy


def body(T, rows, mat, tag=0, lv=2):
    bm = bmesh.new(); V = [[bm.verts.new((dx + d * math.copysign(abs(math.cos(t)) ** .85, math.cos(t)), y, w * math.copysign(abs(math.sin(t)) ** .85, math.sin(t)))) for t in (2 * math.pi * j / 8 for j in range(8))] for y, w, d, dx in rows]
    for A, B in zip(V, V[1:]):
        for j in range(8): bm.faces.new((A[j], A[(j + 1) % 8], B[(j + 1) % 8], B[j]))
    bm.faces.new(V[0]); bm.faces.new(V[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); T.add(subsurf(paint(bm, mat), seg(lv, 0)), tag=tag, sharp=80)


def head(T, y, hair="hair", bun=False):
    n = seg(14, 7); T.add(limb((0, y - .20, 0), (0, y - .08, 0), .05, .05, "skin", n), sharp=80); T.add(ball((0, y, 0), .118, "skin", n, (.95, 1.08, .9)), sharp=80); T.add(ball((-.022, .026 + y, 0), .124, hair, n, (.94, 1.0, .95)), sharp=80); T.add(ball((.112, y - .01, 0), .02, "skin", 6))
    if bun: T.add(ball((-.13, y + .01, 0), .055, hair, seg(10, 6)), sharp=80)


def man(T):
    n = seg(10, 6)
    for s, t in ((1, 2), (-1, 3)): T.add(limb((0, .82, .085 * s), (.01, .45, .09 * s), .092, .07, "cloth2", n), t, 80); T.add(limb((.01, .45, .09 * s), (-.01, .10, .09 * s), .068, .055, "cloth2", n), t, 80); T.add(limb((-.03, .045, .09 * s), (.11, .035, .095 * s), .045, .038, "trim", n), t, 80)
    body(T, [(.76, .13, .10, 0), (.84, .158, .125, 0), (1.0, .155, .122, .006), (1.18, .18, .125, .01), (1.34, .20, .105, .002), (1.41, .15, .078, 0), (1.45, .06, .055, 0)], "cloth")
    for s, t in ((1, 4), (-1, 5)): T.add(limb((0, 1.345, .185 * s), (-.01, 1.09, .215 * s), .06, .05, "cloth", n), t, 80); T.add(limb((-.01, 1.09, .215 * s), (.05, .86, .20 * s), .043, .035, "skin", n), t, 80)
    head(T, 1.60)


def sari(T):
    n = seg(10, 6); body(T, [(.03, .19, .17, 0), (.12, .20, .18, 0), (.5, .175, .15, 0), (.80, .185, .15, 0), (.95, .15, .115, 0), (1.10, .165, .12, .008), (1.26, .175, .11, .004), (1.33, .13, .075, 0), (1.37, .055, .05, 0)], "cloth")
    for s, t in ((1, 4), (-1, 5)): T.add(limb((0, 1.265, .16 * s), (-.01, 1.04, .195 * s), .052, .042, "cloth" if s < 0 else "skin", n), t, 80); T.add(limb((-.01, 1.04, .195 * s), (.06, .83, .18 * s), .036, .03, "skin", n), t, 80)
    if toy.FINE: T.add(tube(smooth_path([(.13, .80, .12), (.135, 1.05, .04), (.09, 1.27, -.10), (-.05, 1.30, -.13), (-.15, 1.0, -.08), (-.17, .55, -.04)], 4), .045, "yellow", 6), sharp=80)
    head(T, 1.515, bun=True)


if __name__ == "__main__":
    build("man", man); build("sari", sari)
