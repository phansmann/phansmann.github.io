---
title: "Electronic Density of States and Fermi Surface"
section: "4.6"
description: "The electronic density of states, its band-edge and van Hove singularities, and the Fermi surface, with an interactive tight-binding model to explore them."
minutes: 20
weight: 80
---
The band structure $\varepsilon_n(\vb k)$ contains the full information about the single-particle spectrum, but for many purposes this is more information than needed. Two derived quantities, the density of states and the Fermi surface, turn out to be central for thermodynamics, transport, and spectroscopy.

## 4.6.1 Electronic density of states

The **electronic density of states** (DOS) $\rho(E)$ counts the number of single-particle states per unit energy per unit cell:

$$
\begin{align}
\boxed{
\rho(E) \;=\; \frac{1}{N}\sum_{n,\vb k,\sigma} \delta\bigl(E - \varepsilon_n(\vb k)\bigr)
\;=\; 2\sum_n \frac{1}{N}\sum_{\vb k} \delta\bigl(E - \varepsilon_n(\vb k)\bigr) ,
} \tag{4.62}
\end{align}
$$

where the factor of 2 accounts for spin degeneracy. In the thermodynamic limit, the $\vb k$-sum becomes an integral:

$$
\begin{align}
\rho(E) \;=\; 2\sum_n \frac{V_{\mathrm{uc}}}{(2\pi)^d}\int_{\mathrm{BZ}} \mathrm{d}^dk\;\delta\bigl(E - \varepsilon_n(\vb k)\bigr) . \tag{4.63}
\end{align}
$$

The Fermi energy is then determined by the particle-number condition:

$$
\begin{align}
Z_e' \;=\; \int_{-\infty}^{E_F} \mathrm{d}E\;\rho(E) , \tag{4.64}
\end{align}
$$

where $Z_e'$ is the number of valence electrons per unit cell.

## 4.6.2 Band-edge singularities

Close to a band edge where $\varepsilon_n(\vb k) \approx E_c + \hbar^2 k^2/(2m^*)$ (parabolic approximation), the density of states takes a characteristic form that depends on the spatial dimension $d$:

$$
\begin{align}
\rho_n(E) \;\propto\;
\begin{cases}
(E - E_c)^{-1/2} & d = 1 \\[4pt]
\Theta(E - E_c) & d = 2 \\[4pt]
(E - E_c)^{1/2} & d = 3
\end{cases}
\qquad (E \geq E_c) . \tag{4.65}
\end{align}
$$

In three dimensions, the DOS rises as a square root above the band edge, the same behaviour as for free electrons. In one dimension, there is an *inverse* square-root divergence, characteristic of the van Hove singularity at the band edge of 1D systems.

## 4.6.3 Van Hove singularities

More generally, the density of states can be rewritten as a surface integral over surfaces of constant energy $S_n(E) = \{\vb k : \varepsilon_n(\vb k) = E\}$:

$$
\begin{align}
\rho_n(E) \;=\; \frac{2\,V_{\mathrm{uc}}}{(2\pi)^d}\int_{S_n(E)} \frac{\mathrm{d}S}{|\nabla_{\vb k}\,\varepsilon_n(\vb k)|} . \tag{4.66}
\end{align}
$$

The integrand diverges wherever $\nabla_{\vb k}\,\varepsilon_n(\vb k) = 0$, i.e. at **critical points** (extrema or saddle points) of the dispersion. The resulting singularities in $\rho(E)$ are called **Van Hove singularities**. In 3D, band-edge minima/maxima produce square-root onsets/cut-offs, while saddle points produce square-root kinks (the DOS stays finite, its derivative diverges). In 2D, saddle points give logarithmic divergences and band edges produce step discontinuities.

As an example, the 1D tight-binding density of states for $\varepsilon(k) = -2t\cos(ka)$ is

$$
\begin{align}
\rho_{\mathrm{1D}}(E) \;=\; \frac{2}{\pi}\,\frac{1}{\sqrt{4t^2 - E^2}}
\qquad \text{for } |E| < 2|t| , \tag{4.67}
\end{align}
$$

(including the factor 2 for spin, as in (4.62)), with inverse-square-root van Hove singularities at the band edges $E = \pm 2|t|$.

## 4.6.4 The Fermi surface

In a metal, the surface in $\vb k$-space that separates occupied from unoccupied states at $T = 0$ is the **Fermi surface**:

$$
\begin{align}
\boxed{
S_F \;=\; \bigl\{\vb k \in \mathrm{BZ} :\; \varepsilon_n(\vb k) = E_F \text{ for some } n\bigr\} .
} \tag{4.68}
\end{align}
$$

The geometry of the Fermi surface encodes essentially all low-energy physics of the metal: transport coefficients, specific heat, magnetic susceptibility, superconducting pairing, and many other properties are determined by the states near $S_F$.

For free electrons, the Fermi surface is simply a sphere of radius $k_F = (3\pi^2 n_e)^{1/3}$ (in 3D), where $n_e$ is the electron density. In the presence of a lattice potential, the Fermi surface is deformed by the band structure and can develop a highly complex topology, especially when it approaches or intersects Brillouin zone boundaries. The 2D tight-binding band on a square lattice provides a nice illustration: at low filling the Fermi surface is approximately circular (free-electron-like), but at half filling ($E_F = 0$) it becomes a perfect square rotated by 45${}^\circ$. Its flat, parallel segments are all connected by one and the same wavevector $\vb Q = (\pi/a,\pi/a)$, a property known as **Fermi surface nesting** that plays a key role in magnetic and charge-density-wave instabilities.

{{< sim name="hamiltonian-builder" widget="true" caption=`Band structure, density of states and Fermi surface of a tight-binding model with one $s$ orbital per site. It opens on the square lattice with nearest-neighbour hopping. At filling $n = 1$ (half filling, $E_F = 0$) the Fermi surface is the square rotated by 45° of Sec. 4.6.4, and the density of states shows the logarithmic van Hove peak of the saddle points at $(\pi/a, 0)$ and $(0, \pi/a)$ (Problem 4.3). At low filling the Fermi surface becomes nearly circular. The chain shows the inverse square-root singularities of Eq. (4.67) at the band edges, the simple cubic lattice the square-root onset of Sec. 4.6.2. Conventions: the widget uses $\varepsilon(\vb k) = \sum_{\vb R} t(\vb R)\,e^{i\vb k\cdot\vb R}$ as in Eqs. (4.56) and (4.57), with $t_1 < 0$ for $s$ orbitals and energies in units of $\abs{t_1}$. Eq. (4.67) and Problem 4.3 write the same band as $-2t\cos(ka)$ with $t > 0$, so the default $t_1 = -1$ of the widget is $t = 1$ there. The density of states of the widget is per spin and unit cell, half of $\rho(E)$ in Eq. (4.62), which counts both spins.` >}}

A useful representation for visualising the Fermi surface is the **spectral function**

$$
\begin{align}
A(\vb k, E) \;=\; -\frac{1}{\pi}\operatorname{Im}\sum_n \frac{1}{E - \varepsilon_n(\vb k) + i\eta}
\;=\; \sum_n \delta\bigl(E - \varepsilon_n(\vb k)\bigr) , \tag{4.69}
\end{align}
$$

evaluated at $E = E_F$: the Fermi surface is the locus of $\vb k$-points where $A(\vb k, E_F)$ is sharply peaked.
