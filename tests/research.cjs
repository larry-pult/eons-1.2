const {gl:call}=require("./gl.node"),fs=require('fs')
const [pic='test',sw='768',sh='432',script='']=process.argv.slice(2),wid=+sw,hei=+sh
call("start",wid,hei)
const cons={NONE:0,TRIANGLES:4,TRIANGLE_STRIP:5,POINTS:0,LINES:1,LINE_STRIP:3,LINE_LOOP:2,NEAREST:9728,LINEAR:9729,LINEAR_MIPMAP_LINEAR:9987,LINEAR_MIPMAP_NEAREST:9985,TEXTURE_2D:3553,TEXTURE0:33984,TEXTURE_MIN_FILTER:10241,TEXTURE_MAG_FILTER:10240,TEXTURE_WRAP_S:10242,TEXTURE_WRAP_T:10243,TEXTURE_COMPARE_MODE:0x884c,TEXTURE_COMPARE_FUNC:0x884d,COMPARE_REF_TO_TEXTURE:0x884e,REPEAT:10497,CLAMP_TO_EDGE:33071,RGBA:6408,RGB:6407,RED:6403,RG:0x8227,RGBA8:0x8058,RGB8:0x8051,RGBA16F:0x881a,RGBA32F:0x8814,R32F:0x822e,R8:0x8229,RG8:0x822b,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123,UNSIGNED_INT:5125,FLOAT:5126,HALF_FLOAT:0x140b,DEPTH_COMPONENT:6402,DEPTH_COMPONENT16:33189,DEPTH_COMPONENT24:33190,TEXTURE1:33985,FRAMEBUFFER:36160,RENDERBUFFER:36161,READ_FRAMEBUFFER:36008,DRAW_FRAMEBUFFER:36009,DEPTH_ATTACHMENT:36096,COLOR_ATTACHMENT0:36064,COLOR_ATTACHMENT1:36065,FRAMEBUFFER_COMPLETE:36053,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,STATIC_DRAW:35044,DYNAMIC_DRAW:35048,STREAM_DRAW:35040,DYNAMIC_COPY:35050,VERTEX_SHADER:35633,FRAGMENT_SHADER:35632,COMPILE_STATUS:35713,LINK_STATUS:35714,DEPTH_TEST:2929,LEQUAL:515,LESS:513,ALWAYS:519,COLOR_BUFFER_BIT:16384,DEPTH_BUFFER_BIT:256,BLEND:3042,SRC_ALPHA:770,ONE_MINUS_SRC_ALPHA:771,ONE:1,ZERO:0,ONE_MINUS_SRC_COLOR:769,CULL_FACE:2884,FRONT:1028,BACK:1029,POLYGON_OFFSET_FILL:32823,SCISSOR_TEST:3089,UNPACK_ALIGNMENT:3317,NO_ERROR:0};
const gfx=new Proxy(cons,{get(o,k){
 if(k in o)return o[k];
 if(k==='getExtension')return s=>null;
 if(k==='getContextAttributes')return ()=>({alpha:false})
 if(k==='drawingBufferWidth')return wid;if(k==='drawingBufferHeight')return hei;
 if(/^delete/.test(k))return ()=>{};
 if(/^[A-Z]/.test(k))throw Error('bad constant '+k);
 const name=({createTexture:'GenTextures',createFramebuffer:'GenFramebuffers',createRenderbuffer:'GenRenderbuffers',createVertexArray:'GenVertexArrays',createBuffer:'GenBuffers',getProgramParameter:'GetProgramiv',getShaderParameter:'GetShaderiv',clearDepth:'ClearDepthf'})[k]||k[0].toUpperCase()+k.slice(1);
 return o[k]=(...args)=>{
  if(k==='drawBuffers')args=[new Uint32Array(args[0])];
  let r=call(name,...args.map(q=>typeof q==='boolean'?+q:q));
  if(k!=='getError'){const err=call("GetError");if(err)throw Error('gl '+err+' at '+k+' '+args.slice(0,4).map(q=>String(q).slice(0,100)))}
  if(k==='getUniformLocation'&&r<0)return null;
  return r
 }
}})
// Native OpenGL ES. DOM, pointer events and storage are synthetic. Requires Node, EGL and GLES3.
const content=fs.readFileSync(process.env.NACRE_HTML||'index.html','utf8');
const fns=new Map(),nodes=new Map(),noop=()=>{};
const canvas2d=new Proxy({},{get:(_,k)=>k==='createImageData'?((w,h)=>({data:new Uint8Array(w*h*4)})):noop});
function stub(k){
 if(nodes.has(k))return nodes.get(k);
 const o={name:k,tagName:'DIV',outerHTML:content.split('<body>')[1].split('<script>')[0],dataset:{},getContext:t=>t==='webgl2'?gfx:canvas2d,style:{setProperty:noop},classList:{toggle:noop,add:noop,remove:noop},setAttribute:noop,focus:noop,blur:noop,appendChild:noop,remove:noop,querySelector:stub,querySelectorAll:()=>[],hidden:false,clientWidth:wid,clientHeight:hei,innerHTML:'',textContent:'',getBoundingClientRect:()=>({width:wid,height:hei,left:0,top:0}),setPointerCapture:noop,hasPointerCapture:()=>true,contains:()=>true,closest:()=>null,addEventListener(type,cb){let a=fns.get(k+type)||[];a.push(cb);fns.set(k+type,a)}};
 nodes.set(k,o);return o
}
let window=stub('window'),document=stub('document');window.devicePixelRatio=1;document.getElementById=stub;document.createElement=stub;document.pointerLockElement=null;
function emit(el,type,data={}){for(let f of fns.get(el.name+type)||[])f({target:el,button:0,pointerType:'mouse',pointerId:1,preventDefault:noop,...data})}
let checks=0;
function check(ok,label){if(!ok)throw Error('FAILED '+label); checks++}
function output(name){
 const a=Buffer.alloc(wid*hei*4);call('ReadPixels',0,0,wid,hei,6408,5121,a);
 const err=call('GetError');if(err)throw Error('ReadPixels error '+err);
 let hi=0,lo=255;for(let i=0;i<a.length;i+=4){lo=Math.min(lo,a[i]);hi=Math.max(hi,a[i])}
 check(hi-lo>9,'nonblank '+name);
 require('child_process').execFileSync('convert',['-size',wid+'x'+hei,'-depth','8','rgba:-','-flip','tests/frames/'+name+'.png'],{input:a});
}
const js=content.split('<script>')[1].split('</script>')[0];
const at=js.lastIndexOf('}catch(error)');if(at<0)throw Error('Injection point changed. Update test harness.');
const probe=fs.readFileSync(process.env.PROBE||'tests/ecosystem.js','utf8');
const run=new Function('document','window','requestAnimationFrame','setTimeout','clearTimeout','emit','check','output','fs',js.slice(0,at)+'\n{\n'+probe+'\n}\n'+js.slice(at));
run(document,window,noop,noop,noop,emit,check,output,fs);
console.log(checks+' checks OK');
