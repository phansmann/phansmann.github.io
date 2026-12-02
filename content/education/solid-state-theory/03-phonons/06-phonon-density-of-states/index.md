---
title: "Phonon Density of States"
section: "3.5"
description: "Definition and normalisation of the phonon density of states, its surface-integral form, Van Hove singularities, the Debye and Einstein model densities, and the monatomic chain."
minutes: 25
weight: 60
---
The dispersion relations $\omega_j(\vb q)$ contain the full spectral information of the phonon system, but for many purposes this is more than one needs. The **phonon density of states** $n(\omega)$ counts the vibrational modes per frequency interval, irrespective of their wavevector or branch. We normalise it per mode:

$$
\begin{align}
\boxed{
n(\omega) \;=\; \frac{1}{dN_{\mathrm{at}}N}\sum_{j=1}^{dN_{\mathrm{at}}}\sum_{\vb q} \delta\bigl(\omega - \omega_j(\vb q)\bigr) ,
\qquad
\int_0^{\infty}\!\dd\omega\;n(\omega) \;=\; 1 .
} \tag{3.42}
\end{align}
$$

The main virtue of the density of states is that it reduces $d$-dimensional wavevector sums to one-dimensional frequency integrals:

$$
\begin{align}
\sum_{j,\vb q} f\bigl(\omega_j(\vb q)\bigr) \;=\; dN_{\mathrm{at}}N\int_0^{\infty}\!\dd\omega\;n(\omega)\,f(\omega) . \tag{3.43}
\end{align}
$$

We will use this for the thermodynamics in [Section 3.6](../07-thermodynamics/).

### Surface-integral representation

In the thermodynamic limit, the wavevector sum becomes an integral, and the density of states can be expressed as a **surface integral** over the iso-frequency surfaces $S_j(\omega) = \{\vb q : \omega_j(\vb q) = \omega\}$:

$$
\begin{align}
n(\omega) \;=\; \frac{1}{dN_{\mathrm{at}}}\sum_j \frac{V_{\mathrm{uc}}}{(2\pi)^d}\int_{S_j(\omega)} \frac{\dd S}{|\nabla_{\vb q}\,\omega_j(\vb q)|} , \tag{3.44}
\end{align}
$$

where $V_{\mathrm{uc}}$ is the unit-cell volume and $\dd S$ is a surface element. This formula follows directly from converting the $\delta$-function in (3.42) to an integral over a thin shell between the surfaces $\omega$ and $\omega + \dd\omega$ and using $\dd q_\perp = \dd\omega / |\nabla_{\vb q}\omega_j|$.

{{< fig src="fig3-6.svg" width="460" alt="Five iso-frequency contours in the square Brillouin zone: four closed curves around the centre and, for the highest frequency, four arcs around the zone corners" caption=`**Figure 3.6:** Iso-frequency contours $\omega_s(\vb q) = \omega$ in the first Brillouin zone of a square lattice with dispersion $\omega(\vb q) = \sqrt{2 - \cos(q_x a) - \cos(q_y a)}$. Each contour corresponds to a distinct frequency $\omega_0 < \omega_1 < \omega_2 < \omega_3 < \omega_4$. For $\omega < \omega_{\mathrm{saddle}} = \sqrt{2}$ (here $\omega_0,\dots,\omega_3$) the contours close around the BZ centre $\vb q = \vb 0$. For $\omega > \omega_{\mathrm{saddle}}$ (here $\omega_4$) the topology changes and the iso-frequency contour splits into four pieces enclosing the equivalent BZ corners. The change of topology at $\omega_{\mathrm{saddle}}$ is the geometric origin of the (logarithmic) Van Hove singularity in two dimensions.` >}}

### Van Hove singularities

The integrand in (3.44) diverges wherever the group velocity vanishes, $\nabla_{\vb q}\,\omega_j(\vb q) = 0$. Near such a **critical point** $\vb q_c$ the dispersion is fixed by the **Hessian** $H_{\alpha\beta} = \partial^2\omega_j/\partial q_\alpha\,\partial q_\beta$ at $\vb q_c$. In the principal axes of $H$ (eigenvalues $h_\alpha$),

$$
\begin{align}
\omega_j(\vb q) \;\approx\; \omega_c \;+\; \frac{1}{2}\sum_{\alpha=1}^{d} h_\alpha\,(\delta q_\alpha)^2 , \tag{3.45}
\end{align}
$$

and the number of negative $h_\alpha$ classifies the critical point. In $d = 3$ the four types are called $M_0$ (minimum), $M_1$ and $M_2$ (saddle points with one or two negative $h_\alpha$) and $M_3$ (maximum). They produce **Van Hove singularities** in $n(\omega)$, whose form depends only on the dimension and the type:

- In $d = 1$: inverse-square-root divergence $n(\omega) \propto 1/\sqrt{|\omega - \omega_c|}$ at each band edge.

- In $d = 2$: step at minima and maxima, logarithmic divergence $n(\omega) \propto -\ln|\omega - \omega_c|$ at saddle points.

- In $d = 3$: $n(\omega) \propto \sqrt{\omega - \omega_c}$ above an $M_0$ and $n(\omega) \propto \sqrt{\omega_c - \omega}$ below an $M_3$. At $M_1$ and $M_2$ the density of states stays finite, but its slope diverges on one side of $\omega_c$ (a kink).

### Two model densities of states: Debye and Einstein

Two simple models of $n(\omega)$ will be useful for the thermodynamics. The **Debye model** (1912) keeps only the long-wavelength form of the acoustic branches. It assumes the linear dispersion $\omega = \bar c_s\,|\vb q|$ for all three branches ($d=3$, $N_{\mathrm{at}}=1$) and replaces the Brillouin zone by a sphere of the same volume. Its radius $q_D$ follows from $Vq_D^3/(6\pi^2) = N$ (one wavevector per unit cell). The number of modes below $\omega$ then grows as $\omega^3$ up to the **Debye frequency** $\omega_D = \bar c_s q_D$, so that

$$
\begin{align}
n_D(\omega) \;=\; \frac{3\,\omega^2}{\omega_D^3} \quad (0 \leq \omega \leq \omega_D) ,
\qquad
q_D \;=\; \left(6\pi^2\,\frac{N}{V}\right)^{\!1/3} ,
\qquad
\Theta_D \;=\; \frac{\hbar\omega_D}{k_B} , \tag{3.46}
\end{align}
$$

and $n_D = 0$ above $\omega_D$. $\Theta_D$ is the **Debye temperature**. The $\omega^2$ rise is not an artefact of the model: every three-dimensional crystal has it at low frequencies, from the linear acoustic dispersion near $\Gamma$. The **Einstein model** (1906) gives all modes the same frequency $\omega_0$,

$$
\begin{align}
n_E(\omega) \;=\; \delta(\omega - \omega_0) ,
\qquad \Theta_E = \frac{\hbar\omega_0}{k_B} , \tag{3.47}
\end{align}
$$

with the **Einstein temperature** $\Theta_E$. It is the extreme idealisation of a flat optical branch, which produces a sharp peak in the density of states.

### Example: 1D monatomic chain

For the monatomic chain with nearest-neighbour coupling (dispersion $\omega(q) = \omega_m\,|\!\sin(qa/2)|$, $\omega_m = 2\sqrt{K/M}$), the density of states can be computed analytically. Since the “surface” in 1D consists of isolated points and $|\dd\omega/\dd q| = \frac{1}{2}\omega_m\,a\,|\!\cos(qa/2)|$, one obtains

$$
\begin{align}
n_{1\mathrm{D}}(\omega) \;=\; \frac{2}{\pi}\,\frac{1}{\sqrt{\omega_m^2 - \omega^2}}
\qquad \text{for } 0 \leq \omega < \omega_m , \tag{3.48}
\end{align}
$$

with the characteristic inverse-square-root Van Hove singularity at the band edge $\omega = \omega_m$.

{{< fig src="fig3-7.svg" width="600" alt="Left: density of states of the chain, flat at low frequency and diverging at the maximum frequency. Right: Debye density of states, a parabola cut off at the Debye frequency" caption=`**Figure 3.7:** Left: phonon density of states for the 1D monatomic chain, showing the inverse-square-root Van Hove singularity at the maximum frequency $\omega_m$. Right: Debye density of states in 3D, a smooth $\omega^2$ parabola truncated at the Debye cutoff frequency $\omega_D$.` >}}

### Realistic densities of states

The phonon density of states of real materials (obtained from neutron-scattering experiments or *ab initio* lattice-dynamics calculations) shows a rich structure of Van Hove peaks reflecting the detailed topology of the dispersion surfaces. Nevertheless, two generic features are always present: (i) $n(\omega) \propto \omega^{d-1}$ at low frequencies (from the acoustic branches near $\Gamma$), and (ii) $n(\omega) = 0$ above the maximum phonon frequency. Between these limits, the density of states serves as a fingerprint of the material's lattice dynamics and enters the calculation of thermodynamic quantities, neutron scattering cross-sections, infrared and Raman spectra, and the electron-phonon coupling strength (cf. the Eliashberg function in the theory of superconductivity).
