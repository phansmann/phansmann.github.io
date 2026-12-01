"""Check Kanamori (1.78) as written in the notes: two-electron spectrum (Problem 1.5),
spin-rotation and orbital-rotation invariance, for M = 2 and 3 orbitals, and density-density."""
import itertools, numpy as np

def ops(M):
    n = 2*M  # modes (alpha, sigma) -> 2*alpha + s, s=0 up, 1 down
    dim = 2**n
    c = []
    for p in range(n):
        A = np.zeros((dim, dim))
        for st in range(dim):
            if st >> p & 1:
                sign = (-1)**bin(st & ((1 << p) - 1)).count("1")
                A[st ^ (1 << p), st] = sign
        c.append(A)
    return c

def build(M, U, Up, J, dd=False):
    c = ops(M); cd = [a.T for a in c]
    idx = lambda a, s: 2*a + s
    nn = lambda a, s: cd[idx(a,s)] @ c[idx(a,s)]
    H = 0
    for a in range(M):
        H = H + U * nn(a,0) @ nn(a,1)
    for a in range(M):
        for b in range(M):
            if a == b: continue
            for s in (0,1):
                for t in (0,1):
                    H = H + 0.5*(Up - (J if s == t else 0)) * nn(a,s) @ nn(b,t)
            if not dd:
                H = H - J * cd[idx(a,0)] @ c[idx(a,1)] @ cd[idx(b,1)] @ c[idx(b,0)]
                H = H + J * cd[idx(a,0)] @ cd[idx(a,1)] @ c[idx(b,1)] @ c[idx(b,0)]
    Splus = sum(cd[idx(a,0)] @ c[idx(a,1)] for a in range(M))
    Nop = sum(cd[p] @ c[p] for p in range(2*M))
    L = {}
    for a, b in itertools.combinations(range(M), 2):
        L[(a,b)] = sum(cd[idx(a,s)] @ c[idx(b,s)] - cd[idx(b,s)] @ c[idx(a,s)] for s in (0,1))
    return H, Splus, Nop, L

U, J = 4.0, 0.7
for M in (2, 3):
    for label, Up, dd in (("Kanamori U'=U-2J", U-2*J, False), ("Kanamori U'=U-1.5J", U-1.5*J, False), ("density-density U'=U-2J", U-2*J, True)):
        H, Sp, N, L = build(M, U, Up, J, dd)
        spin = np.abs(H @ Sp - Sp @ H).max()
        orb = max(np.abs(H @ X - X @ H).max() for X in L.values())
        print(f"M={M} {label:28s} [H,S+]={spin:.2e} max[H,L_ab]={orb:.2e}")
    # two-electron spectrum
    for label, dd in (("Kanamori", False), ("dens-dens", True)):
        H, Sp, N, L = build(M, U, U-2*J, J, dd)
        P = np.diag(np.isclose(np.diag(N), 2)).astype(float)
        sel = np.where(np.isclose(np.diag(N), 2))[0]
        ev = np.linalg.eigvalsh(H[np.ix_(sel, sel)])
        vals, cnt = np.unique(np.round(ev, 6), return_counts=True)
        print(f"  M={M} {label}: two-electron levels", [(v, k) for v, k in zip(vals, cnt)], " U'-J=", U-3*J, "U'+J=", U-J, "U+J=", U+J)
