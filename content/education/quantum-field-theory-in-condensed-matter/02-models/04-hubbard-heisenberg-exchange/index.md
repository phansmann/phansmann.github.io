---
title: "From the Hubbard to the Heisenberg Model III: superexchange"
section: "2.2"
description: "Reduction to single bonds, the evaluation on one bond, the antiferromagnetic Heisenberg model, and why it is not the final solution."
minutes: 25
weight: 40
---
## 2.2.6 Reduction to single bonds

To second order in $t$, $\hat H_{\mathrm{eff}}$ is a sum over the bonds of $\hat T$, and each bond contributes independently. Write $\hat T$ as a sum over bonds $b = \langle ij\rangle$,

$$
\begin{align}
\hat T = \sum_b\hat T_b,
\qquad
\hat T_b = t\sum_\sigma\bigl(\cre{i\sigma}\ann{j\sigma} + \cre{j\sigma}\ann{i\sigma}\bigr),
\qquad
\hat P\hat T^2\hat P = \sum_{b,b'}\hat P\hat T_b\hat T_{b'}\hat P . \tag{2.27}
\end{align}
$$

{{< box type="insight" title="Claim." >}}

$\hat P\hat T_b\hat T_{b'}\hat P = 0$ unless $b = b'$.

{{< reveal "Proof" >}}

Acting first, $\hat T_{b'}$ creates a holon on one site of $b'$ and a doublon on the other. To return to $\hat P\mathcal H$, the second hop must remove the doublon and fill the holon in one move, i.e., carry an electron from the doublon site to the holon site. This is possible only along the bond $b'$ itself. Any other bond $b$ either moves the doublon or the holon elsewhere ($D$ stays $1$) or creates a second pair ($D=2$). Both are removed by the projector $\hat P$ on the left.

{{< /reveal >}}

{{< /box >}}

Therefore

$$
\begin{align}
\hat H_{\mathrm{eff}} = \sum_{\langle ij\rangle}\hat h_{ij},
\qquad
\hat h_{ij} = -\frac1U\,\hat P\hat T_b^2\hat P,
\quad b = \langle ij\rangle . \tag{2.28}
\end{align}
$$

Nothing here uses that the bonds are nearest neighbours: a hopping $t_{ij}$ of any range gives its own bond term with $t_{ij}^2$ in place of $t^2$, with no cross terms between different bonds at this order. With nearest-neighbour hopping only, the effective interaction couples only nearest neighbours. Couplings between sites that are not connected by a hopping require the pair to travel, created on one bond, moved by others, recombined elsewhere. Such four-hop processes are of order $t^4/U^3$ and are not bond diagonal.

## 2.2.7 Evaluation on one bond

We show that $\hat P\hat T_b^2\hat P = t^2(1 - 4\hat{\vb S}_i\cdot\hat{\vb S}_j)\hat P$, using only the fermionic anticommutation relations.

**Step 1: which products survive.** Abbreviate the two hopping directions on the bond,

$$
\begin{align}
\hat A_\sigma := \cre{i\sigma}\ann{j\sigma}\;\;(j\to i),
\qquad
\hat B_\sigma := \cre{j\sigma}\ann{i\sigma}\;\;(i\to j),
\qquad
\hat T_b^2 = t^2\sum_{\sigma\sigma'}\bigl(\hat A_\sigma + \hat B_\sigma\bigr)\bigl(\hat A_{\sigma'} + \hat B_{\sigma'}\bigr) . \tag{2.29}
\end{align}
$$

On $\hat P\mathcal H$ each site holds one electron. Two hops in the same direction ($\hat A\hat A$ or $\hat B\hat B$) would need two electrons on the starting site, so these terms vanish. What remains is “there and back”,

$$
\begin{align}
\hat P\hat T_b^2\hat P = t^2\sum_{\sigma\sigma'}\hat P\bigl(\hat A_\sigma\hat B_{\sigma'} + \hat B_\sigma\hat A_{\sigma'}\bigr)\hat P . \tag{2.30}
\end{align}
$$

In $\hat A_\sigma\hat B_{\sigma'}$ the operator on the right acts first: a $\sigma'$-electron hops $i\to j$, then a $\sigma$-electron hops $j\to i$. For $\sigma=\sigma'$ the same electron returns. For $\sigma\neq\sigma'$ the other electron comes over and the two spins are exchanged (Fig. 2.5).

{{< fig src="fig2-5.svg" alt="Two-site virtual hopping process: up and down spins, intermediate doublon and holon at energy U, final state with exchanged spins, and a blocked parallel configuration" caption=`**Figure 2.5:** The virtual process behind the superexchange on one bond. An electron hops to its neighbour and creates a doublon-holon pair at energy cost $U$, then an electron hops back. If the other electron returns, the two spins are exchanged. Each hop carries the amplitude $t$, so the process is of order $t^2/U$. For parallel spins the first hop is forbidden by the Pauli principle, which is why antiparallel neighbours are favoured.` >}}

**Step 2: normal ordering.** With $\ann{j\sigma}\cre{j\sigma'} = \delta_{\sigma\sigma'} - \cre{j\sigma'}\ann{j\sigma}$,

$$
\begin{align}
\hat A_\sigma\hat B_{\sigma'} = \cre{i\sigma}\ann{j\sigma}\cre{j\sigma'}\ann{i\sigma'} = \delta_{\sigma\sigma'}\,\cre{i\sigma}\ann{i\sigma'} - \cre{i\sigma}\cre{j\sigma'}\ann{j\sigma}\ann{i\sigma'} . \tag{2.31}
\end{align}
$$

In the last term we move $\ann{i\sigma'}$ two places to the left. It anticommutes with both operators on site $j$ ($i\neq j$), giving two minus signs and hence no net sign, $\cre{i\sigma}\cre{j\sigma'}\ann{j\sigma}\ann{i\sigma'} = \cre{i\sigma}\ann{i\sigma'}\,\cre{j\sigma'}\ann{j\sigma}$. Summing over both spin indices,

$$
\begin{align}
\sum_{\sigma\sigma'}\hat A_\sigma\hat B_{\sigma'} = \hat n_i - \hat X_{ij},
\qquad
\hat X_{ij} := \sum_{\sigma\sigma'}\cre{i\sigma}\ann{i\sigma'}\,\cre{j\sigma'}\ann{j\sigma},
\qquad
\hat n_i = \hat n_{i\uparrow} + \hat n_{i\downarrow} . \tag{2.32}
\end{align}
$$

**Step 3: spin operators.** The spin of site $i$ is the one-body operator (1.49) restricted to that site,

$$
\begin{align}
\hat S^z_i &= \tfrac12\bigl(\hat n_{i\uparrow} - \hat n_{i\downarrow}\bigr),
\qquad
\hat S^+_i = \cre{i\uparrow}\ann{i\downarrow},
\qquad
\hat S^-_i = \cre{i\downarrow}\ann{i\uparrow},
\notag\\
\hat{\vb S}_i\cdot\hat{\vb S}_j &= \hat S^z_i\hat S^z_j + \tfrac12\bigl(\hat S^+_i\hat S^-_j + \hat S^-_i\hat S^+_j\bigr) . \tag{2.33}
\end{align}
$$

Writing out the four terms of $\hat X_{ij}$: for $\sigma=\sigma'$ we get $\hat n_{i\uparrow}\hat n_{j\uparrow} + \hat n_{i\downarrow}\hat n_{j\downarrow}$, for $(\sigma,\sigma') = (\uparrow,\downarrow)$ we get $\cre{i\uparrow}\ann{i\downarrow}\cre{j\downarrow}\ann{j\uparrow} = \hat S^+_i\hat S^-_j$, and for $(\downarrow,\uparrow)$ we get $\hat S^-_i\hat S^+_j$. The equal-spin terms satisfy $\hat n_{i\uparrow}\hat n_{j\uparrow} + \hat n_{i\downarrow}\hat n_{j\downarrow} = 2\hat S^z_i\hat S^z_j + \tfrac12\hat n_i\hat n_j$ (expand both sides, [Exercise 2.2](../../02-models/problems/)). Hence

$$
\begin{align}
\hat X_{ij} = 2\,\hat{\vb S}_i\cdot\hat{\vb S}_j + \tfrac12\,\hat n_i\hat n_j . \tag{2.34}
\end{align}
$$

**Step 4: collect.** By the same steps with $i$ and $j$ exchanged, $\sum_{\sigma\sigma'}\hat B_\sigma\hat A_{\sigma'} = \hat n_j - \hat X_{ji}$, and $\hat X_{ji} = \hat X_{ij}$. Therefore

$$
\begin{align}
\hat P\hat T_b^2\hat P = t^2\,\hat P\bigl(\hat n_i + \hat n_j - 4\,\hat{\vb S}_i\cdot\hat{\vb S}_j - \hat n_i\hat n_j\bigr)\hat P . \tag{2.35}
\end{align}
$$

**Step 5: use the projector.** On $\hat P\mathcal H$ every site is singly occupied, so $\hat n_i\hat P = \hat P$ is an operator identity. The spin operators conserve every occupation number, hence they map $\hat P\mathcal H$ into itself, $\hat P\,\hat{\vb S}_i\cdot\hat{\vb S}_j\,\hat P = \hat{\vb S}_i\cdot\hat{\vb S}_j\,\hat P$. With $\hat n_i + \hat n_j - \hat n_i\hat n_j\to 1+1-1 = 1$,

$$
\begin{align}
\hat P\hat T_b^2\hat P = t^2\bigl(1 - 4\,\hat{\vb S}_i\cdot\hat{\vb S}_j\bigr)\hat P . \tag{2.36}
\end{align}
$$

## 2.2.8 Result: the Heisenberg model

Inserting (2.36) into (2.28) gives $\hat h_{ij} = -\frac{t^2}{U}(1 - 4\hat{\vb S}_i\cdot\hat{\vb S}_j)\hat P$. Summing over bonds,

{{< box type="key" >}}

$$
\begin{align}
\hat H_{\mathrm{eff}} = J\sum_{\langle ij\rangle}\Bigl(\hat{\vb S}_i\cdot\hat{\vb S}_j - \frac14\Bigr),
\qquad
J = \frac{4t^2}{U} > 0 . \tag{2.37}
\end{align}
$$

{{< /box >}}

This operator acts on $\hat P\mathcal H$, the space of $N$ spins $\tfrac12$, where $\hat P$ is the identity. It is the spin-$\tfrac12$ **Heisenberg model** with an antiferromagnetic coupling $J>0$. The charge of the electrons has disappeared from the description, only their spins remain. Note what has and what has not been achieved: we have not solved the Hubbard model. We have mapped its low-energy sector onto a spin model, which is a many-body problem of its own.

- **Superexchange.** $J$ does not come from the direct Coulomb exchange integral (the $J_{\mathrm H}$ of [Sec. 1.6.5](../../01-second-quantization/)). It comes from virtual charge fluctuations: hop, pay $U$, hop back. It is sometimes also called **kinetic exchange**.
- **Why antiferromagnetic.** Parallel neighbours cannot hop (Pauli), so they gain nothing. Antiparallel neighbours gain $-4t^2/U$ in the singlet. Indeed $\hat{\vb S}_i\cdot\hat{\vb S}_j - \frac14$ is minus the projector onto the singlet of the bond: energy $-J$ for the singlet, $0$ for the triplet. The antiferromagnetic sign is tied to the single-orbital model. With several orbitals per site and Hund's coupling, the virtual doubly occupied site can be a high-spin configuration, which is cheaper by $J_{\mathrm H}$ ([Sec. 1.6.5](../../01-second-quantization/)), and the superexchange between electrons in different orbitals becomes **ferromagnetic** ([Exercise 2.5](../../02-models/problems/)). The sign thus depends on the orbital occupation and on the bond geometry, which is the content of the Goodenough-Kanamori rules.
- **Sign of $t$.** Only $t^2$ enters, so the convention $t<0$ plays no role. With the other common convention, $\hat T = -t\sum(\ldots)$ with $t>0$, nothing in the result changes.
- **The constant** $-J/4$ per bond shifts all levels equally. It matters only when energies are compared with states outside $\hat P\mathcal H$.

The two-site Hubbard model can be solved exactly. It confirms the Heisenberg result and shows the exact elimination (2.19) at work in a one-dimensional subspace ([Exercise 2.3](../../02-models/problems/)).

## 2.2.9 The Heisenberg model is not the final solution!

Replacing the Hubbard model by the Heisenberg model removes the charge degrees of freedom, but what remains is still a many-body (now spin) problem of its own. Its Hilbert space has dimension $2^N$, and apart from the one-dimensional chain, which Bethe solved exactly in 1931, no exact solution is known. On the square lattice the ground state is Néel ordered, as far as numerical methods can tell, with a sublattice moment reduced by quantum fluctuations to about $60\%$ of its classical value $\tfrac12$. At any finite temperature, however, the order is destroyed in two dimensions by the **Mermin-Wagner theorem**. Quasi-two-dimensional antiferromagnets such as La$_2$CuO$_4$ have a finite Néel temperature only because of weak interlayer couplings and anisotropies.

{{< box type="side" title="The Mermin-Wagner theorem." >}}

In one and two spatial dimensions a **continuous** symmetry cannot be broken spontaneously at any finite temperature, provided the interactions are of short range (Mermin and Wagner 1966 for Heisenberg magnets, Hohenberg 1967 for superfluids and superconductors). The mechanism is visible in the would-be ordered state. A uniform rotation of all spins costs no energy and a slow twist arbitrarily little, so the ordered state has gapless spin-wave excitations with $\omega_{\vb k}\to0$ for $\vb k\to0$ (Goldstone modes), $\omega_{\vb k}\propto\abs{\vb k}$ for an antiferromagnet and $\omega_{\vb k}\propto\vb k^2$ for a ferromagnet. Their thermal population reduces the order parameter by an amount that behaves at small $\vb k$ as

$$
\begin{align}
\delta m \propto T\int\dd^dk\;\frac{1}{\vb k^2} \notag
\end{align}
$$

in both cases, which diverges logarithmically for $d=2$ and as a power for $d=1$. However small $T$ is, the long-wavelength spin waves kill the order completely. Three remarks. (i) The theorem says nothing about $T=0$: the ground state of the two-dimensional Heisenberg model with $J>0$ is ordered. (ii) It says nothing about discrete symmetries: the two-dimensional Ising model ([Sec. 2.4.2](../../02-models/10-generalized-spin/)) orders at a finite temperature. (iii) It does not forbid a phase transition without an order parameter: the two-dimensional XY model has the Berezinskii-Kosterlitz-Thouless transition into a phase with power-law correlations. In two dimensions the correlation length of the Heisenberg model with $J>0$ grows as $\xi\propto e^{2\pi\rho_s/T}$ with the spin stiffness $\rho_s$, so that a weak interlayer coupling suffices to induce three-dimensional order at a finite $T_N$. This is what happens in La$_2$CuO$_4$. The theorem also **assumes short-range interactions**, and this too is an idealisation: the locality of the Hubbard $U$, and with it of the exchange $J$, is a quantitative assumption ([Sec. 2.1](../../02-models/01-hubbard-model/)), and sufficiently long-ranged couplings can stabilise order in two dimensions.

{{< /box >}}



## References

- H. Bethe, *Zur Theorie der Metalle. I. Eigenwerte und Eigenfunktionen der linearen Atomkette*, Zeitschrift für Physik **71**, 205-226 (1931).
- N. D. Mermin, H. Wagner, *Absence of Ferromagnetism or Antiferromagnetism in One- or Two-Dimensional Isotropic Heisenberg Models*, Physical Review Letters **17**, 1133-1136 (1966).
- P. C. Hohenberg, *Existence of Long-Range Order in One and Two Dimensions*, Physical Review **158**, 383-386 (1967).
