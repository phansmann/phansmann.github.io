---
title: "Generalized Models I: more orbitals and longer-range interactions"
section: "2.4"
description: "Multi-orbital Hubbard, charge-transfer (Emery) and extended Hubbard models."
minutes: 15
weight: 90
---
The Hubbard and the Anderson model are the simplest members of two large families. In this section we give an overview of the most important generalisations, without derivations. All of them follow from the general lattice Hamiltonian (2.2) by two operations which we have already met: i) **truncation**, i.e. undoing one of the simplifications (i) to (iii) of [Sec. 2.1](../../02-models/01-hubbard-model/) or adding an uncorrelated band, and ii) **downfolding** of the charge fluctuations with the resolvent, as in Secs. [2.2](../../02-models/02-hubbard-heisenberg-blocks/) and [2.3](../../02-models/05-anderson-kondo-model/). For each model we state the Hamiltonian, the physical setting and the relation to the model it is obtained from. For the derivations the interested reader is referred to the literature given with each model and to the textbooks (Fazekas 1999, Khomskii 2014).

## 2.4.1 More orbitals and longer-range interactions

### 2.4.1.1 Multi-orbital Hubbard model

Undoing simplification (i), we keep all orbitals $\lambda$ of a partially filled shell, for instance the three $t_{2g}$ or the two $e_g$ orbitals of [Sec. 1.6.2](../../01-second-quantization/), together with the on-site interaction in the Kanamori form,

{{< box type="key" >}}

$$
\begin{align}
\hat H = \sum_{ij}\sum_{\lambda\lambda'}\sum_\sigma t^{\lambda\lambda'}_{ij}\;\cre{i\lambda\sigma}\ann{j\lambda'\sigma} + \sum_i\hat H_{\mathrm K}(i) , \tag{2.69}
\end{align}
$$

{{< /box >}}

where $\hat H_{\mathrm K}(i)$ is the Kanamori interaction (1.78) of site $i$ with the parameters $U$, $U'$ and $J_{\mathrm H}$ (Kanamori 1963). The on-site terms $t^{\lambda\lambda'}_{ii}$ contain the crystal field, and the spin-orbit coupling of [Sec. 1.6.3](../../01-second-quantization/) adds an on-site term that is off-diagonal in spin. Note that the convention $t<0$ of [Sec. 2.1](../../02-models/01-hubbard-model/) has no analogue here: the signs of $t^{\lambda\lambda'}_{ij}$ are fixed by the phases of the orbitals and by the geometry of the bond. Two variants are in common use. The full four-index tensor $v_{\lambda_1\lambda_2\lambda_3\lambda_4}$ ([Sec. 1.6.4](../../01-second-quantization/)) replaces $\hat H_{\mathrm K}$ when the shell is not a single irreducible representation, since the relation $U' = U - 2J_{\mathrm H}$ of (1.79) holds only for symmetry-equivalent orbitals. The **density-density** approximation keeps only the first line of (1.78). It is popular in quantum Monte Carlo calculations, but it breaks the spin-rotation invariance, so that the members of a Hund's rule multiplet are no longer degenerate.

The model is the standard starting point for transition-metal oxides and the input of most combinations of DFT with dynamical mean-field theory. The hopping integrals are then taken from a Wannier construction of the DFT bands, and since these bands already contain the interaction on a mean-field level, a **double-counting** correction has to be subtracted. The Hund's coupling plays a role of its own, beyond a correction to $U$: at half filling of the shell it favours the Mott insulator, away from half filling it shifts the Mott transition to larger $U$ but strongly reduces the coherence scale of the metal. Materials in the latter regime, such as the ruthenates and the iron pnictides, are called **Hund's metals** (Georges et al. 2013). For a review of the Mott transition in transition-metal oxides see Ref. (Imada et al. 1998).

### 2.4.1.2 Charge-transfer (Emery) model

In transition-metal oxides the filled $2p$ orbitals of oxygen often lie close in energy to the $3d$ orbitals of the metal ion, but they are much less correlated (due to their vicinity of almost full bands). Instead of downfolding them into the $d$ bands we can keep them as orbitals of their own, a second way of undoing simplification (i). The best known example is the three-band model of the CuO$_2$ planes of the cuprates (Emery 1987): per unit cell one Cu $d_{x^2-y^2}$ orbital and the two O orbitals $p_x$, $p_y$ that point towards it. It is formulated for holes, so that the Cu$^{2+}$ ion ($3d^9$) carries one hole and the filled O $2p$ shell none,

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

where $i$ labels the Cu and $l$ the O sites, and the operators create and annihilate holes. The hopping amplitudes have the magnitudes $t_{pd}$ and $t_{pp}$, with signs set by the phases of the orbitals on each bond. Extended versions add the interactions $U_p$ on the oxygen and $U_{pd}$ between neighbouring Cu and O. The new parameter is the **charge-transfer energy** $\Delta = \varepsilon_p - \varepsilon_d>0$, the cost of moving the hole from Cu to O. Zaanen, Sawatzky and Allen classified the insulators of this model by the cheaper of the two charge excitations (Zaanen et al. 1985): for $U_d<\Delta$ the gap is between the Hubbard bands of the $d$ orbitals (**Mott-Hubbard insulator**), for $\Delta<U_d$ it is between the O $p$ band and the upper Hubbard band (**charge-transfer insulator**). The undoped cuprates belong to the second class. A doped hole therefore resides mainly on the four O orbitals around a Cu site and binds with the Cu hole into a singlet, the **Zhang-Rice singlet**, which moves through the lattice like the empty site of the $t$-$J$ model (2.77) (Zhang and Rice 1988). This is the reason why one-band models are used for the cuprates at all.

### 2.4.1.3 Extended Hubbard model

Undoing simplification (iii), we keep the interaction integrals (2.4) between nearest neighbours. Hubbard listed them already in his original paper (Hubbard 1963). The largest one is the direct Coulomb repulsion $V_1 = v_{ijji}$ between the charges on neighbouring sites, and the model is usually restricted to it,

{{< box type="key" >}}

$$
\begin{align}
\hat H = \hat T + U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow} + V_1\sum_{\langle ij\rangle}\hat n_i\hat n_j ,
\qquad
\hat n_i = \hat n_{i\uparrow} + \hat n_{i\downarrow} , \tag{2.71}
\end{align}
$$

{{< /box >}}

with the bonds again counted once. The remaining nearest-neighbour integrals are the direct exchange $v_{ijij}$, which couples neighbouring spins ferromagnetically, the pair hopping $v_{iijj}$ (equal to $v_{ijij}$ for real orbitals) and the bond-charge or correlated hopping $v_{iiij}$. They contain the overlap density $w^*_iw_j$ of two Wannier functions instead of the densities $\abs{w_i}^2$ and are correspondingly smaller. $V_1$ is the first term of the screened long-range interaction which we dropped with the footnote of [Sec. 2.1](../../02-models/01-hubbard-model/). It competes with $U$: in the atomic limit at half filling the uniform state costs $zV_1/2$ per site and the checkerboard **charge order** of doubly occupied and empty sites $U/2$, so that charge order wins for $U<zV_1$. Beyond the atomic limit this boundary is shifted. A further effect of the non-local interaction is that the on-site $U$ of an equivalent pure Hubbard model is reduced by a weighted average of the $V$'s (Schüler et al. 2013). Undoing simplification (ii) is simpler still: hopping $t'$ to second and $t''$ to third neighbours makes the square lattice non-bipartite ([Exercise 2.4](../../02-models/problems/)) and breaks particle-hole symmetry. The $t$-$t'$ Hubbard model is the standard one-band model of the cuprates.


## References

- Patrik Fazekas, *Lecture Notes on Electron Correlation and Magnetism*, World Scientific, Singapore (1999).
- Daniel I. Khomskii, *Transition Metal Compounds*, Cambridge University Press, Cambridge (2014), [doi:10.1017/CBO9781139096782](https://doi.org/10.1017/CBO9781139096782).
- Junjiro Kanamori, *Electron Correlation and Ferromagnetism of Transition Metals*, Progress of Theoretical Physics **30**, 275-289 (1963), [doi:10.1143/PTP.30.275](https://doi.org/10.1143/PTP.30.275).
- Antoine Georges, Luca de' Medici, Jernej Mravlje, *Strong Correlations from Hund's Coupling*, Annual Review of Condensed Matter Physics **4**, 137-178 (2013), [doi:10.1146/annurev-conmatphys-020911-125045](https://doi.org/10.1146/annurev-conmatphys-020911-125045).
- Masatoshi Imada, Atsushi Fujimori, Yoshinori Tokura, *Metal-insulator transitions*, Reviews of Modern Physics **70**, 1039-1263 (1998), [doi:10.1103/RevModPhys.70.1039](https://doi.org/10.1103/RevModPhys.70.1039).
- V. J. Emery, *Theory of high-$T_c$ superconductivity in oxides*, Physical Review Letters **58**, 2794-2797 (1987), [doi:10.1103/PhysRevLett.58.2794](https://doi.org/10.1103/PhysRevLett.58.2794).
- J. Zaanen, G. A. Sawatzky, J. W. Allen, *Band gaps and electronic structure of transition-metal compounds*, Physical Review Letters **55**, 418-421 (1985), [doi:10.1103/PhysRevLett.55.418](https://doi.org/10.1103/PhysRevLett.55.418).
- F. C. Zhang, T. M. Rice, *Effective Hamiltonian for the superconducting Cu oxides*, Physical Review B **37**, 3759-3761 (1988), [doi:10.1103/PhysRevB.37.3759](https://doi.org/10.1103/PhysRevB.37.3759).
- John Hubbard, *Electron correlations in narrow energy bands*, Proceedings of the Royal Society of London. Series A. Mathematical and Physical Sciences **276**, 238-257 (1963), [doi:10.1098/rspa.1963.0204](https://doi.org/10.1098/rspa.1963.0204).
- M. Schüler, M. Rösner, T. O. Wehling, A. I. Lichtenstein, M. I. Katsnelson, *Optimal Hubbard Models for Materials with Nonlocal Coulomb Interactions: Graphene, Silicene, and Benzene*, Physical Review Letters **111**, 036601 (2013), [doi:10.1103/PhysRevLett.111.036601](https://doi.org/10.1103/PhysRevLett.111.036601).
