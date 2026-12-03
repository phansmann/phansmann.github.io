---
title: "Dynamical mean-field theory with exact diagonalisation"
description: "The lattice replaced by one site in a bath, the bath made finite so that SOLAX can diagonalise it, and the self-consistency loop that ties the bath to the lattice."
minutes: 20
weight: 30
---
## One site in a bath

Dynamical mean-field theory (DMFT) singles out one site of the lattice, the impurity. The rest of the lattice acts on it as a bath of non-interacting electrons that hop on and off. The bath enters only through the hybridisation function $\Delta(z)$. DMFT assumes that the self-energy is local, which becomes exact for infinitely many neighbours, and then the impurity has the same local Green's function $G$ as the lattice. For the semicircular density of states of [episode 2](../02-from-molecule-to-hubbard-model/) this condition takes a simple form,

$$
\Delta(z) = \frac{D^2}{4}\, G(z) .
$$

From here on energies are in units of $D$, so $\Delta = G/4$.

## A finite bath

Exact diagonalisation (ED) needs a finite Hilbert space. We therefore represent the bath by a few orbitals $k$ with energies $\varepsilon_k$ and hybridisations $V_k$:

$$
H_\text{imp} = U \left(n_{\uparrow} - \tfrac12\right)\left(n_{\downarrow} - \tfrac12\right) + \sum_{k\sigma} \varepsilon_k\, b^\dagger_{k\sigma} b_{k\sigma} + \sum_{k\sigma} V_k \left( b^\dagger_{k\sigma} d_\sigma + d^\dagger_\sigma b_{k\sigma} \right) , \qquad \Delta(z) = \sum_k \frac{V_k^2}{z - \varepsilon_k} .
$$

The interaction is written so that half filling sits at chemical potential zero. With five bath orbitals the impurity and the bath have six sites. The ground state has three electrons of each spin, a space of $\binom{6}{3}^2 = 400$ determinants. Adding or removing one spin-up electron leads to spaces of 300 determinants each. These matrices are diagonalised completely, in milliseconds. The bath is chosen particle-hole symmetric: one orbital at energy zero and two pairs at $\pm\varepsilon_1$ and $\pm\varepsilon_2$, five parameters in all.

$H_\text{imp}$ is linear in its parameters, $H_\text{imp} = U H_U + \sum_k \varepsilon_k N_k + \sum_k V_k T_k$. SOLAX builds the operators $H_U$, $N_k$, $T_k$ once, and the loop below only adds up their matrices with new coefficients:

{{< pycode has="def impurity_operators(" >}}

## The Green's function from the eigenstates

With the ground state $\ket{0}$ at energy $E_0$ and all eigenstates $\ket{m}$ of the sectors with one electron more or less, the impurity Green's function is a sum over poles (Lehmann representation):

$$
G_\text{imp}(z) = \sum_m \frac{\abs{\bra{m} d^\dagger_\uparrow \ket{0}}^2}{z - (E_m - E_0)} + \sum_m \frac{\abs{\bra{m} d_\uparrow \ket{0}}^2}{z + (E_m - E_0)} .
$$

{{< pycode has="def solve_impurity(" >}}

## Fitting the bath

A bath with five orbitals cannot reproduce an arbitrary $\Delta$. We choose the parameters that come closest on the Matsubara axis, $z = i\omega_n$ with $\omega_n = (2n + 1)\pi/\beta$:

$$
\chi^2 = \sum_n \frac{1}{\omega_n} \abs{\Delta(i\omega_n) - \sum_k \frac{V_k^2}{i\omega_n - \varepsilon_k}}^2 .
$$

On the imaginary axis all functions are smooth, so the fit is well behaved, and the weight $1/\omega_n$ favours low frequencies. The inverse temperature $\beta = 100/D$ is fictitious: it only defines the grid. The ground state is computed at zero temperature (Caffarel and Krauth, 1994).

{{< pycode has="def fit_bath(" >}}

## The loop

{{< box type="key" title="DMFT with an exact-diagonalisation solver" >}}
Start from a guess for the bath (for each new $R$, the converged bath of the previous one) and repeat until $\Delta$ no longer changes:

1. fit $\varepsilon_k$ and $V_k$ to $\Delta(i\omega_n)$,
2. diagonalise $H_\text{imp}$ and compute $G_\text{imp}$ from its eigenstates,
3. set $\Delta = G_\text{imp}/4$.
{{< /box >}}

At convergence the self-energy follows from Dyson's equation of the impurity, $\Sigma(z) = z - \Delta(z) - 1/G_\text{imp}(z)$, and the quasi-particle weight from its lowest Matsubara frequency, $Z = 1/\left(1 - \operatorname{Im}\Sigma(i\omega_0)/\omega_0\right)$. In a metal $Z$ is the weight of the quasi-particle peak at the Fermi level. In the Mott insulator it is zero.

{{< pycode has="def dmft(" >}}

The spectral function of the lattice is computed on the real axis, $z = \omega + i\eta$ with a small broadening $\eta = 0.03\,D$: the self-energy of the impurity is inserted into the lattice Green's function, $G(z) = G_0\big(z - \Sigma(z)\big)$, with $G_0$ the Green's function of the semicircle.

{{< pycode has="def lattice_spectrum(" >}}
