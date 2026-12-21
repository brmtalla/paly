# Explainer reels: carousel slides with a slow push-in, one real app clip from
# the emulator recordings, and an end card, joined with short crossfades.
#
#   python build_explainer_reel.py <workdir> [H I ...]
#
# <workdir> holds raw/rec1..4.mp4 (emulator recordings, see README) and gets
# seg/, cards/ and out/. Slides come from app-store-screenshots/posts (the
# 4:5 feed renders), centred on a blurred copy so nothing sits under the
# TikTok/Reels overlays. Output is silent; music goes on per platform.
import os, subprocess, sys, time

FF = r"C:\Users\brand\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.1-full_build\bin\ffmpeg.exe"
HERE = os.path.dirname(os.path.abspath(__file__))
POSTS = os.path.normpath(os.path.join(HERE, '..', '..', '..', 'app-store-screenshots', 'posts'))
XF = 0.3  # crossfade

# ('slide', file stem, seconds) | ('clip', rec, start, end, speed, pill text) | ('end', text)
REELS = {
    'H': [('slide', 'explainer-h-interleaving-1', 4.0), ('slide', 'explainer-h-interleaving-2', 3.2),
          ('slide', 'explainer-h-interleaving-4', 3.6), ('slide', 'explainer-h-interleaving-5', 3.2),
          ('clip', 'rec3', 63, 81, 1.8, 'paly mixes it up for you'),
          ('end', "practice that's mixed up on purpose.")],
    'I': [('slide', 'explainer-i-generation-1', 4.5), ('slide', 'explainer-i-generation-2', 3.4),
          ('slide', 'explainer-i-generation-3', 3.2), ('slide', 'explainer-i-generation-4', 3.0),
          ('clip', 'rec3', 137, 151, 1.4, 'paly makes you answer first'),
          ('end', 'you remember what you make.')],
    'J': [('slide', 'explainer-j-review-gap-1', 4.0), ('slide', 'explainer-j-review-gap-3', 3.4),
          ('slide', 'explainer-j-review-gap-4', 3.6), ('slide', 'explainer-j-review-gap-5', 3.0),
          ('clip', 'rec3', 40, 56, 1.6, "today's review is already there"),
          ('end', 'the spacing, worked out for you.')],
    'K': [('slide', 'explainer-k-habit-66-days-1', 4.0), ('slide', 'explainer-k-habit-66-days-3', 3.6),
          ('slide', 'explainer-k-habit-66-days-4', 3.4), ('slide', 'explainer-k-habit-66-days-5', 3.2),
          ('clip', 'rec2', 18, 31, 1.3, 'pick your hours once'),
          ('end', "a study habit you don't have to remember.")],
    'L': [('slide', 'explainer-l-fresh-start-1', 4.0), ('slide', 'explainer-l-fresh-start-2', 3.4),
          ('slide', 'explainer-l-fresh-start-4', 3.4), ('slide', 'explainer-l-fresh-start-5', 3.2),
          ('clip', 'rec1', 97, 125, 2.8, 'set it up once in january'),
          ('end', 'use the fresh start once. let it run.')],
    'M': [('slide', 'explainer-m-week-one-1', 4.0), ('slide', 'explainer-m-week-one-2', 3.0),
          ('slide', 'explainer-m-week-one-3', 3.0), ('slide', 'explainer-m-week-one-5', 3.0),
          ('clip', 'rec2', 62, 78, 1.6, 'upload the lecture. paly does the rest'),
          ('end', 'week 1, done in one afternoon.')],
}


def run(args):
    r = subprocess.run([FF, '-nostdin', '-v', 'error', '-y'] + args, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(r.stderr[-1500:])


def overlay_png(work, name, text, mode):
    subprocess.run([sys.executable, os.path.join(HERE, 'overlay.py'), os.path.join(work, 'cards'), name, text, mode],
                   check=True, stdout=subprocess.DEVNULL)
    png = os.path.join(work, 'cards', name + '.png')
    for _ in range(40):  # Edge can return before the screenshot is on disk
        if os.path.exists(png) and os.path.getsize(png) > 0:
            break
        time.sleep(0.25)
    time.sleep(0.5)
    return png


ENC = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-r', '30', '-pix_fmt', 'yuv420p']


def slide_seg(src, dur, out):
    n = int(round(dur * 30))
    fc = (f'[0:v]scale=1080:1350,setsar=1,split[a][b];'
          f'[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40:4,eq=brightness=-0.18,loop={n}:1:0,fps=30[bg];'
          f'[b]scale=2160:2700,zoompan=z=\'1+0.04*on/{n}\':x=\'iw/2-(iw/zoom/2)\':y=\'ih/2-(ih/zoom/2)\':d={n}:s=1080x1350:fps=30[fg];'
          f'[bg][fg]overlay=0:285:shortest=1,trim=end_frame={n},setpts=PTS-STARTPTS,format=yuv420p[v]')
    run(['-i', src, '-filter_complex', fc, '-map', '[v]'] + ENC + [out])


def clip_seg(src, s, e, sp, pill, out):
    dur = (e - s) / sp
    fc = (f'[0:v]fps=30,trim=start={s}:end={e},setpts=(PTS-STARTPTS)/{sp},fps=30,crop=1080:2194:0:140,setsar=1,split[c1][c2];'
          f'[c1]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40:4,eq=brightness=-0.12[bg];'
          f'[c2]scale=-2:1920[fg];[bg][fg]overlay=(W-w)/2:0[m];'
          f'[1:v]format=rgba[p];[m][p]overlay=0:0,trim=duration={dur:.3f},format=yuv420p[v]')
    run(['-i', src, '-loop', '1', '-t', f'{dur + 0.5:.2f}', '-i', pill, '-filter_complex', fc, '-map', '[v]'] + ENC + [out])
    return dur


def end_seg(card, out, dur=2.6):
    run(['-loop', '1', '-t', str(dur), '-i', card, '-vf', 'fps=30,format=yuv420p,setsar=1'] + ENC + [out])


def build(work, name):
    os.makedirs(os.path.join(work, 'seg'), exist_ok=True)
    os.makedirs(os.path.join(work, 'cards'), exist_ok=True)
    os.makedirs(os.path.join(work, 'out'), exist_ok=True)
    segs, durs = [], []
    for k, item in enumerate(REELS[name]):
        out = os.path.join(work, 'seg', f'{name}{k}.mp4')
        if item[0] == 'slide':
            slide_seg(os.path.join(POSTS, item[1] + '-feed.png'), item[2], out)
            durs.append(item[2])
        elif item[0] == 'clip':
            pill = overlay_png(work, f'pill{name}', item[5], 'hook')
            durs.append(clip_seg(os.path.join(work, 'raw', item[1] + '.mp4'), item[2], item[3], item[4], pill, out))
        else:
            card = overlay_png(work, f'endx{name}', item[1], 'end')
            end_seg(card, out)
            durs.append(2.6)
        segs.append(out)
    args, fc, t, last = [], [], 0.0, '[0:v]'
    for s in segs:
        args += ['-i', s]
    for k in range(1, len(segs)):
        t += durs[k - 1] - XF
        lbl = f'[x{k}]'
        fc.append(f'{last}[{k}:v]xfade=transition=fade:duration={XF}:offset={t:.3f}{lbl}')
        last = lbl
    total = sum(durs) - XF * (len(segs) - 1)
    args += ['-f', 'lavfi', '-t', f'{total:.3f}', '-i', 'anullsrc=r=44100:cl=stereo']
    out = os.path.join(work, 'out', f'paly-reel-{name}.mp4')
    run(args + ['-filter_complex', ';'.join(fc), '-map', last, '-map', f'{len(segs)}:a', '-shortest'] + ENC
        + ['-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out])
    print(name, f'{total:.1f}s', out)


if __name__ == '__main__':
    work = sys.argv[1]
    for n in (sys.argv[2:] or REELS):
        build(work, n)
