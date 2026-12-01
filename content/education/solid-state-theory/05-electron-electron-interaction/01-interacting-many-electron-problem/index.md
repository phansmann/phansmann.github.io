---
title: "The Interacting Many-Electron Problem"
section: "5.1"
description: "The full electronic Hamiltonian with the Coulomb repulsion, the mean-field idea as a justification of the band picture, and what interactions do beyond it."
minutes: 15
weight: 10
---
We return to the full electronic Hamiltonian of a solid, this time keeping the electron-electron interaction. Within the Born-Oppenheimer approximation ([Chapter 2](../../02-lattice-and-electron-dynamics/)) the ions are frozen at their lattice sites and act on the electrons through a static periodic potential $V(\vb r)$. The Hamiltonian then splits into a one-body part $H_0$ and the mutual Coulomb interaction $H_{\mathrm{int}}$:

{{< box type="key" >}}
$$
H = H_0 + H_{\mathrm{int}},
\qquad
H_0 = \sum_{i=1}^{N_e}\left(\frac{\vb p_i^2}{2m} + V(\vb r_i)\right),
\qquad
H_{\mathrm{int}} = \frac{1}{2}\sum_{\substack{i,j=1\\ i\neq j}}^{N_e} U(\vb r_i - \vb r_j), \tag{5.1}
$$
{{< /box >}}

with the bare Coulomb repulsion

$$
U(\vb r - \vb r') = \frac{e^2}{\abs{\vb r - \vb r'}} . \tag{5.2}
$$

The one-body term is *exactly* the non-interacting Hamiltonian [Eq. (4.58)](../../04-noninteracting-electrons/) of [Chapter 4](../../04-noninteracting-electrons/); the factor $\tfrac12$ in $H_{\mathrm{int}}$ compensates the double counting of each pair $(i,j)$ in the unrestricted sum. With $N_e \sim 10^{23}$ and a long-ranged, non-separable interaction, the eigenvalue problem of Eq. (5.1) is hopeless to solve exactly. The remainder of the chapter is about what one can nonetheless do.

## 5.1.1 Why the non-interacting picture is not wasted

For the calculation of many observables, and under the right circumstances, the full Hamiltonian Eq. (5.1) can be **approximated by an effective one-body Hamiltonian** of the same form as $H_0$. The idea is that each electron does not really feel the bare repulsion of every other electron individually; rather, it moves in the **mean field** produced by the averaged charge density of all the others. Schematically (see also Fig. 5.1),

$$
\underbrace{\text{free single electron}}_{H_0}
\;\longrightarrow\;
\underbrace{\text{many interacting electrons}}_{H_0 + H_{\mathrm{int}}}
\;\xrightarrow{\;\text{mean field}\;}\;
\underbrace{\text{single electron in eff.\ potential}}_{H_0^{\mathrm{eff}}} .
$$

Whenever this replacement is justified, the band picture of [Chapter 4](../../04-noninteracting-electrons/) re-emerges, now with an effective, self-consistently determined potential. This is *one possible justification* for having spent an entire chapter on non-interacting electrons.

{{< fig src="fig5-1.svg" caption="**Figure 5.1:** The mean-field idea. The mutual interaction of all electrons (wavy lines) is replaced by an averaged background (shaded) in which a single electron moves." alt="A single dot, a cluster of dots joined by wavy lines, and a single dot inside a shaded region, connected by arrows, the second one labelled mean field." width="660" >}}

{{< box type="remark" >}}
Think about a single neuron in isolation - nothing too fancy about it; $\sim 10^{11}$ interacting neurons - on the other hand -  make a brain, whose collective dynamics is wildly more complex; yet for *some* purposes the response of one neuron embedded in the averaged activity of all the others is a perfectly good effective description. The mean-field philosophy is exactly this: replace the intractable many-body environment by an averaged background.
{{< /box >}}

## 5.1.2 What interactions do beyond the mean-field picture

The mean-field reduction is not the end of the story: it is where the physics begins. The truly interesting consequences of $H_{\mathrm{int}}$ are precisely those that **cannot** be captured by any effective one-body Hamiltonian: the **emergence of new collective phenomena**. Superconductivity, Mott insulators, and the appearance of entirely new emergent excitations all live here. Indeed, at a closer look the situation is remarkably similar to particle physics: the elementary electrons of the solid dress themselves into *quasi-electrons* and *quasi-holes*, and they interact by exchanging collective modes such as *phonons*, the solid-state analogue of force-carrying bosons (Fig. 5.2). Not only the phenomenology but, as we will see, much of the **mathematical formalism** is shared. The first thing we need is that formalism.

{{< fig src="fig5-2.svg" caption="**Figure 5.2:** Similarity to particle physics: an interaction vertex of the solid, in which a phonon couples to a quasi-electron and a quasi-hole." alt="A wavy phonon line meeting two straight arrowed lines labelled quasi-electron and quasi-hole at a vertex." width="350" >}}
