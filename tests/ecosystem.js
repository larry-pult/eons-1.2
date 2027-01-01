const scenario=process.env.SCENARIO||'sunset',period=+(process.env.DURATION||912),batch=+(process.env.BATCH||1),seed=+(process.env.SEED||0),interval=+(process.env.INTERVAL||76);
const detailed=process.env.VERBOSE==='yes';
for(let run=0;run<batch;run++){
 let started=Date.now(),variant=seed+run;
 land(6);solar=scenario==='night'?-.2:.38;
 if(scenario==='twilight')solar=.054;
 freezeLight=scenario!=='sunset';
 if(variant)phase=(phase+variant*.874535)%TAU;
 lightCycle();resetBeds();seedFlight();resetLand(variant);
 const dens=landLife.dens,all=landLife.all,tl=landLife.tally;
 const giants=landLife.great;
 if(process.env.NO_BITE)for(let o of giants)if(o.type==='maw')o.cooldown=1e9;
 const giantsAtStart=giants.map(o=>[o.type,o.s]);
 check(['strider','maw','weaver'].every((k,i)=>giants.filter(o=>o.type===k).length===[10,5,6][i]),'giant count');
 function inspectWorld(s){
  let gs=landLife.great;check(gs.every(o=>Number.isFinite(o.x+o.y+o.z+o.a)),"giant pose");
  check(gs.length===21&&gs.every((o,i)=>!o.dead&&o.type===giantsAtStart[i][0]&&o.s===giantsAtStart[i][1]),'constant giants');
  check(gs.filter(o=>o.type==='maw').reduce((n,o)=>n+o.kills,0)===tl.maw&&tl.maw<=tl.killed.bell,'ridgejaw accounting');
  check(flock.filter(o=>o.giant).length===16&&flock.every(o=>Number.isFinite(o.x+o.y+o.z+o.heading)),'flyers');
  let counts={bell:0,wick:0,jack:0},young={bell:0,wick:0,jack:0},out=0,water=0;
  for(let v of all){
   if(!v.mobile||v.dead)continue;
   check(isFinite(v.x+v.y+v.z+v.a+v.age+v.fuel+v.speed+v.dip),'pose '+v.id);
   check(dens[v.area].walkers.includes(v.id),'region');
   counts[v.type]++;if(v.young)young[v.type]++;if(v.journey){out++;if(v.y<sea)water++}
  }
  if(s===0)base=counts;
  for(let k in counts)check(counts[k]===base[k]+tl.born[k]-tl.killed[k]-tl.starved[k]-tl.old[k],'balance '+k);
  let trail=landLife.history.at(-1);
  if(!(s%2))check(trail[0]===counts.wick&&trail[1]===counts.bell&&trail[2]===counts.jack&&landLife.history.length<=457,'history matches census');
  const d=dens[0];
  let empty=['bells','active','jacks'].map(k=>dens.filter(d=>d[k]===0).length);
  console.log(scenario,variant,s,...Object.values(counts),...Object.values(young),...empty,out,water,tl.ambush,tl.killed.wick,tl.killed.bell,tl.hidden,tl.settled,'A',d.bells,d.active,d.jacks,d.kills,d.births,d.deaths,Math.round((Date.now()-started)/100)/10);
 }
 let lastMetres=giants.slice(0,15).map(o=>o.travelled),minimumWalk=Infinity;
 let base;inspectWorld(0);
 for(let s=1;s<=period;s++){
  if(scenario==='shade'&&(s===229||s===457))for(let d of dens)for(let id of d.plants)all[id].shaded=s===229;
  for(let i=0;i<10;i++)advance(.1);
  if(s%228===0)for(let i=0;i<15;i++){
   const metres=giants[i].travelled-lastMetres[i];
   minimumWalk=Math.min(minimumWalk,metres);lastMetres[i]=giants[i].travelled;
   check(metres>18,'insufficient travel over whole tide '+s+' individual '+i+' metres '+metres);
  }
  if(s%interval===0||s===period)inspectWorld(s)
 }
 if(period>=228)console.log('Shortest dinosaur path over any one tide (m)',minimumWalk.toFixed(2));
 console.log('RANGE',JSON.stringify(giants.map(o=>[Math.round(o.travelled),o.nibbles||o.kills||o.surfaces||0])));
 console.log('LOCAL',JSON.stringify(dens.map(d=>[d.bells,d.active,d.jacks,d.births,d.deaths,d.arrivals,d.exits])));
 console.log('TALLY',JSON.stringify(tl),'slots',all.length,'dead',landLife.dead.length,'free',landLife.free.length,'striders',landLife.great.filter(o=>o.type==='strider'&&!o.dead).length);
 if(detailed)for(let d of dens)console.log('area',d.area,d.bells,d.active,d.jacks,'born',d.births,'dead',d.deaths,'kills',d.kills,'moves',d.arrivals,d.exits,'food',round(d.food),round(all[d.nest].stock),'visits',d.nectar,d.grazed)
}
