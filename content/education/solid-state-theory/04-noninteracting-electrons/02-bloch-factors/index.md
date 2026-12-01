---
title: "The Bloch Theorem II: Bloch factors, orthonormality and completeness"
section: "4.1"
description: "Factorisation of the eigenstates into plane wave and lattice-periodic Bloch factor, the Schrödinger equation on one unit cell, and the orthonormality and completeness of Bloch functions."
minutes: 15
weight: 20
---
## 4.1.3 The Bloch theorem: factorisation of the wave function

We can now extract the oscillating phase from $\psi$. Define

$$
\begin{align}
u_{\vb k}(\vb r) \;:=\; e^{-i\vb k \cdot \vb r}\;\psi_{\vb k}(\vb r) . \tag{4.12}
\end{align}
$$

Then $u_{\vb k}(\vb r + \vb R) = e^{-i\vb k \cdot (\vb r + \vb R)}\,\psi_{\vb k}(\vb r + \vb R) = e^{-i\vb k \cdot \vb r}\,\psi_{\vb k}(\vb r) = u_{\vb k}(\vb r)$, so $u_{\vb k}$ is lattice-periodic. This proves the

{{< box type="key" title="Bloch Theorem." >}}

The eigenstates of a single electron in a lattice-periodic potential can be written as

$$
\begin{align}
\boxed{
\psi_{n\vb k}(\vb r) \;=\; \frac{1}{\sqrt{V}}\;e^{i\vb k \cdot \vb r}\;u_{n\vb k}(\vb r) ,
} \tag{4.13}
\end{align}
$$

where $\vb k$ is a wave vector from the first Brillouin zone, $n$ is the **band index**, and $u_{n\vb k}(\vb r)$ is a **lattice-periodic** function (the Bloch factor) normalised on the unit cell.

{{< /box >}}

The Bloch state (4.13) is a plane wave $e^{i\vb k \cdot \vb r}$ *modulated* by the lattice-periodic Bloch factor $u_{n\vb k}$. The quantum numbers are $\vb k$ (crystal momentum) and $n$ (band index). Unlike the phonon branch index $j$, which runs from $1$ to $dN_{\mathrm{at}}$, the band index $n$ is unbounded — the eigenstates of the periodic boundary-value problem on the unit cell form a complete, countably infinite set.

{{< fig src="fig4-1.svg" width="540" alt="Three stacked curves over a row of ion positions: a lattice-periodic function peaked at the ions, a slow cosine envelope, and their product, a fast periodic structure modulated by the slow envelope." caption=`**Figure 4.1:** Factorisation of the Bloch state $\psi_{\vb k}(\vb r) = e^{i\vb k \cdot \vb r}\,u_{\vb k}(\vb r)$ in one dimension. *Top:* the lattice-periodic Bloch factor $u_{\vb k}(\vb r)$, peaked near the ion cores (grey dots) and strictly periodic with the lattice period $a$. *Middle:* the slow plane-wave envelope $e^{i\vb k \cdot \vb r}$, with wavelength $2\pi/k \gg a$ in the long-wavelength limit considered here. *Bottom:* their product, the Bloch state $\psi_{\vb k}(\vb r)$. The fast atomic-scale structure of $u_{\vb k}$ is preserved, modulated by the slow plane-wave envelope (light dashed).` >}}

## 4.1.4 Schrödinger equation for the Bloch factors

Substituting the Bloch ansatz (4.13) into the Schrödinger equation $H\psi = \varepsilon\psi$ and using $\nabla(e^{i\vb k \cdot \vb r}\,u) = e^{i\vb k \cdot \vb r}(i\vb k + \nabla)u$, one obtains

$$
\begin{align}
\boxed{
\left[\frac{(\vb p + \hbar\vb k)^2}{2m} \;+\; V(\vb r)\right] u_{n\vb k}(\vb r) \;=\; \varepsilon_n(\vb k)\;u_{n\vb k}(\vb r) ,
} \tag{4.14}
\end{align}
$$

where $\vb p = -i\hbar\nabla$ acts only on the cell-periodic part. This is a **boundary-value problem on a single unit cell**: for each $\vb k$, one solves (4.14) subject to periodic boundary conditions. The resulting discrete eigenvalues $\varepsilon_n(\vb k)$, labelled by $n = 1,2,3,\ldots$ in order of increasing energy, define the **energy bands** (or **band structure**) of the solid.

{{< box type="insight" title="Physical momentum vs. crystal momentum." >}}

The $\hat{\vb p}$ in the explicit form (4.4) of the translation operator is the genuine momentum operator $-i\hbar\nabla$, *not* the wave vector $\vb k$ that emerged in (4.8) as the eigenvalue label of $T_{\vb R}$. Despite the suggestive identity $T_{\vb R}=e^{(i/\hbar)\vb R\cdot\hat{\vb p}}$, the quantity $\hbar\vb k$ is a **crystal momentum: a label for the irreps of the discrete translation subgroup**, defined only modulo a reciprocal lattice vector $\vb G$. By contrast, $\hat{\vb p}$ generates *continuous* translations of $\mathbb{R}^d$, has continuous spectrum, and obeys $[\hat r_i,\hat p_j]=i\hbar\delta_{ij}$.

A Bloch state $\psi_{n\vb k}(\vb r)=e^{i\vb k\cdot\vb r}u_{n\vb k}(\vb r)/\sqrt V$ is by construction an eigenstate of every $T_{\vb R}$ with eigenvalue $e^{i\vb k\cdot\vb R}$, but in general *not* an eigenstate of $\hat{\vb p}$. Indeed, the same gradient identity $\nabla(e^{i\vb k\cdot\vb r}u)=e^{i\vb k\cdot\vb r}(i\vb k+\nabla)u$ that produced the cell-Hamiltonian (4.14) also yields

$$
\begin{align}
\hat{\vb p}\,\psi_{n\vb k}(\vb r) \;=\; \frac{1}{\sqrt V}\,e^{i\vb k\cdot\vb r}\bigl(\hbar\vb k + \hat{\vb p}\bigr)u_{n\vb k}(\vb r) \;\neq\; \hbar\vb k\,\psi_{n\vb k}(\vb r), \notag
\end{align}
$$

which equals $\hbar\vb k\,\psi_{n\vb k}$ only when $u_{n\vb k}$ is constant — i.e. for free electrons. The eigenvalue $e^{i\vb k\cdot\vb R}$ on $\psi_{n\vb k}$ comes from the *full operator action* of the exponential, which shifts the argument of $\psi_{n\vb k}$ via Taylor's theorem; it does not require the state to carry a definite physical momentum.

{{< /box >}}

## 4.1.5 Orthonormality and completeness of Bloch functions

The eigenfunctions $u_{n\vb k}(\vb r)$ of the cell-Hamiltonian in (4.14) can be orthonormalised on a single unit cell,

$$
\begin{align}
\frac{1}{V_{\mathrm{uc}}}\int_{\mathrm{uc}} \mathrm{d}^3r\;u_{n\vb k}^*(\vb r)\;u_{n'\vb k}(\vb r) \;=\; \delta_{nn'} , \tag{4.15}
\end{align}
$$

where $V_{\mathrm{uc}}$ is the unit-cell volume. The factor $1/\sqrt{V}$ in the Bloch ansatz (4.13) is precisely what is needed to lift this cell-level normalisation to orthonormality of the full Bloch states on the entire crystal. To see this, partition the crystal volume into its $N$ unit cells, $V = N\,V_{\mathrm{uc}}$, and shift the integration variable inside the cell labelled by $\vb R$ via $\vb r \to \vb r + \vb R$:

$$
\begin{align}
\int_V \mathrm{d}^3r\;\psi_{n\vb k}^*(\vb r)\,\psi_{n'\vb k'}(\vb r)
\;&=\; \frac{1}{V}\sum_{\vb R}\int_{\mathrm{uc}}\mathrm{d}^3r\;
e^{-i\vb k\cdot(\vb R+\vb r)}\,u_{n\vb k}^*(\vb R+\vb r)\,
e^{i\vb k'\cdot(\vb R+\vb r)}\,u_{n'\vb k'}(\vb R+\vb r) \notag \\[3pt]
\;&=\; \underbrace{\frac{1}{N}\sum_{\vb R}e^{-i(\vb k-\vb k')\cdot\vb R}}_{=\,\delta_{\vb k\vb k'}}
\;\cdot\;
\underbrace{\frac{1}{V_{\mathrm{uc}}}\int_{\mathrm{uc}}\mathrm{d}^3r\;
e^{-i(\vb k-\vb k')\cdot\vb r}\,u_{n\vb k}^*(\vb r)\,u_{n'\vb k'}(\vb r)}_{\xrightarrow{\;\vb k=\vb k'\;}\,\delta_{nn'}} , \notag
\end{align}
$$

where lattice-periodicity $u_{n\vb k}(\vb R+\vb r) = u_{n\vb k}(\vb r)$ has been used. The lattice sum is the standard discrete Brillouin-zone delta, $N^{-1}\sum_{\vb R}e^{-i(\vb k-\vb k')\cdot\vb R} = \delta_{\vb k\vb k'}$ for $\vb k,\vb k'$ in the first Brillouin zone, which forces $\vb k = \vb k'$ and reduces the cell integral to (4.15). We obtain the **crystal orthonormality**

$$
\begin{align}
\boxed{
\int_V \mathrm{d}^3r\;\psi_{n\vb k}^*(\vb r)\;\psi_{n'\vb k'}(\vb r) \;=\; \delta_{nn'}\,\delta_{\vb k\vb k'} .
} \tag{4.16}
\end{align}
$$

For each fixed $\vb k$, the cell-Hamiltonian $H_{\vb k} = (\vb p+\hbar\vb k)^2/(2m) + V(\vb r)$ is hermitian on the space of square-integrable, lattice-periodic functions on the unit cell. Its eigenfunctions $\{u_{n\vb k}\}_{n\in\mathbb{N}}$ therefore form a **complete** orthonormal basis for that space, with the closure relation

$$
\begin{align}
\boxed{
\sum_{n} u_{n\vb k}^*(\vb r')\,u_{n\vb k}(\vb r) \;=\; V_{\mathrm{uc}}\,\delta(\vb r - \vb r')
\qquad (\vb r,\vb r' \in \mathrm{uc}) .
} \tag{4.17}
\end{align}
$$

The band index $n$ ranges over a *countably infinite* set, because the boundary-value problem (4.14) on a single unit cell has infinitely many discrete eigenvalues (the unit cell is bounded but the function space on it is infinite-dimensional). This is in marked contrast with the phonon branch index $j = 1,\dots,d\,N_{\mathrm{at}}$, which is bounded by the number of vibrational degrees of freedom per cell.

The analogy with the phonon chapter extends to the crystal momentum itself: in a finite crystal $\vb k$ takes exactly $N$ discrete values per Brillouin zone — one per unit cell — exactly as the phonon momentum $\vb q$. In the thermodynamic limit $N\to\infty$, the $\vb k$-mesh becomes dense and the band energies $\varepsilon_n(\vb k)$ may be regarded as continuous functions of $\vb k$, just as the phonon dispersions $\omega_j(\vb q)$ do.
