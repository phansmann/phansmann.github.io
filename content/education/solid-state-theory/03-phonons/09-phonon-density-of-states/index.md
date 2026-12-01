---
title: "Phonon Spectra of the Simple Cubic Lattice III: the phonon density of states"
section: "3.5"
description: "Definition and normalisation of the phonon density of states, its surface-integral form, Van Hove singularities, and the densities of states of the Debye model, the Einstein model and the monatomic chain."
minutes: 25
weight: 90
---
## 3.5.2 Phonon density of states

The dispersion relations $\omega_j(\vb q)$ contain the full spectral information of the phonon system, but for many purposes this is more than one needs. The **phonon density of states** $n(\omega)$ captures how many vibrational modes exist at each frequency, irrespective of their wavevector or polarisation:

$$
\begin{align}
\boxed{
n(\omega) \;=\; \frac{1}{N}\sum_{j=1}^{dN_{\mathrm{at}}}\sum_{\vb q} \delta\bigl(\omega - \omega_j(\vb q)\bigr) .
} \tag{3.75}
\end{align}
$$

Here the sum runs over all branches $j$ and all $N$ allowed wavevectors in the first Brillouin zone. The density of states is normalised so that

$$
\begin{align}
\int_0^{\infty}\!\dd\omega\;n(\omega) \;=\; d\,N_{\mathrm{at}} , \tag{3.76}
\end{align}
$$

i.e. to the total number of phonon branches (degrees of freedom per unit cell).

The main virtue of the density of states is that it reduces $d$-dimensional wavevector integrals to one-dimensional frequency integrals. Any quantity of the form $A = (1/N)\sum_{j,\vb q} f(\omega_j(\vb q))$ can be rewritten as

$$
\begin{align}
A \;=\; \int_0^{\infty}\!\dd\omega\;n(\omega)\;f(\omega) . \tag{3.77}
\end{align}
$$

For example, the internal energy (3.33) and specific heat are obtained by choosing $f(\omega) = \hbar\omega\,[\bar n(\omega) + \tfrac{1}{2}]$ and its temperature derivative, respectively.

### Surface-integral representation

In the thermodynamic limit, the wavevector sum becomes an integral, and the density of states can be expressed as a **surface integral** over the iso-frequency surface $S_j(\omega) = \{\vb q : \omega_j(\vb q) = \omega\}$:

$$
\begin{align}
n(\omega) \;=\; \sum_j \frac{V_{\mathrm{uc}}}{(2\pi)^d}\int_{S_j(\omega)} \frac{\dd S}{|\nabla_{\vb q}\,\omega_j(\vb q)|} , \tag{3.78}
\end{align}
$$

where $V_{\mathrm{uc}}$ is the unit-cell volume and $\dd S$ is a surface element. This formula follows directly from converting the $\delta$-function in (3.75) to an integral over a thin shell between the surfaces $\omega$ and $\omega + \dd\omega$ and using $\dd q_\perp = \dd\omega / |\nabla_{\vb q}\omega_j|$.

{{< fig src="fig3-8.svg" width="460" alt="Five iso-frequency contours in the square Brillouin zone: four closed curves around the centre and, for the highest frequency, four arcs around the zone corners" caption=`**Figure 3.8:** Iso-frequency contours $\omega_s(\vb q) = \omega$ in the first Brillouin zone of a two-dimensional simple cubic lattice with dispersion $\omega(\vb q) = \sqrt{2 - \cos(q_x a) - \cos(q_y a)}$. Each contour corresponds to a distinct frequency $\omega_0 < \omega_1 < \omega_2 < \omega_3 < \omega_4$. For $\omega < \omega_{\mathrm{saddle}} = \sqrt{2}$ (here $\omega_0,\dots,\omega_3$) the contours close around the BZ centre $\vb q = \vb 0$. For $\omega > \omega_{\mathrm{saddle}}$ (here $\omega_4$) the topology changes and the iso-frequency contour splits into four pieces enclosing the equivalent BZ corners. The change of topology at $\omega_{\mathrm{saddle}}$ is the geometric origin of the (logarithmic) Van Hove singularity in two dimensions.` >}}

### Van Hove singularities

The integrand in (3.78) diverges wherever the group velocity vanishes: $\nabla_{\vb q}\,\omega_j(\vb q) = 0$. These **critical points** (band-edge minima, maxima, and saddle points) produce singularities in the density of states called **Van Hove singularities**. Their character depends on the spatial dimension and the type of critical point:

- In $d = 1$: inverse-square-root divergence $n(\omega) \propto 1/\sqrt{|\omega - \omega_c|}$ at each band edge.

- In $d = 2$: logarithmic divergence $n(\omega) \propto -\ln|\omega - \omega_c|$ at saddle points; step discontinuity at band edges.

- In $d = 3$: square-root onset/cutoff $n(\omega) \propto \sqrt{|\omega - \omega_c|}$ at minima/maxima; kink $n(\omega) \sim C \mp \sqrt{|\omega - \omega_c|}$ at saddle points (the sign depending on whether the critical point is a saddle of type 1 or 2).

To classify the singularities in 3D, one expands the dispersion around a critical point $\vb q_c$ as

$$
\begin{align}
\omega(\vb q) \;\approx\; \omega_c \;+\; \frac{1}{2}\sum_{\alpha} \varepsilon_\alpha\,(\delta q_\alpha)^2 , \tag{3.79}
\end{align}
$$

where $\varepsilon_\alpha$ are the principal curvatures (obtained by diagonalising the Hessian[^1]). If all three $\varepsilon_\alpha$ are positive, $\omega_c$ is a minimum and $n(\omega) \propto \sqrt{\omega - \omega_c}$ for $\omega > \omega_c$. If all three are negative, it is a maximum with $n(\omega) \propto \sqrt{\omega_c - \omega}$ for $\omega < \omega_c$. At saddle points (mixed signs), $n(\omega)$ shows the characteristic kink rather than a divergence in 3D.

{{< sim name="hamiltonian-builder" widget="true" caption="Iso-energy lines and density of states of a tight-binding band, the electronic twin of Fig. 3.8 (electrons follow in Chapter 4). Select the square lattice with a nearest-neighbour hopping $t_1 < 0$: the band $\varepsilon(\vb k) = 2t_1(\cos k_x a + \cos k_y a)$ equals $2\abs{t_1}\,\omega^2(\vb k) - 4\abs{t_1}$ with the dispersion $\omega(\vb q)$ of Fig. 3.8, so the Fermi line at the chemical potential $\mu$ is an iso-frequency contour. Move $\mu$ through the band centre $\mu = 0$, which corresponds to $\omega_{\mathrm{saddle}} = \sqrt 2$: the contour changes its topology and the density of states shows the logarithmic Van Hove singularity. The widget counts states per energy, that is per $\omega^2$. The saddle point and the maximum appear in the same way in $n(\omega)$, the band bottom does not, because $n(\omega) = 2\omega\,\tilde n(\omega^2)$ vanishes linearly at $\omega = 0$ in two dimensions." >}}

### Density of states of the Debye and Einstein models

The Debye model ($\omega = \bar c_s\,|\vb q|$ with a spherical cutoff at $q_D$) gives a smooth, power-law density of states. In $d = 3$, with three acoustic branches:

$$
\begin{align}
n_D(\omega) \;=\; \frac{9\,\omega^2}{\omega_D^3} \qquad \text{for } 0 \leq \omega \leq \omega_D , \tag{3.80}
\end{align}
$$

where $\omega_D = \bar c_s\,q_D = k_B\Theta_D/\hbar$ is the Debye frequency and the normalisation $\int_0^{\omega_D}n_D(\omega)\,\dd\omega = 3$ (three acoustic branches) is easily verified. The $\omega^2$ behaviour at low frequencies is a direct consequence of the linear dispersion and is shared by any realistic 3D phonon spectrum.

The Einstein model ($\omega_j(\vb q) = \omega_0$ for all $j$ and $\vb q$) gives simply

$$
\begin{align}
n_E(\omega) \;=\; d\,N_{\mathrm{at}}\;\delta(\omega - \omega_0) , \tag{3.81}
\end{align}
$$

a single $\delta$-peak at the Einstein frequency. This is of course an extreme idealisation, but it captures the fact that narrow optical branches produce sharp peaks in the density of states.

### Example: 1D monatomic chain

For the monatomic chain with nearest-neighbour coupling (dispersion $\omega(q) = \omega_m\,|\!\sin(qa/2)|$, $\omega_m = 2\sqrt{K/M}$), the density of states can be computed analytically. Since the “surface” in 1D consists of isolated points and $|\dd\omega/\dd q| = \frac{1}{2}\omega_m\,a\,|\!\cos(qa/2)|$, one obtains

$$
\begin{align}
n_{1\mathrm{D}}(\omega) \;=\; \frac{2}{\pi}\,\frac{1}{\sqrt{\omega_m^2 - \omega^2}}
\qquad \text{for } 0 \leq \omega < \omega_m , \tag{3.82}
\end{align}
$$

with the characteristic inverse-square-root Van Hove singularity at the band edge $\omega = \omega_m$.

{{< fig src="fig3-9.svg" width="600" alt="Left: density of states of the chain, flat at low frequency and diverging at the maximum frequency. Right: Debye density of states, a parabola cut off at the Debye frequency" caption=`**Figure 3.9:** Left: phonon density of states for the 1D monatomic chain, showing the inverse-square-root Van Hove singularity at the maximum frequency $\omega_m$. Right: Debye density of states in 3D, a smooth $\omega^2$ parabola truncated at the Debye cutoff frequency $\omega_D$.` >}}

### Realistic densities of states

The phonon density of states of real materials (obtained from neutron-scattering experiments or *ab initio* lattice-dynamics calculations) shows a rich structure of Van Hove peaks reflecting the detailed topology of the dispersion surfaces. Nevertheless, two generic features are always present: (i) $n(\omega) \propto \omega^{d-1}$ at low frequencies (from the acoustic branches near $\Gamma$), and (ii) $n(\omega) = 0$ above the maximum phonon frequency. Between these limits, the density of states serves as a fingerprint of the material's lattice dynamics and enters the calculation of thermodynamic quantities, neutron scattering cross-sections, infrared and Raman spectra, and the electron-phonon coupling strength (cf. the Eliashberg function in the theory of superconductivity).

[^1]: The **Hessian** of a smooth scalar function $f(\vb q)$ is the symmetric matrix of its second partial derivatives, $H_{\alpha\beta}(\vb q) = \dfrac{\partial^2 f}{\partial q_\alpha\,\partial q_\beta}$. At a critical point ($\nabla f = 0$, here $\vb q_c$), the leading behaviour of $f$ is fully determined by $H$: a Taylor expansion gives $f(\vb q) \approx f(\vb q_c) + \tfrac{1}{2}\,\delta\vb q^{\mathsf T}\,H(\vb q_c)\,\delta\vb q$. Because $H$ is real symmetric, it can be diagonalised by an orthogonal transformation; its eigenvalues $\varepsilon_\alpha$ are the **principal curvatures** along the corresponding eigenvectors (**principal axes**). The signs of the $\varepsilon_\alpha$ classify the critical point: all positive $\Rightarrow$ minimum, all negative $\Rightarrow$ maximum, mixed signs $\Rightarrow$ saddle point. This is the multivariate generalisation of the second-derivative test from one-variable calculus.
