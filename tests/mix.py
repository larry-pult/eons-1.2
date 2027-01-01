"""Sound-only bench. Loads no game scene or canvas. Requires Python Playwright and Chromium.
Supply results/acoustics.json by running tests/soundfield.js in the native harness first.
Holds terrain, listener and emitter positions fixed between event onsets for repeatability.
"""
from pathlib import Path
import os,base64,struct,json,math,wave
from playwright.sync_api import sync_playwright
src=Path('index.html').read_text()
mathjs=src[src.index('const {PI,cos'):src.index('const T=gl.TEXTURE_2D')]
audio=src[src.index('function makeAir('):src.index('function sing(p)')]
program="""async ({env,cam,flyers,notes})=>{
 const flock=flyers,earshot=()=>env,ground=()=>0,wind=1,volume=80,obscured=0,mov=[0,0,0],fly=true,travel=true,watching=false,lock=null,clock=1,fast=1;
 let sea=notes[0].sea;
 """+mathjs+audio+"""
 const rate=44100,ctx=new OfflineAudioContext(2,Math.round(notes.length*rate*.1),rate);
 let system=makeAir(ctx),pcm,first=true;
 system.level(true);
 for(let j=0;j<notes.length;j++){
   let frame=notes[j];sea=frame.sea;
   for(let [k,o] of frame.events) system.call(o,k);
   system.update();
   let pause=j<notes.length-1?ctx.suspend((j+1)*.1):null;
   if(first){pcm=ctx.startRendering();first=false}else ctx.resume();
   if(pause)await pause
 }
 let result=await pcm, peak=0,energy=0,sides=0,blocks=[],square=0;
 let l=result.getChannelData(0),r=result.getChannelData(1);
 let data=new Int16Array(2*l.length);
 for(let i=0;i<l.length;i++){
   peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]));
   let v=(l[i]*l[i]+r[i]*r[i])*.5;
   energy+=v;square+=v;sides+=(l[i]-r[i])**2*.25;
   data[2*i]=l[i]*32767;data[2*i+1]=r[i]*32767;
   if((i+1)%rate===0){blocks.push(Math.round(10*Math.log10(square/rate)));square=0}
 }
 let bytes=new Uint8Array(data.buffer),list=[];
 for(let i=0;i<bytes.length;i+=16384)list.push(btoa(String.fromCharCode(...bytes.subarray(i,i+16384))));
 return {peak,rms:Math.sqrt(energy/l.length),sides:Math.sqrt(sides/energy),blocks,list};
}"""
def db(value):return round(20*math.log10(max(value,1e-7)),1)
with sync_playwright() as pw:
    opts={}
    if os.getenv("CHROME"):opts['executable_path']=os.environ["CHROME"]
    browser=pw.chromium.launch(**opts)
    page=browser.new_page()
    for case in json.loads(Path('results/acoustics.json').read_text()):
        result=page.evaluate(program,case)
        print(case['name'],'peak dBFS',db(result['peak']),'rms dBFS',db(result['rms']),'side/rms',round(result['sides'],2),result['blocks'],flush=True)
        assert 0.0001<result['rms']<0.28 and result['peak']<.95 and result['sides']>.02
        if os.getenv("WAV"):
            with wave.open("results/site-%02d.wav"%(case['i']+1),'wb') as out:
                out.setparams((2,2,44100,0,'NONE',''))
                out.writeframes(b''.join(base64.b64decode(x) for x in result['list']))
    browser.close()
