---
title: "Generalized Models II: spin and spin-orbital models"
section: "2.4"
description: "General bilinear spin models, further neighbours and spin S, Kugel-Khomskii, XXZ and Ising, Dzyaloshinskii-Moriya and Kitaev, and the t-J model with a simulation of spin-charge separation."
minutes: 20
weight: 100
---
## 2.4.2 Spin and spin-orbital models

At integer filling and strong coupling every model of [Sec. 2.4.1](../../02-models/09-generalized-charge/) can be downfolded as in [Sec. 2.2](../../02-models/02-hubbard-heisenberg-blocks/). The result is a spin model, and as long as only two-spin terms are kept it is a special case of the general bilinear form

{{< box type="key" >}}

$$
\begin{align}
\hat H = \sum_{i<j}\Bigl[J_{ij}\,\hat{\vb S}_i\cdot\hat{\vb S}_j + \vb D_{ij}\cdot\bigl(\hat{\vb S}_i\times\hat{\vb S}_j\bigr) + \hat{\vb S}_i\cdot\Gamma_{ij}\,\hat{\vb S}_j\Bigr] , \tag{2.72}
\end{align}
$$

{{< /box >}}

with an isotropic exchange $J_{ij}$, an antisymmetric exchange $\vb D_{ij}$ and a symmetric, traceless anisotropy tensor $\Gamma_{ij}$. The Heisenberg model (2.37) is the special case $\vb D_{ij} = 0$, $\Gamma_{ij} = 0$ with nearest-neighbour $J_{ij} = J$. Away from integer filling the charge stays mobile, and the result is the $t$-$J$ model at the end of this subsection.

### 2.4.2.1 Further neighbours and spin $S$

**Further neighbours and ring exchange.** Already the one-band Hubbard model gives more than (2.37). A hopping $t'$ to second neighbours gives $J' = 4t'^2/U$ at second order, and at order $t^4/U^3$ one finds couplings to second and third neighbours and a four-spin **ring exchange** around each plaquette of the square lattice (MacDonald et al. 1988). Competing couplings $J_1$ and $J_2$ frustrate the Néel order (the $J_1$-$J_2$ model). Frustration is one route towards quantum spin liquids.

**Spin $S$ and the Goodenough-Kanamori rules.** With several electrons per site the Hund's coupling of (1.78) aligns them to a local spin $S>\tfrac12$ (Hund's first rule), and the downfolding gives a Heisenberg model for spin-$S$ operators. Its sign depends on which orbitals the hopping connects. Exchange between half-filled orbitals across a $180^\circ$ metal-ligand-metal bond is antiferromagnetic and strong, exchange between a half-filled and an empty orbital, or across a $90^\circ$ bond, is ferromagnetic and weak ([Exercise 2.5](../../02-models/problems/)). These are the **Goodenough-Kanamori-Anderson rules** (Goodenough 1955, Kanamori 1959, Anderson 1959), rules of thumb rather than theorems. For $S\geq1$ two further terms are allowed by symmetry, a single-ion anisotropy $D(\hat S^z_i)^2$ and a biquadratic exchange $(\hat{\vb S}_i\cdot\hat{\vb S}_j)^2$. For $S=\tfrac12$ both reduce to constants and bilinear terms.

### 2.4.2.2 Spin-orbital models: Kugel-Khomskii

If the crystal field leaves an orbital degeneracy, as for the single $e_g$ hole of Cu$^{2+}$ in KCuF$_3$ or the single $e_g$ electron of Mn$^{3+}$ in LaMnO$_3$, the low-energy states of a site carry a spin and an orbital pseudospin $\hat{\boldsymbol\tau}_i$. The downfolding then gives a **Kugel-Khomskii model** (Kugel' and Khomskii 1982),

$$
\begin{align}
\hat H = \sum_{\langle ij\rangle}\Bigl[J_{ij}(\hat{\boldsymbol\tau}_i,\hat{\boldsymbol\tau}_j)\,\hat{\vb S}_i\cdot\hat{\vb S}_j + K_{ij}(\hat{\boldsymbol\tau}_i,\hat{\boldsymbol\tau}_j)\Bigr] , \tag{2.73}
\end{align}
$$

in which the spin exchange depends on the orbital occupation of the bond and vice versa. [Exercise 2.5](../../02-models/problems/) is its simplest case, with the orbitals frozen in an ordered pattern. The explicit operators $J_{ij}$ and $K_{ij}$ depend on the orbitals and on the bond direction, see Ref. (Khomskii 2014).

### 2.4.2.3 Anisotropy: from Heisenberg to XXZ and Ising

The Hubbard model, and hence (2.37), is invariant under rotations in spin space, $\comm{\hat H}{\hat{\vb S}} = 0$, because nothing in it refers to a direction in real space. In a material this symmetry is broken by the spin-orbit coupling of [Sec. 1.6.3](../../01-second-quantization/), which ties the spin to the lattice, and the exchange coupling becomes direction dependent,

{{< box type="key" >}}

$$
\begin{align}
\begin{split}
\hat H_{XXZ} &= \sum_{\langle ij\rangle}\Bigl[J_\perp\bigl(\hat S^x_i\hat S^x_j + \hat S^y_i\hat S^y_j\bigr) + J_z\,\hat S^z_i\hat S^z_j\Bigr]\\
&= \sum_{\langle ij\rangle}\Bigl[\frac{J_\perp}{2}\bigl(\hat S^+_i\hat S^-_j + \hat S^-_i\hat S^+_j\bigr) + J_z\,\hat S^z_i\hat S^z_j\Bigr] .
\end{split} \tag{2.74}
\end{align}
$$

{{< /box >}}

For $J_\perp = J_z$ this is the Heisenberg model, for $J_z = 0$ the **XY model** with the remaining U(1) symmetry of rotations about the $z$ axis, and for $J_\perp = 0$ the **Ising model**

{{< box type="key" >}}

$$
\begin{align}
\hat H_{\mathrm{Ising}} = J_z\sum_{\langle ij\rangle}\hat S^z_i\hat S^z_j , \tag{2.75}
\end{align}
$$

{{< /box >}}

of which only the discrete symmetry $\hat S^z_i\to-\hat S^z_i$ for all $i$ survives. The transverse term $\hat S^+_i\hat S^-_j$ is what flips spins and makes the problem quantum mechanical. Without it, $\hat H_{\mathrm{Ising}}$ is diagonal in the basis (2.10), has no dynamics, and is a problem of classical statistical mechanics, solved exactly in one dimension and, by Onsager in 1944, in two. Since its symmetry is discrete, the Mermin-Wagner theorem does not apply, and the two-dimensional Ising model with $J_z>0$ orders at a finite temperature.

### 2.4.2.4 Spin-orbit coupling: Dzyaloshinskii-Moriya and Kitaev

Microscopically, the spin-orbit coupling makes the hopping non-diagonal in spin, and the downfolding produces the anisotropic terms of (2.72). The antisymmetric $\vb D_{ij}$ is the **Dzyaloshinskii-Moriya interaction** (Dzyaloshinsky 1958, Moriya 1960). It is of first order in the spin-orbit coupling and vanishes if the midpoint of the bond is a centre of inversion. It cants antiferromagnets into weak ferromagnets and stabilises chiral spin textures. The extreme case is the $t_{2g}^5$ configuration of Ir$^{4+}$ or Ru$^{3+}$, in which the spin-orbit coupling of [Sec. 1.6.3](../../01-second-quantization/) leaves a Kramers doublet with $j_{\mathrm{eff}} = \tfrac12$. On a honeycomb lattice of edge-sharing octahedra ($90^\circ$ bonds) the isotropic exchange between these doublets is suppressed, and a bond-dependent Ising coupling remains (Jackeli and Khaliullin 2009),

$$
\begin{align}
\hat H = K\sum_{\gamma = x,y,z}\;\sum_{\langle ij\rangle_\gamma}\hat S^\gamma_i\hat S^\gamma_j , \tag{2.76}
\end{align}
$$

where $\langle ij\rangle_\gamma$ runs over the bonds of direction $\gamma$, i.e. each of the three bonds of a site couples a different spin component. This **Kitaev model** is exactly solvable and has a quantum spin liquid ground state (Kitaev 2006). In the candidate materials Na$_2$IrO$_3$ and $\alpha$-RuCl$_3$ a Heisenberg term $J\hat{\vb S}_i\cdot\hat{\vb S}_j$ and further anisotropies are present as well (Heisenberg-Kitaev model (Chaloupka et al. 2010)), and both materials order magnetically at low temperature.

### 2.4.2.5 Away from half filling: the $t$-$J$ model

The derivation of [Sec. 2.2](../../02-models/02-hubbard-heisenberg-blocks/) used $\hat H_{PP} = 0$, which holds only at half filling. Remove a few electrons, so that some sites are empty, and let $\hat P$ again project onto the states without doublons. A hole can now move to a neighbouring site without creating a doublon, and this process stays inside $\hat P\mathcal H$: $\hat H_{PP} = \hat P\hat T\hat P\neq0$. It appears at first order in $t$ and is not small. The second-order elimination of the doublon block goes through unchanged ([Exercise 2.6](../../02-models/problems/)) and gives the **$t$-$J$ model**

{{< box type="key" >}}

$$
\begin{align}
\hat H_{tJ} = \hat P\hat T\hat P + J\sum_{\langle ij\rangle}\Bigl(\hat{\vb S}_i\cdot\hat{\vb S}_j - \frac14\,\hat n_i\hat n_j\Bigr),
\qquad J = \frac{4t^2}{U}, \tag{2.77}
\end{align}
$$

{{< /box >}}

up to three-site terms of the same order $t^2/U$, in which the doublon-holon pair created on one bond recombines across a neighbouring bond. They are usually dropped. The factor $\hat n_i\hat n_j$ in place of the constant $\tfrac14$ switches the exchange off on bonds that contain a hole, because a hop along such a bond creates no doublon and therefore never enters the resolvent. The $t$-$J$ model describes holes moving through an antiferromagnetic spin background without ever doubly occupying a site. It is the minimal model for the doped cuprates and, like the Hubbard model, not solved in two dimensions.

{{< sim name="spincharge" caption="Spin-charge separation in the $t$-$J$ model (2.77) on an open chain of 18 sites. At time zero one electron is removed from the ground state of the half-filled chain, which is the ground state of the Heisenberg model, and the state is then evolved exactly in time. The row of discs shows the chain at the current time, the space-time diagram below it the whole history, with time running downward. Amber: density of the hole (the charge, or holon). Blue: the missing spin density (the spin, or spinon), smoothed over neighbouring sites. The charge spreads with a velocity of order $\abs{t}$, the spin with a velocity set by $J$, so the two separate the more clearly the smaller $J/\abs{t}$. The buttons select $J = 0.25$, $0.5$ and $1$ in units of $\abs{t}$, and time is measured in units of $\hbar/\abs{t}$." >}}


## References

- A. H. MacDonald, S. M. Girvin, D. Yoshioka, *$\frac{t}{U}$ expansion for the Hubbard model*, Physical Review B **37**, 9753-9756 (1988), [doi:10.1103/PhysRevB.37.9753](https://doi.org/10.1103/PhysRevB.37.9753).
- John B. Goodenough, *Theory of the Role of Covalence in the Perovskite-Type Manganites $[\mathrm{La},M(\mathrm{II})]\mathrm{MnO}_3$*, Physical Review **100**, 564-573 (1955), [doi:10.1103/PhysRev.100.564](https://doi.org/10.1103/PhysRev.100.564).
- Junjiro Kanamori, *Superexchange interaction and symmetry properties of electron orbitals*, Journal of Physics and Chemistry of Solids **10**, 87-98 (1959), [doi:10.1016/0022-3697(59)90061-7](https://doi.org/10.1016/0022-3697(59)90061-7).
- Philip W. Anderson, *New Approach to the Theory of Superexchange Interactions*, Physical Review **115**, 2-13 (1959), [doi:10.1103/PhysRev.115.2](https://doi.org/10.1103/PhysRev.115.2).
- Kliment I. Kugel', Daniel I. Khomskii, *The Jahn-Teller effect and magnetism: transition metal compounds*, Soviet Physics Uspekhi **25**, 231-256 (1982), [doi:10.1070/PU1982v025n04ABEH004537](https://doi.org/10.1070/PU1982v025n04ABEH004537).
- Daniel I. Khomskii, *Transition Metal Compounds*, Cambridge University Press, Cambridge (2014), [doi:10.1017/CBO9781139096782](https://doi.org/10.1017/CBO9781139096782).
- Lars Onsager, *Crystal Statistics. I. A Two-Dimensional Model with an Order-Disorder Transition*, Physical Review **65**, 117-149 (1944).
- I. Dzyaloshinsky, *A thermodynamic theory of “weak” ferromagnetism of antiferromagnetics*, Journal of Physics and Chemistry of Solids **4**, 241-255 (1958), [doi:10.1016/0022-3697(58)90076-3](https://doi.org/10.1016/0022-3697(58)90076-3).
- Tôru Moriya, *Anisotropic Superexchange Interaction and Weak Ferromagnetism*, Physical Review **120**, 91-98 (1960), [doi:10.1103/PhysRev.120.91](https://doi.org/10.1103/PhysRev.120.91).
- G. Jackeli, G. Khaliullin, *Mott Insulators in the Strong Spin-Orbit Coupling Limit: From Heisenberg to a Quantum Compass and Kitaev Models*, Physical Review Letters **102**, 017205 (2009), [doi:10.1103/PhysRevLett.102.017205](https://doi.org/10.1103/PhysRevLett.102.017205).
- Alexei Kitaev, *Anyons in an exactly solved model and beyond*, Annals of Physics **321**, 2-111 (2006), [doi:10.1016/j.aop.2005.10.005](https://doi.org/10.1016/j.aop.2005.10.005).
- Jiří Chaloupka, George Jackeli, Giniyat Khaliullin, *Kitaev-Heisenberg Model on a Honeycomb Lattice: Possible Exotic Phases in Iridium Oxides $A_2\mathrm{IrO}_3$*, Physical Review Letters **105**, 027204 (2010), [doi:10.1103/PhysRevLett.105.027204](https://doi.org/10.1103/PhysRevLett.105.027204).
