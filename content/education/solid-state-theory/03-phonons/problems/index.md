---
title: "Problems for Chapter 3"
section: "P"
description: "Five problems on the harmonic oscillator, molecular and chain vibrations, anharmonicity and thermal expansion, and Normal and Umklapp processes."
minutes: 150
weight: 900
---

{{< box type="exercise" title="Problem 3.1: Raising and lowering operators for the harmonic oscillator" >}}

Consider the quantum harmonic oscillator with Hamiltonian

$$
\begin{align}
H = \tfrac{1}{2}\!\left(P^2 + \omega^2 X^2\right), \qquad [P,X] = -i\hbar, \tag{3.73}
\end{align}
$$

and the ladder operators

$$
\begin{align}
a = \sqrt{\frac{\omega}{2\hbar}}\,X + i\sqrt{\frac{1}{2\hbar\omega}}\,P, \qquad
a^\dagger = \sqrt{\frac{\omega}{2\hbar}}\,X - i\sqrt{\frac{1}{2\hbar\omega}}\,P. \tag{3.74}
\end{align}
$$

**(a)** Show that $[a,a^\dagger] = 1$ and that $H = \hbar\omega\bigl(a^\dagger a + \tfrac{1}{2}\bigr)$. Show that $(a^\dagger)^n|0\rangle$ are eigenstates of the number operator $a^\dagger a$ with eigenvalue $n$.

**(b)** Solve the Heisenberg equation of motion $\dot a(t) = (i/\hbar)[H,a]$ for the ladder operators.

**(c)** For the initial state $|\psi(0)\rangle = (|0\rangle + |1\rangle)/\sqrt{2}$, compute $\langle X\rangle_t$ and $\operatorname{Var}(X)_t$. Repeat for $|\psi(0)\rangle = (|0\rangle + |2\rangle)/\sqrt{2}$.

**(d)** Prove by induction that $[a,(a^\dagger)^n] = n\,(a^\dagger)^{n-1}$. Deduce that $[a, e^{\alpha a^\dagger}] = \alpha\,e^{\alpha a^\dagger}$ for all $\alpha \in \mathbb{C}$.

**(e)** Use the Baker-Campbell-Hausdorff relation to show that the translation operator shifts the ladder operators: $e^{i\hat P X_0/\hbar}\,a\,e^{-i\hat P X_0/\hbar} = a + \alpha$, with $\alpha = X_0\sqrt{\omega/(2\hbar)}$.

**(f)** The *coherent state* $|\psi_{X_0}\rangle = e^{-i\hat P X_0/\hbar}|0\rangle$ is a displaced ground state. Show that $\langle X\rangle = X_0$. Compute $\langle X\rangle_t$ and $\operatorname{Var}(X)_t$ and verify that the mean position follows the classical equation of motion while the variance remains constant.

{{< /box >}}

{{< box type="exercise" title="Problem 3.2: Vibrational modes of a 1D three-atomic molecule (from Czycholl, Problem 4.1)" >}}

A linear three-atomic molecule consists of two masses $m$ coupled harmonically (spring constant $k$) to a central mass $M$, modelling e.g. CO$_2$ (restricted to longitudinal motion).

**(a)** Write down the coupled equations of motion for displacements $u_1, u_2, u_3$ from equilibrium.

**(b)** Rewrite as a matrix equation and, using the rescaling $\tilde u_i = \sqrt{m_i}\,u_i$, derive the dynamical matrix $D_{ij} = \Phi_{ij}/\sqrt{m_i m_j}$. Compute $\boldsymbol\Phi$ and $\mathbf{D}$ explicitly.

**(c)** Diagonalise $\mathbf{D}$ analytically to obtain the three eigenfrequencies and eigenvectors.

**(d)** Discuss the physical character of the three normal modes. Which mode corresponds to a centre-of-mass translation? Which modes are optically active?

{{< /box >}}

{{< box type="exercise" title="Problem 3.3: Phonons in 1D under lattice distortions" >}}

In many materials, symmetric structures undergo distortions (Jahn-Teller, Peierls, spin-Peierls) that lower the total energy. This problem explores how such distortions affect the phonon spectrum.

**(a)** **Undistorted chain.** Compute the dispersion $\omega(q)$ for a monatomic 1D chain with mass $m$, spring constant $k_0$ and lattice constant $a$.

**(b)** **Reinterpretation as a two-atom cell.** Since the chain with period $a$ is also periodic with period $2a$, re-derive the dispersion by treating it as a diatomic chain with two identical atoms per unit cell. How do the resulting two branches relate to part (a)?

**(c)** **Dimerised chain.** Now consider a Peierls-distorted structure with alternating short and long bonds $a_s + a_l = 2a$ and corresponding spring constants $k_s$, $k_l$. Compute all dispersion branches for $q \in [-\pi/(2a),\,\pi/(2a)]$ and sketch $\omega(q)$. Discuss the gap that opens at the zone boundary and its dependence on $k_s - k_l$.

{{< /box >}}

{{< box type="exercise" title="Problem 3.4: Anharmonic corrections and thermal expansion (from Czycholl, Problem 4.15)" >}}

To investigate the consequences of anharmonicity at the simplest level, consider a single oscillator with an anharmonic perturbation:

$$
\begin{align}
H \;=\; \frac{p^2}{2M} + \frac{k}{2}\,x^2 - \alpha\,x^3, \qquad (\alpha > 0). \tag{3.75}
\end{align}
$$

**(a)** Compute the expectation value $\langle x \rangle_n$ in the energy eigenstate $|n\rangle$ of the harmonic part to lowest non-vanishing order in $\alpha$, using standard quantum-mechanical perturbation theory. For which $n$ does this perturbative treatment remain valid? (Sketch the potential to support your argument.)

**(b)** Using your result from (a), compute the thermal expectation value $\langle x \rangle_T$ at temperature $T$, and discuss its temperature dependence. Interpret the result physically in the context of thermal expansion.

{{< /box >}}

{{< box type="exercise" title="Problem 3.5: Normal vs. Umklapp processes in 1D" >}}

Consider a monatomic chain with lattice constant $a$. The first Brillouin zone is $q \in [-\pi/a,\,\pi/a]$. A cubic anharmonic vertex couples three phonons with wavevectors $q_1$, $q_2$, $q_3$ subject to crystal momentum conservation $q_1 + q_2 = q_3 + G$, where $G = 2\pi n/a$ ($n \in \mathbb{Z}$) is a reciprocal lattice vector.

**(a)** For $q_1 = 0.3\,\pi/a$ and $q_2 = 0.4\,\pi/a$, determine $q_3$ and the reciprocal lattice vector $G$. Is this a Normal or an Umklapp process?

**(b)** Repeat for $q_1 = 0.6\,\pi/a$ and $q_2 = 0.7\,\pi/a$.

**(c)** What is the minimum value of $|q_1| + |q_2|$ (with both wavevectors positive) for which an Umklapp process becomes possible? Express your answer in terms of $\pi/a$ and discuss why Umklapp processes are exponentially rare at low temperatures.

{{< /box >}}

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
