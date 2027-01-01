// Replay without taking photographs. Values below are simulation states, not pixel measurements.
const lines=['site,tick,subject,state,measurement,value'];
function row(site,subject,state,measurement,value){
 lines.push([site,tickCount,subject,state,measurement,value].join(','))
}
land(6);
const animal=serial=>landLife.all.find(o=>o.serial===serial);
const j=animal(11),w=animal(9),courier=animal(4);
for(let n=1;n<=236;n++){
 advance(.1);
 if(n>=101&&n<=136){
  const d=dist2D(j,w);
  row('Amber Run','Veiljack 11',j.intent,'gap_to_Wicktail_9_m',d.toFixed(3));
  row('Amber Run','Wicktail 9',w.intent,'alive',+!w.dead);
  if(n===101){check(landTarget(j)===w,'target');console.log('pack',landLife.all.filter(o=>o.type==='wick'&&!o.dead&&!o.hide&&dist2D(w,o)<4.4).map(o=>o.serial))}
  if(n===132)check(d<2&&j.intent==='Catching breath'&&w.intent==='Fleeing','pursuit over');
  if(n===136)check(!w.dead&&d>3.4,'separation growing')
 }
 if(n>=199){
  row('Amber Run','Wicktail 4',courier.intent,'cargo_code',courier.cargo);
  row('Amber Run','Wicktail 4',courier.intent,'trips',courier.trips);
  if(n===201)check(courier.cargo===1,'pulp pickup');
  if(n===234)check(courier.cargo===0&&courier.trips===1,'arrival')
 }
}
land(2);const origin=readyBed();check(pulse(origin),'pluck');
for(let n=1;n<=52;n++){
 advance(.1);
 if(![25,35,45,52].includes(n))continue;
 const g=flock.filter(p=>!p.giant&&p.bloom>=0&&p.lit>.34&&hypot(p.x-13,p.z-22)<26);
 const centre=g.map(p=>[g.reduce((t,q)=>t+max(0,7-dist2D(p,q)),0),p]).sort((a,b)=>b[0]-a[0])[0][1];
 const eaters=g.filter(q=>dist2D(q,centre)<5&&simT-q.last<1);
 check(eaters.every(p=>p.recent.length&&p.recent[0][1]===p.last),'actual sip');
 check(eaters.length===({25:7,35:9,45:6,52:8})[n],'feeding count');
 row('Gloaming','flier index '+centre.id,'feeding patch','recent_feeders',eaters.length);
 row('Gloaming','flier index '+centre.id,'feeding patch','distance_from_pluck_m',dist2D(centre,origin).toFixed(2))
}
land(9);solar=-.231;lightCycle();
const o=landLife.great[15];
for(let n=0;n<=125;n++){
 if(n)advance(.1);
 if([0,16,35,54,75,98,125].includes(n))row('Opal Sound','Tideweaver site 0',o.intent,'head_above_water_m',(ribbon(o,0)[1]-sea).toFixed(2))
}
fs.writeFileSync('results/observations.csv',lines.join('\n')+'\n');
