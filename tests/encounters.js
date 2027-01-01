// Pair of runs to measure the response visible to a player standing in an orchard.
// Each observation is a prey animal at a tenth-second tick, not a distinct encounter.
land(6);
let near=0,asleep=0,active=0,still=0,waiting=0,tooClose=0,alarmed=0,rooted=0,continuous=new Map(),worst=0;
for(let stepNo=1;stepNo<=2280;stepNo++){
 advance(.1);
 let dens=landLife.dens,all=landLife.all,maws=landLife.great.filter(v=>v.type==='maw');
 if(stepNo<130&&stepNo%10===0){
  let jaw=maws[0],d=dens[0];let bell=d.walkers.map(i=>all[i]).filter(o=>o.type==='bell'&&!o.dead);
  console.log(stepNo/10,jaw.intent,jaw.kills,jaw.misses,bell.map(o=>[o.serial,round(dist2D(o,jaw)),o.intent].join('-')).join(' '))
 }
 for(let d of dens){
  let group=d.walkers.map(i=>all[i]).filter(v=>!v.dead&&!v.journey&&v.age>2&&v.hide<=0);
  let threats=group.filter(v=>v.type==='jack'&&v.age>=49).concat(maws);
  for(let v of group){
   if(v.type==='jack')continue;
   let closest=Infinity,stalking=false;
   for(let p of threats){
    let r=dist2D(v,p);if(r>= (p.great?7:4)||abs(v.y-p.y)>3)continue;
    closest=min(r/(p.great?7:4),closest);
    if(p.great?p.watch>=0||p.lunge>0:p.stalk)stalking=true
   }
   let immobile=v.speed<.25&&v.alarm<=0&&!v.alert;
   if(closest<1){
    near++;if(immobile)asleep++;
    if(closest<.625){tooClose++;if(immobile)rooted++}
    if(stalking){
     active++;if(immobile)still++;
     if(v.alarm>0)alarmed++;
     if(v.speed<.25)waiting++
    }
   }
   let n=stalking&&immobile?(continuous.get(v.serial)||0)+1:0;continuous.set(v.serial,n);worst=max(worst,n)
  }
 }
}
console.log(JSON.stringify({near,asleep,active,still,waiting,alarmed,worst,tooClose,rooted}));
check(active>0,'close encounters sampled')
