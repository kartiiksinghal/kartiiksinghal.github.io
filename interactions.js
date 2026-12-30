const precise=matchMedia('(hover:hover) and (pointer:fine)');
let originCard,exitAnimation,entrance;
function slideResult(el,sign){
 if(motion.matches)return;
 sign=Number(el.closest('[data-direction]')?.dataset.direction)||sign;const distance=matchMedia('(max-width:760px),(pointer:coarse)').matches?64:24; el.animate([{transform:'translateX('+sign*distance+'px) scale(.964)',opacity:.3,filter:'blur(2px)'},{transform:'none',opacity:1,filter:'blur(0)'}],{duration:400,easing:'cubic-bezier(.16,1,.3,1)'})
}
function animateOpen(card){
 originCard=card;
 if(motion.matches)return;
 const r=card.querySelector('.plot, #expand').getBoundingClientRect();
 const dx=Math.max(-innerWidth*.26,Math.min(innerWidth*.26,r.x+r.width/2-innerWidth/2));
 const dy=Math.max(-innerHeight*.22,Math.min(innerHeight*.22,r.y+r.height/2-innerHeight/2));
 entrance=viewer.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.62)',opacity:.2},{transform:'translate(0,0) scale(1)',opacity:1}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'});
}
function dismissViewer(){
 if(exitAnimation)return;
 if(motion.matches){viewer.close();return}
 entrance?.cancel();
 exitAnimation=viewer.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.94) translateY(10px)'}],{duration:170,easing:'ease-in'});
 exitAnimation.onfinish=()=>{viewer.close();exitAnimation=null}
}
viewer.addEventListener('cancel',e=>{e.preventDefault();dismissViewer()});
viewer.addEventListener('close',()=>{
 if(!originCard)return;
 const el=originCard.querySelector('#expand,.cardlinks button');
 if(!document.activeElement.closest('article'))el.focus({preventScroll:true});
 if(!motion.matches)originCard.animate([{borderColor:'#d9bdff'},{borderColor:'#ffffff1c'}],{duration:550});
});
document.querySelectorAll('article').forEach((card,i)=>{
 let frame;
 card.addEventListener('pointermove',e=>{
  if(!precise.matches||motion.matches||viewer.open)return;
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   const r=card.getBoundingClientRect(),x=(e.clientX-r.x)/r.width,y=(e.clientY-r.y)/r.height;
   card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%');
   card.style.setProperty('--rx',(0.5-y)*2.8+'deg');card.style.setProperty('--ry',(x-.5)*3.3+'deg');
  });
 });
 card.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);card.style.removeProperty('--rx');card.style.removeProperty('--ry')});
 card.addEventListener('click',e=>{
  if(e.target.closest('button,a,input')||window.getSelection().toString().length||viewer.open)return;
  openViewer(i-1);
 });
 card.querySelectorAll('.switch button').forEach(b=>b.addEventListener('click',()=>slideResult(card.querySelector('.plot'),1)));
});
document.querySelectorAll('.social').forEach(el=>{el.removeAttribute('title');el.querySelector('svg').setAttribute('aria-hidden','true')});
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('button,.btn,.social');
 if(!el||motion.matches||e.button!==0)return;
 el.animate([{scale:'1'},{scale:'.93',offset:.35},{scale:'1.035',offset:.78},{scale:'1'}],{duration:270,easing:'ease-out'})
});

