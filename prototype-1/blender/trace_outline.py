"""Trace the GRX40's outlines from the official product photo, in millimetres.

Only needed again if the reference changes: the traced numbers are stored in
reference/outline.json and everything else reads those. The photo itself is
Ibanez's, so it is passed in and never kept in this project.

    python trace_outline.py <MLB.png> [debug_overlay.png]

Frame: origin on the string centre line, at the saddles. +X runs to the
headstock, +Y is the bass side (up in the photo). Units are millimetres.
"""
import json
import pathlib
import sys

import cv2
import numpy as np
from scipy.interpolate import splev, splprep
from scipy.ndimage import binary_fill_holes

HERE = pathlib.Path(__file__).parent
SCALE_LENGTH = 648.0

# Fret wires found as bright vertical lines in the photo (fret number -> px).
FRETS_PX = {1: 1926, 3: 1761, 4: 1686, 5: 1616, 6: 1549, 7: 1486, 8: 1427, 9: 1371,
            10: 1319, 11: 1269, 12: 1222, 13: 1178, 14: 1136, 15: 1097, 16: 1060,
            17: 1025, 18: 992, 19: 961, 22: 876}


def fit_scale():
    n = np.array(list(FRETS_PX)); x = np.array(list(FRETS_PX.values()), float)
    d = SCALE_LENGTH * (1 - 2.0 ** (-n / 12))
    slope, nut = np.polyfit(d, x, 1)
    resid = x - (nut + slope * d)
    return -slope, nut, resid


def smooth_closed(pts, n, s):
    keep = np.r_[True, np.linalg.norm(np.diff(pts, axis=0), axis=1) > 1e-6]
    pts = pts[keep]
    pts = np.vstack([pts, pts[:1]])
    tck, _ = splprep(pts.T, s=s * len(pts), per=True)
    out = np.array(splev(np.linspace(0, 1, n, endpoint=False), tck)).T
    return out


def largest(mask):
    cs, _ = cv2.findContours(mask.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    return max(cs, key=cv2.contourArea)[:, 0, :].astype(float)


def main():
    src = sys.argv[1]
    im = cv2.imread(src, cv2.IMREAD_UNCHANGED)
    alpha = im[..., 3]
    hsv = cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2HSV).astype(int)
    hue, sat, val = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    h, w = alpha.shape
    yy, xx = np.mgrid[0:h, 0:w]

    pxmm, nut_x, resid = fit_scale()
    x0 = nut_x - SCALE_LENGTH * pxmm
    y0 = 430.0  # string centre line
    to_mm = lambda p: np.c_[(p[:, 0] - x0) / pxmm, -(p[:, 1] - y0) / pxmm]
    to_px = lambda m: np.c_[m[:, 0] * pxmm + x0, y0 - m[:, 1] * pxmm]
    print(f"scale {pxmm:.4f} px/mm, nut at {nut_x:.1f}px, worst fret error "
          f"{np.abs(resid).max() / pxmm:.2f} mm")

    # --- body: the silhouette, minus the neck, strap buttons and jack plate
    solid = alpha > 128
    # the body's end is hidden under the neck; close it with the heel curve
    heel = np.array([(1057, 361), (1053, 398), (1040, 436), (1016, 470), (985, 492), (948, 501)], float)
    neck_cut = np.zeros((h, w), np.uint8)
    poly = np.vstack([heel, [(948, 503), (1400, 503), (1400, 356), (1057, 356)]])
    cv2.fillPoly(neck_cut, [np.round(poly).astype(np.int32)], 1)
    body = solid & (neck_cut == 0) & (xx < 1300)
    body &= ~((xx > 1100) & (yy > 330) & (yy < 520))
    body = binary_fill_holes(body)
    c = largest(body)
    # drop the hardware that breaks the outline, the spline bridges the gaps
    drop = ((c[:, 0] < 130) & (np.abs(c[:, 1] - 414) < 26)) | \
           ((c[:, 0] > 1186) & (np.abs(c[:, 1] - 170) < 24)) | \
           ((c[:, 0] > 222) & (c[:, 0] < 312) & (c[:, 1] > 770))
    body_px = smooth_closed(c[~drop][::3], 720, 0.35)

    # --- pickguard: white plastic inside the body
    white = (sat < 40) & (val > 205) & (xx > 325) & (xx < 1010) & (yy > 245) & (yy < 785)
    white |= (xx > 470) & (xx < 853) & (yy > 330) & (yy < 520)      # pickups sit in it
    white |= (xx > 480) & (xx < 800) & (yy > 505) & (yy < 640)      # tremolo arm crosses it
    white &= ~((xx < 470) & (yy < 548))                             # but not the bridge
    white &= ~((xx > 853) & (yy > 359) & (yy < 502))                # nor the neck pocket
    white = cv2.morphologyEx(white.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    white = binary_fill_holes(white)
    white = cv2.morphologyEx(white.astype(np.uint8), cv2.MORPH_OPEN,
                             cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    guard_px = smooth_closed(largest(white)[::3], 640, 0.3)

    # --- headstock: maple only, so the tuners fall away
    maple = solid & (hue > 8) & (hue < 30) & (sat > 35) & (val > 150) & (xx > 2030)
    dark = solid & (xx > 2100) & (xx < 2440) & (yy > 360) & (yy < 520)
    under = yy > (360 + (xx - 2090) * 0.288)                       # below the tuner edge
    head = binary_fill_holes(cv2.morphologyEx((maple | (dark & under)).astype(np.uint8),
                                              cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8)))
    head = cv2.morphologyEx(head.astype(np.uint8), cv2.MORPH_OPEN,
                            cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    c = largest(head)
    # the tuner shafts bump the top edge: put the straight edge back
    a_, b_ = np.array([2116.0, 341.0]), np.array([2456.0, 440.5])
    t = ((c - a_) @ (b_ - a_)) / ((b_ - a_) @ (b_ - a_))
    line = a_ + np.clip(t, 0, 1)[:, None] * (b_ - a_)
    near = (t > 0) & (t < 1) & (np.linalg.norm(c - line, axis=1) < 24)
    c[near] = line[near]
    head_px = smooth_closed(c[::2], 420, 0.15)

    # --- hardware centres, read off the photo
    px = dict(
        strings_bridge=[(440, y) for y in (367, 392.4, 417.8, 443.2, 468.6, 494)],
        bridge_plate=[(368, 342), (470, 543)],
        volume=[(516, 602)], tone=[(399, 734)],
        switch=[(558, 688), (608, 643)], switch_screws=[(545, 700), (617, 632)],
        humbucker=[(504, 346), (598, 515)], middle=[(663, 345), (707, 517)], neck_pu=[(802, 345), (845, 517)],
        pickup_screws=[(551, 335), (551, 524), (684, 338), (684, 523), (823, 338), (823, 523)],
        guard_screws=[(487, 277), (733, 327), (890, 310), (833, 552), (480, 564), (711, 657), (944, 722), (515, 727), (355, 750)],
        arm=[(396, 522), (420, 531), (470, 543), (530, 556), (580, 567), (605, 570), (650, 569), (778, 566)],
        fretboard_end=[(858, 430)],
        tuner_posts=[(2120, 376), (2176.5, 392.5), (2234, 411), (2292, 427.5), (2350, 443), (2408, 459.5)],
        tuner_buttons=[(2152.5, 321.5), (2210, 337.5), (2266, 355), (2324, 371.5), (2382.5, 388.5), (2438.5, 404)],
        string_trees=[(2147, 424), (2177.5, 456)],
        strap=[(110, 414), (1204, 170)], jack=[(267, 797)],
        bevel=[(133, 352), (487, 100)],
    )
    out = dict(px_per_mm=pxmm, nut_x=SCALE_LENGTH, fret_error_mm=float(np.abs(resid).max() / pxmm),
               body=to_mm(body_px).round(3).tolist(), pickguard=to_mm(guard_px).round(3).tolist(),
               headstock=to_mm(head_px).round(3).tolist(),
               points={k: to_mm(np.array(v, float)).round(2).tolist() for k, v in px.items()})
    (HERE / "reference" / "outline.json").write_text(json.dumps(out))
    b = to_mm(body_px)
    print("body  %.0f x %.0f mm" % tuple(np.ptp(b, axis=0)), "| area %.0f cm2" % (cv2.contourArea(b.astype(np.float32)) / 100))
    print("guard %.0f x %.0f mm" % tuple(np.ptp(to_mm(guard_px), axis=0)), "| head %.0f x %.0f mm" % tuple(np.ptp(to_mm(head_px), axis=0)))

    if len(sys.argv) > 2:
        bg = np.full((h, w, 3), 255, np.uint8)
        k = (alpha / 255.0)[..., None]
        bg = (im[..., :3] * k + bg * (1 - k)).astype(np.uint8)
        for p, col in ((body_px, (0, 0, 255)), (guard_px, (255, 0, 255)), (head_px, (0, 0, 255))):
            cv2.polylines(bg, [np.round(p * 8).astype(np.int32)], True, col, 2, cv2.LINE_AA, 3)
        for k_, v in px.items():
            for q in v:
                cv2.circle(bg, tuple(int(round(t)) for t in q), 4, (0, 140, 255), -1, cv2.LINE_AA)
        cv2.imwrite(sys.argv[2], bg)


main()
