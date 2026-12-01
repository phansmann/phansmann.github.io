"""Data for the home-page animation "stretching hydrogen": one bond length, two problems.

Molecule: H2 potential energy curves in the cc-pVDZ basis, exact (full configuration
interaction, FCI) and restricted Hartree-Fock (RHF), relative to two hydrogen atoms.

Solid: a lattice of hydrogen atoms at the same nearest-neighbour distance R, described by a
one-band Hubbard model whose parameters come from H2 itself: the hopping t(R) and the on-site
Coulomb integral U(R) of Loewdin-orthogonalised 1s orbitals (STO-3G minimal basis, unscreened).
Lattice: Bethe lattice with six neighbours (the coordination of the simple cubic lattice),
half bandwidth D = 2 sqrt(6) |t|. Solved with dynamical mean-field theory (DMFT) at T = 0 and
half filling, impurity solver: iterated perturbation theory (IPT) on the real frequency axis.
R is increased from small to large on the metallic branch, which at T = 0 is the ground state
up to U_c2 (IPT: U_c2 about 3.3 D). The spectral function A(omega) is stored in eV.

Run:  uv run -p 3.12 --with 'pyscf==2.8.0' --with scipy python tools/hydrogen.py
Writes assets/sims/hydrogen-data.js (window.SimData.hydrogen).
"""
import base64, json, sys
import numpy as np
from numpy.fft import rfft, irfft
from scipy.linalg import sqrtm
from scipy.signal import hilbert
from pyscf import gto, scf, fci, ao2mo

HA = 27.211386245988           # eV per hartree
Z_NEIGHBOURS = 6

# ---------- molecule ----------
def h2_curves(Rs):
    ha = gto.M(atom="H 0 0 0", basis="cc-pvdz", spin=1, verbose=0)
    e_atom = scf.UHF(ha).run().e_tot
    rhf, ex = [], []
    for R in Rs:
        m = gto.M(atom=f"H 0 0 0; H 0 0 {R}", basis="cc-pvdz", verbose=0)
        mf = scf.RHF(m).run()
        rhf.append((mf.e_tot - 2 * e_atom) * HA)
        ex.append((fci.FCI(mf).kernel()[0] - 2 * e_atom) * HA)
    return np.array(rhf), np.array(ex)

def h2_t_U(R):
    m = gto.M(atom=f"H 0 0 0; H 0 0 {R}", basis="sto-3g", verbose=0)
    X = np.linalg.inv(sqrtm(m.intor("int1e_ovlp"))).real
    h = X.T @ (m.intor("int1e_kin") + m.intor("int1e_nuc")) @ X
    eri = ao2mo.restore(1, ao2mo.kernel(m, X), 2)
    return h[0, 1] * HA, eri[0, 0, 0, 0] * HA

# ---------- DMFT with IPT, Bethe lattice, units of D ----------
L, NW, ETA = 40.0, 2 ** 16, 0.003
w = np.linspace(-L, L, NW, endpoint=False)
dw = w[1] - w[0]
iz = NW // 2                                     # index of omega = 0

def flip(a):
    """a(-w) on the grid: index i holds w_i, -w_i sits at index NW - i."""
    return a[(NW - np.arange(NW)) % NW]

def conv(a, b):
    """(a*b)(w) on the grid, both arrays on the same symmetric grid."""
    n = 2 * NW
    c = irfft(rfft(a, n) * rfft(b, n), n)[: 2 * NW - 1] * dw
    return c[iz: iz + NW]                        # shift so that zero maps to zero

def bethe_G(zeta):
    s = np.sqrt(zeta ** 2 - 1.0 + 0j)
    g1, g2 = 2 * (zeta - s), 2 * (zeta + s)      # D = 1: G = 2 (zeta -+ sqrt(zeta^2 - 1))
    return np.where(g1.imag <= 0, g1, g2)

def ipt(U, G, iters=600, mix=0.6, tol=1e-7):
    for _ in range(iters):
        G0 = 1.0 / (w + 1j * ETA - G / 4.0)
        r0 = -G0.imag / np.pi
        rp = np.where(w > 0, r0, 0.0)
        rm_rev = np.where(w > 0, flip(r0), 0.0)   # rho0(-w) for w > 0, occupied states mirrored
        t1 = conv(conv(rp, rp), rm_rev)
        im = -np.pi * U ** 2 * (t1 + flip(t1))
        re = hilbert(-im).imag                   # Kramers-Kronig: Re Sigma = H[-Im Sigma]
        Gn = bethe_G(w + 1j * ETA - (re + 1j * im))
        # The point omega = 0 alone can carry the pinned metallic value G(0) = -2i even when the
        # quasi-particle peak is narrower than the grid. Take it from its neighbours, which changes
        # nothing for a resolved peak and removes the single-point artefact in the insulator.
        Gn[iz] = 0.5 * (Gn[iz - 1] + Gn[iz + 1])
        diff = np.max(np.abs(Gn - G))
        G = mix * Gn + (1 - mix) * G
        if diff < tol:
            break
    slope = (re[iz + 1] - re[iz - 1]) / (2 * dw)
    Z = 1.0 / (1.0 - slope) if slope < 0 else 0.0
    return G, Z

def main():
    Rs = np.round(np.arange(0.40, 3.001, 0.02), 3)
    rhf, ex = h2_curves(Rs)
    print("H2 curves done", file=sys.stderr)

    Rl = np.round(np.arange(0.50, 2.801, 0.05), 3)
    E = np.round(np.arange(-24.0, 24.0001, 0.05), 3)     # eV grid of the stored spectra
    G = bethe_G(w + 1j * ETA)
    rows, Zs, ts, Us = [], [], [], []
    insulating = False
    for R in Rl:
        t, U = h2_t_U(R)
        D = 2 * np.sqrt(Z_NEIGHBOURS) * abs(t)
        if insulating:
            # beyond U_c2 only the insulator exists: start from two Hubbard bands, not from the metal,
            # whose quasi-particle peak would otherwise survive as a single grid point at omega = 0
            u = U / D
            G = 0.5 / (w - u / 2 + 0.5j) + 0.5 / (w + u / 2 + 0.5j)
        G, Z = ipt(U / D, G)
        if Z < 0.01:
            insulating = True
        A = -G.imag / np.pi / D                          # per eV
        Ae = np.interp(E / D, w, A, left=0, right=0)
        rows.append(Ae); Zs.append(Z); ts.append(t); Us.append(U)
        print(f"R={R:.2f} t={t:7.3f} U={U:6.2f} U/D={U / D:6.2f} Z={Z:.3f} norm={A.sum() * dw * D:.3f}", file=sys.stderr)

    # spectra as bytes, each row scaled to its own maximum (the maximum is stored)
    amax = [float(r.max()) for r in rows]
    q = np.array([np.round(255 * r / m) for r, m in zip(rows, amax)], dtype=np.uint8)
    out = {
        "R": Rs.tolist(), "E_rhf": np.round(rhf, 3).tolist(), "E_exact": np.round(ex, 3).tolist(),
        "Rl": Rl.tolist(), "t": np.round(ts, 3).tolist(), "U": np.round(Us, 2).tolist(),
        "Z": np.round(Zs, 3).tolist(), "w0": float(E[0]), "dw": 0.05, "nw": len(E),
        "amax": np.round(amax, 4).tolist(), "A": base64.b64encode(q.tobytes()).decode(),
        "z": Z_NEIGHBOURS,
    }
    with open("assets/sims/hydrogen-data.js", "w") as f:
        f.write("// Generated by tools/hydrogen.py. Do not edit.\n")
        f.write("window.SimData = window.SimData || {};\nwindow.SimData.hydrogen = ")
        json.dump(out, f, separators=(",", ":"))
        f.write(";\n")

if __name__ == "__main__":
    main()
