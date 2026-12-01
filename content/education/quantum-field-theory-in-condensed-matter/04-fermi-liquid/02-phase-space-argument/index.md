---
title: "Introduction II: the phase-space argument"
section: "4.1"
description: "Why excitations close to the Fermi surface live long: Pauli principle and conservation laws give a scattering rate that grows as the square of energy and temperature."
minutes: 15
weight: 20
---
## 4.1.3 The phase-space argument

Is there a more rigorous argument why the elementary excitations do not decay even in the presence of the interaction? There is: the phase-space volume for scattering events vanishes around $\varepsilon_F$.

**The scattering process.** We start with an elementary excitation of the non-interacting system at $T = 0$: an added bare particle with energy $\varepsilon_1$ and momentum $\vb p_1$ close to $\varepsilon_F$ and $p_F$, with $\varepsilon_1\geq\varepsilon_F$ and $p_1\geq p_F$. The interaction lets it scatter with a second particle, and the two leave with new energies and momenta.

{{< fig src="fig_scattering.svg" alt="Left: scattering vertex with incoming particles 1 and 2 and outgoing particles 3 and 4. Right: Fermi sphere with particle 1 above the surface, partner 2 inside, and final states 3 and 4 in the shell between the Fermi energy and epsilon_1." >}}

The particle can scatter only with a particle from the occupied sphere,

$$
\begin{align*}
\varepsilon_2\leq\varepsilon_F ,\qquad p_2\leq p_F ,
\end{align*}
$$

and because of the Pauli principle both final states must be empty,

$$
\begin{align*}
\varepsilon_3\geq\varepsilon_F ,\quad p_3\geq p_F ,
\qquad\qquad
\varepsilon_4\geq\varepsilon_F ,\quad p_4\geq p_F .
\end{align*}
$$

Energy and momentum are conserved,

$$
\begin{align*}
\varepsilon_1 + \varepsilon_2 = \varepsilon_3 + \varepsilon_4 ,
\qquad
\vb p_1 + \vb p_2 = \vb p_3 + \vb p_4 .
\end{align*}
$$

**Case 1: $\varepsilon_1 = \varepsilon_F$.** The left-hand side of the energy balance is at most $2\varepsilon_F$, the right-hand side at least $2\varepsilon_F$. Hence

$$
\begin{align*}
\varepsilon_2 = \varepsilon_3 = \varepsilon_4 = \varepsilon_1 = \varepsilon_F ,
\qquad
p_1 = p_2 = p_3 = p_4 = p_F .
\end{align*}
$$

The probability of scattering is proportional to the phase-space volume of the allowed processes, and this volume is zero. A particle at $\varepsilon_F$ never scatters.

**Case 2: $\varepsilon_1 > \varepsilon_F$.** Now there is room. The energy $\varepsilon_3$ can be chosen in $[\varepsilon_F,\varepsilon_1]$. For a given $\varepsilon_3$,

$$
\begin{align*}
\varepsilon_4\in\bigl[\varepsilon_F,\;\varepsilon_1 - (\varepsilon_3 - \varepsilon_F)\bigr] ,
\qquad\text{so that}\qquad
\varepsilon_2 = \varepsilon_3 + \varepsilon_4 - \varepsilon_1\leq\varepsilon_F .
\end{align*}
$$

Two of the energies can be chosen freely, each in a shell of width $\varepsilon_1 - \varepsilon_F$ around the Fermi surface, and the third one is fixed by energy conservation. The number of allowed processes, and with it the probability of scattering per time, the **scattering rate** $\tau^{-1}$, is proportional to

$$
\begin{align*}
\int_{\varepsilon_F}^{\varepsilon_1}\dd\varepsilon_3\int_{\varepsilon_F}^{\varepsilon_1 - (\varepsilon_3 - \varepsilon_F)}\dd\varepsilon_4 = \frac12\,(\varepsilon_1 - \varepsilon_F)^2 ,
\end{align*}
$$

so that $\tau^{-1}\propto(\varepsilon_1 - \varepsilon_F)^2\propto(p_1 - p_F)^2$. Momentum conservation restricts the directions of the momenta but, in three dimensions, does not change this counting of energies.

{{< fig src="fig_triangle.svg" width="240" caption="Figure from the lecture slides. The allowed final energies in the plane of $\xi_3 = \varepsilon_3 - \varepsilon_F$ and $\xi_4 = \varepsilon_4 - \varepsilon_F$, with $\xi = \varepsilon_1 - \varepsilon_F$. Both are non-negative (Pauli principle), and $\xi_3 + \xi_4 \le \xi$ because the partner must come from the occupied sphere. At the origin the partner sits at $\xi_2 = \varepsilon_2 - \varepsilon_F = -\xi$, on the diagonal it sits at $\mu$. The area $\xi^2/2$ of the triangle is the integral above." alt="Triangle in the plane of the two final energies xi_3 and xi_4, bounded by the axes and the line xi_3 plus xi_4 equals xi, with area xi squared over two." >}}

**Finite temperature.** At $T > 0$ the Fermi distribution is smoothed out around $\varepsilon_F$ over a width of order $k_BT$.

{{< fig src="fig_fermi.svg" alt="Fermi distribution n_F as a function of energy: a step at the Fermi energy for T equal to zero and a smoothed step for T greater than zero." >}}

A particle at $\varepsilon_F$ can now scatter with thermally excited particles above $\varepsilon_F$ and into the thermally emptied states below. The number of such partners is proportional to $T$, and so is their average excitation energy, which sets the width of the shell of final states. The two factors give a contribution proportional to $T^2$, and altogether

{{< box type="key" >}}
$$
\begin{align}
\tau^{-1} = a\,(\varepsilon_1 - \varepsilon_F)^2 + b\,(k_BT)^2 . \tag{4.2}
\end{align}
$$
{{< /box >}}

Three remarks. First, this is not a perturbative statement. The argument uses only the Pauli principle and the conservation laws, and the strength of the interaction enters only through the constants $a$ and $b$. Second, it makes precise what a sufficiently long lifetime means. The energy of the excitation is $\varepsilon_1 - \varepsilon_F$, its uncertainty is the scattering rate, and their ratio is proportional to $\varepsilon_1 - \varepsilon_F$. The closer the excitation is to the Fermi surface, the better it is defined. Third, the counting depends on the dimension. In two dimensions momentum conservation adds a logarithm to the $\varepsilon^2$ law, and in one dimension the argument fails and with it the Fermi liquid.

{{< sim name="fl-phase-space" widget="true" caption="**Interactive:** phase space for the decay of particle 1 in a Fermi gas. First panel: allowed two-particle scattering events in a two-dimensional Fermi disc, sampled at random (partner 2 from the occupied states, final states 3 and 4 empty, energy and momentum conserved). Other panels: the golden-rule scattering rate with a constant matrix element in two and three dimensions. At $T = 0$ it vanishes as $(\varepsilon_1 - \varepsilon_F)^2$, in two dimensions with an extra logarithm, and for $\varepsilon_1 \to \varepsilon_F$ it saturates at a thermal value proportional to $(k_BT)^2$, as in Eq. (4.2)." >}}

**Summary up to here.** Around $\varepsilon_F$ we can exchange one description for another,

$$
\begin{align*}
\underbrace{\text{bare electrons} + \text{Coulomb interaction}}_{\text{never small}}
\quad\longleftrightarrow\quad
\underbrace{\text{quasi-electrons} + \text{effective interaction}}_{\text{can be very small}} .
\end{align*}
$$

Next we describe the Fermi liquid with Green's functions.
