---
title: "Retarded and advanced Green's functions, Kramers-Kronig relations"
section: "3.5.2"
description: "One analytic function G(z) whose values give the retarded, advanced, thermal and causal Green's functions, the spectral function from the imaginary part of the retarded one, and the Kramers-Kronig relations."
minutes: 25
weight: 30
---
## 3.5.2 Retarded, advanced and causal Green's functions

The Lehmann representation (3.49) defines one function of a complex frequency $z$,

$$
G_{\alpha\alpha'}(z) := \int\dd\omega'\;\frac{A_{\alpha\alpha'}(\omega')}{z - \omega'} , \tag{3.58}
$$

which is analytic everywhere off the real axis and decays as $\delta_{\alpha\alpha'}/z$ for $\abs{z}\to\infty$ by the sum rule (3.50). The thermal Green's function is its value at the Matsubara frequencies, $G(i\omega_n) = G(z = i\omega_n)$. Its values just above and just below the real axis define two more Green's functions, the **retarded** and the **advanced** Green's function,

{{< box type="key" >}}
$$
\begin{split}
G^R_{\alpha\alpha'}(\omega) := G_{\alpha\alpha'}(\omega + i\delta) = \int\dd\omega'\;\frac{A_{\alpha\alpha'}(\omega')}{\omega - \omega' + i\delta},
\\
G^A_{\alpha\alpha'}(\omega) := G_{\alpha\alpha'}(\omega - i\delta) = \int\dd\omega'\;\frac{A_{\alpha\alpha'}(\omega')}{\omega - \omega' - i\delta} .
\end{split} \tag{3.59}
$$
{{< /box >}}

In the time domain they are ([Exercise 3.6](../../quantum-field-theory-in-condensed-matter/03-greens-functions/problems/))

$$
G^R_{\alpha\alpha'}(t) = -i\,\theta(t)\expval{\{\ann{\alpha}(t),\cre{\alpha'}(0)\}},
\qquad
G^A_{\alpha\alpha'}(t) = i\,\theta(-t)\expval{\{\ann{\alpha}(t),\cre{\alpha'}(0)\}} .
$$

**Analyticity from the time domain.** The step functions explain on which side each function is analytic. Since $G^R(t)$ vanishes for $t < 0$,

$$
G^R_{\alpha\alpha'}(z) = \int_0^{\infty}\dd t\;e^{izt}\,G^R_{\alpha\alpha'}(t) = \int_0^{\infty}\dd t\;e^{i\omega t}\,e^{-\nu t}\,G^R_{\alpha\alpha'}(t) ,
\qquad z = \omega + i\nu ,
$$

converges for $\nu > 0$, and $G^R(z)$ is analytic in the upper half-plane. In the same way $G^A(z) = \int_{-\infty}^0\dd t\,e^{izt}G^A(t)$ is analytic in the lower half-plane. A function that vanishes before $t = 0$ has a Fourier transform that is analytic in the upper half-plane. This is the frequency-space form of causality. Both are halves of the one function (3.58), $G^R(z) = G(z)$ for $\operatorname{Im}z > 0$ and $G^A(z) = G(z)$ for $\operatorname{Im}z < 0$. In particular, the thermal Green's function is the retarded one at the upper and the advanced one at the lower Matsubara frequencies,

$$
G_{\alpha\alpha'}(i\omega_n) = \begin{cases} G^R_{\alpha\alpha'}(z = i\omega_n) = \int_{-\infty}^{\infty}\dd t\;e^{-\omega_n t}\,G^R_{\alpha\alpha'}(t), & \omega_n > 0 ,\\[1ex] G^A_{\alpha\alpha'}(z = i\omega_n) = \int_{-\infty}^{\infty}\dd t\;e^{-\omega_n t}\,G^A_{\alpha\alpha'}(t), & \omega_n < 0 .\end{cases}
$$

**Complex conjugation.** The weights in Eq. (3.48) satisfy

$$
\Bigl(\mel{i}{\ann{\alpha}}{j}\mel{j}{\cre{\alpha'}}{i}\Bigr)^* = \mel{i}{\ann{\alpha'}}{j}\mel{j}{\cre{\alpha}}{i} ,
$$

so $A_{\alpha\alpha'}(\omega)^* = A_{\alpha'\alpha}(\omega)$, and Eq. (3.59) gives

$$
G^R_{\alpha\alpha'}(\omega)^* = G^A_{\alpha'\alpha}(\omega) .
$$

For $\alpha = \alpha'$ the advanced function is the complex conjugate of the retarded one, and only one of them carries independent information.

The causal Green's function of [Sec. 3.1.1](../../quantum-field-theory-in-condensed-matter/03-greens-functions/01-causal-greens-function/), evaluated with the same eigenstates at finite temperature, is

$$
G^c_{\alpha\alpha}(\omega) = \int\dd\omega'\left(\frac{A^+_{\alpha\alpha}(\omega')}{\omega - \omega' + i\delta} + \frac{A^-_{\alpha\alpha}(\omega')}{\omega - \omega' - i\delta}\right) . \tag{3.60}
$$

The addition part has the pole below the real axis, the removal part above, as in Eq. (3.14). At $T = 0$ the two parts are separated by $\omega = 0$, so $G^c(\omega) = G(\omega + i\delta\operatorname{sgn}\omega)$: the causal function follows the upper edge of the real axis for $\omega > 0$ and the lower edge for $\omega < 0$. For free particles this is Eq. (3.15). At $T > 0$ both parts contribute at every $\omega$, and $G^c$ is not the boundary value of an analytic function. This is why finite-temperature calculations are done with the thermal Green's function and continued to the real axis afterwards ([Sec. 3.5.6](../06-analytic-continuation/)). Figure 3.6 summarises where the Green's functions live.

{{< fig src="fig3-6.svg" alt="Complex frequency plane with poles on the real axis, the lines of the retarded and advanced functions just above and below it, the causal function switching at zero, and Matsubara frequencies on the imaginary axis" caption=`**Figure 3.6:** One function $G(z)$ (3.58), analytic off the real axis, and the Green's functions as its values. Dots: poles on the real axis at the excitation energies $E_j - E_i$ (in the thermodynamic limit they merge into a branch cut). The retarded and advanced functions are the boundary values from above and below. The thermal function lives at the Matsubara frequencies on the imaginary axis (crosses for fermions, circles for bosons). The causal function at $T = 0$ switches from the lower to the upper edge at $\omega = 0$. The distances from the real axis are drawn finite for clarity, they are infinitesimal.` >}}

**Back from $G^R$ to $A$.** We split $1/(\omega - \omega' \pm i\delta)$ in Eq. (3.59) into its principal value and a delta function, as in [Sec. 3.5.1](../02-complex-analysis-tools/). The principal values cancel in the difference of the two boundary values, which is $-2\pi i$ times the spectral function, and for $\alpha = \alpha'$ only the imaginary part of the retarded function remains,

{{< box type="key" >}}
$$
A_{\alpha\alpha'}(\omega) = \frac{i}{2\pi}\Bigl(G^R_{\alpha\alpha'}(\omega) - G^A_{\alpha\alpha'}(\omega)\Bigr),
\qquad
A_{\alpha\alpha}(\omega) = -\frac1\pi\operatorname{Im}G^R_{\alpha\alpha}(\omega) . \tag{3.61}
$$
{{< /box >}}

This is the formula used in practice: compute $G(i\omega_n)$ or $G(z)$ by any method, continue to $\omega + i\delta$, and read off the spectrum. It is also why we need $G^R$ and $G^A$ at all.

## 3.5.3 Kramers-Kronig relations

Analyticity imposes strong constraints on a function. In particular, the real and imaginary parts of $G^R(\omega)$ are not independent. To see this, write the retarded function in the time domain as $G^R_{\alpha\alpha'}(t) = G^R_{\alpha\alpha'}(t)\,\theta(t)$, which is true because it vanishes for $t < 0$, and Fourier transform both sides with the convolution theorem (3.56) and the transform of the step function (3.57):

$$
\begin{align*}
G^R_{\alpha\alpha'}(\omega) &= \frac{1}{2\pi}\int\dd\omega'\;G^R_{\alpha\alpha'}(\omega')\Bigl(\pi\,\delta(\omega - \omega') + i\,\mathcal P\frac{1}{\omega - \omega'}\Bigr)
\\
&= \frac12\,G^R_{\alpha\alpha'}(\omega) + \frac{i}{2\pi}\,\mathcal P\!\int\dd\omega'\;\frac{G^R_{\alpha\alpha'}(\omega')}{\omega - \omega'} ,
\end{align*}
$$

so that

$$
G^R_{\alpha\alpha'}(\omega) = \frac{i}{\pi}\,\mathcal P\!\int\dd\omega'\;\frac{G^R_{\alpha\alpha'}(\omega')}{\omega - \omega'} .
$$

The kernel is real, so splitting both sides into real and imaginary parts gives the **Kramers-Kronig relations**

{{< box type="key" >}}
$$
\begin{split}
\operatorname{Re}G^R_{\alpha\alpha'}(\omega) &= -\frac1\pi\,\mathcal P\!\int\dd\omega'\;\frac{\operatorname{Im}G^R_{\alpha\alpha'}(\omega')}{\omega - \omega'} ,
\\
\operatorname{Im}G^R_{\alpha\alpha'}(\omega) &= \frac1\pi\,\mathcal P\!\int\dd\omega'\;\frac{\operatorname{Re}G^R_{\alpha\alpha'}(\omega')}{\omega - \omega'} .
\end{split} \tag{3.62}
$$
{{< /box >}}

The same result follows from Cauchy's formula (3.55) with a contour that runs along the real axis and closes in the upper half-plane, where $G^R$ is analytic and decays as $1/z$. With Eq. (3.61) the first relation reads $\operatorname{Re}G^R_{\alpha\alpha}(\omega) = \mathcal P\!\int\dd\omega'\,A_{\alpha\alpha}(\omega')/(\omega - \omega')$: the spectral function alone fixes the full retarded function, as the Lehmann representation already told us. The Kramers-Kronig relations hold for every response function that vanishes before the perturbation is switched on. The best-known example is the relation between the refractive index and the absorption of light.

**On a frequency grid.** In numerical work $\operatorname{Im}G^R$ is known on a uniform grid $\omega_i$ with spacing $\Delta\omega$. Leaving out the singular point $i = j$ of the symmetric grid implements the principal value,

$$
\operatorname{Re}G^R(\omega_j) \approx -\frac{\Delta\omega}{\pi}\sum_{i\neq j}\frac{\operatorname{Im}G^R(\omega_i)}{\omega_j - \omega_i} .
$$
