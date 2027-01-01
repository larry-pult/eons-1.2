"""Check the census and summarize the actual simulation logs, using only Python 3."""
from pathlib import Path
import json, statistics as stats
root=Path(__file__).resolve().parents[1]
def samples(path):
    rows={}; tallies=[]; giants=[]; local=[]
    for ln in path.read_text().splitlines():
        a=ln.split()
        if ln.startswith(path.stem+' '):
            n=int(a[2]); seed=int(a[1])
            rows.setdefault(n,{})[seed]=list(map(int,a[3:18]))
        if ln.startswith('TALLY'):tallies.append(json.loads(a[1]))
        if ln.startswith('RANGE'):giants.append(json.loads(a[1]))
        if ln.startswith('LOCAL'):local.append(json.loads(a[1]))
    return rows,tallies,giants,local
def stat(v):
    return f'{stats.mean(v):.1f} [{min(v)}–{max(v)}]'
def summarize(path):
    rows,tallies,giants,local=samples(path)
    done=len(tallies)
    assert done>0 and len(giants)==len(local)==done and path.read_text().rstrip().endswith('checks OK'),path
    assert all(len(group)==done for group in rows.values())
    print(path.stem, done, 'complete,',max(rows)//228,'tides')
    for s,v in sorted(rows.items()):
        print(f'  {s:4d}s   ',*(stat([a[i] for a in v.values()]) for i in range(3)),' empty wicktail sites',stat([a[7] for a in v.values()]))
    assert min(min(a[:3]) for group in rows.values() for a in group.values())>0
    for i,k in enumerate(['bell','wick','jack']):
        events=[sum(t[why][k] for t in tallies) for why in ['born','killed','old','starved','moved']]
        print(' ',k,'births, kills suffered, old age, starvation, arrivals',*events)
        assert sum(a[i] for a in rows[max(rows)].values())==sum(a[i] for a in rows[0].values())+events[0]-sum(events[1:4])
    kills=sum(sum(a['killed'].values())-a['maw'] for a in tallies)
    lost=sum(a['failed'] for a in tallies)
    strikes=sum(a['maw'] for a in tallies)
    failed=sum(a['mawMiss'] for a in tallies)
    print('  Veiljack kills, failed pursuits',kills,lost)
    print('  Ridgejaw kills, failed lunges',strikes,failed)
    print('  Lowest individual distance travelled (m) for each giant species',*(min(q[j][0] for q in giants for j in r) for r in [range(10),range(10,15),range(15,21)]))
    print('  Scavenging events',sum(a['scavenged'] for a in tallies),'reoccupied wicktail sites',sum(a['settled'] for a in tallies))
    print(' ',path.read_text().splitlines()[-1])
if __name__=='__main__':
    print('Living animals including migrants. Mean [min–max] across seeds. Order is Bellback, Wicktail, Veiljack.')
    for series in ('trials','long'):
        print('\n'+series.upper())
        for p in sorted((root/series).glob('*.log')):summarize(p)
