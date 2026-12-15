# Original lofi loop, synthesized from scratch (no samples). Usage: make_lofi.py out.wav seed variant
import sys, wave, numpy as np
out, seed, var = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
rng = np.random.default_rng(seed)
SR = 44100; DUR = 28.5; N = int(SR*DUR)
bpm = [78, 82, 75, 80][var]; beat = 60/bpm; bar = 4*beat
def midi(m): return 440*2**((m-69)/12)
progs = [  # (root midi, chord intervals) per bar
  [(53,[0,4,7,11,14]),(52,[0,3,7,10,14]),(50,[0,3,7,10,14]),(48,[0,4,7,11,14])],   # Fmaj9 Em9 Dm9 Cmaj9
  [(57,[0,3,7,10,14]),(53,[0,4,7,11,14]),(48,[0,4,7,11,14]),(55,[0,4,7,10,14])],   # Am9 Fmaj9 Cmaj9 G9
  [(50,[0,3,7,10,14]),(55,[0,4,7,10,14]),(48,[0,4,7,11,14]),(57,[0,3,7,10])],      # Dm9 G9 Cmaj9 Am7
  [(52,[0,3,7,10,14]),(57,[0,3,7,10,14]),(50,[0,3,7,10,14]),(55,[0,4,7,10,14])],   # Em9 Am9 Dm9 G9
]
prog = progs[var]
t = np.arange(N)/SR
mix = np.zeros(N); keys = np.zeros(N); bass = np.zeros(N); drums = np.zeros(N)
def add(buf, start, sig):
    s = int(start*SR); e = min(N, s+len(sig))
    if s < N: buf[s:e] += sig[:e-s]
def ep_note(f, dur, vel):
    n = int(dur*SR); tt = np.arange(n)/SR
    env = np.exp(-tt*2.2) * (1-np.exp(-tt*200))
    trem = 1 + 0.08*np.sin(2*np.pi*4.5*tt)
    sig = (np.sin(2*np.pi*f*tt) + 0.35*np.sin(2*np.pi*2*f*tt)*np.exp(-tt*6)
           + 0.12*np.sin(2*np.pi*3.01*f*tt)*np.exp(-tt*9) + 0.5*np.sin(2*np.pi*f*1.003*tt))
    return vel*sig*env*trem
def kick():
    n = int(0.35*SR); tt = np.arange(n)/SR
    f = 50 + 70*np.exp(-tt*30); ph = 2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-tt*9)
def snare():
    n = int(0.25*SR); tt = np.arange(n)/SR
    nz = rng.standard_normal(n); nz = nz - np.convolve(nz, np.ones(8)/8, 'same')
    return (0.6*nz*np.exp(-tt*18) + 0.4*np.sin(2*np.pi*190*tt)*np.exp(-tt*25))
def hat():
    n = int(0.06*SR); tt = np.arange(n)/SR
    nz = rng.standard_normal(n); nz = np.diff(np.concatenate([[0], nz]))
    return nz*np.exp(-tt*70)
bars = int(np.ceil(DUR/bar))+1
swing = 0.06*beat
for b in range(bars):
    root, iv = prog[b % 4]; t0 = b*bar
    # chord: two hits per bar with slight strum
    for hit, vel in ((0, 0.22), (2.5*beat, 0.14)):
        for k, i in enumerate(iv):
            add(keys, t0+hit+k*0.012+rng.uniform(0,0.006), ep_note(midi(root+i+12 if i < 5 else root+i), 2.2, vel*rng.uniform(0.85,1)))
    # bass
    for hit, d in ((0, 1.4*beat), (2.5*beat, 1.2*beat)):
        n = int(d*SR); tt = np.arange(n)/SR
        add(bass, t0+hit, 0.5*np.sin(2*np.pi*midi(root-12)*tt)*np.minimum(1, tt*80)*np.exp(-tt*1.5))
    # drums (boom-bap with swing), skip first bar for an intro
    if b >= 1:
        for k in (0, 2.5): add(drums, t0+k*beat, 0.9*kick())
        for k in (1, 3): add(drums, t0+k*beat+0.01, 0.45*snare())
        for e in range(8):
            add(drums, t0+e*beat/2 + (swing if e % 2 else 0), (0.12 if e % 2 else 0.18)*hat())
# vinyl crackle + hiss
crack = np.zeros(N); idx = rng.integers(0, N, int(DUR*9)); crack[idx] = rng.uniform(-1,1,len(idx))*0.25
crack = np.convolve(crack, np.exp(-np.arange(60)/8), 'same')
hiss = rng.standard_normal(N)*0.004
mix = 0.9*keys + 0.8*bass + 0.75*drums + crack + hiss
# fade in/out
fi = int(0.8*SR); fo = int(2.0*SR)
mix[:fi] *= np.linspace(0,1,fi); mix[-fo:] *= np.linspace(1,0,fo)
mix /= np.max(np.abs(mix))*1.12
st = np.stack([mix, np.roll(mix, int(0.011*SR))*0.96], 1)  # cheap stereo width
pcm = (st*32767).astype('<i2')
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print(out, bpm)
