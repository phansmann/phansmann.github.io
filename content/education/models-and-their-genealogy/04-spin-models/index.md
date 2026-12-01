---
title: "Spin, spin-orbital and local-moment models"
description: "The general bilinear spin model and its members (further neighbours, spin S, Kugel-Khomskii, XXZ and Ising, Dzyaloshinskii-Moriya and Kitaev), and the lattices of local moments: Kondo lattice, indirect exchange through the conduction electrons, and double exchange."
minutes: 15
weight: 40
---
At integer filling and strong coupling every model of the [itinerant episode](../02-itinerant-electrons/) can be downfolded as in Sec. 2.2. The result is a spin model, and as long as only two-spin terms are kept it is a special case of the **general bilinear form**

{{< box type="key" >}}

$$
\begin{align}
\hat H = \sum_{i<j}\Bigl[J_{ij}\,\hat{\vb S}_i\cdot\hat{\vb S}_j + \vb D_{ij}\cdot\bigl(\hat{\vb S}_i\times\hat{\vb S}_j\bigr) + \hat{\vb S}_i\cdot\Gamma_{ij}\,\hat{\vb S}_j\Bigr] , \tag{2.72}
\end{align}
$$

{{< /box >}}

with an isotropic exchange $J_{ij}$, an antisymmetric exchange $\vb D_{ij}$ and a symmetric, traceless anisotropy tensor $\Gamma_{ij}$. The Heisenberg model (2.37) is the special case $\vb D_{ij} = 0$, $\Gamma_{ij} = 0$ with nearest-neighbour $J_{ij} = J$. Each member below switches on one ingredient.

| Member | Ingredient | Origin |
|:--|:--|:--|
| $J_1$-$J_2$, ring exchange | further neighbours, four-spin terms | $t'$ gives $J' = 4t'^2/U$, order $t^4/U^3$ gives ring exchange |
| spin-$S$ Heisenberg | $S > \tfrac12$, sign set by the orbitals | Hund's coupling, several electrons per site |
| Kugel-Khomskii (2.73) | spin and orbital pseudospin | orbital degeneracy left by the crystal field |
| XXZ (2.74), Ising (2.75) | $J_\perp\neq J_z$ | spin-orbit coupling |
| Dzyaloshinskii-Moriya | $\vb D_{ij}\neq0$ | spin-orbit coupling, no inversion centre on the bond |
| Kitaev (2.76) | bond-dependent Ising coupling | strong spin-orbit coupling, $j_{\mathrm{eff}} = \tfrac12$, $90^\circ$ bonds |

## Further neighbours and spin $S$

- A hopping $t'$ to second neighbours gives $J' = 4t'^2/U$. At order $t^4/U^3$ the Hubbard model produces couplings to second and third neighbours and a four-spin **ring exchange** around each plaquette. Competing $J_1$ and $J_2$ frustrate the Néel order, one route towards quantum spin liquids.
- With several electrons per site, Hund's coupling aligns them to a spin $S > \tfrac12$. The sign of the exchange depends on which orbitals the hopping connects (**Goodenough-Kanamori-Anderson rules**, rules of thumb rather than theorems): half-filled to half-filled orbital across a $180^\circ$ metal-ligand-metal bond is antiferromagnetic and strong, half-filled to empty orbital, or a $90^\circ$ bond, is ferromagnetic and weak. In the simplest two-orbital case the virtual doubly occupied site prefers the triplet at $U' - J_{\mathrm H}$ over the singlet at $U' + J_{\mathrm H}$, and the exchange $J = -4t^2J_{\mathrm H}/(U'^2 - J_{\mathrm H}^2)$ is ferromagnetic ([Exercise 2.5](../../quantum-field-theory-in-condensed-matter/02-models/problems/)).
- For $S\geq1$ symmetry allows a single-ion anisotropy $D(\hat S^z_i)^2$ and a biquadratic exchange $(\hat{\vb S}_i\cdot\hat{\vb S}_j)^2$. For $S = \tfrac12$ both reduce to constants and bilinear terms.

## Spin-orbital models: Kugel-Khomskii

If the crystal field leaves an orbital degeneracy (the single $e_g$ hole of Cu$^{2+}$ in KCuF$_3$, the single $e_g$ electron of Mn$^{3+}$ in LaMnO$_3$), each site carries a spin and an orbital pseudospin $\hat{\boldsymbol\tau}_i$, and the downfolding gives

$$
\begin{align}
\hat H = \sum_{\langle ij\rangle}\Bigl[J_{ij}(\hat{\boldsymbol\tau}_i,\hat{\boldsymbol\tau}_j)\,\hat{\vb S}_i\cdot\hat{\vb S}_j + K_{ij}(\hat{\boldsymbol\tau}_i,\hat{\boldsymbol\tau}_j)\Bigr] , \tag{2.73}
\end{align}
$$

in which the spin exchange depends on the orbital occupation of the bond and vice versa.

## Anisotropy: XXZ, XY and Ising

The Hubbard model, and hence the Heisenberg model, is invariant under rotations in spin space. Spin-orbit coupling ties the spin to the lattice and makes the exchange direction dependent:

{{< box type="key" >}}

$$
\begin{align}
\hat H_{XXZ} = \sum_{\langle ij\rangle}\Bigl[\frac{J_\perp}{2}\bigl(\hat S^+_i\hat S^-_j + \hat S^-_i\hat S^+_j\bigr) + J_z\,\hat S^z_i\hat S^z_j\Bigr] . \tag{2.74}
\end{align}
$$

{{< /box >}}

{{< fig src="anisotropy.svg" width="760" alt="Left: the plane of the couplings J_perp and J_z with the Heisenberg diagonal, the XY axis and the Ising axis. Right: a honeycomb lattice with bonds coloured by direction x, y and z" caption=`(a) The XXZ model in the plane of its couplings. The diagonal $J_\perp = J_z$ is the Heisenberg model with full spin-rotation symmetry, the axis $J_z = 0$ the XY model, the axis $J_\perp = 0$ the Ising model (2.75). A generic point keeps the rotations about the $z$ axis. (b) The Kitaev model (2.76): each of the three bonds of a site couples a different spin component.` >}}

- **XY model** ($J_z = 0$): the U(1) symmetry of rotations about the $z$ axis remains.
- **Ising model** ($J_\perp = 0$), $\hat H_{\mathrm{Ising}} = J_z\sum_{\langle ij\rangle}\hat S^z_i\hat S^z_j$, Eq. (2.75): no transverse term, so no spin flips. It is diagonal in the spin basis and a problem of classical statistical mechanics, solved exactly in one and (Onsager) two dimensions.
- **Order at finite temperature in two dimensions.** The Mermin-Wagner theorem forbids the spontaneous breaking of a continuous symmetry at $T > 0$ in one and two dimensions with short-range interactions. The two-dimensional Heisenberg model therefore has no long-range order at $T > 0$, while the Ising model, whose order parameter $\hat S^z$ breaks only the discrete symmetry $\hat S^z\to-\hat S^z$, orders at a finite temperature. The XY model has the Berezinskii-Kosterlitz-Thouless transition, without long-range order.

## Dzyaloshinskii-Moriya and Kitaev

- The antisymmetric $\vb D_{ij}$ is the **Dzyaloshinskii-Moriya interaction**. It is of first order in the spin-orbit coupling, vanishes if the midpoint of the bond is a centre of inversion, cants antiferromagnets into weak ferromagnets and stabilises chiral spin textures.
In the $t_{2g}^5$ configuration of Ir$^{4+}$ or Ru$^{3+}$ the spin-orbit coupling leaves a Kramers doublet with $j_{\mathrm{eff}} = \tfrac12$. On a honeycomb lattice of edge-sharing octahedra ($90^\circ$ bonds) the isotropic exchange is suppressed and a bond-dependent Ising coupling remains, the **Kitaev model**

$$
\begin{align}
\hat H = K\sum_{\gamma = x,y,z}\;\sum_{\langle ij\rangle_\gamma}\hat S^\gamma_i\hat S^\gamma_j , \tag{2.76}
\end{align}
$$

with $\langle ij\rangle_\gamma$ the bonds of direction $\gamma$ (figure above, panel b). It is exactly solvable and has a quantum spin liquid ground state. The candidate materials Na$_2$IrO$_3$ and $\alpha$-RuCl$_3$ have Heisenberg and further anisotropic terms as well, and both order magnetically at low temperature.

Full lesson: [Sec. 2.4.2](../../quantum-field-theory-in-condensed-matter/02-models/10-generalized-spin/).

## Lattices of local moments

The periodic Anderson model in its Kondo regime, downfolded on every site with the two approximations of Sec. 2.3, gives the **Kondo lattice model**

{{< box type="key" >}}

$$
\begin{align}
\hat H = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\ccre{\vb k\sigma}\cann{\vb k\sigma} + J_K\sum_i\hat{\vb S}_i\cdot\hat{\vb s}_i ,
\qquad
J_K = \frac{2V^2\,U}{\abs{\varepsilon_f}\,(U + \varepsilon_f)} > 0 , \tag{2.79}
\end{align}
$$

{{< /box >}}

with $\hat{\vb S}_i$ the spin $\tfrac12$ of the $f$ orbital and $\hat{\vb s}_i$ the conduction-electron spin density of site $i$. It is not a collection of independent Kondo impurities. $J_K$ has two competing effects:

| Effect | Scale | Tendency |
|:--|:--|:--|
| Kondo screening of each moment | $T_K\sim D\,e^{-1/\rho_0J_K}$ | heavy Fermi liquid |
| Ruderman-Kittel-Kasuya-Yosida (RKKY) interaction between moments, mediated by the conduction electrons at second order in $J_K$ | $\rho_0J_K^2$, sign oscillating as $\cos(2k_FR)$, envelope $R^{-3}$ in three dimensions | magnetic order |

For small $\rho_0J_K$ the RKKY scale exceeds $T_K$ and the moments order, for large $\rho_0J_K$ they are screened (Doniach). This is a heuristic comparison of two scales, not a phase diagram.

**Double exchange.** The same Hamiltonian with the opposite sign, $-J_{\mathrm H}\sum_i\hat{\vb S}_i\cdot\hat{\vb s}_i$, describes the manganites such as La$_{1-x}$Sr$_x$MnO$_3$. The three $t_{2g}$ electrons of Mn form a local spin $S = \tfrac32$, the $e_g$ electrons move. Here the coupling is the ferromagnetic Hund's coupling of (1.78), not the result of a downfolding.

{{< fig src="double-exchange.svg" width="620" alt="Three pairs of sites with large local spins: parallel, at an angle theta, and antiparallel, with a small electron spin and a hopping arrow" caption=`Double exchange for $J_{\mathrm H}\gg\abs{t}$ and classical local spins. The spin of the $e_g$ electron follows the local spin, and the hopping between two sites whose spins enclose the angle $\theta_{ij}$ is reduced to $t\cos(\theta_{ij}/2)$ (Anderson and Hasegawa). The kinetic energy is lowest for parallel spins, so the mobile electrons make the system ferromagnetic.` >}}

Full lesson: [Sec. 2.4.3](../../quantum-field-theory-in-condensed-matter/02-models/11-generalized-lattices/).
