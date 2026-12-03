---
title: "Self-assessment: Second Quantization"
description: "Multiple-choice questions on Chapter 1."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'Why can the transposition $\hat P$ of two identical particles (in three dimensions) only have the eigenvalues $p = \pm1$?'
    options:
      - text: 'Exchanging the same two particles twice restores the original labelling, so $\hat P^2 = \id$ and $p^2 = 1$.'
        correct: true
      - text: 'Because the spin-statistics theorem fixes the sign for every species.'
      - text: 'Because $\hat P$ is unitary, so that $\abs{p} = 1$.'
      - text: 'Because the Hamiltonian commutes with $\hat P$.'
    explain: 'The argument of Sec. 1.1 is $\ket\psi = \hat P^2\ket\psi = p^2\ket\psi$, Eq. (1.4). The eigenvalue is real not by assumption but because a double exchange is the identity. The spin-statistics theorem only says which of the two signs a species has. Unitarity alone would allow any phase $e^{i\theta}$. The side remark of Sec. 1.1 explains why the argument fails in two dimensions (anyons).'
  - q: 'Which statements about correlation and single-configuration states are correct?'
    options:
      - text: 'A single Slater determinant counts as uncorrelated, although it is not a product state of the particles.'
        correct: true
      - text: 'A state that is a superposition of many configurations in one single-particle basis can be a single configuration in another basis.'
        correct: true
      - text: 'A fermionic state is a single Slater determinant if and only if all natural occupation numbers (eigenvalues of $\rho_{ij} = \mel{\psi}{\cre j\ann i}{\psi}$) are $0$ or $1$.'
        correct: true
      - text: 'Mode entanglement, for example between the two atoms of H$_2$, does not depend on the chosen single-particle basis.'
    explain: 'Sec. 1.1.2: a state is uncorrelated if there exists a single-particle basis in which it is a single configuration. The formal “entanglement” of a Slater determinant between particle labels is a pure consequence of antisymmetrisation. The natural-occupation test is basis independent. Mode entanglement, in contrast, depends on the single-particle basis: one electron in the bonding orbital of H$_2$ is a single determinant but mode-entangled in the atomic-orbital basis.'
  - q: 'Spinless fermions with $M = 6$ single-particle states. What are the dimensions of the sector $\Fock^3$ and of the full Fock space $\Fock$?'
    options:
      - text: '$20$ and $64$'
        correct: true
      - text: '$20$ and $720$'
      - text: '$216$ and $64$'
      - text: '$120$ and $64$'
    explain: 'Placing $N$ fermions into $M$ slots gives $\dim\Fock^N = \binom{M}{N}$, Eq. (1.12), here $\binom{6}{3} = 20$. Summing over all sectors gives $\dim\Fock = 2^M = 64$, Eq. (1.18) in Sec. 1.1.3.'
  - q: 'Fermions with the normal order $1 < 2 < 3$. What is $\cre 2\,\ket{1,0,1}$?'
    options:
      - text: '$-\ket{1,1,1}$'
        correct: true
      - text: '$+\ket{1,1,1}$'
      - text: '$-\sqrt2\,\ket{1,1,1}$'
      - text: 'Zero'
    explain: 'By Eq. (1.21) the sign is $\zeta^{s_2}$ with $s_2 = n_1 = 1$ occupied state preceding level 2, so $\zeta^{s_2} = -1$. The prefactor is $(n_2+1)^{1/2} = 1$. The state is not zero because level 2 was empty (Sec. 1.2).'
  - q: 'Bosons. What is $(\cre 1)^2\,\ket{0}$?'
    options:
      - text: '$\sqrt2\,\ket{2,0,0,\ldots}$'
        correct: true
      - text: '$\ket{2,0,0,\ldots}$'
      - text: '$2\,\ket{2,0,0,\ldots}$'
      - text: 'Zero, because a level cannot be occupied twice'
    explain: 'The first $\cre 1$ gives $(0+1)^{1/2}\ket{1,0,\ldots}$, the second $(1+1)^{1/2}\ket{2,0,\ldots}$, Eq. (1.21). This is consistent with the normalisation $1/(n_1!)^{1/2}$ in Eq. (1.22). The Pauli principle applies to fermions only (Sec. 1.2).'
  - q: 'Which of the following hold for fermionic operators?'
    options:
      - text: '$\acomm{\ann i}{\cre j} = \delta_{ij}$'
        correct: true
      - text: '$\cre i\cre j = \cre j\cre i$ for $i \neq j$'
      - text: '$\hat n_i^2 = \hat n_i$ with $\hat n_i = \cre i\ann i$'
        correct: true
      - text: '$\ann i\ket{0} = \ket{0}$'
    explain: 'The relations Eq. (1.29) with $\zeta = -1$ are anticommutators, so $\cre i\cre j = -\cre j\cre i$. Since $n_i \in \{0,1\}$, the eigenvalues of $\hat n_i$ satisfy $n_i^2 = n_i$ (Problem 1.1). Annihilating a particle in the vacuum gives the zero vector, not the vacuum state $\ket 0$ (Fig. 1.3, Sec. 1.2).'
  - q: 'Under a change of the single-particle basis, $\cre{\tilde\lambda} = \sum_\lambda \braket{\lambda}{\tilde\lambda}\,\cre\lambda$. How does $\ann{\tilde\lambda}$ transform?'
    options:
      - text: '$\ann{\tilde\lambda} = \sum_\lambda \braket{\tilde\lambda}{\lambda}\,\ann\lambda$'
        correct: true
      - text: '$\ann{\tilde\lambda} = \sum_\lambda \braket{\lambda}{\tilde\lambda}\,\ann\lambda$'
      - text: '$\ann{\tilde\lambda} = \sum_\lambda \braket{\lambda}{\tilde\lambda}\,\cre\lambda$'
      - text: 'It does not transform: annihilation operators are basis independent.'
    explain: 'Taking the Hermitian adjoint of the creation operator gives the complex-conjugate coefficients, $\braket{\lambda}{\tilde\lambda}^* = \braket{\tilde\lambda}{\lambda}$, Eq. (1.32) in Sec. 1.3. The coefficients differ from the creation case whenever the overlaps are complex.'
  - q: 'In the second-quantised two-body operator, Eq. (1.52), which operator string multiplies the matrix element $o^{(2)}(i,j,k,l) = \bigl(\bra{\lambda_i}\otimes\bra{\lambda_j}\bigr)\,\hat o^{(2)}\,\bigl(\ket{\lambda_l}\otimes\ket{\lambda_k}\bigr)$?'
    options:
      - text: '$\cre{\lambda_i}\cre{\lambda_j}\ann{\lambda_k}\ann{\lambda_l}$'
        correct: true
      - text: '$\cre{\lambda_i}\cre{\lambda_j}\ann{\lambda_l}\ann{\lambda_k}$'
      - text: '$\cre{\lambda_l}\cre{\lambda_k}\ann{\lambda_i}\ann{\lambda_j}$'
      - text: '$\cre{\lambda_i}\cre{\lambda_j}\ann{\lambda_i}\ann{\lambda_j}$'
    explain: 'Particle 1 goes from $l$ to $i$ and particle 2 from $k$ to $j$, so the indices are nested: $\hat a^\dagger_i\hat a^\dagger_j\hat a_k\hat a_l$ (Sec. 1.5). For fermions the string with $\hat a_l\hat a_k$ at the end has the opposite sign, because exchanging $k \leftrightarrow l$ in the operator string changes the sign.'
  - q: 'Which statements about the Coulomb interaction in the momentum basis, Eq. (1.58), are correct?'
    options:
      - text: 'The total momentum of the two scattering particles is conserved.'
        correct: true
      - text: 'The spin of each particle is conserved.'
        correct: true
      - text: 'The amplitude depends on the incoming momenta $\vb p$ and $\vb p''$ individually.'
      - text: 'The factor $\tfrac12$ is a convention that could be dropped without changing the operator.'
    explain: 'The integral over $\vb r_2$ enforces momentum conservation: $\vb p, \vb p''$ go to $\vb p + \vb q, \vb p'' - \vb q$. The amplitude $\tilde V(\vb q)/\Omega$ depends only on the momentum transfer $\vb q$. The Coulomb interaction does not act on spin, so $\sigma$ and $\sigma''$ are kept. The factor $\tfrac12$ compensates for counting each pair twice in the sum over $\alpha \neq \beta$ (Sec. 1.5).'
  - q: 'How many independent parameters fix the intra-shell Coulomb interaction of a $d$ shell in the Slater parametrisation, Eq. (1.75)?'
    options:
      - text: 'Three: $F^0$, $F^2$, $F^4$'
        correct: true
      - text: '$625$, one per matrix element $v_{m_1m_2m_3m_4}$'
      - text: 'Two: $U$ and $J_{\mathrm H}$'
      - text: 'Five, one per orbital'
    explain: 'The Gaunt coefficients vanish unless $k$ is even and $k \le 2l$, so a shell with angular momentum $l$ needs $l+1$ Slater integrals (Sec. 1.6.4). $U$ and $J_{\mathrm H}$ are shell averages: two numbers cannot encode the three integrals without a further assumption such as the atomic ratio $F^4/F^2 \approx 0.63$.'
  - q: 'Which statements about the spin-orbit coupling $\hat H_{\mathrm{SOC}}$ of Eq. (1.68) are correct?'
    options:
      - text: '$\comm{\hat H_{\mathrm{SOC}}}{\hat{\vb J}} = 0$ with $\hat{\vb J} = \hat{\vb L} + \hat{\vb S}$'
        correct: true
      - text: '$\comm{\hat H_{\mathrm{SOC}}}{\hat{\vb S}} = 0$'
      - text: 'Its off-diagonal terms flip the spin and change $m$ by one such that $m + \sigma$ is conserved.'
        correct: true
      - text: 'It is a two-body operator, because it couples two different degrees of freedom.'
    explain: '$\vb l\cdot\vb s$ is invariant under a simultaneous rotation of orbital and spin space, generated by $\hat{\vb J}$, but not under a rotation of spin space alone. It is a one-body operator that acts on orbital and spin degrees of freedom of the same electron at once (Sec. 1.6.3).'
  - q: 'Two real, symmetry-equivalent orbitals with two electrons and the Kanamori interaction, Eq. (1.78). Which state is the ground state?'
    options:
      - text: 'The spin triplet with energy $U'' - J_{\mathrm H}$'
        correct: true
      - text: 'The spin singlet with energy $U - J_{\mathrm H}$'
      - text: 'The spin singlet with energy $U'' + J_{\mathrm H}$'
      - text: 'All six states are degenerate, because the interaction does not depend on spin.'
    explain: 'The singlets have energies $U'' + J_{\mathrm H}$ and $U \pm J_{\mathrm H}$. The triplet at $U'' - J_{\mathrm H}$ lies $2J_{\mathrm H}$ below the first and, since $U'' = U - 2J_{\mathrm H}$ (Eq. (1.79)), also below the others: Hund''s first rule (Problem 1.5). The dependence on spin comes from the antisymmetry built into the operator algebra, through the exchange integral $J_{\mathrm H}$ (Sec. 1.6.5).'
---
Twelve questions on the central ideas of Chapter 1. Some have one correct answer, some several. Each explanation names the section to go back to.
