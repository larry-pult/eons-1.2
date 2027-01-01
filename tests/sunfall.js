// Native WebGL frames. Run at the desired export resolution.
draw();output('Sunfall');
console.log('Opening pose',cam.pos,'sun',sun);
const s0=solar;
explore();
for(let i=1;i<=3000;i++){
 advance(.1);
 if([120,1000,2100,3000].includes(i)){
  console.log('Sunfall at',i/10,'s', 'sun height',sun[1]);
  draw();output('Sunfall-'+i/10)
 }
}
check(solar<s0&&sun[1]<-.14,'transition to bioluminescence');
land(2);cam.pos[1]=70;cam.pitch=-.53;draw();output('Reef');
check(sun[1]<0,'night reef')
