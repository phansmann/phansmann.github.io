---
title: "The Born-Oppenheimer Approximation II: the adiabatic approximation and its validity"
section: "2.2"
description: "Neglecting the nonadiabatic couplings, the Born-Oppenheimer hierarchy of energy scales in powers of (m/M)^(1/4), the caveats for anharmonic lattices and metals, and the electronic many-body problem that remains."
minutes: 25
weight: 30
---
## 2.2.3 The adiabatic approximation

If we neglect the nonadiabatic couplings, the electronic states decouple and [(2.14)](../02-born-oppenheimer-nuclear-equations/) reduces to

$$
\begin{align}
\bigl(T_n + \varepsilon_\beta(\{\vb R\})\bigr)\,\chi_\beta(\{\vb R\})
\;=\; E\,\chi_\beta(\{\vb R\}). \tag{2.16}
\end{align}
$$

This is a Schrödinger equation for the nuclei alone. The electronic energy $\varepsilon_\beta(\{\vb R\})$ acts as an **effective potential** (potential energy surface) for the nuclei: the light electrons follow the nuclear configuration instantaneously and generate the potential landscape for the slow nuclear motion.

Near the equilibrium configuration $\{\vb R_0\}$, the minimum of $\varepsilon_\beta$, the effective potential is approximately harmonic and the nuclei perform coupled harmonic oscillations. This is the starting point for the theory of **phonons** in the [next chapter](../../03-phonons/) (Figure 2.1).

{{< fig src="fig2-1.svg" width="660" alt="Left: three potential energy curves of the nuclei against R, the ground state with a minimum at R_0 and a dashed parabola fitted to it, and two excited states above. Right: the parabola with equally spaced horizontal levels separated by hbar omega." caption=`**Figure 2.1:** Left: Born-Oppenheimer potential energy surfaces $\varepsilon_\alpha(\{\vb R\})$ for the ground state ($\alpha=0$) and two excited states. The dashed parabola indicates the harmonic approximation to $\varepsilon_0$ in the vicinity of its minimum at $R_0$. Right: near $R_0$ the ground-state surface reduces to a quantum harmonic oscillator; the horizontal lines mark the equally spaced vibrational (phonon) levels with spacing $\hbar\omega$.` >}}

## 2.2.4 Energy scales and the validity of the approximation

Born and Oppenheimer (1927) organised the problem as an expansion in

$$
\begin{align}
\kappa \;=\; \left(\frac{m}{M}\right)^{1/4} , \tag{2.17}
\end{align}
$$

which is about $0.15$ for hydrogen and $0.04$ for the heaviest nuclei. The scales follow from atomic units. When the nuclei move by a distance of order $a_0$, the electronic energy changes by order $E_h$, so the curvature of $\varepsilon_\beta$ at its minimum is $K \sim E_h/a_0^2$. With $E_h = \hbar^2/(ma_0^2)$ the vibration frequency gives

$$
\begin{align}
\hbar\omega \;\sim\; \hbar\sqrt{\frac{K}{M}} \;\sim\; \sqrt{\frac{m}{M}}\,E_h \;=\; \kappa^2 E_h , \tag{2.18}
\end{align}
$$

and the zero-point amplitude of the nuclei is $u_0 \sim \sqrt{\hbar/(M\omega)} \sim \kappa\,a_0$. The nuclei are localised to a fraction $\kappa$ of the interatomic distance, so $\kappa$ is the natural parameter of an expansion of $\varepsilon_\beta$ in the displacements. The nonadiabatic terms in [(2.14)](../02-born-oppenheimer-nuclear-equations/) can be estimated in the same way. The electronic wave functions change on the scale $a_0$, $\abs{\vb d^I} \sim 1/a_0$ and $\abs{D^I} \sim 1/a_0^2$, while the nuclear wave function changes on the scale $u_0$, $\abs{\nabla_I\chi} \sim \chi/u_0$. This gives the **Born-Oppenheimer hierarchy**

| Contribution | Order of magnitude |
|:--|:--|
| electronic energies | $E_h$ |
| vibrational energies $\hbar\omega$ | $\kappa^2E_h$ |
| nonadiabatic term $(\hbar^2/M)\,\vb d\cdot\nabla\chi$ | $\kappa^3E_h$ |
| nonadiabatic term $(\hbar^2/M)\,D\,\chi$, rotational energies of molecules | $\kappa^4E_h$ |

The nonadiabatic couplings are suppressed by at least one power of $\kappa \sim 10^{-1}$ relative to the vibrational energies. This is small enough to make the adiabatic approximation a good starting point, but not so small that corrections can always be ignored.

**Two important caveats.**

1. **Anharmonic terms.** The harmonic potential is of order $\kappa^2E_h$. Cubic and quartic terms in the expansion of $\varepsilon_\beta$ are of order $\kappa^3E_h$ and $\kappa^4E_h$, the same orders as the nonadiabatic couplings. Anharmonic corrections therefore require, for consistency, also the nonadiabatic corrections to the nuclear equation of motion.
2. **Metals and the Migdal theorem.** The estimate $\abs{\vb d^I} \sim 1/a_0$ assumes an energy denominator of order $E_h$ in the Hellmann-Feynman relation [(2.15)](../02-born-oppenheimer-nuclear-equations/), i.e. a finite spacing between electronic levels. In an insulator this is guaranteed by the gap $\Delta$. In a **metal** the spectrum is gapless and the term-by-term estimate fails. The adiabatic decoupling nevertheless survives, because only particle-hole excitations within a shell of width $\hbar\omega$ around the Fermi surface contribute, and that phase space is itself of order $\sqrt{m/M}$. This is the content of the **Migdal theorem**.

## 2.2.5 The electronic many-body problem: outlook

Even with the adiabatic decoupling in hand, the electronic problem at fixed nuclei,

$$
\begin{align}
H_e\,\phi_\alpha(\{\vb r\};\{\vb R\}) \;=\; \varepsilon_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\}) , \tag{2.19}
\end{align}
$$

remains formidable. The operator $H_e$ of [(2.8)](../02-born-oppenheimer-nuclear-equations/) contains, besides the single-particle kinetic energy $T_e$ and the external nuclear potential $V_{en}$ (which can be decomposed into single-particle contributions $\sum_i V(\vb r_i)$), the electron-electron interaction $V_{ee}$, a pairwise coupling of *all* electrons. For a solid with $N_e \sim 10^{23}$ electrons, this produces $\sim 10^{23}$ coupled differential equations. Treating $V_{ee}$ as a perturbation is not an option: the electron-electron interaction is of the same order of magnitude as the electron-nucleus attraction and is therefore never “small”.

Two broad families of strategies exist to make progress:

- **Effective single-particle theories.** Replace the many-body interaction $V_{ee}$ by an effective single-particle potential $\sum_i V^{\text{eff}}(\vb r_i)$. The most important examples are **Hartree-Fock** theory and **density functional theory** (DFT). The latter, in particular, is the computational workhorse of modern materials science and will be discussed in detail later in the course.
- **Many-body theory via second quantisation.** Reformulate the problem in the language of quantum field theory (creation and annihilation operators), which leads to effective model Hamiltonians (**Hubbard**, **Heisenberg**, **Anderson**, and others) that capture the essential physics of strongly correlated systems while remaining tractable. This approach will form the second half of the course.

Before developing either of these frameworks, it is useful to discuss what the effective nuclear potential looks like in practice and what types of bonding it can describe.

## References

- M. Born and R. Oppenheimer, Zur Quantentheorie der Molekeln, *Annalen der Physik* **389**, 457-484 (1927), [doi:10.1002/andp.19273892002](https://doi.org/10.1002/andp.19273892002).
