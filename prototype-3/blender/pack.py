"""Collects blender/build/*.npz into one file for the site: python blender/pack.py

Positions are whole numbers of .25 mm (or coarser for large things), kept as steps from the corner before, high and low bytes apart, because that squeezes far better.
"""
import gzip, json, pathlib, sys
import numpy as np

HERE = pathlib.Path(__file__).parent; OUT = HERE.parent / "public/city"; index, blob, at = {}, [], 0


def order(I, n):
    """Tipsify, more or less: triangles near each other in the file share corners in the graphics card's cache."""
    adj = [[] for _ in range(n)]
    for t, (a, b, c) in enumerate(I):
        adj[a].append(t); adj[b].append(t); adj[c].append(t)
    done = np.zeros(len(I), bool); stamp = np.zeros(n, int) - 99; out = []; time = 0; live = [len(a) for a in adj]; f = 0; stack = []; cursor = 0
    while f >= 0:
        ring = []
        for t in adj[f]:
            if not done[t]:
                done[t] = True; out.append(t)
                for v in I[t]:
                    stack.append(v); ring.append(v); live[v] -= 1
                    if time - stamp[v] > 16: stamp[v] = time; time += 1
        best, m = -1, -1
        for v in ring:
            if live[v] > 0:
                p = time - stamp[v] if time - stamp[v] + 2 * live[v] <= 16 else 0
                if p > m: m, best = p, v
        while best < 0 and stack:
            v = stack.pop()
            if live[v] > 0: best = v
        while best < 0 and cursor < n:
            if live[cursor] > 0: best = cursor
            cursor += 1
        f = best
    return I[out]


def put(a):
    global at
    b = a.tobytes(); blob.append(b); at += len(b); return at - len(b)


for f in sorted((HERE / "build").glob("*.npz")):
    name, lv = f.stem.rsplit(".", 1); d = np.load(f); I = order(d["i"].astype(np.int64), len(d["p"])); first = np.full(len(d["p"]), -1); k = 0; perm = []
    for v in I.ravel():
        if first[v] < 0: first[v] = k; perm.append(v); k += 1
    I = first[I]; P = d["p"][perm]; big = np.abs(P).max(); unit = max(.00025, big / 32000); q = np.round(P / unit).astype(np.int16); dq = np.diff(q, axis=0, prepend=np.zeros((1, 3), np.int16)).astype(np.int16)
    n = np.round(np.clip(d["n"][perm], -1, 1) * 127).astype(np.int8); uv = np.round(np.clip(d["u"][perm], 0, 1) * 65535).astype(np.uint16); textured = bool(np.isin(d["m"][perm], [json_i for json_i, m in enumerate(json.loads((HERE.parent / "src/world/materials.json").read_text(encoding="utf8"))) if m.get("k") == 13]).any())
    dn = np.diff(n.astype(np.int16), axis=0, prepend=np.zeros((1, 3), np.int16)).astype(np.int8); o = np.round(np.clip(d["o"][perm], 0, 1) * 255).astype(np.uint8); di = np.diff(I.ravel().astype(np.int64), prepend=0); assert np.abs(di).max() < 32768, name; di = di.astype(np.int16)
    split = lambda a: np.ascontiguousarray(np.frombuffer(np.ascontiguousarray(a).tobytes(), np.uint8).reshape(-1, 2).T)
    e = dict(n=len(P), t=len(I), unit=unit, p=put(split(dq.T)), nor=put(dn.T), att=put(np.stack([d["m"][perm], np.diff(o, prepend=np.uint8(0)).astype(np.uint8), d["g"][perm]])), i=put(split(di)))
    if textured: e["uv"] = put(split(np.diff(uv, axis=0, prepend=np.zeros((1, 2), np.uint16)).astype(np.uint16).T))
    m = json.loads(str(d["meta"]))
    if m: e["meta"] = m
    index.setdefault(name, []).append(e)
raw = json.dumps(index, separators=(",", ":")).encode(); raw += b" " * (-len(raw) % 4); body = np.uint32(len(raw)).tobytes() + raw + b"".join(blob); z = gzip.compress(body, 9, mtime=0); (OUT / "models.bin").write_bytes(z)
print(f"{len(index)} models, {sum(e['t'] for v in index.values() for e in v)} triangles, {len(body) / 1e3:.0f} kB, {len(z) / 1e3:.0f} kB packed")
