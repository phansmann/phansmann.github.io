---
title: "Many-Particle States and Fock Space II: occupation numbers and Fock space"
section: "1.1"
description: "Occupation-number states, single-configuration states and correlation, and the Fock space as the direct sum of all N-particle sectors."
minutes: 30
weight: 20
---
## 1.1.2 Occupation-number representation

We now agree on a **normal order** of the quantum numbers, $\lambda_1 < \lambda_2 < \lambda_3 < \cdots$ (the usefulness of this convention will become very clear shortly). A many-particle state can then be read as an *$N$-letter word*, for example the 10-particle (bosonic) state

$$
\ket{1,1,1,2,3,3,5,6,6,6} \tag{1.13}
$$

where each digit indicates the level occupied by the corresponding particle. This notation contains **redundant information**. Instead, as the particles are indistinguishable, we could state only how often each quantum number appears, i.e., use the **occupation numbers** $n_\lambda$ (cf. [Fig. 1.1](../01-symmetrised-states/)). The state, now a word with as many letters as there are quantum numbers, then reads

$$
\ket{n_1,n_2,n_3,\ldots} = \ket{3,1,2,0,1,3,0,\ldots},
\qquad
\sum_\lambda n_\lambda = N . \tag{1.14}
$$

For fermions the notation is the same, with $n_\lambda \in \{0,1\}$. Any state $\ket{\psi}$ in $\Fock^N$ can be obtained as

$$
\ket{\psi} = \mathop{{\sum}'}_{n_1,n_2,\ldots} c_{n_1,n_2,\ldots}\,\ket{n_1,n_2,\ldots} , \tag{1.15}
$$

where the prime restricts the sum to $\sum_\lambda n_\lambda = N$.

{{< box type="insight" title="Orthogonality of configurations." >}}
The $N$-particle states $\ket{n_1,n_2,\ldots}$ are orthonormal, because the underlying single-particle states $\ket{\lambda}$ are.

{{< reveal "Proof" >}}
Inserting Eq. (1.10) for both states, $\braket{n_1',n_2',\ldots}{n_1,n_2,\ldots}$ is a sum over pairs of permutations $P,P'$ of products $\prod_{\alpha=1}^N\braket{\lambda'_{P'\alpha}}{\lambda_{P\alpha}}$. Such a product is non-zero only if $\lambda'_{P'\alpha}=\lambda_{P\alpha}$ for every particle $\alpha$, i.e., only if both lists contain the same quantum numbers with the same multiplicities, $n'_\lambda = n_\lambda$ for all $\lambda$. For $n'=n$ the normalisation in Eq. (1.10) is chosen such that the result is one.
{{< /reveal >}}
{{< /box >}}

$N$-particle states that can be reduced to a single component in Eq. (1.15) are called **single-configuration states**: for fermions a single **Slater determinant** Eq. (1.11), for bosons a single **permanent**, the symmetrised product Eq. (1.10). This notion is important to judge the **degree of correlation** between particles. Note that it depends on the single-particle basis: a state that is a superposition of many configurations in one basis can be a single configuration in another. A state is called **uncorrelated** if there *exists* a single-particle basis in which it is a single configuration. For fermions, the Hartree-Fock approximation is the best such state for a given Hamiltonian, and the energy it misses is called the **correlation energy**.

{{< box type="side" title="Correlation and entanglement." >}}
How does this notion of correlation relate to **entanglement** in the sense of quantum information? Entanglement is defined with respect to a partition of the Hilbert space into subsystems, and for identical particles there are two natural choices.

(i) *Particles as subsystems.* With respect to the tensor-product structure $\mathcal H^{(1)}\otimes\cdots\otimes\mathcal H^{(1)}$, even a single Slater determinant such as Eq. (1.8) is not a product state and formally looks entangled. For bosons the only genuine product states are the condensates $\ket\lambda\otimes\cdots\otimes\ket\lambda$, every other permanent formally looks entangled as well. This “entanglement” is a pure consequence of the (anti-)symmetrisation. The particle labels are not physically accessible (indistinguishability), so it carries no physical correlation and cannot be used as a resource. The meaningful statement is therefore: a fermionic state is **non-entangled (uncorrelated)** if and only if it is a single Slater determinant, a bosonic state if and only if it is a single permanent. For fermions a basis-independent test is provided by the one-particle reduced density matrix $\rho_{ij} = \mel{\psi}{\cre j\ann i}{\psi}$ (operators defined in [Sec. 1.2](../03-creation-annihilation/)): its eigenvalues, the natural occupation numbers, lie in $[0,1]$, and the state is a single Slater determinant if and only if all of them are $0$ or $1$, i.e., $\rho^2=\rho$. Fractional natural occupations quantify the correlation. For bosons the natural occupations of a single permanent are the integers $n_\lambda$, but integer occupations alone do not guarantee a single permanent, and the bosonic case is altogether more subtle.

(ii) *Modes as subsystems.* The Fock space of $M$ single-particle states (modes) can be viewed as a system of $M$ occupation-number “qubits” (for fermions up to sign conventions), and the occupation-number states are product states with respect to this partition. This **mode entanglement** depends on the single-particle basis. Example: one electron in the bonding orbital of H~2~ is a single Slater determinant, but in the basis of the two atomic orbitals it reads $(\ket{1,0}+\ket{0,1})/\sqrt2$, which is entangled between the two atoms. Entanglement between sites or spatial regions, as measured by the entanglement entropy of lattice models, is of this type.

In short: correlation (beyond a single Slater determinant) is a property of the state alone, whereas mode entanglement additionally depends on the chosen single-particle basis.
{{< /box >}}

## 1.1.3 Fock space

Next we go from a fixed particle number $N$ to the **grand-canonical ensemble**.

{{< box type="remark" >}}
The general $N$-particle Hilbert space spanned by the single-particle product states $\ket{\lambda_1}\otimes\cdots\otimes\ket{\lambda_N}$ is the direct product of the single-particle Hilbert spaces $\mathcal H^{(1)}$,

$$
\mathcal H^N = \underbrace{\mathcal H^{(1)} \otimes \cdots \otimes \mathcal H^{(1)}}_{N\ \text{factors}} . \tag{1.16}
$$

Due to the axiom of the exchange selection rule, however, only the **subspaces of fully (anti-)symmetric states** are relevant. We denote them by $\Fock^N \subset \mathcal H^N$.
{{< /box >}}

We are now ready to define the **Fock space** as the direct sum of all physical $N$-particle Hilbert spaces:

{{< box type="key" >}}
$$
\Fock := \bigoplus_{N=0}^{\infty} \Fock^N . \tag{1.17}
$$
{{< /box >}}

For a fermionic system with a *finite* single-particle spectrum (e.g., an atomic shell), the maximal particle number equals the number $M$ of single-particle states, and we can think of the Fock space as a block structure of **$N$-particle sectors** of dimension $\binom{M}{N}$ (Fig. 1.2).

{{< fig src="fig1-2.svg" caption="**Figure 1.2:** Block structure of the Fock space of a fermionic system with $M$ single-particle states. Each block is an $N$-particle sector $\Fock^N$. The one-dimensional sector $N=0$ contains the vacuum state $\ket 0$, the one-dimensional sector $N=M$ the completely filled state." alt="Diagonal blocks labelled N=0, N=1, N=2 up to N=M inside a large bracket." width="540" >}}

{{< box type="insight" title="Question." >}}
How large is the dimension of the full Fock space for finite $M$ (e.g., a $d$-shell of an atom)?

{{< reveal "Answer" >}}
$$
\dim\Fock = \sum_{N=0}^{M}\binom{M}{N} = 2^M , \tag{1.18}
$$

which for a $d$-shell ($M=10$, see Example 1.1) gives $2^{10} = 1024$.
{{< /reveal >}}
{{< /box >}}

{{< box type="example" title="Example 1.1: Atomic $d$-shell" >}}
The $d$-shell of an atom has orbital quantum number $L_z \in \{-2,-1,0,+1,+2\}$ and spin $S_z \in \{\pm\tfrac12\}$, hence $M = 10$ single-particle states. The dimensions $\dim\Fock^{N} = \binom{10}{N}$ are

$$
\begin{array}{c|ccccccccccc}
N & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 \\\hline
\dim\Fock^{N} & 1 & 10 & 45 & 120 & 210 & 252 & 210 & 120 & 45 & 10 & 1
\end{array}
$$

The two extreme cases are one-dimensional: the completely empty shell and the completely full shell. The largest sector, $\dim\Fock^{5} = 252$, sits at half filling.
{{< /box >}}

{{< box type="example" title="Example 1.2: Lattice of hydrogen atoms" >}}
Take one $1s$ orbital per site on a lattice. With spin this gives $M = 2N_s$ single-particle states for $N_s$ sites. The dimension of the half-filled sector ($N = N_s$) grows **exponentially** with system size. For a modest $10\times10$ lattice ($N_s=100$) one already finds

$$
\dim\Fock^{100} = \binom{200}{100} \approx 9 \times 10^{58} .
$$

This exponential wall is the reason why interacting lattice models cannot be diagonalised by brute force beyond a few tens of sites. Even the small $4\times4$ lattice sketched below ($N_s=16$, $M=32$) is already quite large:

$$
\dim\Fock^{16} = \binom{32}{16} = 601\,080\,390 \approx 6\times10^{8} ,
\qquad
\dim\Fock = 2^{32} \approx 4.3\times10^{9} .
$$

Fixing in addition $S_z=0$ (eight electrons of each spin) leaves $\binom{16}{8}^2 = 165\,636\,900 \approx 1.7\times10^{8}$ configurations. Storing a single many-body state in this sector in double precision takes about $1.3\,$GB. The sketch shows one of these configurations: most sites are singly occupied, one site is doubly occupied and one is empty.

{{< fig src="hlattice.svg" alt="A 4 by 4 lattice with one spin-up or spin-down electron on most sites, one doubly occupied site and one empty site." width="220" >}}
{{< /box >}}

The state of zero particles is an explicit (and quite important) state: the **vacuum state** $\ket 0$, which spans $\Fock^0$. Note that a general **many-body wave function** in $\Fock$ can contain contributions from *different* $N$-sectors,

$$
\ket{\psi} = \sum_{n_1,n_2,\ldots} c_{n_1,n_2,\ldots}\,\ket{n_1,n_2,\ldots} , \tag{1.19}
$$

now *without* the constraint $\sum_\lambda n_\lambda = N$.

{{< box type="insight" title="Different sectors are orthogonal." >}}
Basis states from different particle sectors are orthogonal.

{{< reveal "Proof" >}}
By definition of the direct sum Eq. (1.17), the scalar product of two vectors of $\Fock$ is the sum of the scalar products of their components in the individual sectors $\Fock^N$. A vector in $\Fock^N$ has no component in $\Fock^{N'\neq N}$, so the scalar product vanishes. (Equivalently, such states are eigenstates of the Hermitian particle-number operator $\hat N = \sum_\lambda \hat n_\lambda$, [Eq. (1.30)](../03-creation-annihilation/), with different eigenvalues.)
{{< /reveal >}}
{{< /box >}}

But how do we *calculate* anything in this space? Manipulating $10^{58}$-dimensional column vectors is no way to do physics and we leave it to the quantum chemists⸮ The decisive step is to introduce operators that move *between* the sectors $\Fock^N$.
