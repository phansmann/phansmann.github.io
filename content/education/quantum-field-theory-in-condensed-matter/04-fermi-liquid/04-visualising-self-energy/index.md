---
title: "Green's Functions of the Fermi Liquid II: visualising the self-energy"
section: "4.2"
description: "Spectral function of a tight-binding chain with a Fermi-liquid self-energy: lifetime broadening, band flattening by Z, and incoherent bands."
minutes: 15
weight: 40
---
## 4.2.2 Visualising effects of the self-energy

How does such a Fermi-liquid self-energy influence the spectral function

$$
\begin{align*}
A(\vb p,\omega) = -\frac1\pi\operatorname{Im}G^R_{\mathrm{FL}}(\vb p,\omega)\;?
\end{align*}
$$

We consider a simple chain with lattice momentum $k$ instead of $\vb p$ and the tight-binding dispersion Eq. (2.6), $\varepsilon_k = 2t\cos k$ (with $t < 0$, we take $\abs{t} = 0.5\,\mathrm{eV}$), so that

$$
\begin{align*}
G^R_{\mathrm{FL}}(k,\omega) = \frac{1}{\omega - \varepsilon_k - \Sigma_{\mathrm{FL}}(k,\omega) + i\delta} .
\end{align*}
$$

**Lifetime.** First we consider only the lifetime effect and assume

$$
\begin{align*}
\operatorname{Re}\Sigma_{\mathrm{FL}} = 0 ,
\qquad
\operatorname{Im}\Sigma_{\mathrm{FL}} = -\bigl(a\,\omega^2 + b\,(k_BT)^2\bigr) ,
\qquad k_BT = 1/\beta .
\end{align*}
$$

Figure 4.1 shows the result. At low temperature (top row) the spectral weight is smeared out more and more with increasing distance from $\mu$, while it stays sharp at the Fermi level. At high temperature (bottom row) the thermal term smears out the band everywhere. For orientation, $1\,\mathrm{eV}/k_B\approx11\,600\,\mathrm{K}$.

{{< fig src="fig4-1.svg" width="780" caption="**Figure 4.1:** Spectral function $A(k,\omega)$ of a chain, $\varepsilon_k = 2t\cos k$ with $t = -0.5\,\mathrm{eV}$ (dashed: non-interacting band), with $\operatorname{Re}\Sigma = 0$ and $\operatorname{Im}\Sigma = -(a\omega^2 + b(k_BT)^2)$, $b = 1\,\mathrm{eV}^{-1}$. Columns: $a = 0$, $0.1$, $1$, $10\,\mathrm{eV}^{-1}$. Top row: $\beta = 1000\,\mathrm{eV}^{-1}$ ($T\approx12\,\mathrm{K}$), increasing smearing away from $\mu = 0$. Bottom row: $\beta = 2\,\mathrm{eV}^{-1}$, thermal smearing. A broadening $\delta = 0.01\,\mathrm{eV}$ is added for plotting." alt="Eight colour maps of the spectral function of a chain versus k and omega: four values of a in columns, low and high temperature in rows." >}}

**Mass renormalisation and higher orders.** Now we add a real part with a linear and a cubic term,

$$
\begin{align*}
\operatorname{Re}\Sigma_{\mathrm{FL}}(\omega) = -\alpha\,\omega + \gamma\,\omega^3 ,
\end{align*}
$$

which has $\partial_\omega\operatorname{Re}\Sigma(0) = -\alpha$ and therefore $Z = 1/(1 + \alpha)$. Figure 4.2 shows two effects. Close to the Fermi level the band is flattened: the slope at $k_F$ is reduced by the factor $Z$, and the quasi-particle is heavier. This quasi-particle picture is meaningful only in a low-energy window around $\mu$. Further away, new poles appear. The poles of $G$ are the solutions of

$$
\begin{align*}
\operatorname{Re}\Sigma(\omega) = \omega - \varepsilon_k ,
\end{align*}
$$

and because of the higher-order contribution this equation has two more solutions at large $\abs{\omega}$ (right panel). They form the incoherent, non-quasi-particle part of $A(k,\omega)$, which carries the weight $1 - Z$ of Eq. (4.10). The Hubbard bands of a strongly correlated metal are an example. The cubic self-energy is a model valid near $\omega = 0$ only. A real self-energy decays at large $\abs{\omega}$, but the mechanism for the additional poles is the same.

{{< fig src="fig4-2.svg" width="780" caption="**Figure 4.2:** Left: spectral function of the chain of Fig. 4.1 with $\operatorname{Re}\Sigma = -\alpha\omega + \gamma\omega^3$, $\alpha = 1$, $\gamma = 0.8\,\mathrm{eV}^{-2}$ ($Z = 1/2$), and $\operatorname{Im}\Sigma$ with $a = 0.1\,\mathrm{eV}^{-1}$, $\beta = 1000\,\mathrm{eV}^{-1}$. The quasi-particle band has half the bandwidth of the non-interacting band (dashed), and two incoherent bands appear at higher energies. Right: graphical solution of $\operatorname{Re}\Sigma(\omega) = \omega - \varepsilon_k$ at $k = k_F = \pi/2$ and at $k = 0.3\pi$. The middle intersection is the quasi-particle, the outer ones belong to the incoherent bands." alt="Left: spectral function with a flattened quasi-particle band and two incoherent bands. Right: the real part of the self-energy and the lines omega minus epsilon_k, with three intersections." >}}

{{< sim name="fl-selfenergy" widget="true" caption="**Interactive:** spectral function of a square lattice, $\varepsilon_k = 2t(\cos k_x + \cos k_y) + 4t'\cos k_x\cos k_y - \mu$, with a local, causal model self-energy. In the Fermi-liquid model $-\operatorname{Im}\Sigma(\omega) = a[\omega^2 + \pi^2(k_BT)^2]$ up to a smooth cutoff, fixed by the quasi-particle weight $Z$ at $T = 0$. The second model adds two side peaks to $-\operatorname{Im}\Sigma$, which turn the incoherent weight $1 - Z$ into lower and upper Hubbard bands. Near $\omega = 0$ the band follows $Z\varepsilon_k$ (dotted), the Fermi surface stays at the bare one (Luttinger), and the slope of $\operatorname{Re}\Sigma$ at $\omega = 0$ matches that of $\operatorname{Im}\Sigma(i\omega_n)$ at small Matsubara frequencies." >}}
