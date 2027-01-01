land(6);for(let j=0;j<38;j++)advance(.1);
const pick=(n)=>landLife.all.find(o=>o.mobile&&o.serial===n);
const area=pick(71).area,snap=snapshot();
let config={};
for(let k of [0,1]){
 restore(snap,false);if(k)alarmCall(landLife.dens[area]);config[k]=snapshot()
}
for(let mode of ['base','alarm','only62','except62','only69','except69','swapRngInControl','swapRngInAlarm']){
 let useAlarm=['alarm','except62','except69','swapRngInAlarm'].includes(mode);
 restore(config[+useAlarm],false);
 let d=landLife.dens[area],other=config[+!useAlarm].landLife;
 let z=mode.endsWith('62')?62:mode.endsWith('69')?69:0;
 if(z)landLife.all[pick(z).id]=JSON.parse(JSON.stringify(other.all[pick(z).id]));
 if(mode.includes('Rng'))d.seed=other.dens[area].seed;
 let predator=pick(71),prey=pick(69),bell=pick(62),record=[];
 let details;
 for(let j=0;j<=600;j++){
   record.push([tickCount,...[predator,prey,bell,pick(64)].map(o=>[o.x,o.z,o.a,o.intent,o.dead,o.hide])]);
   if(j===2){
    details=[bell.x,bell.z,prey.a,predator.x,predator.z];
   }
   if(j===3) {
    let r=1.19*predator.s+.32*prey.s;
    let dist=hypot(prey.x-details[3],prey.z-details[4]);
    console.log(mode,'reach',r,'dist',dist,'miss',dist-r,'hunter and victim state',predator.intent,prey.intent,'bellback pos',details[0],details[1]);
   }
   if(j===14)console.log(mode,prey.intent);
   if(j<600)advance(.1)
 }
 console.log(mode,'kills by 71',landLife.all.filter(o=>o.lastMeal===71).map(o=>[o.type,o.serial,+o.until.toFixed(1)]),'animal 69',prey.intent,prey.trips,'births',d.births,'activity',d.active);
 fs.writeFileSync(mode+'.json',JSON.stringify(record))
}
