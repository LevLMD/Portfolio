// Each scene has a zenith, horizon, shadow and corona.
const landscape=(()=>{
 const schemes={
  day:['#260009','#bc4c38','#26050e','#ffb358'],
  sumi:['#090408','#460814','#090308','#ff183d'],
  night:['#0c102c','#935979','#0e1028','#ffb487'],
  jade:['#051b16','#47775f','#041811','#cbf29d'],
  imperial:['#e4d2af','#f8eacb','#f3e4c6','#b83622'],
  glacier:['#091934','#597eaa','#06162c','#c2f6ff'],
  obsidian:['#0a0a0b','#696464','#09090a','#eeeae2'],
  royal:['#170b31','#553471','#130c26','#efa8ff'],
  gold:['#160e09','#95622b','#180f08','#ffd26b'],
  ronin:['#0c0a24','#7b4669','#100c24','#ffb09e']
 };
 const {sin,cos,PI,abs,pow}=Math,TAU=2*PI;
 const cs=['land','air','near'].map(id=>document.getElementById(id));
 const [g,a,b]=cs.map(el=>el.getContext('2d'));
 let key='',sunX,sunY,r,sky,horizon,shade,light,pen,paper,unit,seed,hidden=false;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const mod=v=>v-Math.floor(v);
 function line(c,x,y,X,Y,w=1){c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function dot(c,x,y,size){c.beginPath();c.arc(x,y,size,0,TAU);c.fill()}
 function wash(c,y,Y,start,end){
  let f=c.createLinearGradient(0,y,0,Y);f.addColorStop(0,start);f.addColorStop(1,end);
  c.fillStyle=f;c.fillRect(0,y,W,Y-y)
 }
 function eclipse(){
  g.save();g.translate(sunX,sunY);
  let halo=g.createRadialGradient(0,0,r*.88,0,0,r*1.62);
  halo.addColorStop(0,light+'ae');halo.addColorStop(.27,light+'42');halo.addColorStop(1,light+'00');
  g.fillStyle=halo;dot(g,0,0,r*1.62);
  g.fillStyle=light;dot(g,0,0,r);
  g.fillStyle=palette==='sumi'?'#550117':paper?'#edba8d':palette==='ronin'?'#32203f':sky;
  dot(g,-r*.034,-r*.036,r*.945);
  g.strokeStyle=light;g.globalAlpha=.46;g.lineWidth=1;g.beginPath();g.arc(0,0,r*1.043,0,TAU);g.stroke();
  for(let j=0;j<r*100;j++){
   let u=rand()*TAU,d=r*(rand()>.5?Math.sqrt(rand()):1+pow(rand(),4)*.33);
   g.globalAlpha=rand()*.36;g.fillStyle=rand()>.48?light:shade;
   g.fillRect(d*cos(u),d*sin(u),rand()*2+.35,1.2);
  }
  g.restore()
 }
 function peak(x,n){
  const f=x/W,edge=Math.pow(abs(f-.5)*2,1.6);
  return H*(.685+.067*n-edge*.147+.043*sin(13*f+n*4)+.025*cos(f*27-n*3)+.014*sin(f*56+n)+.007*cos(x*.12)+.003*sin(x*.45))
 }
 function mountains(){
  for(let n=0;n<3;n++){
   const color=paper?'#532d24':shade;
   g.fillStyle=color;g.globalAlpha=[.32,.53,.85][n]*(paper?.67:1);
   g.beginPath();g.moveTo(0,H);
   for(let x=0;x<=W+2;x+=2)g.lineTo(x,peak(x,n)+rand()*3);
   g.lineTo(W,H);g.fill();
   g.fillStyle=palette==='glacier'?'#deefff':paper?'#6d3322':light;
   g.globalAlpha=palette==='glacier'?.62:.21;
   for(let x=0;x<W;x+=3){
    const y=peak(x,n),range=(.028+.068*(.5+.5*cos(x*.049+n)))*H;
    for(let z=0;z<range;z+=3)if(rand()<pow(1-z/range,2)*(palette==='glacier'?1:.66))g.fillRect(x+(z%2)*1.5,y+z,1.7,1.6)
   }
   g.globalAlpha=1;
   if(n<2)wash(g,H*(.66+n*.063),H*(.78+n*.063),horizon+'00',horizon+'60')
  }
 }
 function tower(x,y,s,ruin=false){
  g.save();g.translate(x,y);g.scale(s,s);
  g.fillStyle=pen;g.strokeStyle=pen;
  g.beginPath();g.moveTo(-98,50);g.lineTo(-46,-4);g.lineTo(39,-5);g.lineTo(100,54);g.fill();
  if(ruin){
   for(let i=-2;i<=2;i++){let h=rand()*74+32;g.fillRect(i*22,-h,10,h);g.fillRect(i*22-3,-h,16,6)}
   g.rotate(.24);g.fillRect(-74,-50,90,9)
  }else{
   line(g,0,-180,0,0,3);
   for(let k=0;k<4;k++){
    let y=-16-k*33,w=65-k*9;
    g.fillStyle=pen;g.fillRect(-w*.54,y,w*1.08,36);
    g.beginPath();g.moveTo(-w,y-9);g.quadraticCurveTo(-w*.48,y-2,0,y-34);
    g.quadraticCurveTo(w*.48,y-2,w,y-9);g.lineTo(w*.8,y+2);g.lineTo(-w*.8,y+2);g.fill();
    g.fillStyle=light;for(let i=-2;i<=2;i++)g.fillRect(i*w*.17,y+6,2.5,7)
   }
  }
  g.restore()
 }
 function bamboo(){
  for(let i=0;i<26;i++){
   let x=(i%2?1:-1)*pow(rand(),1.8)*W*.265+(i%2?0:W);
   g.save();g.translate(x,H);g.rotate((rand()-.5)*.26);g.globalAlpha=.25+.6*rand();g.strokeStyle=pen;g.fillStyle=pen;
   let w=4+rand()*15;
   for(let y=0;y>-H*1.25;y-=98){
    g.fillRect(-w/2,y-96,w,95);
    g.fillRect(-w*.65,y-3,1.3*w,3);
    let side=rand()>.5?1:-1;
    line(g,0,y,side*80,y-43,1.5);
    for(let j=0;j<8;j++){g.beginPath();g.ellipse(side*(j*10+18),y-j*5-8,16,2.3,side*(rand()-.55)*2,0,TAU);g.fill()}
   }g.restore()
  }
 }
 function field(){
  for(let j=0;j<22;j++){
   let x=(j%2?.79:0)*W+rand()*W*.21,y=peak(x,2)+12;
   g.save();g.translate(x,y);g.rotate(rand()*.55-.32);g.globalAlpha=.45+rand()*.5;
   let h=H*(.055+rand()*.14);
   g.strokeStyle=pen;g.fillStyle=pen;line(g,0,0,0,-h,2.6);
   if(j%3===0){
    g.beginPath();g.moveTo(0,-h+5);g.lineTo(-h*.33,-h-3);g.lineTo(-h*.28,-h*.45);g.lineTo(-h*.14,-h*.59);g.lineTo(0,-h*.45);g.fill();
    g.fillStyle=horizon;dot(g,-h*.145,-h*.82,h*.045)
   }else line(g,-7,-h*.8,7,-h*.8,2);
   g.restore()
  }
 }
 function init(){
  seed=921;unit=Math.min(W/1200,H/800);paper=palette==='imperial';
  [sky,horizon,shade,light]=schemes[palette];pen=paper?'#472d22':shade;
  const scale=Math.min(1.25,dpr,1800/W);
  for(const c of [g,a,b]){
   c.canvas.width=Math.round(W*scale);c.canvas.height=Math.round(H*scale);c.scale(scale,scale)
  }
  const width=mobile?Math.min(W*1.48,H*1.28):Math.min(H*1.51,W*.85);
  sunX=W*(mobile?.347:.461)+width*.146;
  sunY=mobile?(H-width*.65)*.53+width*.164:H*.027+width*.207;
  r=mobile?Math.min(.36*W,.205*H):Math.min(.172*W,.27*H);
  wash(g,0,H*.76,sky,horizon);g.fillStyle=horizon;g.fillRect(0,H*.76,W,H*.25);
  sunY=Math.max(r+H*.044,sunY);
  eclipse();
  if(palette==='royal'){
   g.strokeStyle=light;g.globalAlpha=.38;
   for(let k=0;k<3;k++){g.beginPath();g.ellipse(sunX,sunY,r*(1.6+k*.41),r*.51,-.33,0,TAU);g.stroke()}
   g.fillStyle=light;dot(g,W*.176,H*.32,r*.117);g.globalAlpha=1
  }
  mountains();
  if(['night','gold','obsidian','imperial'].includes(palette)){
   let x=W*(paper?.16:.845);
   tower(x,peak(x,2)+10,Math.max(.53,unit)*(palette==='gold'?1.22:.94),palette==='obsidian')
  }
  if(palette==='jade')bamboo();
  if(palette==='day'||palette==='sumi')field();
  if(palette==='ronin')wash(g,H*.725,H,'#643955',shade);
  wash(g,H*.79,H,shade+'00',shade);
  for(let j=0;j<W*H/60;j++){g.globalAlpha=rand()*.13;g.fillStyle=rand()<.5?pen:light;g.fillRect(rand()*W,rand()*H,1.3,1.4)}
  g.globalAlpha=1;
 }
 function wind(t,x){return .65+.26*sin(t*1.8+x*.007)+.24*cos(t*.81+x*.003)}
 function grass(t){
  b.font='bold 10px monospace';b.fillStyle=pen;
  for(let i=0;i<Math.min(W*.32,540);i++){
   let x=rand()*W,edge=abs(x/W-.5)*2,base=H*(.98-.044*edge+rand()*.05);
   if(palette==='ronin'&&edge<.73)continue;
   let h=(.058+rand()*.124)*H*(.38+edge*.78),bend=wind(t,x)*h*(.25+rand()*.44);
   b.globalAlpha=(.32+rand()*.57)*(paper?.44:1);b.fillStyle=paper?'#783925':i%8===0?light:pen;
   for(let j=0;j<h;j+=8){
    let p=j/h;
    b.fillText(p<.25?'|':p>.88?'\u0060':'\\',x-bend*p*p,base-j)
   }
  }
  b.globalAlpha=1;wash(b,H*.82,H,shade+"00",shade)
 }
 function flock(t){
  let u=mod((t+5)/28)*2.6;
  if(u>1.5)return;
  a.strokeStyle=pen;a.globalAlpha=.78;
  for(let k=0;k<7;k++){
   let x=W*(.43-u*.57+k*.038),y=H*(.23+abs(k-3)*.021+.03*sin(t*.43+k*.33)),s=3+k%3*2;
   let f=sin(t*5+k*1.7)*s*.63;
   a.beginPath();a.moveTo(x-s,y-f);a.quadraticCurveTo(x-s*.4,y-f-2,x,y+2);a.quadraticCurveTo(x+s*.4,y-f-2,x+s,y-f);a.lineWidth=1.45;a.stroke()
  }
  a.globalAlpha=1
 }
 function mist(t){
  let fog=palette==='obsidian';
  for(let i=0;i<15;i++){
   const x=W*(mod(i*.37+t*.011)-.2)*1.6,y=H*((fog?.58:.32)+mod(i*.67)*.32);
   a.save();a.translate(x,y);a.scale(W*.32,H*(fog?.102:.045));
   const f=a.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,ink+(fog?'46':'29'));f.addColorStop(1,ink+'00');
   a.fillStyle=f;a.fillRect(-1,-1,2,2);a.restore()
  }
 }
 function weather(t){
  if(['night','obsidian'].includes(palette))mist(t);
  if(palette==='ronin'){
   for(let i=0;i<440;i++){
    let p=rand(),x=sunX+(rand()-.5)*W*(.09+p*.44)+12*sin(i+t),y=H*(.73+p*.24);
    a.globalAlpha=(1-p)*(.23+.22*cos(i+t*2));a.fillStyle=light;a.fillRect(x,y,rand()*39+3,1.5)
   }
  }
  if(paper){
   a.strokeStyle=ink;
   for(let k=0;k<28;k++){
    a.beginPath();a.globalAlpha=.11;a.lineWidth=rand()*2;
    for(let x=0;x<=W;x+=6)a.lineTo(x,H*(.52+.07*sin(x*.007+t*.28+k*.06)+.03*cos(x*.013-t*.37)+k*.003));
    a.stroke()
   }
  }
  a.globalAlpha=1;
  const rain=palette==='sumi',snow=palette==='glacier',stars=palette==='royal',fire=palette==='day';
  for(let i=0;i<(mobile?115:240);i++){
   let depth=.25+rand()*.85,s=depth*(rain?1.3:snow?.125:stars?.005:.045);
   let x=W*mod(rand()-t*s*(rain?.14:.31)),y=H*mod(rand()+t*s*(rain||snow?1:-1));
   let c=depth>.87?b:a;
   c.globalAlpha=(.25+.68*depth)*(.6+.37*sin(i+t*depth*2));
   c.fillStyle=c.strokeStyle=fire&&i%3===0?'#ffd7a5':rain?ink:light;
   if(rain){line(c,x,y,x-depth*6,y+depth*28,depth*1.3);continue}
   if(stars&&i%9===0){line(c,x-4,y,x+4,y,.9);line(c,x,y-5,x,y+5,.9)}
   x+=sin(t*depth+i)*depth*(stars?3:24);
   if(fire&&i%2){c.fillStyle='#ff7031';c.fillRect(x,y,depth*2,depth*5)}
   else dot(c,x,y,depth*(snow?2.55:1.65))
  }
  a.globalAlpha=b.globalAlpha=1
 }
 function leaves(t){
  let count=palette==='jade'?32:palette==='day'||paper?11:3;
  for(let i=0;i<count;i++){
   let z=.5+rand()*.75,p=mod(rand()+t*.092*z);
   let x=W*mod(rand()-p*.53)+sin(t*2+i)*18,y=H*(p*.91-.04),s=7*z;
   let c=z>1?b:a;
   c.save();c.translate(x,y);c.rotate(t*z*2+i);c.fillStyle=palette==='day'?i%2?'#fa9b43':'#ee5322':light;
   if(p<.66){
    c.scale(.55+.43*sin(i+4*t),1);c.globalAlpha=.89;
    c.beginPath();for(let k=0;k<10;k++){
     let rad=s*(k%2?.48:1),ang=k*TAU/10;c.lineTo(cos(ang)*rad,sin(ang)*rad)
    }c.fill();c.fillRect(-1,0,1,1.5*s)
   }else{
    let f=(p-.66)/.34;c.globalAlpha=1-f;c.font='bold 11px monospace';
    for(let k=0;k<6;k++)c.fillText('#x+;:.'[k],cos(k)*f*38,sin(k)*f*38)
   }
   c.restore()
  }
 }
 function draw(t,q){
  const visibility=1-ease(clamp(q*1.55));
  if(hidden&&visibility===0)return;
  hidden=visibility===0;
  cs.forEach(el=>el.style.opacity=visibility);
  root.style.setProperty('--contours',.085*(1-visibility));
  if(hidden)return;
  let id=[W,H,palette,dpr,mobile].join('-');if(id!==key){init();key=id}
  a.clearRect(0,0,W,H);b.clearRect(0,0,W,H);seed=913;
  t=reduced?0:t/1000;
  weather(t);flock(t);leaves(t);grass(t)
 }
 // The fabric is a field of individual glyphs attached at the shoulder.
 function cloth(t,glyphs,x,y,w,h,opacity){
  ctx.save();ctx.fillStyle=ink;ctx.font='bold '+w/glyphs.cols*1.47+'px monospace';ctx.textBaseline='top';
  const sec=t/1000;
  for(let [u,v,char,alpha] of glyphs.list){
   const free=clamp((.49-u)*2.35),lag=free*7+sec*3+v*6;
   let X=x+w*u-w*free*.009*wind(sec,u*w),Y=y+h*v+h*free*(.021*sin(lag)+.012*cos(lag*.59))*wind(sec,u*w);
   let f=1-clamp((t-pointer.time-100)/740),d=f?Math.hypot(X-pointer.x,Y-pointer.y):90;
   if(d<85&&f){const angle=Math.atan2(Y-pointer.y,X-pointer.x)+sin(u*700);X+=cos(angle)*f*(85-d)*.65;Y+=sin(angle)*f*(85-d)*.65}
   ctx.globalAlpha=opacity*alpha*clamp((1-v)/.27);ctx.fillText(char,X,Y)
  }
  ctx.restore()
 }
 function silhouette(x,y,w,h,alpha){
  ctx.save();ctx.translate(x,y);ctx.scale(w,h);
  ctx.globalAlpha=alpha*.91;
  const falloff=ctx.createLinearGradient(0,.53,0,.87);
  falloff.addColorStop(0,shade);falloff.addColorStop(1,shade+'00');ctx.fillStyle=falloff;
  ctx.beginPath();
  ctx.moveTo(.355,.88);
  ctx.bezierCurveTo(.389,.67,.44,.52,.53,.387);
  ctx.lineTo(.617,.237);
  ctx.bezierCurveTo(.633,.098,.785,.13,.823,.263);
  ctx.lineTo(.822,.319);ctx.lineTo(.79,.418);ctx.lineTo(.825,.498);
  ctx.bezierCurveTo(.852,.574,.843,.71,.909,.91);
  ctx.lineTo(.355,.88);ctx.fill();ctx.restore()
 }
 return {draw,cloth,silhouette}
})();
