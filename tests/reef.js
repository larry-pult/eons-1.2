// A two-by-two experiment at Gloaming. Same selection as U on the first
// frame. Compare the same patch across all branches, including the source.
land(2);
clock=0;
findBed();
const start = snapshot(), center = subject().c;
const patch = choir.filter(c => hypot(c.x-center.x,c.z-center.z) <= 12);
const baseline = patch.map(c => c.releases);
const timeline = [['links','pulse','seconds','released','glowing']];
const events = [['links','pulse','second','harp','east_m','south_m','source']];
console.log('Chosen harp',center.i,'in patch of',patch.length);
for (const links of [true,false]) for (const pluck of [false,true]) {
  restore(start);
  check(subject().c === center && ready(center), 'same eligible subject');
  if (!links) switchLinks();
  if (pluck) testPulse();
  clock=1;
  let fired=new Set();
  for (let n=0;n<=50;n++) {
    if (n) advance(.1);
    for (const [i,c] of patch.entries()) {
      if (c.releases === baseline[i] || fired.has(c.i)) continue;
      fired.add(c.i);
      const origin = c.wave===-2?'manual':c.wave===-1?'spontaneous':c.wave;
      events.push([+links,+pluck,n/10,c.i,(c.x-center.x).toFixed(3),(c.z-center.z).toFixed(3),origin]);
    }
    const [count,lit] = localCount(center);
    check(count === patch.length, 'same patch');
    timeline.push([+links,+pluck,n/10,fired.size,lit]);
    if (n%10===0) console.log(timeline.at(-1).join(' '));
  }
}
for (const [name,rows] of [['reef-series',timeline],['reef-events',events]]) {
  fs.writeFileSync('results/'+name+'.csv', rows.map(r=>r.join(',')).join('\n')+'\n');
}
