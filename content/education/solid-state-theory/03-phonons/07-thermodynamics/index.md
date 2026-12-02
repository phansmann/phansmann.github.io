---
title: "Thermodynamics of Lattice Vibrations"
section: "3.6"
description: "The specific heat, Bose-Einstein statistics of phonons and the internal energy, the Dulong-Petit law at high temperatures, the T³ law at low temperatures, and the Debye and Einstein models."
minutes: 30
weight: 70
---
Let's relate our theory to something actually measurable in an experimental lab: The specific heat is an important thermodynamic quantity that is largely determined by thermally active phonons in solids. A valid theory of phonons should therefore correctly describe the experimentally observed behaviour of the specific heat. The **specific heat at constant volume** (per unit volume) is related to the internal energy $E$ via

$$
\begin{align}
C_V \;=\; \frac{1}{V}\left(\frac{\partial E}{\partial T}\right)_{\!V} ,
\qquad E \;=\; \langle H \rangle , \tag{3.49}
\end{align}
$$

where the internal energy is the thermal expectation value of the phonon Hamiltonian (3.25).

## 3.6.1 Bose-Einstein statistics and the internal energy

Since the phonon Hamiltonian (3.25) describes a system of **decoupled harmonic oscillators** (non-interacting bosons), the statistical treatment is analogous to that of a photon gas (cavity radiation). The occupation probability for state $n$ of a single oscillator with frequency $\omega$ at temperature $T$ is

$$
\begin{align}
P_n \;=\; \frac{e^{-E_n / k_B T}}{Z} ,
\qquad Z \;=\; \sum_{n=0}^{\infty} e^{-E_n / k_B T} ,
\qquad E_n \;=\; \hbar\omega\!\left(n + \tfrac{1}{2}\right) . \tag{3.50}
\end{align}
$$

With $x = e^{-\hbar\omega/k_BT}$ both sums are geometric series, $\sum_n x^n = 1/(1-x)$ and $\sum_n n\,x^n = x/(1-x)^2$, so that $\langle n\rangle = \sum_n n\,P_n = x/(1-x)$. This is the **Bose-Einstein distribution function**:

$$
\begin{align}
\langle n \rangle \;=\; \frac{1}{e^{\hbar\omega / k_B T} - 1} \;\equiv\; n_B(\omega, T) . \tag{3.51}
\end{align}
$$

Applying this to each mode $(j,\vb q)$ and using (3.43), the **internal energy** becomes

$$
\begin{align}
\boxed{
E \;=\; \sum_{\vb q,\,j} \hbar\omega_j(\vb q)\!\left(n_B\bigl(\omega_j(\vb q), T\bigr) + \tfrac{1}{2}\right)
\;=\; E_0 \;+\; dN_{\mathrm{at}}N\int_0^{\infty}\!\dd\omega\;n(\omega)\,\frac{\hbar\omega}{e^{\hbar\omega/k_B T} - 1}
} \tag{3.52}
\end{align}
$$

where $E_0 = \sum_{\vb q,j}\tfrac{1}{2}\hbar\omega_j(\vb q)$ is the temperature-independent **zero-point energy**. All thermodynamic properties of the harmonic crystal are contained in $n(\omega)$.

## 3.6.2 High temperatures: Dulong-Petit law

If $k_BT$ exceeds the largest phonon energy, we can expand $\hbar\omega/(e^{\hbar\omega/k_BT} - 1) = k_BT - \tfrac12\hbar\omega + \mathcal{O}(\hbar^2\omega^2/k_BT)$. The second term cancels the zero-point energy, and the normalisation of $n(\omega)$ gives $E \approx dN_{\mathrm{at}}N\,k_BT$, independent of the details of the spectrum. This is the **Dulong-Petit law**: each of the $dN_{\text{at}}N$ harmonic oscillators contributes $k_B T$ to the internal energy ($\tfrac{1}{2}k_B T$ each for its kinetic and its potential energy). It is the classical **equipartition theorem** applied to the lattice. The corresponding specific heat is

$$
\begin{align}
\boxed{
C_V \;=\; d\,\frac{N}{V}\,N_{\text{at}}\;k_B
\qquad (k_B T \gg \hbar\omega)
} \tag{3.53}
\end{align}
$$

## 3.6.3 Low temperatures: $T^3$ law

At low temperatures only modes with $\hbar\omega \lesssim k_BT$ are thermally excited. If $k_BT$ is small compared with the energies at which the acoustic branches bend over, only the low-frequency form of $n(\omega)$ matters. In $d=3$ an acoustic branch with sound velocity $c_s$ has $V\omega^3/(6\pi^2c_s^3)$ modes below $\omega$ (the wavevectors in a sphere of radius $\omega/c_s$), i.e. $V\omega^2/(2\pi^2c_s^3)$ modes per frequency interval. Summed over the three acoustic branches,

$$
\begin{align}
dN_{\mathrm{at}}N\,n(\omega) \;\approx\; \frac{3V\omega^2}{2\pi^2\bar c_s^3} ,
\qquad
\frac{3}{\bar c_s^3} \;=\; \sum_{s=1}^{3}\frac{1}{c_s^3} , \tag{3.54}
\end{align}
$$

which defines the mean sound velocity $\bar c_s$ (in an anisotropic crystal $1/c_s^3$ is in addition averaged over directions). We insert this into (3.52), substitute $x = \hbar\omega/k_BT$ and extend the upper limit to infinity, since the Bose factor cuts off the integrand at $x \sim 1$:

$$
\begin{align}
E - E_0 \;=\; \frac{3V}{2\pi^2}\,\frac{(k_B T)^4}{(\hbar\bar c_s)^3}\int_0^{\infty}\!\mathrm{d}x\;\frac{x^3}{e^x - 1} ,
\qquad
\int_0^{\infty}\!\mathrm{d}x\;\frac{x^3}{e^x - 1} \;=\; \frac{\pi^4}{15} . \tag{3.55}
\end{align}
$$

The internal energy scales as $T^4$, exactly as for black-body radiation (for photons, the dispersion $\omega = c\,|\vb q|$ is linear at *all* wavelengths, so the $T^4$ law holds at all temperatures). The specific heat follows by differentiation:

$$
\begin{align}
\boxed{
C_V \;=\; \frac{2\pi^2}{5}\,k_B\!\left(\frac{k_B T}{\hbar\bar c_s}\right)^{\!3}
\;\propto\; T^3
\qquad (k_B T \ll \hbar\omega)
} \tag{3.56}
\end{align}
$$

The $T^3$ dependence at low temperatures is a hallmark of acoustic phonons and is well confirmed by experiment.

{{< box type="insight" >}}

The low-temperature calculation above is essentially the **Stefan-Boltzmann law for sound**. Both problems involve a gas of non-interacting bosons with linear dispersion $\omega = v\,|\vb q|$ in three dimensions, governed by Bose-Einstein statistics. For photons, $\omega = c\,|\vb q|$ is exact at all frequencies and there is no ultraviolet cutoff, so the $T^4$ law for the energy density (and $T^3$ for the specific heat) holds at all temperatures. For phonons, $\omega \approx \bar c_s\,|\vb q|$ is only the long-wavelength limit, and the Brillouin zone provides a natural cutoff. The integral can only be extended to infinity when $T$ is low enough that all thermally populated modes lie in the linear regime. The integral $\int_0^\infty x^3/(e^x - 1)\,\mathrm{d}x = \pi^4/15$ that appears in Eq. (3.55) is the same one that yields the Stefan-Boltzmann constant $\sigma = 2\pi^5 k_B^4/(15\,h^3 c^2)$. Replacing the two photon polarisations by three acoustic branches and the speed of light by $\bar c_s$ maps one result onto the other. In fact, Debye's 1912 model ([Section 3.5](../06-phonon-density-of-states/)) was explicitly inspired by Planck's radiation theory. He recognised that quantising the elastic modes of a solid and applying Planck's statistics would cure the failure of the classical Dulong-Petit law at low temperatures, just as Planck's quantisation had resolved the ultraviolet catastrophe.

{{< /box >}}

## 3.6.4 Debye model

The Debye density of states (3.46) interpolates between the two limits. Inserting it into (3.52) ($dN_{\mathrm{at}}N = 3N$) and substituting $x = \hbar\omega/k_BT$ gives

$$
\begin{align}
E - E_0 \;=\; 9\,N\,k_B T\!\left(\frac{T}{\Theta_D}\right)^{\!3}\int_0^{\Theta_D/T}\!\!\mathrm{d}x\;\frac{x^3}{e^x - 1} . \tag{3.57}
\end{align}
$$

Differentiating the frequency integral with respect to $T$ before the substitution (so that $T$ does not appear in the integration limit) gives the specific heat

$$
\begin{align}
C_V \;=\; 9\,\frac{N}{V}\,k_B\!\left(\frac{T}{\Theta_D}\right)^{\!3}\int_0^{\Theta_D/T}\!\!\mathrm{d}x\;\frac{x^4\,e^x}{(e^x - 1)^2} . \tag{3.58}
\end{align}
$$

For $T \ll \Theta_D$ the upper limit goes to infinity and (3.58) reduces to the $T^3$ law (3.56), with $\bar c_s$ and $\Theta_D$ related by (3.46). For $T \gg \Theta_D$ it gives the Dulong-Petit value $3(N/V)k_B$. In between, $C_V$ is a universal function of $T/\Theta_D$, which has to be evaluated numerically. A single number, $\Theta_D$, therefore characterises the lattice specific heat of a material. Typical values lie in the range $\Theta_D \sim 10^2$ to $10^3\,$K ($k_B\Theta_D \sim 10^{-2}$ to $10^{-1}\,$eV). Compared to typical electronic energy scales ($1$ to $10\,$eV), this is smaller by a factor $\sim\!\sqrt{m/M}$, consistent with the Born-Oppenheimer approximation of [Chapter 2](../../02-lattice-and-electron-dynamics/).

## 3.6.5 Einstein model

The Einstein model is historically the first quantum theory of the specific heat. With the density of states (3.47) the frequency integral collapses:

$$
\begin{align}
E \;&=\; E_0 \;+\; d\,N\,N_{\text{at}}\;\frac{\hbar\omega_0}{e^{\hbar\omega_0 / k_B T} - 1} , \tag{3.59} \\[6pt]
C_V \;&=\; d\,\frac{N}{V}\,N_{\text{at}}\;k_B\!\left(\frac{\Theta_E}{T}\right)^{\!2}\frac{e^{\Theta_E/T}}{\bigl(e^{\Theta_E/T} - 1\bigr)^2} . \tag{3.60}
\end{align}
$$

For $T \gg \Theta_E$ this again gives Dulong-Petit. For $T \ll \Theta_E$ the specific heat vanishes exponentially, $C_V \propto (\Theta_E/T)^2e^{-\Theta_E/T}$, because the thermal energy $k_BT$ rarely suffices to create a single phonon of energy $\hbar\omega_0$. A power law in $T$ requires modes at arbitrarily low frequencies, i.e. the acoustic branches. The Einstein model is therefore a model for the optical branches and the Debye model one for the acoustic branches (Fig. 3.8). The value of $\Theta_E$ (or $\Theta_D$) tells whether a material is classical ($T \gg \Theta_E$, Dulong-Petit) or quantum mechanical ($T \lesssim \Theta_E$, reduced $C_V$) at a given temperature. Diamond, for example, has $\Theta_E \approx 1320\,$K, which explains its anomalously low specific heat at room temperature.

{{< fig src="fig3-8.svg" width="640" alt="Left: specific heat rising as T cubed and saturating at the Dulong-Petit value. Right: an acoustic branch approximated by a straight Debye line and an optical branch approximated by a flat Einstein line" caption=`**Figure 3.8:** Left: schematic specific heat $C_V(T)$ of a solid. At low temperatures the acoustic phonons produce a $T^3$ rise (Debye); at high temperatures the classical Dulong-Petit value $3(N/V)k_B$ is reached. Right: the Debye model approximates the acoustic branch by a linear dispersion $\omega = c_s q$, while the Einstein model approximates the optical branch by a flat dispersion $\omega = \omega_0$.` >}}
