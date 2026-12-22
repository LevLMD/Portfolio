const $=id=>document.getElementById(id), root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const palettes=Object.keys(colors).filter(k=>k!=='ronin'||unlocked);
let palette='day',ink,glint;
function setPalette(next){
 palette=next;
 root.className=next;
 const [name,bg,fg]=colors[next];
 const custom=!['day','night','sumi'].includes(next);
 for(let [k,v] of Object.entries({sky:bg,base:bg,ink:fg,frame:fg,dark:bg}))root.style.setProperty('--'+k,custom?v:'');
 root.classList.toggle('flat',custom);
 ink=custom?fg:next==='sumi'?'#ff354f':'#ffe7c7';glint=custom?fg:next==='sumi'?'#ff7180':'#ffedcb';
 $('theme').setAttribute('aria-label','Choose palette. Current: '+name);
 cache={};dirty=true;
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('kattisam77@gmail.com');$('copy').textContent='Email copied'}catch{prompt('Copy email','kattisam77@gmail.com')}};
const panel=$('panel'),content=$('content');
function show(html){content.innerHTML=html;if(!panel.open)panel.showModal();panel.scrollTop=0}
$('menu').onclick=()=>show(['Home','About me','Projects','Contact','Resume'].map(n=>'<a href="#'+n.split(' ')[0].toLowerCase()+'">'+n+'</a>').join(''));
panel.onclick=e=>{if(e.target.closest('a,button')||e.target===panel)panel.close()};
const projects=[
['Deepfront','Linux','React / Vite / Tailwind','AI Based Linux Distro'],
['TrueThought','Machine learning','Python / NLP / scikit-learn','A Text classification experiment using news articles. Comparing word counts with TF-IDF features and tested logistic regression and multinomial Naive Bayes using grid search.'],
['Game guide','Machine Learning','Conversational AI / Retrieval','A gaming assistant for specific questions about missions, weapons and item locations. The proposed design retrieves relevant guide passages before drafting a walkthrough.'],
['MAADEUS.','Design concept','Art direction / Fashion','A storefront for a cosmic knitwear collection. Wearable art.'],
['Object tracker','Concept','Python / Automation','A personal watchlist for Objects across different brands. The plan is for a timeline.']
];
const models=projects.map(([name,type,stack,description],i)=>{
 const b=document.createElement('button');b.className='card';b.innerHTML='<span>0'+(i+1)+' <span>'+type+'</span></span><canvas width="720" height="320"></canvas><strong>'+name+' <span>↗</span></strong>';
 $('cards').append(b);b.onclick=()=>{study(i);slash()};
 b.onpointermove=e=>{if(reduced||e.pointerType==='touch')return;let r=b.getBoundingClientRect();b.style.transform='rotateY('+((e.clientX-r.left)/r.width-.5)*16+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*16+'deg)'};
 b.onpointerleave=()=>b.style.transform='';
 return model(b,i)
});
const canvas=$('art'),ctx=canvas.getContext('2d'),wolf=new Image(),sheet=new Image();
wolf.src='wolf.png';sheet.src='motion.png';
let W,H,dpr,cache={},mobile,last=0,dirty=true,ready=false;
try{if(palettes.includes(localStorage.palette))palette=localStorage.palette}catch{}
setPalette(palette);startUI();
function resize(){W=innerWidth;H=innerHeight;mobile=W<=760||H<490;dpr=Math.min(devicePixelRatio,2);canvas.width=W*dpr;canvas.height=H*dpr;ctx.scale(dpr,dpr);cache={};dirty=true}
resize();addEventListener('resize',resize);addEventListener('scroll',()=>dirty=true);
function frame(n){
 if(cache[n])return cache[n];
 let a=document.createElement('canvas'),c=a.getContext('2d'),w=n?512:1536,h=n?512:1024;
 a.width=w;a.height=h;c.drawImage(n?sheet:wolf,n?(n-1)%3*512:0,n?Math.floor((n-1)/3)*512:0,w,h,0,0,w,h);
 let data=c.getImageData(0,0,w,h).data;
 let cols=n?133:mobile?129:Math.round(Math.max(180,Math.min(W*.82,H*1.51)/4.6)),rows=Math.floor(cols*h/w*.69);
 a.width=cols*12;a.height=rows*17;c.fillStyle=ink;c.font='bold 18px monospace';c.textBaseline='top';
 let seed=123+n;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let stars=[],fabric={cols,list:[]};
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
 let x=i*w/cols,y=j*h/rows,L=0;
 for(let k=0;k<4;k++)for(let l=0;l<4;l++)L+=data[(Math.floor(y+k*h/rows/4)*w+Math.floor(x+l*w/cols/4))*4]/4080;
 if(L<.032)continue;
 let power=Math.pow(L,.66);c.globalAlpha=Math.min(1,.23+power*1.5);let char=' .:;i!/+tX%#8@▓'[Math.min(14,Math.floor(power*16+random()*1.8))];
 if(!n&&!reduced&&i/cols<.485&&j/rows>.38&&j/rows<.92-i/cols*.61){fabric.list.push([i/cols,j/rows,char,c.globalAlpha]);continue}
 c.fillText(char,i*12,j*17);if(random()<.08)stars.push([i/cols,j/rows]);
 }
 let fade=c.createLinearGradient(0,0,0,a.height);fade.addColorStop(n?.76:.73,'black');fade.addColorStop(1,'transparent');c.globalCompositeOperation='destination-in';c.fillStyle=fade;c.fillRect(0,0,a.width,a.height);return cache[n]={a,stars,fabric}
}
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x);
// The camera, sword, transition and layout share a single reversible timeline.
const ramp=(p,a,b)=>ease(clamp((p-a)/(b-a)));
const main=document.querySelector('main');
const bands=[
 ['about',.205,.265,.375,.435],
 ['projects',.55,.6,.785,.82],
 ['contact',.793,.828,.873,.91],
 ['resume',.885,.933,.995,1.1]
].map(([id,start,enter,leave,end])=>{
 const section=$(id),article=section.querySelector('article');
 const stage=document.createElement('div');stage.className='stage';
 section.append(stage);stage.append(article);
 return {id,section,stage,article,start,enter,leave,end}
});
let distance=0,reshaping=true,previous=NaN;
function measure(){
 const unit=mobile?Math.max(78,H*.41):Math.max(92,H*.148);
 let length=H*8;
 for(const band of bands){
  const available=H-unit-Math.max(36,H*.08);
  const size=band.article.offsetHeight;
  band.offset=unit+Math.max(0,(available-size)*.46);
  band.travel=Math.max(0,size-available);
  length=Math.max(length,(band.travel+H*.24)/(band.leave-band.enter))
 }
 distance=Math.ceil(length);
 main.style.height=(distance+H)+'px';
 for(const b of bands){
  b.section.style.top=(distance*b.start)+'px';
  b.section.style.height=(distance*(Math.min(1,b.end)-b.start)+H)+'px';
  b.section.style.scrollMarginTop=(-distance*(b.enter-b.start))+'px';
 }
 reshaping=false
}
const observer=new ResizeObserver(()=>{reshaping=dirty=true});
bands.forEach(b=>observer.observe(b.article));
addEventListener('resize',()=>{reshaping=true});
function seek(section){
 const b=bands.find(b=>b.section===section);
 if(reshaping)measure();
 scrollTo({top:b?distance*(b.id==='resume'?1:b.enter):0,behavior:reduced?'instant':'smooth'})
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const target=$(a.hash.slice(1));if(!target)return;
 e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);seek(target)
});
addEventListener('hashchange',()=>seek($(location.hash.slice(1))||$('home')));
measure();
if(location.hash&&$(location.hash.slice(1)))requestAnimationFrame(()=>seek($(location.hash.slice(1))));
function layout(p){
 document.getElementById("sword").style.opacity=1-ramp(p,.92,.975);
 for(const b of bands){
  const show=p>=b.start&&p<b.end;
  b.stage.style.visibility=show?'visible':'hidden';
  b.article.inert=!show||p<b.enter-.008||p>b.leave+.016;
  if(!show)continue;
  let reveal=ramp(p,b.start,b.enter),out=ramp(p,b.leave,b.end);
  if(b.id==='resume')out=0;
  const scroll=clamp((p-b.enter)/(b.leave-b.enter));
  b.stage.style.opacity=(b.id==='projects'&&!reduced?1:reveal)*(1-out);
  b.article.style.transform='translateY('+(b.offset-b.travel*scroll+(reduced?0:(1-reveal-out)*H*.085))+'px)';
  if(b.id==='projects'){
   const d=61*reveal;
   b.stage.style.clipPath=reveal>=1||reduced?'none':'polygon(0 '+(60-d)+'%,100% '+(40-d)+'%,100% '+(40+d)+'%,0 '+(60+d)+'%)'
  }
 }
}
function draw(t){
 if(reshaping)measure();
 const p=clamp(scrollY/distance);
 const freeze=p>=.49&&p<=.52;
 layout(p);updateUI(t);
 const gust=reduced?0:ramp(p,.095,.20)*(1-ramp(p,.22,.32));
 const zoom=reduced?1:1+.185*ramp(p,0,.15)-.185*ramp(p,.19,.285);
 const q=ramp(p,.147,.282);
 landscape.draw(t, ramp(p,.19,.33),gust);
 for(const id of ['land','air','near']){
  const el=$(id);el.style.transformOrigin='60% 27%';el.style.transform='scale('+zoom+')'
 }
 $('veil').style.opacity=q*.74;root.style.setProperty('--header',q>.35?'var(--base)':'transparent');
 root.style.setProperty('--contours',.072*q*(1-ramp(p,.39,.49))+.055*ramp(p,.59,.7)*(1-ramp(p,.85,.97)));
 ctx.clearRect(0,0,W,H);
 const quiet=ramp(p,.399,.49)*(1-ramp(p,.523,.59));
 const centerStage=ramp(p,.38,.47)*(1-ramp(p,.55,.606));
 const side=.74-.48*ramp(p,.50,.60)+.48*ramp(p,.78,.827);
 let center=mobile?.5:side+( .5-side)*centerStage;
 const vanish=ramp(p,.875,.955);
 const phase=ramp(p,.235,.30)+ramp(p,.326,.40)+ramp(p,.414,.479)+ramp(p,.521,.552)+ramp(p,.655,.755)+ramp(p,.786,.848);
 if(!reduced&&Number.isFinite(previous)&&(previous<.544)!==(p<.544))slash(true);
 previous=p;
 function layer(n,alpha){
  if(alpha<=0||vanish>=1)return;
  const {a,stars,fabric}=frame(n);
  let w=Math.min(H*1.51,W*.85),cx=W*.461,top=H*.027;
  if(mobile){w=Math.min(W*1.48,H*1.28);cx=W*.347;top=(H-w*a.height/a.width)*.53}
  const full=mobile?Math.min(W*.98,H*.79):Math.min(W*.8,H*.885);
  const standard=mobile?Math.min(W*.94,H*.328):Math.min(H*.84,W*.49);
  const poseWidth=standard+(full-standard)*centerStage;
  const Y=mobile?Math.max(66,H*.08)*(1-centerStage)+centerStage*(H-full)*.51:(H-poseWidth)*.54;
  if(n===0){
   const anchor=W*(mobile?.56:.59);
   cx=anchor+(cx-anchor)*zoom;top=.27*H+(top-.27*H)*zoom;w*=zoom;
   cx+=(W*(mobile?.38:.68)-cx)*q;top+=(Y-top)*q;w+=(standard*1.44-w)*q
  }else{w=poseWidth;cx=W*center;top=Y}
  const height=w*a.height/a.width,left=cx-w/2;
  ctx.save();ctx.globalAlpha=alpha*(1-vanish);
  if(!n){
   landscape.silhouette(left,top,w,height,alpha);
   if(!reduced)landscape.cloth(t,fabric,left,top,w,height,alpha)
  }
  ctx.drawImage(a,left,top,w,height);
  if(!reduced&&!freeze&&quiet<.99){
   ctx.fillStyle=glint;ctx.font='bold '+w/(n?115:185)+'px monospace';
   stars.forEach(([x,y],j)=>{let u=(t*.0006+j*.617)%1;if(u<.16){ctx.globalAlpha=alpha*Math.sin(u*19.6)*(1-quiet)*(1-vanish);ctx.fillText('+',left+x*w,top+y*height)}})
  }
  if(n===2||n===3||n===6){
   const f=n===2?ramp(p,.34,.4):n===3?ramp(p,.432,.49):1-ramp(p,.84,.886);
   const [x,y]=n===2?[.337+.092*f,.318+.143*f]:n===3?[.69-.595*f,.137-.04*Math.sin(f*Math.PI)]:[.52+.144*f,.66+.103*f];
   shine(left+w*x,top+height*y,w*.052,alpha*(1-vanish)*(n===6?f:1))
  }
  ctx.restore()
 }
 let n=Math.floor(phase),mix=phase-n;
 if(reduced)mix=Math.round(mix);
 layer(n,1-mix);layer(n+1,mix);
 const mask=ctx.createLinearGradient(0,0,0,H);
 mask.addColorStop(.64+.21*q,'#000');mask.addColorStop(.94+.06*q,'transparent');
 ctx.globalCompositeOperation='destination-in';ctx.fillStyle=mask;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
 cinematic(p,quiet,centerStage);
 models.forEach(fn=>fn(reduced?0:t*.00043))
}
function loop(t){if(dirty||(!reduced&&t-last>48)){draw(t);last=t;dirty=false}requestAnimationFrame(loop)}
Promise.all([wolf.decode(),sheet.decode()]).then(()=>{if(!reduced)canvas.animate([{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0)'}],{duration:740,easing:'ease-out'});loop(performance.now())});
