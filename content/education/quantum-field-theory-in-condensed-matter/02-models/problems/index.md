---
title: "Problems for Chapter 2"
section: "P"
description: "Twelve problems on the Hubbard, Heisenberg, Anderson and Kondo models."
minutes: 180
weight: 900
---

{{< box type="exercise" title="Problem 2.1: Hopping and the doublon number" >}}

Verify the table of [Sec. 2.2.3](../../02-models/02-hubbard-heisenberg-blocks/) by acting with $\cre{j\sigma}\ann{i\sigma}$ on all occupations of the sites $i$ and $j$. Conclude that $\hat Q_m\hat T\hat Q_n = 0$ for $\abs{m-n}>1$.

{{< /box >}}

{{< box type="exercise" title="Problem 2.2: A spin identity" >}}

Show that $\hat n_{i\uparrow}\hat n_{j\uparrow} + \hat n_{i\downarrow}\hat n_{j\downarrow} = 2\hat S^z_i\hat S^z_j + \tfrac12\hat n_i\hat n_j$ for $i\neq j$, and verify $\hat X_{ji} = \hat X_{ij}$ for the operator defined in (2.32).

{{< /box >}}

{{< box type="exercise" title="Problem 2.3: The two-site Hubbard model" >}}

For $N = 2$ the Hubbard model (2.5) can be solved exactly, which provides a check of the Heisenberg result and of the exact elimination. Consider two sites at half filling and define the covalent singlet $\ket S = \frac{1}{\sqrt2}(\cre{1\uparrow}\cre{2\downarrow} - \cre{1\downarrow}\cre{2\uparrow})\ket0$ and the ionic state $\ket I = \frac{1}{\sqrt2}(\cre{1\uparrow}\cre{1\downarrow} + \cre{2\uparrow}\cre{2\downarrow})\ket0$.

**(a)** Enumerate the basis of the two-electron sector. How many states are there, and how do they split into the blocks $\hat P\mathcal H$ and $\hat Q_1\mathcal H$?

**(b)** Show that $\hat T\ket S = 2t\ket I$ and that $\hat T$ annihilates the three triplet states. Which state of $\hat Q_1\mathcal H$ is never reached from $\hat P\mathcal H$?

**(c)** In the basis $(\ket S,\ket I)$ the Hamiltonian is a $2\times2$ matrix. Diagonalise it and show that

$$
\begin{align}
H = \begin{pmatrix}0 & 2t\\ 2t & U\end{pmatrix},
\qquad
E_{\mathrm{singlet}} = \frac U2 - \sqrt{\frac{U^2}{4} + 4t^2} = -\frac{4t^2}{U} + \frac{16t^4}{U^3} - \cdots \tag{2.82}
\end{align}
$$

Compare with the Heisenberg model (2.37), which gives $-J = -4t^2/U$ for the singlet and $0$ for the triplet.

**(d)** Eliminate $\ket I$ exactly and show that $H_{\mathrm{eff}}(E) = 4t^2/(E-U)$, the formula (2.19) in a one-dimensional subspace. Solve the self-consistent equation $E = 4t^2/(E-U)$, compare with (c), and explain why the self-consistent solution is exact here.

{{< /box >}}

{{< box type="exercise" title="Problem 2.4: Bipartite lattices" >}}

On a bipartite lattice every hop moves an electron between the two sublattices $A$ and $B$. Use the electron number on sublattice $A$ to show that $\hat P\hat T^n\hat P = 0$ for odd $n$. Conclude that the terms of order $t^3/U^2$ vanish on the square lattice but not on the triangular lattice.

{{< /box >}}

{{< box type="exercise" title="Problem 2.5: Ferromagnetic superexchange in a two-orbital model" >}}

Consider two sites $i$, $j$ with two degenerate orbitals $\alpha\in\{1,2\}$ each, the Kanamori interaction (1.78) on every site, and an orbital-diagonal hopping $\hat T = t\sum_{\alpha\sigma}(\cre{i\alpha\sigma}\ann{j\alpha\sigma} + \cre{j\alpha\sigma}\ann{i\alpha\sigma})$. Put one electron on each site, in orbital $1$ on site $i$ and in orbital $2$ on site $j$ (orbital order).

**(a)** Which doubly occupied configurations are reached by one hop? Show with [Exercise 1.5](../../01-second-quantization/) that their energies are $U' - J_{\mathrm H}$ for the spin triplet and $U' + J_{\mathrm H}$ for the spin singlet, and that the states of energy $U\pm J_{\mathrm H}$ are not reached.

**(b)** Perform the second-order elimination of [Sec. 2.2.5](../../02-models/03-hubbard-heisenberg-resolvent/) separately for the triplet and for the singlet of the two spins, and show that

$$
\begin{align}
E_{\mathrm{triplet}} - E_{\mathrm{singlet}} = -2t^2\Bigl(\frac{1}{U' - J_{\mathrm H}} - \frac{1}{U' + J_{\mathrm H}}\Bigr) < 0 . \notag
\end{align}
$$

The exchange is ferromagnetic, $J = -4t^2J_{\mathrm H}/(U'^2 - J_{\mathrm H}^2)$.

**(c)** Why does the pair-hopping term of (1.78) not contribute here? What changes if both electrons occupy the same orbital?

{{< /box >}}

{{< box type="exercise" title="Problem 2.6: The $t$-$J$ model" >}}

Repeat the construction of Secs. [2.2.2](../../02-models/02-hubbard-heisenberg-blocks/) to [2.2.5](../../02-models/03-hubbard-heisenberg-resolvent/) below half filling, with $\hat P$ the projector onto the states without doublons. Show that $\hat H_{\mathrm{eff}} = \hat P\hat T\hat P - \frac1U\hat P\hat T\hat Q_1\hat T\hat P$, and identify the first term as the hopping of holes in the projected space. Evaluate the second term on a bond with two electrons and recover the Heisenberg coupling, show that a bond containing a hole does not contribute to it, and identify the three-site terms in which the pair created on a bond $\langle ij\rangle$ recombines across a neighbouring bond $\langle jk\rangle$ with $k$ empty. Dropping the latter gives the $t$-$J$ model (2.77).

{{< /box >}}

{{< box type="exercise" title="Problem 2.7: Anderson impurity: the four processes" >}}

Verify the table of [Sec. 2.3.3](../../02-models/06-anderson-kondo-resolvent/) by acting with $\ccre{\vb k\sigma}\dann\sigma$ and $\dcre\sigma\cann{\vb k\sigma}$ on all occupations of $d$ and $\vb k$. Conclude that $\hat P_0\hat H_V\hat P_2 = 0$ and hence $\hat Q\hat H_V\hat Q = 0$.

{{< /box >}}

{{< box type="exercise" title="Problem 2.8: Commutators and the spin identity" >}}

Derive the two commutators (2.47) from $\comm{\hat H_c}{\ccre{\vb k\sigma}}$ and $\comm{\hat H_d}{\dann\sigma}$, and prove $\hat X_{\vb k\vb k'} = 2\hat{\vb S}_d\cdot\hat{\vb s}_{\vb k\vb k'} + \tfrac12\hat n_d\hat n_{\vb k\vb k'}$ with the Pauli-matrix identity $\boldsymbol\sigma_{\alpha\beta}\cdot\boldsymbol\sigma_{\gamma\delta} = 2\delta_{\alpha\delta}\delta_{\beta\gamma} - \delta_{\alpha\beta}\delta_{\gamma\delta}$.

{{< /box >}}

{{< box type="exercise" title="Problem 2.9: The minimal Anderson model" >}}

Take one band level at $\varepsilon = 0$ and two electrons, the counterpart of the two-site Hubbard model of Exercise 2.3. Define the covalent singlet $\ket S = \frac{1}{\sqrt2}(\dcre\uparrow\ccre\downarrow - \dcre\downarrow\ccre\uparrow)\ket0$ and the ionic states $\ket{2,0} = \dcre\uparrow\dcre\downarrow\ket0$ and $\ket{0,2} = \ccre\uparrow\ccre\downarrow\ket0$.

**(a)** Determine the $\hat H_0$ energies of $\ket S$, of the three triplet states and of the two ionic states.

**(b)** Show that $\hat H_V\ket S = \sqrt2\,V\bigl(\ket{2,0} + \ket{0,2}\bigr)$ and that $\hat H_V$ annihilates the triplet.

**(c)** Write the $3\times3$ matrix of $\hat H$ in the singlet sector and eliminate the two ionic states exactly. Show that

$$
\begin{align}
\begin{split}
H_{\mathrm{eff}}(E) &= \varepsilon_d + \frac{2V^2}{E - 2\varepsilon_d - U} + \frac{2V^2}{E - 0}\\
&\xrightarrow{\;E\to\varepsilon_d\;}\;
\varepsilon_d - 2V^2\biggl[\frac{1}{U + \varepsilon_d} + \frac{1}{\abs{\varepsilon_d}}\biggr] = \varepsilon_d - J ,
\end{split} \tag{2.83}
\end{align}
$$

while the triplet stays at $\varepsilon_d$. The step $E\to\varepsilon_d$ is Approximation A in its simplest form, and Approximation B is empty for a single level at the Fermi energy.

**(d)** Compare with the Kondo Hamiltonian (2.68), with $\hat{\vb s}_0$ the spin of the single level: singlet $-3J/4$, triplet $+J/4$. Show that the constants $E_0 + K$ shift both by exactly the amount needed to reproduce (c). Explain why the self-consistent $E$ is exact here, as in Exercise 2.3.

{{< /box >}}

{{< box type="exercise" title="Problem 2.10: Potential scattering and particle-hole symmetry" >}}

Show that $K_{\vb k\vb k'}$ of (2.64) vanishes at $\varepsilon_{\vb k} = \varepsilon_{\vb k'} = 0$ and $\varepsilon_d = -U/2$, and that it is the only term of (2.62) that is odd under the particle-hole transformation $\dann\sigma\to\dcre\sigma$, $\cann{\vb k\sigma}\to\ccre{-\vb k\sigma}$ combined with $\varepsilon_d\to-U-\varepsilon_d$.

{{< /box >}}

{{< box type="exercise" title="Problem 2.11: Symmetrising the denominators" >}}

Push $\hat G_Q(E)$ through $\hat H_V$ to the left instead of to the right in [Sec. 2.3.5](../../02-models/06-anderson-kondo-resolvent/) and show that the two results differ by terms of relative order $\abs{\varepsilon_{\vb k} - \varepsilon_{\vb k'}}/\abs{\varepsilon_d}$. Show that their average is Hermitian and equals the symmetrised $J_{\vb k\vb k'}$ and $K_{\vb k\vb k'}$ of (2.63) and (2.64).

{{< /box >}}

{{< box type="exercise" title="Problem 2.12: The Coqblin-Schrieffer model" >}}

Repeat the derivation of [Sec. 2.3](../../02-models/05-anderson-kondo-model/) for an impurity level with $N$ orbital states and no spin, and identify the Coqblin-Schrieffer model with its SU($N$) exchange.

{{< /box >}}

