---
title: "The Bloch Theorem II: Bloch factors, orthonormality and completeness"
section: "4.1"
description: "Factorisation of the eigenstates into plane wave and lattice-periodic Bloch factor, the Schrödinger equation on one unit cell, and the orthonormality and completeness of Bloch functions."
minutes: 12
weight: 20
---
## 4.1.4 The Bloch theorem: factorisation of the wave function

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

The Bloch state (4.13) is a plane wave $e^{i\vb k \cdot \vb r}$ *modulated* by the lattice-periodic Bloch factor $u_{n\vb k}$. The quantum numbers are $\vb k$ (crystal momentum) and $n$ (band index).

{{< fig src="fig4-1.svg" width="540" alt="Three stacked curves over a row of ion positions: a lattice-periodic function peaked at the ions, a slow cosine envelope, and their product, a fast periodic structure modulated by the slow envelope." caption=`**Figure 4.1:** Factorisation of the Bloch state $\psi_{\vb k}(\vb r) = e^{i\vb k \cdot \vb r}\,u_{\vb k}(\vb r)$ in one dimension. *Top:* the lattice-periodic Bloch factor $u_{\vb k}(\vb r)$, peaked near the ion cores (grey dots) and strictly periodic with the lattice period $a$. *Middle:* the slow plane-wave envelope $e^{i\vb k \cdot \vb r}$, with wavelength $2\pi/k \gg a$ in the long-wavelength limit considered here. *Bottom:* their product, the Bloch state $\psi_{\vb k}(\vb r)$. The fast atomic-scale structure of $u_{\vb k}$ is preserved, modulated by the slow plane-wave envelope (light dashed).` >}}

## 4.1.5 Schrödinger equation for the Bloch factors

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

The $\hat{\vb p}$ in the explicit form (4.4) of the translation operator is the genuine momentum operator $-i\hbar\nabla$, *not* the wave vector $\vb k$ that emerged in (4.9) as the eigenvalue label of $T_{\vb R}$. Despite the suggestive identity $T_{\vb R}=e^{(i/\hbar)\vb R\cdot\hat{\vb p}}$, the quantity $\hbar\vb k$ is a **crystal momentum: a label for the irreps of the discrete translation subgroup**, defined only modulo a reciprocal lattice vector $\vb G$. By contrast, $\hat{\vb p}$ generates *continuous* translations of $\mathbb{R}^d$, has continuous spectrum, and obeys $[\hat r_i,\hat p_j]=i\hbar\delta_{ij}$.

A Bloch state $\psi_{n\vb k}(\vb r)=e^{i\vb k\cdot\vb r}u_{n\vb k}(\vb r)/\sqrt V$ is by construction an eigenstate of every $T_{\vb R}$ with eigenvalue $e^{i\vb k\cdot\vb R}$, but in general *not* an eigenstate of $\hat{\vb p}$. Indeed, the same gradient identity $\nabla(e^{i\vb k\cdot\vb r}u)=e^{i\vb k\cdot\vb r}(i\vb k+\nabla)u$ that produced the cell-Hamiltonian (4.14) also yields

$$
\begin{align}
\hat{\vb p}\,\psi_{n\vb k}(\vb r) \;=\; \frac{1}{\sqrt V}\,e^{i\vb k\cdot\vb r}\bigl(\hbar\vb k + \hat{\vb p}\bigr)u_{n\vb k}(\vb r) \;\neq\; \hbar\vb k\,\psi_{n\vb k}(\vb r), \notag
\end{align}
$$

which equals $\hbar\vb k\,\psi_{n\vb k}$ only when $u_{n\vb k}$ is constant, i.e. for free electrons. The eigenvalue $e^{i\vb k\cdot\vb R}$ on $\psi_{n\vb k}$ comes from the *full operator action* of the exponential, which shifts the argument of $\psi_{n\vb k}$ via Taylor's theorem; it does not require the state to carry a definite physical momentum.

{{< /box >}}

## 4.1.6 Orthonormality and completeness of Bloch functions

We normalise the Bloch factors on the unit cell,

$$
\begin{align}
\frac{1}{V_{\mathrm{uc}}}\int_{\mathrm{uc}} \mathrm{d}^3r\;u_{n\vb k}^*(\vb r)\;u_{n'\vb k}(\vb r) \;=\; \delta_{nn'} , \tag{4.15}
\end{align}
$$

which is possible because they are eigenfunctions of the Hermitian cell Hamiltonian in (4.14). The prefactor $1/\sqrt V$ in (4.13) then makes the Bloch states orthonormal on the crystal of volume $V = NV_{\mathrm{uc}}$. To see this, we split the integral into the $N$ unit cells and use the periodicity of the $u_{n\vb k}$:

$$
\begin{align}
\int_V \mathrm{d}^3r\;\psi_{n\vb k}^*\,\psi_{n'\vb k'}
\;=\; \underbrace{\frac{1}{N}\sum_{\vb R}e^{-i(\vb k-\vb k')\cdot\vb R}}_{=\,\delta_{\vb k\vb k'}}
\;\frac{1}{V_{\mathrm{uc}}}\int_{\mathrm{uc}}\mathrm{d}^3r\;
e^{-i(\vb k-\vb k')\cdot\vb r}\,u_{n\vb k}^*(\vb r)\,u_{n'\vb k'}(\vb r) , \notag
\end{align}
$$

so that

$$
\begin{align}
\boxed{
\int_V \mathrm{d}^3r\;\psi_{n\vb k}^*(\vb r)\;\psi_{n'\vb k'}(\vb r) \;=\; \delta_{nn'}\,\delta_{\vb k\vb k'} .
} \tag{4.16}
\end{align}
$$

The Bloch states are the eigenstates of the Hermitian Hamiltonian (4.1) on the crystal with periodic boundary conditions. They therefore form a complete set,

$$
\begin{align}
\boxed{
\sum_{n,\vb k} \psi_{n\vb k}(\vb r)\,\psi_{n\vb k}^*(\vb r') \;=\; \delta(\vb r - \vb r') .
} \tag{4.17}
\end{align}
$$
