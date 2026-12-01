import numpy as np, itertools
from verify import *
s2=np.sqrt(2)
# real orbitals Eqs 35-39: rows = coefficients on m=-2..2
T=np.zeros((5,5),complex)
names=["xy","xz","yz","3z2-r2","x2-y2"]
T[0,[0,4]]=[1j/s2,-1j/s2]
T[1,[1,3]]=[1/s2,-1/s2]
T[2,[1,3]]=[1j/s2,1j/s2]
T[3,2]=1
T[4,[0,4]]=[1/s2,1/s2]
def vreal(F):
    v=vmat(F)
    # v_{abcd} = sum T*_a m1 T*_b m2 v T_c m3 T_d m4
    return np.einsum('am,bn,mnpq,cp,dq->abcd',T.conj(),T.conj(),v,T,T)
# express in A,B,C: A=F0-49F4/441, B=F2/49-5F4/441, C=35F4/441
def F_from(A,B,C):
    F4=C*441/35; F2=49*(B+5*F4/441); F0=A+49*F4/441
    return {0:F0,2:F2,4:F4}
basisABC=[(1,0,0),(0,1,0),(0,0,1)]
Vs=[vreal(F_from(*b)) for b in basisABC]
def expr(get):
    c=[get(V) for V in Vs]
    assert all(abs(x.imag)<1e-10 for x in c)
    return tuple(round(x.real,6) for x in c)
print("U (same orbital) and U', J")
for a in range(5):
    print(names[a],"U=",expr(lambda V:V[a,a,a,a]))
for a,b in itertools.combinations(range(5),2):
    print(f"{names[a]:7s}{names[b]:7s} U'={expr(lambda V:V[a,b,b,a])} J={expr(lambda V:V[a,b,a,b])}")
