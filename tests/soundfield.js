// Export short listener snapshots for offline audio profiling. No game frames are compared.
let results=[];
for(let id of [12,1,3,2,6,7,8,9,17,15,18,0,4,5,10,11,13,14,16]){
 const distant=id===18,i=distant?1:id;
 land(i);
 if(i===12||distant)for(let j=0;j<234;j++)advance(.1);
 let env=earshot(),notes=[],fired=[];
 console.log(sites[i][0],...['canyon','surf','cover','palm','open','grass','dark'].map(k=>k+'='+env[k].toFixed(2)));
 check(Number.isFinite(env.canyon+env.surf+env.pan+env.grass+env.dark),'finite environment');
 if(i===12)check(env.canyon>.51,'canyon has echo');
 if(i===1)check(env.surf>.24,'beach is audible');
 if(i===3)check(env.cover>.4,'understory');
 if(i===17)check(env.surf<.09,'no breakers on the high seas');
 if(i===6)check(env.surf<.4,'dry pasture');
 if(results.length>=11)continue;

 let flyers=flock.map(p=>({x:p.x,y:p.y,z:p.z,speed:p.speed,dye:p.dye,id:p.id,flight:p.flight,wing:p.wing,giant:p.giant}));
 let events=[],closest=(o,d)=>hypot(o.x-cam.pos[0],o.y-cam.pos[1],o.z-cam.pos[2])<d;
 let pack=o=>({x:o.x,y:o.y,z:o.z,type:o.type,site:o.site,id:o.id,dye:o.dye,s:o.s,leader:o.leader,size:o.size,young:o.young});
 audioSys={clear(){},call(o,k){if(closest(o,k==='sail'?1260:k==='breath'?195:100))events.push([k,pack(o)])}};
 audible=true;
 for(let j=0;j<120;j++){
  if(i===2&&j===18){let c=readyBed();if(c&&closest(c,26))pulse(c)}
  advance(.1);
  notes.push({events,sea});fired.push(...events.map(([kind])=>kind));events=[]
 }
 audible=false;audioSys=null;
 if(distant||i===12){
  const src=notes.flatMap(t=>t.events).find(e=>e[0]==='sail')?.[1];
  check(!!src,'sailer song within range');
  let d=hypot(src.x-cam.pos[0],src.y-cam.pos[1],src.z-cam.pos[2]);
  if(distant)check(d>800&&d<1260,'long-distance call');
  console.log('  Song range',d.toFixed(1),'m, delay',(d/343).toFixed(2),'s');
 }
 results.push({i:id,name:sites[i][0]+(distant?' (distant call)':''),env,cam,flyers,notes});
 console.log('  Near events',...new Set(fired));
}
fs.writeFileSync('results/acoustics.json',JSON.stringify(results));
