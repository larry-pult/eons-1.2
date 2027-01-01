// Camera notebook for the natural history edition. Each roll starts from a fresh landing.
const roll=process.env.ROLL;
function at(n){while(tickCount<n)advance(.1)}
function snap(name){
 draw();output(name);
 console.log(name, tickCount, cam.pos.map(x=>x.toFixed(3)).join(' '), cam.fov);
}
function point(v,az,el,d,f){lookToward(v,az,el,d);cam.fov=f}
function chase(n,offset,el,r,f,name){
 at(n);
 const j=landLife.all[24],w=landLife.all[22],d=dist2D(j,w);
 check(j.serial===11&&w.serial===9&&!w.dead,'Amber Run pair');
 if(n<110)check(landTarget(j)===w&&j.intent==='Stalking','target in stalk');
 console.log(n,j.intent,w.intent,d);
 point([(j.x+w.x)/2,(j.y+w.y)/2+(n===101?.91:.64),(j.z+w.z)/2],
  atan2(w.x-j.x,j.z-w.z)+offset,el,d*r+(n===101?2:3.1),f);
 snap(name)
}
if(roll==='land'){
 land(5);
 solar=.48;lightCycle();
 const o=landLife.great[2];
 point([o.x,o.y+2,o.z],3.15,.73,106,70);cam.pitch+=.252;snap('over-the-garden');
 land(6);chase(101,2.31,.183,.95,37,'stalking');
}
if(roll==='sky'){
 land(12);solar=2.69;lightCycle();
 for(let [n,id,a,h,d,f,dx,dy,name] of [[0,11,3.88,.16,119,43,.05,.02,'fault'],[218,7,3.33,.19,365,42,.08,-.05,'procession']]){
  at(n);let p=renderPose(flock[id]);
  point([p.x,p.y,p.z],a,h,d,f);cam.yaw+=dx;cam.pitch+=dy;
  snap(name);
  console.log('sun',dot(axes.l,sun));check(dot(axes.l,sun)<-.5,'sun behind lens')
 }
}
if(roll==='reef'){
 land(2);check(pulse(readyBed()),'one pluck at landing');
 for(const [n,name] of [[25,'night-garden'],[35,'foragers'],[45,'lantern-flight'],[52,'ebb']]){
  at(n);
  const group=flock.filter(p=>!p.giant&&p.bloom>=0&&p.lit>.34&&hypot(p.x-13,p.z-22)<26);
  const p=group.map(p=>[group.reduce((t,q)=>t+max(0,7-dist2D(p,q)),0),p]).sort((a,b)=>b[0]-a[0])[0][1];
  console.log(n,group.length,'lit nearby',p.id,p.x,p.z,'within 5m, sipped in last second',group.filter(q=>dist2D(q,p)<5&&simT-q.last<1).length);
  point([p.x,p.y-.03,p.z],2.13,.22,4.5,67);cam.pitch+=.046;exposureValue=1.15;
  snap(name)
 }
}
if(roll==='field'){
 land(6);chase(105,1.92,.36,.99,32,'approach');
 chase(114,1.94,.335,.92,32,'scatter');
 chase(123,1.44,.37,1.16,32,'pursuit');
 chase(136,1.44,.37,1.16,32,'breather');
 const w=landLife.all[17];check(w.serial===4,'same courier');
 for(let [n,name] of [[199,'fruit'],[204,'gather'],[219,'carry'],[232,'return'],[236,'delivered']]){
  at(n);let p=landPose(w);console.log(w.intent,w.cargo,w.trips);
  point([p.x,p.y+.29,p.z],p.a+1.22,.38,3.5,37);snap(name)
 }
 check(w.trips===1,'one delivery')
}
if(roll==='portraits'){
 land(6);
 for(let [i,b,r,dy,el,f,name] of [
  [14,.96,5.23,1,.22,42,'bellback'],[46,-1.21,5.23,.83,.22,42,'veiljack'],
  [1,-1.21,3.2,.78,.22,42,'pearl-thistle'],[0,.96,3.2,.49,.52,42,'brood-loom'],
  [17,1.04,3.8,null,.215,40,'wicktail']]){
  const o=landLife.all[i],a=o.a+b;
  solar=cos(a)<0?2.48:.64;lightCycle();
  point([o.x,dy===null?landPose(o).y+.13*o.s:o.y+dy*o.s,o.z],a,el,r*o.s,f);snap(name)
 }
 land(8);let o=landLife.great[1];point(greatFocus(o),o.a+1.22,.155,8.1*o.s,43);snap('grove-strider');
}
if(roll==='places'){
 for(let [i,name] of [[1,'saltstrand'],[3,'vermilion'],[4,'occultation'],[7,'lantern-bank'],[9,'sound'],[10,'spires'],[11,'crownwood'],[13,'divide'],[14,'keys'],[15,'gate'],[17,'beyond']]){
  land(i);snap(name)
 }
 land(1);let o=forests[3];solar=.66;lightCycle();
 point([o.x,o.y+3.3*o.s,o.z],.13,.17,9*o.s,47);snap('saffron-fan')
}
if(roll==='water'){
 land(9);solar=-.231;lightCycle();
 for(let n of [0,16,35,54,75,98,125]){
  at(n);let o=landLife.great[15];console.log(n,o.intent,ribbon(o,0)[1]-sea);
  snap('sound-'+n)
 }
 land(2);let orig=cam.pos.slice();
 for(let p of [-PI/2,PI/2])for(let s of [.66,-.21]){
  phase=p;solar=s;lightCycle();resetBeds();
  cam.pos=orig.slice();cam.pos[1]=3.12;cam.pitch=-.239;
  snap((p<0?'low':'high')+(s>0?'-day':'-night'))
 }
}
if(roll==='small'){
 land(6);
 function detail(m,i,dy,d,el,f,mode,name){
  let tmp=[];
  for(let k=0;k<m.list.length;k+=8){let a=m.list.slice(k,k+8);if(a[3]>.02)tmp.push(a)}
  tmp.sort((a,b)=>mode===1?b[5]-a[5]||b[3]-a[3]:mode===2?hypot(a[0]-10,a[2]-19)-hypot(b[0]-10,b[2]-19):b[3]-a[3]);
  let [x,y,z,s,a]=tmp[i];point([x,y+dy*s,z],a+1,el,d*s,f);snap(name)
 }
 function nearPlain(){cam.pos=[58,9,-77];submitGround()}
 nearPlain();let [x,y,z,s,a]=glider.list.slice(48,56);point([x,y,z],a+.84,.38,3.73,12);snap('glider');
 nearPlain();detail(skipper,0,.08,4,.42,24,0,'skipper');
 nearPlain();detail(windCups,2,.65,5.4,.23,25,1,'windcups');
 detail(rockCups,1,.41,3.9,.23,34,0,'ledge');
 land(2);solar=.59;phase=-1.56;lightCycle();detail(polyps,1,.23,3.7,.41,31,2,'polyps');
 land(6);at(340);cam.pos=[118,7,-14];submitGround();
 [x,y,z,s,a]=scarab.list.slice(16,24);point([x,y+.033,z],a+1.13,.72,1.25,24);snap('scarab');
}
if(roll==='air'){
 land(6);
 for(let [id,n,name] of [[1,0,'formation'],[12,31,'banking']]){
  at(n);let p=flock.find(q=>q.flight===id);
  point([p.x,p.y,p.z],p.heading+1.08,.22,10.5,43);snap(name)
 }
 land(6);cam.pos=[58,9,-77];populateNear();
 let blades=[floret,brush,turf,oats].map(o=>o.list.slice());
 for(let [i,name] of ['star-grass','brush','turf','oats'].entries()){
  let g=blades[i],near=[];
  for(let k=0;k<g.length;k+=8)if(hypot(g[k]-58,g[k+2]+77)<90)near.push(g.slice(k,k+8));
  near.sort((a,b)=>b[3]-a[3]);let [x,y,z,s]=near[i===3?1:0];
  point([x,y+.31*s,z],.11,.43,2.5*s,36);snap(name)
 }
 cam.pos=[58,9,-77];submitGround();
 let wc=windCups.list,tmp=[];
 for(let k=0;k<wc.length;k+=8)tmp.push(wc.slice(k,k+8));
 tmp.sort((a,b)=>b[5]-a[5]||b[3]-a[3]);
 let [x,y,z,s,a]=tmp[2];
 for(let [d,name] of [[5,'open'],[2.5,'fold'],[1.48,'closed']]){
  point([x,y+.55*s,z],a+1,.46,d,2*Math.atan(1/d)/rad);snap(name)
 }
}
if(roll==='leaves'){
 land(3);populateNear();
 for(let [id,g] of [curl.list.slice(),rosette.list.slice()].entries()){
  let near=[];for(let k=0;k<g.length;k+=8)near.push(g.slice(k,k+8));
  near.sort((a,b)=>b[3]-a[3]);
  let [x,y,z,s]=near[id?5:1];
  point([x,y+.32*s,z],.41,1.17,2.8*s,35);snap(id?'rosette':'curl')
 }
}
if(roll==='margin'){
 land(6);chase(131,1.44,.37,1.16,32,'closest')
}
