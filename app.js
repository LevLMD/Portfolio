const $=id=>document.getElementById(id), root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const palettes = ['day','sumi','night'];
const names = {day:'Crimson and cream', sumi:'Black and crimson', night:'Indigo and peach'};
let palette='day', ink, glint;
function setPalette(next){
 palette=next;
 root.classList.toggle('night',next==='night');
 root.classList.toggle('sumi',next==='sumi');
 ink=next==='sumi'?'#ff354f':'#ffe7c7';
 glint=next==='sumi'?'#ff7180':'#ffedcb';
 const label=names[next]+' • Switch to '+names[palettes[(palettes.indexOf(next)+1)%3]];
 $('theme').title=label;
 $('theme').setAttribute('aria-label',label);
 cache={};
 dirty=true;
}
$('theme').onclick=()=>{
 setPalette(palettes[(palettes.indexOf(palette)+1)%3]);
 try{localStorage.palette=palette}catch{}
};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('kattisam77@gmail.com');$('copy').textContent='Email copied'}catch{prompt('Copy email','kattisam77@gmail.com')}};
const panel=$('panel'),content=$('content');
function show(html){content.innerHTML=html;panel.showModal()}
$('menu').onclick=()=>show(['Home','About me','Projects','Contact','Resume'].map(n=>'<a href="#'+n.split(' ')[0].toLowerCase()+'">'+n+'</a>').join(''));
panel.onclick=e=>{if(e.target.closest('a,button')||e.target===panel)panel.close()};
const projects=[
['MAADEUS.','Design concept','Art direction / Fashion','A storefront for a cosmic knitwear collection. The landing page pairs crimson halftone textures with orbital lines. The collection view switches to a numbered grid so shoppers can compare eight designs.'],
['ZAMN SMP','Web development','React / Vite / Tailwind','A home for a six-person gaming group. Each member gets a separate visual theme, connected through smooth scrolling and a shared neon cursor.'],
['News classifier','Machine learning','Python / NLP / scikit-learn','A text classification experiment using news articles. I compared word counts with TF-IDF features and tested logistic regression and multinomial Naive Bayes using grid search.'],
['Game guide','Concept','Conversational AI / Retrieval','A gaming assistant for specific questions about missions, weapons and item locations. The proposed design retrieves relevant guide passages before drafting a walkthrough.'],
['Price tracker','Concept','Python / Automation','A personal watchlist for clothing across different brands. The plan is to record price changes and send an email when a saved item drops in price.']
];
const models=projects.map(([name,type,stack,description],i)=>{
 const b=document.createElement('button');b.className='card';b.innerHTML='<span>0'+(i+1)+' <span>'+type+'</span></span><canvas width="720" height="320"></canvas><strong>'+name+' <span>↗</span></strong>';
 $('cards').append(b);b.onclick=()=>show('<label>'+type+'</label><h2>'+name+'</h2><p>'+description+'</p>'+stack);
 b.onpointermove=e=>{if(reduced||e.pointerType==='touch')return;let r=b.getBoundingClientRect();b.style.transform='rotateY('+((e.clientX-r.left)/r.width-.5)*16+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*16+'deg)'};
 b.onpointerleave=()=>b.style.transform='';
 let c=b.querySelector('canvas').getContext('2d'),points=[];
 for(let j=0;j<66;j++)for(let k=0;k<26;k++){
 let u=j*Math.PI/33,v=k*Math.PI/13,x=Math.cos(u),y=Math.sin(u),a=Math.cos(v),s=Math.sin(v),r=.76+.27*a;
 points.push([[x*a*.85,s*.85,y*a*.85],[x*r,s*.34,y*r],[x*(.78+.23*Math.cos(3*u+v)),.45*Math.sin(3*u+v),y*(.78+.23*Math.cos(3*u+v))],[(2+Math.cos(3*u))*.32*Math.cos(2*u)+.14*a,.33*Math.sin(3*u)+.14*s,(2+Math.cos(3*u))*.32*Math.sin(2*u)+.13*s],[x*(.78+.2*a),.47*Math.sin(u*2)+s*.19,y*(.78+.2*a)]][i]);
 if(!i&&k<6)points.push([1.25*x+k*.045*x,0,1.25*y+k*.045*y])}
 return t=>{let box=b.getBoundingClientRect();if(box.bottom<0||box.top>innerHeight)return;
 c.clearRect(0,0,720,320);c.fillStyle=ink;c.font='bold 12px monospace';let f=Math.cos(t),g=Math.sin(t);
 for(let [x,y,z] of points){let X=x*f+z*g,Z=z*f-x*g,Y=y*.91+Z*.4,D=Z*.91-y*.4,R=140/(1.08-D*.17);c.globalAlpha=Math.min(1,.55+D*.38);c.fillText('.:-=+*#%@'[Math.max(0,Math.min(8,Math.floor(4+D*3.6)))],360+(X*.94+Y*.34)*R,160+(Y*.94-X*.34)*R)}
 }
});
const canvas=$('art'),ctx=canvas.getContext('2d'),wolf=new Image(),sheet=new Image();
wolf.src='wolf.png';sheet.src='motion.png';
let W,H,dpr,cache={},mobile,last=0,dirty=true,ready=false;
try{if(palettes.includes(localStorage.palette))palette=localStorage.palette}catch{}
setPalette(palette);
function resize(){W=innerWidth;H=innerHeight;mobile=W<=760;dpr=Math.min(devicePixelRatio,2);canvas.width=W*dpr;canvas.height=H*dpr;ctx.scale(dpr,dpr);cache={};dirty=true}
resize();addEventListener('resize',resize);addEventListener('scroll',()=>dirty=true);
function frame(n){
 if(cache[n])return cache[n];
 let a=document.createElement('canvas'),c=a.getContext('2d'),w=n?512:1536,h=n?512:1024;
 a.width=w;a.height=h;c.drawImage(n?sheet:wolf,n?(n-1)%3*512:0,n?Math.floor((n-1)/3)*512:0,w,h,0,0,w,h);
 let data=c.getImageData(0,0,w,h).data;
 let cols=n?133:mobile?129:Math.round(Math.max(180,Math.min(W*.82,H*1.51)/4.6)),rows=Math.floor(cols*h/w*.69);
 a.width=cols*12;a.height=rows*17;c.fillStyle=ink;c.font='bold 18px monospace';c.textBaseline='top';
 let stars=[];
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
 let x=i*w/cols,y=j*h/rows,L=0;
 for(let k=0;k<4;k++)for(let l=0;l<4;l++)L+=data[(Math.floor(y+k*h/rows/4)*w+Math.floor(x+l*w/cols/4))*4]/4080;
 if(L<.032)continue;
 let power=Math.pow(L,.66);c.globalAlpha=Math.min(1,.23+power*1.5);let char=' .:;i!/+tX%#8@▓'[Math.min(14,Math.floor(power*16+Math.random()*1.8))];
 c.fillText(char,i*12,j*17);if(Math.random()<.08)stars.push([i/cols,j/rows]);
 }
 let fade=c.createLinearGradient(0,0,0,a.height);fade.addColorStop(n?.76:.73,'black');fade.addColorStop(1,'transparent');c.globalCompositeOperation='destination-in';c.fillStyle=fade;c.fillRect(0,0,a.width,a.height);return cache[n]={a,stars}
}
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x);
function draw(t){
 let y=scrollY,A=$('about').offsetTop,P=$('projects').offsetTop,C=$('contact').offsetTop,R=$('resume').offsetTop;
 if(mobile)for(const id of ['about','projects','contact','resume']){
  const section=$(id);
  section.style.setProperty('--offset',Math.max(-H,y-section.offsetTop-(id==='projects'?0:section.querySelector('article').offsetTop))+'px');
 }
 let q=ease(clamp(y/A)),side=ease(clamp((y-A)/(P-A))),back=ease(clamp((y-C+H)/H));
 let phase=y<A?2*y/A:y<P?2+(y-A)/(P-A):y<C?3+2*(y-P)/(C-P):5+2*(y-C)/(R-C);
 phase=Math.min(7,Math.max(0,phase));
 let base=Math.floor(phase),mix=ease(clamp((phase-base-.18)/.67));
 if(reduced)mix=Math.round(mix);
 $('veil').style.opacity=q*.68;root.style.setProperty('--header',q>.35?'var(--base)':'transparent');
 ctx.clearRect(0,0,W,H);
 function layer(index,opacity){
 if(!opacity)return;
 let n=index%7,{a,stars}=frame(n);
 let width=n?Math.min(H*.88,W*.50):Math.min(H*1.51,W*.85),height=width*a.height/a.width;
 let center=W*(.461+q*(.279-.48*side+.48*back)),top=n?(H-height)*.52:H*.027;
 if(mobile){width=n?Math.min(W,H*.51):Math.min(W*1.48,H*1.28);height=width*a.height/a.width;center=W*(n?.5:.347);top=n?H*.055:(H-height)*.53}
 else if(!n){width*=1-.42*q;height*=1-.42*q;top+=q*H*.21}
 if(mobile && q>0){
  const size=Math.min(W,H*.37);
  width+=(size*(n?1:1.5)-width)*q;
  height=width*a.height/a.width;
  center+=(W*(n?.5:.37)-center)*q;
  top+=(Math.max(72,H*.085)-top)*q;
 }
 let left=center-width/2;
 ctx.save();ctx.globalAlpha=opacity;ctx.drawImage(a,left,top,width,height);
 if(!reduced){ctx.fillStyle=glint;ctx.font='bold '+width/(n?115:185)+'px monospace';stars.forEach(([x,y],j)=>{let p=(t*.0006+j*.617)%1;if(p<.16){ctx.globalAlpha=opacity*Math.sin(p*19.6);ctx.fillText(j%2?'+':':',left+x*width,top+(y+.008)*height)}})}
 ctx.restore();
 }
 layer(base,1-mix);layer(base+1,mix);
 if(!reduced&&Math.abs(phase-3.9)<.38){let u=(phase-3.52)/.76;ctx.save();ctx.globalAlpha=Math.sin(u*Math.PI);ctx.strokeStyle=glint;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(W*u,H*(.89-u*.73));ctx.quadraticCurveTo(W*(u-.25),H*(1.14-u*.73),W*(u-.53),H*(1.2-u*.73));ctx.stroke();ctx.restore()}
 let grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(mobile?.61:.655+.2*q,'#000');grad.addColorStop(.94+.06*q,'transparent');ctx.globalCompositeOperation='destination-in';ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
 models.forEach(fn=>fn(reduced?0:t*.00043));
}
function loop(t){if(dirty||(!reduced&&t-last>48)){draw(t);last=t;dirty=false}requestAnimationFrame(loop)}
Promise.all([wolf.decode(),sheet.decode()]).then(()=>loop(0));
