---
title: "From the Hubbard to the Heisenberg Model II: the resolvent"
section: "2.2"
description: "Exact elimination of the high-energy block with the resolvent, the energy-dependent effective Hamiltonian, and its leading order in t/U."
minutes: 25
weight: 30
---
## 2.2.4 Exact elimination of the high-energy block: the resolvent

We now remove $\hat Q\mathcal H$ from the eigenvalue problem **without any approximation**. The price is that **the resulting Hamiltonian in $\hat P\mathcal H$ depends on the energy**.

**Step 1: split the Schrödinger equation.** Let $\hat H\ket\psi = E\ket\psi$ with $E$ a number, and decompose $\ket\psi = \ket{\psi_P} + \ket{\psi_Q}$ with $\ket{\psi_P} = \hat P\ket\psi$ and $\ket{\psi_Q} = \hat Q\ket\psi$. Inserting $\id = \hat P + \hat Q$ between $\hat H$ and $\ket\psi$ and projecting the equation with $\hat P$ and with $\hat Q$ gives

$$
\begin{align}
\text{(i)}\quad \hat H_{PP}\ket{\psi_P} + \hat H_{PQ}\ket{\psi_Q} = E\ket{\psi_P},
\qquad\qquad
\text{(ii)}\quad \hat H_{QP}\ket{\psi_P} + \hat H_{QQ}\ket{\psi_Q} = E\ket{\psi_Q} . \tag{2.16}
\end{align}
$$

Equation (ii) means that the high-energy component $\ket{\psi_Q}$ exists only because the coupling $\hat H_{QP}$ “feeds” it from the low-energy component. Without coupling, $\ket{\psi_Q}$ would vanish for any low-energy eigenstate.

**Step 2: solve (ii) for $\ket{\psi_Q}$.** Rearranged, (ii) reads $(E\hat Q - \hat H_{QQ})\ket{\psi_Q} = \hat H_{QP}\ket{\psi_P}$, where $E\hat Q$ is the number $E$ times the identity on $\hat Q\mathcal H$. To solve for $\ket{\psi_Q}$ we must invert the operator $E\hat Q - \hat H_{QQ}$.

**Step 3: the resolvent.** This inverse has a name. The **resolvent** of the high-energy block is the operator

{{< box type="key" >}}

$$
\begin{align}
\begin{split}
\hat G_Q(E) &:= \bigl(E\hat Q - \hat H_{QQ}\bigr)^{-1},
\qquad
\hat G_Q = \hat Q\hat G_Q\hat Q ,\\
\hat G_Q(E)\bigl(E\hat Q - \hat H_{QQ}\bigr) &= \bigl(E\hat Q - \hat H_{QQ}\bigr)\hat G_Q(E) = \hat Q .
\end{split} \tag{2.17}
\end{align}
$$

{{< /box >}}

How to understand the resolvent:

- It is an operator that depends on the scalar $E$. For each value of $E$ it is a different operator.
- It is an inverse on $\hat Q\mathcal H$ only. On the full space, $E\hat Q - \hat H_{QQ}$ maps every vector of $\hat P\mathcal H$ to zero and cannot be inverted there. We never need it there, since it only ever acts on vectors in $\hat Q\mathcal H$.
- It exists whenever $E$ is not an eigenvalue of $\hat H_{QQ}$. The eigenvalues of $\hat H_{QQ}$ lie near $U, 2U,\ldots$, and we are interested in $E$ close to $0$, so for $U\gg\abs{t}$ there is no problem.

{{< box type="insight" title="The resolvent in the eigenbasis of the high-energy block." >}}

Let $\hat H_{QQ}\ket k = E_k\ket k$ with $\{\ket k\}$ an orthonormal basis of $\hat Q\mathcal H$. Then

$$
\begin{align}
\hat G_Q(E) = \sum_k\frac{\dyad{k}{k}}{E - E_k} . \tag{2.18}
\end{align}
$$

{{< reveal "Proof" >}}

Multiplying by $E\hat Q - \hat H_{QQ}$ cancels each denominator and leaves $\sum_k\dyad{k}{k} = \hat Q$. The resolvent is thus diagonal in the eigenbasis of the high-energy block, and each intermediate state $\ket k$ is weighted by the energy denominator $1/(E - E_k)$: states far above $E$ are strongly suppressed. You have seen this object before. Second-order perturbation theory gives $E^{(2)} = \sum_k\abs{\mel{k}{\hat H'}{0}}^2/(E_0 - E_k)$, which is the matrix element $\mel{0}{\hat H'\hat G_Q(E_0)\hat H'}{0}$. The resolvent contains the sum over intermediate states and their energy denominators into a single operator. As we will see in the next chapter, it is the operator version of the **Green function** which is closely related to measurable observables and therefore **a central object of our entire theory**.

{{< /reveal >}}

{{< /box >}}

**Step 4: the effective Hamiltonian.** With the resolvent, equation (ii) is solved by $\ket{\psi_Q} = \hat G_Q(E)\hat H_{QP}\ket{\psi_P}$. Inserting this into (i),

{{< box type="key" >}}

$$
\begin{align}
\hat H_{\mathrm{eff}}(E)\ket{\psi_P} = E\ket{\psi_P},
\qquad
\hat H_{\mathrm{eff}}(E) = \hat H_{PP} + \hat H_{PQ}\,\hat G_Q(E)\,\hat H_{QP} . \tag{2.19}
\end{align}
$$

{{< /box >}}

Note that **this step is still exact**: every eigenvalue $E$ of $\hat H$ with $\ket{\psi_P}\neq0$ is an eigenvalue of $\hat H_{\mathrm{eff}}(E)$ on $\hat P\mathcal H$. Read the second term from right to left. $\hat H_{QP}$ takes the state out of the spin block, $\hat G_Q(E)$ propagates it inside the high-energy block, weighted by energy denominators, and $\hat H_{PQ}$ brings it back. The price of exactness is that $E$ appears on both sides, so **the eigenvalue problem is non-linear in $E$**!!

{{< box type="remark" title="IMPORTANT:" >}}

This partitioning procedure is a **generic strategy and by no means specific to the Hubbard model**. You can use it for any Hamiltonian. Due to its generic nature it is also known under several names depending on the community-slang[^1]: **Löwdin partitioning**, **Feshbach projection**, or simply **downfolding**. The same exact formula underlies many effective models in condensed matter physics and quantum chemistry. Only the choice of the blocks and the approximation for $\hat G_Q$ change from case to case.

{{< /box >}}

We now continue with our specific problem of the Hubbard model with (2.15),

$$
\begin{align}
\hat H_{\mathrm{eff}}(E) = \hat P\hat T\hat Q_1\,\hat G_Q(E)\,\hat Q_1\hat T\hat P . \tag{2.20}
\end{align}
$$

The resolvent acts on all of $\hat Q\mathcal H$, including $\hat Q_2\mathcal H$ and beyond, because $\hat H_{QQ}$ mixes these blocks. **Only its $\hat Q_1$-$\hat Q_1$ block enters $\hat H_{\mathrm{eff}}$**.

## 2.2.5 Leading order in $t/U$

**The only approximation of the whole derivation happens now.** Its result is the effective Hamiltonian

{{< box type="key" >}}

$$
\begin{align}
\hat H_{\mathrm{eff}} = -\frac1U\,\hat P\,\hat T^2\,\hat P , \tag{2.21}
\end{align}
$$

{{< /box >}}

which no longer depends on $E$. The rest of this subsection shows how it comes about.

**Scales.** We look for eigenvalues $E$ of order $t^2/U$, close to the degenerate level $0$. Inside $\hat Q\mathcal H$ the Hamiltonian is $\hat H_{QQ} = U\hat D\hat Q + \hat Q\hat T\hat Q$. The first part is of order $U$, the hopping part $\hat Q\hat T\hat Q$ is of order $\abs{t}$ (at most $z\abs{t}$ for $z$ neighbours). The hopping inside $\hat Q\mathcal H$ is therefore a small correction to the energy cost of the doublons.

**The unperturbed resolvent.** Without $\hat Q\hat T\hat Q$ the resolvent is known exactly, because $\hat D$ is diagonal with eigenspaces $\hat Q_m$:

$$
\begin{align}
\hat G^{(0)}_Q(E) = \bigl(E\hat Q - U\hat D\hat Q\bigr)^{-1} = \sum_{m\geq1}\frac{\hat Q_m}{E - mU} . \tag{2.22}
\end{align}
$$

This is the eigenbasis formula (2.18) with numbers $1/(E-mU)$ multiplying projectors.

**Expansion in $\hat Q\hat T\hat Q$.** For operators $\hat A$ and $\hat B$ with $\hat A$ invertible and $\hat B$ small compared to $\hat A$, the geometric series generalises to

$$
\begin{align}
(\hat A - \hat B)^{-1} = \hat A^{-1} + \hat A^{-1}\hat B\hat A^{-1} + \hat A^{-1}\hat B\hat A^{-1}\hat B\hat A^{-1} + \cdots \tag{2.23}
\end{align}
$$

Take $\hat A = E\hat Q - U\hat D\hat Q$ and $\hat B = \hat Q\hat T\hat Q$. The expansion parameter is of order $z\abs{t}/U\ll1$,

$$
\begin{align}
\hat G_Q(E) = \hat G_Q^{(0)} + \hat G_Q^{(0)}\,\hat Q\hat T\hat Q\,\hat G_Q^{(0)} + \cdots \tag{2.24}
\end{align}
$$

Only the $\hat Q_1$-$\hat Q_1$ block is needed. Using $\hat Q_1\hat G^{(0)}_Q = \hat Q_1/(E-U)$,

$$
\begin{align}
\hat Q_1\hat G_Q(E)\hat Q_1 = \frac{\hat Q_1}{E-U} + \frac{\hat Q_1\hat T\hat Q_1}{(E-U)^2} + \cdots \tag{2.25}
\end{align}
$$

The second term is smaller by a factor of order $z\abs{t}/U$. Physically it describes the doublon or the holon hopping once more before the pair recombines.

**Removing the energy dependence.** **The remaining $E$-dependence drops out** when we expand $1/(E-U) = -\frac1U(1 + E/U + \cdots)$. Since $E\sim t^2/U$, the correction $E/U$ is of order $t^2/U^2$. To leading order $\hat Q_1\hat G_Q(E)\hat Q_1 = -\hat Q_1/U$. Inserting into (2.20) and using $\hat Q_1\hat T\hat P = \hat T\hat P$,

$$
\begin{align}
\hat H_{\mathrm{eff}} = -\frac1U\,\hat P\hat T\hat Q_1\hat T\hat P = -\frac1U\,\hat P\,\hat T^2\,\hat P , \tag{2.26}
\end{align}
$$

which is the announced result (2.21). It is an ordinary, $E$-independent operator on $\hat P\mathcal H$. Read right to left: an electron hops and creates a doublon-holon pair at energy cost $U$, then an electron hops back and annihilates the pair. The amplitude $t^2$ is divided by the energy cost $U$. The minus sign is general: a second-order virtual process always lowers the energy.

{{< box type="remark" >}}

The neglected terms are of relative order $z\abs{t}/U$ and $(zt/U)^2$. The coordination number $z$ enters here and nowhere else, since $J$ itself will be a single-bond quantity. On a dimer ($z=1$) $\hat Q_1\hat T\hat Q_1 = 0$ exactly, because the pair has nowhere to move. On the square lattice the odd orders vanish ([Exercise 2.4](../../02-models/problems/)), so the first correction to $\hat H_{\mathrm{eff}}$ is of order $t^4/U^3$.

{{< /box >}}



[^1]: an underestimated obstacle for young researchers