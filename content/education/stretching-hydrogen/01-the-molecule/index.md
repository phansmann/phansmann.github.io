---
title: "The molecule: Hartree-Fock against the exact answer"
description: "The H₂ potential energy curve with restricted Hartree-Fock and with full configuration interaction in SOLAX, and why one Slater determinant cannot break a bond."
minutes: 15
weight: 10
---
## Static correlation

Restricted Hartree-Fock (RHF - which prohibits the mean-field artifact of spin-polarization) puts both electrons of H₂ into the same bonding orbital $\sigma_g$, one with spin up and one with spin down. In a minimal basis, $\sigma_g \propto 1s_A + 1s_B$, this single Slater determinant reads

$$
\ket{\sigma_{g\uparrow}\sigma_{g\downarrow}} \propto \underbrace{\ket{A_\uparrow B_\downarrow} + \ket{B_\uparrow A_\downarrow}}_{\text{covalent}} \; + \; \underbrace{\ket{A_\uparrow A_\downarrow} + \ket{B_\uparrow B_\downarrow}}_{\text{ionic}} .
$$

In a sense, it is half covalent and half ionic at every bond length. Near equilibrium that is an OKish compromise. When the atoms are pulled apart the ionic half means H⁺ and H⁻ instead of two neutral atoms, and the RHF energy rises far above that of two hydrogen atoms. The exact ground state removes the ionic half by mixing in the antibonding determinant $\ket{\sigma_{u\uparrow}\sigma_{u\downarrow}}$. This failure of a single determinant, which no small correction can repair, is called static correlation (This is quantum chemistry terminology).

The script computes both curves in the cc-pVDZ basis (ten orbitals for H₂). The exact answer is full configuration interaction (FCI): the Hamiltonian diagonalised in the space of all Slater determinants of two electrons in ten orbitals.

{{< fig src="h2_curves.svg" alt="Potential energy curves of H2: Hartree-Fock and exact, relative to two hydrogen atoms, for bond lengths from 0.4 to 3 angstrom" caption="**Figure 1:** H₂ in the cc-pVDZ basis, energy relative to two hydrogen atoms. Both curves have their minimum at $R \approx 0.75$ Å. The binding energy with FCI in this basis is 4.49 eV (the exact value is 4.75 eV, the rest is missing in the basis), RHF gives 3.54 eV. At $R = 3$ Å the exact curve has reached the two atoms, RHF lies 4.7 eV above them." >}}

## The Hamiltonian in second quantisation

In an orthonormal set of orbitals $p, q, r, s$ (here the Hartree-Fock orbitals) the Hamiltonian of the electrons reads

$$
H = E_\text{nuc} + \sum_{pq} h_{pq} \sum_\sigma c^\dagger_{p\sigma} c_{q\sigma} + \frac12 \sum_{pqrs} (pq|rs) \sum_{\sigma\tau} c^\dagger_{p\sigma} c^\dagger_{r\tau} c_{s\tau} c_{q\sigma} ,
$$

with the one-electron integrals $h_{pq}$ (kinetic energy and attraction to the nuclei), the two-electron integrals $(pq|rs)$ in chemists' notation and the repulsion $E_\text{nuc}$ of the nuclei. PySCF computes the integrals. SOLAX turns the formula into an operator, term by term. A spin-orbital is numbered $2p$ for spin up and $2p + 1$ for spin down, and `sx.Operator((1, 1, 0, 0), [[a, b, c, d]], [v])` stands for $v\, c^\dagger_a c^\dagger_b c_c c_d$:

{{< pycode has="def molecular_hamiltonian(" >}}

## Exact diagonalisation and two checks

With one electron of each spin in ten orbitals there are $10 \times 10 = 100$ Slater determinants. SOLAX builds the $100 \times 100$ matrix of $H$ in this basis, and NumPy diagonalises it. The lowest eigenvalue is the FCI energy. Two checks make sure that the operator is right: the diagonal element of the Hartree-Fock determinant is the RHF energy, and the lowest eigenvalue agrees with the FCI solver of PySCF to machine precision.

{{< pycode has="def h2_energies(" >}}

For H₂ in cc-pVDZ this is a small calculation. The number of determinants grows combinatorially with orbitals and electrons, and exact diagonalisation soon becomes impossible. SOLAX was written for that regime too: with a neural network it selects the determinants that matter. Here, however, every determinant is kept.

{{< box type="insight" >}}
In the minimal basis, keeping only the hopping $t$ and the on-site repulsion $U$, H₂ becomes the two-site Hubbard model. RHF then gives $U/2$ above the two atoms when they are far apart (the ionic half of the determinant), the exact energy goes to zero. The same competition between hopping and repulsion, on a lattice instead of two sites, drives the Mott transition of [episode 4](../04-from-metal-to-mott-insulator/).
{{< /box >}}
