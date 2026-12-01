---
title: "Basic Ideas of Density Functional Theory"
section: "5.8"
description: "The Hohenberg-Kohn theorem, the decomposition of the energy functional, the Kohn-Sham equations and the local density approximation."
minutes: 40
weight: 120
---
The presentation in this section follows Czycholl (2023, Sec. 6.5) closely.

Density functional theory (DFT) is the most successful tool for the simulation of real materials. It starts from the full Hamiltonian [Eq. (5.1)](../01-interacting-many-electron-problem/),

$$
H = \sum_{i=1}^{N_e}\frac{\vb p_i^2}{2m} + \sum_{i=1}^{N_e}V(\vb r_i) + \frac12\sum_{i\neq j}\frac{e^2}{\abs{\vb r_i - \vb r_j}} , \tag{5.131}
$$

but it does not target its eigenfunctions. The central quantity is the **ground-state density**

$$
\begin{align}
n_0(\vb r) &= \mel{\psi_0}{\sum_{i=1}^{N_e}\delta(\vb r - \vb r_i)}{\psi_0} \notag \\
&= \int\dd^3r_1\cdots\dd^3r_{N_e}\;\psi_0^*(\vb r_1,\ldots,\vb r_{N_e})\sum_{i=1}^{N_e}\delta(\vb r - \vb r_i)\,\psi_0(\vb r_1,\ldots,\vb r_{N_e}) , \tag{5.132}
\end{align}
$$

a function of three coordinates instead of $3N_e$.

## 5.8.1 The Hohenberg-Kohn theorem

{{< box type="key" >}}
**Hohenberg-Kohn theorem:** the ground-state energy is a unique functional of the ground-state density,

$$
E_0 = E\{n_0(\vb r)\} . \tag{5.133}
$$
{{< /box >}}

That every many-body state has an energy and a density is trivial,

$$
E\{\ket\psi\} = \frac{\mel{\psi}{H}{\psi}}{\braket{\psi}{\psi}},
\qquad
n(\vb r) = \mel{\psi}{\sum_i\delta(\vb r - \vb r_i)}{\psi} . \tag{5.134}
$$

The statement of the theorem is that for the ground state this relation can be inverted: the density $n_0(\vb r)$ determines $\ket{\psi_0}$ and with it $E_0 = E\{n_0\} = E\{\ket{\psi_0}\}$.

**Proof (by contradiction).** Assume that there are two different ground states $\ket\psi$ and $\ket{\psi'}$ with the same density,

$$
n(\vb r) = \mel{\psi}{\sum_i\delta(\vb r - \vb r_i)}{\psi} = \mel{\psi'}{\sum_i\delta(\vb r - \vb r_i)}{\psi'} = n'(\vb r) .
$$

If the ground state is non-degenerate, $\ket\psi$ and $\ket{\psi'}$ must be ground states of different Hamiltonians $H$ and $H'$. At fixed electron number $N_e$ the kinetic energy and the interaction are the same, so $H$ and $H'$ can differ only in the external potential, $V(\vb r) \neq V'(\vb r)$. Since $\ket{\psi'}$ is not the ground state of $H$,

$$
E = \mel{\psi}{H}{\psi} < \mel{\psi'}{H}{\psi'} = \mel{\psi'}{H' - V' + V}{\psi'} = E' + \int\dd^3r\,\bigl(V(\vb r) - V'(\vb r)\bigr)\,n'(\vb r) , \tag{5.135}
$$

and in the same way, with the roles exchanged,

$$
E' < E + \int\dd^3r\,\bigl(V'(\vb r) - V(\vb r)\bigr)\,n(\vb r) . \tag{5.136}
$$

Adding the two inequalities for $n(\vb r) = n'(\vb r)$ gives the contradiction

$$
E + E' < E' + E .
$$

Hence two different external potentials cannot produce the same ground-state density, and $n_0(\vb r)$ uniquely determines the ground-state energy.

**Variational principle.** For any trial state $\ket\psi$ with density $n(\vb r)$ we have $E_0 = E\{n_0(\vb r)\} \leq \mel{\psi}{H}{\psi} = E\{n(\vb r)\}$. The ground-state density can therefore be found by minimising the functional, $\delta E\{n(\vb r)\} = 0$, under the constraint $\int\dd^3r\,n(\vb r) = N_e$. The constraint is taken into account with a Lagrange parameter $\mu$:

{{< box type="key" >}}
$$
\delta\left[E\{n(\vb r)\} - \mu\left(\int\dd^3r\,n(\vb r) - N_e\right)\right] = 0 . \tag{5.137}
$$
{{< /box >}}

## 5.8.2 Decomposition of the energy functional

The problem is that we do not know the functional $E\{n(\vb r)\}$. We can start by decomposing it into kinetic, potential and interaction energy,

$$
E\{n(\vb r)\} = T\{n(\vb r)\} + V\{n(\vb r)\} + U\{n(\vb r)\} , \tag{5.138}
$$

with

$$
\begin{align}
T\{n(\vb r)\} &= \mel{\psi}{\sum_{i=1}^{N_e}\frac{\vb p_i^2}{2m}}{\psi} && \text{(not an explicit expression in }n(\vb r)\text{)}, \notag \\
V\{n(\vb r)\} &= \mel{\psi}{\sum_{i=1}^{N_e}V(\vb r_i)}{\psi} = \int\dd^3r\,V(\vb r)\,n(\vb r) && \text{(explicit)}, \notag \\
U\{n(\vb r)\} &= \mel{\psi}{\frac{e^2}{2}\sum_{i\neq j}\frac{1}{\abs{\vb r_i - \vb r_j}}}{\psi} && \text{(not an explicit expression in }n(\vb r)\text{)}. \tag{5.139}
\end{align}
$$

For the interaction we can proceed a bit further, because we know from [Section 5.5](../08-hartree-fock-approximation/) that there is a Hartree contribution, the classical electrostatic energy of the charge density. We split it off and collect everything else in a new unknown functional, the **exchange-correlation functional** $E_{\mathrm{xc}}$:

$$
U\{n(\vb r)\} = \underbrace{\frac{e^2}{2}\int\dd^3r\,\dd^3r'\,\frac{n(\vb r)\,n(\vb r')}{\abs{\vb r - \vb r'}}}_{\text{Hartree part}} + E_{\mathrm{xc}}\{n(\vb r)\} . \tag{5.140}
$$

But now we are stuck again. We know neither $T\{n(\vb r)\}$ nor $E_{\mathrm{xc}}\{n(\vb r)\}$.

## 5.8.3 The Kohn-Sham equations

If the electrons were non-interacting, the functional would be easier. For

$$
H_0 = \sum_{i=1}^{N_e}\frac{\vb p_i^2}{2m} + \sum_{i=1}^{N_e}\tilde V(\vb r_i) \tag{5.141}
$$

with some potential $\tilde V$ the eigenfunctions are Slater determinants of single-particle wave functions $\varphi_i(\vb r)$, and

$$
\psi^{\mathrm{SD}}(\vb r_1,\ldots,\vb r_{N_e}) = \frac{1}{\sqrt{N_e!}}\det\bigl[\varphi_i(\vb r_j)\bigr],
\qquad
n(\vb r) = \mel{\psi^{\mathrm{SD}}}{\sum_{i=1}^{N_e}\delta(\vb r - \vb r_i)}{\psi^{\mathrm{SD}}} = \sum_{i=1}^{N_e}\abs{\varphi_i(\vb r)}^2 . \tag{5.142}
$$

The energy functional would then be

$$
E\{n(\vb r)\} = \underbrace{\sum_{i=1}^{N_e}\left(-\frac{\hbar^2}{2m}\right)\int\dd^3r\,\varphi_i^*(\vb r)\,\nabla^2\varphi_i(\vb r)}_{T\{n(\vb r)\}\ ?} + \int\dd^3r\,\tilde V(\vb r)\,n(\vb r) . \tag{5.143}
$$

While the first term is still not *explicitly* a functional of the density, the $\varphi_i(\vb r)$ are *implicitly* defined by $n(\vb r) = \sum_i\abs{\varphi_i(\vb r)}^2$.

*Idea* (Kohn and Sham): let us assume that we can use this implicit form of $T\{n(\vb r)\}$ also for the interacting system. The difference between the true kinetic energy and this expression is absorbed into the definition of the unknown $E_{\mathrm{xc}}$. Then

$$
\begin{align}
E\{n(\vb r)\} = &\sum_{i=1}^{N_e}\left(-\frac{\hbar^2}{2m}\right)\int\dd^3r\,\varphi_i^*(\vb r)\,\nabla^2\varphi_i(\vb r) + \int\dd^3r\,V(\vb r)\,n(\vb r) \notag \\
&+ \frac{e^2}{2}\int\dd^3r\,\dd^3r'\,\frac{n(\vb r)\,n(\vb r')}{\abs{\vb r - \vb r'}} + E_{\mathrm{xc}}\{n(\vb r)\} , \tag{5.144}
\end{align}
$$

where the single-particle functions $\varphi_i(\vb r)$ are those for which $n(\vb r) = \sum_{i=1}^{N_e}\varphi_i^*(\vb r)\varphi_i(\vb r)$. But how do we calculate them? We remember that $E\{n(\vb r)\}$ should be minimal. Instead of varying the density we can vary the $\varphi_i^*(\vb r)$, with the condition that the $\varphi_i$ are normalised, which introduces one Lagrange multiplier $\varepsilon_i$ per function:

$$
\frac{\delta}{\delta\varphi_i^*(\vb r)}\left(E\{n(\vb r)\} - \sum_{j=1}^{N_e}\varepsilon_j\left(\int\dd^3r'\,\abs{\varphi_j(\vb r')}^2 - 1\right)\right) = 0 . \tag{5.145}
$$

With $\delta n(\vb r')/\delta\varphi_i^*(\vb r) = \varphi_i(\vb r)\,\delta(\vb r - \vb r')$ the variation of Eq. (5.144) gives term by term

$$
\Bigl(-\frac{\hbar^2}{2m}\nabla^2 + \underbrace{V(\vb r) + e^2\int\dd^3r'\,\frac{n(\vb r')}{\abs{\vb r - \vb r'}} + \frac{\delta E_{\mathrm{xc}}\{n(\vb r)\}}{\delta n(\vb r)}}_{V_{\mathrm{eff}}(\vb r)} - \varepsilon_i\Bigr)\varphi_i(\vb r) = 0 , \tag{5.146}
$$

where the factor $\tfrac12$ of the Hartree energy has been cancelled by the two equal contributions from $n(\vb r)$ and $n(\vb r')$. These are the

{{< box type="key" >}}
$$
\text{\textbf{Kohn-Sham equations}}\qquad
\left(-\frac{\hbar^2}{2m}\nabla^2 + V_{\mathrm{eff}}(\vb r)\right)\varphi_i(\vb r) = \varepsilon_i\,\varphi_i(\vb r) . \tag{5.147}
$$
{{< /box >}}

They have the form of the Schrödinger equation of an auxiliary single-particle problem. The $\varphi_i(\vb r)$ and $\varepsilon_i$ do *not* have a direct physical meaning (different from Hartree-Fock). They are auxiliary quantities, introduced to formulate the kinetic energy functional and as Lagrange parameters. Nevertheless, in practice the $\varepsilon_i$ are routinely interpreted as the band structure of the material, often with remarkable success.

For a given choice of $E_{\mathrm{xc}}\{n(\vb r)\}$ the calculation is done self-consistently, since $V_{\mathrm{eff}}$ depends on the density:

$$
n^{\mathrm{start}}(\vb r)
\;\longrightarrow\;
V_{\mathrm{eff}}(\vb r)
\;\longrightarrow\;
\varphi_i(\vb r),\ \varepsilon_i
\;\longrightarrow\;
n^{\mathrm{new}}(\vb r) = \sum_{i=1}^{N_e}\abs{\varphi_i(\vb r)}^2
\;\longrightarrow\;
V_{\mathrm{eff}}(\vb r)
\;\longrightarrow\;\cdots \tag{5.148}
$$

until the density no longer changes. This is very similar to the Hartree-Fock cycle of [Section 5.5.3](../08-hartree-fock-approximation/).

## 5.8.4 The local density approximation

There is an elephant in the room: $E_{\mathrm{xc}}\{n(\vb r)\}$. To be clear, if we knew $E_{\mathrm{xc}}\{n(\vb r)\}$ exactly, we would be able to calculate the ground-state energy and density exactly. Unfortunately we do not. So how can we approximate it?

We do know the exchange energy of the homogeneous electron gas in Hartree-Fock approximation, [Eq. (5.107)](../09-electron-gas-in-hartree-fock/). In the electron gas the density $n_0$ and the Fermi momentum are related analytically through the volume of the Fermi sphere, $n_0 = N_e/V = k_F^3/(3\pi^2)$, so that

$$
E_{\mathrm x} = -\frac{3e^2}{4\pi}\,N_e\,k_F = -\frac{3e^2}{4\pi}\,V\,n_0\,\bigl(3\pi^2n_0\bigr)^{1/3} . \tag{5.149}
$$

The idea is now to use this expression *locally*, also for an inhomogeneous system: every volume element $\dd^3r$ contributes the exchange energy of a homogeneous electron gas with the local density $n(\vb r)$,

$$
E_{\mathrm{xc}}\{n(\vb r)\} \approx -\frac{3e^2}{4\pi}\,\bigl(3\pi^2\bigr)^{1/3}\int\dd^3r\,\bigl(n(\vb r)\bigr)^{4/3} . \tag{5.150}
$$

The corresponding contribution to the effective potential is

{{< box type="key" >}}
$$
\frac{\delta E_{\mathrm{xc}}}{\delta n(\vb r)} = V_{\mathrm x}(\vb r) = -e^2\left(\frac3\pi\right)^{1/3}\bigl(n(\vb r)\bigr)^{1/3} , \tag{5.151}
$$
{{< /box >}}

which is only a function of the local density. This is the **local density approximation** (LDA), here in its simplest, exchange-only form. In practical calculations one adds to Eq. (5.150) the correlation energy of the homogeneous electron gas, which is known numerically to high accuracy. Despite its simplicity the local density approximation works surprisingly well for a large class of materials. It fails where the physics is dominated by strong local correlations, as in the large-$U$ regime of the Hubbard dimer of [Section 5.4.5](../07-hubbard-dimer-strong-interaction/).

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
