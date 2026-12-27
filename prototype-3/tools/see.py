"""Pictures of sounds: python tools/see.py out.png a.wav b.wav ...   (pitch up the side on a log scale, time along the bottom)"""
import sys, numpy as np, cv2
from scipy.io import wavfile
from scipy.signal import stft
out, *files = sys.argv[1:]; rows = []
for f in files:
    r, x = wavfile.read(f); x = x.astype(np.float32) / 32768; x = x if x.ndim == 1 else x.mean(1); F, T, Z = stft(x, r, nperseg=4096, noverlap=4096 - 480); M = 20 * np.log10(abs(Z) + 1e-7)
    q = np.geomspace(40, 16000, 300); i = np.searchsorted(F, q); P = M[np.clip(i, 0, len(F) - 1)][::-1]; P = np.clip((P + 90) / 75, 0, 1); im = cv2.applyColorMap((P * 255).astype(np.uint8), cv2.COLORMAP_INFERNO); im = cv2.resize(im, (880, 300), interpolation=cv2.INTER_AREA)
    for hz in (100, 1000, 10000): y = int(299 - 300 * np.log(hz / 40) / np.log(400)); cv2.line(im, (0, y), (12, y), (255, 255, 255), 1); cv2.putText(im, f"{hz}", (14, y + 4), 0, .36, (255, 255, 255), 1)
    if len(x) / r in (8.0,):
        for b in range(1, 16): cv2.line(im, (int(880 * b / 16), 290 if b % 4 else 270), (int(880 * b / 16), 300), (255, 255, 255), 1)
    cv2.putText(im, f.replace("\\", "/").split("/")[-1] + f"  {len(x)/r:.1f} s", (60, 16), 0, .5, (255, 255, 255), 1); rows.append(im)
if len(rows) % 2: rows.append(np.zeros_like(rows[0]))
cv2.imwrite(out, np.vstack([np.hstack(rows[i:i + 2]) for i in range(0, len(rows), 2)]))
