land(6);
let used=new Set([0]);
for(let n=0;n<districts.length;n++)for(let [a,b] of passages){
 if(used.has(a))used.add(b);if(used.has(b))used.add(a)
}
check(used.size===districts.length,'connected ground passages');
let minimum=min(...terrainCache.map(d=>d.pads.length));
console.log(used.size,'districts,',passages.length,'connections, least walkable cells',minimum);
check(minimum>400,'usable habitat')
let calls=[],answers=[],stops=Array(15).fill(0),longest=0,peak=0,clear=1e9;
audible=true;audioSys={clear(){},call(o,tag){
 if(tag==='sail')(o.leader>=0?answers:calls).push([o.id,+simT.toFixed(2)])
}};
for(let t=1;t<=2280;t++){
 advance(.1);
 for(let p of flock){
  if(!p.giant)break;
  for(let u of [-4.18,-2.7,0,2.7,4.18]){
   let x=p.x+u*p.size*cos(p.heading),z=p.z+u*p.size*sin(p.heading);
   let d=p.y-ground(x,z)-p.size*(.58+abs(u)*(.22+abs(p.roll)));
   clear=min(clear,d)
  }
 }
 for(let o of landLife.great){
  if(o.type==='weaver')continue;
  stops[o.id]=o.speed<.05?stops[o.id]+1:0;longest=max(longest,stops[o.id]);
 }
 for(let o of landLife.all)if(o.mobile&&!o.dead&&!o.journey)peak=max(peak,o.y)
}
console.log('Ground residents, peak elevation',peak.toFixed(2),'m. Longest dinosaur rest',longest/10,'s.');
console.log('Dinosaur distances',landLife.great.slice(0,15).map(v=>round(v.travelled)).join(', '));
console.log('Minimum estimated wing margin above ground (sampled, excludes rock meshes)',clear.toFixed(2));
console.log('Calls [id,seconds]',JSON.stringify(calls),'calf replies',JSON.stringify(answers));
check(landLife.great.slice(0,15).every(v=>v.travelled>100),'roaming dinosaurs');
check(clear>0,'estimated wing edge clearance');
check(peak<=16.51,'pasture elevation');
check(calls.length&&calls.length<=4&&calls.every((q,j)=>!j||q[1]-calls[j-1][1]>72.9),'spaced songs');
