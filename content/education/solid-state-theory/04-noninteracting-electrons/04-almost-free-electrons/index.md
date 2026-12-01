---
title: "Almost Free Electrons"
section: "4.2"
description: "Free-electron bands folded into the Brillouin zone, perturbation theory in a weak periodic potential, and the band gaps that open at the zone boundary."
minutes: 20
weight: 40
---
In this section we treat the periodic potential $V(\vb r)$ as a small perturbation. This is the **nearly-free-electron** (or **almost-free-electron**) approximation. While this may seem unrealistic — the atomic potentials are not weak — the approach is remarkably successful in describing many metals and semiconductors, because the true effective potential seen by conduction electrons (after screening and orthogonalisation effects) is often indeed quite shallow. More importantly, the nearly-free-electron picture gives the most transparent explanation for the origin of **energy gaps**.

## 4.2.1 Free-electron bands in the Brillouin zone

Setting $V = 0$ in (4.21) gives the free-electron energies

$$
\begin{align}
\varepsilon^{(0)}_{\vb k - \vb G} \;=\; \frac{\hbar^2|\vb k - \vb G|^2}{2m} , \tag{4.23}
\end{align}
$$

with Bloch functions that are pure plane waves: $\psi_{\vb k}^{(0)}(\vb r) = e^{i(\vb k - \vb G)\cdot\vb r}/\sqrt{V}$. Even without a potential, we can *fold* the free-electron parabola into the first Brillouin zone by labelling each state with $\vb k \in \mathrm{1st\;BZ}$ and a reciprocal lattice vector $\vb G$. Different choices of $\vb G$ give different **bands**:

$$
\begin{align}
\varepsilon_n^{(0)}(\vb k) \;=\; \frac{\hbar^2|\vb k - \vb G_n|^2}{2m} , \tag{4.24}
\end{align}
$$

where $n \leftrightarrow \vb G_n$ is the band index. In one dimension with lattice constant $a$, the reciprocal lattice vectors are $G_n = 2\pi n/a$ ($n \in \mathbb{Z}$), and the free-electron bands form a family of shifted parabolas when plotted against $k \in [-\pi/a,\,\pi/a]$.

## 4.2.2 Non-degenerate perturbation theory

We now switch on a weak periodic potential. Without loss of generality we choose the potential zero so that its spatial average vanishes: $V_{\vb G = \vb 0} = 0$. The Fourier-space Schrödinger equation (4.21) for the band $\vb G_0$ reads

$$
\begin{align}
\Bigl(\varepsilon^{(0)}_{\vb k - \vb G_0} - \varepsilon\Bigr)\,c_{\vb k - \vb G_0}
\;+\; \sum_{\vb G \neq \vb G_0} V_{\vb G_0 - \vb G}\;c_{\vb k - \vb G} \;=\; 0 . \tag{4.25}
\end{align}
$$

As long as the band $\vb G_0$ is well separated in energy from all other bands, i.e. $|\varepsilon^{(0)}_{\vb k - \vb G_0} - \varepsilon^{(0)}_{\vb k - \vb G}| \gg |V_{\vb G_0 - \vb G}|$ for all $\vb G \neq \vb G_0$, standard Rayleigh–Schrödinger perturbation theory gives the energy to second order:

$$
\begin{align}
\varepsilon_n(\vb k) \;\approx\; \varepsilon^{(0)}_{\vb k - \vb G_0}
\;+\; \sum_{\vb G \neq \vb G_0} \frac{|V_{\vb G_0 - \vb G}|^2}{\varepsilon^{(0)}_{\vb k - \vb G_0} - \varepsilon^{(0)}_{\vb k - \vb G}} . \tag{4.26}
\end{align}
$$

Away from band crossings, the periodic potential produces only small, order-$V^2$, corrections to the free-electron dispersion. This explains why simple metals like Na or Al behave nearly like free-electron systems.

## 4.2.3 Degenerate case: band gaps at the zone boundary

The non-degenerate formula (4.26) breaks down wherever two free-electron bands become degenerate: $\varepsilon^{(0)}_{\vb k - \vb G_0} = \varepsilon^{(0)}_{\vb k - \vb G_1}$. This happens precisely at the **Brillouin zone boundary**. At the degeneracy point we must diagonalise the $2 \times 2$ submatrix

$$
\begin{align}
\begin{pmatrix}
\varepsilon^{(0)}_{\vb k - \vb G_0} & V_{\vb G_0 - \vb G_1} \\[4pt]
V_{\vb G_1 - \vb G_0} & \varepsilon^{(0)}_{\vb k - \vb G_1}
\end{pmatrix}
\begin{pmatrix} c_{\vb k - \vb G_0} \\ c_{\vb k - \vb G_1} \end{pmatrix}
\;=\; \varepsilon
\begin{pmatrix} c_{\vb k - \vb G_0} \\ c_{\vb k - \vb G_1} \end{pmatrix} . \tag{4.27}
\end{align}
$$

At the exact degeneracy point ($\varepsilon^{(0)}_{\vb k - \vb G_0} = \varepsilon^{(0)}_{\vb k - \vb G_1} \equiv \bar\varepsilon$), the eigenvalues are

$$
\begin{align}
\varepsilon^{\pm} \;=\; \bar\varepsilon \;\pm\; |V_{\vb G_0 - \vb G_1}| . \tag{4.28}
\end{align}
$$

The degeneracy is lifted, and an **energy gap** of magnitude

$$
\begin{align}
\boxed{
\Delta E \;=\; 2\,|V_{\vb G_0 - \vb G_1}|
} \tag{4.29}
\end{align}
$$

opens at the zone boundary. The gap is directly proportional to the Fourier component of the periodic potential at the relevant reciprocal lattice vector. This is the central result of the nearly-free-electron picture: **the periodic potential opens gaps wherever free-electron bands cross**, turning continuous free-electron spectra into a band structure with allowed energy bands separated by forbidden gaps.

## 4.2.4 Illustration in one dimension

Consider a 1D lattice with lattice constant $a$. The reciprocal lattice vectors are $G_n = 2\pi n/a$, and the first Brillouin zone is $k \in [-\pi/a,\,\pi/a]$. The free-electron bands, folded into the first BZ, are

$$
\begin{align}
\varepsilon_n^{(0)}(k) \;=\; \frac{\hbar^2}{2m}\Bigl(k - \tfrac{2\pi n}{a}\Bigr)^2 . \tag{4.30}
\end{align}
$$

Bands $n = 0$ and $n = -1$ cross at $k = -\pi/a$; bands $n = 0$ and $n = 1$ cross at $k = +\pi/a$. At these zone-boundary points the nearly-free-electron treatment gives eigenvalues

$$
\begin{align}
\varepsilon^{\pm}\Bigl(\pm\frac{\pi}{a}\Bigr) \;=\; \frac{\hbar^2\pi^2}{2m a^2} \;\pm\; |V_{2\pi/a}| , \tag{4.31}
\end{align}
$$

and the band structure develops the characteristic **avoided crossing** at $k = \pm\pi/a$, with a gap of $2|V_{2\pi/a}|$ opening between the first and second bands.

{{< fig src="fig4-3.svg" width="400" alt="Energy against k between minus pi over a and pi over a: dashed folded free-electron parabolas, a solid lower band and a solid upper band separated by a gap 2|V_G| at the zone boundary." caption=`**Figure 4.3:** Nearly-free-electron band structure in one dimension (reduced zone scheme). Dashed lines: free-electron parabolas folded into the first Brillouin zone. Solid lines: bands in the presence of a weak periodic potential. An energy gap $2|V_G|$ opens at the zone boundary $k = \pm\pi/a$.` >}}

{{< box type="insight" >}}

The opening of band gaps has a simple physical interpretation. At the zone boundary $k = \pi/a$, the two degenerate free-electron states $e^{i\pi x/a}$ and $e^{-i\pi x/a}$ (which differ by a reciprocal lattice vector) hybridise into the standing waves $\psi_+ \propto \cos(\pi x/a)$ and $\psi_- \propto \sin(\pi x/a)$. The charge density $|\psi_+|^2$ has its maxima at the ion positions (low potential energy), while $|\psi_-|^2$ has nodes there (high potential energy). This energy splitting is the band gap. The situation is entirely analogous to the symmetric/antisymmetric splitting in the double-well problem of quantum mechanics.

{{< /box >}}
