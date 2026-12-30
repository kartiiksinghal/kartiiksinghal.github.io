(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,x=0,y=0,tx=0,ty=0,visible=true,t=0,last=0,frame;
const {sin,cos,exp,PI}=Math;
function resize(){
 let d=Math.min(2,devicePixelRatio),r=canvas.getBoundingClientRect();
 w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d*w/920,0,0,d*h/610,0,0);draw()
}
function dot(a,b,r,fill){ctx.beginPath();ctx.fillStyle=fill;ctx.arc(a,b,r,0,2*PI);ctx.fill()}
function draw(){
 const c=ctx;c.clearRect(0,0,920,610);
 let sx=563+x*8,sy=237+y*6;
 let haze=c.createRadialGradient(sx,sy,20,sx,sy,305);haze.addColorStop(0,'#ff7e8b70');haze.addColorStop(.5,'#c458d429');haze.addColorStop(1,'#a53bfd00');c.fillStyle=haze;c.fillRect(0,0,920,610);
 for(let i=1;i<195;i++){
 const a=i*339.427%915,b=(i*i*81.713)%360;
 c.globalAlpha=.45+.32*sin(i*733+t);dot(a,b,(i%5)*.23+.25,'#e4d1ff');
 if(i%19===0){c.fillRect(a-5,b-.5,10,1);c.fillRect(a-.5,b-5,1,10)}
 }c.globalAlpha=1;
 c.save();c.beginPath();c.arc(sx,sy,129,0,2*PI);c.clip();
 let sun=c.createLinearGradient(0,sy-130,0,sy+110);sun.addColorStop(0,'#ffdb9c');sun.addColorStop(.46,'#ff927f');sun.addColorStop(1,'#f756c0');c.fillStyle=sun;
 c.fillRect(sx-130,sy-130,260,104);for(let i=0;i<15;i++)c.fillRect(sx-130,sy-26+i*11,260,10.4-i*.62);c.restore();
 const col=c.createLinearGradient(0,0,920,0);for(const [n,k] of [[0,'#6452f4'],[.3,'#9481ff'],[.58,'#ff95da'],[.76,'#ba7aff'],[1,'#716aff']])col.addColorStop(n,k);
 function height(a,v){
 let u=a+v*60+x*20+12*sin(t*.51+v*2);
 const peak=(b,r)=>exp(-(((u-b)/r)**2));
 return 349+v*210+16*cos(u*.017+t*.52+v*4)+11*sin(.027*u+v*10+t*.28)+y*12
 -138*peak(415+110*v,105+45*v)*(1-v)-122*peak(814-v*165,120)*(1-v*.55)
 -92*peak(250+v*165,170)*sin(v*PI)-115*peak(795+v*160,132)*sin(v*3.5)
 +25*sin(v*8-u*.009+t*.55);
 }
 for(let j=0;j<=57;j++){
 let v=j/57;c.beginPath();
 for(let a=0;a<=924;a+=6)c.lineTo(a,height(a,v));
 c.strokeStyle=col;c.lineWidth=j%6===0?1.65:1;c.globalAlpha=.95-v*.55;c.stroke();
 c.lineTo(924,640);c.lineTo(0,640);c.closePath();c.globalAlpha=.91;c.fillStyle='#191338';c.fill();
 c.globalAlpha=.64-v*.37;
 for(let a=0;a<923;a+=9){let u=a+6*sin(v*5+a*.012+t*.32);c.fillStyle=col;c.fillRect(u,height(u,v)-1.25,2.1,2.1)}
 }
 c.globalAlpha=1;
 for(let [a,v,offset] of [[303,.34,64],[620,.29,85],[774,.19,102]]){
 let b=height(a,v);c.fillStyle='#f9d7ff80';c.fillRect(a,b-offset,1,offset);dot(a,b-offset,3,'#ffdee8');dot(a,b,10+2*sin(t*2+a),'#ffaff345');dot(a,b,4,'#fff6f4')
 }
}
function loop(ms){if(!visible||reduced.matches)return;if(ms-last>=40){t+=Math.min(80,ms-last)/1000;last=ms;x+=(tx-x)*.08;y+=(ty-y)*.08;draw()}frame=requestAnimationFrame(loop)}
function start(){cancelAnimationFrame(frame);if(reduced.matches){t=x=y=0;draw()}else frame=requestAnimationFrame(loop)}
new ResizeObserver(resize).observe(canvas);new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(canvas);
reduced.addEventListener('change',start);
document.querySelector('.landscape').addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight-.5});resize()
})();
