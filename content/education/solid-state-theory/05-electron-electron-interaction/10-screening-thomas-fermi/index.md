---
title: "Screening I: dielectric function, Lindhard theory and the Thomas-Fermi limit"
section: "5.7"
description: "The dielectric function and the charge susceptibility of the electron gas, the Lindhard susceptibility of independent electrons, its long-wavelength Thomas-Fermi limit and the exponential screening of a point charge."
minutes: 30
weight: 100
---
In classical electrodynamics the polarisation of a medium and its dielectric constant are introduced phenomenologically. Here we want a microscopic derivation for the electron gas. The setup is the following: we bring an external charge into the electron gas. The mobile electrons respond, and the potential that is actually felt inside the system is the sum of the external potential and the potential of the rearranged electrons.

## 5.7.1 Dielectric function and susceptibility

An external charge density $\rho^{\mathrm{ext}}$ induces a charge density $\rho^{\mathrm{ind}}$ in the electron gas. The electrons feel the total potential $\Phi$, which obeys the Poisson equation with the total charge, $q^2\Phi(\vb q) = 4\pi\bigl(\rho^{\mathrm{ext}}(\vb q) + \rho^{\mathrm{ind}}(\vb q)\bigr)$ in Fourier space. For weak perturbations the induced charge is linear in the total potential, $\rho^{\mathrm{ind}}(\vb q) = \chi(\vb q)\,\Phi(\vb q)$, which defines the **susceptibility** $\chi(\vb q)$. Solving for $\Phi$ gives $\Phi(\vb q) = \Phi^{\mathrm{ext}}(\vb q)/\varepsilon(\vb q)$, with the external potential $\Phi^{\mathrm{ext}}(\vb q) = 4\pi\rho^{\mathrm{ext}}(\vb q)/q^2$ and the **dielectric function**

{{< box type="key" >}}
$$
\varepsilon(\vb q) = 1 - \frac{4\pi}{q^2}\,\chi(\vb q) . \tag{5.111}
$$
{{< /box >}}

The self-consistency is hidden in $\chi$: the induced charge depends on the total potential, which in turn contains the induced charge. The task is to compute $\chi(\vb q)$ for the electron gas.

## 5.7.2 Lindhard theory

We treat the electrons as independent particles in the total potential, $H = H_0 + H_1$ with $H_0 = -\hbar^2\nabla^2/2m$ and $H_1 = -e\,\phi(\vb r)$ for an electron of charge $-e$. In thermal equilibrium the one-particle density matrix of independent fermions is the Fermi function of the single-particle Hamiltonian, $f(H) = [e^{\beta(H - \mu)} + 1]^{-1}$, and the electron density is its diagonal, $n(\vb r) = 2\mel{\vb r}{f(H)}{\vb r}$ (the factor 2 counts the spin). We need $f(H)$ to first order in $H_1$. For $f(x) = x^n$ the first-order term of $(H_0 + H_1)^n$ is $\sum_{m=0}^{n-1}H_0^m H_1 H_0^{n-1-m}$, whose matrix element between eigenstates $\ket a$, $\ket b$ of $H_0$ is $(\varepsilon_a^n - \varepsilon_b^n)/(\varepsilon_a - \varepsilon_b)\,\mel{a}{H_1}{b}$. By linearity, for any $f$ that can be expanded in powers,

$$
\mel{a}{f(H_0 + H_1)}{b} \;=\; f(\varepsilon_a)\,\delta_{ab} \;+\; \frac{f(\varepsilon_a) - f(\varepsilon_b)}{\varepsilon_a - \varepsilon_b}\,\mel{a}{H_1}{b} \;+\; \mathcal{O}(H_1^2) , \tag{5.112}
$$

with the derivative $f'(\varepsilon_a)$ in place of the fraction for $\varepsilon_a = \varepsilon_b$. The eigenstates of $H_0$ are plane waves $\ket{\vb k}$ with $\varepsilon_{\vb k} = \hbar^2k^2/2m$ and occupations $f_{\vb k} = f(\varepsilon_{\vb k})$. With $\phi(\vb r) = \sum_{\vb q}\phi(\vb q)\,e^{i\vb q\cdot\vb r}$ the perturbation connects $\ket{\vb k}$ only to $\ket{\vb k + \vb q}$, with $\mel{\vb k+\vb q}{H_1}{\vb k} = -e\,\phi(\vb q)$. The Fourier component of the density, $n(\vb q) = \frac{2}{V}\sum_{\vb k}\mel{\vb k+\vb q}{f(H)}{\vb k}$, therefore changes to first order by

$$
\delta n(\vb q) \;=\; -\frac{2e}{V}\sum_{\vb k}\frac{f_{\vb k+\vb q} - f_{\vb k}}{\varepsilon_{\vb k+\vb q} - \varepsilon_{\vb k}}\;\phi(\vb q) . \tag{5.113}
$$

With $\rho^{\mathrm{ind}} = -e\,\delta n$ we can read off the

{{< box type="key" >}}
$$
\text{\textbf{Lindhard susceptibility}}\qquad
\chi(\vb q) = \frac{2e^2}{V}\sum_{\vb k}\frac{f_{\vb k+\vb q} - f_{\vb k}}{\varepsilon_{\vb k+\vb q} - \varepsilon_{\vb k}} . \tag{5.114}
$$
{{< /box >}}

Since $f$ decreases with energy, every term is negative, $\chi < 0$ and $\varepsilon(\vb q) > 1$: the electrons always screen. The numerator is non-zero only if one of the two states $\vb k$, $\vb k + \vb q$ is occupied and the other one empty. Screening is the creation of virtual particle-hole pairs across the Fermi surface, weighted with the inverse of their energy.

## 5.7.3 The Thomas-Fermi limit

For $q \to 0$ the fraction in Eq. (5.114) becomes the derivative $\partial f/\partial\varepsilon = -\partial f/\partial\mu$, and with $n_0 = \frac2V\sum_{\vb k}f_{\vb k}$

{{< box type="key" >}}
$$
\chi^{\mathrm{TF}} = \chi(q \to 0) = -e^2\,\frac{\partial n_0}{\partial \mu},
\qquad
\varepsilon^{\mathrm{TF}}(\vb q) = 1 + \frac{k_{\mathrm{TF}}^2}{q^2},
\qquad
k_{\mathrm{TF}}^2 = 4\pi e^2\,\frac{\partial n_0}{\partial \mu} . \tag{5.115}
$$
{{< /box >}}

$k_{\mathrm{TF}}$ is the **Thomas-Fermi wave number**. At $T = 0$, $\partial n_0/\partial\mu$ is the density of states at the Fermi energy, $mk_F/(\pi^2\hbar^2)$, so that $k_{\mathrm{TF}}^2 = 4mk_Fe^2/(\pi\hbar^2)$.

The result has a simple real-space interpretation. A potential with only small Fourier components varies slowly in space. Every region then behaves like a free electron gas whose parabola is shifted by the local potential energy $-e\phi(\vb r)$ and filled up to the common chemical potential $\mu$ (Fig. 5.12). The local density is $n_0(\mu + e\phi(\vb r))$, and to linear order the induced charge is $\rho^{\mathrm{ind}} = -e^2(\partial n_0/\partial\mu)\,\phi$, i.e. $\chi^{\mathrm{TF}}$. This local approximation is the original **Thomas-Fermi theory**. The Lindhard function contains it as its long-wavelength limit.

{{< fig src="fig5-12.svg" caption="**Figure 5.12:** Thomas-Fermi picture. In a slowly varying potential every region of space is treated as a free electron gas whose parabola is shifted by the local potential energy $-e\phi(\vb r)$ and filled up to the common chemical potential $\mu$." alt="Five parabolas along a position axis, shifted by a curved potential energy and all filled up to a common dashed chemical potential." width="540" >}}

{{< box type="example" title="Example 5.3: Screened point charge" >}}
For an external point charge $Q$,

$$
\Phi^{\mathrm{ext}}(\vb r) = \frac Qr
\quad\Longrightarrow\quad
\Phi^{\mathrm{ext}}(\vb q) = \frac{4\pi Q}{q^2}
\quad\Longrightarrow\quad
\Phi(\vb q) = \frac{\Phi^{\mathrm{ext}}(\vb q)}{\varepsilon^{\mathrm{TF}}(\vb q)} = \frac{4\pi Q}{q^2 + k_{\mathrm{TF}}^2} ,
$$

and the transformation back to real space gives

$$
\Phi(\vb r) = \frac Qr\,e^{-k_{\mathrm{TF}}r} . \tag{5.116}
$$

The electrons accumulate around (or are depleted from) the external charge and cut off its potential beyond the screening length $1/k_{\mathrm{TF}}$, see Fig. 5.13. This is the short-ranged effective interaction $V^{\mathrm{eff}}(r) \sim \frac1r e^{-\lambda r}$ that we used to motivate the Hubbard model in [Section 5.3.3](../05-models-in-second-quantization/). In typical metals $1/k_{\mathrm{TF}}$ is of the order of the interatomic distance.
{{< /box >}}

{{< fig src="fig5-13.svg" caption="**Figure 5.13:** Thomas-Fermi screening of a point charge $Q$ in the electron gas: bare Coulomb potential and screened potential Eq. (5.116)." alt="The bare potential Q over r and the faster decaying screened potential against k_TF times r, with a dashed line at r equal to the screening length." width="440" >}}

**Back to jellium.** With the screened interaction $4\pi e^2/(q^2 + k_{\mathrm{TF}}^2)$ in place of $4\pi e^2/q^2$, the problematic terms of [Eq. (5.103)](../09-electron-gas-in-hartree-fock/) become

$$
\sum_{\vb k,\vb q,\sigma}\frac{4\pi e^2}{q^2 + k_{\mathrm{TF}}^2}\,\bigl(n_0 - n_0\bigr)\,\delta_{\vb q,0}\;c^\dagger_{\vb k+\vb q,\sigma}c_{\vb k\sigma} = 0 , \tag{5.117}
$$

and the cancellation between the Hartree potential and the positive background is now a subtraction of two finite quantities.

This repair is not fully consistent: we used Hartree-Fock for the interacting problem, but the screening was derived for non-interacting electrons.
