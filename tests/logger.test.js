import {study,plan,advance,kernel,cover,scenarios} from '../src/heat.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const s=JSON.parse(readFileSync('examples/startup.json')),r=study(s);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('objective',()=>{near(r.optimal.error,.42813647378190733);near(r.uniform.error,1.0749955182700042)});
test('certificate',()=>near(r.lower,r.optimal.error));
test('lag pole collision',()=>{
 const tau=1/kernel(.6).fast,z={s:10,c:0,y:0};
 near(advance(z,1,tau).y,advance(advance(z,.5,tau),.5,tau).y);
});
test('zero heat',()=>near(study({...s,heat:[0],before:[]}).optimal.error,0));
test('disconnected guard',()=>assert.throws(()=>cover([{peak:{value:1},readings:[1,0,1]}],3,1,.1)));
test('all controls',()=>{
 for(const lag of [1,3]){
  const rows=scenarios({...s,lags:[.15,.4,lag]});
  for(const loss of [0,1]){
   let prev=Infinity;
   for(let budget=2;budget<=8;budget++){
    const {optimal:a,uniform:b}=plan(rows,{...s,budget,loss});
    assert.ok(a.error<=prev+1e-9&&a.error<=b.error+1e-9);
    assert.equal(new Set(a.indices).size,budget);
    prev=a.error;
   }
  }
 }
});
for(const [k,x] of Object.entries({gap:0,heat:[Infinity],before:[[1,2],[2,1]],lags:[0],slots:1,step:0,loss:2,budget:17}))
 test('reject '+k,()=>assert.throws(()=>study({...s,[k]:x}),RangeError));
test('CLI round trip and error',()=>{
 assert.deepEqual(JSON.parse(execFileSync(process.execPath,['src/cli.js'])),r);
 assert.equal(spawnSync(process.execPath,['src/cli.js','package.json']).status,1);
});
test('bundle controls and export',async()=>{
 const html=readFileSync('dist/index.html','utf8');
 const fields=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
 fields.mode.value='optimal';fields.budget.value=4;fields.loss.value=1;fields.lag.value=1;
 let blob;
 runInNewContext(html.split('<script type="module">')[1].split('</script>')[0],{
 document:{getElementById:k=>fields[k],createElement:()=>({click(){}})},Blob,
 URL:{createObjectURL:b=>{blob=b;},revokeObjectURL(){}},setTimeout:f=>f()
 });
 assert.match(fields.peak.textContent,/0.428/);
 fields.mode.value='uniform';fields.mode.onchange();assert.match(fields.peak.textContent,/1.075/);
 fields.save.onclick();assert.equal(JSON.parse(await blob.text()).cases,7560);
});
