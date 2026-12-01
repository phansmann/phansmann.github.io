import numpy as np
from sympy import Ynm, symbols, N, pi, sqrt
th,ph=symbols('theta phi')
lig=[(np.pi/2,0),(np.pi/2,np.pi/2),(np.pi/2,np.pi),(np.pi/2,3*np.pi/2),(0,0),(np.pi,0)]
cnt=0;c2=0
for k in (0,2,4,6):
    row=[]
    for m in range(-k,k+1):
        A=sum(complex(N(sqrt(4*pi/(2*k+1))*Ynm(k,m,th,ph).expand(func=True).subs({th:t,ph:p}))).conjugate() for t,p in lig)
        row.append((m,round(A.real,5)))
        cnt+=1; c2+= (m%2==0)
    print(k,[r for r in row if abs(r[1])>1e-9])
print("total",cnt,"C2",c2)
print(np.sqrt(5/14),-np.sqrt(7/2))
