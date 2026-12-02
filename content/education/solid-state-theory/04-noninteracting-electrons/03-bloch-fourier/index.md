---
title: "The Bloch Theorem III: plane-wave expansion"
section: "4.1"
description: "The Bloch theorem constructed from the plane-wave expansion, the decoupling of the crystal momenta, and why one wave vector suffices for the abelian translation group while rotations need two labels."
minutes: 15
weight: 30
---
## 4.1.7 Plane-wave expansion

The Bloch theorem can also be derived constructively, by expanding the wave function in plane waves. This form is the starting point for the nearly-free-electron approximation and for numerical band-structure calculations. Three closely related sets of wavevectors are used in close succession in this section, and it pays to fix their visual identity at the outset (Fig. 4.2): the reciprocal lattice vectors $\vb G$, the dense periodic-boundary mesh $\vb q$, and the crystal momenta $\vb k$ obtained from $\vb q$ by folding back into the first Brillouin zone.

{{< fig src="fig4-2.svg" width="660" alt="Left: a dense blue mesh of points q in a two-dimensional reciprocal space, red reciprocal lattice points G, a green dashed Brillouin zone containing sixteen purple points k, and the basis vectors b1 and b2. Right: the formulas for q and for k as sums of n over N times b." caption=`**Figure 4.2:** Three sets of wavevectors used in the Fourier-ansatz proof of Bloch's theorem, drawn for a 2D rectangular reciprocal lattice with $N_1 = N_2 = 4$. *Red:* reciprocal lattice vectors $\vb G$ at integer multiples of $\vb b_1, \vb b_2$. *Blue:* the dense periodic-boundary mesh $\vb q$ on which the plane-wave ansatz (4.19) is expanded; it covers all of reciprocal space. *Purple:* those $\vb q$ that lie inside the first Brillouin zone (green dashed) define the crystal momentum $\vb k$. Every $\vb q$ has a unique decomposition $\vb q = \vb k - \vb G$ into a $\vb k$ in the first BZ and a reciprocal lattice vector $\vb G$. At the origin a red core sits inside a purple halo: $\vb k = 0$ is itself a reciprocal-lattice vector.` >}}

Since $V(\vb r)$ is lattice-periodic, it can be expanded in a Fourier series on the reciprocal lattice:

$$
\begin{align}
V(\vb r) \;=\; \sum_{\vb G} V_{\vb G}\;e^{i\vb G \cdot \vb r} ,
\qquad
V_{\vb G} \;=\; \frac{1}{V_{\mathrm{uc}}}\int_{\mathrm{uc}} \mathrm{d}^3r\;V(\vb r)\;e^{-i\vb G \cdot \vb r} . \tag{4.18}
\end{align}
$$

For the wave function we make the general plane-wave ansatz

$$
\begin{align}
\psi(\vb r) \;=\; \sum_{\vb q} c_{\vb q}\;e^{i\vb q \cdot \vb r} , \tag{4.19}
\end{align}
$$

where $\vb q$ runs over all wave vectors compatible with periodic boundary conditions (not restricted to the first Brillouin zone). Inserting both expansions into the Schrödinger equation and using orthogonality of the plane waves gives

$$
\begin{align}
\frac{\hbar^2 q^2}{2m}\;c_{\vb q} \;+\; \sum_{\vb G} V_{\vb G}\;c_{\vb q - \vb G} \;=\; \varepsilon\;c_{\vb q} . \tag{4.20}
\end{align}
$$

The crucial observation: the potential couples only coefficients $c_{\vb q}$ and $c_{\vb q - \vb G}$ that differ by a reciprocal lattice vector. Every $\vb q$ can be uniquely decomposed as $\vb q = \vb k - \vb G_0$ with $\vb k$ in the first Brillouin zone and some reciprocal lattice vector $\vb G_0$. Writing $c_{\vb k - \vb G}$ for the coefficients, the system (4.20) becomes

$$
\begin{align}
\frac{\hbar^2|\vb k - \vb G|^2}{2m}\;c_{\vb k - \vb G} \;+\; \sum_{\vb G'} V_{\vb G - \vb G'}\;c_{\vb k - \vb G'} \;=\; \varepsilon(\vb k)\;c_{\vb k - \vb G} . \tag{4.21}
\end{align}
$$

For each $\vb k \in \mathrm{1st\;BZ}$, this is a *separate* eigenvalue problem, decoupled from all other $\vb k'$. The eigenstates are therefore labelled by $\vb k$ and take the form

$$
\begin{align}
\psi_{\vb k}(\vb r) \;=\; \sum_{\vb G} c_{\vb k - \vb G}\;e^{i(\vb k - \vb G)\cdot\vb r}
\;=\; e^{i\vb k \cdot \vb r}\underbrace{\sum_{\vb G} c_{\vb k - \vb G}\;e^{-i\vb G \cdot \vb r}}_{u_{\vb k}(\vb r)} , \tag{4.22}
\end{align}
$$

where $u_{\vb k}(\vb r)$ is manifestly lattice-periodic (since $e^{-i\vb G \cdot \vb R} = 1$). This is the Bloch theorem again, now with an explicit construction of $u_{\vb k}$. The Fourier-space Schrödinger equation (4.21) will be the starting point for both the nearly-free-electron and the tight-binding approaches.

{{< box type="insight" title=`Abelian translations vs. non-abelian rotations: Difference of lattice- ($\vb k$) and angular- ($(l,m_l)$) momentum.` >}}

The fact that a single wave vector $\vb k$, with no internal multiplet index, already labels a Bloch state is a direct consequence of the translation group being **abelian**.

*Irreducible representations.* Each $T_{\vb R}$ acts on an irrep as the phase $e^{i\vb k\cdot\vb R}$, and different $\vb k$ label different irreps. By contrast, the rotation algebra $[L_i,L_j]=i\hbar\,\varepsilon_{ijk}L_k$ is non-abelian and its irreps are $(2l+1)$-dimensional, so two labels are needed: $l$ identifies the irrep (eigenvalue of the Casimir $\vb L^2$) and $m_l\in\{-l,\dots,l\}$ identifies the state inside it (eigenvalue of one Cartan generator, conventionally $L_z$).

*Symmetry-protected degeneracy.* Inside an SO(3) irrep, rotations actively connect states of different $m_l$, so any rotation-invariant Hamiltonian assigns the same energy to all $2l+1$ of them: the atomic multiplet structure is forced by the non-commutativity. For translations there is no such effect: different $\vb k$ states sit in different one-dimensional irreps and are not connected by any $T_{\vb R}$, so the symmetry alone enforces no degeneracy. Where Bloch bands do touch (high-symmetry points, time-reversal pairs $\vb k\leftrightarrow -\vb k$), the protection comes from *additional* symmetries (point group, anti-unitary), never from the translations themselves.

**The band index $n$ encountered above is *not* the analog of $m_l$**. The label $m_l$ is forced on you by representation theory; $n$ is forced on you by the Hamiltonian having multiple eigenstates within each one-dimensional translation irrep. In the abelian world all the multiplet richness is gone, which is exactly why a single $\vb k$ does the labelling job that $(l,m_l)$ has to do for rotations.

{{< /box >}}
