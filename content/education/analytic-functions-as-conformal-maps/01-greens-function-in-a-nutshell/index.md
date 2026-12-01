---
title: "The Green's function in a nutshell"
section: "3.4"
description: "The minimum the following episodes need: the thermal Green's function at the Matsubara frequencies, the spectral function and the spectral representation, and the retarded Green's function as a boundary value."
minutes: 10
weight: 10
---
This episode collects, without derivations, what the following episodes use from the first part of Chapter 3. The derivations are in the course lessons on the [thermal Green's function](../../quantum-field-theory-in-condensed-matter/03-greens-functions/04-thermal-greens-function/) (Sec. 3.2) and on the [spectral representation](../../quantum-field-theory-in-condensed-matter/03-greens-functions/07-lehmann-representation/) (Sec. 3.4). We treat fermions, as the notes do there.

**Thermal Green's function and Matsubara frequencies.** At finite temperature, with $\beta$ the inverse temperature, one works in imaginary time $\tau$. For single-particle states labelled by $\alpha$ (momentum or site, orbital, spin), the thermal Green's function is

$$
G_{\alpha\alpha'}(\tau) := -\expval{\hat T_\tau\,\ann{\alpha}(\tau)\,\cre{\alpha'}(0)} = -\frac{1}{\mathcal Z}\Tr\Bigl[e^{-\beta\hat H}\,\hat T_\tau\,\ann{\alpha}(\tau)\,\cre{\alpha'}(0)\Bigr],
\qquad
\mathcal Z = \sum_i e^{-\beta E_i} . \tag{3.45}
$$

It is defined for $-\beta\le\tau\le\beta$ and is antiperiodic, $G(\tau - \beta) = -G(\tau)$. Its Fourier series therefore contains only a discrete set of frequencies, the **Matsubara frequencies**

$$
\omega_n = \begin{cases} (2n+1)\,\pi/\beta & \text{fermions}\\ 2n\,\pi/\beta & \text{bosons}\end{cases},
\qquad n\in\mathbb Z , \tag{3.27}
$$

$$
\begin{split}
G(\tau) &= \frac1\beta\sum_n G(i\omega_n)\,e^{-i\omega_n\tau},
\\
G(i\omega_n) &= \frac12\int_{-\beta}^{\beta}\dd\tau\;e^{i\omega_n\tau}\,G(\tau) = \int_0^\beta\dd\tau\;e^{i\omega_n\tau}\,G(\tau) .
\end{split} \tag{3.28}
$$

A thermal calculation, for example perturbation theory on the imaginary axis or a quantum Monte Carlo simulation, gives $G(\tau)$ or, equivalently, the values $G(i\omega_n)$ at these points on the imaginary frequency axis, and nowhere else.

**Spectral function and spectral representation.** With the many-body eigenstates $\hat H\ket i = E_i\ket i$ of the Hamiltonian (with $-\mu\hat N$ included), the **spectral function** is

$$
A_{\alpha\alpha'}(\omega) := \frac{1}{\mathcal Z}\sum_{i,j}\bigl(e^{-\beta E_i} + e^{-\beta E_j}\bigr)\,\mel{i}{\ann{\alpha}}{j}\mel{j}{\cre{\alpha'}}{i}\;\delta\bigl(\omega - (E_j - E_i)\bigr) , \tag{3.48}
$$

and the thermal Green's function takes the **spectral** or **Lehmann representation**

{{< box type="key" >}}
$$
G_{\alpha\alpha'}(i\omega_n) = \int\dd\omega'\;\frac{A_{\alpha\alpha'}(\omega')}{i\omega_n - \omega'} . \tag{3.49}
$$
{{< /box >}}

Its poles lie at the excitation energies $E_j - E_i$ between states whose particle numbers differ by one. The diagonal elements are positive, $A_{\alpha\alpha}(\omega)\ge0$, and obey the sum rule

$$
\int\dd\omega\;A_{\alpha\alpha'}(\omega) = \expval{\{\ann{\alpha},\cre{\alpha'}\}} = \delta_{\alpha\alpha'} . \tag{3.50}
$$

For each $\alpha$, $A_{\alpha\alpha}(\omega)$ is a probability distribution in energy. The simplest example is a free fermion with momentum $\vb p$, for which $A(\vb p,\omega) = \delta(\omega - \xi_{\vb p})$ with $\xi_{\vb p} = \varepsilon_{\vb p} - \mu$, and Eq. (3.49) becomes a single pole,

$$
G^0(\vb p,i\omega_n) = \frac{1}{i\omega_n + \mu - \varepsilon_{\vb p}} . \tag{3.31}
$$

**One function of a complex frequency.** In Eq. (3.49) the frequency enters only through the denominator. Replacing $i\omega_n$ by a complex $z$ defines one function,

$$
G_{\alpha\alpha'}(z) := \int\dd\omega'\;\frac{A_{\alpha\alpha'}(\omega')}{z - \omega'} , \tag{3.58}
$$

which is analytic everywhere off the real axis. The thermal Green's function is its value at the Matsubara frequencies, and the **retarded** (advanced) Green's function is its boundary value just above (below) the real axis, with an infinitesimal $\delta > 0$:

{{< box type="key" >}}
$$
\begin{split}
G^R_{\alpha\alpha'}(\omega) := G_{\alpha\alpha'}(\omega + i\delta) = \int\dd\omega'\;\frac{A_{\alpha\alpha'}(\omega')}{\omega - \omega' + i\delta},
\\
G^A_{\alpha\alpha'}(\omega) := G_{\alpha\alpha'}(\omega - i\delta) = \int\dd\omega'\;\frac{A_{\alpha\alpha'}(\omega')}{\omega - \omega' - i\delta} .
\end{split} \tag{3.59}
$$
{{< /box >}}

The imaginary part of the retarded function gives back the spectrum, $A_{\alpha\alpha}(\omega) = -\operatorname{Im}G^R_{\alpha\alpha}(\omega)/\pi$, which is Eq. (3.61) of [Sec. 3.5.2](../03-retarded-advanced-kramers-kronig/). The rest of this spin-off is about this one function $G(z)$: what analyticity implies for it, how it maps the complex plane, and how one gets from its values at the points $i\omega_n$ to its values just above the real axis.
