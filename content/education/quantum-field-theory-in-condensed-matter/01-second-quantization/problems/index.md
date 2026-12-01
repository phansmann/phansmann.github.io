---
title: "Problems for Chapter 1"
section: "P"
description: "Operator algebra, spin and Coulomb interaction in second quantization, spin-orbit coupling in a p shell, and the Kanamori interaction with Hund's first rule."
minutes: 180
weight: 900
---
{{< box type="exercise" title="Problem 1.1: Algebra of creation and annihilation operators" >}}
Starting from the definitions [Eq. (1.21) and Eq. (1.27)](../03-creation-annihilation/) of the creation and annihilation operators on occupation-number states:

(a) Verify $\zcomm{\ann i}{\cre j} = \delta_{ij}$ for bosons and fermions. Treat the cases $i = j$ and $i \neq j$ separately and pay close attention to the sign factors $\zeta^{s_i}$.

(b) Verify the generating formula Eq. (1.22) for a two-fermion state $\ket{1,1,0,\ldots}$ and for the bosonic state $\ket{2,0,\ldots}$.

(c) Show that for fermions the number operator $\hat n_i = \cre i\ann i$ satisfies $\hat n_i^2 = \hat n_i$, and therefore has eigenvalues $0$ and $1$.

(d) Show that $\comm{\hat n_i}{\cre j} = \delta_{ij}\,\cre j$ and $\comm{\hat n_i}{\ann j} = -\delta_{ij}\,\ann j$ for both bosons and fermions, justifying the names “creation” and “annihilation”.
{{< /box >}}

{{< box type="exercise" title="Problem 1.2: Spin in second quantization" >}}
Using the representation [Eq. (1.49)](../05-one-body-operators/) of the spin operator:

(a) Show explicitly that $\hat S_z = \tfrac12\sum_\lambda(\hat n_{\lambda\uparrow} - \hat n_{\lambda\downarrow})$.

(b) Write $\hat S_x$ and $\hat S_y$ in terms of creation and annihilation operators, and construct the raising and lowering operators $\hat S^\pm = \hat S_x \pm i\hat S_y$. Interpret them as spin-flip operators.

(c) Verify the angular-momentum algebra $\comm{\hat S_x}{\hat S_y} = i\hat S_z$ for a single orbital $\lambda$.
{{< /box >}}

{{< box type="exercise" title="Problem 1.3: Coulomb matrix element" >}}
(a) Compute the Fourier transform $\tilde V(\vb q) = \int \dd^3r\; e^{-i\vb q\cdot\vb r}\,e^2/r$ and confirm $\tilde V(\vb q) = 4\pi e^2/\vb q^2$. *Hint:* regularise with a Yukawa factor $e^{-\mu r}$ and take $\mu \to 0^+$ at the end.

(b) Show that the two forms $\frac{1}{2\Omega}\sum\tilde V(\vb q)\,\cre{\vb p}\cre{\vb p'}\ann{\vb p'+\vb q}\ann{\vb p-\vb q}$ and [Eq. (1.58)](../06-two-body-operators/) are identical. What goes wrong for fermions if the two annihilation operators are interchanged?

(c) Discuss the physical origin and resolution of the divergence of $\tilde V(\vb q)$ at $\vb q = 0$ for electrons in a solid.
{{< /box >}}

{{< box type="exercise" title="Problem 1.4: Spin-orbit coupling in a $p$ shell" >}}
Consider the spin-orbit operator [Eq. (1.68)](../08-crystal-field-spin-orbit/) for $l = 1$.

(a) Write $\hat H_{\mathrm{SOC}}$ as a $6\times6$ matrix in the single-particle basis $\ket{m\sigma}$, $m\in\{-1,0,1\}$, $\sigma\in\{\uparrow,\downarrow\}$, in a normal order of your choice.

(b) Show that $\hat J_z = \hat L_z + \hat S_z$ commutes with $\hat H_{\mathrm{SOC}}$ and use it to block-diagonalise the matrix.

(c) Determine the eigenvalues and show that they are $\xi_{nl}/2$ (fourfold) and $-\xi_{nl}$ (twofold). Identify the two multiplets with $j = \tfrac32$ and $j = \tfrac12$. This is the splitting of a $p$ core level into $p_{3/2}$ and $p_{1/2}$ seen in X-ray spectroscopy.
{{< /box >}}

{{< box type="exercise" title="Problem 1.5: Kanamori interaction and Hund's first rule" >}}
Consider two real, symmetry-equivalent orbitals $\alpha\in\{1,2\}$ with the interaction [Eq. (1.70)](../09-slater-kanamori-cluster/) and the assumptions of [Sec. 1.6.5](../09-slater-kanamori-cluster/).

(a) Carry out the sum over spins and bring the operator into the Kanamori form Eq. (1.78). Pay attention to the signs that arise from reordering the fermionic operators, in particular for the spin-flip term.

(b) Fix a normal order of the four single-particle states and write down the six basis states of the two-particle sector. Express $\hat H_{\mathrm K}$ as a $6\times6$ matrix in this basis. Most of it is diagonal, which off-diagonal elements remain?

(c) Diagonalise the matrix. Show that the ground state is the spin triplet with energy $U' - J_{\mathrm H}$ (Hund's first rule), and that the three singlets have energies $U' + J_{\mathrm H}$ and $U \pm J_{\mathrm H}$. Note that no explicit spin dependence enters the matrix elements: the dependence on $S$ comes from the antisymmetry built into the operator algebra, through the exchange integral $J_{\mathrm H}$.
{{< /box >}}
