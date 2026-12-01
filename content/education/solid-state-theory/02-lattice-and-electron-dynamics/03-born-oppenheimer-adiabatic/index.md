---
title: "The Born-Oppenheimer Approximation II: the adiabatic approximation and its validity"
section: "2.2"
description: "Neglecting the non-adiabatic coupling, the scaling estimate of its size with the mass ratio, the caveats for anharmonic lattices and metals, and the electronic many-body problem that remains."
minutes: 30
weight: 30
---
## 2.2.4 The adiabatic approximation

If we *neglect* the coupling $A_{\beta\alpha}$ altogether (the off-diagonal elements, which couple different channels, and also the diagonal element $A_{\beta\beta}$, a small correction to the effective potential), each electronic channel decouples and [(2.21)](../02-born-oppenheimer-nuclear-equations/) reduces to

$$
\begin{align}
\bigl(T_K + \varepsilon_\beta(\{\vb R\})\bigr)\,\chi_\beta(\{\vb R\})
\;=\; E\,\chi_\beta(\{\vb R\}). \tag{2.23}
\end{align}
$$

This is a Schrödinger equation for the nuclei alone: $T_K$ provides the kinetic energy, and the electronic eigenvalue $\varepsilon_\beta(\{\vb R\})$ acts as an **effective potential** in which the nuclei move. The physical picture is transparent: the electrons, being much lighter and faster, adjust instantaneously to the current nuclear configuration and in doing so generate a potential landscape that governs the (slow) nuclear dynamics.

In the vicinity of the equilibrium configuration $\{\vb R_0\}$ (where $\varepsilon_\beta$ has a minimum), the effective potential is approximately harmonic and the nuclear motion reduces to that of coupled quantum harmonic oscillators, the starting point for the theory of **phonons** developed in the [next chapter](../../03-phonons/) (Figure 2.1).

{{< fig src="fig2-1.svg" width="660" alt="Left: three potential energy curves of the nuclei against R, the ground state with a minimum at R_0 and a dashed parabola fitted to it, and two excited states above. Right: the parabola with equally spaced horizontal levels separated by hbar omega." caption=`**Figure 2.1:** Left: Born-Oppenheimer potential energy surfaces $\varepsilon_\alpha(\{\vb R\})$ for the ground state ($\alpha=0$) and two excited states. The dashed parabola indicates the harmonic approximation to $\varepsilon_0$ in the vicinity of its minimum at $R_0$. Right: near $R_0$ the ground-state surface reduces to a quantum harmonic oscillator; the horizontal lines mark the equally spaced vibrational (phonon) levels with spacing $\hbar\omega$.` >}}

## 2.2.5 Energy scales and the validity of the approximation

Is neglecting $A_{\beta\alpha}$ justified? We have already seen (Section [2.1.1](../01-solid-state-hamiltonian/)) that the Hamiltonian in atomic units contains the nuclear kinetic energy with a prefactor $m/M_k \sim 10^{-3}$ to $10^{-5}$. This observation allows a systematic scaling estimate.

Consider a nucleus oscillating around its equilibrium position. In atomic units the force equation $\frac{M_k}{m}\,\ddot R \sim \Delta R$ gives a characteristic oscillation frequency $\omega \propto \sqrt{m/M_k}$, so the **characteristic energy scale for nuclear motion** (phonons) is

$$
\begin{align}
E_{\text{nuc}} \;\sim\; \hbar\omega \;\sim\; \sqrt{\frac{m}{M}}\; E_{\text{el}} , \tag{2.24}
\end{align}
$$

where $E_{\text{el}} \sim \mathcal{O}(1)$ in atomic units is the characteristic electronic energy.

We now estimate the two terms in $A_{\beta\alpha}$, Eq. [(2.22)](../02-born-oppenheimer-nuclear-equations/):

**Term 1: $\frac{1}{M_k}(\nabla^2_{\vb R_k}\phi_\alpha)$** The parametric $\{\vb R\}$-dependence of $\phi_\alpha$ enters through the electron-nucleus potential $V_{e\text{-}K}$, which depends only on the relative distance $|\vb r_i - \vb R_k|$. We may therefore trade each nuclear derivative for an electronic one, $\nabla_{\vb R_k}\phi_\alpha \to -\nabla_{\vb r}\phi_\alpha$, turning the integral into the matrix element of the electronic kinetic energy $T_e$, which is of order $E_{\text{el}}$ (virial theorem[^1]). Combined with the $1/M$ prefactor inherited from $T_K$:

$$
\begin{align}
\text{Term 1} \;\sim\; \frac{m}{M}\;E_{\text{el}} \tag{2.25}
\end{align}
$$

So Term 1 comes with the *full* mass ratio $m/M$, whereas the leading $T_K$ and $\varepsilon_\beta$ terms in Eq. (2.21) (the latter measured from its minimum) carry only $(m/M)^{1/2}$. Term 1 is thus a factor $(m/M)^{1/2}$ smaller than the leading terms and does not pose a serious threat to the adiabatic decoupling. Term 2, however, turns out to be more dangerous.

**Term 2: $\frac{1}{M_k}(\nabla_{\vb R_k}\phi_\alpha)\cdot\nabla_{\vb R_k}$** Now the two nuclear gradients act on different objects, and only one of them can be traded. The gradient on $\phi_\alpha$ becomes an electronic one and yields a typical electronic momentum $\sim\sqrt{m\,E_{\text{el}}}$, whereas the gradient on $\chi_\alpha$ cannot be traded (the nuclear wavefunction knows nothing about $\{\vb r\}$) and stays as a genuine nuclear momentum $\sim\sqrt{M\,E_{\text{nuc}}}$. With the $1/M$ prefactor:

$$
\begin{align}
\text{Term 2} \;\sim\; \frac{1}{M}\cdot\sqrt{m\,E_{\text{el}}}\cdot\sqrt{M\,E_{\text{nuc}}}
\;\sim\; \left(\frac{m}{M}\right)^{3/4}\! E_{\text{el}} \tag{2.26}
\end{align}
$$

**Comparison.** In Eq. (2.21) the leading terms ($T_K$ and the variation of $\varepsilon_\beta$ around its minimum) each scale as $(m/M)^{1/2}\,E_{\text{el}}$ (the value of $\varepsilon_\beta$ at the minimum is of order $E_{\text{el}}$, but it only shifts $E$), while the non-adiabatic coupling $A_{\beta\alpha}$ scales (at leading order) as $(m/M)^{3/4}\,E_{\text{el}}$. The latter is therefore suppressed relative to the former by a factor of

$$
\begin{align}
\left(\frac{m}{M}\right)^{1/4} \;\sim\; 10^{-1} \tag{2.27}
\end{align}
$$

(about $0.15$ for hydrogen and $0.04$ for the heaviest nuclei). This is small enough to be encouraging, but not overwhelmingly small: the Born-Oppenheimer approximation is a good starting point, but it is not exact, and corrections must be considered when high accuracy is required.

**Two important caveats.**

1. **Harmonic approximation.** Expanding $\varepsilon_\beta(\{\vb R\})$ around its minimum up to second order in the nuclear displacements is consistent with the adiabatic decoupling. Going beyond the harmonic approximation (to fourth order and above) requires, for consistency, also including non-adiabatic corrections to the nuclear equation of motion.
2. **Metals and the Migdal theorem.** The scaling estimate above rests on an energy denominator: differentiating $H_0(\{\vb R\})\,\phi_\alpha = \varepsilon_\alpha\,\phi_\alpha$ with respect to $\vb R_k$ and projecting on $\phi_\beta$ yields the off-diagonal **Hellmann-Feynman identity**, valid for $\alpha\neq\beta$,

   $$
   \begin{align*}
   \langle \phi_\beta |\, \nabla_{\vb R_k} \phi_\alpha\rangle
   \;=\; \frac{\langle \phi_\beta |\, \nabla_{\vb R_k} H_0 \,| \phi_\alpha\rangle}{\varepsilon_\alpha(\{\vb R\}) - \varepsilon_\beta(\{\vb R\})} ,
   \end{align*}
   $$

   so the smallness of $A_{\beta\alpha}$ requires a finite spacing between electronic levels. In an insulator this is guaranteed by the gap $\Delta$; in a **metal** the spectrum is gapless and the term-by-term bound is lost. The adiabatic decoupling nevertheless survives, because only particle-hole excitations within a shell of width $\hbar\omega$ around the Fermi surface contribute, and that phase space is itself of order $\sqrt{m/M}$. This is the content of the **Migdal theorem**.

## 2.2.6 The electronic many-body problem: outlook

Even with the adiabatic decoupling in hand, the electronic problem at fixed nuclei,

$$
\begin{align}
H_0\,\phi_\alpha(\{\vb r\};\{\vb R\}) \;=\; \varepsilon_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\}) , \tag{2.28}
\end{align}
$$

remains formidable. The operator $H_0 = T_e + V_{K\text{-}K}(\{\vb R\}) + V_{e\text{-}e}(\{\vb r\}) + V_{e\text{-}K}(\{\vb r\},\{\vb R\})$ contains, besides the single-particle kinetic energy $T_e$ and the external nuclear potential $V_{e\text{-}K}$ (which can be decomposed into single-particle contributions $\sum_i V(\vb r_i)$), the electron-electron interaction $V_{e\text{-}e}$, a pairwise coupling of *all* electrons. For a solid with $N_e \sim 10^{23}$ electrons, this produces $\sim 10^{23}$ coupled differential equations. Treating $V_{e\text{-}e}$ as a perturbation is not an option: the electron-electron interaction is of the same order of magnitude as the electron-nucleus attraction and is therefore never “small”.

Two broad families of strategies exist to make progress:

- **Effective single-particle theories.** Replace the many-body interaction $V_{e\text{-}e}(\{\vb r\})$ by an effective single-particle potential $\sum_i V^{\text{eff}}(\vb r_i)$. The most important examples are **Hartree-Fock** theory and **density functional theory** (DFT). The latter, in particular, is the computational workhorse of modern materials science and will be discussed in detail later in the course.
- **Many-body theory via second quantisation.** Reformulate the problem in the language of quantum field theory (creation and annihilation operators), which leads to effective model Hamiltonians (**Hubbard**, **Heisenberg**, **Anderson**, and others) that capture the essential physics of strongly correlated systems while remaining tractable. This approach will form the second half of the course.

Before developing either of these frameworks, it is useful to discuss what the effective nuclear potential looks like in practice and what types of bonding it can describe.

[^1]: For a Coulombic bound system (potential $\propto 1/r$) the virial theorem gives $2\langle T_e\rangle = -\langle V\rangle$. Combined with $E = \langle T_e\rangle + \langle V\rangle$, this yields $\langle T_e\rangle = -E$ and $\langle V\rangle = 2E$: electronic kinetic and potential energies are individually locked to the total electronic energy and share the common scale $E_{\text{el}} \equiv |E|$. Equivalently, by the uncertainty argument: an electron confined to the Bohr radius $a_0$ has $\langle T_e\rangle \sim \hbar^2/(m\,a_0^2)$, which *defines* the Rydberg scale $E_{\text{el}}$.
