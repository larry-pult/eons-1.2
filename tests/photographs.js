// The same scene, shaders and exposure controls as the standalone build.
// Frame the animals after a fixed number of 100 ms steps.
const take = name => {
  draw();
  output(name);
  console.log(name, 'time',simT,'camera',cam.pos,'forward dot sun',dot(axes.l,sun));
};
const waitFor = tick => {while(tickCount<tick)advance(.1)};
function frameWhale(name,tick,id,az,el,range,fov,yaw,pitch) {
  waitFor(tick);
  const animal=flock[id], p=renderPose(animal);
  lookToward([p.x,p.y,p.z],az,el,range*animal.size);
  cam.fov=fov;cam.yaw+=yaw;cam.pitch+=pitch;
  exposureValue=.97;
  take(name);
  check(cos(solar)<0 && sun[1]>.18 && dot(axes.l,sun)<-.5,'morning with the sun behind the camera');
}
land(12); solar=2.68;lightCycle();
frameWhale('morning',0,11,3.83,.09,10,39,.03,.02);
frameWhale('bank',92,11,3.8,.1,11,39,.03,.04);
frameWhale('pair',115,7,3.59,.04,13,37,-.03,-.04);

land(2);
check(pulse(readyBed()),'harp ready');
function frameReef(name,tick,id,az,el,r,fov) {
  waitFor(tick);
  const animal=flock[id], p=renderPose(animal);
  check(!animal.giant&&animal.bloom>=0&&abs(animal.last-simT)<.01,'actual sip');
  lookToward([p.x,p.y-.18,p.z],az,el,r);
  cam.fov=fov;aperture=1.02;exposureValue=.98;
  take(name);
}
frameReef('needlewing',19,32,-.36,.4,3.7,42);
frameReef('reef',45,17,3.76,.3,4.5,37);
frameReef('lanterns',45,17,3.96,.32,4.05,39);
land(5);solar=2.76;lightCycle();
cam.pos=[30,525,625];cam.fov=85;cam.pitch=-.89;cam.yaw=-.08;exposureValue=1.06;
take('islands');
