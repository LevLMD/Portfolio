// All action cues use normalised scroll, including the debris and the mist.
function shine(x,y,r,opacity){
 if(reduced||opacity<=0)return;
 ctx.save();ctx.globalAlpha=opacity;ctx.translate(x,y);
 let bloom=ctx.createRadialGradient(0,0,0,0,0,r);
 bloom.addColorStop(0,glint);bloom.addColorStop(.25,ink+'80');bloom.addColorStop(1,ink+'00');
 ctx.fillStyle=bloom;ctx.fillRect(-r,-r,r*2,r*2);
 ctx.fillStyle=glint;ctx.rotate(-.21);
 ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(-1,-1);ctx.lineTo(0,-r*.46);ctx.lineTo(1,-1);ctx.lineTo(r,0);ctx.lineTo(1,1);ctx.lineTo(0,r*.46);ctx.lineTo(-1,1);ctx.fill();ctx.restore()
}
function cinematic(p,quiet,centerStage){
 const {sin,cos,PI,hypot}=Math;
 if(!reduced&&p>.14&&p<.78){
  // Wind-driven motes stop in mid-air when the raised blade comes to rest.
  const drift=ramp(p,.14,.49),burst=ramp(p,.52,.575),settle=ramp(p,.566,.75);
  const amount=ramp(p,.14,.21)*(1-ramp(p,.69,.76));
  ctx.save();ctx.fillStyle=ink;ctx.textAlign='center';
  for(let j=0;j<(mobile?82:174);j++){
   let z=(j*.618034)%1,u=(j*.754878+3-drift*(.6+z))%1;
   let x=W*u,y=H*(.48+.36*cos(j*6.53+drift*5)+.061*sin(j+drift*10));
   x+=(x-W/2)*burst*.38;
   y+=(y-H/2)*burst*.3;
   y+=settle*(H*(.91+.04*z)-y);
   x+=settle*W*.095*sin(j);
   ctx.globalAlpha=amount*(.16+.71*z);ctx.font=(7+6*z)+'px monospace';
   ctx.fillText('.·+:*'[j%5],x,y)
  }
  ctx.restore()
 }
 if(quiet&&!reduced){
  ctx.save();ctx.fillStyle=getComputedStyle(root).getPropertyValue('--base').trim();
  const bar=H*.074*quiet;
  ctx.fillRect(0,0,W,bar);ctx.fillRect(0,H-bar,W,bar);
  ctx.restore()
 }
 if(!reduced&&p>.515&&p<.75){
  let u=ramp(p,.515,.55),fade=1-ramp(p,.554,.609);
  const x=W*u,y=H*(.60-.20*u);
  ctx.save();ctx.globalAlpha=fade;
  ctx.strokeStyle=glint;ctx.shadowBlur=20;ctx.shadowColor=ink;
  ctx.beginPath();ctx.moveTo(0,H*.6);ctx.lineTo(x,y);
  ctx.lineWidth=2+4*sin(u*PI);ctx.stroke();
  ctx.shadowBlur=0;
  const open=ramp(p,.548,.605)*H*.46;
  for(let side of [-1,1]){
   ctx.beginPath();ctx.moveTo(0,H*.6+side*open);ctx.lineTo(x,y+side*open);
   ctx.lineWidth=1;ctx.stroke()
  }
  shine(x,y,Math.min(W,H)*.14,fade*sin(u*PI));
  ctx.restore();
  ctx.save();ctx.fillStyle=glint;
  for(let j=0;j<146;j++){
   let pos=j*.618033%1;
   let age=clamp((p-.515-.035*pos)/.182);
   if(age<=0||age>=1)continue;
   let X=W*pos+W*.21*age*cos(j*37),Y=H*(.6-.2*pos+.73*age*age-.54*age*sin(j));
   ctx.globalAlpha=(1-age)**2;ctx.fillRect(X,Y,1+j%5,1+j%2)
  }
  ctx.restore()
 }
 if(p>.87){
  const emerge=ramp(p,.87,.946),clear=ramp(p,.946,1),sword=ramp(p,.932,.993);
  const x=W*(mobile?.5:.737),y=H*(mobile?.245:.534);
  const span=Math.min(mobile?H*.294:H*.755,mobile?W*.82:W*.57);
  ctx.save();
  ctx.translate(x,y);
  for(let i=0;i<24;i++){
   const x0=span*(.48*sin(i*2.39)+(i%2?1:-1)*(1-emerge)*1.05);
   const y0=span*(.47*cos(i*1.81)-clear*.37);
   ctx.save();ctx.translate(x0,y0);ctx.scale(span*(.39+i%6*.044),span*(.09+i%4*.037));
   const fog=ctx.createRadialGradient(0,0,0,0,0,1);
   fog.addColorStop(0,ink);fog.addColorStop(1,ink+'00');
   ctx.globalAlpha=emerge*(.17-.138*clear);ctx.fillStyle=fog;ctx.fillRect(-1,-1,2,2);ctx.restore()
  }
  if(sword>0){
   ctx.globalAlpha=sword;
   ctx.translate(0,span*(1-sword)*.12);ctx.rotate(-.175+.052*sword);
   ctx.scale(span/600,span/600);
   const stroke=(d,w,c=ink)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke(new Path2D(d))};
   const fill=(d,c=ink)=>{ctx.fillStyle=c;ctx.fill(new Path2D(d))};
   // Wrapped tsuka, guard, collar and gently curved single-edged blade.
   const dark=getComputedStyle(root).getPropertyValue('--base').trim();
   ctx.shadowColor=ink;ctx.shadowBlur=10*sword;
   fill('M-10 -130 Q-16 61 23 267 L33 290 L34 263 Q1 58 9 -130Z');
   ctx.shadowBlur=0;
   fill('M-8 -129 Q-13 71 25 266 Q-7 70 1 -129Z',dark);
   stroke('M5 -127 Q-3 78 31 267',1.8,dark);
   ctx.fillStyle=ink;ctx.fillRect(-12,-294,24,152);
   ctx.fillStyle=dark;ctx.fillRect(-10,-288,20,136);
   for(let i=0;i<12;i++){
    const Y=-287+i*11;fill('M-10 '+Y+'l10 4 10 -4 -10 10Z');
    fill('M-10 '+(Y+10)+'l10 -4 10 4 -10 -10Z')
   }
   ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,-146,42,8,0,0,PI*2);ctx.stroke();
   ctx.fillStyle=ink;ctx.fillRect(-31,-148,62,4);ctx.fillRect(-13,-140,26,13);
   ctx.fillStyle=dark;ctx.fillRect(-10,-136,20,2);
   ctx.font='11px monospace';ctx.fillStyle=ink;
   for(let j=0;j<195;j++){
    let u=sin(j*8.3);ctx.globalAlpha=sword*(1-Math.abs(u))*.78;
    ctx.fillText(':/+._'[j%5],33+u*156,284+cos(j*2.31)*13-u*19)
   }
  }
  ctx.restore()
 }
}
