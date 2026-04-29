import os, shutil
from pydub.utils import which
print('PATH startswith:', os.environ.get('PATH','')[:200])
print('shutil.which(ffmpeg)=', shutil.which('ffmpeg'))
print('pydub which=', which('ffmpeg'))
print('ffmpeg.exe exists at .venv/Scripts:', os.path.exists(os.path.join(os.path.dirname(__file__), '..', '.venv','Scripts','ffmpeg.exe')))
