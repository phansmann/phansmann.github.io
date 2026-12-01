---
title: "From the Anderson Impurity to the Kondo Model II: the resolvent and Approximation A"
section: "2.3"
description: "How the hybridisation connects the blocks, the exact elimination with the resolvent, and the leading-order downfolding (Approximation A)."
minutes: 25
weight: 60
---
## 2.3.3 How the hybridisation connects the blocks

$\hat H_V$ is a sum of terms, each moving one electron between the impurity and one band level $\vb k$. As with $\hat T$ in [Sec. 2.2.3](../../02-models/02-hubbard-heisenberg-blocks/), linearity reduces everything to the action of one term on one occupation-number basis state.

**One term.** $\ccre{\vb k\sigma}\dann\sigma$ takes a $\sigma$-electron from $d$ to $\vb k$, and $\dcre\sigma\cann{\vb k\sigma}$ does the reverse. Each gives zero or a single basis state, and $n_d$ changes by exactly $\pm1$:

| Term | $n_d$ before | Condition (else zero) | $n_d$ after |
|:--|:-:|:--|:-:|
| $\ccre{\vb k\sigma}\dann\sigma$ | 1 | impurity holds $\sigma$, level $\vb k$ empty | 0 |
| $\dcre\sigma\cann{\vb k\sigma}$ | 1 | impurity holds $-\sigma$ (Pauli), level $\vb k$ holds $\sigma$ | 2 |
| $\dcre\sigma\cann{\vb k\sigma}$ | 0 | level $\vb k$ holds $\sigma$ | 1 |
| $\ccre{\vb k\sigma}\dann\sigma$ | 2 | level $\vb k$ empty | 1 |

A single term never takes $n_d$ from $0$ to $2$ or back. As operator identities ([Exercise 2.7](../../02-models/problems/)),

{{< box type="key" >}}

$$
\begin{align}
\begin{split}
\hat P_1\hat H_V\hat P_1 &= 0,
\qquad
\hat H_V\hat P_1 = (\hat P_0 + \hat P_2)\,\hat H_V\hat P_1,\\
\hat P_0\hat H_V\hat P_2 &= \hat P_2\hat H_V\hat P_0 = 0
\quad\Longrightarrow\quad
\hat Q\hat H_V\hat Q = 0 .
\end{split} \tag{2.46}
\end{align}
$$

{{< /box >}}

The first two are the analogues of $\hat P\hat T\hat P = 0$ and $\hat T\hat P = \hat Q_1\hat T\hat P$ in (2.14). The zeros in the second line are the analogue of $\hat Q_m\hat T\hat Q_n = 0$ for $\abs{m-n}>1$, but the conclusion $\hat Q\hat H_V\hat Q = 0$ has none: in the Hubbard model a hop inside $\hat Q\mathcal H$ could move a doublon ($\hat Q_1\hat T\hat Q_1\neq0$), whereas $\hat H_V$ changes $n_d$ by exactly one and so can neither act inside $\hat P_0\mathcal H$ or $\hat P_2\mathcal H$ nor connect the two.

**Energy cost of leaving $\hat P\mathcal H$.** In the Hubbard case every hop out of $\hat P\mathcal H$ cost exactly $U$. Here the cost depends on which band level is involved. The clean way to state this is with commutators against $\hat H_0 = \hat H_c + \hat H_d$. From $\comm{\hat H_c}{\ccre{\vb k\sigma}} = \varepsilon_{\vb k}\ccre{\vb k\sigma}$ and $\comm{\hat H_d}{\dann\sigma} = -(\varepsilon_d + U\hat n_{d,-\sigma})\dann\sigma$ ([Exercise 2.8](../../02-models/problems/)),

$$
\begin{align}
\comm{\hat H_0}{\ccre{\vb k\sigma}\dann\sigma} = \bigl(\varepsilon_{\vb k} - \varepsilon_d - U\hat n_{d,-\sigma}\bigr)\,\ccre{\vb k\sigma}\dann\sigma,
\qquad
\comm{\hat H_0}{\dcre\sigma\cann{\vb k\sigma}} = \bigl(\varepsilon_d + U\hat n_{d,-\sigma} - \varepsilon_{\vb k}\bigr)\,\dcre\sigma\cann{\vb k\sigma} . \tag{2.47}
\end{align}
$$

Now act on $\hat P_1\mathcal H$. In the first case $\dann\sigma$ is non-zero only if the impurity holds $\sigma$, so $\hat n_{d,-\sigma} = 0$. In the second, $\dcre\sigma$ is non-zero only if the impurity holds $-\sigma$, so $\hat n_{d,-\sigma} = 1$. Hence

{{< box type="key" >}}

$$
\begin{align}
\begin{split}
\comm{\hat H_0}{\ccre{\vb k\sigma}\dann\sigma}\,\hat P_1 &= \bigl(\varepsilon_{\vb k} - \varepsilon_d\bigr)\,\ccre{\vb k\sigma}\dann\sigma\,\hat P_1,\\
\comm{\hat H_0}{\dcre\sigma\cann{\vb k\sigma}}\,\hat P_1 &= \bigl(U + \varepsilon_d - \varepsilon_{\vb k}\bigr)\,\dcre\sigma\cann{\vb k\sigma}\,\hat P_1 .
\end{split} \tag{2.48}
\end{align}
$$

{{< /box >}}

Read: removing the impurity electron into level $\vb k$ raises the $\hat H_0$ energy by $\varepsilon_{\vb k} - \varepsilon_d$, and adding a second electron from level $\vb k$ raises it by $U + \varepsilon_d - \varepsilon_{\vb k}$ (Fig. 2.6b). Both are positive for the levels that can take part ($\vb k$ empty above $E_F$ in the first case, $\vb k$ occupied below $E_F$ in the second), and both are at least $\abs{\varepsilon_d}$ or $U + \varepsilon_d$. These two relations replace the single number $U$ of the Hubbard model by a number attached to each term of the sum over $\vb k$.

**Consequences for the $2\times2$ blocks.** $\hat H_c$ commutes with all projectors and $\hat H_d$ is diagonal, so neither connects $\hat P\mathcal H$ to $\hat Q\mathcal H$. Together with $\hat Q\hat H_V\hat Q = 0$,

$$
\begin{align}
\hat H_{PP} = (\hat H_c + \varepsilon_d)\,\hat P_1,
\qquad
\hat H_{PQ} = \hat P_1\hat H_V\hat Q,
\qquad
\hat H_{QP} = \hat Q\hat H_V\hat P_1,
\qquad
\hat H_{QQ} = \hat Q\hat H_0\hat Q . \tag{2.49}
\end{align}
$$

$\hat H_{PP}\neq0$ means that first order in $V$ is not simply absent: the band moves in $\hat P\mathcal H$ regardless of $V$. What is absent at first order is any effect on the impurity spin, since $\hat P_1\hat H_V\hat P_1 = 0$. The spin can only be affected by leaving $\hat P\mathcal H$ and returning.

## 2.3.4 Exact elimination of the high-energy blocks: the resolvent

The elimination is word for word the one of [Sec. 2.2.4](../../02-models/03-hubbard-heisenberg-resolvent/), and we do not repeat it. Splitting $\hat H\ket\psi = E\ket\psi$ into its $\hat P$ and $\hat Q$ components and solving the $\hat Q$ equation gives (2.19),

$$
\begin{align}
\begin{split}
\hat H_{\mathrm{eff}}(E)\ket{\psi_P} &= E\ket{\psi_P},\\
\hat H_{\mathrm{eff}}(E) &= \hat H_{PP} + \hat H_{PQ}\,\hat G_Q(E)\,\hat H_{QP},
\qquad
\hat G_Q(E) = \bigl(E\hat Q - \hat H_{QQ}\bigr)^{-1} .
\end{split} \tag{2.50}
\end{align}
$$

This is exact. Inserting the blocks (2.49),

{{< box type="key" >}}

$$
\begin{align}
\hat H_{\mathrm{eff}}(E) = (\hat H_c + \varepsilon_d)\,\hat P_1 + \hat P_1\,\hat H_V\,\hat G_Q(E)\,\hat H_V\,\hat P_1,
\qquad
\hat G_Q(E) = \bigl(E\hat Q - \hat Q\hat H_0\hat Q\bigr)^{-1} . \tag{2.51}
\end{align}
$$

{{< /box >}}

Compared with the Hubbard formula $\hat H_{\mathrm{eff}}(E) = \hat P\hat T\hat Q_1\hat G_Q(E)\hat Q_1\hat T\hat P$, two things have changed.

**The first term is not zero.** $\hat H_{\mathrm{eff}}$ contains the free band plus the level energy. The second term is a correction to the band dynamics, not the whole effective Hamiltonian. This is the general situation. The Hubbard model at half filling was the special case in which the kept block had no dynamics of its own.

**The resolvent is known exactly.** Because $\hat Q\hat H_V\hat Q = 0$, the block $\hat H_{QQ} = \hat Q\hat H_0\hat Q$ contains no coupling at all. $\hat H_0$ is diagonal in the occupation-number basis, so $\hat G_Q(E)$ is the eigenbasis formula (2.18) with the basis states themselves as eigenstates,

$$
\begin{align}
\hat G_Q(E) = \sum_{\phi\in\hat Q\mathcal H}\frac{\dyad{\phi}{\phi}}{E - \epsilon_\phi},
\qquad
\hat H_0\ket\phi = \epsilon_\phi\ket\phi . \tag{2.52}
\end{align}
$$

In the Hubbard model the resolvent needed the expansion (2.24) in $\hat Q\hat T\hat Q$, because a doublon could move before recombining. Here nothing can happen inside $\hat Q\mathcal H$ except free band motion, and that is already diagonal. The difficulty has not disappeared, it has moved. The eigenvalues $\epsilon_\phi$ contain the band energies, so the denominators are not a single number $E - U$ but depend on the band configuration $\phi$ and on which level $\vb k$ was involved. The next subsection deals with this.

## 2.3.5 Approximation A: leading order in $\Gamma/\abs{\varepsilon_d}$

The approximation of this subsection is the downfolding proper. Its result is an $E$-independent $\hat H_{\mathrm{eff}}$ to order $V^2$, with denominators that still depend on the band energies.

**Pushing the resolvent through $\hat H_V$.** Take one term of $\hat H_V$ on the right of $\hat G_Q$ and use the commutators (2.48). Since $(E - \hat H_0)\,\ccre{\vb k\sigma}\dann\sigma\hat P_1 = \ccre{\vb k\sigma}\dann\sigma\,\bigl(E - \hat H_0 - (\varepsilon_{\vb k} - \varepsilon_d)\bigr)\hat P_1$ and $\hat H_0\hat P_1 = \hat H_{PP}$, inverting gives the exact identities

$$
\begin{align}
\begin{split}
\hat G_Q(E)\,\ccre{\vb k\sigma}\dann\sigma\,\hat P_1 &= \ccre{\vb k\sigma}\dann\sigma\,\bigl[(E - \hat H_{PP}) - (\varepsilon_{\vb k} - \varepsilon_d)\bigr]^{-1}\hat P_1,\\
\hat G_Q(E)\,\dcre\sigma\cann{\vb k\sigma}\,\hat P_1 &= \dcre\sigma\cann{\vb k\sigma}\,\bigl[(E - \hat H_{PP}) - (U + \varepsilon_d - \varepsilon_{\vb k})\bigr]^{-1}\hat P_1 .
\end{split} \tag{2.53}
\end{align}
$$

The inverses on the right act on $\hat P\mathcal H$. Compare with the Hubbard case, where the same manipulation gave the number $1/(E - U)$. Here the denominator has two parts: a number, the cost of the particular process, and the operator $E - \hat H_{PP}$.

**The approximation.** Each denominator in (2.53) contains two energies. The first is the cost of the virtual excursion, a number, $\Delta = \varepsilon_{\vb k} - \varepsilon_d$ or $\Delta = U + \varepsilon_d - \varepsilon_{\vb k}$. The second is the operator $E - \hat H_{PP}$, and it is small. On a low-energy eigenstate, $(E - \hat H_{PP})\ket{\psi_P} = (\hat H_{\mathrm{eff}} - \hat H_{PP})\ket{\psi_P} = \hat H_{PQ}\hat G_Q\hat H_{QP}\ket{\psi_P}$ is the energy shift produced by the coupling. Both $E$ and $\hat H_{PP}$ contain the band energy, which cancels in the difference, and what remains is of order $\Gamma$ in norm.[^1] The cost, in contrast, is large. The cheapest excursions start at the Fermi level: emptying the impurity into a level just above $E_F$ costs at least $\abs{\varepsilon_d}$, and filling it from a level just below $E_F$ costs at least $U + \varepsilon_d$. This lower bound requires the band in $\ket{\psi_P}$ to be close to the filled Fermi sea, with band excitations small compared with $\abs{\varepsilon_d}$ and $U + \varepsilon_d$. A band hole at $-\omega$ below $E_F$ would allow an excursion costing only $\abs{\varepsilon_d} - \omega$. Expanding in the small energy over the large one,

{{< box type="key" >}}

$$
\begin{align}
\begin{gathered}
\bigl[(E - \hat H_{PP}) - \Delta\bigr]^{-1} = -\frac{1}{\Delta}\Bigl[1 + \mathcal O\Bigl(\frac{\Gamma}{\Delta}\Bigr)\Bigr],
\\[1ex]
\text{valid for}\quad
\underbrace{\lVert E - \hat H_{PP}\rVert\sim\Gamma}_{\text{small}}
\;\ll\;
\underbrace{\Delta\geq\min\bigl(\abs{\varepsilon_d},\,U + \varepsilon_d\bigr)}_{\text{large}} ,
\end{gathered} \tag{2.54}
\end{align}
$$

{{< /box >}}

exactly as $1/(E - U)\to-1/U$ in [Sec. 2.2.5](../../02-models/03-hubbard-heisenberg-resolvent/), where the dropped piece was $E\sim t^2/U$. This is **Approximation A**, controlled by the condition (2.41). The higher orders of the expansion are not simply powers of $\Gamma/\Delta$: since $\hat H_c$ does not commute with $\hat H_V$, they bring in band-energy differences $\varepsilon_{\vb k} - \varepsilon_{\vb k'}$, which is the origin of the ambiguity discussed in the remark below. Inserting into (2.51) and writing out $\hat H_V$ on both sides,

$$
\begin{align}
\begin{split}
\hat H_{\mathrm{eff}} ={}& \hat H_c + \varepsilon_d - V^2\sum_{\vb k\vb k'\sigma\sigma'}\hat P_1\biggl[\frac{\dcre{\sigma'}\cann{\vb k'\sigma'}\;\ccre{\vb k\sigma}\dann\sigma}{\varepsilon_{\vb k} - \varepsilon_d} + \frac{\ccre{\vb k'\sigma'}\dann{\sigma'}\;\dcre\sigma\cann{\vb k\sigma}}{U + \varepsilon_d - \varepsilon_{\vb k}}\biggr]\hat P_1\\
&+ \mathcal O\Bigl(\frac{V^2\Gamma}{\varepsilon_d^2}\Bigr).
\end{split} \tag{2.55}
\end{align}
$$

In each term the operator on the right acts first. Read right to left: the impurity electron goes to level $\vb k$ (cost $\varepsilon_{\vb k} - \varepsilon_d$) and an electron from level $\vb k'$ comes back, or an electron from level $\vb k$ joins the impurity (cost $U + \varepsilon_d - \varepsilon_{\vb k}$) and one of the two then leaves to level $\vb k'$. In both, the impurity spin may have been exchanged with a band spin. The minus sign is the usual one for a second-order virtual process.

{{< box type="remark" title="On the denominators." >}}

The cost carries the index $\vb k$ of the first hop only. Pushing $\hat G_Q$ to the left instead would attach the index $\vb k'$. The two prescriptions differ by terms of relative order $\abs{\varepsilon_{\vb k} - \varepsilon_{\vb k'}}/\abs{\varepsilon_d}$, which lies within the accuracy of Approximation B below ([Exercise 2.11](../../02-models/problems/)). The Schrieffer-Wolff transformation produces the average of the two, which is manifestly Hermitian, and we adopt that symmetrised form in [Sec. 2.3.7](../../02-models/07-anderson-kondo-schrieffer-wolff/).

{{< /box >}}

Nothing has yet been assumed about $\varepsilon_{\vb k}$ and $\varepsilon_{\vb k'}$ themselves. The expression (2.55) is valid for band states anywhere in the band, as long as the costs stay large compared with $\Gamma$.


[^1]: Summed over the empty band levels, the shift is $(\Gamma/\pi)\ln[(D + \abs{\varepsilon_d})/\abs{\varepsilon_d}]$. The logarithm is harmless unless $D$ exceeds $\abs{\varepsilon_d}$ by orders of magnitude.