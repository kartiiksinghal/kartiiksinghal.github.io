// Phone and tablet feedback uses scroll position and taps instead of hover.
(()=>{
 const small=matchMedia('(max-width:760px), (pointer:coarse)');
 const projects=[...document.querySelectorAll('#projects article')];
 const still=()=>motion.matches||!small.matches;
 const clamp=v=>Math.min(1,Math.max(0,v));
 const heroArt=$('.art');
 let pending=false;
 function render(){
  pending=false;
  if(still()||viewer.open)return;
  const h=innerHeight,rects=projects.map(c=>c.getBoundingClientRect());
  const offset=heroArt.getBoundingClientRect().top;
  if(offset<h&&scrollY<h*1.5)heroArt.style.setProperty('--drift',Math.min(36,scrollY*.065)+'px');
  rects.forEach((r,i)=>{
   const el=projects[i];
   if(!r.height||r.top>h||r.bottom<0){el.classList.remove('lit');return}
   const f=clamp((h*.5-r.top)/r.height);
   const glow=clamp((h*.88-r.top)/(h*.42))*clamp((r.bottom-h*.08)/(h*.34));
   el.style.setProperty('--power',glow.toFixed(2));
   el.style.setProperty('--mx',(16+68*(i%2?1-f:f))+'%');
   el.style.setProperty('--my',(8+84*f)+'%');
   el.classList.toggle('lit',glow>.4);
  });
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(render)}}
 function configure(){
  projects.forEach(el=>{el.classList.remove('lit');['--power','--mx','--my'].forEach(p=>el.style.removeProperty(p))});
  heroArt.style.removeProperty('--drift');
  window.removeEventListener('scroll',schedule);
  if(!still()){window.addEventListener('scroll',schedule,{passive:true});schedule()}
 }
 motion.addEventListener('change',configure);small.addEventListener('change',configure);
 window.addEventListener('resize',schedule);viewer.addEventListener('close',schedule);
 $('.filters').addEventListener('click',schedule);
 configure();
 const reveal=new IntersectionObserver(records=>{
  records.forEach(({target,isIntersecting})=>{
   if(!isIntersecting||still())return;
   const elements=target.querySelectorAll('.social,.resume,.cardlinks,.tools,h3,small,dt,dd');
   elements.forEach((el,i)=>el.animate([{opacity:.22,translate:'0 17px'},{opacity:1,translate:'0 0'}],
    {duration:470,delay:Math.min(5,i)*65,fill:'backwards',easing:'cubic-bezier(.17,.75,.35,1)'}));
  })
 },{threshold:.18});
 document.querySelectorAll('.reach-actions,#about,.grid article,.copy').forEach(el=>reveal.observe(el));
 // Only claim a horizontal gesture after a direction is clear.
 function gestures(surface,buttons){
  let swipe=null,blockClick=false;
  function finish(e,cancel=false){
   if(!swipe||e.pointerId!==swipe.id)return;
   const s=swipe;swipe=null;
   surface.style.removeProperty('--pull');
   surface.classList.remove('tracking');
   if(!s.drag)return;
   blockClick=true;
   const dx=e.clientX-s.x;
   if(cancel||Math.abs(dx)<Math.min(55,surface.clientWidth*.16))return;
   const opts=Array.from(buttons.children),which=opts.findIndex(b=>b.getAttribute('aria-pressed')==='true');
   const step=dx<0?1:-1;
   surface.dataset.direction=String(step);
   opts[(which+step+opts.length)%opts.length].click();
   delete surface.dataset.direction;
  }
  surface.addEventListener('pointerdown',e=>{
   blockClick=false;
   if(!e.isPrimary){if(swipe)finish({pointerId:swipe.id},true);return}
   if((!small.matches&&e.pointerType==='mouse')||e.button!==0||e.target.closest('.scrub,input')||surface.classList.contains('zoomed'))return;
   swipe={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false};
  });
  surface.addEventListener('pointermove',e=>{
   if(!swipe||e.pointerId!==swipe.id)return;
   const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
   if(!swipe.drag){
    if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;
    if(Math.abs(dx)<1.35*Math.abs(dy)){swipe=null;return}
    swipe.drag=true;surface.setPointerCapture(e.pointerId);surface.classList.add('tracking');
   }
   if(!motion.matches)surface.style.setProperty('--pull',Math.max(-40,Math.min(40,dx*.35))+'px')
  });
  surface.addEventListener('pointerup',e=>finish(e));
  surface.addEventListener('pointercancel',e=>finish(e,true));
  surface.addEventListener('click',e=>{if(blockClick&&e.detail){e.preventDefault();e.stopImmediatePropagation();blockClick=false}},true)
 }
 gestures($('#expand'),$('#tabs'));
 cards.forEach(c=>gestures(c.querySelector('.plot'),c.querySelector('.switch')));
 gestures(stage,choices);
 document.addEventListener('pointerdown',e=>{
  if(still()||e.button!==0||!e.isPrimary)return;
  const el=e.target.closest('article');
  if(!el)return;
  const r=el.getBoundingClientRect(),pulse=document.createElement('i');
  pulse.className='touch-wave';pulse.setAttribute('aria-hidden','true');
  pulse.style.left=(e.clientX-r.left)+'px';pulse.style.top=(e.clientY-r.top)+'px';
  el.append(pulse);pulse.addEventListener('animationend',()=>pulse.remove(),{once:true});
  setTimeout(()=>pulse.remove(),700)
 },{passive:true});
})();