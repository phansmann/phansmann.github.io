---
title: "The family tree"
description: "All models of the chapter at a glance: the two operations that generate them, the family tree, and a table of degrees of freedom, parameters and parents."
minutes: 10
weight: 10
---
Every model of this topic descends from one Hamiltonian: the general lattice Hamiltonian in a basis of Wannier orbitals $\ket{i\lambda\sigma}$, with site $i$, orbital $\lambda$ and spin $\sigma$ ([Sec. 2.1.1](../../quantum-field-theory-in-condensed-matter/02-models/01-hubbard-model/)),

$$
\begin{align}
\hat H = \sum_{ij}\sum_{\lambda\lambda'}\sum_\sigma t^{\lambda\lambda'}_{ij}\;\cre{i\lambda\sigma}\ann{j\lambda'\sigma} + \frac12\sum_{\{i_n\lambda_n\}}\sum_{\sigma\sigma'} v_{i_1\lambda_1,\,i_2\lambda_2,\,i_3\lambda_3,\,i_4\lambda_4}\;\cre{i_1\lambda_1\sigma}\cre{i_2\lambda_2\sigma'}\ann{i_3\lambda_3\sigma'}\ann{i_4\lambda_4\sigma} , \tag{2.2}
\end{align}
$$

with the hopping integrals $t^{\lambda\lambda'}_{ij}$ and the interaction integrals $v$ of Eqs. (2.3) and (2.4). Two operations generate the whole family.

{{< box type="key" title="Truncation and downfolding." >}}

**Truncation** keeps a part of (2.2): fewer orbitals, hopping of shorter range, only the on-site interaction, or a correlated orbital plus an uncorrelated band. Special values of the parameters ($V_1 = 0$, $J_\perp = J_z$) belong here as well.

**Downfolding** splits the Hilbert space into a kept block $\hat P\mathcal H$ and a block $\hat Q\mathcal H$ of high-energy charge excitations, and eliminates the latter exactly with the resolvent $\hat G_Q(E) = (E\hat Q - \hat H_{QQ})^{-1}$ of Eq. (2.17):

$$
\begin{align}
\hat H_{\mathrm{eff}}(E) = \hat H_{PP} + \hat H_{PQ}\,\hat G_Q(E)\,\hat H_{QP} . \tag{2.19}
\end{align}
$$

Only afterwards is the result expanded in the small ratio of hopping (or hybridisation) to the excitation energy. The procedure is also known as Löwdin partitioning or Feshbach projection ([Sec. 2.2.4](../../quantum-field-theory-in-condensed-matter/02-models/03-hubbard-heisenberg-resolvent/)).

{{< /box >}}

{{< fig src="fig2-10.svg" width="760" alt="Family tree of the models of Chapter 2, from the general lattice Hamiltonian through the Hubbard and Anderson models to spin and local-moment models" caption=`**Figure 2.10:** Family tree of the models of Chapter 2. Blue boxes are models with charge fluctuations, brown boxes spin and local-moment models. Thin grey lines connect a model with its truncations and special cases, thick red arrows are downfoldings at strong coupling (labelled by the filling, or by the section in which they are derived), dashed lines connect a lattice model with its impurity counterpart, and the dotted arrow is the Ruderman-Kittel-Kasuya-Yosida (RKKY) interaction at second order in $J_K$.` >}}

How to read the tree:

- **Downfolding trades charge for spin.** At strong coupling and integer filling of the correlated orbitals ($n = 1$, $n_f = 1$, integer $n$) the red arrows end in spin and local-moment models. Away from integer filling the charge stays mobile, and the result is the $t$-$J$ model.
- **It is not a tree in the strict sense.** Different paths lead to the same model, for example to the $t$-$J$ model from the Hubbard model and from the charge-transfer model.
- **Lattice and impurity.** The dashed lines pair a lattice model with its impurity counterpart. Dynamical mean-field theory adds a further type of connection: it maps every lattice model of the left part onto a self-consistent impurity model of the right part.

## The models at a glance

Equation numbers refer to the lecture notes. The last column links to the full lesson of the course.

| Model | Degrees of freedom | Parameters | Descends from | Course |
|:--|:--|:--|:--|:--|
| general lattice Hamiltonian (2.2) | electrons in Wannier orbitals $i\lambda\sigma$ | $t^{\lambda\lambda'}_{ij}$, $v_{i_1\lambda_1,\ldots,i_4\lambda_4}$ | the solid in a localised basis | [2.1.1](../../quantum-field-theory-in-condensed-matter/02-models/01-hubbard-model/) |
| Hubbard (2.5) | one orbital per site | $t$, $U$, filling $n$ | (2.2) truncated: one orbital, nearest-neighbour hopping, on-site interaction | [2.1](../../quantum-field-theory-in-condensed-matter/02-models/01-hubbard-model/) |
| multi-orbital Hubbard (2.69) | all orbitals $\lambda$ of a partially filled shell | $t^{\lambda\lambda'}_{ij}$, $U$, $U'$, $J_{\mathrm H}$ | (2.2) with the Kanamori interaction. One orbital gives (2.5) | [2.4.1.1](../../quantum-field-theory-in-condensed-matter/02-models/09-generalized-charge/) |
| extended Hubbard (2.71) | one orbital per site | $t$, $U$, $V_1$ | (2.2) with the nearest-neighbour interaction kept. $V_1 = 0$ gives (2.5) | [2.4.1.3](../../quantum-field-theory-in-condensed-matter/02-models/09-generalized-charge/) |
| charge-transfer, Emery (2.70) | holes in Cu $d_{x^2-y^2}$, O $p_x$ and $p_y$ | $\varepsilon_d$, $\varepsilon_p$, $t_{pd}$, $t_{pp}$, $U_d$ | (2.2) with the ligand orbitals kept instead of downfolded | [2.4.1.2](../../quantum-field-theory-in-condensed-matter/02-models/09-generalized-charge/) |
| Bose-Hubbard (2.80) | spinless bosons | $t$, $U$, $\mu$ | Hubbard model for bosons, $\zeta = +1$ | [2.4.4.1](../../quantum-field-theory-in-condensed-matter/02-models/11-generalized-lattices/) |
| Falicov-Kimball (2.81) | mobile $c$ and static $f$ electrons | $t$, $\varepsilon_f$, $U$ | Hubbard model with one species static | [2.4.4.2](../../quantum-field-theory-in-condensed-matter/02-models/11-generalized-lattices/) |
| Anderson impurity (2.38) | one correlated level $d$ and a band | $\varepsilon_{\vb k}$, $\varepsilon_d$, $U$, $V$ | one correlated site in a metal, impurity counterpart of (2.78) | [2.3.1](../../quantum-field-theory-in-condensed-matter/02-models/05-anderson-kondo-model/) |
| periodic Anderson (2.78) | one $f$ orbital per site and a band | $\varepsilon_{\vb k}$, $\varepsilon_f$, $U$, $V$ | (2.2) plus an uncorrelated band: an Anderson impurity on every site | [2.4.3.1](../../quantum-field-theory-in-condensed-matter/02-models/11-generalized-lattices/) |
| Heisenberg (2.37) | spins $\tfrac12$ | $J = 4t^2/U$ | Hubbard at $n = 1$ and $U\gg\abs{t}$, downfolding | [2.2](../../quantum-field-theory-in-condensed-matter/02-models/02-hubbard-heisenberg-blocks/) |
| $t$-$J$ (2.77) | electrons without double occupancy | $t$, $J = 4t^2/U$ | Hubbard at $n < 1$, downfolding. Also from (2.70) via the Zhang-Rice singlet | [2.4.2.5](../../quantum-field-theory-in-condensed-matter/02-models/10-generalized-spin/) |
| bilinear spin models (2.72): spin-$S$ Heisenberg, Kugel-Khomskii (2.73), Dzyaloshinskii-Moriya, Kitaev (2.76) | spins $S$, orbital pseudospins | $J_{ij}$, $\vb D_{ij}$, $\Gamma_{ij}$ | multi-orbital Hubbard at integer filling, downfolding | [2.4.2](../../quantum-field-theory-in-condensed-matter/02-models/10-generalized-spin/) |
| XXZ (2.74), XY, Ising (2.75) | spins | $J_\perp$, $J_z$ | Heisenberg with an anisotropy from spin-orbit coupling | [2.4.2.3](../../quantum-field-theory-in-condensed-matter/02-models/10-generalized-spin/) |
| $J_1$-$J_2$, ring exchange | spins $\tfrac12$ | $J_1$, $J_2$, ring exchange | Hubbard with $t'$ ($J' = 4t'^2/U$) or at order $t^4/U^3$ | [2.4.2.1](../../quantum-field-theory-in-condensed-matter/02-models/10-generalized-spin/) |
| Kondo (2.68) | spin $\tfrac12$ coupled to a band | $J$, $K$ | Anderson impurity in the local-moment regime, downfolding (Approximations A and B) | [2.3](../../quantum-field-theory-in-condensed-matter/02-models/05-anderson-kondo-model/) |
| Kondo lattice (2.79) | spin $\tfrac12$ per site and a band | $J_K$ | periodic Anderson in the Kondo regime, downfolding on every site | [2.4.3.2](../../quantum-field-theory-in-condensed-matter/02-models/11-generalized-lattices/) |
| double exchange | local spins $S = \tfrac32$ and mobile $e_g$ electrons | $t$, $J_{\mathrm H}$ | Kondo-lattice form with $J_K\to-J_{\mathrm H}$: Hund's coupling, not a downfolding | [2.4.3.3](../../quantum-field-theory-in-condensed-matter/02-models/11-generalized-lattices/) |
| Coqblin-Schrieffer | $N$-fold degenerate level and a band | SU($N$) exchange | Kondo model for an $N$-fold degenerate level | [2.3.9](../../quantum-field-theory-in-condensed-matter/02-models/08-anderson-kondo-scale/) |

{{< box type="remark" title="Same technique, different outcome." >}}

The same formula (2.19) produces the Heisenberg and the Kondo model. What differs is the kept block. In the half-filled Hubbard model it has no dynamics of its own ($\hat H_{PP} = 0$) and is separated by a gap from every intermediate state. In the Anderson model it contains the gapless conduction band ($\hat H_{PP}\neq0$), and this is why the Kondo model develops the logarithm $\rho J\ln(D/T)$ and the Kondo scale $T_K$ ([Sec. 2.3.9](../../quantum-field-theory-in-condensed-matter/02-models/08-anderson-kondo-scale/)). The [downfolding episode](../03-downfolding/) compares the three cases side by side.

{{< /box >}}
