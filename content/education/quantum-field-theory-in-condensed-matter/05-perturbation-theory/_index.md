---
title: "Perturbation Theory and Feynman Diagrams"
weight: 5
description: "The perturbative series of the Green's function in the interaction picture, Wick's theorem, the linked-cluster theorem, the Feynman rules, Matsubara sums, the Dyson equation with one-particle irreducible self-energy diagrams, and self-consistent skeleton diagrams."
---
*In [Chapter 3](../03-greens-functions/) the self-energy remained a black box, and in [Chapter 4](../04-fermi-liquid/) we described it phenomenologically. We now compute it, order by order in the interaction.*

The concept of perturbation theory is the same as in quantum mechanics: we split the Hamiltonian into a part that we can solve and a perturbation. Different from quantum mechanics, we will not compute corrections to energies and wave functions, but to Green's functions and self-energies. There are three steps from the Hamiltonian to Feynman diagrams:

1. the perturbative series (the S operator), [Sec. 5.1](01-perturbation-and-interaction-picture/),
2. Wick's theorem, [Sec. 5.2](04-wicks-theorem/),
3. the linked-cluster theorem, [Sec. 5.3](06-linked-cluster-theorem/).

The rules to draw and evaluate the diagrams follow in [Sec. 5.4](08-feynman-rules/), the technique for the frequency sums in [Sec. 5.5](10-matsubara-sums/), and the diagrams of the self-energy in [Secs. 5.6](13-dyson-equation-and-self-energy/) and [5.7](14-skeleton-diagrams/).

{{< box type="key" >}}
**Warning: change of notation.** From now on we use $\vb k$ for momenta (continuous and lattice) and $\ccre{\vb k}$, $\cann{\vb k}$ for the creation and annihilation operators of electrons. We treat fermions, $\zeta = -1$, and suppress the spin until [Sec. 5.3.3](07-hartree-and-fock/).
{{< /box >}}
