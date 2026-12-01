---
title: "Many-Particle States and Fock Space I: symmetrised states"
section: "1.1"
description: "Indistinguishability, the exchange selection rule and spin statistics, and the symmetrised N-particle states built from single-particle levels."
minutes: 30
weight: 10
---
Our starting point is a small number of physical facts about systems of identical quantum particles, which we state without comprehensive proof.

**(i) Indistinguishability.** Identical quantum particles are **indistinguishable**: no measurement can tell which particle is which. Consequently every physical observable $\hat O$ must be invariant under any permutation of the particle labels. Denoting by $\hat P$ the operator that permutes two particles, this means

$$
\comm{\hat O}{\hat P} = 0 ,
\qquad\text{so that}\qquad
\ket{\psi} \;\xrightarrow{\;\hat P\;}\; \hat P\ket{\psi} =: \ket{\tilde\psi}
\quad\Longrightarrow\quad
\mel{\tilde\psi}{\hat O}{\tilde\psi} = \mel{\psi}{\hat O}{\psi} . \tag{1.1}
$$

A permutation of the labels can never change a physical expectation value.

**(ii) Exchange selection rule.** In nature one finds **exclusively** particles for which either

{{< box type="key" >}}
$$
\begin{align}
\hat P\,\ket{\psi_B} &= \ket{\psi_B}
\qquad(\text{fully symmetric: \textbf{bosons}}), \tag{1.2}
\\[4pt]
\hat P\,\ket{\psi_F} &= (-1)^{\tau(P)}\,\ket{\psi_F}
\qquad(\text{fully antisymmetric: \textbf{fermions}}) \tag{1.3}
\end{align}
$$
{{< /box >}}

holds, where $\tau(P)$ is the order of the permutation $P$, i.e., the number of pairwise transpositions out of which it is built, so that $(-1)^{\tau(P)} = \pm1$ for even/odd permutations.

Why only the two signs $\pm1$? Consider a transposition $\hat P$ of two particles. Exchanging the same two particles twice restores the original labelling, $\hat P^2 = \id$, so $\hat P$ is unitary and Hermitian at once, and its eigenvalues $p$ satisfy $p^2 = 1$: if $\hat P\ket\psi = p\ket\psi$, then

$$
\ket\psi = \hat P^2\ket\psi = p^2\ket\psi
\quad\Longrightarrow\quad
p = \pm1 . \tag{1.4}
$$

The eigenvalue is real not by assumption but because a double exchange is the identity. Since every observable, including the Hamiltonian, commutes with $\hat P$ by (i), the two eigenspaces are never mixed by the dynamics, and the relative phase between a symmetric and an antisymmetric component of a state could not be detected by any measurement. We may therefore restrict ourselves to eigenstates of $\hat P$. Which of the two signs nature chooses for a given species, and that it is the same sign for every pair of particles, is the empirical content of (ii). The argument has a loophole, however, which is the subject of the side remark at the end of this section.

**(iii) Spin-statistics theorem.** The two cases are tied to the intrinsic spin of the particle:

$$
\boxed{\text{Particles with half-integer spin are \textbf{fermions}, particles with integer spin are \textbf{bosons}.}} \tag{1.5}
$$

A mathematical proof is only possible within relativistic quantum field theory and is beyond our scope. The antisymmetry Eq. (1.3) immediately implies the **Pauli principle** for fermions: two fermions cannot occupy the same single-particle state, since exchanging them would have to leave the state both unchanged and sign-reversed, forcing it to vanish.

{{< box type="side" title="Why only $\pm1$? Exchange statistics depends on dimension." >}}
The argument above treats the exchange as a relabelling: $\hat P$ swaps the labels of two particles, $\psi(\vb r_1,\vb r_2)\to\psi(\vb r_2,\vb r_1)$, and swapping labels twice trivially changes nothing. For identical particles, however, a relabelling is not a physical operation, because $(\vb r_1,\vb r_2)$ and $(\vb r_2,\vb r_1)$ describe the very same situation: one particle at each of the two points. The physical exchange is a process, in which the particles are moved continuously along some paths until they have swapped places. This is the loophole: the phase acquired by the wave function may depend on which paths were taken, for example on whether the particles circle each other clockwise or anticlockwise, and then two successive exchanges need not amount to doing nothing. Whether inequivalent exchange paths exist depends on the spatial dimension $d$ (Leinaas and Myrheim 1977).

To make this precise, start from a configuration of $N$ particles, the list of their positions $(\vb r_1,\dots,\vb r_N)\in\mathbb R^{dN}$. For identical particles the space of physically distinct configurations is smaller in two respects. First, lists that differ only by a permutation of the particles are one and the same configuration, so they are identified (the quotient by the permutation group $S_N$). Second, the **coincident configurations**, those with two or more particles at the same point, $\vb r_i = \vb r_j$ for some $i\neq j$, are removed: if two particles pass through the same point, one cannot tell whether they were exchanged or not. Calling the set of coincident configurations $\Delta$, the result is the **configuration space** $C_N = (\mathbb R^{dN}\setminus\Delta)/S_N$. An exchange process is a closed path in $C_N$, since it ends at the configuration it started from. Closed paths that can be deformed continuously into each other without crossing $\Delta$ act on the wave function in the same way, so only the class of the path matters. These classes form the fundamental group $\pi_1(C_N)$, and exchange statistics is the choice of a unitary representation of it. In the following, $\sigma$ denotes the class of an elementary exchange of two neighbouring particles.

- $d\geq3$: $\pi_1(C_N) = S_N$. A loop taking one particle around another can be lifted out of their common plane and contracted, so a double exchange is trivial, $\sigma^2 = 1$. The one-dimensional representations are $\sigma\mapsto+1$ (bosons) and $\sigma\mapsto-1$ (fermions). Higher-dimensional ones (“parastatistics”) reduce to bosons or fermions carrying an additional internal quantum number.
- $d=2$: $\pi_1(C_N) = B_N$, the braid group. The relation $\sigma^2 = 1$ is lost: winding once around a neighbour is topologically distinct from doing nothing. One-dimensional representations $\sigma\mapsto e^{i\theta}$ with arbitrary $\theta$ define **Abelian anyons**, higher-dimensional ones define **non-Abelian anyons**, whose exchange acts as a unitary matrix on a degenerate ground-state space. Both occur as quasi-particles of the fractional quantum Hall effect ($\theta = \pi/3$ at filling $\nu = 1/3$, measured directly in 2020 (Bartolomei et al. 2020, Nakamura et al. 2020)).
- $d=1$: particles cannot be exchanged without meeting. $\mathbb R^{N}\setminus\Delta$ splits into $N!$ disconnected sectors, one for each ordering of the particles, $C_N$ is the single sector $x_1<\cdots<x_N$, $\pi_1$ is trivial, and exchange statistics is not a topological property at all. It is fixed only by the boundary condition at $x_i = x_j$, i.e., by a contact interaction: hard-core bosons and free fermions have identical spectra (Girardeau 1960), and fermions, bosons and spins are mapped onto each other by the Jordan-Wigner transformation and by bosonization, both of which we will use later in these notes.

Textbook accounts are Chapter 3 of Simon (Simon 2023) and, with a view to topological quantum computation, the review (Nayak et al. 2008).

Two caveats. (i) In our three-dimensional world, anyons are never elementary particles. They are emergent excitations of a gapped, strongly correlated, effectively two-dimensional many-body state (topological order), and the underlying electrons remain fermions. (ii) Confinement to a plane is necessary but not sufficient: non-interacting electrons in a two-dimensional layer are still fermions.
{{< /box >}}

## 1.1.1 Symmetrised many-particle states (configurations)

Assume that we have solved a (stationary) single-particle problem from the introductory course to Quantum Mechanics,

$$
\hat h\,\ket{\lambda} = \varepsilon_\lambda\,\ket{\lambda} , \tag{1.6}
$$

with eigenvalues $\varepsilon_\lambda$ of the single-particle states $\ket{\lambda}$. A basis of the $N$-particle Hilbert space can be constructed from all possible **configurations** of $N$ particles **populating the energy levels $\varepsilon_\lambda$** (Fig. 1.1). Due to the axiomatic symmetry condition, bosons can occupy each level arbitrarily often, fermions at most once. As this configuration basis is complete in the $N$-particle Hilbert space, any many-body state therein (e.g. an eigenstate of a many-body Hamiltonian) can be written as a *superposition* of the configurations.

{{< fig src="fig1-1.svg" caption="**Figure 1.1:** Population of single-particle energy levels $\varepsilon_\lambda$ by non-interacting particles, characterised by the occupation numbers $n_\lambda$. Bosons (left): $n_\lambda \in \{0,1,2,\ldots\}$. Fermions (right): $n_\lambda\in\{0,1\}$ (Pauli principle)." alt="Energy levels filled by bosons with occupations 4, 3, 1 and by fermions with at most one particle per level." width="350" >}}

Let us start with an example. The normalised two-particle ($N=2$) wave function for two particles populating the levels $\lambda_1 \neq \lambda_2$ reads

$$
\psi_{F/B}(x_1,x_2) = \frac{1}{\sqrt 2}\Bigl(\braket{x_1}{\lambda_1}\braket{x_2}{\lambda_2} \mp \braket{x_1}{\lambda_2}\braket{x_2}{\lambda_1}\Bigr), \tag{1.7}
$$

where $x_i$ encodes the coordinates (and spin) of particle $i$, and the upper (lower) sign holds for fermions (bosons). In Dirac notation we write the state as a symmetrised **direct product** of single-particle states,

$$
\ket{\psi}_{F/B} = \ket{\lambda_1,\lambda_2}_{F/B} := \frac{1}{\sqrt 2}\Bigl(\ket{\lambda_1}\otimes\ket{\lambda_2} \mp \ket{\lambda_2}\otimes\ket{\lambda_1}\Bigr), \tag{1.8}
$$

where the position in the product labels the particle. To treat both cases at once we introduce

$$
\zeta := \begin{cases} +1 & \text{bosons},\\ -1 & \text{fermions}. \end{cases} \tag{1.9}
$$

The generalisation to $N$ particles is the **$N$-particle wave function**

{{< box type="key" >}}
$$
\ket{\lambda_1,\lambda_2,\ldots,\lambda_N}
:= \Bigl(N!\,\prod_{\lambda} n_\lambda!\Bigr)^{-1/2}
\sum_{P} \zeta^{(1-\operatorname{sgn}P)/2}\;
\ket{\lambda_{P1}}\otimes\ket{\lambda_{P2}}\otimes\cdots\otimes\ket{\lambda_{PN}} , \tag{1.10}
$$
{{< /box >}}

where the sum runs over all $N!$ permutations $P$ of the quantum numbers, $\operatorname{sgn}P = \pm1$ for even/odd permutations (so that the factor $\zeta^{(1-\operatorname{sgn}P)/2}$ is $-1$ only for odd permutations of fermions), and $n_\lambda$ is the **occupation number** of level $\varepsilon_\lambda$, i.e., the number of times $\lambda$ appears in the list $\lambda_1,\ldots,\lambda_N$. The factor $\prod_\lambda n_\lambda!$ corrects the normalisation for bosons, for which identical product states appear $\prod_\lambda n_\lambda!$ times in the sum. For fermions, $n_\lambda\in\{0,1\}$ and the factor is one.

For fermions, the sum Eq. (1.10) has the form of a determinant, the **Slater determinant**:

$$
\ket{\lambda_1,\ldots,\lambda_N}_F = \frac{1}{\sqrt{N!}}
\begin{vmatrix}
\ket{\lambda_1}^{(1)} & \cdots & \ket{\lambda_1}^{(N)} \\
\vdots & \ddots & \vdots \\
\ket{\lambda_{N}}^{(1)} & \cdots & \ket{\lambda_{N}}^{(N)}
\end{vmatrix} , \tag{1.11}
$$

where the superscript labels the particle. The determinant form is no accident: a determinant changes sign whenever two columns (particle labels) are interchanged, which is exactly the antisymmetry Eq. (1.3), and it vanishes whenever two rows (quantum numbers) coincide, which is exactly the Pauli principle.

{{< box type="insight" title="Ask yourself." >}}
How many linearly independent Slater determinants can you find for an $N$-particle system if the spectrum of single-particle levels is finite, i.e., if there are $M$ single-particle states?

{{< reveal "Answer" >}}
Place $N$ indistinguishable particles into $M$ possible slots, at most one per slot. The number of possibilities is

$$
\binom{M}{N} = \frac{M!}{N!\,(M-N)!} . \tag{1.12}
$$
{{< /reveal >}}
{{< /box >}}

We will see shortly that the states $\ket{\lambda_1,\ldots,\lambda_N}$ can be used as basis vectors of the **physical $N$-particle Hilbert space** $\Fock^N$.

## References

- H. Bartolomei, M. Kumar, R. Bisognin, A. Marguerite, J.-M. Berroir, E. Bocquillon, B. Plaçais, A. Cavanna, Q. Dong, U. Gennser, Y. Jin, and G. Fève, Fractional statistics in anyon collisions, *Science* **368**, 173-177 (2020).
- J. M. Leinaas and J. Myrheim, On the theory of identical particles, *Il Nuovo Cimento B* **37**, 1-23 (1977), [doi:10.1007/BF02727953](https://doi.org/10.1007/BF02727953).
- C. Nayak, S. H. Simon, A. Stern, M. Freedman, and S. Das Sarma, Non-Abelian anyons and topological quantum computation, *Reviews of Modern Physics* **80**, 1083-1159 (2008), [doi:10.1103/RevModPhys.80.1083](https://doi.org/10.1103/RevModPhys.80.1083).
- S. H. Simon, *Topological Quantum: Concepts and a First Course* (Oxford University Press, Oxford, 2023).
- M. Girardeau, Relationship between Systems of Impenetrable Bosons and Fermions in One Dimension, *Journal of Mathematical Physics* **1**, 516-523 (1960).
- J. Nakamura, S. Liang, G. C. Gardner, and M. J. Manfra, Direct observation of anyonic braiding statistics, *Nature Physics* **16**, 931-936 (2020).
