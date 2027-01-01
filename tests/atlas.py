"""Plot the actual Nacre height field sampled by relief.js. Run at the repo root."""
import json
import numpy as np
import matplotlib as mpl
mpl.use('Agg')
from matplotlib import pyplot as plt, colors
from matplotlib.patches import Rectangle
import matplotlib.patheffects as effects
from pathlib import Path

H = np.fromfile('results/height.bin', dtype=np.float32).reshape((1025,1025))
sites = json.loads(Path('results/landings.json').read_text())
ink, paper, gold = '#0c1b26','#f5eed9','#ffcc75'
fig = plt.figure(figsize=(15,8.6), facecolor=ink)
fig.text(.04,.937,'NACRE    /    18 LANDINGS',color=gold,fontsize=14,weight='bold')
fig.text(.96,.937,'NORTH UP     •     RELIEF AT MEAN TIDE',ha='right',color=paper,fontsize=11)
knots=[(-125,'#0b2138'),(-45,'#154262'),(-15,'#196081'),(-3,'#238495'),(.07,'#56b6b7'),(.08,'#d5bb86'),(6,'#889e70'),(18,'#477b65'),(50,'#666656'),(85,'#a27660'),(135,'#edcda0'),(230,'#fff5db')]
z,c=zip(*knots)
rgb=np.stack([np.interp(H,z,v) for v in np.array([colors.to_rgb(x) for x in c]).T],axis=2)
light=colors.LightSource(azdeg=318,altdeg=43).hillshade(H,dx=2,dy=2)
rgb=np.clip(rgb*(.54+.74*light[...,None]),0,1)
for side,(x,y,span,length,title) in enumerate([(0,0,2048,500,'A    The island and outer sea'),(40,0,560,100,'B    Central plain and coast')]):
    left=.04+side*.47
    a=fig.add_axes([left,.113,.45,.45*15/8.6])
    a.imshow(rgb,extent=(-1025,1025,1025,-1025),interpolation='bilinear')
    a.set(xlim=(x-span/2,x+span/2),ylim=(y+span/2,y-span/2),xticks=[],yticks=[])
    for sp in a.spines.values(): sp.set_color('#82a09c')
    if not side:
        a.add_patch(Rectangle((-240,-280),560,560,edgecolor=gold,linewidth=1.6,fill=False))
        a.text(40,232,'B',ha='center',color=gold,fontsize=13,weight='bold',path_effects=[effects.withStroke(linewidth=3,foreground=ink)])
    for i,d in enumerate(sites,1):
        if (i<=12)!=bool(side): continue
        X,Z=d['x'],d['z']
        a.scatter(X,Z,s=490 if not side else 410,fc=gold if i==1 else ink,ec=paper,lw=1.3,zorder=4)
        a.text(X,Z,str(i),va='center',ha='center',weight='bold',fontsize=10.5,color=ink if i==1 else paper,zorder=5)
    # The scale follows the same coordinate system as the landing positions.
    start=x-span*.445
    h=y+span*.439
    a.plot([start,start+length],[h,h],color=paper,lw=2.4,path_effects=[effects.withStroke(linewidth=4,foreground=ink)])
    a.text(start,h-span*.023,str(length)+' m',color=paper,fontsize=11,path_effects=[effects.withStroke(linewidth=3,foreground=ink)])
    fig.text(left,.048,title,fontsize=15,color=paper)
fig.savefig('assets/atlas.png',dpi=125)
