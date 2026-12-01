---
title: "Spectral (Lehmann) Representation"
section: "3.4"
description: "The thermal Green's function in the eigenbasis of the Hamiltonian, the spectral function, its positivity and sum rule, and its addition and removal parts measured by (inverse) photoemission."
minutes: 25
weight: 70
---
Once more we calculate the single-particle Green's function from the eigenstates of the Hamiltonian, as in [Sec. 3.1.3](../03-greens-function-and-resolvent/). This time we keep the discussion general instead of restricting it to non-interacting particles at $T = 0$. The eigenstates are rarely available. The finite clusters of Sec. 1.6.6 are one of the occasions where they are, and the two-site Hubbard model of Exercise 2.3 is the simplest example ([Exercise 3.5](../problems/)). The value of the representation is a different one, however. It holds for any Hamiltonian and therefore tells us which general properties every Green's function has. We treat fermions.

## 3.4.1 Lehmann representation of the thermal Green's function

Suppose we solved

$$
\hat H\ket i = E_i\ket i \tag{3.44}
$$

for the time-independent Hamiltonian $\hat H$ (with $-\mu\hat N$ included), with many-body eigenstates $\ket i$ of definite particle number. Single-particle states are labelled by generalised quantum numbers $\alpha$ (momentum or site, orbital, spin), and the thermal Green's function is

$$
G_{\alpha\alpha'}(\tau) := -\expval{\hat T_\tau\,\ann{\alpha}(\tau)\,\cre{\alpha'}(0)} = -\frac{1}{\mathcal Z}\Tr\Bigl[e^{-\beta\hat H}\,\hat T_\tau\,\ann{\alpha}(\tau)\,\cre{\alpha'}(0)\Bigr],
\qquad
\mathcal Z = \sum_i e^{-\beta E_i} . \tag{3.45}
$$

**For $0 < \tau < \beta$** we evaluate the trace in the eigenbasis and insert $\id = \sum_j\dyad{j}{j}$ between $\ann{\alpha}$ and $\cre{\alpha'}$:

$$
G_{\alpha\alpha'}(\tau) = -\frac{1}{\mathcal Z}\sum_{i,j}e^{-\beta E_i}\,e^{\tau(E_i - E_j)}\,\mel{i}{\ann{\alpha}}{j}\mel{j}{\cre{\alpha'}}{i} ,\qquad 0 < \tau < \beta . \tag{3.46}
$$

If $\ket i$ has $N$ particles, only states $\ket j$ with $N+1$ particles contribute. The Fourier transformation (3.28) needs only this interval:

$$
\begin{split}
G_{\alpha\alpha'}(i\omega_n) &= -\frac{1}{\mathcal Z}\sum_{i,j}e^{-\beta E_i}\,\frac{e^{(i\omega_n + E_i - E_j)\beta} - 1}{i\omega_n + E_i - E_j}\,\mel{i}{\ann{\alpha}}{j}\mel{j}{\cre{\alpha'}}{i} \\
&= \frac{1}{\mathcal Z}\sum_{i,j}\frac{e^{-\beta E_i} + e^{-\beta E_j}}{i\omega_n - (E_j - E_i)}\,\mel{i}{\ann{\alpha}}{j}\mel{j}{\cre{\alpha'}}{i} ,
\end{split} \tag{3.47}
$$

where we used $e^{i\omega_n\beta} = -1$. We collect the weights in the **spectral function**

{{< box type="key" >}}
$$
A_{\alpha\alpha'}(\omega) := \frac{1}{\mathcal Z}\sum_{i,j}\bigl(e^{-\beta E_i} + e^{-\beta E_j}\bigr)\,\mel{i}{\ann{\alpha}}{j}\mel{j}{\cre{\alpha'}}{i}\;\delta\bigl(\omega - (E_j - E_i)\bigr) \tag{3.48}
$$
{{< /box >}}

Although we started from $\tau > 0$, where the particle is added first, Eq. (3.48) is the full spectral function. Each term belongs to a pair of states with $N$ and $N+1$ particles. The weight $e^{-\beta E_i}$ describes the addition of a particle to $\ket i$, the weight $e^{-\beta E_j}$ the removal of a particle from $\ket j$. Sec. 3.4.2 separates the two parts. With Eq. (3.48) we obtain the **spectral** or **Lehmann representation**

{{< box type="key" >}}
$$
G_{\alpha\alpha'}(i\omega_n) = \int\dd\omega'\;\frac{A_{\alpha\alpha'}(\omega')}{i\omega_n - \omega'} . \tag{3.49}
$$
{{< /box >}}

The poles of the Green's function lie at the excitation energies $E_j - E_i$ between states whose particle numbers differ by one, and their weights are products of matrix elements of $\cre{\alpha'}$ and $\ann{\alpha}$. For free fermions in plane waves $A(\vb p,\omega) = \delta(\omega - \xi_{\vb p})$, and Eq. (3.49) is Eq. (3.31).

## 3.4.2 The spectral function

The spectral function has three properties that follow directly from Eq. (3.48).

**Positivity.** The diagonal elements $A_{\alpha\alpha}(\omega)$ are sums of $\abs{\mel{j}{\cre{\alpha}}{i}}^2$ with positive weights, so $A_{\alpha\alpha}(\omega)\ge0$.

**Sum rule.** Integrating over $\omega$ removes the delta function. The term with $e^{-\beta E_i}$ gives $\expval{\ann{\alpha}\cre{\alpha'}}$, the term with $e^{-\beta E_j}$ gives $\expval{\cre{\alpha'}\ann{\alpha}}$, and together, with the **anticommutator** $\{\hat A,\hat B\} := \hat A\hat B + \hat B\hat A$ (the $\zeta$-commutator $\zcomm{\hat A}{\hat B}$ of [Chapter 1](../../01-second-quantization/) for fermions),

$$
\int\dd\omega\;A_{\alpha\alpha'}(\omega) = \expval{\{\ann{\alpha},\cre{\alpha'}\}} = \delta_{\alpha\alpha'} . \tag{3.50}
$$

For each $\alpha$, $A_{\alpha\alpha}(\omega)$ is a probability distribution in energy. Its total weight is fixed, the interaction only redistributes it.

**Addition and removal.** The two Boltzmann factors in Eq. (3.48) split the spectral function into a particle addition and a particle removal part, $A = A^+ + A^-$:

$$
\begin{split}
A^+_{\alpha\alpha}(\omega) &= \frac{1}{\mathcal Z}\sum_{i,j}e^{-\beta E_i}\,\abs{\mel{j}{\cre{\alpha}}{i}}^2\,\delta\bigl(\omega - (E_j - E_i)\bigr) \qquad\text{(start in } \ket i\text{, add a particle)},\\
A^-_{\alpha\alpha}(\omega) &= \frac{1}{\mathcal Z}\sum_{i,j}e^{-\beta E_j}\,\abs{\mel{i}{\ann{\alpha}}{j}}^2\,\delta\bigl(\omega - (E_j - E_i)\bigr) \qquad\text{(start in } \ket j\text{, remove a particle)} .
\end{split} \tag{3.51}
$$

Both live on the same frequency axis: a removal process from $\ket j$ to $\ket i$ appears at $\omega = -(E_i - E_j)$, minus the energy the system gains. The delta function fixes $E_j = E_i + \omega$, so $e^{-\beta E_j} = e^{-\beta\omega}e^{-\beta E_i}$, $A^- = e^{-\beta\omega}A^+$, and

{{< box type="key" >}}
$$
A^+_{\alpha\alpha}(\omega) = \bigl(1 - n_F(\omega)\bigr)\,A_{\alpha\alpha}(\omega),
\qquad
A^-_{\alpha\alpha}(\omega) = n_F(\omega)\,A_{\alpha\alpha}(\omega) . \tag{3.52}
$$
{{< /box >}}

At $T = 0$, $\ket j$ in $A^+$ and $\ket i$ in $A^-$ run over excited states of the ground state, and since $-\mu\hat N$ is part of $\hat H$, addition happens only at $\omega > 0$ and removal only at $\omega < 0$. The integral of $A^-$ is the occupation,

$$
\expval{\cre{\alpha}\ann{\alpha}} = \int\dd\omega\;n_F(\omega)\,A_{\alpha\alpha}(\omega) . \tag{3.53}
$$

This is the precise version of the statement of [Sec. 3.1.1](../01-causal-greens-function/) about photoemission. Inverse photoemission adds an electron and measures $A^+$, photoemission removes one and measures $A^- = n_F A$. Angle-resolved photoemission resolves the momentum and gives $n_F(\omega)A(\vb k,\omega)$, angle-integrated photoemission gives the trace $\sum_\alpha A_{\alpha\alpha}(\omega)$. Both statements hold in the simplest approximation, in which the outgoing electron does not interact with the remaining system (sudden approximation) and the dipole matrix elements of the photon absorption are ignored. For bosons the same steps give the weight $e^{-\beta E_i} - e^{-\beta E_j}$ in Eq. (3.48), the commutator in the sum rule, and $A^+ = (1 + n_B)A$, $A^- = n_B A$ ([Exercise 3.6](../problems/)).
