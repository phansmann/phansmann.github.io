"""Check Eq. (1.75) and the table (1.79): Kanamori parameters of t2g and eg from Slater integrals,
the shell averages (1.76), and one L_z-conserving inter-orbital scattering element used in a figure."""
import sympy as sp
from sympy.physics.wigner import gaunt
F = {0: sp.Symbol('F0'), 2: sp.Symbol('F2'), 4: sp.Symbol('F4')}
l = 2; ms = range(-2, 3)
def c(k, m, mp):
    return sp.sqrt(4*sp.pi/(2*k+1)) * (-1)**m * gaunt(l, k, l, -m, m-mp, mp)
def v(m1, m2, m3, m4):
    if m1 + m2 != m3 + m4: return 0
    return sp.nsimplify(sp.simplify(sum(F[k]*c(k, m1, m4)*c(k, m3, m2) for k in (0, 2, 4))))
V = {(a,b,cc,d): v(a,b,cc,d) for a in ms for b in ms for cc in ms for d in ms}
s2 = 1/sp.sqrt(2); I = sp.I
T = {  # real orbital -> coefficients on m
 'xy': {-2: I*s2, 2: -I*s2}, 'yz': {-1: I*s2, 1: I*s2}, 'xz': {-1: s2, 1: -s2},
 'z2': {0: 1}, 'x2y2': {-2: s2, 2: s2}}
def vr(a, b, cc, d):
    tot = 0
    for m1, x1 in T[a].items():
        for m2, x2 in T[b].items():
            for m3, x3 in T[cc].items():
                for m4, x4 in T[d].items():
                    tot += sp.conjugate(x1)*sp.conjugate(x2)*x3*x4*V[(m1,m2,m3,m4)]
    return sp.expand(sp.simplify(tot))
for name, (a, b) in {'t2g': ('xy', 'yz'), 'eg': ('z2', 'x2y2')}.items():
    U, Up, J, Jp = vr(a,a,a,a), vr(a,b,b,a), vr(a,b,a,b), vr(a,a,b,b)
    print(name, 'U =', U, '| U\' =', Up, '| J =', J, '| pair-hop =', Jp, '| U-2J-U\' =', sp.simplify(U-2*J-Up))
Uavg = sp.simplify(sum(V[(m,mp,mp,m)] for m in ms for mp in ms)/25)
UmJ = sp.simplify(sum(V[(m,mp,mp,m)] - V[(m,mp,m,mp)] for m in ms for mp in ms if m != mp)/20)
print('U_avg =', Uavg, '| J_avg =', sp.simplify(Uavg-UmJ))
print('v(1,0,-1,2) =', V[(1,0,-1,2)], ' v(2,-1,0,1) =', V[(2,-1,0,1)])
