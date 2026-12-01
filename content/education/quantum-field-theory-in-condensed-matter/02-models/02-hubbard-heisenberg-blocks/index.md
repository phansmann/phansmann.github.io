---
title: "From the Hubbard to the Heisenberg Model I: the block structure"
section: "2.2"
description: "The atomic limit at half filling, the partition of the Hilbert space by the number of doublons, and how the hopping connects the blocks."
minutes: 25
weight: 20
---
At half filling and $U\gg\abs{t}$ the low-energy physics of the Hubbard model is a spin-$\tfrac12$ **Heisenberg model** with antiferromagnetic exchange coupling $J = 4t^2/U$. We derive this in second quantization by splitting the Hilbert space into a low-energy and a high-energy block. The high-energy block is first eliminated *exactly*, and only then do we expand in $t/U$. The elimination step introduces the **resolvent**, the first Green's function of this course.

{{< box type="key" >}}

**Notation.** Throughout this section $t$, $U$ and the energy $E$ are numbers. Everything else ($\hat H$, $\hat T$, $\hat V$, $\hat n$, $\hat{\vb S}$, projectors) is an operator on Fock space. A statement like “$\hat V$ equals $mU$ on a subspace” is an operator identity: $\hat V$ acts there as the number $mU$ times the identity.

{{< /box >}}

## 2.2.1 The atomic limit

For $t = 0$ the Hamiltonian $\hat H = \hat V$ is diagonal in the occupation-number basis, and a configuration costs $U$ for every doubly occupied site. Without calculations, we realise:

- *Ground states:* every site carries exactly one electron, with spin $\uparrow$ or $\downarrow$. Energy $0$, degeneracy $2^N$.
- *Lowest excitations:* move one electron to a neighbouring site. This leaves an empty site (a **holon**) and a doubly occupied site (a **doublon**). Energy $U$ (Fig. 2.3).

The system is a **Mott insulator**: charge is frozen by a gap $U$, while the spin configuration is completely undetermined. The question is how a small $t$ lifts the $2^N$-fold degeneracy. We will see that first order in $t$ gives nothing and second order gives the Heisenberg model.

{{< fig src="fig2-3.svg" alt="Two 3 by 3 lattices: all sites singly occupied, and after one hop a doublon next to a holon" caption=`**Figure 2.3:** The atomic limit $t = 0$ at half filling. Left: every site is singly occupied, the energy is zero whatever the spins, and the ground state is $2^N$-fold degenerate. Right: moving one electron to a neighbouring site with opposite spin creates a doubly occupied site (doublon) and an empty site (holon) at the energy cost $U$. For small $t$ these are the virtual intermediate states of the superexchange process.` >}}

{{< box type="remark" title="A word of caution on “doublon” and “holon”." >}}

In these notes the two words label basis configurations of the occupation-number basis, i.e., eigenstates of the double-occupancy operator $\hat D$ introduced in Sec. 2.2.2: a site with $n = 2$ or with $n = 0$. They are bookkeeping labels for the blocks $\hat Q_m$, nothing more. They should not be read as the statement that a doublon or a holon is a **quasi-particle**, i.e., a long-lived, well-defined excitation of the interacting system. That is a separate physical claim which has to be checked, and it holds only in the strong-coupling regime $U\gg z\abs{t}$, with $z$ the number of neighbours of a site. There a doublon-holon pair costs about $U$, its kinetic energy of order $z\abs{t}$ cannot be absorbed by the spin system without a high-order process, and its lifetime is exponentially long in $U/(z\abs{t})$, as observed in cold-atom experiments on doublon decay (Strohmaier et al. 2010, Sensarma et al. 2010). Away from that limit, at $U$ comparable to the bandwidth, the Hubbard bands are broad and incoherent, the spectral weight at a given $\vb k$ is spread over an energy range of the order of the bandwidth, and no sharp quasi-particle exists. The derivation below is unaffected, because it uses only the block structure. The interpretation in terms of “a doublon hopping” is reliable only where the perturbative expansion itself is.

{{< /box >}}

## 2.2.2 Partition of the Hilbert space

We sort all states by the number of doublons they contain. The tool is the **doublon-number operator**

$$
\begin{align}
\hat D = \sum_i\hat n_{i\uparrow}\hat n_{i\downarrow},
\qquad
\hat V = U\hat D . \tag{2.7}
\end{align}
$$

$\hat D$ is diagonal in the occupation-number basis with eigenvalues $m = 0,1,2,\ldots$ Let $\hat Q_m$ be the projector onto the eigenspace $\hat D = m$ within the $N$-electron sector. These projectors satisfy

$$
\begin{align}
\hat Q_m\hat Q_{m'} = \delta_{mm'}\hat Q_m,
\qquad
\sum_m\hat Q_m = \id,
\qquad
\hat D = \sum_m m\,\hat Q_m,
\qquad
\hat V\hat Q_m = mU\,\hat Q_m . \tag{2.8}
\end{align}
$$

The last relation is the operator identity announced above: on the block $\hat D = m$ the operator $\hat V$ acts as the number $mU$. The two kinds of block get their own names,

{{< box type="key" >}}

$$
\begin{align}
\hat P := \hat Q_0,
\qquad
\hat Q := \id - \hat P = \sum_{m\geq1}\hat Q_m . \tag{2.9}
\end{align}
$$

{{< /box >}}

At half filling $\hat D = 0$ forces exactly one electron per site, so $\hat P$ projects onto the $2^N$ spin configurations of the atomic limit. A basis of this **spin block** $\hat P\mathcal H$ is

$$
\begin{align}
\ket{\sigma_1\sigma_2\ldots\sigma_N} = \cre{1\sigma_1}\cre{2\sigma_2}\cdots\cre{N\sigma_N}\ket0 , \tag{2.10}
\end{align}
$$

with a fixed ordering of the sites that fixes the fermionic signs. $\hat P\mathcal H$ is the space we want to keep, $\hat Q\mathcal H$ the space we will eliminate (Fig. 2.4).

| Block | States | Energy at $t=0$ | Physical picture |
|:--|:--|:-:|:--|
| $\hat P\mathcal H = \hat Q_0\mathcal H$ | one electron per site | $0$ | spin system, $\dim = 2^N$ |
| $\hat Q_1\mathcal H$ | one doublon-holon pair, anywhere | $U$ | one charge excitation |
| $\hat Q_2\mathcal H$ | two doublon-holon pairs | $2U$ | two charge excitations |
| $\cdots$ | | $mU$ | $m$ charge excitations |

{{< fig src="fig2-4.svg" alt="Ladder of Hilbert-space blocks with 0, 1 and 2 doublons, connected by the hopping between neighbouring blocks" caption=`**Figure 2.4:** Hilbert space of the half-filled Hubbard model sorted by the number of doublons. At $t = 0$ the blocks are separated by multiples of $U$. The hopping connects neighbouring blocks only (right), and moves doublons and holons within a block (left). Within the spin block $\hat P\mathcal H$ it has no matrix elements at all (dashed), so the $2^N$-fold degeneracy can only be lifted by an excursion to $\hat Q_1\mathcal H$ and back.` >}}

**$\hat H$ as a block matrix.** For two projectors $\hat X,\hat Y$ write $\hat H_{XY} := \hat X\hat H\hat Y$. Ordering the blocks as $\hat Q_0,\hat Q_1,\hat Q_2,\ldots$, the Hamiltonian takes the form

$$
\begin{align}
\hat H = \begin{pmatrix}
\hat Q_0\hat T\hat Q_0 & \hat Q_0\hat T\hat Q_1 & 0 & \cdots\\
\hat Q_1\hat T\hat Q_0 & U\hat Q_1 + \hat Q_1\hat T\hat Q_1 & \hat Q_1\hat T\hat Q_2 & \cdots\\
0 & \hat Q_2\hat T\hat Q_1 & 2U\hat Q_2 + \hat Q_2\hat T\hat Q_2 & \cdots\\
\vdots & \vdots & \vdots & \ddots
\end{pmatrix}. \tag{2.11}
\end{align}
$$

The diagonal blocks describe motion inside a block: at fixed $\hat D$, doublons and holons hop around. The off-diagonal blocks $\hat Q_{m\pm1}\hat T\hat Q_m$ create or annihilate one doublon-holon pair. $\hat V$ appears only on the diagonal, because $\hat V = \sum_m mU\hat Q_m$ commutes with every $\hat Q_m$. The zeros, $\hat Q_m\hat T\hat Q_n = 0$ for $\abs{m-n}>1$, and the vanishing of $\hat Q_0\hat T\hat Q_0$ are shown in the next section. The coarser $2\times2$ view, which is all we need for the elimination, groups everything with $\hat D\geq1$ into $\hat Q$:

$$
\begin{align}
\hat H = \begin{pmatrix}\hat H_{PP} & \hat H_{PQ}\\ \hat H_{QP} & \hat H_{QQ}\end{pmatrix},
\quad
\hat H_{PP} = \hat P\hat H\hat P,\;\; \hat H_{PQ} = \hat P\hat H\hat Q,\;\; \hat H_{QP} = \hat Q\hat H\hat P,\;\; \hat H_{QQ} = \hat Q\hat H\hat Q . \tag{2.12}
\end{align}
$$

## 2.2.3 How the hopping connects the blocks

$\hat T$ is a sum of many single-hop terms. Since $\hat T$ is linear, its action on any state follows from the action of one term on one occupation-number basis state. The sum over all hoppings then simply produces a superposition of many final states. 

**One hopping term.** Take $\cre{j\sigma}\ann{i\sigma}$, which moves a $\sigma$-electron from site $i$ to site $j$. Acting on a basis state it gives either zero or another single basis state. Only $n_i$ and $n_j$ change, $n_i\to n_i-1$ and $n_j\to n_j+1$, so only the doublon count on the sites $i$ and $j$ can change:

| $n_i$ before | $n_j$ before | $n_i$ after | $n_j$ after | $\Delta D$ |
|:-:|:-:|:-:|:-:|:-:|
| 1 | 1 | 0 | 2 | $+1$ |
| 2 | 0 | 1 | 1 | $-1$ |
| 2 | 1 | 1 | 2 | $0$ |
| 1 | 0 | 0 | 1 | $0$ |

The term gives zero if site $i$ holds no $\sigma$-electron or if site $j$ already holds one (Pauli). Hence one hop changes $D$ by $-1$, $0$ or $+1$ and never by more. Summing over all terms,

$$
\begin{align}
\hat Q_m\hat T\hat Q_n = 0\qquad\text{for }\abs{m-n}>1 , \tag{2.13}
\end{align}
$$

which proves the zeros in (2.11).

**Acting on the spin block.** In a state of $\hat P\mathcal H$ every site has $n=1$, so only the first row of the table occurs: $\Delta D = +1$, or the term gives zero. On a bond $(i,j)$:

- $\ket{\ldots\uparrow_i\ldots\downarrow_j\ldots}$: the $\uparrow$-electron can hop to $j$.\
  $\rightarrow$ Result: holon on $i$, doublon on $j$, a state in $\hat Q_1\mathcal H$.
- $\ket{\ldots\uparrow_i\ldots\uparrow_j\ldots}$: $\cre{j\uparrow}$ hits an occupied orbital.\
  $\rightarrow$ Result: zero. **Parallel spins cannot hop.**

Applying the full $\hat T$ to a spin configuration gives a sum over all bonds with antiparallel spins, and each term contains exactly one doublon-holon pair on that bond. All of them lie in $\hat Q_1\mathcal H$, which means “one doublon anywhere”, not at a fixed position. As operator identities,

{{< box type="key" >}}

$$
\begin{align}
\hat P\hat T\hat P = 0,
\qquad
\hat T\hat P = \hat Q_1\hat T\hat P,
\qquad
\hat P\hat T = \hat P\hat T\hat Q_1 . \tag{2.14}
\end{align}
$$

{{< /box >}}

The third relation is the Hermitian conjugate of the second ($\hat T^\dagger = \hat T$, $\hat P^\dagger = \hat P$, $\hat Q_1^\dagger = \hat Q_1$). For the $2\times2$ blocks this means the following. $\hat V$ does not connect different blocks, $\hat P\hat V\hat Q = 0$, because $\hat P\hat Q_m = 0$ for $m\geq1$, and $\hat P\hat V\hat P = 0$ since $\hat P\mathcal H$ has no doublons. Together,

$$
\begin{align}
\hat H_{PP} = 0,
\qquad
\hat H_{PQ} = \hat P\hat T\hat Q_1,
\qquad
\hat H_{QP} = \hat Q_1\hat T\hat P . \tag{2.15}
\end{align}
$$

Physically, $\hat H_{PP} = 0$ means that the degeneracy is *not* lifted at first order in $t$. A single hop always leaves the spin block, so any splitting must come from processes that leave $\hat P\mathcal H$ and return.


## References

- N. Strohmaier, D. Greif, R. Jördens, L. Tarruell, H. Moritz, T. Esslinger, R. Sensarma, D. Pekker, E. Altman, E. Demler, *Observation of Elastic Doublon Decay in the Fermi-Hubbard Model*, Physical Review Letters **104**, 080401 (2010).
- Rajdeep Sensarma, David Pekker, Ehud Altman, Eugene Demler, Niels Strohmaier, Daniel Greif, Robert Jördens, Leticia Tarruell, Henning Moritz, Tilman Esslinger, *Lifetime of double occupancies in the Fermi-Hubbard model*, Physical Review B **82**, 224302 (2010).
