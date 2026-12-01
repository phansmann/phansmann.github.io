---
title: "From the Anderson Impurity to the Kondo Model III: the Schrieffer-Wolff Hamiltonian"
section: "2.3"
description: "Why the impurity problem does not reduce to bonds, and the evaluation of exchange, potential scattering and level shift."
minutes: 20
weight: 70
---
## 2.3.6 Why there is no reduction to bonds

In [Sec. 2.2.6](../../02-models/04-hubbard-heisenberg-exchange/) we showed $\hat P\hat T_b\hat T_{b'}\hat P = 0$ for $b\neq b'$: a pair created on bond $b'$ can only recombine on $b'$, so $\hat H_{\mathrm{eff}}$ became a sum of independent bond terms. The analogue of a bond here is a pair $(d,\vb k)$, the impurity and one band level. All of these bonds share the impurity site.

Take the first process of (2.55). The impurity electron leaves for level $\vb k$. The impurity is now empty, and any electron from any level $\vb k'$ can fill it. The hole left behind in the band sits at $\vb k'$, not necessarily at $\vb k$, and the state is back in $\hat P\mathcal H$ whether $\vb k' = \vb k$ or not (Fig. 2.8). The same holds for the second process. So the terms with $\vb k\neq\vb k'$ survive, and the effective interaction is a matrix in the band indices rather than a sum of independent terms.

{{< fig src="fig2-8.svg" alt="Impurity electron leaving to band level k and an electron from a different level k prime returning" caption=`**Figure 2.8:** No reduction to bonds. The impurity electron leaves to the band level $\vb k$ (red) and an electron from a different level $\vb k'$ returns (blue). The state is back in $\hat P\mathcal H$, with a particle-hole pair $(\vb k,\vb k')$ left behind in the band. In the Hubbard model the pair had to recombine on the bond on which it was created (Fig. 2.5). Here every “bond” $(d,\vb k)$ shares the impurity, so the effective interaction is a matrix in $\vb k$, $\vb k'$.` >}}

This is the structural origin of the Kondo model's form. Summing over all $\vb k$ and $\vb k'$ with weights that depend only weakly on them (Approximation B, [Sec. 2.3.8](../../02-models/08-anderson-kondo-scale/)) produces the band operators

$$
\begin{align}
\hat\psi_{0\sigma} := \sum_{\vb k}\cann{\vb k\sigma},
\qquad
\hat{\vb s}_0 := \tfrac12\sum_{\alpha\beta}\hat\psi^\dagger_{0\alpha}\,\boldsymbol\sigma_{\alpha\beta}\,\hat\psi_{0\beta}, \tag{2.56}
\end{align}
$$

the band annihilation operator and the band spin density at the impurity site. The interaction is local in real space, at the one site the impurity touches, and for that reason non-diagonal in $\vb k$. In the Hubbard model the bond terms were local too, but each on its own bond, and the $\vb k\neq\vb k'$ structure never arose because there was no site shared by all bonds.

## 2.3.7 Evaluation: the Schrieffer-Wolff Hamiltonian

The algebra is that of [Sec. 2.2.7](../../02-models/04-hubbard-heisenberg-exchange/), with the two sites $(i,j)$ replaced by $(d;\vb k,\vb k')$. Only anticommutation relations are used.

**Step 1: normal ordering, first process.** With $\cann{\vb k'\sigma'}\ccre{\vb k\sigma} = \delta_{\vb k\vb k'}\delta_{\sigma\sigma'} - \ccre{\vb k\sigma}\cann{\vb k'\sigma'}$, and moving $\dann\sigma$ two places to the left (two sign changes, no net sign),

$$
\begin{align}
\dcre{\sigma'}\cann{\vb k'\sigma'}\,\ccre{\vb k\sigma}\dann\sigma = \delta_{\vb k\vb k'}\delta_{\sigma\sigma'}\,\hat n_{d\sigma} - \dcre{\sigma'}\dann\sigma\;\ccre{\vb k\sigma}\cann{\vb k'\sigma'} . \tag{2.57}
\end{align}
$$

Summing over the spins and relabelling $\sigma\leftrightarrow\sigma'$ in the second term,

$$
\begin{align}
\sum_{\sigma\sigma'}\dcre{\sigma'}\cann{\vb k'\sigma'}\,\ccre{\vb k\sigma}\dann\sigma = \delta_{\vb k\vb k'}\,\hat n_d - \hat X_{\vb k\vb k'},
\qquad
\hat X_{\vb k\vb k'} := \sum_{\sigma\sigma'}\dcre\sigma\dann{\sigma'}\;\ccre{\vb k\sigma'}\cann{\vb k'\sigma} . \tag{2.58}
\end{align}
$$

**Step 2: second process.** With $\dann{\sigma'}\dcre\sigma = \delta_{\sigma\sigma'} - \dcre\sigma\dann{\sigma'}$ and moving $\ccre{\vb k'\sigma'}$ to the right past two $d$ operators,

$$
\begin{align}
\sum_{\sigma\sigma'}\ccre{\vb k'\sigma'}\dann{\sigma'}\,\dcre\sigma\cann{\vb k\sigma} = \hat n_{\vb k'\vb k} - \hat X_{\vb k'\vb k},
\qquad
\hat n_{\vb k'\vb k} := \sum_\sigma\ccre{\vb k'\sigma}\cann{\vb k\sigma} . \tag{2.59}
\end{align}
$$

**Step 3: spin identity.** Define the impurity spin and the band spin-transfer operator,

$$
\begin{align}
\hat{\vb S}_d := \tfrac12\sum_{\alpha\beta}\dcre\alpha\,\boldsymbol\sigma_{\alpha\beta}\,\dann\beta,
\qquad
\hat{\vb s}_{\vb k\vb k'} := \tfrac12\sum_{\alpha\beta}\ccre{\vb k\alpha}\,\boldsymbol\sigma_{\alpha\beta}\,\cann{\vb k'\beta} . \tag{2.60}
\end{align}
$$

The identity $\boldsymbol\sigma_{\alpha\beta}\cdot\boldsymbol\sigma_{\gamma\delta} = 2\delta_{\alpha\delta}\delta_{\beta\gamma} - \delta_{\alpha\beta}\delta_{\gamma\delta}$, which underlies (2.34), gives in the same way

$$
\begin{align}
\hat X_{\vb k\vb k'} = 2\,\hat{\vb S}_d\cdot\hat{\vb s}_{\vb k\vb k'} + \tfrac12\,\hat n_d\,\hat n_{\vb k\vb k'} . \tag{2.61}
\end{align}
$$

The only change from $\hat X_{ij} = 2\hat{\vb S}_i\cdot\hat{\vb S}_j + \tfrac12\hat n_i\hat n_j$ is that the two operators on the band side carry different indices $\vb k$ and $\vb k'$ ([Exercise 2.8](../../02-models/problems/)).

**Step 4: collect.** Insert Steps 1 to 3 into (2.55), relabel $\vb k\leftrightarrow\vb k'$ in the second term so that both contain $\hat{\vb s}_{\vb k\vb k'}$ and $\hat n_{\vb k\vb k'}$, and use $\hat n_d\hat P_1 = \hat P_1$. The operators $\hat{\vb S}_d$, $\hat{\vb s}_{\vb k\vb k'}$, $\hat n_{\vb k\vb k'}$ conserve $n_d$, so the outer projectors can be dropped as in Step 5 of [Sec. 2.2.7](../../02-models/04-hubbard-heisenberg-exchange/):

{{< box type="key" >}}

$$
\begin{align}
\hat H_{\mathrm{eff}} = \hat H_c + \sum_{\vb k\vb k'}J_{\vb k\vb k'}\,\hat{\vb S}_d\cdot\hat{\vb s}_{\vb k\vb k'} + \sum_{\vb k\vb k'}K_{\vb k\vb k'}\,\hat n_{\vb k\vb k'} + E_0 , \tag{2.62}
\end{align}
$$

{{< /box >}}

with, after the symmetrisation in $\vb k\leftrightarrow\vb k'$ announced above,

$$
\begin{align}
J_{\vb k\vb k'} &= V^2\biggl[\frac{1}{\varepsilon_{\vb k} - \varepsilon_d} + \frac{1}{\varepsilon_{\vb k'} - \varepsilon_d} + \frac{1}{U + \varepsilon_d - \varepsilon_{\vb k}} + \frac{1}{U + \varepsilon_d - \varepsilon_{\vb k'}}\biggr], \tag{2.63}\\
K_{\vb k\vb k'} &= \frac{V^2}{4}\biggl[\frac{1}{\varepsilon_{\vb k} - \varepsilon_d} + \frac{1}{\varepsilon_{\vb k'} - \varepsilon_d} - \frac{1}{U + \varepsilon_d - \varepsilon_{\vb k}} - \frac{1}{U + \varepsilon_d - \varepsilon_{\vb k'}}\biggr], \tag{2.64}\\
E_0 &= \varepsilon_d - V^2\sum_{\vb k}\frac{1}{\varepsilon_{\vb k} - \varepsilon_d} . \tag{2.65}
\end{align}
$$

Three terms, against one in the Hubbard case.

- $J_{\vb k\vb k'}\,\hat{\vb S}_d\cdot\hat{\vb s}_{\vb k\vb k'}$ is the **exchange**, the counterpart of $J\,\hat{\vb S}_i\cdot\hat{\vb S}_j$. Both virtual paths contribute with the same sign, $J_{\vb k\vb k'} > 0$.
- $K_{\vb k\vb k'}\,\hat n_{\vb k\vb k'}$ is **potential scattering** of band electrons off the impurity, without spin flip. It has no Hubbard counterpart because there the “band” did not exist. It is odd under the exchange of the two paths and vanishes when their costs are equal.
- $E_0$ is a shift of the local-moment level, the counterpart of $-J/4$ per bond.

**Naming.** We call (2.62) the **Schrieffer-Wolff Hamiltonian**, or the $s$-$d$ exchange Hamiltonian with momentum-dependent couplings. It is the result of Schrieffer and Wolff (1966), who obtained it by a unitary transformation. We have used the resolvent instead.[^1]


[^1]: The Schrieffer-Wolff transformation itself, a unitary rotation $e^{\hat S}$ chosen such that the hybridisation is removed at first order, is never carried out in these notes. It gives the same Hamiltonian at order $V^2$ and differs from the resolvent route only in how the energy denominators are symmetrised and in being manifestly Hermitian order by order. We borrow its name for the result, not its machinery.

## References

- J. R. Schrieffer, P. A. Wolff, *Relation between the Anderson and Kondo Hamiltonians*, Physical Review **149**, 491-492 (1966).
