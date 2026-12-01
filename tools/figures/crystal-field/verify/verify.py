"""Verification of the numbers drawn in the figures of lessons 06-09."""
import itertools
import numpy as np
from sympy.physics.quantum.cg import CG
from sympy import S

l = 2
ms = list(range(-l, l + 1))
orbs = [(m, s) for s in (+1, -1) for m in ms]  # s=+1 up, -1 down
idx = {o: i for i, o in enumerate(orbs)}
NO = len(orbs)

def cg(j1, m1, j2, m2, j3, m3):
    if m1 + m2 != m3:
        return 0.0
    return float(CG(S(j1), S(m1), S(j2), S(m2), S(j3), S(m3)).doit())

M = {0: 1.0, 2: 10 / 7, 4: 18 / 7}

def vmat(F):
    """Eq. (28) of lesson 06, exactly as written."""
    v = np.zeros((5, 5, 5, 5))
    for m1, m2, m3, m4 in itertools.product(ms, repeat=4):
        tot = 0.0
        for k in (0, 2, 4):
            ssum = 0.0
            for kap in range(-k, k + 1):
                ssum += cg(l, m1, k, kap, l, m4) * cg(l, m3, k, kap, l, m2)
            tot += F[k] / (2 * k + 1) * M[k] * ssum
        v[m1 + 2, m2 + 2, m3 + 2, m4 + 2] = tot
    return v

# ---- Fock space helpers
def apply_ann(i, st):
    if not (st >> i) & 1:
        return None, 0
    sign = (-1) ** bin(st & ((1 << i) - 1)).count("1")
    return st ^ (1 << i), sign

def apply_cre(i, st):
    if (st >> i) & 1:
        return None, 0
    sign = (-1) ** bin(st & ((1 << i) - 1)).count("1")
    return st | (1 << i), sign

def basis(n):
    return [sum(1 << i for i in c) for c in itertools.combinations(range(NO), n)]

def two_body(op4, n):
    """op4: dict (a,b,c,d)->val for  sum val c+_a c+_b c_c c_d."""
    B = basis(n)
    pos = {b: i for i, b in enumerate(B)}
    H = np.zeros((len(B), len(B)), dtype=complex)
    for (a, b, c, d), val in op4.items():
        if abs(val) < 1e-14:
            continue
        for j, st in enumerate(B):
            s1, g1 = apply_ann(d, st)
            if s1 is None: continue
            s2, g2 = apply_ann(c, s1)
            if s2 is None: continue
            s3, g3 = apply_cre(b, s2)
            if s3 is None: continue
            s4, g4 = apply_cre(a, s3)
            if s4 is None: continue
            H[pos[s4], j] += val * g1 * g2 * g3 * g4
    return H

def one_body(op2, n):
    B = basis(n)
    pos = {b: i for i, b in enumerate(B)}
    H = np.zeros((len(B), len(B)), dtype=complex)
    for (a, b), val in op2.items():
        if abs(val) < 1e-14:
            continue
        for j, st in enumerate(B):
            s1, g1 = apply_ann(b, st)
            if s1 is None: continue
            s2, g2 = apply_cre(a, s1)
            if s2 is None: continue
            H[pos[s2], j] += val * g1 * g2
    return H

def coulomb_op(F):
    v = vmat(F)
    op = {}
    for m1, m2, m3, m4 in itertools.product(ms, repeat=4):
        val = v[m1 + 2, m2 + 2, m3 + 2, m4 + 2]
        if abs(val) < 1e-14: continue
        for mu in (1, -1):
            for nu in (1, -1):
                key = (idx[(m1, mu)], idx[(m2, nu)], idx[(m3, nu)], idx[(m4, mu)])
                op[key] = op.get(key, 0) + 0.5 * val
    return op

def Lops():
    lz, lp = {}, {}
    sz, sp = {}, {}
    for (m, s) in orbs:
        lz[(idx[(m, s)], idx[(m, s)])] = m
        sz[(idx[(m, s)], idx[(m, s)])] = s / 2
        if m + 1 <= l:
            lp[(idx[(m + 1, s)], idx[(m, s)])] = np.sqrt(l * (l + 1) - m * (m + 1))
    for m in ms:
        sp[(idx[(m, 1)], idx[(m, -1)])] = 1.0
    return lz, lp, sz, sp

def casimir(n, z, p):
    Z = one_body(z, n); P = one_body(p, n)
    return P.conj().T @ P + Z @ Z + Z

def labels(H, n):
    lz, lp, sz, sp = Lops()
    L2 = casimir(n, lz, lp); S2 = casimir(n, sz, sp)
    # diagonalize H + tiny*L2 + tiny*S2 to resolve
    w, U = np.linalg.eigh(H + 1e-7 * L2 + 1e-9 * S2)
    out = []
    for i in range(len(w)):
        u = U[:, i]
        LL = (u.conj() @ L2 @ u).real; SS = (u.conj() @ S2 @ u).real
        L = (-1 + np.sqrt(1 + 4 * LL)) / 2; Sv = (-1 + np.sqrt(1 + 4 * SS)) / 2
        out.append((round(w[i], 6), round(L, 3), round(Sv, 3)))
    return out

def terms(H, n):
    from collections import Counter
    c = Counter((e, L, s) for e, L, s in labels(H, n))
    res = []
    for (e, L, s), deg in sorted(c.items()):
        res.append((e, L, s, deg))
    return res

LET = "SPDFGHIK"
def name(L, s):
    return f"{int(round(2*s+1))}{LET[int(round(L))]}"

if __name__ == "__main__":
    F = {0: 0.0, 2: 10.0, 4: 6.25}
    B = F[2] / 49 - 5 * F[4] / 441; C = 35 * F[4] / 441; A = F[0] - 49 * F[4] / 441
    print("B, C, A (eV):", B, C, A)
    H2 = two_body(coulomb_op(F), 2)
    assert np.allclose(H2, H2.conj().T)
    print("d2 terms from Eq.(28):")
    T = terms(H2, 2)
    for e, L, s, deg in T:
        print(f"  {name(L,s)}  E={e:+.4f}  deg={deg}  (2L+1)(2S+1)={(2*L+1)*(2*s+1):.0f}")
    racah = {"3F": A - 8 * B, "1D": A - 3 * B + 2 * C, "3P": A + 7 * B, "1G": A + 4 * B + 2 * C, "1S": A + 14 * B + 7 * C}
    for k, val in racah.items():
        print("  Racah", k, round(val, 4))
    avg = np.trace(H2).real / 45
    print("trace average", avg, "Eq.30", F[0] - 2 / 63 * (F[2] + F[4]))
    # F0 only shift
    H0 = two_body(coulomb_op({0: 1.0, 2: 0, 4: 0}), 2)
    print("F0=1 only: unique eigenvalues", np.unique(np.round(np.linalg.eigvalsh(H0), 8)))
