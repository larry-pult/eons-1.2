"""Regenerate the figures using committed CSV files. Requires Matplotlib and NumPy."""
from pathlib import Path
import csv
import numpy as np
import matplotlib as mpl
mpl.use('Agg')
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parent
bg, ink, light, mint, orange = '#0c1b26','#f5eed9','#abc1c9','#63dfd0','#ffb665'
plt.rcParams.update({'figure.facecolor':bg,'axes.facecolor':bg,'axes.edgecolor':light,
    'axes.labelcolor':ink,'text.color':ink,'xtick.color':light,'ytick.color':light,
    'font.size':12,'axes.spines.top':False,'axes.spines.right':False,'axes.spines.left':False,
    'axes.spines.bottom':False,'axes.titleweight':'bold','axes.titlepad':14})

data = ROOT/'wicktails'/'data'
def read(name):
    a=np.array([np.loadtxt(data/f'{name}-{i}.csv',skiprows=1,delimiter=',',dtype=int) for i in range(6)])
    assert a.shape==(6,115,29)
    assert np.all(a[:,:,2] == a[:,:,3]+a[:,:,5:].sum(2))
    assert np.all(a[:,:,4] == (a[:,:,5:]==0).sum(2))
    return a

shade,day=read('shade'),read('day')
assert np.array_equal(day[:,:39],shade[:,:39])
t=day[0,:,1]
for i in (0,38,76,114):
    print(t[i], 'day and shade means for total, in transit, empty', *(a[:,i,2:5].mean(0) for a in [day,shade]))
u,v=shade[:,76,5:],shade[:,114,5:]
for desc,mask in [('occupied twice',(u*v)>0),('lost',(u>0)&(v==0)),('gained',(u==0)&(v>0)),('empty twice',(u+v)==0)]:
    print(desc, mask.sum(), 'pairs, change in residents', (v-u)[mask].sum())
print('change in travellers', (shade[:,114,3]-shade[:,76,3]).sum())
fig,axes=plt.subplots(1,2,figsize=(13.2,4.7))
fig.subplots_adjust(left=.065,right=.971,top=.75,bottom=.18,wspace=.19)
fig.text(.06,.905,'WICKTAILS     /     SIX PAIRED STARTS',color=light,weight='bold')
fig.text(.63,.906,'Ordinary daylight',color=mint,weight='bold')
fig.text(.795,.906,'One tide of shade',color=orange,weight='bold')
for ax,col,title in zip(axes,[2,4],['Animals across the island','Districts without residents']):
    ax.axvspan(228,456,color=orange,alpha=.12,lw=0)
    for a,c in [(day,mint),(shade,orange)]:
        x=a[:,:,col]
        ax.fill_between(t,x.min(0),x.max(0),color=c,alpha=.13,lw=0)
        ax.plot(t,x.mean(0),color=c,lw=2.5)
        ax.scatter(t[::38],x.mean(0)[::38],s=48,color=c,edgecolor=bg,zorder=8)
    ax.grid(axis='y',color=light,alpha=.17)
    ax.set_xlim(-9,693)
    ax.set_ylim((-5,230) if col==2 else (-.6,24))
    ax.set_yticks([0,50,100,150,200] if col==2 else [0,6,12,18,24])
    ax.set_xticks([0,228,456,684])
    ax.tick_params(length=0,pad=7)
    ax.set_xlabel('Simulated seconds',labelpad=8)
    ax.set_title(title,loc='left',fontsize=16)
fig.savefig(ROOT/'wicktails'/'counts.png',dpi=142)

with open(ROOT/'reef'/'data'/'reef-events.csv') as f:
    rows={row['harp']:row for row in csv.DictReader(f) if row['links']=='1' and row['pulse']=='1'}
fig,ax=plt.subplots(figsize=(11,6.4))
fig.subplots_adjust(left=.08,right=.95,bottom=.16,top=.86)
ax.set_aspect('equal')
ax.set_xlim(-8.3,2.55)
ax.set_ylim(-2.23,5.21)
ax.set_xticks(np.arange(-8,3,2))
ax.set_yticks(np.arange(-2,6,2))
ax.set_xlabel('East of the selected harp (m)')
ax.set_ylabel('North (m)')
ax.grid(color=ink,alpha=.12)
ax.tick_params(length=0,pad=6)
def point(row): return float(row['east_m']),-float(row['south_m'])
for k,row in rows.items():
    x,y=point(row)
    if row['source'] in rows:
        ax.annotate('',xy=(x,y),xytext=point(rows[row['source']]),arrowprops=dict(
           arrowstyle='-|>',lw=1.7,shrinkA=17,shrinkB=18,color=light,mutation_scale=13))
    col=mint if k!='128' else orange
    ax.scatter(x,y,s=950,color=col,edgecolor=bg,lw=1.5,zorder=5)
    ax.text(x,y,'%.1f'%float(row['second']),va='center',ha='center',fontsize=10.8,color=bg,weight='bold',zorder=6)
ax.set_title('Gloaming    /    Seconds after one pulse',fontsize=16,loc='left')
fig.savefig(ROOT/'reef'/'wave.png',dpi=145)
