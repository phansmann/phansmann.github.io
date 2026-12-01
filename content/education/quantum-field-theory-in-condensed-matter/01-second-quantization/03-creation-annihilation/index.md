---
title: "Creation and Annihilation Operators"
section: "1.2"
description: "Creation and annihilation operators on occupation-number states, their sign convention, and the (anti-)commutation relations that carry the whole formalism."
minutes: 30
weight: 30
---
For every single-particle quantum number $i$ we define a linear operator

$$
\cre i : \Fock \to \Fock , \tag{1.20}
$$

the **creation operator**, by its action on the occupation-number states:

{{< box type="key" >}}
$$
\cre i\,\ket{n_1, n_2, \ldots, n_i, \ldots}
:= (n_i+1)^{1/2}\,\underbrace{\zeta^{s_i}}_{\mathclap{\text{tied to the normal order}}}\,\ket{n_1, \ldots, n_i + 1, \ldots},
\qquad
s_i := \sum_{j=1}^{i-1} n_j . \tag{1.21}
$$
{{< /box >}}

For bosons ($\zeta=+1$) the sign factor is irrelevant. For fermions it depends on the normal order fixed in [Sec. 1.1.2](../02-occupation-numbers-fock-space/): a different order changes the signs of the basis states, but not the physics. For fermions ($\zeta = -1$) two comments are in order. First, a state with $n_i = 2$ is not a fermionic state: by the Pauli principle it is the zero vector, and therefore $\cre i\ket{\ldots,n_i=1,\ldots} = 0$. Equivalently, for fermions the prefactor $(n_i+1)^{1/2}$ can be replaced by $(1-n_i)$. Second, the sign $(-1)^{s_i}$, with $s_i$ the number of occupied states *preceding* $i$ in the normal order, is the bookkeeping device that encodes the antisymmetry.

Starting from the vacuum $\ket 0$, we can generate every basis state of $\Fock$ by repeated application of creation operators:

{{< box type="key" >}}
$$
\ket{n_1, n_2, \ldots} = \prod_i \frac{1}{(n_i!)^{1/2}}\,\bigl(\cre i\bigr)^{n_i}\,\ket{0} , \tag{1.22}
$$
{{< /box >}}

where the product is ordered with the index $i$ increasing from left to right.

{{< box type="insight" title="Creation operators (anti-)commute." >}}
From the definition Eq. (1.21),

$$
\bigl(\cre i\cre j - \zeta\,\cre j\cre i\bigr)\ket{n_1,n_2,\ldots} = 0 \qquad (i\neq j), \tag{1.23}
$$

or, in terms of the **$\zeta$-commutator** $\zcomm{\hat A}{\hat B} := \hat A\hat B - \zeta\,\hat B\hat A$ (a commutator for bosons, an anticommutator for fermions),

$$
\zcomm{\cre i}{\cre j} = 0 \qquad \text{for all } i,j . \tag{1.24}
$$

{{< reveal "Proof" >}}
Let $i<j$. Both orderings produce the same state, with $n_i\to n_i+1$ and $n_j\to n_j+1$, and the same factor $\sqrt{(n_i+1)(n_j+1)}$. Only the signs can differ. In $\cre i\cre j$, the operator $\cre j$ acts first and picks up $\zeta^{s_j}$, where $s_j$ counts the original $n_i$. Then $\cre i$ picks up $\zeta^{s_i}$, which does not depend on $n_j$ since $j>i$. In $\cre j\cre i$, the operator $\cre i$ acts first, so that $n_i$ is already increased by one when $\cre j$ acts and the sign becomes $\zeta^{s_j+1}$. Hence

$$
\cre j\cre i = \zeta\,\cre i\cre j
\quad\Longrightarrow\quad
\cre i\cre j - \zeta\,\cre j\cre i = (1-\zeta^2)\,\cre i\cre j = 0 .
$$

For $i=j$ we have $\zcomm{\cre i}{\cre i} = (1-\zeta)\,(\cre i)^2$. This vanishes for bosons because $1-\zeta=0$, and for fermions because $(\cre i)^2=0$ (Pauli principle).
{{< /reveal >}}
{{< /box >}}

To understand the Hermitian adjoint $\ann i := (\cre i)^\dagger$, we study the matrix elements of $\cre i$ between two configurations. By the definition Eq. (1.21), $\cre i$ turns $\ket{n_1',\ldots,n_i',\ldots}$ into a single configuration, the one with $n_i'$ increased by one. Because configurations are orthonormal, the projection onto $\bra{n_1,\ldots,n_i,\ldots}$ is non-zero only if this bra is exactly that configuration, i.e., $n_j = n_j'$ for all $j\neq i$ and $n_i = n_i'+1$:

$$
\mel{n_1,\ldots,n_i,\ldots}{\cre i}{n_1',\ldots,n_i',\ldots} = (n_i'+1)^{1/2}\,\zeta^{s_i}\;\delta_{n_1 n_1'}\cdots\delta_{n_i,\,n_i'+1}\cdots . \tag{1.25}
$$

The matrix elements of the adjoint operator are obtained by exchanging bra and ket and taking the complex conjugate, $\mel{n'}{\ann i}{n} = \mel{n}{\cre i}{n'}^*$. The right-hand side of Eq. (1.25) is real, so the conjugation changes nothing. It only remains to express the result in terms of the occupations $n_i$ of the ket on which $\ann i$ now acts. The Kronecker delta enforces $n_i' = n_i - 1$, so the prefactor becomes $(n_i'+1)^{1/2} = n_i^{1/2}$. The sign $\zeta^{s_i}$ is the same whether it is evaluated with the $n_j$ or with the $n_j'$, because $s_i$ only involves the occupations $n_{j<i}$, which coincide in bra and ket. Hence

$$
\mel{n_1',\ldots,n_i',\ldots}{\ann i}{n_1,\ldots,n_i,\ldots} = n_i^{1/2}\,\zeta^{s_i}\;\delta_{n_1' n_1}\cdots\delta_{n_i',\,n_i-1}\cdots . \tag{1.26}
$$

In words: $\ann i\ket{n_1,\ldots,n_i,\ldots}$ has a non-zero overlap with exactly one configuration, the one with $n_i$ decreased by one. Expanding in the orthonormal basis of configurations, $\ann i\ket{n} = \sum_{n'}\ket{n'}\mel{n'}{\ann i}{n}$, the sum therefore collapses to a single term

{{< box type="key" >}}
$$
\ann i\,\ket{n_1, \ldots, n_i, \ldots} = n_i^{1/2}\,\zeta^{s_i}\,\ket{n_1, \ldots, n_i - 1, \ldots} , \tag{1.27}
$$
{{< /box >}}

which defines the **annihilation operator**. The factor $n_i^{1/2}$ ensures that annihilating a particle in an empty state gives zero. Creation and annihilation operators move between neighbouring particle-number sectors of Fock space (Fig. 1.3):

$$
\cre i : \Fock^{N} \to \Fock^{N+1},
\qquad
\ann i : \Fock^{N} \to \Fock^{N-1} . \tag{1.28}
$$

{{< fig src="fig1-3.svg" caption="**Figure 1.3:** Creation operators climb from the $N$- to the $(N+1)$-particle sector, annihilation operators descend. Annihilating a particle in the vacuum gives zero, as does (for fermions in a finite system) creating a particle in the completely filled state. ${}^\ast$The zero vector $0$ is not to be confused with the vacuum state $\ket{0}$!" alt="The block diagram of Fock space with arrows: creation operators lead from each sector to the next larger one, annihilation operators lead back." width="390" >}}

{{< box type="insight" title="Question." >}}
Consider a fermionic system with $M$ single-particle states. What are the dimensions of the matrix representations of $\cre i$ and $\ann i$ in a basis of Slater determinants, and which blocks are non-zero?

{{< reveal "Answer" >}}
Both are $2^M\times 2^M$ matrices. The only non-zero blocks of $\cre i$ connect $\Fock^N$ to $\Fock^{N+1}$ and have dimension $\binom{M}{N+1}\times\binom{M}{N}$. They sit directly below the diagonal blocks of [Fig. 1.2](../02-occupation-numbers-fock-space/). The matrix of $\ann i$ is the Hermitian conjugate (here simply the transpose, since all entries are real).
{{< /reveal >}}
{{< /box >}}

**(Anti-)commutation relations.** The definitions Eq. (1.21) and Eq. (1.27) imply the **(anti-)commutation relations**

{{< box type="key" >}}
$$
\zcomm{\ann i}{\cre j} = \delta_{ij},
\qquad
\zcomm{\ann i}{\ann j} = 0,
\qquad
\zcomm{\cre i}{\cre j} = 0 . \tag{1.29}
$$
{{< /box >}}

These three relations **are** the formalism: the entire content of the exchange symmetry is now packed into the algebra of the $\hat a$'s. Everything that follows in this course rests on them.

*Proof:* The last relation is Eq. (1.24), and the second is its Hermitian conjugate. For the first relation with $i\neq j$, the argument of Eq. (1.24) applies unchanged: one ordering picks up one extra factor $\zeta$ relative to the other, so $\ann i\cre j = \zeta\,\cre j\ann i$. For $i=j$, both terms are diagonal in the occupation-number basis, and the sign factors $\zeta^{s_i}$ cancel because they appear twice:

$$
\begin{align*}
\ann i\cre i\ket{\ldots,n_i,\ldots} &= (n_i+1)\ket{\ldots,n_i,\ldots},
\\
\cre i\ann i\ket{\ldots,n_i,\ldots} &= n_i\ket{\ldots,n_i,\ldots} .
\end{align*}
$$

For bosons, $\comm{\ann i}{\cre i} = (n_i+1)-n_i = 1$. For fermions, the first term is $(1-n_i)$ by the Pauli principle, and $\acomm{\ann i}{\cre i} = (1-n_i)+n_i = 1$.

The combination

$$
\hat n_i := \cre i\ann i ,
\qquad
\hat n_i\,\ket{n_1,\ldots,n_i,\ldots} = n_i\,\ket{n_1,\ldots,n_i,\ldots} , \tag{1.30}
$$

is the **occupation-number operator**. It is diagonal in the occupation-number basis.
