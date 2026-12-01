---
title: "The Formalism of Second Quantization I: Slater determinants and Fock space"
section: "5.2"
description: "Indistinguishability, the exchange selection rule and the spin-statistics theorem, Slater determinants, occupation numbers, and the dimensions of the many-particle Hilbert space and the Fock space."
minutes: 25
weight: 20
---
Our starting point is a small number of physical facts about systems of identical quantum particles.

**(i) Indistinguishability.** Identical quantum particles are **indistinguishable**: no measurement can tell which particle is which. Consequently every physical observable $\hat O$ must be invariant under any permutation of the particle labels. Denoting by $\hat P$ the operator that permutes particles, this means

$$
\comm{\hat O}{\hat P} = 0 ,
\qquad\text{so that}\qquad
\ket{\psi} \;\xrightarrow{\;\hat P\;}\; \hat P\ket{\psi} =: \ket{\tilde\psi}
\quad\Longrightarrow\quad
\mel{\psi}{\hat O}{\psi} = \mel{\tilde\psi}{\hat O}{\tilde\psi} . \tag{5.3}
$$

A permutation of the labels can never change a physical expectation value.

**(ii) Exchange selection rule.** In nature one finds **exclusively** two kinds of behaviour under particle exchange. Either the state is fully symmetric, or it is fully antisymmetric:

{{< box type="key" >}}
$$
\begin{align}
\hat P\,\ket{\psi_B} = \ket{\psi_B}
\qquad(\text{fully symmetric: \textbf{bosons}}), \tag{5.4} \\[4pt]
\hat P\,\ket{\psi_F} = (-1)^{\tau(P)}\,\ket{\psi_F}
\qquad(\text{fully antisymmetric: \textbf{fermions}}), \tag{5.5}
\end{align}
$$
{{< /box >}}

where $\tau(P)$ is the number of pairwise transpositions out of which the permutation $P$ is built (its parity), so that $(-1)^{\tau(P)} = \pm1$ for even/odd permutations.

**(iii) Spin-statistics theorem.** The two cases are tied to the intrinsic spin of the particle:

$$
\boxed{\text{Particles with half-integer spin are \textbf{fermions}; particles with integer spin are \textbf{bosons}.}} \tag{5.6}
$$

A rigorous proof requires relativistic quantum field theory and is beyond our scope. Note that the antisymmetry Eq. (5.5) immediately implies the **Pauli exclusion principle**: two fermions cannot occupy the same single-particle state, since exchanging them would have to leave the state both unchanged and sign-reversed, forcing it to vanish. Electrons carry spin $\tfrac12$ and are therefore fermions; *from here on we almost exlusively focus on fermions/electrons*.

For the eigenstates of the non-interacting Hamiltonian $H_0$, which are identified by the occupations of the single-particle levels $\ket\lambda$, the difference between the two kinds of particles is illustrated in Fig. 5.3.

{{< fig src="fig5-3.svg" caption="**Figure 5.3:** Occupation of the single-particle levels of a non-interacting Hamiltonian. Bosons can occupy a level in any number, fermions at most once." alt="Six energy levels occupied by bosons with occupation numbers 3, 1, 0, 2, 0, 1 and by fermions with occupation numbers 1, 1, 0, 1, 0, 0." width="520" >}}

## 5.2.1 Slater determinants

Consider $N_e$ fermions occupying single-particle states labelled by quantum numbers $\lambda$ (which collect everything: orbital, crystal momentum $\vb k$, band index, spin $\sigma$, ...). Start with the simplest non-trivial case, two particles in states $\lambda_1$ and $\lambda_2$. The correctly antisymmetrised wave function is

$$
\psi_F(x_1,x_2) = \frac{1}{\sqrt 2}\Bigl(\braket{x_1}{\lambda_1}\braket{x_2}{\lambda_2} - \braket{x_1}{\lambda_2}\braket{x_2}{\lambda_1}\Bigr), \tag{5.7}
$$

where $x_i$ collects the coordinates (and spin) of particle $i$. (The bosonic partner carries a $+$ sign.) In Dirac notation, with superscripts labelling the *particle index* and $\lambda$ the *quantum number*,

$$
\ket{\psi_F} \equiv \ket{\lambda_1,\lambda_2} = \frac{1}{\sqrt 2}\Bigl(\ket{\lambda_1}^{(1)}\ket{\lambda_2}^{(2)} - \ket{\lambda_2}^{(1)}\ket{\lambda_1}^{(2)}\Bigr) = \frac{1}{\sqrt 2}
\begin{vmatrix}
\ket{\lambda_1}^{(1)} & \ket{\lambda_1}^{(2)} \\[4pt]
\ket{\lambda_2}^{(1)} & \ket{\lambda_2}^{(2)}
\end{vmatrix} . \tag{5.8}
$$

The determinant form is no accident: a determinant changes sign whenever two columns (particle labels) are interchanged, which is exactly the antisymmetry Eq. (5.5), and it vanishes whenever two rows (quantum numbers) coincide, which is exactly the Pauli principle. The general $N_e$-fermion state is therefore the **Slater determinant**

$$
\ket{\psi_F} = \frac{1}{\sqrt{N_e!}}
\begin{vmatrix}
\ket{\lambda_1}^{(1)} & \cdots & \ket{\lambda_1}^{(N_e)} \\
\vdots & \ddots & \vdots \\
\ket{\lambda_{N_e}}^{(1)} & \cdots & \ket{\lambda_{N_e}}^{(N_e)}
\end{vmatrix} = \frac{1}{\sqrt{N_e!}}\sum_{P}(-1)^{\tau(P)}\,
\ket{\lambda_{P(1)}}^{(1)}\cdots\ket{\lambda_{P(N_e)}}^{(N_e)} , \tag{5.9}
$$

the sum running over all $N_e!$ permutations $P$ of the quantum numbers.

## 5.2.2 Occupation-number representation

Writing out the determinant Eq. (5.9) explicitly is tedious. There is a far less cumbersome bookkeeping. First fix, once and for all, a **normal order** of the single-particle quantum numbers, $\lambda_1 < \lambda_2 < \lambda_3 < \cdots$. Once the order is fixed, a Slater determinant is uniquely specified simply by stating *which* states are occupied, that is, by the set of **occupation numbers**:

$$
\ket{n_{\lambda_1}, n_{\lambda_2}, \ldots} = \ket{1,0,1,0,1,0,0,\ldots,0},
\qquad
n_\lambda \in \{0,1\},
\qquad
\sum_\lambda n_\lambda = N_e . \tag{5.10}
$$

The Pauli principle is built in: each $n_\lambda$ is either $0$ or $1$. This compact notation will be the natural home of the creation and annihilation operators introduced below.

## 5.2.3 Many-particle Hilbert space and its dimension

For a given particle number $N_e$ there are many Slater determinants. Together they span the **$N_e$-particle Hilbert space** $\mathcal F^{(N_e)}$, which is the **fully antisymmetric subspace** of the $N_e$-fold tensor product of single-particle Hilbert spaces $\mathcal H^{(1)}$:

$$
\mathcal F^{(N_e)} \subset \mathcal H^{(N_e)} = \underbrace{\mathcal H^{(1)} \otimes \mathcal H^{(1)} \otimes \cdots \otimes \mathcal H^{(1)}}_{N_e\ \text{factors}} . \tag{5.11}
$$

Any $N_e$-particle wave function can be written as a linear combination of Slater determinants spanning $\mathcal F^{(N_e)}$. How large is this space? Building a Slater determinant means choosing which $N_e$ of the available single-particle states are occupied: a pure combinatorics question. If there are $M$ single-particle quantum numbers in total, then

$$
\boxed{\;\dim \mathcal F^{(N_e)} = \binom{M}{N_e} = \frac{M!}{N_e!\,(M-N_e)!}\;}
\qquad (M \equiv \#\text{ single-particle quantum numbers}). \tag{5.12}
$$

{{< box type="example" title="Example 5.1: Atomic $d$-shell" >}}
The $d$-shell of an atom has orbital quantum number $L_z \in \{-2,-1,0,+1,+2\}$ and spin $S_z \in \{\pm\tfrac12\}$, hence $M = 10$ single-particle states. The dimensions $\dim\mathcal F^{(N_e)} = \binom{10}{N_e}$ are

$$
\begin{array}{c|ccccccccccc}
N_e & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 \\\hline
\dim\mathcal F^{(N_e)} & 1 & 10 & 45 & 120 & 210 & 252 & 210 & 120 & 45 & 10 & 1
\end{array}
$$

The two extreme cases are one-dimensional: the completely full shell, $\ket{1,1,\ldots,1}$, and the completely empty shell, $\ket{0,0,\ldots,0} \equiv \ket{0}$, the **vacuum state**. The largest space, $\dim\mathcal F^{(5)} = 252$, sits at half filling.
{{< /box >}}

{{< box type="example" title="Example 5.2: Lattice of hydrogen atoms" >}}
Now take one $1s$ orbital per site on a lattice; with spin this is $M = 2N_s$ states for $N_s$ sites. The dimension of the half-filled space ($N_e = N_s$) grows **exponentially** with system size. For a modest $10\times10 = 100$ sites one already finds

$$
\dim\mathcal F^{(\,N_e = 100\,)} = \binom{200}{100} \approx 9 \times 10^{58} .
$$

This exponential “wall” is the reason interacting lattice models cannot be diagonalised by brute force beyond a handful of sites, and it is the deeper motivation for everything that follows.
{{< /box >}}

Both examples are illustrated in Fig. 5.4.

{{< fig src="fig5-4.svg" caption="**Figure 5.4:** Dimension of the $N_e$-particle Hilbert space. (a) Atomic $d$-shell of Example 5.1. (b) Half-filled lattice of hydrogen atoms of Example 5.2, $\dim\mathcal F = \binom{2N_s}{N_s}$, for up to ten sites." alt="Bar chart of the dimensions 1, 10, 45, 120, 210, 252 and back down to 1 for the d shell, and a curve of the half-filled Hilbert space dimension growing exponentially with the number of sites." width="740" >}}

## 5.2.4 Fock space

Finally we allow the particle number to vary, by taking the **direct sum** of the $N_e$-particle spaces over all $N_e$. This defines the **Fock space**

{{< box type="key" >}}
$$
\mathcal F := \bigoplus_{N_e=0}^{\infty} \mathcal F^{(N_e)},
\qquad
\mathcal F^{(0)} = \mathbb{C}\ \ (\text{spanned by the vacuum } \ket{0}) . \tag{5.13}
$$
{{< /box >}}

Mathematically $\mathcal F$ is again a Hilbert space in its own right; for our purposes one may simply think of $\mathcal H^{(1)}$, $\mathcal F^{(N_e)}$ and $\mathcal F$ as vector spaces. We now know that Slater determinants span $\mathcal F$ and can be written as column vectors. But manipulating $\sim 10^{58}$-dimensional column vectors is no way to do physics. The decisive step is to introduce operators that move *between* the $\mathcal F^{(N_e)}$.
