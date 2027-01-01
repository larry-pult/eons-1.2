land(6);advance(.45);
const saved=JSON.stringify(snapshot());
watch();
let seen=new Set(),duration=sequence[sequence.length-1][0];
for(let j=1;j<=Math.round(duration*10);j++){
 advance(.1);
 if(watching){
  if(!seen.has(shot)){
   console.log('Preview',shot,sites[landing][0]);
   seen.add(shot)
  }
  check(cam.pos.every(Number.isFinite)&&Number.isFinite(cam.yaw+cam.pitch+cam.fov),'legal camera');
  if(process.env.SHOTS&&[22,59,111,151,180,230,273,311,346,386,453].includes(j)){
   draw();output('cut'+String(j).padStart(3,'0'))
  }
 }
}
check(!watching&&seen.size===8,'eight shots complete');
check(JSON.stringify(snapshot())===saved,'automatically restored field');
watch();advance(.25);endWatch();
check(JSON.stringify(snapshot())===saved,'restored after cancelling preview')
