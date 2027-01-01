// Run from the root. Requires the native bridge, ImageMagick and Open Sans.
const fs=require('fs'), run=(command,...args)=>require('child_process').execFileSync(command,args,{encoding:'utf8'});
const frames='tests/frames/';
fs.mkdirSync(frames,{recursive:true});
const src=fs.readFileSync('index.html','utf8')
 .replace('return vec4(lens.xy','if(lens.z<0.)return vec4(lens.xy*vec2(dot(side,p),dot(vertical,p)),0.,1.);return vec4(lens.xy')
 .replace('vec3 p=point;if(mirror','if(lens.z<0.){frag=vec4(1.);return;}vec3 p=point;if(mirror');
fs.writeFileSync(frames+'ortho.html',src);
process.env.NACRE_HTML=frames+'ortho.html';
process.env.PROBE='tests/profiles.js';
if(!process.env.LAYOUT_ONLY)run('node','tests/research.cjs','p','1200','800');
const rec=JSON.parse(fs.readFileSync(frames+'profiles.json'));
const bg='#0a2230',ivory='#f7efd9',mint='#89e9d7',gold='#ffc383',dim='#b1c9ce';
let args=['-size','1440x3120','xc:'+bg];
function label(x,y,pt,str,color=ivory,bold=false){
 args.push('-font',bold?'Open-Sans-Bold':'Open-Sans','-pointsize',String(pt),'-fill',color,'-annotate','+'+x+'+'+y,str)
}
function line(x,y,X,Y){
 args.push('-stroke','#25424e','-strokewidth','2','-draw',`line ${x},${y} ${X},${Y}`,'-stroke','none')
}
label(54,72,45,'Nacre   /   Relative size',ivory,true);
label(54,117,25,'Side projections of eight individuals at the start of one run',dim);
const x=350;
function ruler(y,last,unit){
 for(let i=0;i<=40;i+=5){
  let f=x+i*24;line(f,y+17,f,last);
  label(f-7,y,23,String(i/unit)+(i===40?' m':''),dim)
 }
}
function row(name,slug,cy,ppm,color){
 let pic=frames+'profile-'+slug+'.png';
 let [w,h]=run('convert',pic,'-alpha','off','-trim','-format','%w %h','info:').split(' ').map(Number);
 const metres=w*rec[slug][0]/1200;
 const width=Math.round(metres*ppm),height=Math.round(h*width/w);
 const top=Math.round(cy-height/2);
 console.log(name,metres.toFixed(1),top,top+height);
 args.push('(',pic,'-alpha','off','-trim','+repage','-alpha','copy','-fill',color,'-colorize','100','-resize',String(width),')','-geometry','+'+x+'+'+top,'-composite');
 label(54,cy-4,30,name,ivory,true);label(54,cy+35,26,metres.toFixed(1)+' m',color);
}
ruler(179,1740,1);
row('Tideweaver','tideweaver',410,24,mint);
row('Crown Sailer','crown-sailer',776,24,'#9ed5ff');
row('Grove Strider','grove-strider',1182,24,gold);
row('Ridgejaw','ridgejaw',1570,24,'#eb9e8c');
label(54,1820,32,'Grass level    /    4× enlargement',ivory,true);
ruler(1880,3060,4);
row('Bellback','bellback',2130,96,ivory);
row('Veiljack','veiljack',2510,96,'#ddaffb');
row('Wicktail','wicktail',2790,96,mint);
row('Needlewing','needlewing',3000,96,gold);
run('convert',...args,'assets/scale.png')
