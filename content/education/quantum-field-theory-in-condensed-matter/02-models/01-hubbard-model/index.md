---
title: "The Hubbard Model"
section: "2.1"
description: "Wannier basis and the lattice Hamiltonian, the one-band Hubbard model with its tight-binding band, and the competition of hopping, interaction and filling."
minutes: 20
weight: 10
---
## 2.1.1 Wannier basis and the lattice Hamiltonian

[Section 1.6](../../01-second-quantization/) ended with the cluster Hamiltonian (1.80) of a single ion. A solid is a lattice of such ions, and the electrons can move between them. To describe this in second quantization we need a single-particle basis that is both **localised** and **orthonormal**. Atomic orbitals centred on different sites are localised but not orthogonal, so they do not qualify as a basis in the sense of [Sec. 1.3](../../01-second-quantization/). The remedy is the **Wannier basis**: for every lattice site $\vb R_i$ and every orbital $\lambda$ an orbital $w_\lambda(\vb r - \vb R_i)$, obtained as a Fourier transform of the Bloch states $\psi^\lambda_{\vb k}$ of one or several bands,

$$
\begin{align}
w_\lambda(\vb r - \vb R_i) = \frac{1}{\sqrt{N}}\sum_{\vb k}e^{-i\vb k\cdot\vb R_i}\,\psi^\lambda_{\vb k}(\vb r) ,
\qquad
\cre{i\lambda\sigma} = \frac{1}{\sqrt N}\sum_{\vb k} e^{-i\vb k\cdot\vb R_i}\,\cre{\vb k\lambda\sigma}, \tag{2.1}
\end{align}
$$

with $N$ the number of sites and $\vb k$ running over the first Brillouin zone. Wannier orbitals are orthonormal because the Bloch states are, and for well separated ions they converge to the atomic orbitals. We take this construction for granted here. The underlying Bloch theorem and the tight-binding method are standard material of solid-state theory.

In the basis $\ket{i\lambda\sigma}$ the universal forms (1.42) and (1.52) give

$$
\begin{align}
\hat H = \sum_{ij}\sum_{\lambda\lambda'}\sum_\sigma t^{\lambda\lambda'}_{ij}\;\cre{i\lambda\sigma}\ann{j\lambda'\sigma} + \frac12\sum_{\{i_n\lambda_n\}}\sum_{\sigma\sigma'} v_{i_1\lambda_1,\,i_2\lambda_2,\,i_3\lambda_3,\,i_4\lambda_4}\;\cre{i_1\lambda_1\sigma}\cre{i_2\lambda_2\sigma'}\ann{i_3\lambda_3\sigma'}\ann{i_4\lambda_4\sigma}, \tag{2.2}
\end{align}
$$

with the **hopping** and **interaction integrals**

$$
\begin{align}
t^{\lambda\lambda'}_{ij} &= \int\dd^3r\;w^*_\lambda(\vb r - \vb R_i)\Bigl(\frac{\hat{\vb p}^2}{2m} + V(\vb r)\Bigr)w_{\lambda'}(\vb r - \vb R_j) , \tag{2.3}\\
v_{i_1\lambda_1,\ldots,i_4\lambda_4} &= \int\dd^3r\,\dd^3r'\;w^*_{\lambda_1}(\vb r-\vb R_{i_1})\,w^*_{\lambda_2}(\vb r'-\vb R_{i_2})\;V^{\mathrm{eff}}(\vb r-\vb r')\notag\\
&\qquad\times\,w_{\lambda_3}(\vb r'-\vb R_{i_3})\,w_{\lambda_4}(\vb r-\vb R_{i_4}) . \tag{2.4}
\end{align}
$$

## 2.1.2 The Hubbard model

The on-site terms $i=j$ of the hopping matrix contain the local one-body operators of [Sec. 1.6](../../01-second-quantization/) (level energies, crystal field), and the on-site interaction $i_1 = \cdots = i_4$ is the local Coulomb interaction of Secs. [1.6.4](../../01-second-quantization/) and [1.6.5](../../01-second-quantization/). In a solid the bare $1/r$ repulsion is strongly screened by all the other electrons, so $V^{\mathrm{eff}}$ is short ranged and the on-site matrix elements dominate. Three drastic simplifications turn (2.2) into the simplest interacting lattice model: (i) keep **one orbital per site**, for instance the single partially filled orbital left over by a large crystal-field splitting, (ii) keep only **nearest-neighbour hopping** $t$, and (iii) keep only the **on-site interaction** $U = v_{iiii}$.[^1] The result is the **Hubbard model**

{{< box type="key" >}}

$$
\begin{align}
\hat H = \hat T + \hat V,
\qquad
\hat T = t\sum_{\langle ij\rangle}\sum_\sigma\bigl(\cre{i\sigma}\ann{j\sigma} + \cre{j\sigma}\ann{i\sigma}\bigr),
\qquad
\hat V = U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow} . \tag{2.5}
\end{align}
$$

{{< /box >}}

Here $\langle ij\rangle$ runs over the nearest-neighbour bonds of the lattice, each bond counted once, and $\hat n_{i\sigma} = \cre{i\sigma}\ann{i\sigma}$. The sign of $t$ is that of the overlap integral (2.3), which is negative for $s$-like orbitals. We take $t<0$ in what follows. Only $t^2$ will enter the results of [Sec. 2.2](../../02-models/02-hubbard-heisenberg-blocks/). Figure 2.1 shows the two ingredients on a square lattice.

{{< fig src="fig2-1.svg" alt="Square lattice of sites with up and down spins, one doubly occupied and one empty site, a hopping arrow labelled t and the on-site energy U" caption=`**Figure 2.1:** The Hubbard model on a square lattice. Each site carries one orbital, which holds up to two electrons of opposite spin. An electron hops to a neighbouring site with amplitude $t$ (here from the right into the empty site), and every doubly occupied site costs the energy $U$. The configuration shown contains one doublon and one holon, the rest of the sites are singly occupied.` >}}

{{< box type="insight" title="The on-site interaction." >}}

For a single orbital per site, the general two-body term (1.70) with $v_{iiii} = U$ reduces to $U\hat n_{i\uparrow}\hat n_{i\downarrow}$.

{{< reveal "Proof" >}}

The term reads $\frac{U}{2}\sum_{\sigma\sigma'}\cre{i\sigma}\cre{i\sigma'}\ann{i\sigma'}\ann{i\sigma}$. The contributions with $\sigma=\sigma'$ vanish by the Pauli principle, $(\cre{i\sigma})^2 = 0$. For $\sigma\neq\sigma'$ we anticommute $\ann{i\sigma}$ to the left past $\ann{i\sigma'}$ and $\cre{i\sigma'}$ (two sign changes and no contraction, since the indices differ) and obtain $\cre{i\sigma}\ann{i\sigma}\cre{i\sigma'}\ann{i\sigma'} = \hat n_{i\sigma}\hat n_{i\sigma'}$. The two terms $(\sigma,\sigma') = (\uparrow,\downarrow)$ and $(\downarrow,\uparrow)$ are equal and cancel the factor $\frac12$.

{{< /reveal >}}

{{< /box >}}

{{< box type="insight" title="Band structure of the hopping term." >}}

The Fourier transformation (2.1) is a unitary change of the single-particle basis in the sense of [Sec. 1.3](../../01-second-quantization/). It diagonalises $\hat T$,

$$
\begin{align}
\hat T = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\hat n_{\vb k\sigma},
\qquad
\varepsilon_{\vb k} = t\sum_{\boldsymbol\delta} e^{i\vb k\cdot\boldsymbol\delta} , \tag{2.6}
\end{align}
$$

where $\boldsymbol\delta$ runs over the vectors to the nearest neighbours of a site. On the square lattice with lattice constant $a_0 = 1$ this is the **tight-binding band** $\varepsilon_{\vb k} = 2t(\cos k_x + \cos k_y)$ of bandwidth $W = 8\abs{t}$ (Fig. 2.2), on the simple cubic lattice $\varepsilon_{\vb k} = 2t(\cos k_x + \cos k_y + \cos k_z)$ with $W = 12\abs{t}$.

{{< reveal "Proof" >}}

Insert $\cre{i\sigma} = N^{-1/2}\sum_{\vb k}e^{-i\vb k\cdot\vb R_i}\cre{\vb k\sigma}$ and $\ann{j\sigma} = N^{-1/2}\sum_{\vb k'}e^{i\vb k'\cdot\vb R_j}\ann{\vb k'\sigma}$ into $\hat T$, write $\vb R_j = \vb R_i + \boldsymbol\delta$, and use $\frac1N\sum_i e^{-i(\vb k-\vb k')\cdot\vb R_i} = \delta_{\vb k\vb k'}$. The sum over bonds in both orientations becomes a sum over all sites $i$ and all neighbour vectors $\boldsymbol\delta$.

{{< /reveal >}}

{{< /box >}}

{{< fig src="fig2-2.svg" alt="Tight-binding band along Gamma, X, M, Gamma and the density of states with a logarithmic van Hove peak at zero energy" caption=`**Figure 2.2:** Tight-binding band of the square lattice, Eq. (2.6), along the path $\Gamma=(0,0)\to X=(\pi,0)\to M=(\pi,\pi)\to\Gamma$ of the Brillouin zone (left), and the corresponding density of states per site and spin (right, shared energy axis). The bandwidth is $W = 8\abs{t}$. At $\varepsilon = 0$, the Fermi level at half filling (dashed), the saddle points of the band at $X$ produce a logarithmic **van Hove singularity** in the density of states, $\rho(\varepsilon)\simeq\frac{1}{2\pi^2\abs{t}}\ln\frac{16\abs{t}}{\abs{\varepsilon}}$.` >}}

## 2.1.3 Competition of hopping and interaction

The two terms of (2.5) compete. The hopping gains kinetic energy by delocalising the electrons into the Bloch states (2.6), and for $U = 0$ the ground state is the filled Fermi sea of a band metal. The interaction penalises **double occupancy**, two electrons of opposite spin on the same site, and for $t = 0$ the ground state is a frozen arrangement of electrons on the sites. The ratio $U/W$ decides which limit is closer. The model looks deceptively simple, yet in more than one dimension it is not generally solved. It is nevertheless believed to contain an astonishing amount of physics: the Mott metal-insulator transition, antiferromagnetism, and on the square lattice near half filling strong indications of unconventional superconductivity. That so much should follow from one hopping parameter and one repulsion is the reason why it has become the central model of correlated-electron physics. In the next section  we solve it in one limit, $U \gg \abs{t}$ at **half filling**, i.e., one electron per site, $N$ electrons on $N$ sites.

Note that $t$ and $U$ are not the only parameters. The third one is the **filling** $n = N_e/N$, the number of electrons per site, $0\leq n\leq2$. The empty band ($n=0$) and the full band ($n=2$) are trivial: there is nothing to interact with, and a single added electron or hole moves freely in the band (2.6), whatever the value of $U$. The interaction matters only when electrons can meet, and half filling, $n=1$, is the case where this occurs most[^2]. 


[^1]: Dropping all inter-site matrix elements is justified, somewhat handwavingly, by screening: the other electrons rearrange around any charge and cut off the $1/r$ tail of the interaction beyond a screening length of the order of a lattice constant. Screening is a many-body phenomenon in its own right, to which we return in the context of linear response. For the sake of a clean model we brush over it here.
[^2]: You may wonder whether there is not even more correlation when we go beyond half-filling towards the full system. Indeed, this is not so! A full system corresponds to an empty system after a **particle-hole transformation** of our operators which only adds a constant energy term to the Hamiltonian. Empty and full cases are trivial.