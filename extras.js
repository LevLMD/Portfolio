const colors={
 day:['Crimson & cream','#510710','#ffecd0'],sumi:['Black & crimson','#10070b','#ff5369'],night:['Indigo & peach','#211a44','#ffc7a8'],
 jade:['Jade','#091d16','#a4dcac'],imperial:['Imperial','#eadfc7','#983b2c'],glacier:['Glacier','#101e35','#a2d5ff'],obsidian:['Obsidian','#121212','#c9c9c9'],royal:['Royal','#241436','#dcb4ff'],gold:['Antique gold','#1c160c','#dbb369'],ronin:['Moonrise','#19132b','#ff9183']
};
let unlocked=false;
try{unlocked=localStorage.ronin==='1'}catch{}
function choose(){
 show('<h2>Palette</h2><div class="swatches">'+palettes.map(key=>{
 const [name,bg,fg]=colors[key];return '<button data-color="'+key+'" style="color:'+fg+';background:'+bg+'">'+(palette===key?'✓ ':'')+name+'</button>'
 }).join('')+'</div>');
 content.querySelectorAll('button').forEach(b=>b.onclick=()=>{setPalette(b.dataset.color);try{localStorage.palette=palette}catch{}panel.close()})
}
const sections=[...document.querySelectorAll('section')];
function terminal(){
 show('<h2>Terminal</h2><pre id="log" aria-live="polite"></pre><form id="shell"><label for="cmd">~/sameer $ </label><input id="cmd" autocomplete="off" autocapitalize="off" spellcheck="false"><button>↵</button></form>');
 const help='home · about · projects · skills · contact · resume · theme · sound · clear · exit\nHint: a masterless samurai.';
 $('log').textContent=help;$('cmd').focus();
 $('shell').onsubmit=e=>{
 e.preventDefault();const cmd=$('cmd').value.trim().toLowerCase();$('cmd').value='';
 if(sections.some(s=>s.id===cmd)){panel.close();$(cmd).scrollIntoView();return}
 if(cmd==='exit')return panel.close();
 if(cmd==='theme')return choose();
 if(cmd==='clear'){$('log').textContent='';return}
 let reply=help;
 if(cmd==='skills')reply=document.querySelector('#resume p:last-of-type').textContent;
 if(cmd==='sound'){sound();reply=audioOn?'Sound on':'Sound off'}
 if(cmd==='ronin'){if(!palettes.includes(cmd))palettes.push(cmd);setPalette(cmd);try{localStorage.ronin='1';localStorage.palette=cmd}catch{}reply='Moonrise unlocked.'}
 $('log').textContent+='\n$ '+cmd+'\n'+reply;$('log').scrollTop=$('log').scrollHeight;
 }
}
function study(i){
 const [name,type,stack,desc]=projects[i],[why,challenge,steps,examples]=studies[i];
 show('<label>'+type+'</label><h2>'+name+'</h2><p>'+desc+'</p><h3>Motivation</h3><p>'+why+'</p><h3>Stack</h3><p>'+stack+'</p><h3>Illustrative architecture</h3><div id="path"></div><h3>Try a sample</h3><div class="samples"></div><output id="result" aria-live="polite"></output><button class="action" id="step">Next step →</button><h3>Design challenge</h3><p>'+challenge+'</p><details><summary>Example video walkthrough</summary><video controls playsinline muted preload="none" aria-label="'+name+' sample walkthrough" src="flow'+i+'.mp4"></video></details><a class="github" target="_blank" rel="noopener" href="https://github.com/LevLMD">GitHub / LevLMD ↗</a>');
 let sample=0,n=0;
 function paint(){
 $('result').textContent=examples[sample][n];
 $('step').textContent=n===3?'Replay ↺':'Next step →';
 [...$('path').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===n));
 [...content.querySelector('.samples').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===sample));
 }
 function add(dest,title,fn){const b=document.createElement('button');b.textContent=title;b.onclick=()=>{fn();paint()};dest.append(b)}
 steps.forEach((s,k)=>add($('path'),s,()=>n=k));
 examples.forEach((ex,k)=>add(content.querySelector('.samples'),ex[0],()=>{sample=k;n=0}));
 $('step').onclick=()=>{n=(n+1)%4;paint()};paint()
}
let audioOn=false,ac,wind;
function sound(){
 if(!ac){
 ac=new AudioContext();let buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=buf.getChannelData(0);
 for(let j=0;j<d.length;j++)d[j]=Math.random()*2-1;
 let src=ac.createBufferSource(),filter=ac.createBiquadFilter();src.buffer=buf;src.loop=true;filter.frequency.value=440;
 wind=ac.createGain();wind.gain.value=0;src.connect(filter).connect(wind).connect(ac.destination);src.start()
 }
 ac.resume();audioOn=!audioOn;wind.gain.setTargetAtTime(audioOn?.095:0,ac.currentTime,.15);
 $('sound').textContent=audioOn?'Sound on':'Sound off'
}
let lastCut=-1000;
function slash(){
 const now=performance.now();if(now-lastCut<470)return;lastCut=now;
 if(audioOn){
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
 o.frequency.value=1850;o.frequency.exponentialRampToValueAtTime(490,t+.24);g.gain.value=.045;g.gain.exponentialRampToValueAtTime(.0001,t+.42);o.connect(g).connect(ac.destination);o.start();o.stop(t+.44)
 }
 if(reduced)return;
 const cut=document.createElement('div');cut.className='cut';(panel.open?panel:document.body).append(cut);
 for(let j=0;j<40;j++){
 const e=document.createElement('b');cut.append(e);e.style.left=25+Math.random()*50+'%';
 e.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d('+(Math.random()*160-80)+'px,'+(Math.random()*270-135)+'px,0)',opacity:0}],{duration:300+Math.random()*380,fill:'forwards'})
 }
 setTimeout(()=>cut.remove(),720);
 $('pulse').animate([{offsetDistance:'0%',opacity:1},{offsetDistance:'100%',opacity:.1}],850)
}
let pointer={x:-500,y:-500,time:-5000},active=0;
function startUI(){
 $('theme').onclick=choose;$('theme').title='Choose palette';
 $('sound').onclick=sound;$('term').onclick=terminal;
 panel.onclose=()=>{content.querySelector('video')?.pause()};
 panel.onclick=e=>{if(e.target.closest('a,#close')||e.target===panel)panel.close()};
 document.addEventListener('keydown',e=>{
 if(panel.open||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='~'||e.key==='\u0060'){e.preventDefault();terminal();return}
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();sections[Math.min(4,Math.max(0,active+(e.key==='ArrowDown'?1:-1)))].scrollIntoView()}
 });
 addEventListener('pointermove',e=>{if(!reduced)pointer={x:e.clientX,y:e.clientY,time:performance.now()}});
 if(!reduced)document.querySelectorAll('header button, .link,footer a').forEach(b=>{
 b.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){let r=b.getBoundingClientRect();b.style.translate=(e.clientX-r.left-r.width/2)*.18+'px '+(e.clientY-r.top-r.height/2)*.22+'px'}});b.onpointerleave=()=>b.style.translate=''
 });
 const topo=$('topo'),g=topo.getContext('2d');
 for(let k=0;k<65;k++){
 g.beginPath();
 for(let x=0;x<=1600;x+=6){let y=k*18-120+65*Math.sin(x/174+k*.06)+39*Math.sin(x/84-k*.09)+15*Math.cos(x/42+k*.07);g.lineTo(x,y)}
 g.strokeStyle='white';g.stroke()
 }
}
function updateUI(t){
 let p=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
 $('blade').style.transform='translateY('+(-106*p)+'px)';
 $('sword').setAttribute('aria-valuenow',Math.round(p*100));
 if(!reduced)$('topo').style.translate=(pointer.x/W*12-8)+'px '+(-p*75+pointer.y/H*12+Math.sin(t/4000)*7)+'px';
 let i=sections.filter(s=>s.offsetTop<=scrollY+H*.43).length-1;
 if(i>=0&&active!==i){active=i;slash();let h=sections[i]?.querySelector('h1');
 if(h&&!reduced){let original=h.dataset.original||h.textContent;h.dataset.original=original;h.setAttribute('aria-label',original);
 let j=0;clearInterval(h.timer);h.timer=setInterval(()=>{h.textContent=original.slice(0,j)+original.slice(j).replace(/./g,()=>'#%*+01'[Math.floor(Math.random()*6)]);if(j++>=original.length)clearInterval(h.timer)},42)}
 }
}
function model(button,i){
 const c=button.querySelector('canvas').getContext('2d'),a=document.createElement('canvas');a.width=120;a.height=40;
 const g=a.getContext('2d',{willReadFrequently:true}),{sin,cos,PI}=Math;
 function oval(x,y,w,h,l,r=0){g.fillStyle='rgb('+l+','+l+','+l+')';g.beginPath();g.ellipse(x,y,w,h,r,0,2*PI);g.fill()}
 return t=>{
 let box=button.getBoundingClientRect();if(box.bottom<0||box.top>H)return;
 c.clearRect(0,0,720,320);c.fillStyle=ink;c.textAlign='center';c.font='bold 18px monospace';
 g.clearRect(0,0,120,40);g.save();g.translate(60,20+sin(t*3)*1.4);
 if(i===0){
 g.translate(-23,0);
 oval(0,-8,10,9,140);oval(0,4,16,13,124);oval(0,5,11,10,240);
 for(let s of [-1,1]){oval(s*4,-9,3,3,255);oval(s*4,-9,1.3,1.7,0);oval(s*10,14,7,3,204,s*.23);oval(s*14,3,3,7,110,s*.37)}
 oval(0,-5,6,2,255);
 ['> deepfront','[ok] kernel','[ok] agent','ready _'].forEach((v,j)=>{if(reduced||t*2%6>j)c.fillText(v,510,108+j*38)})
 }else if(i===1){
 g.scale(.86+.14*cos(t*2),1);
 for(let s of [-1,1]){
 oval(s*12,0,11,14,109);
 for(let k=0;k<8;k++){const u=k*.72+t*s;oval(s*(12+9*cos(u)),10*sin(u),6,4,175+60*cos(u),u)}
 for(let k=0;k<6;k++)oval(s*(10+4*sin(k+t)),k*4-10,5,1.2,33,s*cos(k+t))
 }
 c.fillText('goal',70+90*(t%1),125);c.fillText('→ sports',590,125);c.fillText('chip',70+90*((t+.5)%1),205);c.fillText('→ tech',590,205)
 }else if(i===2){
 oval(0,-3,29,9,180);
 for(let s of [-1,1]){
 oval(s*22,2,10,13,178,s*.48);oval(s*9,2,5,4,65);oval(s*9,2,3,2,245);
 for(let j=0;j<3;j++){let x=s*(40+7*sin(t+j)),y=13*sin(t+j*2);g.strokeStyle='#777';g.beginPath();g.moveTo(s*29,0);g.lineTo(x,y);g.stroke();oval(x,y,2,1.7,255)}
 }
 g.fillStyle='black';g.fillRect(-23,-5,10,2);g.fillRect(-19,-8,3,8);for(let j=0;j<4;j++)oval(18+4*cos(j*PI/2),-4+3*sin(j*PI/2),1.7,1.4,0)
 }else if(i===3){
 g.rotate(-.23);
 for(let k=0;k<2;k++){
 if(k===1)for(let j=-14;j<=14;j++){let r=20*Math.sqrt(1-j*j/210);oval(0,j,r,1,140+70*sin(j*1.5+t));oval(-r*.4,j,r*.4,.8,218+36*cos(j+t))}
 for(let u=k?0:PI;u<(k?PI:2*PI);u+=.027)for(let r of [34,37,42])oval(r*cos(u),r*.16*sin(u),.66,.55,180+70*cos(t+u*5))
 }
 }else{
 g.translate(-24,0);
 for(let j=1;j<5;j++)for(let u=0;u<6.29;u+=.05)oval(j*5*cos(u),j*3.6*sin(u),.6,.55,138);
 for(let j=0;j<21;j++)oval(j*cos(t*3),j*.72*sin(t*3),1,.75,255);
 oval(9,-6,2,1.6,255);
 for(let j=0;j<=35;j++)if(reduced||j<t*14%50)oval(27+j,-7+j*.34+sin(j*.52)*2,1,.8,240)
 c.fillText('₹ 2,800',485,275)
 }
 g.restore();
 let data=g.getImageData(0,0,120,40).data;c.font='bold 10px monospace';
 for(let j=0;j<4800;j++){let v=data[j*4]*data[j*4+3]/255;if(v>14)c.fillText(' .:-=+*#%@'[Math.ceil(v/29)],j%120*6,Math.floor(j/120)*8+8)}
 }
}
function scatter(a,x,y,w,h,t,phase){
 const f=1-clamp((t-pointer.time-100)/740),r=85+55*(1-clamp(Math.abs(phase-4)));
 if(reduced||!f||pointer.x<x-r||pointer.x>x+w+r||pointer.y<y-r||pointer.y>y+h+r){ctx.drawImage(a,x,y,w,h);return}
 const u=pointer.x,v=pointer.y;
 ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.moveTo(u+r,v);ctx.arc(u,v,r,0,Math.PI*2,true);ctx.clip('evenodd');ctx.drawImage(a,x,y,w,h);ctx.restore();
 const dx=w*12/a.width,dy=h*17/a.height;
 for(let j=Math.max(0,Math.floor((v-r-y)/dy));j<Math.min(a.height/17,(v+r-y)/dy);j++)
 for(let k=Math.max(0,Math.floor((u-r-x)/dx));k<Math.min(a.width/12,(u+r-x)/dx);k++){
 let X=x+k*dx,Y=y+j*dy,d=Math.hypot(X-u,Y-v);if(d>r+dy)continue;
 let b=f*(1-clamp(d/r))**2*r*.84,ang=Math.atan2(Y-v,X-u)+Math.sin(j*47+k*13+t*.003);
 ctx.drawImage(a,k*12,j*17,12,17,X+b*Math.cos(ang),Y+b*Math.sin(ang),dx,dy)
 }
}
