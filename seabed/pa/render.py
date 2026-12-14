"""Rebuild offline English PA recordings with FFmpeg and the CMU Flite SLT voice."""
import subprocess,json
from pathlib import Path
root=Path(__file__).parent
for name,line in json.loads((root/'lines.json').read_text()).items():
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i',f"flite=text='{line}':voice=slt",'-af','highpass=f=285,lowpass=f=3600,acompressor=threshold=0.08:ratio=4:makeup=3,aecho=0.9:0.8:53:0.13,alimiter=limit=0.88','-b:a','48k',str(root/(name+'.mp3'))],check=True)
