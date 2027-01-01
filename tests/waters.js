// Flood the 1.5 m terrain grid from the perimeter at the declared datum.
// Four-neighbour traversal forbids corner-only connections.
for(const level of [-15,-25,-30]){
 const seen=new Uint8Array(G*G),q=new Int32Array(G*G);
 let total=0,front=0,back=0;
 function offer(k){if(!seen[k]&&heightField[k]<level){q[back++]=k;seen[k]=1}}
 for(let k=0;k<G*G;k++)total+=heightField[k]<level;
 for(let i=0;i<G;i++){offer(i);offer(G*(G-1)+i);offer(i*G);offer(i*G+G-1)}
 while(front<back){
  const i=q[front++];
  if(i%G)offer(i-1);
  if(i%G<G-1)offer(i+1);
  if(i>=G)offer(i-G);
  if(i<G*(G-1))offer(i+G)
 }
 console.log('Below',level,'metres, connected',back,'of',total,(back*100/total).toFixed(4)+'%');
 check(back/total>.999,'open sea at '+level);
 for(const [x,z] of [[0,-408],[-431,301]])check(seen[round((z+bound)/spacing)*G+round((x+bound)/spacing)],'continuous channel '+x)
}
for(let i=0;i<currents.length;i++){
 let radius=1e6;
 for(let j=0;j<4096;j++){
  const a=channelFrame(i,j/4096),b=channelFrame(i,(j+1)/4096);
  radius=min(radius,passageLength[i]/4096/max(.0001,hypot(a[2]-b[2],a[3]-b[3])))
 }
 console.log('Track',i,'minimum sampled turning radius',radius.toFixed(1));
 check(radius>12,'avoid hairpins '+i)
}
check(forests.every(o=>!crag(o.x,o.z,ground(o.x,o.z))),'all tree roots clear the crags');
console.log('Cliff cups',(rockCups.list.length+rockCups.pups.list.length)/8);
check((rockCups.list.length+rockCups.pups.list.length)/8>300,'rocky foliage')
