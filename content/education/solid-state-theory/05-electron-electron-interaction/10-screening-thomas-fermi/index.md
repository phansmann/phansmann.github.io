---
title: "Screening I: dielectric function and Thomas-Fermi theory"
section: "5.7"
description: "The dielectric function and the charge susceptibility of the electron gas, Thomas-Fermi theory and the exponential screening of a point charge."
minutes: 25
weight: 100
---
The presentation in this section follows Czycholl (2023, Sec. 6.6) closely.

In classical electrodynamics the polarisation of a medium and its dielectric constant are introduced phenomenologically. Here we want a microscopic derivation for the electron gas. The setup is the following: we bring an external charge into the electron gas. The mobile electrons respond, and the potential that is actually felt inside the system is the sum of the external potential and the potential of the rearranged electrons.

## 5.7.1 Dielectric function and susceptibility

We need the external potential $\Phi^{\mathrm{ext}}$ and the total potential $\Phi$, as well as the external charge density $\rho^{\mathrm{ext}}$, the induced charge density $\rho^{\mathrm{ind}}$ and the total charge density $\rho = \rho^{\mathrm{ext}} + \rho^{\mathrm{ind}}$. In Fourier space they are related by

$$
\begin{align}
\Phi^{\mathrm{ext}}(\vb q) &= \varepsilon(\vb q)\,\Phi(\vb q) && \text{(definition of the \textbf{dielectric function})}, \notag \\
q^2\,\Phi^{\mathrm{ext}}(\vb q) &= 4\pi\,\rho^{\mathrm{ext}}(\vb q) && \text{(Poisson equation, external)}, \notag \\
q^2\,\Phi(\vb q) &= 4\pi\,\rho(\vb q) && \text{(Poisson equation, total)}, \notag \\
\rho^{\mathrm{ind}}(\vb q) &= \rho(\vb q) - \rho^{\mathrm{ext}}(\vb q) = \chi(\vb q)\,\Phi(\vb q) && \text{(definition of the \textbf{susceptibility})}. \tag{5.109}
\end{align}
$$

The susceptibility $\chi(\vb q)$ is a response function: it tells us how much charge is induced by a given total potential, to linear order. Combining the four relations gives our target:

{{< box type="key" >}}
$$
\varepsilon(\vb q) = 1 - \frac{4\pi}{q^2}\,\chi(\vb q) = 1 - \frac{4\pi}{q^2}\,\frac{\rho^{\mathrm{ind}}(\vb q)}{\Phi(\vb q)} . \tag{5.110}
$$
{{< /box >}}

Note the self-consistency hidden in $q^2\Phi(\vb q) = 4\pi\bigl(\rho^{\mathrm{ext}}(\vb q) + \rho^{\mathrm{ind}}(\vb q)\bigr)$: the total potential depends on the induced charge, which in turn is caused by the total potential. The task is to compute $\rho^{\mathrm{ind}}$ for a given $\Phi$.

## 5.7.2 Thomas-Fermi theory

Solving the full many-electron Schrödinger equation in the presence of $\Phi$ is impossible. We start instead from a *single-particle* Schrödinger equation for an electron (charge $-e$) in the total electrostatic potential $\phi(\vb r)$,

$$
\displaystyle -\frac{\hbar^2\nabla^2}{2m}\,\psi_i(\vb r) - e\,\phi(\vb r)\,\psi_i(\vb r) = \varepsilon_i\,\psi_i(\vb r) . \tag{5.111}
$$

**Approximation 1.** We assume that $\phi(\vb r)$ varies slowly in space. The system can then be divided into subsystems that are small enough for $\phi$ to be constant within each of them, yet large enough to be treated as a free electron gas in thermal equilibrium. In each subsystem the free-electron parabola is simply shifted by the local potential energy $-e\phi(\vb r)$, while the chemical potential $\mu$ is the same everywhere (Fig. 5.12). The local electron density is

$$
n(\vb r) = \int\frac{\dd^3k}{4\pi^3}\,\frac{1}{e^{\beta\left(\frac{\hbar^2k^2}{2m} - e\phi(\vb r) - \mu\right)} + 1} . \tag{5.112}
$$

Without the potential the density is $n_0(\mu) = \int\frac{\dd^3k}{4\pi^3}\bigl[e^{\beta(\hbar^2k^2/2m - \mu)} + 1\bigr]^{-1}$. The potential therefore acts as a position-dependent shift of the chemical potential,

$$
n(\vb r) = n_0\bigl(\mu + e\phi(\vb r)\bigr) . \tag{5.113}
$$

{{< fig src="fig5-12.svg" caption="**Figure 5.12:** Approximation 1 of Thomas-Fermi theory. In a slowly varying potential every region of space is treated as a free electron gas whose parabola is shifted by the local potential energy $-e\phi(\vb r)$ and filled up to the common chemical potential $\mu$." alt="Five parabolas along a position axis, shifted by a curved potential energy and all filled up to a common dashed chemical potential." width="540" >}}

**Approximation 2.** For weak potentials we linearise in $\phi(\vb r)$. The induced charge density is

$$
\rho^{\mathrm{ind}}(\vb r) = -e\Bigl(n_0\bigl(\mu + e\phi(\vb r)\bigr) - n_0(\mu)\Bigr) \simeq -e^2\,\frac{\partial n_0}{\partial \mu}\,\phi(\vb r) . \tag{5.114}
$$

Comparison with Eq. (5.109) gives a susceptibility that does not depend on $\vb q$, and with Eq. (5.110)

{{< box type="key" >}}
$$
\chi^{\mathrm{TF}} = -e^2\,\frac{\partial n_0}{\partial \mu},
\qquad
\varepsilon^{\mathrm{TF}}(\vb q) = 1 + \frac{4\pi e^2}{q^2}\,\frac{\partial n_0}{\partial \mu} = 1 + \frac{k_{\mathrm{TF}}^2}{q^2},
\qquad
k_{\mathrm{TF}}^2 = 4\pi e^2\,\frac{\partial n_0}{\partial \mu} . \tag{5.115}
$$
{{< /box >}}

$k_{\mathrm{TF}}$ is the **Thomas-Fermi wave number**. At $T = 0$, $\partial n_0/\partial\mu$ is the density of states at the Fermi energy, $mk_F/(\pi^2\hbar^2)$, so that $k_{\mathrm{TF}}^2 = 4mk_Fe^2/(\pi\hbar^2)$.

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

**Back to jellium.** With the screened interaction $4\pi e^2/(q^2 + k_{\mathrm{TF}}^2)$ in place of $4\pi e^2/q^2$, the problematic terms of [Eq. (5.101)](../09-electron-gas-in-hartree-fock/) become

$$
\sum_{\vb k,\vb q,\sigma}\frac{4\pi e^2}{q^2 + k_{\mathrm{TF}}^2}\,\bigl(n_0 - n_0\bigr)\,\delta_{\vb q,0}\;c^\dagger_{\vb k-\vb q,\sigma}c_{\vb k\sigma} = 0 , \tag{5.117}
$$

and the cancellation between the Hartree potential and the positive background is now a subtraction of two finite quantities.

{{< box type="remark" >}}
A critical remark is in order. We used Hartree-Fock for the interacting problem, but the screening that repairs it was derived from an approximation that assumes non-interacting electrons. One could think of introducing self-consistency in a combined Hartree-Fock and Thomas-Fermi scheme. This is not worthwhile, because the Thomas-Fermi approximation itself is not good enough. Its weak point is Approximation 1, which is dubious and, as we will see now, unnecessary: it can be avoided by simple perturbation theory.
{{< /box >}}

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
