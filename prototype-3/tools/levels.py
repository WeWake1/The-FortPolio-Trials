"""How loud a recording of the show is, part by part: python tools/levels.py show.wav [picture.png]
Loudness is measured as on television (ITU-R BS.1770, in LUFS). The recording starts a little before the first honk, so the honk is looked for."""
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import lfilter, stft
r, x = wavfile.read(sys.argv[1]); x = x.astype(np.float64) / 32768; x = x if x.ndim == 2 else np.stack([x, x], 1)
start = int(np.argmax(np.abs(x).max(1) > .02)); x = x[start:]; print(f"{r} Hz, sound begins {start / r:.2f} s into the tape, {len(x) / r:.1f} s of it")

def shelf(f0, g, q): a = 10 ** (g / 40); w = 2 * np.pi * f0 / r; al = np.sin(w) / (2 * q); c = np.cos(w); s = 2 * np.sqrt(a) * al; b = [a * ((a + 1) + (a - 1) * c + s), -2 * a * ((a - 1) + (a + 1) * c), a * ((a + 1) + (a - 1) * c - s)]; d = [(a + 1) - (a - 1) * c + s, 2 * ((a - 1) - (a + 1) * c), (a + 1) - (a - 1) * c - s]; return np.array(b) / d[0], np.array(d) / d[0]
def high(f0, q): w = 2 * np.pi * f0 / r; al = np.sin(w) / (2 * q); c = np.cos(w); d = 1 + al; return np.array([1, -2, 1]) * 1.0, np.array([1, -2 * c / d, (1 - al) / d])
k = lfilter(*shelf(1681.97, 3.9998, .7072), x, axis=0); k = lfilter(*high(38.135, .5003), k, axis=0)
def lufs(a, b): s = k[int(a * r):int(b * r)]; return -.691 + 10 * np.log10(np.mean(np.sum(s ** 2, 1)) + 1e-12) if len(s) else -99
def peak(a, b): s = np.abs(x[int(a * r):int(b * r)]); return 20 * np.log10(s.max() + 1e-9) if len(s) else -99

parts = [("everyone honks", 0, 2), ("whistle", 2, 4), ("count", 4, 6), ("groove", 6, 8), ("two or three of them", 14, 24), ("six of them", 34, 44), ("all eight", 48, 56), ("rising", 56, 62.4), ("power cut", 62.6, 63.9), ("the guitar", 64, 72), ("brass", 72, 80), ("solo", 80, 96), ("everybody", 96, 111), ("last", 112, 116), ("three two one", 116, 120), ("green", 120.4, 126), ("gone", 130, 137), ("starter", 137.2, 140.4), ("ride", 142, 156), ("the road is yours", 158, 165)]
for n, a, b in parts:
    if b * r <= len(x) + r: print(f"{n:22s} {a:6.1f} {b:6.1f}   {lufs(a, b):6.1f} LUFS   peak {peak(a, b):6.1f} dB")
flat = np.abs(x) > .985; print("samples at the ceiling:", int(flat.sum()))
# a click is a step far larger than anything around it
d = np.abs(np.diff(x.mean(1))); local = np.convolve(d, np.ones(480) / 480, "same") + 1e-4; hot = np.where((d / local > 28) & (d > .08))[0]; print("clicks at:", sorted({round(i / r, 1) for i in hot})[:20])
quiet = [t for t in np.arange(0, len(x) / r - .5, .5) if peak(t, t + .5) < -50]; print("silent half seconds:", [float(q) for q in quiet])
if len(sys.argv) > 2:
    import cv2
    F, T, Z = stft(x.mean(1), r, nperseg=4096, noverlap=1024); M = 20 * np.log10(abs(Z) + 1e-7); q = np.geomspace(40, 16000, 420); P = np.clip((M[np.clip(np.searchsorted(F, q), 0, len(F) - 1)][::-1] + 92) / 78, 0, 1); im = cv2.resize(cv2.applyColorMap((P * 255).astype(np.uint8), cv2.COLORMAP_INFERNO), (1800, 420), interpolation=cv2.INTER_AREA); w = np.zeros((170, 1800, 3), np.uint8); n = len(x) // 1800
    for i in range(1800): s = x[i * n:(i + 1) * n].mean(1); a, b = s.min(), s.max(); e = np.sqrt((s ** 2).mean()); cv2.line(w, (i, int(85 - b * 84)), (i, int(85 - a * 84)), (150, 110, 60), 1); cv2.line(w, (i, int(85 - e * 84)), (i, int(85 + e * 84)), (240, 200, 120), 1)
    full = np.vstack([im, w]); s = len(x) / r
    for t in range(0, int(s), 10): i = int(1800 * t / s); cv2.line(full, (i, 0), (i, 8), (255, 255, 255), 1); cv2.putText(full, str(t), (i + 3, 12), 0, .4, (255, 255, 255), 1)
    cv2.imwrite(sys.argv[2], full)
