---
title: "Introduction I: switching on the interaction"
section: "4.1"
description: "The Gedanken experiment of switching on the Coulomb interaction in the Fermi gas, adiabatic connection, and the quasi-electron."
minutes: 15
weight: 10
---
## 4.1.1 A Gedanken experiment: switching on the interaction

We start with a Gedanken experiment that departs from the non-interacting Fermi gas of **naked electrons**,

$$
\begin{align*}
\hat H_0 = \sum_{\vb p\sigma}\frac{p^2}{2m}\,\cre{\vb p\sigma}\ann{\vb p\sigma} = \sum_{\vb p\sigma}\varepsilon_{\vb p}\,\hat n_{\vb p\sigma} .
\end{align*}
$$

The ground state of the $N$-particle system follows directly.

{{< box type="key" >}}
{{< fig src="fig_sphere.svg" alt="Filled Fermi sphere in the p_x, p_y plane with radius p_F." >}}

**Full Fermi sphere:** uniform occupation of all states up to the **Fermi energy** $\varepsilon_F$, which also defines the **Fermi momentum** $p_F$,

$$
\begin{align}
\ket{\mathrm{GS}} = \prod_{\abs{\vb p}\le p_F,\,\sigma}\cre{\vb p\sigma}\ket0 . \tag{4.1}
\end{align}
$$
{{< /box >}}

We are interested in phase diagrams at low temperatures. They are dominated by the elementary low-lying excitations: adding an electron, removing an electron, creating an electron-hole pair, and so on.

{{< fig src="fig_ehpair.svg" alt="Fermi sphere with an electron-hole pair: one electron lifted from inside the sphere to a state outside." >}}

In the non-interacting system all of these are excited eigenstates. They are stationary states and have an infinite lifetime.

Now we extend the Hamiltonian by an interaction term,

$$
\begin{align*}
\hat H_0\;\longrightarrow\;\hat H_0 + \lambda\hat V ,
\end{align*}
$$

and increase $\lambda$ from 0 to 1. The interaction is the Coulomb interaction, and it is never small: in real metals the Coulomb energy of two neighbouring electrons is of the same order as the Fermi energy. Two things can happen.

{{< fig src="fig_fork.svg" alt="Fermi sphere plus Coulomb interaction leads either to option 1, a phase transition to a gapped ground state, or to option 2, an intact Fermi surface with long-lived quasi-particles." >}}

The two options differ in what happens to the eigenstates of $\hat H_0 + \lambda\hat V$ on the way from $\lambda = 0$ to $\lambda = 1$.

{{< fig src="fig_levels.svg" alt="Energy levels as functions of lambda. Option 1: a level crosses the ground state at lambda_c. Option 2: all levels evolve smoothly without crossing." >}}

In option 1 a state with a fundamentally different symmetry becomes the ground state at a critical $\lambda_c$. The result is something completely different from a Fermi gas, for example a superconductor or a Mott insulator. In option 2 the low-lying states evolve smoothly with $\lambda$, and each of them keeps its label from the Fermi gas. On the left of the sketch we have naked electrons with their Coulomb interaction, on the right **quasi-electrons** (with the same spin $1/2$ and the same charge) with renormalised interactions. Fermi liquid theory is about option 2.

{{< box type="key" title="The crucial but difficult core of Landau's idea." >}}
If the eigenstates of the interacting system $\hat H_0 + \hat V$ are **adiabatically connected** to those of the non-interacting Fermi gas, one can show that the lifetime of the elementary excitations around $\varepsilon_F$ remains long enough to still call them quasi-particles. In particular, at $T = 0$ the lifetime at $\varepsilon_F$ is infinite.
{{< /box >}}

If no phase transition occurs, the low-energy and low-temperature properties are therefore dominated by elementary electronic excitations around $\varepsilon_F$. We will see in [Sec. 4.1.3](../02-phase-space-argument/) that their scattering rate $\tau^{-1}$, the inverse of the lifetime $\tau$, grows as $(\varepsilon - \varepsilon_F)^2$ with the energy and as $T^2$ with the temperature. To avoid confusion: $\varepsilon_F = \mu$ at $T = 0$. When we say that something happens in the vicinity of $\varepsilon_F$ or in the vicinity of $\mu$, we mean the same.

## 4.1.2 Quasi-electrons

As an example we consider the elementary excitation of adding a naked particle to the ground state of the Fermi gas, $\cre{\vb p\sigma}\ket{\mathrm{GS}}$. We then switch on the interaction slowly, from the distant past to the present $t = 0$. The state evolves with the time-evolution operator

$$
\begin{align*}
\hat U = \hat T_t\exp\Bigl(-i\int_{-\infty}^{0}\dd t\;\hat V(t)\Bigr) ,
\end{align*}
$$

where $\hat V(t)$ is the interaction operator in the interaction representation. (We will meet this operator again in the chapter on perturbation theory.) Inserting $\hat U^\dagger\hat U = \id$,

$$
\begin{align*}
\cre{\vb p\sigma}\ket{\mathrm{GS}}\;\longrightarrow\;\hat U\,\cre{\vb p\sigma}\ket{\mathrm{GS}}
= \underbrace{\hat U\,\cre{\vb p\sigma}\,\hat U^\dagger}_{=:\;\ccre{\vb p\sigma}}\;\underbrace{\hat U\ket{\mathrm{GS}}}_{=:\;\ket{\phi}} .
\end{align*}
$$

Here $\ket\phi$ is the ground state of the interacting system, provided that it is adiabatically connected to the Fermi sphere, and $\ccre{\vb p\sigma}$ is the creator of a **quasi-particle** on top of it. Since $\hat U$ is unitary, $\ccre{\vb p\sigma}$ and $\cann{\vb p\sigma}$ obey the same anticommutation relations as $\cre{\vb p\sigma}$ and $\ann{\vb p\sigma}$, and they carry the same quantum numbers. In a cartoon, the naked electron together with the interactions becomes an electron surrounded by a polarisation cloud, the quasi-electron. It is

- still a fermion,
- still a particle with spin $1/2$ and charge $-e$,
- but with a renormalised mass $m^*$,
- and it is a valid concept only around $\varepsilon_F$.

The last point is essential. The state $\ccre{\vb p\sigma}\ket\phi$ is in general not an eigenstate of the interacting system, and it decays. The construction makes sense only if the lifetime of the excitation is longer than the time over which the interaction is switched on, and [Sec. 4.1.3](../02-phase-space-argument/) shows that this is the case close to $\varepsilon_F$.

Two notions will accompany us through the rest of the lecture,

$$
\begin{align*}
\textbf{quasi-electron} &= \text{naked electron} + \text{polarisation cloud} ,
\\
\textbf{effective interaction} &= \text{naked Coulomb interaction} + \text{screening} .
\end{align*}
$$

A rugby analogy helps. The bare player runs freely. With the interaction switched on, other players hang on to him, and the dressed player, the quasi-player, moves on with an enhanced mass: a fat rugby player moves differently from a thin one. The screening of the interaction will be discussed in the chapter on linear response.

{{< box type="key" >}}
The quasi-particles incorporate a significant amount of the naked interaction effects **implicitly**. The same holds for the effective interaction: both contain the properties of the non-interacting particles and of the bare interaction.
{{< /box >}}
