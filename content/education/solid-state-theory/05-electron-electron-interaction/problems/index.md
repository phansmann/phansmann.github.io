---
title: "Problems for Chapter 5"
section: "P"
description: "Fermionic operator algebra, spin and the Coulomb interaction in second quantization, and the two-site Hubbard model with its superexchange energy."
minutes: 150
weight: 900
---
{{< box type="exercise" title="Problem 5.1: Fermionic algebra" >}}
Starting from the definitions [Eq. (5.14) and Eq. (5.19)](../03-creation-annihilation-operators/) of the creation and annihilation operators on occupation-number states:

(a) Verify the mixed anticommutation relation $\acomm{c_\alpha}{c^\dagger_\beta} = \delta_{\alpha\beta}$. Treat the cases $\alpha = \beta$ and $\alpha \neq \beta$ separately and pay close attention to the sign factors $(-1)^{S_\lambda}$.

(b) Show that the number operator $\hat n_\lambda = c^\dagger_\lambda c_\lambda$ is Hermitian, satisfies $\hat n_\lambda^2 = \hat n_\lambda$, and therefore has eigenvalues $0$ and $1$.

(c) Show that $\comm{\hat n_\lambda}{c^\dagger_\mu} = \delta_{\lambda\mu}\,c^\dagger_\mu$ and $\comm{\hat n_\lambda}{c_\mu} = -\delta_{\lambda\mu}\,c_\mu$, justifying the names “creation” and “annihilation”.
{{< /box >}}

{{< box type="exercise" title="Problem 5.2: Spin in second quantization" >}}
Using the representation [Eq. (5.37)](../04-one-and-two-particle-operators/) of the spin operator with $(\vb S)_{\alpha\alpha'} = \tfrac12(\boldsymbol\sigma)_{\alpha\alpha'}$:

(a) Show explicitly that $\hat S_z = \tfrac12\sum_\lambda(\hat n_{\lambda\uparrow} - \hat n_{\lambda\downarrow})$.

(b) Write $\hat S_x$ and $\hat S_y$ in terms of creation and annihilation operators, and construct the raising and lowering operators $\hat S^\pm = \hat S_x \pm i\hat S_y$. Interpret them as spin-flip operators.

(c) Verify the angular-momentum algebra $\comm{\hat S_x}{\hat S_y} = i\hat S_z$ for a single orbital $\lambda$.
{{< /box >}}

{{< box type="exercise" title="Problem 5.3: Coulomb matrix element" >}}
(a) Carry out the plane-wave evaluation of the two-particle Coulomb matrix element in detail. Introduce the relative coordinate $\vb r = \vb r_i - \vb r_j$ and show that the remaining integral over $\vb r_j$ enforces momentum conservation, while the relative integral yields $\tilde U(\vb q)$, leading to the Hamiltonian [Eq. (5.45)](../04-one-and-two-particle-operators/).

(b) Compute the Fourier transform $\tilde U(\vb q) = \int \dd^3r\; e^{-i\vb q\cdot\vb r}\,e^2/r$ and confirm $\tilde U(\vb q) = 4\pi e^2/\vb q^2$. *Hint:* regularise with a Yukawa factor $e^{-\lambda r}$ and take $\lambda \to 0^+$ at the end.

(c) Discuss the physical origin and resolution of the divergence of $\tilde U(\vb q)$ at $\vb q = 0$ in the homogeneous electron gas.
{{< /box >}}

{{< box type="exercise" title="Problem 5.4: The two-site Hubbard model" >}}
Consider the Hubbard model [Eq. (5.52)](../05-models-in-second-quantization/) on just two sites ($\vb R \in \{1,2\}$) with hopping $t$ and on-site repulsion $U$, at half filling (two electrons).

(a) Enumerate the basis of the two-electron Hilbert space. Using $\dim\mathcal F^{(2)} = \binom{4}{2}$, how many states are there?

(b) Restrict to the $S_z = 0$ sector and write the Hamiltonian as a matrix in the basis of the two singly-occupied and two doubly-occupied configurations. Diagonalise it.

(c) Show that the ground state is a spin singlet, and that for $U \gg t$ its energy is lowered relative to the fully localised state by the **superexchange** energy $J = 4t^2/U$. Comment on why this favours antiferromagnetic correlations.
{{< /box >}}
