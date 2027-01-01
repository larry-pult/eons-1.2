"""Optional portable reading copy. Run with markdown-it-py from the project root."""
import base64
import html
import json
from pathlib import Path
import re
import subprocess

from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "results" / "Eons-Nacre-Fieldbook.html"
DEST.parent.mkdir(exist_ok=True)
md = MarkdownIt().enable('table')
pages, pictures, sources = {}, {}, {}
# Render the small food diagram locally so the reading copy needs no Mermaid runtime.
def diagram(code):
    edges = []
    def label(s):
        m = re.fullmatch(r'(\w+)(?:\["(.+)"\])?', s.strip())
        if m[2]:
            edges.append(f'{m[1]} [label="{m[2]}"]')
        return m[1]
    for row in html.unescape(code).strip().splitlines()[1:]:
        a, b = row.split('-->')
        word = ''
        if b.startswith('|'):
            _, word, b = b.split('|')
        edges.append(f'{label(a)} -> {label(b)} [label="{word}"]')
    graph = '''digraph meals {
      graph [bgcolor="transparent",ranksep=.58,nodesep=.33,pad=.14]
      node [fontname="DejaVu Sans",shape=box,style="rounded,filled",color="#30616b",fontcolor="#fff3de",fillcolor="#113c46",margin=".18,.12"]
      edge [color="#89cdbe",fontcolor="#ffd18e",fontsize=12,fontname="DejaVu Sans",arrowsize=.6]
    ''' + ';\n'.join(edges) + '}'
    svg = subprocess.check_output(['dot','-Tsvg'],input=graph.encode()).decode()
    return '<figure role="img" aria-label="Food and transport relationships">'+svg[svg.index('<svg'):]+'</figure>'


def render(path):
    def reference(match):
        key,ref=match.groups()
        if ref=='https://larry-pult.github.io/eons-1.2/':
            return 'href="#play" data-play="1" target="_blank" rel="noopener"'
        if ref.startswith(('http:', 'https:')):
            return match[0]
        loc,_,frag=ref.partition('#')
        src=(path.parent / loc).resolve() if loc else path
        name=src.relative_to(ROOT).as_posix()
        if src.suffix in ('.jpg','.png'):
            if name not in pictures:
                encoded=base64.b64encode(src.read_bytes()).decode()
                kind='jpeg' if src.suffix=='.jpg' else 'png'
                pictures[name]='data:image/'+kind+';base64,'+encoded
            return ('data-image="' if key=='src' else 'data-photo="'+name+'" href="#') + name +'"'
        if src.suffix!='.md':
            sources[name]=src.read_text()
        return 'href="#'+name+(':'+frag if frag else '')+'"'
    def heading(m):
        text=html.unescape(re.sub(r'<[^>]+>','',m[2]))
        slug=re.sub(r'[^\w -]', '', text.lower()).replace(' ','-')
        return f'<h{m[1]} id="{slug}">'+m[2]+f'</h{m[1]}>'
    markup=md.render(path.read_text())
    markup=re.sub(r'<pre><code class="language-mermaid">(.*?)</code></pre>',lambda m:diagram(m[1]),markup,flags=re.S)
    markup=re.sub(r'<h(\d)>(.*?)</h\1>',heading,markup)
    return re.sub(r'(href|src)="([^"]+)"',reference,markup)


for folder in ('assets','docs','encyclopedia','observations','research','tests'):
    for path in sorted((ROOT/folder).rglob('*.md')):
        pages[path.relative_to(ROOT).as_posix()]=render(path)
pages['README.md']=render(ROOT/'README.md')
payload=json.dumps([pages,pictures,sources],ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
template = r"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Nacre · Eons</title>
<style>
*{box-sizing:border-box}html{background:#081b24;color:#e4e9e6;scroll-padding-top:90px;color-scheme:dark}
body,button,input{margin:0;font:17px/1.67 system-ui,sans-serif}
body{background:radial-gradient(ellipse at 50% -100px,#193741 0,transparent 750px);min-height:100vh}
a,summary{color:#8dded1;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#467c7d;cursor:pointer}
a:hover,summary:hover{color:#ffcf89;text-decoration-color:#ffcf89}
header{background:#081c24f5;position:sticky;top:0;z-index:2;border-bottom:1px solid #29404a}
nav{max-width:1140px;margin:auto;display:flex;align-items:center;gap:26px;overflow-x:auto;white-space:nowrap;padding:14px 24px;font-size:14px;scrollbar-width:thin}
nav a{text-decoration:none;color:#c4d9da}
.brand{font:bold 18px Georgia,serif;letter-spacing:.18em;color:#f9d29a;margin-right:auto}
nav a.play{color:#fbd397}
main,footer{max-width:990px;margin:auto;padding:36px 30px}
article>p,article>ul,article>ol,article>h1,article>h2,article>h3,article>details{max-width:745px;margin:1.1em auto}
article>p:has(img),article>p:has(>a>img){max-width:100%;margin:27px auto}
p:first-child,footer{font-size:14px;color:#9db9c1}
h1,h2,h3{color:#fff4df;line-height:1.12;font-family:Georgia,serif;font-weight:normal;letter-spacing:-.02em}
article>h1{font-size:clamp(38px,6vw,63px);margin:.28em auto .45em}
article>h2{font-size:clamp(29px,4vw,39px);margin-top:1.5em}
h3{font-size:25px}
article.landing>h1+ p{font:italic clamp(19px,2.4vw,25px) Georgia,serif;color:#bbd0d2}
article.landing>h1+p+p{font-size:15px}
img{display:block;width:100%;height:auto;border-radius:3px}
img:not(a img){cursor:zoom-in}
a img:hover{filter:brightness(1.1)}
article.plate img{max-width:740px;margin:auto}
figure{margin:1em auto}svg{width:100%;height:auto}
table{font-size:15px;line-height:1.48;width:100%;border-spacing:0;margin:28px auto}
th,td{vertical-align:top;text-align:left;padding:.72em 1em;border-bottom:1px solid #24434d}
th{color:#f4d7a2}table:has(img){table-layout:fixed;color:#b6cbce}
table:has(img) :is(td,th){text-align:center;font-weight:400;border:0;padding:5px}
table:has(img) img{margin:6px 0}table:has(img) img+br{display:none}
table:has(img) a:has(img)+br{display:none}table:has(img) strong{font-size:18px}
details{border-top:1px solid #2a4850;border-bottom:1px solid #2a4850;padding:15px 0}
summary{padding:4px;font-size:16px}
pre{padding:14px;overflow:auto;background:#051219;font:14px/1.6 monospace}
code{overflow-wrap:anywhere;font-size:.93em;color:#f0cf98}
.raw{max-width:1480px}.raw pre{counter-reset:row;overflow:visible;white-space:pre-wrap;overflow-wrap:anywhere}
.raw pre div{padding-left:65px;position:relative;min-height:1.5em}
.raw pre div:before{content:attr(data-line);position:absolute;left:0;width:52px;text-align:right;color:#708d98}
.focus{background:#705123}
button{cursor:pointer;color:#f0e6cc;border:1px solid #466974;background:#113440;border-radius:6px;font-size:15px;padding:5px 14px}
#search{width:min(100%,620px);margin:0 auto 20px;padding:12px 18px;color:inherit;border-radius:6px;border:1px solid #4c7a7e;background:#0b242c;display:block}
#matches{max-width:680px;margin:auto}#matches a{display:block;padding:8px}
footer{border-top:1px solid #27454c;text-align:center;padding-bottom:52px}
dialog{padding:0;background:#06141c;border:0;max-height:97vh;max-width:98vw}
dialog::backdrop{background:#02090deb}dialog img{width:auto;max-width:96vw;max-height:90vh;object-fit:contain;cursor:zoom-out}
dialog button{position:absolute;right:4px;top:4px}dialog form{text-align:center}
@media(max-width:680px){body{font-size:16px}main{padding:22px 15px}html{scroll-padding-top:108px}nav{gap:5px 15px;padding:9px 14px;flex-wrap:wrap;justify-content:center;font-size:13px}.brand{font-size:15px}.play{order:-1}.brand{order:-2}nav a:nth-child(2){order:-1}nav a:nth-child(3){order:-1}table{font-size:13px}table:has(img) :is(td,th){padding:3px}table:has(img) strong{font-size:14px}th,td{padding:6px;overflow-wrap:anywhere}article.directory table,article.directory :is(thead,tbody,tr,th,td){display:block}article.directory table{font-size:15px}article.directory table img{margin:1.2em auto .4em}article.directory table strong{font-size:18px}article>p:has(img){margin:20px -5px}.raw pre{font-size:12px}}
</style></head>
<body><header><nav aria-label="Fieldbook"><a class="brand" href="#README.md">NACRE</a><a href="#encyclopedia/README.md">Life</a><a href="#docs/field-guide.md">Atlas</a><a href="#observations/README.md">Observations</a><a href="#research/README.md">Research</a><a href="#assets/README.md">Gallery</a><a href="#find">Find</a><a class="play" data-play target="_blank" rel="noopener" href="#play">Play ↗</a></nav></header>
<main><article></article></main>
<footer><a href="#README.md">Eons · Nacre</a> &nbsp; / &nbsp; 1.2.3.3 &nbsp; / &nbsp; <a href="#docs/controls.md">Controls</a> &nbsp; / &nbsp; <a href="#docs/source-guide.md">Source guide</a></footer>
<dialog><form method="dialog"><button aria-label="Close photograph">Close</button></form><img alt=""></dialog>
<script>
const [pages,pictures,sources]=__DATA__;
const main=document.querySelector("main"),book=document.querySelector("article"),lightbox=document.querySelector("dialog");
const url=URL.createObjectURL(new Blob([sources['index.html']],{type:'text/html;charset=utf-8'}));
const saved=new Map();history.scrollRestoration='manual';
let last='',query='';
function find(){
 book.innerHTML='<h1>Fieldbook index</h1><input id="search" autocomplete="off" type="search" placeholder="A species, place or phrase" aria-label="Search the fieldbook"><div id="matches"></div>';
 const input=book.querySelector('input'),out=book.querySelector('#matches');
 const entries=Object.entries(pages).map(([path,content])=>{
  const a=document.createElement('article');a.innerHTML=content;
  return [a.querySelector('h1').innerText,path,a.textContent.toLowerCase()]
 }).sort((a,b)=>a[0].localeCompare(b[0]));
 input.oninput=()=>{
  query=input.value;const q=input.value.toLowerCase().trim();out.replaceChildren();
  for(const [name,path,content] of entries.filter(t=>t[2].includes(q)).sort((a,b)=>Number(b[0].toLowerCase().includes(q))-Number(a[0].toLowerCase().includes(q)))){
   const a=document.createElement('a');a.href='#'+path;a.textContent=name;out.append(a)
  }
  if(!out.firstChild)out.textContent='No matching entries.'
 };input.value=query;input.oninput();input.focus()
}
function source(path,anchor){
 const data=sources[path],pre=document.createElement('pre'),a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));a.download=path.split('/').pop();a.textContent='Save '+a.download;
 book.append(a,pre);
 let i=0;
 for(const line of data.split('\n')){
  const row=document.createElement('div');row.textContent=line;row.id='L'+(++i);row.dataset.line=i;
  if(row.id===anchor)row.className='focus';pre.append(row)
 }
}
function show(){
 if(last)saved.set(last,scrollY);
 const key=decodeURIComponent(location.hash.slice(1))||'README.md';
 last=key;let [file,anchor]=key.split(':');
 main.className='';book.replaceChildren();
 book.className=file==='README.md'?'landing':file==='encyclopedia/README.md'?'directory':file==='encyclopedia/scale.md'?'plate':'';
 if(file==='find')find();
 else if(Object.hasOwn(sources,file)){main.className='raw';source(file,anchor)}
 else {
  book.innerHTML=Object.hasOwn(pages,file)?pages[file]:pages['README.md'];
  book.querySelectorAll('img[data-image]').forEach(img=>img.src=pictures[img.dataset.image]);
 }
 document.querySelectorAll('[data-play]').forEach(a=>a.href=url);
 document.title=(book.querySelector('h1')?.innerText||file)+' · Fieldbook';
 scrollTo(0,0);
 const destination=anchor&&document.getElementById(anchor);
 const settle=()=>{if(last===key){if(destination)destination.scrollIntoView();else scrollTo(0,saved.get(key)||0)}};
 settle();Promise.all([...book.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(settle);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(e.target.closest('dialog')){lightbox.close();return}
 if(a?.dataset.photo||(!a&&e.target.matches('img[data-image]'))){
  e.preventDefault();const img=lightbox.querySelector('img');img.src=pictures[a?.dataset.photo||e.target.dataset.image];img.alt=e.target.alt||'Photograph';lightbox.showModal()
 }
});
window.addEventListener('hashchange',show);show();
</script></body></html>"""
DEST.write_text(template.replace('__DATA__',payload))
print(DEST.name,len(pages),'pages',len(pictures),'images',len(sources),'source and evidence files')
