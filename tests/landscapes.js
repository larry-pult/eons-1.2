// Optional stills for visual comparison using the same game renderer.
function still(name){
 draw();output(name);
 console.log(name,'time',simT.toFixed(1),'eye',cam.pos.map(v=>+v.toFixed(1)))
}
land(12);still('reach');
land(16);cam.pos=[-145.9,67.3,-570.4];cam.pitch=-.06;cam.yaw=.59;solar=.365;lightCycle();
still('high-march');solar=-.42;lightCycle();still('cliff-cups');
land(9);solar=-.231;lightCycle();
for(let i=1;i<=68;i++){advance(.1);if([35,68].includes(i))still('dive-'+i)}
land(2);for(let k=0;k<10;k++)advance(.1);
still('gloaming');
land(6);for(let k=0;k<60;k++)advance(.1);
let m=landLife.great[10];inspect(m,true,false);still('calling');
check(stridePose(m).snap>.12&&giantBio(m).state==='Growling','the jaw opens for its contact call')
