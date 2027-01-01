for(let i=0;i<currents.length;i++){
 let shallow=1000,minPt=[],bad=0,inner=10000;
 for(let k=0;k<4096;k++){
  let [x,z,nx,nz]=channelFrame(i,k/4096);
  for(let j=-16;j<=16;j++){
   let X=x+nx*j,Z=z+nz*j,h=-1.46-ground(X,Z);
   if(!j)inner=min(inner,h);
   if(h<shallow){shallow=h;minPt=[X,Z,k/4096,j].map(a=>Math.round(a*100)/100)}
   if(h<9)bad++
  }
 }
 console.log('route',i,'length',round(passageLength[i]),'shallowest',shallow.toFixed(2),'center',inner.toFixed(2),'at',minPt,'bad',bad);
}
console.log('terrain',G,'trees',forests.length,'palms',beachTrees.length,'reef',choir.length,'flock',flock.length);
for(let [i,d] of terrainCache.entries())if(d.pads.length<150)console.log('sparse site',i,d.pads.length);
for(let [name,cap,x,z,h] of sites)console.log(name,ground(x,z).toFixed(1),h);
for(let x=-330;x>=-880;x-=40)console.log('gorge',x,round(canyonBed(x)),...[0,40,80,120,-40,-80,-120].map(q=>round(ground(x,canyonBed(x)+q))));
for(let i=0;i<currents.length;i++){
 let low=999;for(let k=0;k<4096;k++){
  let [x,z,nx,nz]=channelFrame(i,k/4096);
  for(let j=-16;j<=16;j++)low=min(low,-1.46-ground(x+nx*j,z+nz*j))
 }
 check(low>14,'lowest sampled safe depth '+i)
}
