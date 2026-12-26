"""Exact outlines of the parts, read straight from build/guitar_raw.glb.

`outline(name, back=False)` is what you see when a part faces you: a list of
polygons in millimetres about the part's own origin. The vault uses it to prove
its door has no holes, and the face uses it to choose which block goes where.
"""
import json
import pathlib
import struct

import cv2
import numpy as np

HERE = pathlib.Path(__file__).parent
_blob = (HERE / "build" / "guitar_raw.glb").read_bytes()
_n = struct.unpack_from("<I", _blob, 12)[0]
_doc = json.loads(_blob[20:20 + _n]); _bin = memoryview(_blob)[20 + _n + 8:]
_PARTS = {p["name"]: p for p in json.loads((HERE / "build" / "parts.json").read_text())["parts"]}
_TYPE = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; _WIDTH = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}


def _read(i):
    a = _doc["accessors"][i]; v = _doc["bufferViews"][a["bufferView"]]; w = _WIDTH[a["type"]]; t = np.dtype(_TYPE[a["componentType"]])
    off = v.get("byteOffset", 0) + a.get("byteOffset", 0); step = v.get("byteStride", 0) or t.itemsize * w
    raw = np.frombuffer(_bin, np.uint8, (a["count"] - 1) * step + t.itemsize * w, off)
    return np.lib.stride_tricks.as_strided(raw, (a["count"], t.itemsize * w), (step, 1)).copy().view(t).reshape(a["count"], w)


def _rot(q):
    x, y, z, w = q
    return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                     [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


_NODES = {n["name"]: n for n in _doc["nodes"] if "mesh" in n}
YUP = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float)      # glTF is Y up, the guitar frame is Z up
_mesh, _out = {}, {}


def mesh(name):
    """Vertices in mm about the part's origin, and triangles."""
    if name not in _mesh:
        node, part = _NODES[name], _PARTS[name]; V, F, k = [], [], 0
        T, Q, S = np.array(node.get("translation", (0, 0, 0)), float), node.get("rotation", (0, 0, 0, 1)), np.array(node.get("scale", (1, 1, 1)), float)
        for pr in _doc["meshes"][node["mesh"]]["primitives"]:
            v = _read(pr["attributes"]["POSITION"]).astype(float); f = _read(pr["indices"]).reshape(-1, 3).astype(int); V.append(v); F.append(f + k); k += len(v)
        v = np.vstack(V) * S @ _rot(Q).T + T
        if FLIP: v = v @ YUP.T
        _mesh[name] = ((v - np.array(part["p"])) @ _rot(np.array(part["q"]) / np.linalg.norm(part["q"])) * 100, np.vstack(F))
    return _mesh[name]


def _is_yup():
    # the neck is long in X whatever happens; its thin axis tells which way is up
    n = _NODES["neck"]; v = np.vstack([_read(p["attributes"]["POSITION"]) for p in _doc["meshes"][n["mesh"]]["primitives"]]); s = np.ptp(v, axis=0)
    return s[1] < s[2]


FLIP = _is_yup()


def outline(name, back=False, R=None, px=4.0):
    """Outline polygons (N x 2, mm). `back` looks at the other side, turned about the part's x axis."""
    key = (name, back, None if R is None else tuple(np.round(R, 4).ravel()))
    if key not in _out:
        v, f = mesh(name)
        if R is not None: v = v @ R.T
        p = v[:, :2] * ([1, -1] if back else [1, 1]); lo = p.min(0) - 1; hi = p.max(0) + 1
        im = np.zeros(np.ceil((hi - lo) * px).astype(int)[::-1], np.uint8); q = np.round((p - lo) * px * 16).astype(np.int32)
        for t in f: cv2.fillConvexPoly(im, q[t], 255, shift=4)
        cs, _ = cv2.findContours(im, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        _out[key] = [cv2.approxPolyDP(c, 1.2, True)[:, 0].astype(float) / px + lo for c in cs if cv2.contourArea(c) > 3]
    return _out[key]


def area(polys):
    return sum(abs(cv2.contourArea(p.astype(np.float32))) for p in polys)


if __name__ == "__main__":
    bad = 0
    for n, p in _PARTS.items():
        v, _ = mesh(n); d = max(np.abs(v.min(0) / 100 - p["lo"]).max(), np.abs(v.max(0) / 100 - p["hi"]).max()); bad = max(bad, d)
    print("parts", len(_PARTS), "largest difference from parts.json", round(bad * 100, 3), "mm")
