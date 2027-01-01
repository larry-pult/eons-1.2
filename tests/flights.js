land(6);
let flies=flock.filter(p=>p.flight!=null);
let stats=flies.map(p=>({x:p.x,z:p.z,d:0,n:0,max:0}));
for(let i=0;i<225;i++){
 for(let j=0;j<10;j++)advance(.1);
 for(let [k,p] of flies.entries()){
 let s=stats[k],d=hypot(p.x-s.x,p.z-s.z);s.d+=d;s.x=p.x;s.z=p.z;s.n=d<.6?s.n+1:0;
 if(s.n>s.max){s.max=s.n;s.pt=[s.x,p.y,s.z].map(round)}
 }
}
console.log('leaders',flies.flatMap((p,k)=>p.wing===p.id?[[p.flight,round(stats[k].d),stats[k].max]]:[]));
console.log('stops',flies.flatMap((p,k)=>stats[k].max>8?[[p.flight,p.wing===p.id,round(stats[k].d),stats[k].max,stats[k].pt]]:[]).slice(0,20));
check(flies.length===179,'travelling needlewings');
check(stats.every(s=>s.max<8&&s.d>490),'no sustained stops');
