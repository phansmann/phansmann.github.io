---
title: "Lattice models of itinerant electrons"
description: "The one-band Hubbard model, its multi-orbital and extended versions, the charge-transfer (Emery) model, and the Anderson impurity and periodic Anderson models: what each one keeps and what it adds."
minutes: 15
weight: 20
---
The Hubbard model is the general lattice Hamiltonian (2.2) after three drastic simplifications: (i) **one orbital per site**, (ii) **nearest-neighbour hopping** $t$ only, (iii) the **on-site interaction** $U = v_{iiii}$ only. Every other model of this episode undoes one of them, or adds an uncorrelated band to a correlated orbital.

{{< fig src="lattices.svg" width="760" alt="Six lattice sketches: Hubbard square lattice with t and U, the same with a nearest-neighbour repulsion V1, two sites with two orbitals each, the CuO2 plaquette with copper and oxygen sites, an impurity level above a band, and a row of f orbitals on a conduction chain" caption=`One sketch per model. Teal circles are correlated orbitals, amber circles the oxygen $p$ orbitals (d) and the $f$ orbitals (f). Blue arrows are hopping processes, red labels interactions. (a) Hubbard model, (b) extended Hubbard model with the nearest-neighbour repulsion $V_1$, (c) multi-orbital Hubbard model with orbital-dependent hopping and the Kanamori parameters, (d) charge-transfer model of a CuO$_2$ plane in hole language, (e) Anderson impurity model, (f) periodic Anderson model.` >}}

| Model | What changes with respect to the Hubbard model | New parameters |
|:--|:--|:--|
| multi-orbital Hubbard (2.69) | (i) undone: all orbitals of a shell | $t^{\lambda\lambda'}_{ij}$, $U'$, $J_{\mathrm H}$ |
| charge-transfer (2.70) | (i) undone differently: the ligand orbitals are kept | $\Delta = \varepsilon_p - \varepsilon_d$, $t_{pd}$, $t_{pp}$ |
| extended Hubbard (2.71) | (iii) undone: nearest-neighbour repulsion | $V_1$ |
| $t$-$t'$ Hubbard | (ii) undone: second and third neighbours | $t'$, $t''$ |
| Anderson impurity (2.38), periodic Anderson (2.78) | an uncorrelated band added | $\varepsilon_{\vb k}$, $V$ |

## The Hubbard model

{{< box type="key" >}}

$$
\begin{align}
\hat H = t\sum_{\langle ij\rangle}\sum_\sigma\bigl(\cre{i\sigma}\ann{j\sigma} + \cre{j\sigma}\ann{i\sigma}\bigr) + U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow} . \tag{2.5}
\end{align}
$$

{{< /box >}}

- **Parameters:** the hopping $t$ (negative for $s$-like orbitals, we take $t<0$), the on-site repulsion $U$, and the filling $n = N_e/N$, $0\leq n\leq2$.
- **Band:** the hopping alone gives $\varepsilon_{\vb k} = 2t(\cos k_x + \cos k_y)$ on the square lattice, Eq. (2.6), with bandwidth $W = 8\abs{t}$. The ratio $U/W$ decides whether the band metal ($U = 0$) or the frozen atomic limit ($t = 0$) is closer.
- **Status:** in more than one dimension the model is not generally solved. It is believed to contain the Mott metal-insulator transition, antiferromagnetism and, on the square lattice near half filling, strong indications of unconventional superconductivity.

Full lesson: [Sec. 2.1](../../quantum-field-theory-in-condensed-matter/02-models/01-hubbard-model/).

## Multi-orbital Hubbard model

{{< box type="key" >}}

$$
\begin{align}
\hat H = \sum_{ij}\sum_{\lambda\lambda'}\sum_\sigma t^{\lambda\lambda'}_{ij}\;\cre{i\lambda\sigma}\ann{j\lambda'\sigma} + \sum_i\hat H_{\mathrm K}(i) , \tag{2.69}
\end{align}
$$

{{< /box >}}

with the Kanamori interaction $\hat H_{\mathrm K}(i)$ of Eq. (1.78) on every site (parameters $U$, $U'$, $J_{\mathrm H}$, see the [interaction episode](../05-interaction-operators/)).

- The on-site terms $t^{\lambda\lambda'}_{ii}$ contain the crystal field. The spin-orbit coupling adds an on-site term that is off-diagonal in spin.
- The convention $t<0$ has no analogue here: the signs of $t^{\lambda\lambda'}_{ij}$ are fixed by the phases of the orbitals and by the geometry of the bond.
- It is the standard starting point for transition-metal oxides and the input of most combinations of DFT with DMFT. The hopping integrals come from a Wannier construction of the DFT bands, and a **double-counting** correction is subtracted, since these bands already contain the interaction on a mean-field level.
- Hund's coupling plays a role of its own: at half filling of the shell it favours the Mott insulator, away from half filling it shifts the Mott transition to larger $U$ but strongly reduces the coherence scale of the metal (**Hund's metals**, such as the ruthenates and the iron pnictides).

Full lesson: [Sec. 2.4.1.1](../../quantum-field-theory-in-condensed-matter/02-models/09-generalized-charge/).

## Extended Hubbard model

{{< box type="key" >}}

$$
\begin{align}
\hat H = \hat T + U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow} + V_1\sum_{\langle ij\rangle}\hat n_i\hat n_j ,
\qquad
\hat n_i = \hat n_{i\uparrow} + \hat n_{i\downarrow} . \tag{2.71}
\end{align}
$$

{{< /box >}}

- $V_1 = v_{ijji}$ is the largest of the nearest-neighbour interaction integrals. The others (direct exchange, pair hopping, bond-charge hopping) contain the overlap density of two Wannier functions and are smaller.
- $V_1$ competes with $U$. In the atomic limit at half filling the uniform state costs $zV_1/2$ per site and the checkerboard **charge order** of doubly occupied and empty sites costs $U/2$, so charge order wins for $U < zV_1$.
- Undoing simplification (ii) instead, hopping $t'$ and $t''$ to second and third neighbours makes the square lattice non-bipartite and breaks particle-hole symmetry. The $t$-$t'$ Hubbard model is the standard one-band model of the cuprates.

Full lesson: [Sec. 2.4.1.3](../../quantum-field-theory-in-condensed-matter/02-models/09-generalized-charge/).

## Charge-transfer (Emery) model

In transition-metal oxides the filled oxygen $2p$ orbitals often lie close to the $3d$ orbitals but are much less correlated. Instead of downfolding them, the three-band model of the CuO$_2$ planes keeps them, in hole language (Cu$^{2+}$, $3d^9$, carries one hole):

{{< box type="key" >}}

$$
\begin{align}
\begin{split}
\hat H ={}& \varepsilon_d\sum_{i\sigma}\hat n^d_{i\sigma} + \varepsilon_p\sum_{l\sigma}\hat n^p_{l\sigma} + \sum_{\langle il\rangle\sigma}t^{il}_{pd}\bigl(\dcre{i\sigma}\pann{l\sigma} + \pcre{l\sigma}\dann{i\sigma}\bigr)\\
&+ \sum_{\langle ll'\rangle\sigma}t^{ll'}_{pp}\bigl(\pcre{l\sigma}\pann{l'\sigma} + \pcre{l'\sigma}\pann{l\sigma}\bigr) + U_d\sum_i\hat n^d_{i\uparrow}\hat n^d_{i\downarrow} ,
\end{split} \tag{2.70}
\end{align}
$$

{{< /box >}}

with $i$ the Cu and $l$ the O sites. The new parameter is the **charge-transfer energy** $\Delta = \varepsilon_p - \varepsilon_d > 0$, the cost of moving the hole from Cu to O. The cheaper of the two charge excitations, $U_d$ or $\Delta$, decides the kind of insulator (Zaanen, Sawatzky and Allen):

{{< fig src="zsa.svg" width="620" alt="Two schematic energy diagrams with densities of states: on the left the gap lies between lower and upper Hubbard band, on the right between the oxygen p band and the upper Hubbard band" caption=`The two classes of insulators of the charge-transfer model, drawn in the electron picture. For $U_d < \Delta$ the gap lies between the two Hubbard bands of the $d$ orbitals (Mott-Hubbard insulator). For $\Delta < U_d$ it lies between the O $p$ band and the upper Hubbard band (charge-transfer insulator). The undoped cuprates belong to the second class. Band positions are schematic.` >}}

A hole doped into a cuprate therefore resides mainly on the four O orbitals around a Cu site and binds with the Cu hole into the **Zhang-Rice singlet**, which moves through the lattice like the empty site of the $t$-$J$ model (2.77). This is why one-band models are used for the cuprates at all. Full lesson: [Sec. 2.4.1.2](../../quantum-field-theory-in-condensed-matter/02-models/09-generalized-charge/).

## Anderson impurity and periodic Anderson model

One correlated level $d$ in a metal, hybridised with a conduction band (band energies measured from $E_F = 0$):

{{< box type="key" >}}

$$
\begin{align}
\hat H = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\ccre{\vb k\sigma}\cann{\vb k\sigma} + \varepsilon_d\,\hat n_d + U\,\hat n_{d\uparrow}\hat n_{d\downarrow} + V\sum_{\vb k\sigma}\bigl(\ccre{\vb k\sigma}\dann\sigma + \dcre\sigma\cann{\vb k\sigma}\bigr) . \tag{2.38}
\end{align}
$$

{{< /box >}}

In the **local-moment regime** $\varepsilon_d < 0 < \varepsilon_d + U$ the impurity holds one electron, a free spin $\tfrac12$ at $V = 0$. The hybridisation enters through the width $\Gamma = \pi\rho V^2$, Eq. (2.40), and the moment survives as long as $\Gamma\ll\abs{\varepsilon_d}$ and $\Gamma\ll U + \varepsilon_d$, Eq. (2.41). When either inequality fails (**mixed valence**), the impurity charge fluctuates and no local moment exists. Full lesson: [Sec. 2.3.1](../../quantum-field-theory-in-condensed-matter/02-models/05-anderson-kondo-model/).

Placing an Anderson impurity on every site gives the **periodic Anderson model** of the $4f$ and $5f$ compounds:

{{< box type="key" >}}

$$
\begin{align}
\hat H = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\ccre{\vb k\sigma}\cann{\vb k\sigma} + \varepsilon_f\sum_{i\sigma}\hat n^f_{i\sigma} + U\sum_i\hat n^f_{i\uparrow}\hat n^f_{i\downarrow} + V\sum_{i\sigma}\bigl(\ccre{i\sigma}\fann{i\sigma} + \fcre{i\sigma}\cann{i\sigma}\bigr) . \tag{2.78}
\end{align}
$$

{{< /box >}}

Note the normalisation: the $V$ of the impurity model corresponds to $V/\sqrt N$ here, and $\Gamma = \pi\rho_0V^2$ with the density of states $\rho_0$ per site and spin. The model has three regimes:

| Regime | Condition | Physics |
|:--|:--|:--|
| Kondo | $\Gamma\ll\abs{\varepsilon_f},\ U + \varepsilon_f$ | a moment on every site, heavy-fermion compounds |
| mixed valence | $\abs{\varepsilon_f}\sim\Gamma$ | the $f$ charge fluctuates |
| Kondo insulator | $n_c + n_f = 2$ | the hybridisation can open a gap |

The heavy masses of the heavy-fermion Fermi liquids, up to several hundred times the free electron mass, are a property of the solution, not of the Hamiltonian. Full lesson: [Sec. 2.4.3.1](../../quantum-field-theory-in-condensed-matter/02-models/11-generalized-lattices/).

## Two more relatives

- **Bose-Hubbard model** (2.80): the Hubbard model for spinless bosons, $\frac U2\sum_i\hat n_i(\hat n_i - 1)$ in place of $U\hat n_{i\uparrow}\hat n_{i\downarrow}$. At integer filling and large $U/\abs{t}$ a Mott insulator, otherwise a superfluid. Realised with ultracold atoms in optical lattices.
- **Falicov-Kimball model** (2.81): the Hubbard model in which only one species hops. Every $\hat n^f_i$ is conserved, so the mobile electrons move in a potential of static charges, and the model is exactly solvable in DMFT.

Full lesson: [Sec. 2.4.4](../../quantum-field-theory-in-condensed-matter/02-models/11-generalized-lattices/).
