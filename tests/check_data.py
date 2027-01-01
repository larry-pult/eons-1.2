"""Check the published CSV evidence. Pass results to check a fresh run."""
import csv
import sys
from pathlib import Path

base = Path(__file__).resolve().parents[1] / 'research'
fresh = Path(sys.argv[1]) if len(sys.argv) > 1 else None

def rows(study, name):
    path = base / study / 'data' / (name+'.csv')
    with path.open(encoding='utf-8') as file:
        expected = list(csv.reader(file))
    if fresh:
        with (fresh / path.name).open(encoding='utf-8') as file:
            actual = list(csv.reader(file))
        assert actual == expected, f'{path.name} differs from published run'
    return expected[1:]

def census(condition, seed):
    records = rows('wicktails',f'{condition}-{seed}')
    data = [list(map(int,row)) for row in records]
    assert len(data) == 115
    for i,row in enumerate(data):
        k,t,total,travelling,empty,*districts = row
        assert k==seed and t==6*i and len(districts)==24
        assert total == travelling + sum(districts)
        assert empty == districts.count(0)
    return data

day=[census('day',i) for i in range(6)]
shade=[census('shade',i) for i in range(6)]
assert all(a[:39]==b[:39] for a,b in zip(day,shade))
assert all(a[-1][4]>a[76][4] for a in shade)
assert sum(a[-1][2]>a[76][2] for a in shade)==5
for i in (0,38,76,114):
    print(i*6,'s   mean total, travellers, empty districts')
    for name,runs in [('day',day),('shade',shade)]:
        print(name,*(round(sum(a[i][col] for a in runs)/6,2) for col in (2,3,4)))
groups={}
for a in shade:
    for u,v in zip(a[76][5:],a[-1][5:]):
        key=(u>0,v>0)
        n,change=groups.get(key,(0,0))
        groups[key]=(n+1,change+v-u)
assert groups=={(True,True):(69,121),(True,False):(36,-63),(False,True):(5,10),(False,False):(34,0)}
assert sum(a[-1][3]-a[76][3] for a in shade)==-7
print('occupancy before and after, pairs and resident change',groups)
series=rows('reef','reef-series')
events=rows('reef','reef-events')
assert len(series)==204
for l,p,total in [('1','0',0),('1','1',11),('0','0',0),('0','1',1)]:
    releases=[r for r in events if r[:2]==[l,p]]
    assert len(releases)==len(set(r[3] for r in releases))==total
    window=[r for r in series if r[:2]==[l,p]]
    assert len(window)==51
    for i,r in enumerate(window):
        assert float(r[2])==i/10
        assert int(r[3])==sum(float(e[2])<=i/10 for e in releases)
    print('links',l,'pulse',p,'releases',total)
print('CSV evidence verified')
