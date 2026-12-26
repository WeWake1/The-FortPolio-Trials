"""Fit real pieces into a picture without cutting or scaling any of them."""
import math

import cv2
import numpy as np

from outlines import area, outline


class Board:
    """A flat picture of what is covered so far. mm in, pixels inside."""

    def __init__(self, x0, y0, x1, y1, px=0.5):
        self.o = np.array([x0, y0], float); self.px = px
        self.shape = (int(math.ceil((y1 - y0) * px)), int(math.ceil((x1 - x0) * px)))
        yy, xx = np.mgrid[:self.shape[0], :self.shape[1]]
        self.X, self.Y = xx / px + x0, yy / px + y0
        self.covered = np.zeros(self.shape, bool)

    def stamp(self, polys, x, y, turn=0.0, k=1.0):
        """Mask of a piece at (x, y): returns (slice, mask) or None when it is off the board."""
        c, s = math.cos(math.radians(turn)) * k, math.sin(math.radians(turn)) * k; M = np.array([[c, -s], [s, c]])
        P = [(p @ M.T + [x, y] - self.o) * self.px for p in polys]
        lo = np.floor(np.min([p.min(0) for p in P], axis=0)).astype(int); hi = np.ceil(np.max([p.max(0) for p in P], axis=0)).astype(int) + 1
        a = np.maximum(lo, 0); b = np.minimum(hi, [self.shape[1], self.shape[0]])
        if (b <= a).any(): return None
        im = np.zeros((b[1] - a[1], b[0] - a[0]), np.uint8)
        cv2.fillPoly(im, [np.round((p - a) * 16).astype(np.int32) for p in P], 1, shift=4)
        return (slice(a[1], b[1]), slice(a[0], b[0])), im.astype(bool)

    def lay(self, polys, x, y, turn=0.0, k=1.0):
        r = self.stamp(polys, x, y, turn, k)
        if r: self.covered[r[0]] |= r[1]
        return r

    def best(self, polys, gain, rng, n=700, turns=(0, 90), wobble=8.0, k=1.0, field=None, refine=3):
        """Where this piece earns most. `gain` is a picture of points per pixel, negative where it must not go."""
        ys, xs = np.nonzero(gain > 0)
        if not len(ys): return None
        w = gain[ys, xs]; pick = rng.choice(len(ys), size=n, p=w / w.sum()); size = max(np.ptp(np.vstack(polys), axis=0)) * k
        top = (-1e9, None)
        def score(x, y, a):
            nonlocal top
            r = self.stamp(polys, x, y, a, k)
            if r is None: return
            v = float(gain[r[0]][r[1]].sum())
            if v > top[0]: top = (v, (x, y, a))
        for i in pick:
            x = self.o[0] + (xs[i] + rng.random()) / self.px + rng.normal(0, size * .22); y = self.o[1] + (ys[i] + rng.random()) / self.px + rng.normal(0, size * .22)
            base = field(x, y) if field else 0.0
            score(x, y, base + turns[rng.integers(len(turns))] + rng.normal(0, wobble))
        for r in range(refine):
            if top[1] is None: break
            x, y, a = top[1]; s = size * .10 / (r + 1)
            for _ in range(60): score(x + rng.normal(0, s), y + rng.normal(0, s), a + rng.normal(0, 5 / (r + 1)))
        return top


__all__ = ["Board", "outline", "area"]
