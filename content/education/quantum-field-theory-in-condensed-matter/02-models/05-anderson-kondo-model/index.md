---
title: "From the Anderson Impurity to the Kondo Model I: the model and its blocks"
section: "2.3"
description: "The single-impurity Anderson model, its atomic limit and small parameter, and the partition of the Hilbert space by the impurity occupation."
minutes: 25
weight: 50
---
The **Anderson impurity model** describes a dilute magnetic impurity, such as a $3d$ transition-metal atom like Fe, dissolved in a good metal like Cu or Au: one correlated orbital hybridised with a sea of free conduction electrons. P. W. Anderson introduced it in 1961 to explain when such an atom keeps its magnetic moment and when it loses it. In the local-moment regime the low-energy physics of a single Anderson impurity is a spin $\tfrac12$ coupled by an antiferromagnetic exchange $J$ to the conduction electrons at the impurity site, the **Kondo model**. We derive this with the same procedure as for the Hubbard model: partition the Hilbert space by a block label, eliminate the high-energy blocks exactly with the resolvent, and only then expand (compare the steps to [Sec. 2.2](../../02-models/02-hubbard-heisenberg-blocks/)).

Two important differences:

- The block we keep is not as static as the atomic limit in the Hubbard case. In the conduction band the electrons can freely delocalize, so $\hat H_{PP}\neq0$.
- All virtual processes share the impurity site $\rightarrow$ no reduction to independent bonds.

Two approximations will be made and are kept strictly separate. Approximation A ([Sec. 2.3.5](../../02-models/06-anderson-kondo-resolvent/)) is the downfolding itself.
Approximation B ([Sec. 2.3.8](../../02-models/08-anderson-kondo-scale/)) restricts the effective model to conduction states near the Fermi surface and is what defines the Kondo model. It is not part of the downfolding.

{{< box type="key" >}}

**Notation.** As in [Sec. 2.2](../../02-models/02-hubbard-heisenberg-blocks/): $\varepsilon_{\vb k}$, $\varepsilon_d$, $U$, $V$, $\Gamma$ and $E$ are numbers, while $\hat H$, $\hat H_c$, $\hat H_d$, $\hat H_V$, $\hat n_d$, $\hat{\vb S}_d$, $\hat{\vb s}_{\vb k\vb k'}$ and the projectors are operators. Band operators are written $\ccre{\vb k\sigma}$, $\cann{\vb k\sigma}$, impurity operators $\dcre\sigma$, $\dann\sigma$.

{{< /box >}}

The hybridisation $V$ is real and independent of $\vb k$ throughout. For a $\vb k$-dependent $V_{\vb k}$ the derivation is unchanged: every $V^2$ becomes $V_{\vb k}V^*_{\vb k'}$, and the couplings below acquire that factor.

## 2.3.1 The model and its atomic limit

The single-impurity Anderson model is $\hat H = \hat H_c + \hat H_d + \hat H_V$, with a conduction band, one correlated level $d$, and a hybridisation between them,

{{< box type="key" >}}

$$
\begin{align}
\begin{gathered}
\hat H_c = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\ccre{\vb k\sigma}\cann{\vb k\sigma},
\qquad
\hat H_d = \varepsilon_d\,\hat n_d + U\,\hat n_{d\uparrow}\hat n_{d\downarrow},
\qquad
\hat H_V = V\sum_{\vb k\sigma}\bigl(\ccre{\vb k\sigma}\dann\sigma + \dcre\sigma\cann{\vb k\sigma}\bigr),\\[1ex]
\hat H = \hat H_0 + \hat H_V,
\qquad
\hat H_0 = \hat H_c + \hat H_d ,
\end{gathered} \tag{2.38}
\end{align}
$$

{{< /box >}}

with $\hat n_{d\sigma} = \dcre\sigma\dann\sigma$, $\hat n_d = \hat n_{d\uparrow} + \hat n_{d\downarrow}$, and band energies measured from the Fermi energy, $E_F = 0$. The band extends from $-D$ to $D$. Its density of states per spin at the Fermi level is

$$
\begin{align}
\rho = \sum_{\vb k}\delta(\varepsilon_{\vb k}) , \notag
\end{align}
$$

summed over all $N$ values of $\vb k$, so that $\rho\propto N$ (for a density of states that is constant between $-D$ and $D$, $\rho = N/(2D)$). Correspondingly $V\propto1/\sqrt N$, and the combinations $\rho V^2$ and $\rho J$ below are independent of $N$. $\hat H_0$ is diagonal in the occupation-number basis (Fig. 2.6a).

{{< fig src="fig2-6.svg" alt="Energy diagram of a conduction band filled up to the Fermi level, the impurity levels at epsilon_d and epsilon_d plus U, and the two virtual processes with their energy costs" caption=`**Figure 2.6:** (a) The Anderson impurity model: a conduction band filled up to $E_F = 0$, the impurity level $\varepsilon_d < 0$ holding one electron, the doubly occupied level at $\varepsilon_d + U > 0$, and the hybridisation $V$ that transfers electrons between the two. (b) The two virtual processes that leave the local-moment block. The impurity electron leaves for an empty band state $\vb k$ above $E_F$ at the cost $\varepsilon_{\vb k} - \varepsilon_d$ (red), or an electron from an occupied band state $\vb k'$ below $E_F$ joins the impurity at the cost $U + \varepsilon_d - \varepsilon_{\vb k'}$ (blue). In the Hubbard model both costs were the single number $U$.` >}}

**Atomic limit, $V = 0$.** The impurity decouples. Its three charge states have the energies

$$
\begin{align}
E(n_d = 0) = 0,\qquad E(n_d = 1) = \varepsilon_d,\qquad E(n_d = 2) = 2\varepsilon_d + U . \tag{2.39}
\end{align}
$$

In the **local-moment regime** $\varepsilon_d < 0 < \varepsilon_d + U$ the impurity holds exactly one electron, with spin $\uparrow$ or $\downarrow$: a free spin $\tfrac12$. Every eigenstate of $\hat H_0$ is a product $\ket\sigma\otimes\ket{\text{band configuration}}$.

This is the analogue of the $2^N$-fold degenerate manifold of the Hubbard model, with one difference: the degeneracy to be lifted is only the twofold impurity spin. The band part is not degenerate but a continuum with its own dynamics. The question is how a small $V$ lifts the spin degeneracy, and the answer will be an exchange coupling between $\hat{\vb S}_d$ and the band.

**Small parameter.** $V$ alone cannot be the expansion parameter: it has the dimension of an energy, and the only other scales are $\varepsilon_d$, $U + \varepsilon_d$ and the bandwidth. What appears in every second-order process is $V^2$ summed over band states, which produces $\rho V^2 = \Gamma/\pi$, with $\rho$ the density of states defined below Eq. (2.38), and the **hybridisation width**

$$
\begin{align}
\Gamma := \pi\rho V^2 . \tag{2.40}
\end{align}
$$

The downfolding is controlled by

{{< box type="key" >}}

$$
\begin{align}
\Gamma\ll\abs{\varepsilon_d},\qquad \Gamma\ll U + \varepsilon_d , \tag{2.41}
\end{align}
$$

{{< /box >}}

the two distances of the Fermi energy from the charge-fluctuation thresholds. This replaces $z\abs{t}\ll U$ of the Hubbard case. When either inequality fails (**mixed valence**), the impurity charge fluctuates and no local moment exists.

## 2.3.2 Partition of the Hilbert space

We sort all states by the impurity occupation. The block label is $\hat n_d$ with eigenvalues $0$, $1$, $2$. Let $\hat P_m$ be the projector onto $\hat n_d = m$. Then

$$
\begin{align}
\hat P_m\hat P_{m'} = \delta_{mm'}\hat P_m,
\quad
\hat P_0 + \hat P_1 + \hat P_2 = \id,
\quad
\hat H_d\hat P_m = \bigl(m\,\varepsilon_d + U\,\delta_{m2}\bigr)\hat P_m,
\quad
\comm{\hat H_c}{\hat P_m} = 0 . \tag{2.42}
\end{align}
$$

The third relation is the analogue of $\hat V\hat Q_m = mU\hat Q_m$. The fourth holds because $\hat H_c$ does not touch the impurity. We name the blocks

{{< box type="key" >}}

$$
\begin{align}
\hat P := \hat P_1,
\qquad
\hat Q := \id - \hat P = \hat P_0 + \hat P_2 . \tag{2.43}
\end{align}
$$

{{< /box >}}

| Block | States it contains | $\hat H_0$ on the block | Physical picture |
|:--|:--|:--|:--|
| $\hat P\mathcal H = \hat P_1\mathcal H$ | impurity singly occupied, band arbitrary | $\hat H_c + \varepsilon_d$ | local moment plus free band |
| $\hat P_0\mathcal H$ | impurity empty, band holds one extra electron | $\hat H_c$ | hole on the impurity |
| $\hat P_2\mathcal H$ | impurity doubly occupied, band one electron short | $\hat H_c + 2\varepsilon_d + U$ | double occupancy on the impurity |

Two things differ from the Hubbard ladder. The ladder has three rungs and ends, because there is only one correlated site: $n_d$ cannot exceed $2$. And the “energy of a block” is no longer a number but an operator, $\hat H_c$ plus a number, because the band keeps moving inside every block (Fig. 2.7).

{{< fig src="fig2-7.svg" alt="Three Hilbert-space blocks of the Anderson model by impurity occupation, the singly occupied block coupled to the empty and the doubly occupied block" caption=`**Figure 2.7:** Hilbert space of the Anderson impurity model sorted by the impurity occupation $n_d$. The local-moment block $\hat P_1\mathcal H$ lies lowest. The two blocks of $\hat Q\mathcal H$ lie above it by $\abs{\varepsilon_d}$ and by $U + \varepsilon_d$, and every block carries the free band $\hat H_c$. The hybridisation connects $\hat P_1\mathcal H$ to both, but has no matrix elements between $\hat P_0\mathcal H$ and $\hat P_2\mathcal H$, since one hop changes $n_d$ by one, as in the Hubbard model. Compare the infinite doublon ladder of Fig. 2.4, in which the hopping also acted inside the high-energy blocks.` >}}

**$\hat H$ as a block matrix.** With $\hat H_{XY} = \hat X\hat H\hat Y$ and the blocks ordered $\hat P_0$, $\hat P_1$, $\hat P_2$,

$$
\begin{align}
\hat H = \begin{pmatrix}
\hat H_c\,\hat P_0 & \hat P_0\hat H_V\hat P_1 & 0\\
\hat P_1\hat H_V\hat P_0 & (\hat H_c + \varepsilon_d)\,\hat P_1 & \hat P_1\hat H_V\hat P_2\\
0 & \hat P_2\hat H_V\hat P_1 & (\hat H_c + 2\varepsilon_d + U)\,\hat P_2
\end{pmatrix}. \tag{2.44}
\end{align}
$$

- Diagonal blocks: the band moves, the impurity charge is fixed. In the Hubbard case the diagonal blocks contained $\hat Q_m\hat T\hat Q_m$, the motion of doublons. Here they contain $\hat H_c$, the motion of band electrons. For the kept block this is the new feature $\hat H_{PP}\neq0$.
- Off-diagonal blocks: one electron is transferred between impurity and band, $n_d$ changes by one.
- The two zeros, $\hat P_0\hat H\hat P_2 = 0$, have the same origin as those in Eq. (2.11): one hop changes the block label by at most one (shown in the next subsection). The difference from the Hubbard case is that $\hat H_V$ has no matrix elements inside $\hat Q\mathcal H$ at all, $\hat Q\hat H_V\hat Q = 0$. It changes $n_d$ by exactly one, never by zero, and $\hat Q = \hat P_0 + \hat P_2$ consists of two blocks that are not neighbours. In the Hubbard case the doublons move inside $\hat Q\mathcal H$, so $\hat Q\hat T\hat Q\neq0$.

The coarser $2\times2$ view is

$$
\begin{align}
\hat H = \begin{pmatrix}\hat H_{PP} & \hat H_{PQ}\\ \hat H_{QP} & \hat H_{QQ}\end{pmatrix},
\qquad
\hat H_{PP} = (\hat H_c + \varepsilon_d)\,\hat P_1,
\quad
\hat H_{QQ} = \hat Q\hat H_0\hat Q,
\quad
\hat H_{PQ} = \hat P_1\hat H_V\hat Q . \tag{2.45}
\end{align}
$$



## References

- P. W. Anderson, *Localized Magnetic States in Metals*, Physical Review **124**, 41-53 (1961).
