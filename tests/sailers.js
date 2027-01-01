// Four runs of one daylight tide. No changes to index.html.
// The controlled run controls the random stream as it passes from the Crown
// Sailers to smaller fliers. This intervention is diagnostic only.
const originalStep = stepFlight;
const tape = [], sample = [];
const projection = () => [
  flySeed,
  flock.find(p=>!p.giant).think,
  flock.reduce((n,p)=>n+p.bites,0),
  choir.reduce((n,c)=>n+c.nectar,0),
  landLife.all.reduce((n,o)=>n+(o.mobile&&!o.dead&&o.type==='wick'?o.x:0),0),
  landLife.all.filter(o=>o.mobile&&!o.dead&&o.type==='wick').length
];
const labels=['random state','first small flier decision timer','total sips by small fliers','sum of harp nectar','sum of live Wicktail x positions','living Wicktails'];
function branch(kind) {
  land(6);
  solar=.38; freezeLight=true; lightCycle(); resetBeds(); seedFlight(); resetLand(0);
  const cut=flock.findIndex(p=>!p.giant);
  check(cut===16 && flock.slice(cut).every(p=>!p.giant),'all sailers step first');
  if (kind!=='current') {
    for (const [fromX,fromZ,x,y,z] of [[-203,-157,-50,32,-81],[-80,-43,-130,74,36]]) {
      const p=flock.find(q=>q.giant&&q.x===fromX&&q.z===fromZ);
      check(p && p.leader<0 && !flock.some(q=>q.leader===p.id),'single adult');
      p.x=p.hx=x; p.z=p.hz=z;
      p.y=max(y,ground(x,z)+p.size*3.46);
      p.goal=[x,p.y,z];
      if(kind==='old headings') p.heading=x===-50?1.16:-2.36;
    }
  }
  stepFlight=function(p,dt) {
    if (p===flock[cut]) {
      if (kind==='current') tape[tickCount]=flySeed;
      if (kind==='controlled') flySeed=tape[tickCount];
    }
    return originalStep(p,dt);
  };
  const seen=new Set();
  for(let i=0;i<=2280;i++) {
    if(i) advance(.1);
    const row = projection();
    if (kind==='current') sample.push(row);
    else row.forEach((v,j)=>{
      if(v===sample[i][j]||seen.has(j))return;
      seen.add(j);
      console.log(kind,'first difference at',i/10,'s',labels[j],sample[i][j],'vs',v);
    });
  }
  stepFlight=originalStep;
  console.log(kind,'Wicktails at 228 s',projection().at(-1));
  if(kind==='controlled') check(!seen.size,'monitored values match through one tide');
  return {
    land: JSON.stringify(landLife),
    reef: JSON.stringify(choir.map(c=>memoryFields.map(k=>c[k]))),
    foragers: JSON.stringify(flock.filter(p=>!p.giant && p.flight==null)),
    formation: JSON.stringify(flock.filter(p=>p.flight!=null))
  };
}
const original=branch('current');
const moved=branch('relocated');
const matched=branch('controlled');
for(const part of Object.keys(original)) {
  console.log('Final match with current',part,'relocated',original[part]===moved[part],'controlled',original[part]===matched[part]);
  check(original[part]!==moved[part],'relocation changes '+part);
  // Formation fliers also scatter in the presence of giants in sweepAir().
  check((original[part]===matched[part])===(part!=='formation'),'controlled comparison '+part);
}
branch('old headings');
