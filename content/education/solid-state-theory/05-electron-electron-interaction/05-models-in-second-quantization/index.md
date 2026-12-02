---
title: "Models in Second Quantization"
section: "5.3"
description: "The homogeneous electron gas, interacting electrons in the Bloch and Wannier bases, and the single-band Hubbard model."
minutes: 20
weight: 50
---
We can now assemble the pieces into the canonical interacting models. Throughout, $H = H_0 + H_{\mathrm{int}}$.

## 5.3.1 The homogeneous electron gas

Combining the free dispersion [Eq. (5.33)](../04-one-and-two-particle-operators/) with the Coulomb interaction [Eq. (5.45)](../04-one-and-two-particle-operators/), and now writing the spin index $\sigma$ explicitly, gives

{{< box type="key" >}}
$$
H = \sum_{\vb p,\sigma}\varepsilon_{\vb p}\,\hat n_{\vb p\sigma} + \frac{1}{2V}\sum_{\substack{\vb p,\vb p',\vb q \\ \sigma,\sigma'}} \tilde U(\vb q)\;
c^\dagger_{\vb p + \vb q,\sigma}\, c^\dagger_{\vb p' - \vb q,\sigma'}\, c_{\vb p',\sigma'}\, c_{\vb p,\sigma} . \tag{5.46}
$$
{{< /box >}}

With $\varepsilon_{\vb p} = \vb p^2/2m$ and $\tilde U(\vb q) = 4\pi e^2/\vb q^2$ this is the **homogeneous (or interacting) electron gas** (“jellium”), the paradigmatic model of an interacting metal, in which a uniform positive background neutralises the divergent $\vb q = 0$ component (we return to this point in [Section 5.6](../09-electron-gas-in-hartree-fock/)).

## 5.3.2 Interacting electrons on a lattice: Bloch basis

On a periodic lattice the natural single-particle states are the Bloch states $\ket{n,\vb k}$ with band energies $\varepsilon_n(\vb k)$ from [Chapter 4](../../04-noninteracting-electrons/). The Hamiltonian becomes

$$
H = \sum_{n,\vb k,\sigma}\varepsilon_n(\vb k)\,\hat n_{n\vb k\sigma} + \frac{1}{2}\sum_{\sigma,\sigma'}\sum_{\{n_i\},\{\vb k_i\}} U_{n_1 n_2 n_3 n_4}(\vb k_1,\vb k_2,\vb k_3,\vb k_4)\;
c^\dagger_{n_1\vb k_1\sigma}\, c^\dagger_{n_2\vb k_2\sigma'}\, c_{n_3\vb k_3\sigma'}\, c_{n_4\vb k_4\sigma} , \tag{5.47}
$$

where the interaction matrix elements are the Coulomb integrals evaluated in the Bloch basis. If we keep only a **single band** and note that the Coulomb interaction does not break the lattice translational symmetry any further (so crystal momentum is conserved), the model simplifies to

{{< box type="key" >}}
$$
H = \sum_{\vb k,\sigma}\varepsilon(\vb k)\,\hat n_{\vb k\sigma} + \frac{1}{2V}\sum_{\substack{\vb k,\vb k',\vb q \\ \sigma,\sigma'}} \tilde U(\vb q)\;
c^\dagger_{\vb k + \vb q,\sigma}\, c^\dagger_{\vb k' - \vb q,\sigma'}\, c_{\vb k',\sigma'}\, c_{\vb k,\sigma} . \tag{5.48}
$$
{{< /box >}}

## 5.3.3 Wannier basis and the Hubbard model

Transforming from Bloch to localised **Wannier orbitals** $w_n(\vb r - \vb R)$ ([Chapter 4](../../04-noninteracting-electrons/)) turns the kinetic energy into **hopping** between sites and the interaction into matrix elements between localised orbitals:

$$
\begin{align}
H &= \sum_{\substack{n\vb R,\,n'\vb R'\\ \sigma}} t_{n\vb R,\,n'\vb R'}\;c^\dagger_{n\vb R\sigma} c_{n'\vb R'\sigma} \notag \\
&\quad + \frac{1}{2}\sum_{\sigma,\sigma'}\sum_{\{n_i\vb R_i\}} U_{n_1\vb R_1, n_2\vb R_2, n_3\vb R_3, n_4\vb R_4}\;
c^\dagger_{n_1\vb R_1\sigma} c^\dagger_{n_2\vb R_2\sigma'} c_{n_3\vb R_3\sigma'} c_{n_4\vb R_4\sigma} , \tag{5.49}
\end{align}
$$

with the hopping and interaction integrals

$$
\begin{align}
t_{n\vb R,\,n'\vb R'} &= \int \dd^3r\; w_n^*(\vb r - \vb R)\left(\frac{\vb p^2}{2m} + V(\vb r)\right) w_{n'}(\vb r - \vb R') , \tag{5.50} \\[4pt]
U_{n_1\vb R_1, n_2\vb R_2, n_3\vb R_3, n_4\vb R_4} &= \int \dd^3r\,\dd^3r'\; w_{n_1}^*(\vb r - \vb R_1)\,w_{n_2}^*(\vb r' - \vb R_2) \notag \\
&\qquad\times\, V^{\mathrm{eff}}(\vb r - \vb r')\,w_{n_3}(\vb r' - \vb R_3)\,w_{n_4}(\vb r - \vb R_4) . \tag{5.51}
\end{align}
$$

In a solid the bare $1/r$ repulsion is strongly screened, so it is often justified to replace it by a **short-ranged** effective interaction, $V^{\mathrm{eff}}(\vb r) \sim \frac{1}{r}e^{-\lambda r}$ instead of $\sim \frac{1}{r}$. If, on top of this, we keep *one* Wannier function per unit cell, retain only **nearest-neighbour hopping** $t > 0$, and keep only the dominant **on-site** interaction $U$, the entire apparatus collapses to a single line:

{{< box type="key" >}}
$$
H = -t\sum_{\langle \vb R \vb R'\rangle,\sigma} c^\dagger_{\vb R\sigma} c_{\vb R'\sigma} + U\sum_{\vb R} \hat n_{\vb R\uparrow}\,\hat n_{\vb R\downarrow} = \sum_{\vb k,\sigma}\varepsilon(\vb k)\,\hat n_{\vb k\sigma} + U\sum_{\vb R}\hat n_{\vb R\uparrow}\,\hat n_{\vb R\downarrow} , \tag{5.52}
$$
{{< /box >}}

where $\varepsilon(\vb k)$ is the Fourier transform of the hopping (the tight-binding band of [Chapter 4](../../04-noninteracting-electrons/)). This is the **single-band Hubbard model**. The two competing terms have a vivid real-space picture (Fig. 5.7): the hopping $t$ lets an electron delocalise to neighbouring sites, while the energy cost $U$ penalises **double occupancy**: two electrons (necessarily of opposite spin) sitting on the same site.

{{< fig src="fig5-7.svg" caption="**Figure 5.7:** The single-band Hubbard model in real space: hopping $t$ between neighbouring sites and an energy cost $U$ for each doubly occupied site." alt="A square grid of sites with a spin-up electron hopping to a neighbouring site (label t) and a doubly occupied site (label U)." width="540" >}}

The Hubbard model looks deceptively simple, yet in more than one dimension it is **generally unsolved**. It is nevertheless believed to contain an astonishing amount of physics: the Mott metal-insulator transition, antiferromagnetism, and (on the square lattice near half filling) strong indications of **unconventional superconductivity**. That so much should follow from one hopping parameter and one repulsion is the reason it has become the central model of correlated-electron physics, and the natural testing ground for the formalism. In the next section we solve its smallest non-trivial version exactly.
