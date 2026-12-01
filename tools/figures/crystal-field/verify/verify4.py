import numpy as np
from verify import *
from verify3 import Qop
for r in (0.625, 9/5):
    H=two_body(coulomb_op({0:0,2:1.0,4:r}),3); Q=two_body(Qop,3)
    print("F4/F2=",r,"||[V,Q]||=",np.linalg.norm(H@Q-Q@H))
# spin-orbit Eq. 52
z=1.0
so={}
for m in ms:
    for s in (1,-1):
        so[(idx[(m,s)],idx[(m,s)])]=z*m*s/2   # m*sigma with sigma=+-1/2
    if m+1<=l:
        val=0.5*z*np.sqrt((l+m+1)*(l-m))
        a=(idx[(m+1,-1)],idx[(m,1)]); b=(idx[(m,1)],idx[(m+1,-1)])
        so[a]=so.get(a,0)+val; so[b]=so.get(b,0)+val
for n in (1,9):
    w=np.round(np.linalg.eigvalsh(one_body(so,n)),6)
    u,c=np.unique(w,return_counts=True); print("d^%d SO levels"%n,dict(zip(u,c)))
