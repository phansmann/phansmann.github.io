---
title: "Anharmonic Effects and Thermal Conductivity"
section: "3.7"
description: "Fourier's law and the kinetic estimate, why the harmonic crystal conducts heat perfectly, three-phonon processes, Normal and Umklapp processes, the temperature dependence of the thermal conductivity, and the phonon self-energy."
minutes: 25
weight: 80
---
Before examining anharmonic corrections, it might be motivating to learn an experimentally measurable observable, that is actually affected by them: It turns out that the **thermal conductivity** is what we are looking for.

When a temperature gradient $\nabla T$ is maintained across an insulating solid, a heat current density $\vb j_Q$ (energy per unit area per unit time) flows in response. For small gradients the relationship is linear and defines the thermal conductivity tensor $\kappa_{\alpha\beta}$:

$$
\begin{align}
j_{Q,\alpha} \;=\; -\sum_\beta \kappa_{\alpha\beta}\;\frac{\partial T}{\partial x_\beta} . \tag{3.61}
\end{align}
$$

This is **Fourier's law of heat conduction**. In cubic or isotropic systems $\kappa_{\alpha\beta} = \kappa\,\delta_{\alpha\beta}$, and the law reduces to $\vb j_Q = -\kappa\,\nabla T$. The scalar $\kappa$ (in units of $\mathrm{W\,m^{-1}\,K^{-1}}$) characterises how efficiently the material transports heat.

In an insulator with no mobile electrons, the heat carriers are phonons. A simple kinetic-theory argument (treating the phonon gas as a classical gas of quasi-particles with mean free path $\ell$ and average group velocity $v$) gives the estimate

$$
\begin{align}
\kappa \;=\; \tfrac{1}{3}\,C_V\,v\,\ell , \tag{3.62}
\end{align}
$$

where $C_V$ is the phonon heat capacity per unit volume. This expression makes the physics transparent: $\kappa$ is large when there are many thermally excited carriers ($C_V$), when they move fast ($v$), and when they travel far between scattering events ($\ell$). The question of what limits $\ell$ (and therefore $\kappa$) is the subject of this section.

In the harmonic approximation, the phonon Hamiltonian (3.25) is exactly diagonal: each mode $(\vb q, j)$ is a stationary eigenstate with perfectly sharp energy $\hbar\omega_j(\vb q)$. Phonons do not interact, do not decay, and have **infinite lifetime**. This is a beautiful feature for an exactly solvable theory, and a catastrophic one for thermal transport. We now explain why.

## 3.7.1 Why the harmonic crystal has infinite thermal conductivity

Consider an insulating crystal (no mobile electrons) in which heat is carried exclusively by phonons. A thermal gradient excites a non-equilibrium phonon distribution. In the harmonic theory, however, the normal modes are completely independent: each phonon propagates ballistically at its group velocity $\vb v_j(\vb q) = \nabla_{\vb q}\,\omega_j(\vb q)$ and is *never* scattered. The thermal current established by a gradient is therefore never degraded, and the thermal conductivity $\kappa$ is formally infinite, limited only by scattering off sample boundaries and static defects (impurities, isotopic disorder, grain boundaries), all of which are *extrinsic* to the perfect crystal.

Experimentally, even the purest and largest single crystals of simple insulators (silicon, diamond, sapphire) have a finite, intrinsic $\kappa$ that depends on temperature in a characteristic way. To explain this, we must go beyond the harmonic approximation.

## 3.7.2 Anharmonic terms and phonon-phonon interactions

The harmonic approximation retained only the second-order term in the Taylor expansion (3.3). Including higher orders, the full potential reads

$$
\begin{align}
V \;=\; V_0 \;+\; \underbrace{\frac{1}{2}\sum_{\substack{l\alpha \\ m\beta}} \Phi_{l\alpha,\,m\beta}\;u_{l\alpha}\,u_{m\beta}}_{\displaystyle V^{(2)}\;\text{(harmonic)}}
\;+\; \underbrace{\frac{1}{3!}\sum_{\substack{l\alpha,\, m\beta \\ k\gamma}} \Phi_{l\alpha,\,m\beta,\,k\gamma}^{(3)}\;u_{l\alpha}\,u_{m\beta}\,u_{k\gamma}}_{\displaystyle V^{(3)}\;\text{(cubic)}}
\;+\; \underbrace{\frac{1}{4!}\sum \Phi^{(4)}\,u\,u\,u\,u}_{\displaystyle V^{(4)}\;\text{(quartic)}}
\;+\;\cdots \tag{3.63}
\end{align}
$$

where $\Phi^{(3)}_{l\alpha,\,m\beta,\,k\gamma} = \partial^3 V / \partial R_{l\alpha}\,\partial R_{m\beta}\,\partial R_{k\gamma}\big|_0$ and analogously for $\Phi^{(4)}$. These anharmonic force constants are properties of the interatomic potential: they do not vanish for any realistic system (recall the asymmetry of the Lennard-Jones or Morse potential around its minimum).

Expressing the displacements via the phonon field operator (3.28), i.e. $u \sim (b + b^\dagger)$, each power of $u$ introduces one phonon creation or annihilation operator. The cubic term $V^{(3)}$ therefore contains products of three operators and, after normal-ordering, generates **three-phonon processes** (see also Czycholl 2023, Eqs. (4.178) and (4.179)):

$$
\begin{align}
V^{(3)} \;=\; \sum_{\substack{\vb q_1 j_1,\;\vb q_2 j_2,\;\vb q_3 j_3}}
\Phi^{(3)}_{j_1 j_2 j_3}(\vb q_1, \vb q_2, \vb q_3)\;
\bigl(b_{j_1,\vb q_1} + b_{j_1,-\vb q_1}^{\dagger}\bigr)
\bigl(b_{j_2,\vb q_2} + b_{j_2,-\vb q_2}^{\dagger}\bigr)
\bigl(b_{j_3,\vb q_3} + b_{j_3,-\vb q_3}^{\dagger}\bigr) , \tag{3.64}
\end{align}
$$

where $\Phi^{(3)}_{j_1 j_2 j_3}$ encodes the coupling strength (it involves the anharmonic force constants, the polarisation vectors, the masses, and a factor $\hbar^{3/2}/\omega^{3/2}$ from the mode expansion). Among the eight operator combinations in the product, the physically most important are:

$$
\begin{align}
b^\dagger b\, b &\quad\longleftrightarrow\quad \text{one phonon absorbs another and changes its wavevector (“coalescence”)}, \notag  \\
b^\dagger b^\dagger b &\quad\longleftrightarrow\quad \text{one phonon decays into two (“splitting”)}. \tag{3.65}
\end{align}
$$

Similarly, $V^{(4)}$ generates **four-phonon processes**. The cubic vertex is the leading correction and dominates at moderate temperatures; we focus on it henceforth.

## 3.7.3 Crystal momentum conservation and the role of the lattice

The matrix element for a three-phonon process $(\vb q_1, j_1) + (\vb q_2, j_2) \leftrightarrow (\vb q_3, j_3)$ is nonzero only if

$$
\begin{align}
\boxed{
\vb q_1 + \vb q_2 \;=\; \vb q_3 + \vb G
} \tag{3.66}
\end{align}
$$

where $\vb G$ is a reciprocal lattice vector (including $\vb G = \vb 0$). This is the **crystal momentum conservation law**: it arises because the anharmonic coupling inherits the discrete translational symmetry of the lattice. Crucially, this is conservation only *modulo* a reciprocal lattice vector, a direct consequence of the fact that momentum in a crystal is defined only within the first Brillouin zone.

Following Peierls, one distinguishes two fundamentally different classes of processes:

### Normal processes ($\vb G = \vb 0$)

When the sum $\vb q_1 + \vb q_2$ already lies within the first Brillouin zone, the process can proceed with $\vb G = \vb 0$. These are called **Normal processes** (N-processes). They conserve the total crystal momentum of the phonon gas:

$$
\begin{align}
\vb q_1 + \vb q_2 \;=\; \vb q_3 , \qquad \vb G = \vb 0 . \tag{3.67}
\end{align}
$$

N-processes redistribute energy among phonon modes but *preserve the total phonon drift momentum* $\vb J_{\text{ph}} = \sum_{\vb q,j} \hbar\vb q\;n_{j,\vb q}$. A thermal current carried by a drifting phonon distribution is therefore *not relaxed* by N-processes alone. This is a subtle and important point: even though N-processes cause phonon-phonon scattering and redistribute energy, they do not degrade the heat current. N-processes alone would still give $\kappa = \infty$.

### Umklapp processes ($\vb G \neq \vb 0$)

When $\vb q_1 + \vb q_2$ falls *outside* the first Brillouin zone, the process requires a nonzero reciprocal lattice vector $\vb G$ to map the result back:

$$
\begin{align}
\vb q_1 + \vb q_2 \;=\; \vb q_3 + \vb G , \qquad \vb G \neq \vb 0 . \tag{3.68}
\end{align}
$$

These are called **Umklapp processes** (U-processes, from the German *umklappen*, to flip over). In an Umklapp process, crystal momentum $\hbar\vb G$ is transferred to the lattice as a whole. The total phonon drift momentum changes:

$$
\begin{align}
\Delta \vb J_{\text{ph}} \;=\; -\hbar\vb G \;\neq\; \vb 0 . \tag{3.69}
\end{align}
$$

This is the mechanism that **relaxes the thermal current** and produces a finite, intrinsic thermal conductivity $\kappa$.

{{< box type="insight" >}}

The existence of Umklapp processes is a direct consequence of the **discreteness of the lattice**: specifically, the existence of a finite Brillouin zone. In a continuous elastic medium, $\vb q$ is unrestricted and all scattering processes are Normal. Such a medium would have no intrinsic mechanism for finite $\kappa$. It is the lattice periodicity (the same periodicity that gives us Bloch's theorem, Bragg scattering, and band structure) that makes thermal resistance possible. This is one of the most striking examples of a macroscopic, measurable quantity ($\kappa$) whose very finiteness requires the discrete atomic structure of matter.

{{< /box >}}

## 3.7.4 Temperature dependence of the thermal conductivity

The competition between Umklapp scattering and phonon population gives rise to a characteristic non-monotonic temperature dependence of $\kappa$ in insulators.

### High temperatures ($T \gg \Theta_D$)

All phonon modes are populated according to the classical equipartition limit, $\langle n_{j,\vb q}\rangle \approx k_BT/\hbar\omega_j(\vb q)$. The number of phonons available for scattering grows linearly with $T$, so the phonon mean free path $\ell$ decreases as $1/T$. Since $C_V$ is roughly constant (Dulong-Petit) and $v$ is temperature-independent, the kinetic estimate (3.62) gives

$$
\begin{align}
\kappa \;\propto\; \frac{1}{T} \qquad (T \gg \Theta_D) . \tag{3.70}
\end{align}
$$

### Low temperatures ($T \ll \Theta_D$)

At low temperatures, the thermally populated phonons have small wavevectors $|\vb q| \sim k_BT/(\hbar v)$ concentrated near the zone centre. For an Umklapp process to occur, the participating phonons must have wavevectors large enough that their sum reaches the Brillouin zone boundary: $|\vb q_1 + \vb q_2| \gtrsim |\vb G|/2 \sim \pi/a$. Such high-momentum phonons have energies of order $k_B\Theta_D$ and their population is exponentially suppressed $\sim e^{-\Theta_D/bT}$ (with $b$ a numerical constant of order unity). The Umklapp scattering rate therefore freezes out exponentially, and $\kappa$ rises steeply on cooling:

$$
\begin{align}
\kappa \;\propto\; e^{\Theta_D / bT} \qquad (T \ll \Theta_D) . \tag{3.71}
\end{align}
$$

At the very lowest temperatures, the phonon mean free path eventually reaches the sample dimensions and $\kappa$ is limited by boundary scattering (the *Casimir regime*), causing $\kappa$ to decrease again as $T^3$ (following the heat capacity). The resulting **thermal conductivity peak** at intermediate $T$ (narrow and very high in pure crystals) is one of the cleanest signatures of Umklapp physics. Both the $1/T$ regime and the exponential rise are clearly observed in simple insulators such as silicon, diamond, and sapphire.

## 3.7.5 Outlook: phonon self-energy and finite lifetimes

From the perspective of many-body perturbation theory, the cubic vertex $V^{(3)}$ generates a **phonon self-energy** $\Sigma_j(\vb q, \omega)$ at second order. Its imaginary part determines the phonon linewidth:

$$
\begin{align}
\frac{1}{\tau_{j,\vb q}} \;=\; -\frac{2}{\hbar}\;\operatorname{Im}\Sigma_j(\vb q, \omega_j(\vb q)) , \tag{3.72}
\end{align}
$$

where $\tau_{j,\vb q}$ is the lifetime of phonon $(j, \vb q)$. The real part of $\Sigma$ shifts the phonon frequency (a temperature-dependent renormalisation of the dispersion), while the imaginary part provides precisely the scattering rate that enters the thermal conductivity via $\ell_{j,\vb q} = v_{j,\vb q}\,\tau_{j,\vb q}$.

This is the first instance in this course where a **self-energy** does real, measurable physical work: the matrix elements that give Umklapp processes their momentum-relaxing power are encoded in $\operatorname{Im}\Sigma$, and the thermal conductivity is a direct functional of these lifetimes. We will encounter self-energies again, and in a more systematic way, when we treat the electron-electron interaction in [Chapter 5](../../05-electron-electron-interaction/).

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
