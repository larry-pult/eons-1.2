// Pure state tests on the same code as the published build. No browser input.
const signature=()=>JSON.stringify([landLife,flock,choir.map(c=>memoryFields.map(k=>c[k])),solar,phase,tickCount]);
check(!travel&&landing===0,'new landing');
check(sites.length===18&&landLife.dens.length===24,'world sites and ecology');
check(flock.filter(o=>o.flight!=null).length===179&&flock.filter(o=>o.giant).length===16,'small flocks and families');
for(let [name,,x,z,h] of sites)check(abs(x)<1016&&abs(z)<1016&&Number.isFinite(ground(x,z)+h),'map entry '+name);
const prior=flock.map(v=>[v.x,v.z]),distance=flock.map(()=>0);
for(let s=0;s<230;s++){
 for(let i=0;i<10;i++)advance(.1);
 for(let p of flock){
  let [x,z]=prior[p.id];
  distance[p.id]+=hypot(x-p.x,z-p.z);prior[p.id]=[p.x,p.z];
  if(!Number.isFinite(p.x+p.y+p.z+p.heading)||max(abs(p.x),abs(p.z))>1016)throw Error('flight '+p.id)
 }
}
console.log('Approach at the title, simulated seconds',simT,'route distance by sailer',distance.slice(0,16).map(round));
land(6);for(let i=0;i<215;i++)advance(.1);
let event=rollBack.events.find(e=>e.category==='Hunts'&&e.start>0);
check(!!event,'hunt available');
let orig=signature(),old=snapshot(),end=tickCount;
rewindEncounter(rollBack.events.indexOf(event));
check(lock&&subject().serial===event.serial,'individual recalled');
clock=1;while(tickCount<end)advance(.1);
check(signature()===orig,'unassisted replay matches');
goLive();check(signature()===orig&&JSON.stringify(snapshot())===JSON.stringify(old),'state restored');
console.log('Replay restored',event.msg,denNames[event.area]);
let points=flock.map(v=>[v.x,v.z]),paths=flock.map(()=>0);
let lows=currents.map(()=>Infinity);
let jams=flock.map(()=>0),remaining=flock.map(()=>0);
for(let s=0;s<228;s++){
 for(let i=0;i<10;i++)advance(.1);
 for(let v of landLife.great.slice(15)){
  for(let j=-1;j<=9;j++){
   let [x,y,z]=ribbon(v,j);
   lows[v.site]=min(lows[v.site],y-ground(x,z));
  }
 }
 for(let p of flock){
  let [x,z]=points[p.id],ds=hypot(x-p.x,z-p.z);
  paths[p.id]+=ds;points[p.id]=[p.x,p.z];
  remaining[p.id]=ds<.6?remaining[p.id]+1:0;jams[p.id]=max(jams[p.id],remaining[p.id]);
  if(!Number.isFinite(p.x+p.y+p.z+p.heading)||max(abs(p.x),abs(p.z))>1016)throw Error('flight '+p.id)
 }
}
console.log('Sailers, horizontal distance in 228 seconds',paths.slice(0,16).map(round));
console.log('Longest low speed interval per Sailer',jams.slice(0,16));
console.log('Shortest path among new needlewings',round(min(...paths.slice(-179))),'m');
console.log('Lowest sampled clearance under serpent spines in metres',lows.map(a=>+a.toFixed(2)));
check(min(...lows)>6,'submerged clearance');
check(min(...paths.slice(0,16))>120,'continuous sailer flight');
check(min(...paths.slice(-179))>90,'needlewing flocks are mobile');
