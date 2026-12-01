---
title: "The Formalism of Second Quantization II: creation and annihilation operators"
section: "5.2"
description: "Fermionic creation and annihilation operators defined on occupation-number states, their anticommutation relations, and their transformation under a change of the single-particle basis."
minutes: 20
weight: 30
---
## 5.2.5 Creation and annihilation operators

For every single-particle quantum number $\lambda$ we define a linear operator $c^\dagger_\lambda : \mathcal F \to \mathcal F$, the **creation operator**, by its action on an occupation-number state:

{{< box type="key" >}}
$$
c^\dagger_\lambda\,\ket{n_{\lambda_1}, n_{\lambda_2}, \ldots, n_\lambda, \ldots}
:= (1 - n_\lambda)\,(-1)^{S_\lambda}\,\ket{n_{\lambda_1}, \ldots, n_\lambda + 1, \ldots},
\qquad
S_\lambda = \sum_{\beta=1}^{\lambda-1} n_\beta . \tag{5.14}
$$
{{< /box >}}

Two features deserve comment. The prefactor $(1-n_\lambda)$ enforces the Pauli principle: trying to create a particle in an already-occupied state gives zero,

$$
c^\dagger_\lambda\,\ket{\ldots,n_\lambda = 1,\ldots} = 0 . \tag{5.15}
$$

The sign $(-1)^{S_\lambda}$, with $S_\lambda$ the number of occupied states *preceding* $\lambda$ in the fixed normal order, is the bookkeeping device that encodes the antisymmetry. Starting from the vacuum, repeated application of creation operators generates every Slater determinant:

$$
\ket{n_{\lambda_1}, n_{\lambda_2}, \ldots} = \prod_\lambda \bigl(c^\dagger_\lambda\bigr)^{n_\lambda}\,\ket{0} , \tag{5.16}
$$

the product taken in normal order. From the definition one verifies that, for $\alpha \neq \beta$,

$$
\bigl(c^\dagger_\alpha c^\dagger_\beta + c^\dagger_\beta c^\dagger_\alpha\bigr)\ket{n_{\lambda_1},n_{\lambda_2},\ldots} = 0 , \tag{5.17}
$$

because swapping the order of creation flips exactly one of the two intervening signs $(-1)^{S}$. Together with $(c^\dagger_\lambda)^2 = 0$ this gives the **anticommutator**

$$
\acomm{c^\dagger_\alpha}{c^\dagger_\beta} = 0 . \tag{5.18}
$$

The Hermitian adjoint $(c^\dagger_\lambda)^\dagger \equiv c_\lambda$ is the **annihilation operator**. Taking the adjoint of Eq. (5.14) gives

{{< box type="key" >}}
$$
c_\lambda\,\ket{n_{\lambda_1}, n_{\lambda_2}, \ldots, n_\lambda, \ldots}
:= n_\lambda\,(-1)^{S_\lambda}\,\ket{n_{\lambda_1}, \ldots, n_\lambda - 1, \ldots} . \tag{5.19}
$$
{{< /box >}}

The factor $n_\lambda$ now ensures that annihilating an empty state gives zero, $c_\lambda\ket{\ldots,n_\lambda=0,\ldots} = 0$, and the same argument as above yields $\acomm{c_\alpha}{c_\beta} = 0$. The remaining mixed anticommutator (left as an [exercise](../problems/)) closes the algebra:

{{< box type="key" >}}
$$
\acomm{c^\dagger_\alpha}{c^\dagger_\beta} = 0,
\qquad
\acomm{c_\alpha}{c_\beta} = 0,
\qquad
\acomm{c_\alpha}{c^\dagger_\beta} = \delta_{\alpha\beta} . \tag{5.20}
$$
{{< /box >}}

These three relations **are** the formalism: the entire content of fermionic antisymmetry is now packed into the algebra of the $c$'s. The combination

$$
\hat n_\lambda := c^\dagger_\lambda c_\lambda \tag{5.21}
$$

is the **number operator**: it is diagonal in the occupation basis with eigenvalues $n_\lambda \in \{0,1\}$. Finally, the creation and annihilation operators move between adjacent particle-number sectors of Fock space,

$$
c^\dagger_\lambda : \mathcal F^{(N_e)} \to \mathcal F^{(N_e+1)},
\qquad
c_\lambda : \mathcal F^{(N_e)} \to \mathcal F^{(N_e-1)} . \tag{5.22}
$$

For the finite $d$-shell of [Example 5.1](../02-second-quantization-fock-space/) one can picture this as a ladder (Fig. 5.5): $c^\dagger$ climbs from the $N_e$-particle block to the $(N_e+1)$-particle block (ultimately reaching the full shell $\ket{1\cdots1}$), while $c$ descends towards the vacuum $\ket{0}$; applying $c$ to $\ket{0}$ or $c^\dagger$ to $\ket{1\cdots1}$ annihilates the state.

{{< fig src="fig5-5.svg" caption="**Figure 5.5:** Fock space of the $d$-shell as a block structure, one block for each particle number $N_e$. Creation operators connect the block $N_e$ with the block $N_e+1$, annihilation operators with the block $N_e-1$." alt="Diagonal blocks for the particle numbers 0 to 10 inside a large bracket, with arrows labelled c dagger leading down the diagonal and arrows labelled c leading up." width="370" >}}

## 5.2.6 Change of single-particle basis

The operators $c^\dagger_\lambda, c_\lambda$ refer to a particular single-particle basis $\{\ket{\lambda}\}$ (spin, orbital, $\vb k$, ...). What happens to them under a change of basis? Let $\{\ket{\tilde\lambda}\}$ be a second orthonormal basis. Using completeness $\id = \sum_\lambda \dyad{\lambda}{\lambda}$,

$$
\ket{\tilde\lambda} = \sum_\lambda \ket{\lambda}\braket{\lambda}{\tilde\lambda} . \tag{5.23}
$$

Since a single-particle state is created from the vacuum, $\ket{\lambda} = c^\dagger_\lambda\ket{0}$ and $\ket{\tilde\lambda} = c^\dagger_{\tilde\lambda}\ket{0}$, the transformation of the operators can be read off directly:

{{< box type="key" >}}
$$
c^\dagger_{\tilde\lambda} = \sum_\lambda \braket{\lambda}{\tilde\lambda}\,c^\dagger_\lambda ,
\qquad
c_{\tilde\lambda} = \sum_\lambda \braket{\tilde\lambda}{\lambda}\,c_\lambda . \tag{5.24}
$$
{{< /box >}}

The creation operators transform with the same coefficients as the kets, the annihilation operators with the complex conjugates, exactly as required for $\acomm{c_{\tilde\alpha}}{c^\dagger_{\tilde\beta}} = \delta_{\tilde\alpha\tilde\beta}$ to be preserved. An especially important case is the transformation to the **real-space basis** $\{\ket{\vb x}\}$, which defines the **field operators**

$$
\hat\psi(\vb x) \equiv c(\vb x) = \sum_\lambda \braket{\vb x}{\lambda}\,c_\lambda = \sum_\lambda \varphi_\lambda(\vb x)\,c_\lambda ,
\qquad
c_\lambda = \int \dd^3x\,\braket{\lambda}{\vb x}\,c(\vb x) = \int \dd^3x\,\varphi_\lambda^*(\vb x)\,\hat\psi(\vb x) , \tag{5.25}
$$

with $\varphi_\lambda(\vb x) = \braket{\vb x}{\lambda}$ the single-particle wave function. The field operator $\hat\psi(\vb x)$ annihilates a particle at the point $\vb x$; $\hat\psi^\dagger(\vb x)$ creates one there.

{{< box type="side" title="See also" only="course" >}}
Second quantization is developed in more depth, for bosons and fermions on the same footing, in [Chapter 1 of the course Quantum Field Theory in Condensed Matter](../../../quantum-field-theory-in-condensed-matter/01-second-quantization/).
{{< /box >}}
