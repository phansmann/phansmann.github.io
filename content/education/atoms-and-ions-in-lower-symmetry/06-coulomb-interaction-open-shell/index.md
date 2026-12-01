---
title: "The Coulomb interaction of an open shell: terms and Slater integrals"
section: "3"
description: "Configurations, terms and their labels, and how the Coulomb matrix elements of an l shell reduce to l + 1 Slater integrals."
minutes: 20
weight: 60
---
The first thing to be introduced is the term “configuration.” Let us take an isolated atom: the quantum-mechanical wavefunction of this entity can be disassembled down to the elementary particles (which are entangled). To understand physics at the energy scales we are interested in, however, we can treat some of the participants by means of a single-particle picture and integrate them out. The nucleus, as well as the core electrons, can be treated as underlying vegetables (depending on the experiments we are doing, however, we have to dig them out again!). By this reasoning we define as a certain “atomic configuration” that part of the wavefunction we want to treat fully, and usually we describe it by means of the number of electrons in the specific subspace of the atomic Hamiltonian. For an isolated atom we find, due to the spherical symmetry, the angular momentum to be a conserved quantity and hence a good quantum number to label our states. So when we take, e.g., the transition metals in the third period we coin the configuration as $3d^{n_e}$, where $n_e$ is the number of electrons.[^2]

The first thing we might wonder about is the size of the Hilbert space of a given configuration – this is easy combinatorics respecting the Pauli principle. We can start with $3d^2$: for the first electron we have 10 possibilities and for the second we have 9 left. However, we cannot distinguish between them so that we find $(10\cdot 9)/2 = 45$ states for the $3d^2$ configuration, all of which are degenerate from the single-particle point of view.

The next thing we wonder about is the effect of Coulomb interaction and how it will lift this degeneracy:

$$
V^C = \sum_{1\le i<j\le n_e}\frac{e^2}{\abs{\vb{r}_i - \vb{r}_j}} . \tag{20}
$$

The single-particle part of our problem (the central potential of nucleus and core states – not shown here) is invariant under rotations of single electrons (it is just $n$ single-particle spherically symmetric Schrödinger equations), so the orbital angular momentum of each electron is a conserved quantity. However, term (20) (being a two-electron correlator) destroys this invariance and only the total orbital angular momentum $\vb{L} = \sum_i\vb{l}_i$ is a conserved quantity. Concomitantly (due to the conditions on the full electronic wavefunction) also only the total spin $\vb{S} = \sum_i\vb{s}_i$ is a meaningful quantum number:

$$
\left[V^C, \vb{L}^2\right] = \left[V^C, \vb{S}^2\right] = 0 . \tag{21}
$$

Moreover, we find

$$
\left[V^C, L^\pm\right] = \left[V^C, S^\pm\right] = 0 , \tag{22}
$$

which means that the energy of the eigenstates of (20) cannot depend on $L_z$ or $S_z$. Hence, we have found out – just by symmetry arguments – how the Coulomb interaction will qualitatively split the states. The resulting eigenstates are coined historically as “terms,” each of which is $(2L+1)(2S+1)$-fold degenerate and labeled (just like the atomic shells) as ${}^{(2S+1)}N(L)$ where $N(L = \{0,1,2,3,4,5,6,7\}) = \{S, P, D, F, G, H, I, K\}$. A single electron in the $d$-shell will have only one term: ${}^2D$.

An important side remark should be made already at this point: the Coulomb interaction can, in general, *not* be expressed as a linear combination of $\vb{L}^2$ and $\vb{S}^2$! The reason is that the term labeling is not a unique identification of the eigenstate. In other words: there will be eigenstates which have the same term labeling but completely different energies.[^3] Yet in other words: the eigenstates differ in more than just their total orbital and spin angular momentum. Before coming back to this very important point (which will actually lead us to the Kanamori scheme) we shall make a more rigorous treatment of (20).

## 3.1 Details of the full Coulomb interaction in spherical symmetry

(Watch out: $n$ is the principal quantum number and $n_e$ is the number of electrons – if there is doubt it is probably my typo!)

At the end of the day one has to calculate the matrix elements of the Coulomb interaction:

$$
v^{n,l}_{m_1,m_2,m_3,m_4} = \int d^3x\int d^3y\;\phi^*_{nlm_1}(\vb{x})\,\phi^*_{nlm_2}(\vb{y})\,\frac{e^2}{\abs{\vb{x}-\vb{y}}}\,\phi_{nlm_3}(\vb{y})\,\phi_{nlm_4}(\vb{x}) , \tag{23}
$$

inside the configuration space of $n$ electrons in an “$l$-shell.”[^4] At first we are a little discouraged by realizing that this yields $(2l+1)^4$ matrix elements (625 for a $d$-shell). But as we will see, everything boils down to $l+1$ independent parameters (in the atomic limit).

We start by expanding $1/\abs{\vb{x}-\vb{y}}$ into a Legendre series ($r_< = \min(\abs{\vb{x}}, \abs{\vb{y}})$, $r_> = \max(\abs{\vb{x}}, \abs{\vb{y}})$):

$$
\frac{e^2}{\abs{\vb{x}-\vb{y}}} = e^2\sum_{\lambda=0}^{\infty}\frac{r_<^\lambda}{r_>^{\lambda+1}}\sum_{\kappa=-\lambda}^{\lambda}\frac{4\pi}{2\lambda+1}\,Y^*_{\lambda\kappa}(\Omega_x)\,Y_{\lambda\kappa}(\Omega_y) , \tag{24}
$$

where $Y_{l,m}(\theta,\varphi)$ are the spherical harmonics. Inserting this into (23) and factorizing the wavefunctions $\phi$ into radial and angular parts, the entire integral factorizes into the radial part

$$
F^\lambda = 2e^2\int_0^\infty dx\,x^2\int_0^x dy\,y^2\,\frac{y^\lambda}{x^{\lambda+1}}\,R^2_{nl}(x)\,R^2_{nl}(y) , \tag{25}
$$

which are the famous *Slater integrals* ($R_{nl}(x)$ being the radial part of the wavefunctions), and the angular part:

$$
\begin{align}
&G(l,\lambda;\,m_1,m_2,m_3,m_4,\kappa) \notag\\
&\qquad = \int d\Omega_x\;Y^*_{l,m_1}(\Omega_x)\,Y^*_{\lambda,\kappa}(\Omega_x)\,Y_{l,m_4}(\Omega_x)\times\int d\Omega_y\;Y^*_{l,m_2}(\Omega_y)\,Y_{\lambda,\kappa}(\Omega_y)\,Y_{l,m_3}(\Omega_y) . \tag{26}
\end{align}
$$

It is specifically the powerful “selection rules” of this angular part that save us from calculating an insane number of radial integrals: when considering only intrashell Coulomb, $\lambda$ must be even and cannot be larger than $\lambda\le 2l$.

{{< fig src="l6-multipoles.svg" width="720" caption="The multipole orders $\lambda$ of the expansion (24), drawn as polar plots of $\vert P_\lambda(\cos\theta)\vert$ in a plane containing the axis (blue positive, amber negative). For a $d$ shell the angular integral (26) vanishes for odd $\lambda$ (parity) and for $\lambda > 2l = 4$ (triangle rule of the Clebsch-Gordan coefficients), so only $F^0$, $F^2$ and $F^4$ remain. The spherical monopole shifts the whole configuration, the quadrupole and the hexadecapole split it." alt="Seven polar plots of Legendre polynomials for lambda from 0 to 6. The orders 0, 2 and 4 are coloured and labelled F0, F2 and F4, the odd orders and order 6 are grey and struck out." >}}

Moreover, the angular integrals can be expressed (via the Wigner $3j$-symbols) as the product of Clebsch–Gordan coefficients times a reduced matrix element:

$$
G(l,\lambda;\,m_1,m_2,m_3,m_4,\kappa) = \langle l,\lambda,m_1,\kappa\vert l,m_4\rangle\cdot\langle l,\lambda,m_3,\kappa\vert l,m_2\rangle\cdot M(l,\lambda)/4\pi , \tag{27}
$$

where $M(l,\lambda)$ is the reduced matrix element that does not depend on $m_i$ or $\kappa$ ($M(2,0) = 1$, $M(2,2) = 10/7$, $M(2,4) = 18/7$). So in the end (redefining $\lambda$ with a factor of 2):

$$
v^{n,l}_{m_1,m_2,m_3,m_4} = \sum_{\lambda=0}^{l}\frac{F^{2\lambda}}{4\lambda+1}\,M(l,2\lambda)\sum_{\kappa=-2\lambda}^{2\lambda}\langle l,2\lambda,m_1,\kappa\vert l,m_4\rangle\cdot\langle l,2\lambda,m_3,\kappa\vert l,m_2\rangle , \tag{28}
$$

so we only remain with the $l+1$ parameters which are the radial integrals. Having figured out the matrix element, we write the full Coulomb operator in second quantization (also including spin indices $\mu,\nu$) as:

$$
V^C_{nl} = \frac{1}{2}\sum_{m_i,\mu,\nu} c^\dagger_{m_1,\mu}\,c^\dagger_{m_2,\nu}\,v^{n,l}_{m_1,m_2,m_3,m_4}\,c_{m_3,\nu}\,c_{m_4,\mu} . \tag{29}
$$

Furthermore, we can directly see that $F^0$ (which corresponds to the “sphere” of our multipole expansion, i.e. the monopole) will only contribute to the diagonal of our many-body Hamiltonian, since $\langle l,0,m_i,0\vert l,m_j\rangle = \delta_{i,j}$. This means that $F^0$ will never lift degeneracies within a configuration but just enhance the configuration energy by $\frac12 F^0\cdot n_e(n_e-1)$. But watch out! The monopole part $F^0$ is not the only contribution to the configuration energy, which can now be written as:

$$
\langle E^{n_e}_{nl}\rangle = \left(F^0 - \frac{2}{63}\left(F^2 + F^4\right)\right)\frac{n_e(n_e-1)}{2} . \tag{30}
$$

{{< fig src="l6-d2-terms.svg" width="700" caption="The 45 states of $d^2$ under the Coulomb interaction. $F^0$ shifts all of them equally, $F^2$ and $F^4$ split them into five terms with $(2L+1)(2S+1)$ states each. The energies, relative to the configuration average of Eq. (30), come from diagonalizing Eq. (29) with the matrix elements (28) for $F^2 = 10$ eV and $F^4 = 6.25$ eV ($F^4/F^2 = 0.625$, typical for a $3d$ ion). They coincide with the textbook Racah forms listed, where $A = F^0 - F^4/9$, $B = F^2/49 - 5F^4/441$ and $C = 35F^4/441$ (here $B = 0.133$ eV and $C = 0.496$ eV). The size of the $F^0$ shift is not to scale." alt="Level diagram: a level of 45 states is shifted up by F0 and then splits into the terms 3F, 1D, 3P, 1G and 1S, with 21, 5, 9, 9 and 1 states. A dashed line marks the configuration average." >}}

Some final words on topics which are extremely important but will not be discussed (for now) in detail:

- Slater integrals can be calculated with atomic wavefunctions from Hartree–Fock calculations.
- The operator (29) is completely particle–hole symmetric → same term splitting for $n$ electrons or $n$ holes.
- Local spin–orbit coupling is a simple (single-particle) operator that can be approximately expressed quite easily by means of $\vb{l}\cdot\vb{s}$. It breaks the particle–hole symmetry.

[^2]: Looking at Cr and Cu atoms it is clear that the $3d^{n_e}$ nomenclature is not sufficient since the actual ground-state wavefunction has significant $4s$ character. However, in solids the $4s$ electrons hybridize with lattice neighbors so strongly that they are nowhere near the Fermi energy anymore.

[^3]: In a $p$-shell this does not happen!

[^4]: In XAS experiments one should take into account the core hole that was created and the intershell Coulomb interaction in its full glory is huge and essential to understand these experiments.
