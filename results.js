const epochs=[[0.1712,0.1081],[0.1918,0.1081],[0.1781,0.1081],[0.1575,0.1351],[0.1438,0.1351],[0.2603,0.1351],[0.2055,0.1081],[0.2192,0.1081],[0.2534,0.1622],[0.2945,0.2973],[0.3082,0.2432],[0.2603,0.2162],[0.2055,0.2703],[0.3151,0.3243],[0.2808,0.1081],[0.3425,0.2973],[0.3356,0.2973],[0.4384,0.2432],[0.4521,0.3243],[0.4589,0.3243],[0.4726,0.4054],[0.5685,0.4324],[0.5205,0.3784],[0.5822,0.5135],[0.6233,0.5405],[0.6849,0.5405],[0.637,0.5405],[0.6507,0.6216],[0.6644,0.6216],[0.7055,0.6757],[0.7466,0.6486],[0.6986,0.6486],[0.8493,0.7297],[0.8151,0.6757],[0.8219,0.7568],[0.8288,0.7027],[0.8493,0.7838],[0.8699,0.7838],[0.8493,0.6757],[0.8836,0.8108],[0.8836,0.7568],[0.863,0.7568],[0.8973,0.7838],[0.9041,0.8108],[0.911,0.8108],[0.911,0.7568],[0.9041,0.7568],[0.8836,0.8378],[0.9247,0.7838],[0.9178,0.8108],[0.9521,0.8649],[0.8973,0.7838],[0.9589,0.7838],[0.9521,0.8649],[0.9589,0.8108],[1,0.8108],[0.9589,0.8919],[0.9726,0.8108],[0.9726,0.8108],[0.9658,0.8649],[0.9589,0.8378],[0.9658,0.8108],[0.9658,0.8378],[0.9726,0.8108],[0.9658,0.8378],[0.9863,0.8649],[0.9658,0.8649],[0.9863,0.8378],[0.9932,0.8108],[0.9932,0.8378],[0.9863,0.8649],[0.9932,0.8108],[0.9726,0.8649],[0.9658,0.8649],[0.9726,0.8649],[0.9795,0.8108],[0.9795,0.7838],[0.9795,0.8378],[0.9863,0.8108],[0.9863,0.8919],[0.9932,0.8919],[0.9726,0.8649],[0.9863,0.8919],[1,0.8108],[0.9795,0.8378],[0.9932,0.8649],[0.9863,0.8649],[1,0.8108],[0.9863,0.7838],[0.9726,0.8378],[0.9932,0.8649],[0.9863,0.8108],[1,0.8108],[0.9932,0.8108],[0.9863,0.8649],[0.9795,0.8919],[1,0.8919],[0.9932,0.8919],[1,0.8649],[0.9726,0.8649],[0.9863,0.8378],[1,0.8108],[0.9863,0.8919],[0.9863,0.8919],[0.9932,0.8649],[1,0.8378],[0.9863,0.8649],[0.9726,0.8919],[0.9932,0.9189],[0.9932,0.9189],[0.9795,0.8378],[0.9726,0.8378],[0.9863,0.9189],[0.9932,0.9189],[0.9863,0.8378],[0.9863,0.8378],[0.9932,0.8649],[1,0.8649],[0.9863,0.8378],[0.9932,0.8649],[0.9932,0.8108],[1,0.8108],[0.9863,0.8378],[0.9863,0.8649],[0.9932,0.8649],[0.9932,0.8378],[0.9863,0.7838],[0.9863,0.7838],[0.9932,0.8378],[0.9932,0.8378],[0.9932,0.8649],[0.9863,0.8378],[0.9863,0.8378],[0.9932,0.973],[0.9932,0.973],[0.9932,0.8649],[0.9863,0.8108],[0.9932,0.8649],[0.9932,0.8649],[0.9932,0.8378],[0.9932,0.8108],[0.9863,0.8108],[0.9932,0.8108],[1,0.8649],[1,0.8649],[0.9932,0.8649],[0.9863,0.8108],[1,0.8649],[0.9795,0.8649],[0.9932,0.8378]];
const dataViews=[];
const cards=document.querySelectorAll('.grid article');
function panel(index,views){
 dataViews[index]=views;
 const card=cards[index],box=document.createElement('section');
 box.className='result';
 box.setAttribute('aria-label',card.querySelector('h3').textContent+' results');
 const nav=document.createElement('div'),body=document.createElement('div');
 nav.className='switch';body.className='plot';body.setAttribute('aria-live','polite');
 box.append(nav,body);card.prepend(box);
 Object.entries(views).forEach(([label,render],i)=>{
 const b=document.createElement('button');b.textContent=label;nav.append(b);
 b.onclick=()=>{for(const x of nav.children)x.setAttribute('aria-pressed',x===b);body.innerHTML=render()};
 b.setAttribute('aria-pressed',false);if(!i)b.click();
 });
}
function bars(title,data,unit,cap,digits){
 return '<strong>'+title+'</strong>'+data.map(([name,value],i)=>'<div class="barrow"><span>'+name+'</span><i><b style="width:'+value*100/cap+'%;background:'+(i?'#61afa4':'#007769')+'"></b></i><em>'+value.toFixed(digits)+unit+'</em></div>').join('');
}
panel(0,{
 'Feature impact':()=>bars('Top five predictors · mean absolute SHAP',[['Last dental visit',.08999],['Income ratio',.04018],['Self-rated teeth',.03520],['Calories',.03114],['Household size',.02427]],'',.1,3),
 'Model scores':()=>bars('Test ROC-AUC · higher is better',[['Logistic regression',.682],['Random forest',.667],['Gradient boosting',.665],['Decision tree',.629]],'',1,3)
});
const flow=(stages)=>'<div class="flow">'+stages.map(([name,desc])=>'<div><b>'+name+'</b><span>'+desc+'</span></div>').join('')+'</div>';
panel(1,{
 'Data flow':()=>'<strong>Retail pipeline · planned architecture</strong>'+flow([['PostgreSQL','6 source tables'],['AWS S3','Raw extracts'],['Databricks','Lakehouse'],['dbt','SQL models']])+'<p>Airflow coordinates the pipeline in Docker.</p>',
 'Order model':()=>'<strong>dbt model · fact_orders</strong><div class="schema"><div>Orders + order items</div><div>Customers + products</div><div>Stores + employees</div></div><div class="target">obt_b &nbsp; / &nbsp; joined retail data</div><div class="target final">fact_orders &nbsp; / &nbsp; 10 columns</div>'
});
panel(2,{
 'Test results':()=>'<strong>Correct predictions out of 15 test images</strong>'+[['Custom CNN',15],['MobileNetV2',15],['Logistic regression',9],['Random forest',9],['SVM',8]].map(([label,n])=>'<div class="barrow"><span>'+label+'</span><i class="dots">'+Array.from({length:15},(_,i)=>'<b class="'+(i<n?'yes':'no')+'"></b>').join('')+'</i><em>'+n+'/15</em></div>').join(''),
 'Dataset split':()=>'<strong>84 dental X-rays</strong><div class="split"><b></b><b></b><b></b></div><div class="legend"><span>58 training</span><span>11 validation</span><span>15 test</span></div><p>One fixed split. Scores may change with different images.</p>'
});
function curve(){
 const points=k=>epochs.map((v,i)=>(i*3)+','+(140-135*v[k]).toFixed(2)).join(' ');
 return '<strong>Accuracy over 150 epochs</strong><div class="legend"><span>Train 99.32%</span><span>Validation 83.78%</span></div><svg viewBox="-48 -7 505 172" role="img" aria-label="Training and validation accuracy over 150 epochs">'+[0,50,100].map(v=>'<path stroke="#ccdcd8" d="M0 '+(140-1.35*v)+'h447"/><text x="-6" text-anchor="end" y="'+(145-1.35*v)+'">'+v+'%</text>').join('')+[0,1].map(k=>'<polyline fill="none" stroke="'+(k?'#c3592b':'#007769')+'" stroke-width="2.4" points="'+points(k)+'"/>').join('')+'<text y="161">1</text><text x="218" y="161">75</text><text x="447" y="161" text-anchor="end">150</text></svg>';
}
panel(3,{'Learning curve':curve,'Final epoch':()=>bars('Accuracy at epoch 150',[['Training',99.32],['Validation',83.78]],'%',100,2)+'<p>The gap between the curves suggests overfitting.</p>'});


