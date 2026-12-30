const $=s=>document.querySelector(s);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const pages=['01_executive_overview.png','02_product_geography.png','03_customer_analytics.png','04_returns_logistics.png'];
function select(group,change){
 const buttons=[...document.querySelectorAll(group+' button')];
 buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',i===0);b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));change(i,b.textContent)}});
}
function appear(el){
 if(!motion.matches&&el.matches("article")&&matchMedia("(max-width:760px),(pointer:coarse)").matches){el.animate([{opacity:.35,transform:"translateY(32px) scale(.944)"},{opacity:1,transform:"translateY(-3px) scale(1.002)",offset:.72},{opacity:1,transform:"none"}],{duration:570,easing:"ease-out"});return} if(!motion.matches)el.animate([{opacity:.25,transform:'translateY(9px) scale(.987)'},{opacity:1,transform:'none'}],{duration:375,easing:'ease-out'})
}
select('.filters',(i,t)=>document.querySelectorAll('article').forEach(a=>{
 a.hidden=i!==0&&!a.dataset.types.includes(t);if(!a.hidden)appear(a)
}));
select('#tabs',(i,t)=>{$('#preview').src=pages[i];$('#preview').alt=t+' dashboard';slideResult($("#preview"),1)});
const viewer=$('dialog'),stage=$('#stage'),choices=$('#choices');
let selected=-1,active=0;
function drawView(i){
 const direction=i>=active?1:-1;
 active=i;
 [...choices.children].forEach((el,k)=>el.setAttribute('aria-pressed',i===k));
 stage.className='';
 $('#zoom').textContent='Zoom in';$('#zoom').setAttribute('aria-pressed',false);
 if(selected===-1){
 const img=new Image();img.alt=choices.children[i].textContent+' dashboard';img.src=pages[i];
 stage.replaceChildren(img);img.onclick=()=>$('#zoom').click();
 }else{
 const chart=document.createElement('div');chart.className='plot';chart.innerHTML=Object.values(dataViews[selected])[i]();stage.replaceChildren(chart);
 if(selected===3&&i===0){
 let line=document.createElement('label');line.className='scrub';line.innerHTML='<output></output><input type="range" min="1" max="150" value="150" aria-label="Training epoch">';
 chart.append(line);const slider=line.querySelector('input');
 const svg=chart.querySelector('svg'),marker=document.createElementNS(svg.namespaceURI,'path');marker.setAttribute('stroke','#47415a');marker.setAttribute('stroke-dasharray','3 2');svg.append(marker);
 slider.oninput=()=>{let n=Number(slider.value),[a,b]=epochs[n-1];marker.setAttribute('d','M'+(n-1)*3+' 5v135');const labels=chart.querySelectorAll('.legend span');labels[0].textContent='Train '+(a*100).toFixed(2)+'%';labels[1].textContent='Validation '+(b*100).toFixed(2)+'%';line.firstChild.textContent='Epoch '+n+' of 150';slider.setAttribute('aria-valuetext',line.firstChild.textContent+' '+labels[0].textContent+' '+labels[1].textContent)};slider.oninput()
 }
 }
 stage.scrollLeft=stage.scrollTop=0;slideResult(stage.firstChild,direction)
}
function openViewer(index){
 selected=index;
 const parent=index===-1?$('.feature'):cards[index],buttons=parent.querySelectorAll(index===-1?'#tabs button':'.switch button');
 $('#viewerTitle').textContent=parent.querySelector('h3').textContent;
 $('#controls').hidden=index!==-1;viewer.classList.toggle('charts',index!==-1);
 choices.replaceChildren();
 buttons.forEach((b,i)=>{let opt=document.createElement('button');opt.textContent=b.textContent;opt.onclick=()=>drawView(i);choices.append(opt)});
 viewer.showModal();drawView([...buttons].findIndex(b=>b.getAttribute('aria-pressed')==='true'));$('#close').focus({preventScroll:true});animateOpen(parent)
}
$('#expand').onclick=()=>openViewer(-1);
cards.forEach((card,i)=>{
 const bar=document.createElement('div');bar.className='cardlinks';const btn=document.createElement('button');btn.textContent='Explore results';if(i===1)btn.textContent='Explore pipeline';
 btn.onclick=()=>openViewer(i);bar.append(btn,card.querySelector('.repo'));card.append(bar);
 const plot=card.querySelector('.plot');plot.title='Click to enlarge';
});
$('#zoom').onclick=()=>{const zoom=stage.classList.toggle('zoomed');$('#zoom').textContent=zoom?'Fit to window':'Zoom in';$('#zoom').setAttribute('aria-pressed',zoom)};
$('#close').onclick=()=>dismissViewer();
viewer.onclick=e=>{if(e.target===viewer&&!(e.clientX>=viewer.offsetLeft&&e.clientX<=viewer.offsetLeft+viewer.offsetWidth&&e.clientY>=viewer.offsetTop&&e.clientY<=viewer.offsetTop+viewer.offsetHeight))dismissViewer()};
viewer.onkeydown=e=>{if(e.target.tagName==='INPUT'||stage.classList.contains('zoomed'))return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();drawView((active+(e.key==='ArrowRight'?1:-1)+choices.children.length)%choices.children.length);choices.children[active].focus()}};
document.querySelectorAll('a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
const watch=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');appear(e.target);watch.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('article,#about').forEach(a=>watch.observe(a));


