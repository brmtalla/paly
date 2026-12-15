import sys, subprocess, os
D = sys.argv[1]
FF = r"C:\Users\brand\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.1-full_build\bin\ffmpeg.exe"
REELS = {
 'A': [('rec2',43,46,1),('rec2',71,76,1),('rec3',8,11,1),('rec3',37,40.5,1),('rec3',57,75,3),('rec3',112,118,1.25)],
 'B': [('rec3',97,119,1.4),('rec3',131,149,1.8)],
 'C': [('rec1',0,3,1),('rec1',46,51,1.5),('rec1',66,76,1.6),('rec1',97,120,3),('rec2',16,34,3.5)],
 'D': [('rec1',0,5,1),('rec1',13,17,1),('rec3',37,43,1),('rec4',14.5,36,2)],
}
for name in (sys.argv[2:] or REELS):
    segs = REELS[name]
    args = [FF, '-nostdin', '-v', 'error', '-y']
    for f, s, e, sp in segs:
        args += ['-i', os.path.join(D, 'raw', f + '.mp4')]
    n = len(segs)
    args += ['-loop', '1', '-t', '5', '-i', os.path.join(D, 'hook%s.png' % name)]
    args += ['-loop', '1', '-t', '2.5', '-i', os.path.join(D, 'end%s.png' % name)]
    args += ['-f', 'lavfi', '-t', '60', '-i', 'anullsrc=r=44100:cl=stereo']
    fc = []
    for i, (_, s, e, sp) in enumerate(segs):
        fc.append('[%d:v]fps=30,trim=start=%s:end=%s,setpts=(PTS-STARTPTS)/%s,fps=30,crop=1080:2194:0:140,setsar=1[s%d]' % (i, s, e, sp, i))
    fc.append(''.join('[s%d]' % i for i in range(n)) + 'concat=n=%d:v=1:a=0,split[c1][c2]' % n)
    fc.append('[c1]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40:4,eq=brightness=-0.12[bg]')
    fc.append('[c2]scale=-2:1920[fg]')
    fc.append('[bg][fg]overlay=(W-w)/2:0[main]')
    fc.append('[%d:v]format=rgba,fade=t=out:st=4.1:d=0.4:alpha=1[hk]' % n)
    fc.append('[main][hk]overlay=0:0:eof_action=pass,format=yuv420p,setsar=1[mv]')
    fc.append('[%d:v]fps=30,format=yuv420p,setsar=1,fade=t=in:st=0:d=0.3[ev]' % (n + 1))
    fc.append('[mv][ev]concat=n=2:v=1:a=0[v]')
    args += ['-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '%d:a' % (n + 2), '-shortest',
             '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-r', '30', '-pix_fmt', 'yuv420p',
             '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', os.path.join(D, 'out', 'paly-reel-%s.mp4' % name)]
    os.makedirs(os.path.join(D, 'out'), exist_ok=True)
    r = subprocess.run(args, capture_output=True, text=True)
    print(name, 'rc', r.returncode, r.stderr[-400:])
