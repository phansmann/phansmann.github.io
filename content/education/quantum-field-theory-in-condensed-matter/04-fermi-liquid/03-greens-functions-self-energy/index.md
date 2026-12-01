---
title: "Green's Functions of the Fermi Liquid I: the self-energy"
section: "4.2"
description: "The Fermi-liquid Green's function with shifted pole and finite lifetime, its self-energy, the quasi-particle weight Z and the effective mass."
minutes: 25
weight: 30
---
We start from the Green's function of the naked particles. The retarded Green's function of free particles and its time dependence are (for free particles they do not depend on temperature)

$$
\begin{align}
G^{0R}(\vb p,\omega) = \frac{1}{\omega + \mu - \varepsilon_{\vb p} + i\delta} ,
\qquad
G^{0R}(\vb p,t) = -i\,\theta(t)\,e^{-i(\varepsilon_{\vb p} - \mu)t} , \tag{4.3}
\end{align}
$$

where $\varepsilon_{\vb p}$ is the dispersion relation of the non-interacting system. For $\abs{\vb p} > p_F$ this is the propagation of an added particle ([Sec. 3.1.2](../../03-greens-functions/)). The fat rugby player moves differently: its dispersion is changed, $\varepsilon_{\vb p}\to\tilde\varepsilon_{\vb p}$.

{{< box type="insight" title="Question." >}}
How can we extend Eq. (4.3) to include the finite lifetime that we found above away from the Fermi energy?

{{< reveal "Answer" >}}
With the changed dispersion and a damping factor,

$$
\begin{align*}
G^R_{\mathrm{FL}}(\vb p,t) = -i\,\theta(t)\,e^{-i(\tilde\varepsilon_{\vb p} - \mu)t}\,e^{-t/\tau_{\vb p}} ,
\qquad \tau_{\vb p}^{-1} > 0 .
\end{align*}
$$
{{< /reveal >}}
{{< /box >}}

Back to frequency. The Fourier transformation with Eq. (3.13) turns the damping into an imaginary part of the denominator, and close to the Fermi energy, $\omega\approx0$,

{{< box type="key" >}}
$$
\begin{align}
G_{\mathrm{FL}}(\vb p,\omega) = \frac{1}{\omega + \mu - (\underbrace{\varepsilon_{\vb p} + \Delta\varepsilon_{\vb p}}_{\tilde\varepsilon_{\vb p}}) + i\tau_{\vb p}^{-1}} . \tag{4.4}
\end{align}
$$
{{< /box >}}

Compared with the naked particle, the pole has moved in two ways: (1) the dispersion is shifted by $\Delta\varepsilon_{\vb p}$, (2) the pole has left the real axis by $\tau_{\vb p}^{-1}$ because of the finite lifetime.

{{< fig src="fig_poleshift.svg" alt="Complex plane: the pole at epsilon_p minus mu on the real axis moves to the right by Delta epsilon_p and down by tau_p inverse." >}}

Looking closer, we have just found our first concrete self-energy. Comparing Eq. (4.4) with Eq. (3.42), continued to the real axis, gives a self-energy whose two parts have a clear meaning,

{{< box type="key" >}}
$$
\begin{align}
\Sigma_{\mathrm{FL}}(\vb p,\omega) = \underbrace{\operatorname{Re}\Sigma_{\mathrm{FL}}(\vb p,\omega)}_{\text{shifts the poles, }\varepsilon_{\vb p}\to\tilde\varepsilon_{\vb p}} + \;i\,\underbrace{\operatorname{Im}\Sigma_{\mathrm{FL}}(\vb p,\omega)}_{\text{lifetime broadening}} , \tag{4.5}
\end{align}
$$
{{< /box >}}

with $\operatorname{Re}\Sigma_{\mathrm{FL}} = \Delta\varepsilon_{\vb p}$ and $\operatorname{Im}\Sigma_{\mathrm{FL}} = -\tau_{\vb p}^{-1}$, the scattering rate. By the phase-space argument of [Sec. 4.1.3](../02-phase-space-argument/), Eq. (4.2),

$$
\begin{align*}
\tau^{-1} \sim a\,(\omega - \mu)^2 + b\,(k_BT)^2 .
\end{align*}
$$

All of this is valid only sufficiently close to $\omega = \mu$ ($\omega = \varepsilon_F$ at $T = 0$).

## 4.2.1 Self-energy of the Fermi liquid

From now on we measure energies from the chemical potential, $\mu = 0$, without loss of generality.

{{< box type="insight" title="Question." >}}
Use $G^0$ and $G$ to write a formula for the self-energy in the frequency and momentum domain, for example for the retarded or the thermal Green's function.

{{< reveal "Answer" >}}
The Dyson equation Eq. (3.43) solved for $\Sigma$,

$$
\begin{align}
\Sigma(\vb p,\omega) = G^0(\vb p,\omega)^{-1} - G(\vb p,\omega)^{-1} . \tag{4.6}
\end{align}
$$
{{< /reveal >}}
{{< /box >}}

We have already argued that $\operatorname{Im}\Sigma(\vb p,\omega\approx0)\sim\omega^2$ and, correspondingly, $\operatorname{Im}\Sigma(\abs{\vb p}\approx p_F)\sim(\abs{\vb p} - p_F)^2$. If we expand the self-energy in a Taylor series around $\omega = 0$ and $p = \abs{\vb p} = p_F$, the low-order terms are therefore purely real. Can we then translate

$$
\begin{align*}
G(\vb p,\omega) = \frac{1}{\omega - \bigl(\varepsilon_{\vb p} + \Sigma(\vb p,\omega)\bigr)}
\qquad\text{into}\qquad
G^{\mathrm{QP}}(\vb p,\omega\approx0) = \frac{Z}{\omega - \varepsilon^{\mathrm{QP}}_{\vb p}}\;?
\end{align*}
$$

We expand the combination in the denominator for an isotropic system,

$$
\begin{equation}
\begin{aligned}
\varepsilon_{\vb p} + \Sigma(\vb p,\omega) = {}&\underbrace{\varepsilon_{p_F} + \Sigma(p_F,0)}_{=\,0} + (p - p_F)\Bigl(\partial_p\varepsilon_p + \partial_p\Sigma(p,0)\Bigr)\Big|_{p = p_F}
\\
&+ \omega\,\partial_\omega\Sigma(p_F,\omega)\Big|_{\omega = 0} + \dots
\end{aligned}
\tag{4.7}
\end{equation}
$$

The constant vanishes because the interacting Fermi surface, where the denominator vanishes at $\omega = 0$, lies at $p_F$: at fixed density the volume of the Fermi sphere does not change with the interaction (Luttinger's theorem). For a single band this fixes $p_F$, with several bands only the total volume is fixed. The two derivatives are real. Inserting Eq. (4.7),

$$
\begin{align*}
G^{\mathrm{QP}}(\vb p,\omega) &= \frac{1}{\omega\bigl(1 - \partial_\omega\Sigma\bigr)\big|_{\omega=0} - (p - p_F)\bigl(\partial_p\varepsilon_p + \partial_p\Sigma\bigr)\big|_{p=p_F}}
\\
&= \frac{Z}{\omega - Z\,(p - p_F)\bigl(\partial_p\varepsilon_p + \partial_p\Sigma\bigr)\big|_{p=p_F}} ,
\end{align*}
$$

with the **quasi-particle weight**

$$
\begin{align}
Z := \Bigl(1 - \partial_\omega\operatorname{Re}\Sigma\big|_{\omega=0}\Bigr)^{-1} ,
\qquad 0\le Z\le1 . \tag{4.8}
\end{align}
$$

The bound follows from $\partial_\omega\operatorname{Re}\Sigma\le0$ at $\omega = 0$, which the Kramers-Kronig relation Eq. (3.62) applied to $\Sigma$ gives: $\partial_\omega\operatorname{Re}\Sigma(0) = \frac1\pi\int\dd\omega'\,\operatorname{Im}\Sigma(\omega')/\omega'^2\le0$, since $\operatorname{Im}\Sigma\le0$ for the retarded self-energy.

If we compare the denominator with that of a free particle, $\partial_p\varepsilon_p = p_F/m$ at $p_F$, the change of slope due to $Z^{-1}\ge1$ and due to $\partial_p\Sigma$ can be interpreted as a **mass enhancement**. With the **effective mass**

$$
\begin{align}
m^* = \frac{m}{Z}\,\Bigl(1 + \frac{m}{p_F}\,\partial_p\Sigma\big|_{p=p_F}\Bigr)^{-1} ,
\qquad
\tilde\varepsilon_{\vb p} = (p - p_F)\,\frac{p_F}{m^*} , \tag{4.9}
\end{align}
$$

the quasi-particle Green's function is $G^{\mathrm{QP}}(\vb p,\omega) = Z/(\omega - \tilde\varepsilon_{\vb p})$. For a momentum-independent self-energy, $m^*/m = 1/Z$. Since $0\le Z\le1$ and the spectral function integrates to one by the sum rule Eq. (3.50), the quasi-particle carries only the weight $Z$, and the rest is found elsewhere:

{{< box type="key" >}}
$$
\begin{align}
G_{\mathrm{FL}}(\vb p,\omega) = \underbrace{\frac{Z}{\omega - \tilde\varepsilon_{\vb p}}}_{\text{coherent quasi-particle}} + \underbrace{(1 - Z)\,G^{\mathrm{rest}}(\vb p,\omega)}_{\text{incoherent part}} . \tag{4.10}
\end{align}
$$
{{< /box >}}

Close to the Fermi surface the quasi-particle pole also acquires the small imaginary part $-i\tau_{\vb p}^{-1}$ of Eq. (4.4).

{{< sim name="fl-qp-dynamics" widget="true" caption="**Interactive:** an electron with bare energy $\varepsilon_k$ added to a Fermi liquid. The spectral function $A(k,\omega)$ has a quasi-particle peak of weight $Z_k$ at the renormalised energy $\tilde\varepsilon_k$, with half width $\hbar/\tau_k$, on top of an incoherent background. The survival amplitude $\abs{iG^R(k,t)}$ first drops from 1 to about $Z_k$ as the incoherent part dephases, then decays as $Z_k e^{-t/\tau_k}$. Only close to the Fermi level does the quasi-particle complete many oscillations before it decays: the quality factor $\abs{\tilde\varepsilon_k}\tau_k/\hbar$ grows as $1/\abs{\varepsilon_k}$ down to energies of order $k_BT$." >}}
