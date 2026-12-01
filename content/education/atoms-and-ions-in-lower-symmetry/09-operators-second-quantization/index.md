---
title: "Operators in second quantization"
section: "7"
description: "Particle-hole transformation of an open shell, the local spin-orbit operator, the crystal-field operator with its selection rules, and an outline of the ionic susceptibility."
minutes: 15
weight: 90
---
## 7.1 Particle–hole symmetry

With the quantum numbers $l_z = m$ and $s_z = \mu$ the operators for total spin and total orbital momentum can be written as

$$
\begin{align}
\vb{S} &= \sum_{m,\mu,\nu} c^\dagger_{m,\mu}\,s_{\mu,\nu}\,c_{m,\nu} , \tag{40}\\
\vb{L} &= \sum_{m,n,\mu} c^\dagger_{m,\mu}\,l_{m,n}\,c_{n,\mu} , \tag{41}
\end{align}
$$

where $s = \frac12\sigma$ are the spin matrices defined via the Pauli matrices $\sigma$, and $l$ has the components

$$
l^z_{m,n} = m\,\delta_{m,n} , \qquad l^\pm_{m,n} = \sqrt{l(l+1) - mn}\;\delta_{m,n\pm1} . \tag{42}
$$

Now the following canonical transformation can be performed:

$$
\begin{align}
a^\dagger_{m,\mu} &\equiv (-1)^{m+1/2-\mu}\,c_{-m,-\mu} , \tag{43}\\
a_{m,\mu} &\equiv (-1)^{m+1/2-\mu}\,c^\dagger_{-m,-\mu} . \tag{44}
\end{align}
$$

These operators (which obey the fermionic algebra) describe the creation and annihilation of an electron hole, so that the vacuum state in the hole picture describes a filled subshell in the particle picture:

$$
\vert 0\rangle_a = \prod_{m,\mu} c^\dagger_{m,\mu}\,\vert 0\rangle_c . \tag{45}
$$

The special form of the transformation (43) was chosen so that the expectation values of $\vb{L}$ and $\vb{S}$ will be the same as in the particle picture:

$$
\begin{align}
\vb{S} &= \sum_{m,\mu,\nu} a^\dagger_{m,\mu}\,s_{\mu,\nu}\,a_{m,\nu} , \tag{46}\\
\vb{L} &= \sum_{m,n,\mu} a^\dagger_{m,\mu}\,l_{m,n}\,a_{n,\mu} . \tag{47}
\end{align}
$$

The result of this transformation is that eigenstates of an $N_e$-electron system will also be the states of an $N_e$-electron *hole* system!

{{< fig src="l9-particle-hole.svg" width="700" caption="The configurations $d^n$ with their number of states $\binom{10}{n}$ and their Hund's-rule ground term. The complete term lists of $d^n$ and $d^{10-n}$ coincide (checked for every $n$ by counting states with given $M_L$ and $M_S$), as the particle-hole transformation (43) to (47) demands." alt="Bar chart of the number of states of d0 to d10, symmetric about d5 with 252 states, with the ground terms below and arcs linking d n with d 10 minus n." >}}

## 7.2 Local spin–orbit coupling

In first quantization the spin–orbit coupling for $n_e$ electrons in a certain shell is given by

$$
\hat H_{\mathrm{SO}} = \sum_{j=1}^{n_e}\xi(r_j)\,\vb{l}_j\cdot\vb{s}_j . \tag{48}
$$

Now let $\vert k_{\alpha/\beta}\rangle = \vert\{l_{\alpha/\beta}, \sigma_{\alpha/\beta}\}\rangle$ be a complete basis. Then (48) becomes

$$
\sum_{j=1}^{N_e}\xi(r_j)\,\vb{l}_j\cdot\vb{s}_j = \sum_{j=1}^{N_e}\sum_{\alpha,\beta}\vert k_\alpha\rangle\langle k_\alpha\vert\,\xi(r_j)\,\vb{l}_j\cdot\vb{s}_j\,\vert k_\beta\rangle\langle k_\beta\vert . \tag{49}
$$

We denote the radial integral $\langle R_j\vert\xi(r_j)\vert R_j\rangle$ as $\zeta$ and obtain

$$
\begin{align}
\hat H_{\mathrm{SO}} &= \zeta\sum_{j=1}^{N_e}\sum_{\alpha,\beta}\vert k_\alpha\rangle\langle k_\alpha\vert\,\vb{l}_j\cdot\vb{s}_j\,\vert k_\beta\rangle\langle k_\beta\vert \tag{50}\\
&= \zeta\sum_{j=1}^{N_e}\sum_{\alpha,\beta}\vert k_\alpha\rangle\langle k_\alpha\vert\left(l^z_js^z_j + l^y_js^y_j + l^x_js^x_j\right)\vert k_\beta\rangle\langle k_\beta\vert . \tag{51}
\end{align}
$$

Using $j^\pm = j_x\pm ij_y$ and $l^+\vert m_\alpha\rangle = \sqrt{l(l+1) - m(m+1)}\,\vert m_\alpha + 1\rangle$ (with $m$ being the projection of $l$ on the quantization axis), one finds that (50) transforms into

$$
\hat H_{\mathrm{SO}} = \sum_{m,\sigma}\zeta\,m\sigma\,c^\dagger_{m,\sigma}c_{m,\sigma} + \frac12\zeta\sqrt{(l+m+1)(l-m)}\left(c^\dagger_{m+1,\downarrow}c_{m,\uparrow} + c^\dagger_{m,\uparrow}c_{m+1,\downarrow}\right) . \tag{52}
$$

This is the spin–orbit operator in second quantization. As mentioned, this operator breaks the particle–hole symmetry.

{{< fig src="l9-spin-orbit.svg" width="660" caption="Spin-orbit splitting of one $d$ electron and of one $d$ hole, from diagonalizing Eq. (52) for $\zeta>0$. The barycentre stays at zero, but for the hole the order is reversed and the sextet becomes the ground state: spin-orbit coupling breaks the particle-hole symmetry." alt="Two level diagrams. For d1 a ten-fold level splits into j equals 5/2 at plus zeta and j equals 3/2 at minus 3/2 zeta, the latter being the ground state. For d9 the order is reversed, with J equals 5/2 at minus zeta as the ground state." >}}

## 7.3 Crystal-field operators

As mentioned earlier, spherical symmetry is usually broken in a solid. This effect is, to a first approximation, described by means of the effective single-particle crystal-field operator. An appropriate ansatz for this potential is the expansion in spherical harmonics, since the basis functions are also expressed in terms of spherical harmonics:

$$
V(\vb{r}) = V(r,\theta,\varphi) = \sum_{k=0}^{\infty}\sum_{m=-k}^{k}\tilde A_{k,m}\,r^k\,C_k^m(\theta,\varphi) , \tag{53}
$$

where $C_k^m(\theta,\varphi) = \sqrt{4\pi/(2k+1)}\,Y_k^m(\theta,\varphi)$ are renormalized spherical harmonics.

The potential of all surrounding charges on the site of the central atom is known as the *Madelung potential*. Calculation of the Madelung potential is usually performed via Ewald summation techniques. However, such summations completely fail to capture all the processes that contribute to the effective potential and are quantitatively usually completely wrong – the real value of such summations is that the point-group symmetry can be determined numerically. That is, such a summation tells us which of the prefactors $\tilde A_{k,m}$ are zero by symmetry – the remaining ones are then parameters.

In second quantization:

$$
\hat H_{\mathrm{CF}} = \sum_{a,b}\sum_k A_{k,m_a-m_b}\,C[k,l_a,m_a,l_b,m_b]\,\delta_{\sigma_a,\sigma_b}\,c^\dagger_a\,c_b , \tag{54}
$$

where $a$ and $b$ are indices of the basis wavefunctions. The term $C[k,l_a,m_a,l_b,m_b] = \delta_{m,m_a-m_b}\,C[k,m,l_a,m_a,l_b,m_b]$ is an integral over three spherical harmonics and can be calculated analytically:

$$
C[k,l_a,m_a,l_b,m_b] = \langle Y_{l_a}^{m_a}(\theta,\varphi)\vert\,C_k^{m_a-m_b}(\theta,\varphi)\,\vert Y_{l_b}^{m_b}(\theta,\varphi)\rangle . \tag{55}
$$

This term is only non-zero for certain conditions: $C[k,l_a,m_a,l_b,m_b]\neq0$ when $\abs{l_a - l_b}\le k\le l_a + l_b$ and $(k + l_a + l_b)$ is even.

The prefactors $A_{k,m_a-m_b}$ in (54) contain the radial integral $\langle R_{n_al_a}\vert r^k\vert R_{n_bl_b}\rangle$ which can be estimated, e.g., using the Hartree–Fock approximation for the free atom or the radial integral of projected DFT Wannier functions:

$$
A_{k,m_a-m_b} = \langle R_{n_al_a}\vert r^k\vert R_{n_bl_b}\rangle\cdot\tilde A_{k,m_a-m_b} . \tag{56}
$$

Although the number of fitting parameters is limited through $l_a + l_b\ge k$, there are quite a lot of them. For a $4f$ state $l_a = l_b = 3$ and parameters with $k = 0, 2, 4, 6$ have to be taken into account, which leaves 28. Fortunately, symmetry will lead to a remarkable reduction of free parameters. A twofold rotation around the $z$-axis alone is enough to make any coefficients with odd values of $m$ disappear! The cubic point group for $4f$ states is fully described with two parameters.

{{< fig src="l9-cf-parameters.svg" width="700" caption="The coefficients $A_{k,m}$ of Eq. (54) for an $f$ shell ($l_a=l_b=3$): even $k\le 6$ and $\vert m\vert\le k$ give 28 cells. A twofold axis along $z$ multiplies $C_k^m$ by $e^{im\pi}$, so the coefficients with odd $m$ vanish and 16 remain. In a cubic environment with $z$ along a fourfold axis only $m=0,\pm4$ survive for $k=4$ and $k=6$, tied by the ratios given (checked with six point charges on the axes). Besides the constant $k=0$ term this leaves the two parameters quoted in the text." alt="A triangular grid of cells labelled by k equals 0, 2, 4, 6 and m from minus 6 to 6. Cells with odd m are greyed and struck out, the cubic cells m equals 0 and plus or minus 4 for k equals 4 and 6 are highlighted. Counts per row: 1, 5, 9, 13, total 28, after the twofold axis 16." >}}

## 8 Ionic susceptibility

This section provides an outline of how to compute ionic susceptibilities from the multiplet structure developed in the preceding sections:

- Start from the spherical case.
- Evaluate expectation values of $\vb{M} = \vb{L} + 2\vb{S}$ and $\vb{J} = \vb{L} + \vb{S}$, connected by the Wigner–Eckart theorem, which yields the $g$-factors.
- Go to the CF case and define the $g$-factors for the irreducible representations of a given point group.
