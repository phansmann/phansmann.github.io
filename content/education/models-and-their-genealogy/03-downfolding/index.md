---
title: "Downfolding: from charge to spin"
description: "Hubbard to Heisenberg, Anderson impurity to Kondo via the Schrieffer-Wolff Hamiltonian, and the t-J model: one formula, three choices of the kept block."
minutes: 20
weight: 30
---
All red arrows of the family tree are the same operation. Split the Hilbert space into the block $\hat P\mathcal H$ we keep and the block $\hat Q\mathcal H$ of charge excitations we eliminate, and solve the $\hat Q$ part of the Schrödinger equation exactly:

{{< box type="key" >}}

$$
\begin{align}
\hat H_{\mathrm{eff}}(E) = \hat H_{PP} + \hat H_{PQ}\,\hat G_Q(E)\,\hat H_{QP} , \tag{2.19}
\end{align}
$$

$$
\begin{align}
\hat G_Q(E) = \sum_k\frac{\dyad{k}{k}}{E - E_k} . \tag{2.18}
\end{align}
$$

{{< /box >}}

Here $\ket k$ and $E_k$ are the eigenstates and energies of the high-energy block, Eq. (2.18). Read the second term from right to left: leave $\hat P\mathcal H$, propagate in $\hat Q\mathcal H$ with an energy denominator, come back. This step is **exact** but non-linear in $E$. The approximation comes only afterwards: expand the denominators in the small ratio of the coupling to the excitation energy. Three choices of $\hat P$ give three models.

## Hubbard to Heisenberg (half filling)

**Blocks.** Sort the states by the number of doubly occupied sites (doublons), $\hat D = \sum_i\hat n_{i\uparrow}\hat n_{i\downarrow}$. At $t = 0$ the block with $m$ doublons has the energy $mU$. Keep $\hat P = \hat Q_0$, one electron per site, the $2^N$ spin configurations.

{{< fig src="df-heisenberg.svg" width="700" alt="Ladder of blocks at energies 0, U and 2U with sketches of the occupations, hopping arrows between the spin block and the one-doublon block, and the resulting singlet and triplet levels of one bond" caption=`Hubbard to Heisenberg. The blocks of the half-filled Hubbard model by doublon number, at the energies $0$, $U$, $2U$ of the atomic limit (not to scale). The hopping connects neighbouring blocks only, Eq. (2.13), and has no matrix elements inside the spin block, $\hat P\hat T\hat P = 0$, Eq. (2.14). The only way to lift the $2^N$-fold degeneracy is the virtual excursion to $\hat Q_1$ and back (hop, pay $U$, hop back). On one bond it puts the singlet at $-J$ below the triplet.` >}}

**Result.** To leading order in $t/U$ the $\hat Q_1$ block of the resolvent is $-\hat Q_1/U$, and the energy dependence drops out:

$$
\begin{align}
\hat H_{\mathrm{eff}} = -\frac1U\,\hat P\,\hat T^2\,\hat P . \tag{2.21}
\end{align}
$$

Evaluated bond by bond with the anticommutation relations, this is the spin-$\tfrac12$ Heisenberg model

$$
\begin{align}
\hat H_{\mathrm{eff}} = J\sum_{\langle ij\rangle}\Bigl(\hat{\vb S}_i\cdot\hat{\vb S}_j - \frac14\Bigr),
\qquad
J = \frac{4t^2}{U} > 0 . \tag{2.37}
\end{align}
$$

- **Antiferromagnetic by Pauli:** parallel neighbours cannot hop, so only antiparallel neighbours gain energy from the excursion. $J$ is kinetic exchange (superexchange), not the direct Coulomb exchange.
- **Only $t^2$ enters**, so the convention $t<0$ plays no role.
- **Validity:** the neglected terms are of relative order $z\abs{t}/U$, with $z$ the number of neighbours. On the square lattice the first correction is of order $t^4/U^3$.

Full lessons: [Secs. 2.2.1 to 2.2.9](../../quantum-field-theory-in-condensed-matter/02-models/02-hubbard-heisenberg-blocks/).

## Anderson impurity to Kondo

**Blocks.** Sort the states by the impurity occupation $n_d = 0,1,2$. Keep $\hat P = \hat P_1$, the local moment together with the free band. The two eliminated blocks lie higher by the costs of the virtual processes, Eq. (2.48): $\varepsilon_{\vb k} - \varepsilon_d\geq\abs{\varepsilon_d}$ for emptying the impurity into an empty band state, $U + \varepsilon_d - \varepsilon_{\vb k}\geq U + \varepsilon_d$ for filling it from an occupied one.

{{< fig src="df-kondo.svg" width="760" alt="Three blocks of the Anderson model, each with the free band drawn as a strip, hybridisation arrows from the singly occupied block to the empty and doubly occupied blocks, and a column of energy scales" caption=`Anderson impurity to Kondo. Left: the blocks by impurity occupation. Every block carries the free band $\hat H_c$, so the kept block is gapless and $\hat H_{PP} = (\hat H_c + \varepsilon_d)\hat P_1\neq0$. The hybridisation connects $\hat P_1$ with $\hat P_0$ and $\hat P_2$ only, Eq. (2.46), never $\hat P_0$ with $\hat P_2$, so the resolvent is known exactly. Right: the conditions of the two approximations and the Kondo scale.` >}}

**Two approximations, kept apart.** Approximation A, $\Gamma\ll\abs{\varepsilon_d},\ U + \varepsilon_d$, is the downfolding proper. It gives the **Schrieffer-Wolff Hamiltonian**

$$
\begin{align}
\hat H_{\mathrm{eff}} = \hat H_c + \sum_{\vb k\vb k'}J_{\vb k\vb k'}\,\hat{\vb S}_d\cdot\hat{\vb s}_{\vb k\vb k'} + \sum_{\vb k\vb k'}K_{\vb k\vb k'}\,\hat n_{\vb k\vb k'} + E_0 , \tag{2.62}
\end{align}
$$

with exchange $J_{\vb k\vb k'}>0$, potential scattering $K_{\vb k\vb k'}$ and a level shift $E_0$, Eqs. (2.63) to (2.65). Approximation B restricts it to band states near the Fermi surface, $\abs{\varepsilon_{\vb k}},\abs{\varepsilon_{\vb k'}}\ll\abs{\varepsilon_d},\ U + \varepsilon_d$. The couplings become constants and the **Kondo model** follows:

$$
\begin{align}
\hat H_K = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\ccre{\vb k\sigma}\cann{\vb k\sigma} + J\,\hat{\vb S}_d\cdot\hat{\vb s}_0 + K\,\hat\psi^\dagger_0\hat\psi_0 , \tag{2.68}
\end{align}
$$

with the constant exchange $J = 2V^2U/[\abs{\varepsilon_d}(U + \varepsilon_d)]$ of Eq. (2.67) and the band spin density $\hat{\vb s}_0$ and annihilation operator $\hat\psi_0$ at the impurity site, Eq. (2.56).

- **No reduction to bonds:** every virtual process passes through the one impurity site, so the interaction is a matrix in $\vb k$, $\vb k'$ and local in real space, through the band spin density $\hat{\vb s}_0$ at the impurity.
- **Antiferromagnetic by Pauli**, as in the Hubbard case. At the symmetric point $\varepsilon_d = -U/2$: $J = 8V^2/U$ and $K = 0$. The factor $2$ relative to $4t^2/U$ is the two virtual paths.
- **Potential scattering** $K$ is the one genuinely new term. It vanishes only at the symmetric point and should not be dropped silently.
- **The kept block is gapless.** Second order in $J$ produces $\rho J\ln(D/T)$, which grows without bound as $T\to0$ and signals the Kondo scale $T_K\sim D\,e^{-1/\rho J}$.

Full lessons: [Secs. 2.3.1 to 2.3.9](../../quantum-field-theory-in-condensed-matter/02-models/05-anderson-kondo-model/).

## Hubbard to $t$-$J$ (below half filling)

**Blocks.** Remove a few electrons and let $\hat P$ again project onto the states without doublons. Now a hole can hop to a neighbouring site without creating a doublon. This process stays inside $\hat P\mathcal H$, so $\hat H_{PP} = \hat P\hat T\hat P\neq0$ appears at first order in $t$. The doublon block is eliminated as before.

{{< fig src="df-tj.svg" width="640" alt="A chain with spins and one empty site in the kept block, a hopping arrow moving the hole and wavy exchange bonds, and above it the eliminated block with a doublon" caption=`Hubbard to $t$-$J$. The kept block contains holes, which hop at first order in $t$ (curved arrow). The virtual excursion to the doublon block gives the exchange $J$ (wavy bonds), but only on bonds with two electrons: a hop along a bond with a hole creates no doublon and never enters the resolvent.` >}}

$$
\begin{align}
\hat H_{tJ} = \hat P\hat T\hat P + J\sum_{\langle ij\rangle}\Bigl(\hat{\vb S}_i\cdot\hat{\vb S}_j - \frac14\,\hat n_i\hat n_j\Bigr),
\qquad J = \frac{4t^2}{U} . \tag{2.77}
\end{align}
$$

Three-site terms of the same order $t^2/U$, in which the pair created on one bond recombines across a neighbouring bond, are usually dropped. The $t$-$J$ model is the minimal model of the doped cuprates and, like the Hubbard model, not solved in two dimensions. Full lesson: [Sec. 2.4.2.5](../../quantum-field-theory-in-condensed-matter/02-models/10-generalized-spin/), with a simulation of spin-charge separation.

## Side by side

| | Hubbard to Heisenberg | Anderson to Kondo | Hubbard to $t$-$J$ |
|:--|:--|:--|:--|
| block label | doublon number $\hat D$ | impurity occupation $\hat n_d$ | doublon number $\hat D$ |
| kept block $\hat P$ | one electron per site | $n_d = 1$ and the band | no doublons, holes allowed |
| $\hat H_{PP}$ | $0$ | $(\hat H_c + \varepsilon_d)\hat P_1$ | $\hat P\hat T\hat P$ |
| inside $\hat Q\mathcal H$ | doublons hop, $\hat Q\hat T\hat Q\neq0$ | no coupling, $\hat Q\hat H_V\hat Q = 0$ | doublons hop |
| excitation cost | $U$ | $\abs{\varepsilon_d}$ and $U + \varepsilon_d$ | $U$ |
| small parameter | $z\abs{t}/U$ | $\Gamma/\abs{\varepsilon_d}$, $\Gamma/(U + \varepsilon_d)$ | $z\abs{t}/U$ |
| result | $J = 4t^2/U$ on every bond | $J_{\vb k\vb k'}$, $K_{\vb k\vb k'}$, then $J$, $K$ | $\hat P\hat T\hat P$ plus $J$ on bonds without hole |
| extra approximation | none | B: band near $E_F$ | three-site terms dropped |

{{< box type="insight" title="The opposite partition." >}}

Keeping the impurity and eliminating the band instead gives the **hybridisation function** $\Delta(E) = \sum_{\vb k}V^2/(E - \varepsilon_{\vb k})$, the central object of the Green's function of the Anderson model and of DMFT. One Hamiltonian, two choices of $\hat P$, two different effective descriptions ([Sec. 2.3.9](../../quantum-field-theory-in-condensed-matter/02-models/08-anderson-kondo-scale/)).

{{< /box >}}
