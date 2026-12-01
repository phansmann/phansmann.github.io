---
title: "Thermodynamics of Lattice Vibrations I: internal energy and limiting cases"
section: "3.4"
description: "The specific heat, Bose-Einstein statistics of phonons, the internal energy, the Dulong-Petit law at high temperatures and the T³ law at low temperatures."
minutes: 20
weight: 50
---
Let's relate our theory to something actually measurable in an experimental lab: The specific heat is an important thermodynamic quantity that is largely determined by thermally active phonons in solids. A valid theory of phonons should therefore correctly describe the experimentally observed behaviour of the specific heat. The **specific heat at constant volume** (per unit volume) is related to the internal energy $E$ via

$$
\begin{align}
C_V \;=\; \frac{1}{V}\left(\frac{\partial E}{\partial T}\right)_{\!V} ,
\qquad E \;=\; \langle \hat H_h \rangle , \tag{3.42}
\end{align}
$$

where the internal energy is the thermal expectation value of the harmonic Hamiltonian (3.31).

## 3.4.1 Bose-Einstein statistics and the internal energy

Since the phonon Hamiltonian (3.31) describes a system of **decoupled harmonic oscillators** (non-interacting bosons), the statistical treatment is analogous to that of a photon gas (cavity radiation). The occupation probability for state $n$ of a single oscillator with frequency $\omega$ at temperature $T$ is

$$
\begin{align}
P_n \;=\; \frac{e^{-E_n / k_B T}}{Z} ,
\qquad Z \;=\; \sum_{n=0}^{\infty} e^{-E_n / k_B T} ,
\qquad E_n \;=\; \hbar\omega\!\left(n + \tfrac{1}{2}\right) . \tag{3.43}
\end{align}
$$

The mean occupation number $\langle n \rangle = \sum_n n\,P_n$ can be evaluated by writing $\langle n \rangle = -(k_B T/\hbar)\,\partial_\omega \ln Z$ and summing the geometric series for $Z$. The result is the **Bose-Einstein distribution function**:

$$
\begin{align}
\langle n \rangle \;=\; \frac{1}{e^{\hbar\omega / k_B T} - 1} \;\equiv\; n_B(\omega, T) \tag{3.44}
\end{align}
$$

Applying this to each mode $(j,\vb q)$ of the phonon Hamiltonian, the **internal energy** becomes

$$
\begin{align}
\boxed{
E \;=\; \sum_{\vb q,\,j} \hbar\omega_j(\vb q)\!\left(n_B\bigl(\omega_j(\vb q), T\bigr) + \tfrac{1}{2}\right)
\;=\; E_0 \;+\; \sum_{\vb q,\,j} \frac{\hbar\omega_j(\vb q)}{e^{\hbar\omega_j(\vb q)/k_B T} - 1}
} \tag{3.45}
\end{align}
$$

where $E_0 = \sum_{\vb q,j}\tfrac{1}{2}\hbar\omega_j(\vb q)$ is the temperature-independent **zero-point energy**.

## 3.4.2 Limiting cases

Two limiting cases allow the $\vb q$-sum to be evaluated analytically.

### High-temperature limit: Dulong-Petit law

For $k_B T \gg \hbar\omega_j(\vb q)$ for all modes (i.e. all phonons are thermally excited), we expand the exponential $e^x \approx 1 + x + \cdots$ to obtain

$$
\begin{align}
E \;\approx\; \sum_{\vb q,\,j} k_B T\!\left(1 + \tfrac{1}{12}\Bigl(\frac{\hbar\omega_j(\vb q)}{k_B T}\Bigr)^{\!2} + \cdots\right)
\;\xrightarrow{\text{leading order}}\; d \cdot N \cdot N_{\text{at}}\;k_B T . \tag{3.46}
\end{align}
$$

This is the **Dulong-Petit law**: each of the $d \cdot N \cdot N_{\text{at}}$ harmonic oscillators contributes $k_B T$ to the internal energy (or $\tfrac{1}{2}k_B T$ per degree of freedom, with two degrees per oscillator: one kinetic, one potential). It is the classical **equipartition theorem** applied to the lattice.  The corresponding specific heat is then 

$$
\begin{align}
\boxed{
C_V \;=\; d\,\frac{N}{V}\,N_{\text{at}}\;k_B
\qquad (k_B T \gg \hbar\omega)
} \tag{3.47}
\end{align}
$$

### Low-temperature limit: $T^3$ law

At low temperatures, $k_B T \ll \hbar\omega$ for most modes, and only the acoustic phonons in the **linear regime** $\omega_s(\vb q) \approx c_s\,q$ (where $c_s$ is the sound velocity) are thermally active. Replacing the $\vb q$-sum by an integral (Eq. (3.30)) and extending the upper integration limit to infinity (justified for $T$ small enough that $\pi\hbar c_s / (a\,k_B T) \gg 1$), we find for the three acoustic branches in $d = 3$:

$$
\begin{align}
E - E_0 \;=\; 3\,\frac{V}{(2\pi)^3}\int \mathrm{d}^3 q\;\frac{\hbar\bar c_s\,q}{e^{\hbar\bar c_s q / k_B T} - 1} , \tag{3.48}
\end{align}
$$

where $\bar c_s$ denotes an appropriately averaged sound velocity. The isotropy of the integrand reduces this to a radial integral; with the substitution $x = \hbar\bar c_s\,q / k_B T$ the result is

$$
\begin{align}
E - E_0 \;=\; \frac{3V}{2\pi^2}\,\frac{(k_B T)^4}{(\hbar\bar c_s)^3}\int_0^{\infty}\!\mathrm{d}x\;\frac{x^3}{e^x - 1}
\;=\; \frac{\pi^2}{10}\,\frac{V}{(\hbar\bar c_s)^3}\,(k_B T)^4 , \tag{3.49}
\end{align}
$$

where we used $\int_0^{\infty}x^3/(e^x - 1)\,\mathrm{d}x = \pi^4/15$. The internal energy scales as $T^4$, exactly as for black-body radiation (for photons, the dispersion $\omega = c\,|\vb q|$ is linear at *all* wavelengths, so the $T^4$ law holds at all temperatures). The specific heat follows by differentiation:

$$
\begin{align}
\boxed{
C_V \;=\; \frac{2\pi^2}{5}\,k_B\!\left(\frac{k_B T}{\hbar\bar c_s}\right)^{\!3}
\;\propto\; T^3
\qquad (k_B T \ll \hbar\omega)
} \tag{3.50}
\end{align}
$$

The $T^3$ dependence at low temperatures is a hallmark of acoustic phonons and is well confirmed by experiment.

{{< box type="insight" >}}

The low-temperature calculation above is essentially the **Stefan-Boltzmann law for sound**. Both problems involve a gas of non-interacting bosons with linear dispersion $\omega = v\,|\vb q|$ in three dimensions, governed by Bose-Einstein statistics. For photons, $\omega = c\,|\vb q|$ is exact at all frequencies and there is no ultraviolet cutoff, so the $T^4$ law for the energy density (and $T^3$ for the specific heat) holds at all temperatures. For phonons, $\omega \approx \bar c_s\,|\vb q|$ is only the long-wavelength limit, and the Brillouin zone provides a natural cutoff; the integral can only be extended to infinity when $T$ is low enough that all thermally populated modes lie in the linear regime. The integral $\int_0^\infty x^3/(e^x - 1)\,\mathrm{d}x = \pi^4/15$ that appears in Eq. (3.49) is the same one that yields the Stefan-Boltzmann constant $\sigma = 2\pi^5 k_B^4/(15\,h^3 c^2)$; replacing the two photon polarisations by three acoustic branches and the speed of light by $\bar c_s$ maps one result onto the other. In fact, Debye's 1912 model (see below) was explicitly inspired by Planck's radiation theory. He recognised that quantising the elastic modes of a solid and applying Planck's statistics would cure the failure of the classical Dulong-Petit law at low temperatures, just as Planck's quantisation had resolved the ultraviolet catastrophe.

{{< /box >}}
