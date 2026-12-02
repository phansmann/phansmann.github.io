---
title: "Basic Ideas of Density Functional Theory"
section: "5.8"
description: "The energy as a functional of the density by constrained search, the universal functional, the Kohn-Sham decomposition with the non-interacting kinetic energy, the Kohn-Sham equations and the local density approximation."
minutes: 30
weight: 120
---
Density functional theory (DFT) is the most successful tool for the simulation of real materials. It starts from the full Hamiltonian [Eq. (5.1)](../01-interacting-many-electron-problem/),

$$
H = \hat T + \hat V + \hat U ,
\qquad
\hat T = \sum_{i=1}^{N_e}\frac{\vb p_i^2}{2m},
\quad
\hat V = \sum_{i=1}^{N_e}V(\vb r_i),
\quad
\hat U = \frac12\sum_{i\neq j}\frac{e^2}{\abs{\vb r_i - \vb r_j}} , \tag{5.121}
$$

but it does not target its eigenfunctions. Only the external potential $V$ distinguishes one material from another, while $\hat T$ and $\hat U$ are the same for all of them. The central quantity is the **ground-state density**

$$
\begin{align}
n_0(\vb r) &= \mel{\psi_0}{\sum_{i=1}^{N_e}\delta(\vb r - \vb r_i)}{\psi_0} \notag \\
&= \int\dd^3r_1\cdots\dd^3r_{N_e}\;\psi_0^*(\vb r_1,\ldots,\vb r_{N_e})\sum_{i=1}^{N_e}\delta(\vb r - \vb r_i)\,\psi_0(\vb r_1,\ldots,\vb r_{N_e}) , \tag{5.122}
\end{align}
$$

a function of three coordinates instead of $3N_e$.

## 5.8.1 The energy as a functional of the density

We split the minimisation of $\mel{\psi}{H}{\psi}$ over all normalised $N_e$-electron states into two steps (**constrained search**, Levy 1979). First we minimise over all states $\psi \to n$ that have a given density $n(\vb r)$, then over $n$. The external potential enters only through $\mel{\psi}{\hat V}{\psi} = \int\dd^3r\,V(\vb r)\,n(\vb r)$, which is the same for all $\psi \to n$. Therefore

{{< box type="key" >}}
$$
E_0 = \min_{n}\Bigl(F\{n\} + \int\dd^3r\,V(\vb r)\,n(\vb r)\Bigr),
\qquad
F\{n\} = \min_{\psi\to n}\mel{\psi}{\hat T + \hat U}{\psi} . \tag{5.123}
$$
{{< /box >}}

The functional $F\{n\}$ is **universal**: it does not depend on $V$ and is the same for every material. The ground-state energy is the minimum of $E\{n\} = F\{n\} + \int V n$, and the minimising density is the ground-state density $n_0(\vb r)$. For any trial density, $E\{n\} \geq E_0$. The ground-state density is therefore found from the variational principle with the constraint $\int\dd^3r\,n(\vb r) = N_e$ and a Lagrange parameter $\mu$:

{{< box type="key" >}}
$$
\delta\left[E\{n(\vb r)\} - \mu\left(\int\dd^3r\,n(\vb r) - N_e\right)\right] = 0 . \tag{5.124}
$$
{{< /box >}}

Hohenberg and Kohn (1964) showed in addition that $n_0(\vb r)$ determines the external potential up to a constant, and with it the full Hamiltonian. All ground-state properties are thus functionals of $n_0$.

## 5.8.2 Kohn-Sham decomposition of the functional

The problem is that we do not know $F\{n\}$. Kohn and Sham split off the parts that can be computed. For non-interacting electrons the minimising states in Eq. (5.123) are Slater determinants of orthonormal orbitals $\varphi_i(\vb r)$ with $n(\vb r) = \sum_{i=1}^{N_e}\abs{\varphi_i(\vb r)}^2$, and their kinetic energy

$$
T_s\{n\} = \sum_{i=1}^{N_e}\int\dd^3r\,\varphi_i^*(\vb r)\left(-\frac{\hbar^2}{2m}\nabla^2\right)\varphi_i(\vb r) \tag{5.125}
$$

is known once the orbitals are known. From [Section 5.5](../08-hartree-fock-approximation/) we know that the interaction contains the classical electrostatic (Hartree) energy of the charge distribution. Everything else is collected in the **exchange-correlation functional** $E_{\mathrm{xc}}$, which is defined by

$$
F\{n\} = T_s\{n\} + \frac{e^2}{2}\int\dd^3r\,\dd^3r'\,\frac{n(\vb r)\,n(\vb r')}{\abs{\vb r - \vb r'}} + E_{\mathrm{xc}}\{n\} . \tag{5.126}
$$

$E_{\mathrm{xc}}$ contains the exchange energy, all correlations, and the difference between the true kinetic energy and $T_s$.

## 5.8.3 The Kohn-Sham equations

We minimise $E\{n\}$ with Eq. (5.126) by varying the orbitals $\varphi_i^*(\vb r)$ instead of the density, with one Lagrange multiplier $\varepsilon_i$ for the normalisation of each orbital. With $\delta n(\vb r')/\delta\varphi_i^*(\vb r) = \varphi_i(\vb r)\,\delta(\vb r - \vb r')$ every term gives a potential acting on $\varphi_i$, and we obtain the

{{< box type="key" >}}
$$
\text{\textbf{Kohn-Sham equations}}\qquad
\left(-\frac{\hbar^2}{2m}\nabla^2 + V_{\mathrm{eff}}(\vb r)\right)\varphi_i(\vb r) = \varepsilon_i\,\varphi_i(\vb r) , \tag{5.127}
$$
{{< /box >}}

with the effective potential

$$
V_{\mathrm{eff}}(\vb r) = V(\vb r) + e^2\int\dd^3r'\,\frac{n(\vb r')}{\abs{\vb r - \vb r'}} + \frac{\delta E_{\mathrm{xc}}\{n\}}{\delta n(\vb r)} . \tag{5.128}
$$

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
\;\longrightarrow\;\cdots \tag{5.129}
$$

until the density no longer changes. This is very similar to the Hartree-Fock cycle of [Section 5.5.2](../08-hartree-fock-approximation/).

## 5.8.4 The local density approximation

There is an elephant in the room: $E_{\mathrm{xc}}\{n(\vb r)\}$. To be clear, if we knew $E_{\mathrm{xc}}\{n(\vb r)\}$ exactly, we would be able to calculate the ground-state energy and density exactly. Unfortunately we do not. So how can we approximate it?

The **local density approximation** (LDA) treats every volume element as a piece of homogeneous electron gas with the local density $n(\vb r)$,

{{< box type="key" >}}
$$
E_{\mathrm{xc}}^{\mathrm{LDA}}\{n\} = \int\dd^3r\,n(\vb r)\,\varepsilon_{\mathrm{xc}}\bigl(n(\vb r)\bigr) , \tag{5.130}
$$
{{< /box >}}

where $\varepsilon_{\mathrm{xc}}(n)$ is the exchange-correlation energy per electron of the homogeneous electron gas of density $n$. Its exchange part we know from the Hartree-Fock treatment of the electron gas, [Eq. (5.109)](../09-electron-gas-in-hartree-fock/): with $n = k_F^3/(3\pi^2)$ it is $\varepsilon_{\mathrm x}(n) = -\frac{3e^2}{4\pi}(3\pi^2n)^{1/3}$. The correlation part is known from quantum Monte Carlo calculations of the electron gas (Ceperley and Alder 1980), in parametrised form. Despite its simplicity the local density approximation works surprisingly well for a large class of materials. It fails where the physics is dominated by strong local correlations, as in the large-$U$ regime of the Hubbard dimer of [Section 5.4.5](../07-hubbard-dimer-strong-interaction/).

## References

- D. M. Ceperley and B. J. Alder, Ground State of the Electron Gas by a Stochastic Method, *Physical Review Letters* **45**, 566-569 (1980), [doi:10.1103/PhysRevLett.45.566](https://doi.org/10.1103/PhysRevLett.45.566).
- P. Hohenberg and W. Kohn, Inhomogeneous Electron Gas, *Physical Review* **136**, B864-B871 (1964), [doi:10.1103/PhysRev.136.B864](https://doi.org/10.1103/PhysRev.136.B864).
- M. Levy, Universal variational functionals of electron densities, first-order density matrices, and natural spin-orbitals and solution of the v-representability problem, *Proceedings of the National Academy of Sciences of the USA* **76**, 6062-6065 (1979), [doi:10.1073/pnas.76.12.6062](https://doi.org/10.1073/pnas.76.12.6062).
