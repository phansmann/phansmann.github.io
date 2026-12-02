---
title: "Problems for Chapter 2"
section: "P"
description: "A numerical Born-Oppenheimer calculation for a one-dimensional model of the hydrogen molecule ion."
minutes: 120
weight: 900
---

{{< box type="exercise" title="Problem 2.1: Born-Oppenheimer approximation for the hydrogen molecule ion H$_2^+$ (from Czycholl, Problem 3.2)" >}}

Consider a one-dimensional model of H$_2^+$: two protons of mass $M$ at positions $R_1 = -a$ and $R_2 = +a$ (so that the internuclear distance is $d = 2a$), and a single electron at position $x$. The Hamiltonian is

$$
\begin{align}
\hat{H} \;=\; \frac{P_1^2}{2M} + \frac{P_2^2}{2M} + \frac{p^2}{2m} - v(x - R_1) - v(x - R_2) + v(R_1 - R_2), \tag{2.29}
\end{align}
$$

where the regularised 1D Coulomb interaction is

$$
\begin{align}
v(x) \;=\; \frac{e^2}{|x| + \delta}, \tag{2.30}
\end{align}
$$

with $\delta$ a small cutoff that removes the 1D singularity.

**(a) Atomic units.** With $a_0 = \hbar^2/(me^2)$ and $E_h = e^2/a_0 = 2\,\mathrm{Ry}$, rescale $x \to \tilde x = x/a_0$, $a \to \tilde a = a/a_0$, $\delta \to \tilde\delta = \delta/a_0$, and $E \to \tilde E = E/E_h$. Show that the electronic Schrödinger equation at fixed nuclear positions becomes

$$
\begin{align}-\tfrac{1}{2}\,\psi''(\tilde x) - \left(\frac{1}{|\tilde x - \tilde a| + \tilde\delta} + \frac{1}{|\tilde x + \tilde a| + \tilde\delta}\right)\psi(\tilde x)
\;=\; \tilde E\,\psi(\tilde x). \tag{2.31}
\end{align}
$$

In the following all quantities are dimensionless (tildes dropped): lengths in units of $a_0 \approx 0.53\,\text{Å}$, energies in units of $E_h \approx 27.2\,\text{eV}$.

**(b) Discretisation.** Introduce a uniform grid $x_i = -10 + (i-1)\cdot h$ with $h = 0.1$ and $i = 1,\ldots,201$ (so $x \in [-10,10]$), and set $\delta = 0.1$. Using the finite-difference approximation $\psi''(x_i) \approx [\psi(x_{i+1}) - 2\psi(x_i) + \psi(x_{i-1})]/h^2$, show that the Schrödinger equation reduces to the matrix eigenvalue problem $\mathsf{H}\,\boldsymbol\psi = \tilde E\,\boldsymbol\psi$, where $\mathsf{H}$ is the $201\times 201$ tridiagonal matrix

$$
\begin{align}
\mathsf{H}_{ii} = h^{-2} - V(x_i), \qquad
\mathsf{H}_{i,i\pm 1} = -\tfrac{1}{2}\,h^{-2}, \tag{2.32}
\end{align}
$$

with $V(x_i) = \bigl(|x_i - a| + \delta\bigr)^{-1} + \bigl(|x_i + a| + \delta\bigr)^{-1}$.

**(c) Electronic eigenvalues and wavefunctions.** Diagonalise $\mathsf{H}$ numerically for $a = 1$ and $a = 7$. In each case plot the four lowest eigenstates $\psi_n(x)$ and report $E_1,\ldots,E_4$. Discuss the physical interpretation of the two lowest states (bonding and antibonding character, even/odd symmetry).

**(d) Adiabatic potential for the protons.** According to the Born-Oppenheimer approximation, once the electronic eigenvalue $E_n(a)$ is known as a function of the nuclear separation $d = 2a$, the **adiabatic potential energy surface** for the protons is

$$
\begin{align}
V_{\rm eff}^{(n)}(d) \;=\; E_n\!\left(\tfrac{d}{2}\right) \;+\; \frac{1}{d + \delta}. \tag{2.33}
\end{align}
$$

Compute and plot $V_{\rm eff}^{(n)}(d)$ for $n = 1,2$ as a function of $d = 2a \in [0.2, 14]$. Does the model predict a stable bound state of H$_2^+$? What does the curve for $n = 2$ imply physically?

{{< /box >}}

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
