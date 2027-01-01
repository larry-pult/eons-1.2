// Compare serialized simulation states with sound notifications enabled and disabled.
// The observer records events and reads terrain, and cannot mutate a source.
function trial(withSound){
 let events={},views=0;
 audible=withSound;
 audioSys=withSound?{clear(){},call(o,tag){
   if(hypot(o.x-cam.pos[0],o.y-cam.pos[1],o.z-cam.pos[2])<(tag==='sail'?1260:100))events[tag]=(events[tag]||0)+1
 },update(){earshot();views++}}:null;
 let history=[];
 for(let id of [12,2,6,9]){
  land(id);
  for(let j=0;j<320;j++){advance(.1);windSound()}
  history.push(JSON.stringify([flock,landLife,choir.map(c=>memoryFields.map(k=>c[k])),tickCount,flySeed,sea]))
 }
 if(withSound){
  console.log('Nearby event candidates',JSON.stringify(events));
  check(events.sail>=2&&events.rumble>0&&events.bellow>0&&events.harp>0&&events.wake>0&&events.hoof>0&&events.startle>0,'animal and reef sounds triggered');
  check(views===1280,'terrain sampled')
 }
 return history
}
let silentHistory=trial(false),listeningHistory=trial(true);
for(let j=0;j<4;j++)check(silentHistory[j]===listeningHistory[j],'sound has no effect on the simulation at site '+j);
console.log('Flight, land and reef states match in all four locations.');
