import numpy as np, itertools
from collections import Counter
from verify import *
F={0:0.0,2:10.0,4:6.25}
op=coulomb_op(F)
lz,lp,sz,sp=Lops()
# Q operator Eq 32
Qop={}
for m in ms:
    for mp in ms:
        key=(idx[(m,1)],idx[(-m,-1)],idx[(-mp,-1)],idx[(mp,1)])
        Qop[key]=Qop.get(key,0)+(-1)**(m+mp)
def termlist(n):
    H=two_body(op,n); L2=casimir(n,lz,lp); S2=casimir(n,sz,sp); Q=two_body(Qop,n)
    Lz=one_body(lz,n); Sz=one_body(sz,n)
    # highest-weight states: count multiplicities of (L,S) via Lz,Sz diagonal counts
    B=basis(n)
    cnt=Counter()
    for st in B:
        ML=sum(m for (m,s) in orbs if (st>>idx[(m,s)])&1)
        MS=sum(s for (m,s) in orbs if (st>>idx[(m,s)])&1)/2
        cnt[(ML,MS)]+=1
    terms=Counter()
    for L in range(0,13):
        for S2x in range(0,11):
            Sv=S2x/2
            N=cnt[(L,Sv)]-cnt[(L+1,Sv)]-cnt[(L,Sv+1)]+cnt[(L+1,Sv+1)]
            if N>0: terms[(L,Sv)]=N
    return terms,H,L2,S2,Q,Lz,Sz
for n in range(0,11):
    t,*_=termlist(n)
    print(n, sum(int((2*L+1)*(2*S+1))*k for (L,S),k in t.items()), " ".join(f"{int(2*S+1)}{LET[L]}"+(f"x{k}" if k>1 else "") for (L,S),k in sorted(t.items(),key=lambda x:(-x[0][1],-x[0][0]))))
# Q in d^n for each term: eigenvalues of Q in highest-weight subspace (ML=L, MS=S)
for n in (1,2,3):
    t,H,L2,S2,Q,Lz,Sz=termlist(n)
    assert np.allclose(Q@L2,L2@Q) and np.allclose(Q@S2,S2@Q)
    print("n=",n,"[V,Q]=0?",np.allclose(H@Q,Q@H))
    for (L,S),k in sorted(t.items()):
        # projector on L2=L(L+1), S2, Lz=L, Sz=S
        M=L2-L*(L+1)
        Pn=np.diag((np.abs(np.diag(Lz)-L)<1e-9)&(np.abs(np.diag(Sz)-S)<1e-9)).astype(float)
        sub=np.where(np.diag(Pn)>0)[0]
        L2s=L2[np.ix_(sub,sub)]; S2s=S2[np.ix_(sub,sub)]
        w,U=np.linalg.eigh(L2s+100*S2s)
        sel=U[:,np.abs(w-(L*(L+1)+100*S*(S+1)))<1e-6]
        Qs=sel.conj().T@Q[np.ix_(sub,sub)]@sel
        Hs=sel.conj().T@H[np.ix_(sub,sub)]@sel
        print(f"  {int(2*S+1)}{LET[L]} Q eig {np.round(np.linalg.eigvalsh(Qs),6)}  E {np.round(np.linalg.eigvalsh(Hs),4)}")
# Q in real orbitals: same/different
