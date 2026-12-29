// Temperatures are excess over ambient. Cs=1, Cc=3 J/K and H=0.4 W/K.
export function kernel(G){
  const f=G/3, a=G+0.4;
  const delta=Math.hypot(a-f,2*Math.sqrt(G*f));
  const fast=(a+f+delta)/2, slow=0.4*f/fast;
  function modes({s,c}){
    const A=(f*(s-c)+fast*c)/delta;
    return [A,c-A];
  }
  function flow(state,t){
    if(t===0)return state;
    const [A,B]=modes(state);
    const x=A*Math.exp(-slow*t), y=B*Math.exp(-fast*t);
    return {s:(1-slow/f)*x+(1-fast/f)*y,c:x+y};
  }
  function peak(state,end){
    const [A]=modes(state);
    const t=state.s<=state.c?0:Math.min(end,Math.log1p(f*(state.s-state.c)/(slow*A))/delta);
    return {t,value:flow(state,t).c};
  }
  return {flow,peak,modes,slow,fast};
}

const model=kernel(.6);
export function advance(z,t,tau){
  const [a,b]=model.modes(z), k=1/tau, e=Math.exp(-k*t);
  const response=r=>Math.abs(k-r)<1e-10?k*t*e:
    k*Math.exp(-r*t)*(-Math.expm1(-(k-r)*t))/(k-r);
  return {...model.flow(z,t),y:z.y*e+a*response(model.slow)+b*response(model.fast)};
}

export function scenarios({heat,before,gap,lags,slots,step}){
  const valid=(v,l,h)=>Number.isFinite(v)&&v>=l&&v<=h;
  if(!Array.isArray(heat)||!valid(heat.length,1,8)||![...heat].every(x=>valid(x,0,100))||
    !Array.isArray(lags)||!valid(lags.length,1,3)||![...lags].every(x=>valid(x,.1,5))||
    !valid(gap,.1,3)||!Number.isInteger(slots)||!valid(slots,2,24)||!valid(step,.1,1)||!Array.isArray(before))
    throw new RangeError('Invalid heat, timing, lag or constraints');
  const need=heat.map(()=>0);
  for(const pair of before){
    if(!Array.isArray(pair)||pair.length!==2||![...pair].every(i=>Number.isInteger(i)&&valid(i,0,heat.length-1)))
      throw new RangeError('Invalid edge');
    need[pair[1]]|=1<<pair[0];
  }
  const rows=[];
  function visit(order,mask,state,peak,tau){
    for(let i=0;i<heat.length;i++){
      if((mask&(1<<i))||(need[i]&~mask))continue;
      const post={...state,s:state.s+heat[i]},path=[...order,i];
      const last=path.length===heat.length;
      const p=model.peak(post,last?Infinity:gap);
      const winner=p.value>peak.value?{value:p.value,time:order.length*gap+p.t}:peak;
      if(!last)visit(path,mask|(1<<i),advance(post,gap,tau),winner,tau);
      else{
        const readings=Array.from({length:slots},(_,j)=>advance(post,j*step,tau).y);
        rows.push({order:path,tau,peak:winner,readings});
      }
    }
  }
  for(const tau of lags)visit([],0,{s:0,c:0,y:0},{value:0,time:0},tau);
  if(!rows.length)throw new RangeError('Cyclic precedence');
  return rows;
}

// Intervals sharing an end need only the largest left endpoint.
export function cover(rows,slots,count,error){
  const left=new Int32Array(slots).fill(-1);
  for(const {readings,peak} of rows){
    let l=-1,r=-1;
    for(let i=0;i<slots;i++){
      if(peak.value-readings[i]>error)continue;
      if(l<0)l=i;
      else if(i!==r+1)throw new RangeError('Disconnected threshold set');
      r=i;
    }
    if(l<0||r-l+1<count)return null;
    left[r]=Math.max(left[r],l);
  }
  const chosen=new Set();
  for(let r=0;r<slots;r++){
    if(left[r]<0)continue;
    let missing=count;
    for(const j of chosen)if(j>=left[r])missing--;
    for(let j=r;missing>0;j--)if(!chosen.has(j)){chosen.add(j);missing--;}
  }
  return [...chosen];
}
export function assess(rows,indices,loss){
  let worst={error:-Infinity};
  for(const row of rows){
    const ranked=indices.slice().sort((a,b)=>row.readings[b]-row.readings[a]);
    const error=row.peak.value-row.readings[ranked[loss]];
    if(error>worst.error)worst={error,indices,row,lost:ranked.slice(0,loss),best:ranked[loss]};
  }
  return worst;
}
export function plan(rows,{slots,budget,loss}){
  if(!Number.isInteger(budget)||budget<2||budget>slots||![0,1].includes(loss))
    throw new RangeError('Invalid budget or loss');
  const grid=Array.from({length:budget},(_,i)=>Math.round(i*(slots-1)/(budget-1)));
  const uniform=assess(rows,grid,loss);
  let lo=-1e-9,hi=uniform.error,pick=grid;
  for(let k=0;k<42;k++){
    const mid=(lo+hi)/2, trial=cover(rows,slots,loss+1,mid);
    if(trial&&trial.length<=budget){hi=mid;pick=trial;}
    else lo=mid;
  }
  for(let i=0;pick.length<budget;i++)if(!pick.includes(i))pick.push(i);
  const optimal=assess(rows,pick.sort((a,b)=>a-b),loss);
  return {cases:rows.length,optimal,uniform,lower:lo};
}
export function study(settings){return {settings,...plan(scenarios(settings),settings)};}
