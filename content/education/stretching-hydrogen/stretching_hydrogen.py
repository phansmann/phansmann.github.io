"""Stretching hydrogen: one bond length, two problems, solved with SOLAX.

What this script computes
-------------------------
1. The molecule. The potential energy curve of H2 in the cc-pVDZ basis, with restricted
   Hartree-Fock (RHF) and with full configuration interaction (FCI). PySCF supplies the
   integrals and the Hartree-Fock orbitals. SOLAX writes the Hamiltonian in second
   quantisation and diagonalises it exactly in the space of all Slater determinants.
2. The model. A lattice of hydrogen atoms with the same nearest-neighbour distance R is
   described by a one-band Hubbard model. Its hopping t(R) and on-site Coulomb repulsion U(R)
   are taken from H2 itself: the integrals of the two orthogonalised 1s orbitals in the
   minimal STO-3G basis (unscreened).
3. The lattice. The Hubbard model is solved with dynamical mean-field theory (DMFT). The
   lattice is replaced by one site (the impurity) coupled to a few bath orbitals, and the
   bath is adjusted until the impurity reproduces the lattice. SOLAX solves the impurity by
   exact diagonalisation (ED). The result is the spectral function A(omega) and the
   quasi-particle weight Z as R grows: the metal turns into a Mott insulator.

How to run
----------
    pip install quantumsolax==0.1.0 pyscf==2.15.0 matplotlib
    python stretching_hydrogen.py

or, with uv:  uv run --with quantumsolax==0.1.0 --with pyscf==2.15.0 --with matplotlib python stretching_hydrogen.py

The versions are pinned because PySCF 2.15.1 has no prebuilt package for Apple Silicon (pip then
tries to compile it). PySCF 2.15.0 installs on Linux, macOS and Windows.

It runs in about a minute on a laptop and writes stretching_hydrogen.png (the figures) and
stretching_hydrogen.npz (the numbers). The file is split into cells (# %%), so it can also be
run step by step in VS Code or Jupyter.

Conventions
-----------
- Spin-orbitals are numbered site by site, spin up first: 2*i (up) and 2*i + 1 (down).
- A SOLAX determinant is a string of 0 and 1, character k is the occupation of spin-orbital k.
- sx.Operator((1, 1, 0, 0), [[a, b, c, d]], [v]) is v c^dag_a c^dag_b c_c c_d.
- Energies of the molecule in hartree (Ha), of the lattice in units of the half bandwidth D,
  converted to eV for the plots.

References: A. Georges, G. Kotliar, W. Krauth, M. J. Rozenberg, Rev. Mod. Phys. 68, 13 (1996)
(DMFT, Bethe lattice). M. Caffarel and W. Krauth, Phys. Rev. Lett. 72, 1545 (1994) (exact
diagonalisation as impurity solver, bath fit on the Matsubara axis).

Source: https://hansmann-group.de/education/stretching-hydrogen/

Copyright (c) 2026 Philipp Hansmann. MIT licence:
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or
substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES
OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
"""

# %% Imports and constants
import itertools

import matplotlib.pyplot as plt
import numpy as np
import solax as sx
from pyscf import ao2mo, fci, gto, scf
from scipy.linalg import sqrtm
from scipy.optimize import minimize

HARTREE = 27.211386245988   # eV
UP, DN = 0, 1


def so(site, spin):
    """Index of the spin-orbital (site, spin) in the interleaved order 0up, 0dn, 1up, 1dn, ..."""
    return 2 * site + spin


def sector_basis(n_sites, n_up, n_dn):
    """All Slater determinants with n_up up and n_dn down electrons on n_sites sites."""
    dets = []
    for ups in itertools.combinations(range(n_sites), n_up):
        for dns in itertools.combinations(range(n_sites), n_dn):
            occ = ["0"] * (2 * n_sites)
            for i in ups:
                occ[so(i, UP)] = "1"
            for i in dns:
                occ[so(i, DN)] = "1"
            dets.append("".join(occ))
    return sx.Basis(dets)


def matrix(op, rows, cols=None):
    """Dense matrix of a SOLAX operator: entry (m, n) is <rows[m]| op |cols[n]>."""
    return op.build_matrix(rows, cols).to_scipy().toarray()


# %% Part 1: the H2 molecule, Hartree-Fock against the exact answer
#
# In an orthonormal basis of orbitals p, q, r, s the electronic Hamiltonian reads
#   H = E_nuc + sum_pq h_pq sum_s c^dag_ps c_qs
#             + 1/2 sum_pqrs (pq|rs) sum_st c^dag_ps c^dag_rt c_st c_qs ,
# with the one-electron integrals h_pq (kinetic energy and attraction to the nuclei) and the
# two-electron integrals (pq|rs) in chemists' notation. We use the Hartree-Fock orbitals.

def molecular_hamiltonian(h, eri, e_nuc):
    n = h.shape[0]
    posits, coeffs = [], []
    for p, q in itertools.product(range(n), repeat=2):
        for s in (UP, DN):
            posits.append([so(p, s), so(q, s)])
            coeffs.append(h[p, q])
    one_body = sx.Operator((1, 0), np.array(posits), np.array(coeffs))
    posits, coeffs = [], []
    for p, q, r, s in itertools.product(range(n), repeat=4):
        if abs(eri[p, q, r, s]) < 1e-12:
            continue
        for s1, s2 in itertools.product((UP, DN), repeat=2):
            posits.append([so(p, s1), so(r, s2), so(s, s2), so(q, s1)])
            coeffs.append(0.5 * eri[p, q, r, s])
    two_body = sx.Operator((1, 1, 0, 0), np.array(posits), np.array(coeffs))
    return one_body + two_body + e_nuc


def h2_energies(R, check=False):
    """RHF and FCI energy of H2 at bond length R (angstrom), in Ha."""
    mol = gto.M(atom=f"H 0 0 0; H 0 0 {R}", basis="cc-pvdz", verbose=0)
    hf = scf.RHF(mol).run()
    C = hf.mo_coeff                                  # Hartree-Fock orbitals as columns
    n = C.shape[1]                                   # 10 orbitals for H2 in cc-pVDZ
    h = C.T @ hf.get_hcore() @ C
    eri = ao2mo.restore(1, ao2mo.kernel(mol, C), n)  # (pq|rs) in the Hartree-Fock orbitals
    H = molecular_hamiltonian(h, eri, mol.energy_nuc())
    basis = sector_basis(n, 1, 1)                    # one up and one down electron: 100 determinants
    E = np.linalg.eigvalsh(matrix(H, basis))
    if check:
        # The Hartree-Fock determinant (both electrons in orbital 0) carries the RHF energy as
        # its diagonal element, and the lowest eigenvalue is the FCI energy of PySCF.
        hf_det = sx.Basis(["11" + "0" * (2 * n - 2)])
        assert np.isclose(matrix(H, hf_det)[0, 0], hf.e_tot)
        assert np.isclose(E[0], fci.FCI(hf).kernel()[0])
    return hf.e_tot, E[0]


def atom_energy():
    """Energy of one hydrogen atom in cc-pVDZ (exact for one electron: unrestricted HF)."""
    return scf.UHF(gto.M(atom="H 0 0 0", basis="cc-pvdz", spin=1, verbose=0)).run().e_tot


# %% Part 2: Hubbard parameters t(R) and U(R) from the hydrogen molecule
#
# In the minimal basis STO-3G each atom carries one 1s orbital. The two 1s orbitals overlap,
# so we orthogonalise them symmetrically (Loewdin, X = S^(-1/2)). The result is the pair of
# orthonormal orbitals that resemble the atomic ones most. In this basis
#   t = h_01 (hopping between the atoms, negative) and U = (00|00) (repulsion on one atom).

def hubbard_parameters(R):
    """Hopping t and on-site repulsion U of the hydrogen lattice at distance R, in eV."""
    mol = gto.M(atom=f"H 0 0 0; H 0 0 {R}", basis="sto-3g", verbose=0)
    X = np.linalg.inv(sqrtm(mol.intor("int1e_ovlp"))).real
    h = X.T @ (mol.intor("int1e_kin") + mol.intor("int1e_nuc")) @ X
    eri = ao2mo.restore(1, ao2mo.kernel(mol, X), 2)
    return h[0, 1] * HARTREE, eri[0, 0, 0, 0] * HARTREE


# %% Part 3: dynamical mean-field theory with an exact-diagonalisation impurity solver
#
# The lattice. DMFT is exact for infinitely many neighbours. We take the Bethe lattice in that
# limit: a semicircular density of states rho(e) = 2/(pi D^2) sqrt(D^2 - e^2), with the half
# bandwidth D = 2 sqrt(z) |t| chosen so that the second moment, z t^2, is that of z = 6
# neighbours. From here on energies are in units of D.
#
# The impurity. One site with the Hubbard interaction, written particle-hole symmetric so that
# half filling sits at chemical potential zero, coupled to N_BATH bath orbitals:
#   H = U (n_up - 1/2)(n_dn - 1/2) + sum_k,s eps_k b^dag_ks b_ks + sum_k,s V_k (b^dag_ks d_s + h.c.)
# The bath enters the impurity only through the hybridisation function
#   Delta(z) = sum_k V_k^2 / (z - eps_k) .
#
# The loop. For the Bethe lattice the self-consistency condition is Delta(z) = (D/2)^2 G(z),
# with the local Green's function G. Starting from a guess for the bath (for each new R the
# converged bath of the previous one):
#   (1) choose eps_k, V_k so that the bath reproduces Delta on the Matsubara axis,
#   (2) solve the impurity exactly, get its Green's function G_imp,
#   (3) set Delta = G_imp / 4 (D = 1) and go back to (1) until nothing changes.
# The Matsubara frequencies w_n = (2n + 1) pi / BETA belong to a fictitious temperature: they
# are only a grid on which two functions are compared. The ground state itself is at T = 0.

Z_NEIGHBOURS = 6                  # neighbours of a site, as in the simple cubic lattice
N_BATH = 5                        # odd: impurity plus bath is an even number of sites
N_SITES = N_BATH + 1
HALF = N_SITES // 2               # electrons per spin at half filling
BETA = 100.0                      # fictitious inverse temperature (units of 1/D)
WN = (2 * np.arange(400) + 1) * np.pi / BETA
ETA = 0.03                        # broadening of the poles on the real axis (units of D)


def impurity_operators():
    """The Hamiltonian, term by term with unit coefficients, and the creation operator d^dag_up.

    H is linear in its parameters, H = U H_U + sum_k eps_k N_k + sum_k V_k T_k. We build the
    matrices of H_U, N_k and T_k once with SOLAX and only recombine them in the loop.
    """
    d_up, d_dn = so(0, UP), so(0, DN)
    H_U = (sx.Operator((1, 0, 1, 0), np.array([[d_up, d_up, d_dn, d_dn]]), np.array([1.0]))
           + sx.Operator((1, 0), np.array([[d_up, d_up], [d_dn, d_dn]]), np.array([-0.5, -0.5]))
           + 0.25)
    N, T = [], []
    for k in range(1, N_SITES):
        b_up, b_dn = so(k, UP), so(k, DN)
        N.append(sx.Operator((1, 0), np.array([[b_up, b_up], [b_dn, b_dn]]), np.ones(2)))
        hop = sx.Operator((1, 0), np.array([[b_up, d_up], [b_dn, d_dn]]), np.ones(2))
        T.append(hop + hop.hconj)
    d_dag = sx.Operator((1,), np.array([[d_up]]), np.array([1.0]))
    return H_U, N, T, d_dag


def sector_matrices():
    """Matrices of all pieces in the three sectors a spin-up Green's function needs:
    the ground-state sector (HALF, HALF) and the sectors with one up electron more or less."""
    H_U, N, T, d_dag = impurity_operators()
    sectors = {"0": sector_basis(N_SITES, HALF, HALF),
               "+": sector_basis(N_SITES, HALF + 1, HALF),
               "-": sector_basis(N_SITES, HALF - 1, HALF)}
    mats = {key: (matrix(H_U, b), [matrix(n, b) for n in N], [matrix(t, b) for t in T])
            for key, b in sectors.items()}
    # <N+1| d^dag_up |N> (adds an electron) and <N-1| d_up |N> = <N| d^dag_up |N-1>^T
    add = matrix(d_dag, sectors["+"], sectors["0"])
    remove = matrix(d_dag, sectors["0"], sectors["-"]).T
    return mats, add, remove


def bath_from_params(x):
    """Particle-hole symmetric bath: one orbital at energy zero and pairs at +-eps.
    x = (v_0, eps_1, v_1, eps_2, v_2, ...) for N_BATH = 1 + 2 * (number of pairs)."""
    eps, V = [0.0], [x[0]]
    for e, v in zip(x[1::2], x[2::2]):
        eps += [e, -e]
        V += [v, v]
    return np.array(eps), np.array(V)


def hybridisation(eps, V, z):
    return np.sum(V[:, None] ** 2 / (z[None, :] - eps[:, None]), axis=0)


def fit_bath(delta_target, x0):
    """Step (1): least-squares fit of the bath to Delta(i w_n), low frequencies weighted most."""
    def cost(x):
        eps, V = bath_from_params(x)
        return np.sum(np.abs(hybridisation(eps, V, 1j * WN) - delta_target) ** 2 / WN)
    return minimize(cost, x0, method="BFGS", options={"gtol": 1e-10}).x


def solve_impurity(U, eps, V, mats, add, remove):
    """Step (2): exact ground state and the poles and weights of G_imp (Lehmann representation).

    G_imp(z) = sum_m |<m+|d^dag|0>|^2 / (z - (E_m+ - E_0)) + sum_m |<m-|d|0>|^2 / (z + (E_m- - E_0))
    """
    def H(key):
        H_U, N, T = mats[key]
        return U * H_U + sum(e * n for e, n in zip(eps, N)) + sum(v * t for v, t in zip(V, T))
    E0, psi = np.linalg.eigh(H("0"))
    E0, psi0 = E0[0], psi[:, 0]
    Ep, psip = np.linalg.eigh(H("+"))
    Em, psim = np.linalg.eigh(H("-"))
    poles = np.concatenate([Ep - E0, -(Em - E0)])
    weights = np.concatenate([(psip.T @ add @ psi0) ** 2, (psim.T @ remove @ psi0) ** 2])
    return poles, weights


def green(poles, weights, z):
    return np.sum(weights[:, None] / (z[None, :] - poles[:, None]), axis=0)


def semicircle_green(z):
    """Local Green's function of the semicircular density of states (D = 1)."""
    s = np.sqrt(z * z - 1 + 0j)
    g1, g2 = 2 * (z - s), 2 * (z + s)
    return np.where(g1.imag <= 0, g1, g2)        # the root with Im G < 0 (retarded, Im z > 0)


def dmft(U, x0, mats, add, remove, tol=1e-6, max_iter=300):
    """The DMFT loop at interaction U (units of D), starting from the bath parameters x0."""
    eps, V = bath_from_params(x0)
    delta = hybridisation(eps, V, 1j * WN)
    x = x0
    for it in range(max_iter):
        x = fit_bath(delta, x)                                   # (1)
        eps, V = bath_from_params(x)
        poles, weights = solve_impurity(U, eps, V, mats, add, remove)   # (2)
        delta_new = green(poles, weights, 1j * WN) / 4           # (3)
        change = np.max(np.abs(delta_new - delta))
        delta = delta_new
        if change < tol:
            break
    # Self-energy from Dyson's equation of the impurity, Sigma = G0^-1 - G_imp^-1 with
    # G0^-1(z) = z - Delta(z). Z from the lowest Matsubara frequency.
    g = green(poles, weights, 1j * WN[:1])
    sigma0 = 1j * WN[0] - hybridisation(eps, V, 1j * WN[:1]) - 1 / g
    Z = 1 / (1 - sigma0.imag[0] / WN[0])
    return x, poles, weights, Z, it + 1


def lattice_spectrum(poles, weights, x, w):
    """A(w) of the lattice on the real axis: Sigma from the impurity, G = G_semicircle(w - Sigma)."""
    z = w + 1j * ETA
    eps, V = bath_from_params(x)
    sigma = z - hybridisation(eps, V, z) - 1 / green(poles, weights, z)
    return -semicircle_green(z - sigma).imag / np.pi


# %% Part 4: run everything and plot
if __name__ == "__main__":
    # 1. The molecule
    R_mol = np.round(np.arange(0.40, 3.001, 0.05), 3)
    h2_energies(0.74, check=True)
    print("Check passed: SOLAX reproduces the RHF and FCI energies of PySCF at R = 0.74 A")
    e_atoms = 2 * atom_energy()
    E_rhf, E_fci = np.array([h2_energies(R) for R in R_mol]).T - e_atoms
    print(f"H2 at 0.74 A: binding energy {-E_fci[np.argmin(abs(R_mol - 0.74))] * HARTREE:.2f} eV (FCI)")

    # 2. and 3. The lattice: Hubbard parameters from H2, then DMFT on the metallic branch
    R_lat = np.round(np.arange(0.50, 2.801, 0.05), 3)
    mats, add, remove = sector_matrices()
    x = np.array([0.2, 0.4, 0.15, 0.9, 0.15])        # first guess for the bath
    E_ev = np.linspace(-24, 24, 2401)                # real frequencies in eV
    rows = []
    t_R, U_R, Z_R = [], [], []
    for R in R_lat:
        t, U = hubbard_parameters(R)
        D = 2 * np.sqrt(Z_NEIGHBOURS) * abs(t)
        x, poles, weights, Z, iters = dmft(U / D, x, mats, add, remove)
        rows.append(lattice_spectrum(poles, weights, x, E_ev / D) / D)   # A(omega) per eV
        t_R.append(t), U_R.append(U), Z_R.append(Z)
        print(f"R = {R:.2f} A   t = {t:6.2f} eV   U = {U:5.2f} eV   U/D = {U / D:5.2f}   "
              f"Z = {Z:.3f}   ({iters} iterations)")
    t_R, U_R, Z_R, A_RE = map(np.array, (t_R, U_R, Z_R, rows))
    np.savez("stretching_hydrogen.npz", R_mol=R_mol, E_rhf=E_rhf, E_fci=E_fci, R_lat=R_lat,
             t=t_R, U=U_R, Z=Z_R, E=E_ev, A=A_RE)

    fig, ax = plt.subplots(2, 2, figsize=(10, 7.5), constrained_layout=True)
    a = ax[0, 0]
    a.plot(R_mol, E_rhf * HARTREE, "--", label="Hartree-Fock (RHF)")
    a.plot(R_mol, E_fci * HARTREE, label="exact (FCI, SOLAX)")
    a.axhline(0, color="grey", lw=0.5)
    a.set(xlabel="R (Å)", ylabel="E - 2 E(H) (eV)", title="H$_2$ molecule, cc-pVDZ", ylim=(-5, 6))
    a.legend()
    a = ax[0, 1]
    a.plot(R_lat, abs(t_R), label="|t|")
    a.plot(R_lat, U_R, label="U")
    a.plot(R_lat, 2 * np.sqrt(Z_NEIGHBOURS) * abs(t_R), ":", label="D = 2√6 |t|")
    a.set(xlabel="R (Å)", ylabel="eV", title="Hubbard parameters from H$_2$ (STO-3G)")
    a.legend()
    a = ax[1, 0]
    # Each R scaled to its own maximum: the bands narrow by a factor of 40 over the range of R.
    a.pcolormesh(R_lat, E_ev, (A_RE / A_RE.max(axis=1, keepdims=True)).T, shading="nearest", cmap="magma")
    a.set(xlabel="R (Å)", ylabel="ω (eV)", ylim=(-16, 16), title="Lattice spectral function A(ω), DMFT + ED")
    a = ax[1, 1]
    a.plot(R_lat, Z_R, "o-", ms=3)
    a.set(xlabel="R (Å)", ylabel="Z", title="Quasi-particle weight", ylim=(0, 1))
    fig.savefig("stretching_hydrogen.png", dpi=150)
    plt.show()
