// Orthographic silhouettes from the posed meshes, for tests/profiles.cjs.
land(6);
const species=[['bellback',14,9],['wicktail',17,3.6],['veiljack',24,8],['grove-strider',0,38],['ridgejaw',10,24],['crown-sailer',11,62],['needlewing',32,3],['tideweaver',15,80]];
const record={};
for (const [name,id,span] of species){
 const seaLife=name==='tideweaver',sky=name==='crown-sailer'||name==='needlewing', big=name==='grove-strider'||name==='ridgejaw'||seaLife;
 const o=(sky?flock:big?landLife.great:landLife.all)[id];
 for (const q of [...landLife.all,...landLife.great])q.gone=q!==o;
 const c=seaLife?ribbon(o,3.9):null;
 const p=seaLife?{x:c[0],y:c[1],z:c[2],a:o.a}:sky?renderPose(o):big?stridePose(o):landPose(o),a=sky?p.heading:p.a;
 cam.yaw=a+PI/2;cam.pitch=0;cam.fov=27;
 cam.pos=sub([p.x,p.y,p.z],scale(polar(cam.yaw,0),6));
 axes=basis();
 axes.lens=[2/span,2*W/(span*H),-1,0];
 submitGround();submitAnimals();
 const mesh=seaLife?weaverMesh:sky?(o.giant?sailers:needlesMesh):big?(id?ridgeMesh:striderMesh):parkMesh[o.type];
 if(sky){
  const k=flock.slice(0,id).filter(x=>!!x.giant===!!o.giant).length;
  mesh.list=mesh.list.slice(12*k,12*k+12);
  check(abs(mesh.list[0]-p.x)<.01,'selected flier');
 }
 objects.splice(0,objects.length,...(sky||seaLife?[mesh]:[mesh,femur,shin,hoof]));
 dest(null);solids();output('profile-'+name);
 record[name]=[span,o.s||o.size];console.log(name,mesh.count,span,o.s||o.size);
}
fs.writeFileSync('tests/frames/profiles.json',JSON.stringify(record));
