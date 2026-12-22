const playButton=document.getElementById('music'), picker=document.getElementById('song');
const jukebox=document.getElementById('jukebox'),record=document.getElementById('record');
let localSong='';
function stopTrack(){
 record.replaceChildren();jukebox.hidden=true;document.getElementById('musicNote').textContent='';
 if(localSong)URL.revokeObjectURL(localSong);
 localSong='';playButton.classList.remove('playing');
 playButton.setAttribute('aria-expanded','false');playButton.setAttribute('aria-label','Play Outlaws From the West');
 playButton.title='Outlaws From the West';
}
function openTrack(){
 jukebox.hidden=false;playButton.classList.add('playing');
 playButton.setAttribute('aria-expanded','true');playButton.setAttribute('aria-label','Stop music');playButton.title='Stop music';
}
playButton.onclick=()=>{
 if(!jukebox.hidden){stopTrack();return}
 jukebox.querySelector('strong').textContent='Outlaws From the West';
 jukebox.querySelector('small').textContent='Woody Jackson';
 jukebox.querySelector('a').hidden=false;
 const video=document.createElement('iframe');video.title='Outlaws From the West — Woody Jackson';
 video.allow='autoplay; encrypted-media; picture-in-picture';video.referrerPolicy='strict-origin-when-cross-origin';
 video.src='https://open.spotify.com/embed/album/5dviMubNHPCzQfmJcLtSMr?theme=0';
 openTrack();record.append(video)
};
document.getElementById('muteTrack').onclick=()=>{stopTrack();playButton.focus()};
document.getElementById('chooseTrack').onclick=()=>picker.click();
picker.onchange=()=>{
 const file=picker.files[0];if(!file)return;
 stopTrack();openTrack();picker.value='';
 jukebox.querySelector('strong').textContent=file.name;
 jukebox.querySelector('small').textContent='Local audio';
 jukebox.querySelector('a').hidden=true;
 localSong=URL.createObjectURL(file);const audio=new Audio(localSong);audio.controls=true;
 record.append(audio);audio.play().catch(()=>{document.getElementById('musicNote').textContent='Use the player controls or choose another file.'})
};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.open&&!jukebox.hidden)stopTrack()});
const living=(()=>{
 const surface=document.getElementById('edge'),g=surface.getContext('2d');
 let key='',color='',travel=0,cut=-5000,nav=-5000,previous='',lastTime=0;
 const {sin,cos,PI,min,max,abs}=Math;
 function sword(){
  const icon=document.createElement('canvas');icon.width=icon.height=42;
  const c=icon.getContext('2d');
  c.lineCap='round';c.strokeStyle='#110c13';c.lineWidth=2;c.fillStyle='#fff6dd';
  c.beginPath();c.moveTo(2,2);c.quadraticCurveTo(8,14,25,29);c.lineTo(29,25);c.quadraticCurveTo(12,12,2,2);c.closePath();c.stroke();c.fill();
  function stroke(x,y,u,v,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  stroke(27,27,38,38,6,'#130f14');stroke(27,27,38,38,3,color);
  for(let j=30;j<38;j+=3)stroke(j-1,j+1,j+1,j-1,1.4,'#1b1015');
  stroke(21,32,32,21,5,'#160f13');stroke(21,32,32,21,2.5,color);
  root.style.setProperty('--sword-cursor','url('+icon.toDataURL()+') 2 2,auto')
 }
 function hit(){if(!reduced)cut=performance.now()}
 function expand(){if(!reduced)nav=performance.now()}
 function render(t,p){
  const id=[W,H,palette,dpr].join();
  if(id!==key){
   key=id;color=getComputedStyle(root).getPropertyValue('--frame').trim()||ink;
   surface.width=W*dpr;surface.height=H*dpr;g.scale(dpr,dpr);sword();previous=''
  }
  const m=mobile?6:9.5,r=mobile?14:min(34,W*.02),w=W-2*m,h=H-2*m;
  const x=pointer.x<0?W/2:pointer.x,y=pointer.y<0?H*.1:pointer.y;
  // Follow the ray from the centre through the pointer out to the frame.
  const dx=x-W/2,dy=y-H/2,k=min(w/2/max(.01,abs(dx)),h/2/max(.01,abs(dy)));
  const X=w/2+dx*k,Y=h/2+dy*k,perimeter=2*(w+h);
  let dest=abs(Y)<.1?X:abs(X-w)<.1?w+Y:abs(Y-h)<.1?w+h+w-X:perimeter-Y;
  let delta=dest-travel;delta-=Math.round(delta/perimeter)*perimeter;
  travel+=delta*(1-Math.exp(-min(60,t-lastTime)/72));lastTime=t;
  const age=p>=.535&&p<=.604?(p-.535)/.069:(t-cut)/1000,move=clamp((t-nav)/730);
  const signature=[key,Math.round(travel),Math.round(p*4000),Math.round(x),Math.round(y),age<1||move<1?t:0].join();
  if(previous===signature)return;previous=signature;
  g.clearRect(0,0,W,H);g.save();
  const zoom=sin(move*PI)**2;
  g.translate(W/2,H/2);g.scale(1+zoom*64/W,1+zoom*64/H);g.translate(-w/2,-h/2);
  g.fillStyle=g.strokeStyle=color;g.lineWidth=mobile?4:5;g.beginPath();g.roundRect(0,0,w,h,r);g.stroke();
  const mark=(x,y,X,Y)=>{g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
  g.lineWidth=1;
  for(let i=0;i<4;i++){
   g.save();g.translate(i%2?w:0,i>1?h:0);g.scale(i%2?-1:1,i>1?-1:1);
   let d=mobile?9:15;
   mark(d,d,d+10,d);mark(d,d,d,d+10);g.fillRect(d+3,d+3,2,2);g.restore()
  }
  for(let side=0;side<2;side++){
   g.save();if(side){g.translate(w,h);g.rotate(PI)}
   const mid=h*.5;
   g.font=(mobile?'9':'12')+'px serif';g.textAlign='center';g.textBaseline='middle';
   const words=side?'風林火山':'一意専心';
   for(let j=0;j<4;j++){
    const pos=mid+(j-1.5)*(mobile?12:16);
    g.save();g.translate(mobile?9:13,pos);if(side)g.rotate(PI);g.fillText(words[side?3-j:j],0,0);g.restore()
   }
   for(let j=-15;j<=15;j++){
    const z=mid+(j*10+(p*300)%10);
    if(abs(z-mid)<42||abs(z-mid)>h*.31)continue;
    const major=(j-Math.floor(p*30))%5===0;
    g.globalAlpha=major?.88:.42;mark(2,z,major?11:6,z)
   }
   g.globalAlpha=1;
   if(!mobile){
    const value=side?y:x;
    g.font='bold 9px monospace';g.textAlign='left';
    g.save();if(side){g.translate(w*.39,15);g.rotate(PI)}else g.translate(w*.35,12);
    g.fillText((side?'Y ':'X ')+String(Math.round(value)).padStart(4,'0'),0,0);g.restore()
   }
   g.restore()
  }
  g.save();g.font='bold 9px monospace';g.textAlign='center';
  if(mobile)g.fillText('X '+Math.round(x)+'   Y '+Math.round(y),w/2,14);
  g.restore();
  // A clipped moving highlight traces the rounded path.
  if(!reduced){
   const s=(travel%perimeter+perimeter)%perimeter;
   const px=s<w?s:s<w+h?w:s<2*w+h?2*w+h-s:0;
   const py=s<w?0:s<w+h?s-w:s<2*w+h?h:perimeter-s;
   const glow=g.createRadialGradient(px,py,0,px,py,61);
   glow.addColorStop(0,'white');glow.addColorStop(.24,'#ffffffde');glow.addColorStop(1,'#ffffff00');
   g.strokeStyle=glow;g.shadowBlur=13;g.shadowColor=color;g.lineWidth=mobile?5:7;
   g.beginPath();g.roundRect(0,0,w,h,r);g.stroke();g.shadowBlur=0
  }
  if(age>=0&&age<1){
   const spread=Math.min(1,age*7)*(1-ease(clamp((age-.22)/.78)));
   const rise=.445;
   for(let sign of [-1,1]){
    const run=min(w/2,h/2/rise);
    g.save();g.translate(w/2+sign*run,h/2-sign*run*rise);
    if(run<w/2)g.rotate(PI/2);
    g.clearRect(-24,-59*spread,48,118*spread);
    g.font='bold 11px monospace';
    for(let j=-10;j<=10;j++){
     const a=j*13.43+sign*4;
     g.globalAlpha=.88;g.fillText(':/+#*'[Math.abs(j)%5],-3+sin(a)*spread*49,j*5+cos(a)*spread*33)
    }
    g.restore()
   }
  }
  g.restore()
 }
 return {render,hit,expand}
})();

// Local, screen-aligned targeting grid. Only repaint while the pointer is active.
addEventListener('DOMContentLoaded',()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const layer=document.createElement('canvas'),g=layer.getContext('2d');
 layer.id='aimGrid';layer.setAttribute('aria-hidden','true');
 document.body.append(layer);
 const size=384,R=size/2,step=32,cells=new Map();
 let x,y,last,frame,ratio;
 function clear(){
  cancelAnimationFrame(frame);frame=0;cells.clear();layer.hidden=true
 }
 function paint(now){
  frame=0;
  const fade=Math.min(1,Math.max(0,(last+1050-now)/650));
  if(!fade||motion.matches){clear();return}
  const scale=Math.min(2,devicePixelRatio);
  if(scale!==ratio){ratio=scale;layer.width=layer.height=size*scale;g.scale(scale,scale)}
  const left=x-R,top=y-R;
  layer.style.transform='translate3d('+left+'px,'+top+'px,0)';
  layer.hidden=false;
  g.clearRect(0,0,size,size);
  g.fillStyle=g.strokeStyle=getComputedStyle(layer).color;
  for(const [key,cell] of cells){
   const a=Math.max(0,1-(now-cell.time)/460);
   if(!a){cells.delete(key);continue}
   g.globalAlpha=fade*.17*a*a;
   g.fillRect(cell.x-left+1,cell.y-top+1,step-1,step-1)
  }
  const cx=Math.floor(x/step)*step-left,cy=Math.floor(y/step)*step-top;
  g.globalAlpha=fade*.28;
  for(let i=-6;i<=6;i++){
   g.fillRect(cx+i*step,0,1,size);g.fillRect(0,cy+i*step,size,1)
  }
  g.globalAlpha=fade*.56;
  for(let i=-4;i<=5;i++)for(let j=-4;j<=5;j++){
   const u=cx+i*step,v=cy+j*step;
   g.fillRect(u-2,v,5,1);g.fillRect(u,v-2,1,5)
  }
  g.globalAlpha=fade*.88;
  for(const i of [0,1])for(const j of [0,1]){
   const u=cx+i*step,v=cy+j*step;
   g.fillRect(u-6*i,v,7,1);g.fillRect(u,v-6*j,1,7)
  }
  frame=requestAnimationFrame(paint)
 }
 addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||motion.matches||e.target.closest('dialog,header,button,a,aside,video,iframe,input')){clear();return}
  x=Math.round(e.clientX);y=Math.round(e.clientY);last=performance.now();
  const u=Math.floor(x/step)*step,v=Math.floor(y/step)*step;
  cells.set(u+','+v,{x:u,y:v,time:last});
  if(!frame)frame=requestAnimationFrame(paint)
 },{passive:true});
 document.documentElement.addEventListener('pointerleave',clear);
 addEventListener('blur',clear);document.addEventListener('visibilitychange',clear)
});
