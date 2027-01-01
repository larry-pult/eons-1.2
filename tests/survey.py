"""Render a special high-altitude plate. Only the temporary copy has thinner haze."""
from pathlib import Path
import os
import subprocess
import tempfile
root=Path(__file__).resolve().parents[1]
src=(root/'index.html').read_text(encoding='utf-8')
for old,new in [('float air=(', 'float air=.21*('),
                ('smoothstep(168.,1280.,f)', 'smoothstep(168.,1280.,f*.41)'),
                ('smoothstep(904.,2090.,f)', 'smoothstep(904.,2090.,f*.41)')]:
    assert src.count(old)==1
    src=src.replace(old,new)
(root/'tests/frames').mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as td:
    target=Path(td)/'survey.html'
    target.write_text(src,encoding='utf-8')
    env=dict(os.environ,NACRE_HTML=str(target),PROBE='tests/survey.js',LP_NUM_THREADS='3')
    subprocess.run(['node','tests/research.cjs','p','1800','1440'],cwd=root,env=env,check=True)
