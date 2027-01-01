land(6);for(let i=0;i<34;i++)advance(.1);
const pick=(n)=>landLife.all.find(o=>o.mobile&&o.serial===n);
const region=pick(71).area;
console.log('jack region',region,denNames[region]);inspect(pick(71),true,true);clock=0;let saveScene=snapshot();
for(let when of [-1,38,40,41,37,39,36,35,34]){
 restore(saveScene);clock=1;
 let seq=[],last=null,preyFocus=pick(69),predator=pick(71);
 let report=()=>{let t=landTarget(predator),state=predator.intent+':'+(t?.serial||'-');if(state!==last) seq.push([+simT.toFixed(1),state]);last=state;};
 for(let i=34;i<638;i++){
  if(when===i)biomeAction('alarm');
  advance(.1);report();
  if((when<0||when===38)&&(i<46||i%10===0&&i<79))console.log('attack',when,tickCount,Math.round(100*dist2D(predator,preyFocus))/100, Math.round(100*dist2D(preyFocus,landLife.all[landLife.dens[region].nest]))/100,preyFocus.intent,preyFocus.alarm.toFixed(1),predator.intent,preyFocus.cargo)
 }
 let victims=landLife.all.filter(o=>o.lastMeal===71).map(o=>[o.type,o.serial,+o.until.toFixed(1)]);
 console.log('alarm at tick',when,'kills',JSON.stringify(victims),'victim #69',preyFocus.intent,preyFocus.trips,'district',landLife.dens[region].kills,landLife.dens[region].births,landLife.dens[region].active,'island',JSON.stringify(landLife.tally.killed),'path',JSON.stringify(seq.filter(e=>!e[1].startsWith('Patrolling')).slice(0,14)));
}
