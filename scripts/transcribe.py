#!/usr/bin/env python3
"""Speech-to-text for a reference video -> transcript.tsv (start<TAB>end<TAB>text) + transcript.srt
   pip install faster-whisper      (CPU ok: 13:44 film ≈ 4 min with base.en on 2 cores)
   python3 scripts/transcribe.py ref.mp4 [outdir=analysis] [model=base.en]
The transcript is the SCRIPT of the edit: shots are cut on its phrase boundaries (see narration-law.py).
Do not commit it (copyrighted narration) -- analysis/ is git-ignored."""
import sys, os
from faster_whisper import WhisperModel
vid = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else 'analysis'; model = sys.argv[3] if len(sys.argv) > 3 else 'base.en'
os.makedirs(out, exist_ok=True)
m = WhisperModel(model, device='cpu', compute_type='int8', cpu_threads=os.cpu_count() or 2)
segs, _ = m.transcribe(vid, beam_size=1, vad_filter=False)
def ts(x): return f"{int(x//3600):02d}:{int(x%3600//60):02d}:{x%60:06.3f}".replace('.', ',')
with open(f'{out}/transcript.tsv', 'w') as t, open(f'{out}/transcript.srt', 'w') as s:
    for i, g in enumerate(segs, 1):
        t.write(f"{g.start:.2f}\t{g.end:.2f}\t{g.text.strip()}\n"); t.flush()
        s.write(f"{i}\n{ts(g.start)} --> {ts(g.end)}\n{g.text.strip()}\n\n")
print('wrote', f'{out}/transcript.tsv')
