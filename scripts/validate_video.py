"""Decode every frame, verify delivery metadata and create review contact sheets."""
from pathlib import Path
import json, subprocess, sys, hashlib
import numpy as np
from analyze_materials import sheet, FFMPEG, FFPROBE, ROOT

def run(video, final=False):
    folder=ROOT/'out'/('final-review' if final else 'preview-review')
    folder.mkdir(parents=True,exist_ok=True)
    meta=json.loads(subprocess.check_output([str(FFPROBE),'-v','error','-count_frames','-show_format','-show_streams','-of','json',str(video)]))
    stream=next(s for s in meta['streams'] if s['codec_type']=='video')
    assert stream['codec_name']=='h264'
    assert stream['avg_frame_rate']=='30/1'
    assert int(stream['nb_read_frames'])==1230
    assert abs(float(meta['format']['duration'])-41)<.04
    assert (stream['width'],stream['height'])==((1080,1920) if final else (540,960))
    assert stream['pix_fmt']=='yuv420p'
    assert stream.get('color_space')=='bt709'
    decode=subprocess.run([str(FFMPEG),'-v','error','-xerror','-i',str(video),'-f','null','-'],capture_output=True)
    assert decode.returncode==0,decode.stderr.decode()
    # All decoded frames are checked at reduced resolution for black/empty output.
    raw=subprocess.check_output([str(FFMPEG),'-v','error','-i',str(video),'-vf','scale=54:96','-pix_fmt','rgb24','-f','rawvideo','pipe:1'])
    frames=np.frombuffer(raw,dtype=np.uint8).reshape((-1,96,54,3))
    means=frames.mean(axis=(1,2,3)); variances=frames.std(axis=(1,2,3))
    assert float(means.min())>8, 'Unexpected black frame'
    # Transitional full-field wipes are intentional; no sustained empty frame.
    flat=np.where(variances<2)[0].tolist()
    last=frames[1155:].astype(float)
    hold_error=float(np.max(np.mean(abs(last-last[-1]),axis=(1,2,3))))
    assert hold_error<1, f'Final hold not stable: {hold_error}'
    times=[0,.6,2,5,7.6,11,13,15,17.5,20,22,24,25.3,27,29,31.5,33,35,37,39,40.9]
    items=[]
    for i,t in enumerate(times):
        target=folder/f'{i:02}-{t:04.1f}.png'
        subprocess.run([str(FFMPEG),'-v','error','-y','-ss',str(t),'-i',str(video),'-frames:v','1','-vf','scale=270:480',str(target)],check=True)
        items.append((target,f'{t:.1f}s'))
    for i in range(0,len(items),8): sheet(items[i:i+8],folder/f'review-{i//8}.jpg',cols=4,tw=270,th=480)
    sheet(items,ROOT/'out'/('contact-sheet.jpg' if final else 'preview-contact.jpg'),cols=5,tw=216,th=384)
    # Denser samples around edits, to inspect spatial and timing continuity.
    cuts=[4,7,10,14,16.5,19,21,23,24.5,26,28,30.5,34,36]
    for batch in range(0,len(cuts),4):
        cut_items=[]
        for cut in cuts[batch:batch+4]:
            for offset in [-.2,-.033,0,.167,.4]:
                t=cut+offset; target=folder/f'cut-{t:.3f}.png'
                subprocess.run([str(FFMPEG),'-v','error','-y','-ss',str(t),'-i',str(video),'-frames:v','1','-vf','scale=162:288',str(target)],check=True)
                cut_items.append((target,f'{t:.2f}s'))
        sheet(cut_items,folder/f'cuts-{batch//4}.jpg',cols=5,tw=162,th=288)
    report={'file':str(video.relative_to(ROOT)).replace('\\','/'),'sha256':hashlib.sha256(video.read_bytes()).hexdigest(),
            'metadata':meta,'decoded_frames':len(frames),'minimum_frame_mean':float(means.min()),'flat_frames':flat,
            'final_hold_seconds':2.5,'final_hold_max_mean_pixel_difference_0_255':hold_error,
            'complete_decode':'passed','audio':'none (no documented music license in supplied materials)'}
    target=ROOT/('docs/validation-final.json' if final else 'out/validation-preview.json')
    target.write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps({k:v for k,v in report.items() if k!='metadata'},indent=2))

if __name__=='__main__':
    final='--final' in sys.argv
    run(ROOT/('renders/final/ELITE_53_ANOS_2026_V3.mp4' if final else 'out/preview.mp4'),final)
