"""No shared solver code. Matrix exponential, root brackets and exhaustive deletion."""
import json,subprocess,itertools
from pathlib import Path
import numpy as np
from scipy.linalg import expm
cfg=json.loads(Path('examples/startup.json').read_text())
orders=np.array([p for p in itertools.permutations(range(8))
                 if all(p.index(i)<p.index(j) for i,j in cfg['before'])])
assert len(orders)==2520
M=np.array([[-1,.6],[.2,-.2]])
scale=np.sqrt([1,3])
w,V=np.linalg.eigh(scale[:,None]*M/scale)
z=np.zeros((len(orders),2))
peak=np.zeros(len(orders))
for j in range(8):
    z[:,0]+=np.array(cfg['heat'])[orders[:,j]]
    def at(t):
        return (((z*scale)@V)*np.exp(t[:,None]*w))@V.T/scale
    hi=np.full(len(z),100. if j==7 else cfg['gap'])
    if j==7: assert np.all(at(hi)[:,0]<at(hi)[:,1])
    lo=hi*0
    for _ in range(48):
        mid=(hi+lo)/2
        s,c=at(mid).T
        lo,hi=np.where(s>c,mid,lo),np.where(s>c,hi,mid)
    peak=np.maximum(peak,at(lo)[:,1])
    z=z@expm(M*cfg['gap']).T
values=[]
for tau in cfg['lags']:
    A=np.array([[-1,.6,0],[.2,-.2,0],[0,1/tau,-1/tau]])
    u=np.zeros((len(orders),3))
    for j in range(8):
        if j:u=u@expm(A*cfg['gap']).T
        u[:,0]+=np.array(cfg['heat'])[orders[:,j]]
    values.append(np.array([(u@expm(A*i*cfg['step']).T)[:,2] for i in range(16)]))
Y=np.hstack(values)
P=np.tile(peak,len(values))
def score(ids):
    v=Y[list(ids)]
    return max(float(np.max(P-np.max(np.delete(v,j,axis=0),axis=0))) for j in range(4))
best,ids=min((score(ids),ids) for ids in itertools.combinations(range(16),4))
baseline=score([0,5,10,15])
r=json.loads(subprocess.check_output(['node','src/cli.js']))
err=max(abs(best-r['optimal']['error']),abs(best-score(r['optimal']['indices'])),abs(baseline-r['uniform']['error']))
assert err<1e-10
print(json.dumps(dict(scenarios=len(P),schedules=1820,indices=ids,optimal_K=best,uniform_K=baseline,max_error_K=err),indent=2))
