---
title: "Thermodynamics of Lattice Vibrations II: the Debye and Einstein models"
section: "3.4"
description: "The Debye model for the acoustic branches and the Einstein model for the optical branches, their limiting cases, and how the two compare."
minutes: 20
weight: 60
---
## 3.4.3 Debye model (1912)

The presentation in this section follows (Czycholl 2023, Sec. 4.5) closely.

The Debye model provides a simple interpolation between the two limiting cases by treating only the acoustic branches with two simplifying assumptions:

1. **Linear dispersion:** $\omega(\vb q) = \bar c_s\,|\vb q|$ for all $\vb q$, where $\bar c_s$ is an appropriately chosen mean sound velocity.

2. **Spherical Brillouin zone:** the first Brillouin zone is replaced by a sphere of radius $q_D$ chosen such that the total number of enclosed states equals $N$ (the number of unit cells). Since the model treats acoustic branches only, there is effectively one atom per unit cell.

The **Debye wavevector** $q_D$ follows from the state-counting condition

$$
\begin{align}
\sum_{\vb q,\,|\vb q| \le q_D} 1 \;\approx\; \frac{V}{(2\pi)^3}\int_0^{q_D}\!\!4\pi q^2\,\mathrm{d}q \;=\; \frac{V\,q_D^3}{6\pi^2} \;\stackrel{!}{=}\; N ,
\qquad\Longrightarrow\qquad
\boxed{q_D \;=\; \left(6\pi^2\,\frac{N}{V}\right)^{\!1/3}} \tag{3.51}
\end{align}
$$

and the **Debye temperature** is defined as

$$
\begin{align}
\Theta_D \;=\; \frac{\hbar\bar c_s\,q_D}{k_B} . \tag{3.52}
\end{align}
$$

With the substitution $x = \hbar\bar c_s\,q / k_B T$, the internal energy in the Debye model ($d = 3$, three acoustic branches) becomes

$$
\begin{align}
E - E_0 \;=\; 9\,N\,k_B T\!\left(\frac{T}{\Theta_D}\right)^{\!3}\int_0^{\Theta_D/T}\!\!\mathrm{d}x\;\frac{x^3}{e^x - 1} . \tag{3.53}
\end{align}
$$

To obtain the specific heat, it is convenient to differentiate the form in which $T$ does not appear in the integration limits. Starting from the radial integral before substitution and differentiating, one arrives at

$$
\begin{align}
C_V \;=\; 9\,\frac{N}{V}\,k_B\!\left(\frac{T}{\Theta_D}\right)^{\!3}\int_0^{\Theta_D/T}\!\!\mathrm{d}x\;\frac{x^4\,e^x}{(e^x - 1)^2} . \tag{3.54}
\end{align}
$$

### Limiting cases of the Debye model

- **Low $T$ ($\Theta_D / T \to \infty$):** The upper integration limit can be sent to $\infty$, and $\int_0^{\infty}x^4 e^x/(e^x - 1)^2\,\mathrm{d}x = 4\pi^4/15$. This gives

$$
\begin{align}
C_V \;=\; \frac{12\,\pi^4}{5}\,\frac{N}{V}\,k_B\!\left(\frac{T}{\Theta_D}\right)^{\!3}
\;\approx\; 234\,\frac{N}{V}\,k_B\!\left(\frac{T}{\Theta_D}\right)^{\!3}
\;\propto\; T^3 . \tag{3.55}
\end{align}
$$

- **High $T$ ($\Theta_D / T \ll 1$):** The integrand can be expanded as $x^4 e^x/(e^x-1)^2 \approx x^2 + \mathcal{O}(x^3)$, and the integral evaluates to $\tfrac{1}{3}(\Theta_D/T)^3$, recovering the Dulong-Petit result $C_V = 3(N/V)\,k_B$.
- **Intermediate $T$:** The integral must be evaluated numerically; the resulting function is tabulated as the *Debye function*.

Typical values of the Debye temperature lie in the range $\Theta_D \sim 10^2$ to $10^3\,$K ($\sim 10^{-2}\,$eV). Compared to typical electronic energy scales ($1$ to $10\,$eV), this is smaller by a factor $\sim\!\sqrt{m/M}$, consistent with the Born-Oppenheimer approximation of [Chapter 2](../../02-lattice-and-electron-dynamics/).

## 3.4.4 Einstein model (1906)

The Einstein model is historically the first quantum theory of the specific heat, predating Debye by six years. It is complementary to the Debye model in that it provides a good description of the **optical branches**. The single assumption is:

> All $d \cdot N_{\text{at}}$ phonon modes have the *same* frequency $\omega_0$, independent of $\vb q$.

The internal energy and specific heat follow immediately:

$$
\begin{align}
E \;&=\; E_0 \;+\; d\,N\,N_{\text{at}}\;\frac{\hbar\omega_0}{e^{\hbar\omega_0 / k_B T} - 1} , \tag{3.56} \\[6pt]
C_V \;&=\; d\,\frac{N}{V}\,N_{\text{at}}\;k_B\!\left(\frac{\Theta_E}{T}\right)^{\!2}\frac{e^{\Theta_E/T}}{\bigl(e^{\Theta_E/T} - 1\bigr)^2} , \tag{3.57}
\end{align}
$$

where $\Theta_E = \hbar\omega_0/k_B$ is the **Einstein temperature**.

### Limiting cases of the Einstein model

- **High $T$ ($\Theta_E/T \ll 1$):** Expanding $e^{\Theta_E/T} \approx 1 + \Theta_E/T + \cdots$ recovers the Dulong-Petit result $C_V = d\,(N/V)\,N_{\text{at}}\,k_B$.
- **Low $T$ ($\Theta_E/T \gg 1$):** The specific heat decays *exponentially*:

$$
\begin{align}
C_V \;\sim\; d\,\frac{N}{V}\,N_{\text{at}}\;k_B\!\left(\frac{\Theta_E}{T}\right)^{\!2}e^{-\Theta_E/T} . \tag{3.58}
\end{align}
$$

This exponential freeze-out is characteristic of systems with a **gap** in the excitation spectrum (here $\hbar\omega_0$). It is the acoustic phonons, which have no gap, that produce the power-law $T^3$ behaviour at low $T$; the Einstein model misses this.

### Comparison: Debye vs. Einstein

- The **Debye model** is designed for the acoustic branches (linear dispersion, gapless). It correctly captures the $T^3$ behaviour of $C_V$ at low temperatures.
- The **Einstein model** is designed for the optical branches (flat dispersion, gapped). It is simpler and gives a reasonable description of the exponential freeze-out, but fails to reproduce the $T^3$ law.
- At high temperatures the detailed shape of the dispersion becomes irrelevant (all modes are thermally excited), and both models reduce to Dulong-Petit.
- The Einstein temperature $\Theta_E$ classifies whether a material behaves classically ($T \gg \Theta_E$, Dulong-Petit) or quantum mechanically ($T \lesssim \Theta_E$, reduced $C_V$) at a given operating temperature. For example, diamond has $\Theta_E \approx 1320\,$K, explaining why its specific heat is anomalously low at room temperature.

{{< fig src="fig3-4.svg" width="640" alt="Left: specific heat rising as T cubed and saturating at the Dulong-Petit value. Right: an acoustic branch approximated by a straight Debye line and an optical branch approximated by a flat Einstein line" caption=`**Figure 3.4:** Left: schematic specific heat $C_V(T)$ of a solid. At low temperatures the acoustic phonons produce a $T^3$ rise (Debye); at high temperatures the classical Dulong-Petit value $3(N/V)k_B$ is reached. Right: the Debye model approximates the acoustic branch by a linear dispersion $\omega = c_s q$, while the Einstein model approximates the optical branch by a flat dispersion $\omega = \omega_0$.` >}}

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
