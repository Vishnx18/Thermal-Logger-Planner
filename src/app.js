import {study} from './heat.js';
const el=id=>document.getElementById(id);
let result;
function update(){
 try{
  const settings={...defaults,budget:+el('budget').value,loss:+el('loss').value,lags:[.15,.4,+el('lag').value]};
  result=study(settings);
  const {optimal,uniform,cases}=result;
  const {indices,row,lost,best,error}=result[el('mode').value];
  const f=i=>(i*settings.step).toFixed(1);
  el('count').textContent=settings.budget;
  el('message').textContent=cases+' scenarios · Optimized timing reduces worst-case error by '+(100*(1-optimal.error/uniform.error)).toFixed(1)+'% against the uniform grid.';
  el('peak').textContent='True peak '+row.peak.value.toFixed(3)+' K · Missed '+error.toFixed(3)+' K';
  const x=i=>48+i*35,y=v=>238-25*v;
  let grid='';
  for(let j=0;j<=4;j++)grid+='<path d="M48 '+y(2*j)+'h525" stroke="#466377"/><text x="18" y="'+(y(2*j)+5)+'">'+2*j+'</text>';
  for(let j=0;j<=15;j+=3)grid+='<text x="'+x(j)+'" y="265" text-anchor="middle">'+f(j)+'s</text>';
  el('plot').innerHTML='<svg viewBox="0 0 610 280" fill="#cde2ed" aria-label="Sensor readings against cooldown time">'+grid+
    '<path d="M48 '+y(row.peak.value)+'h525" stroke="white" stroke-dasharray="6 5"/>'+
    '<polyline stroke="#62efcc" stroke-width="3" fill="none" points="'+row.readings.map((v,i)=>x(i)+','+y(v)).join(' ')+'"/>'+
    indices.map(i=>'<circle cx="'+x(i)+'" cy="'+y(row.readings[i])+'" r="7" stroke="#10293b" fill="'+(lost.includes(i)?'#ffab68':'#62efcc')+'"/>').join('')+'</svg>';
  el('chart').innerHTML=[['Optimized',optimal],['Uniform grid',uniform]].map(([name,a])=>name+'<strong>'+a.error.toFixed(3)+' K</strong><i><div style="width:'+100*a.error/uniform.error+'%"></div></i>').join('');
  el('path').innerHTML=indices.map(i=>'<span class="'+(i===best?'hot':'')+'">'+f(i)+'</span>').join('');
  el('details').textContent='Highest surviving reading '+row.readings[best].toFixed(3)+' K at '+f(best)+' s.'+(lost.length?' Lost at '+f(lost[0])+' s.':'');
  el('order').textContent=row.order.join(' → ')+' · Sensor time constant '+row.tau+' s';
  el('save').disabled=false;
 }catch(e){el('message').textContent=e.message;el('save').disabled=true;}
}
for(const id of ['budget','loss','mode','lag'])el(id).onchange=update;
el('save').onclick=()=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}));
  a.download='logger.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
update();
