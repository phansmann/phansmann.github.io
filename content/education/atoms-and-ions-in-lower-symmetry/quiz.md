---
title: "Self-check: point groups and crystal fields"
description: "Multiple-choice questions on point groups, crystal fields and the Coulomb interaction of an open shell."
layout: "quiz"
minutes: 15
weight: 999
questions:
  - q: 'How many classes and how many irreducible representations does the dihedral group $D_4$ (order $h = 8$) have, and what are the dimensions of the irreducible representations?'
    options:
      - text: '5 classes, 5 irreducible representations of dimensions 1, 1, 1, 1 and 2'
        correct: true
      - text: '8 classes, 8 one-dimensional irreducible representations'
      - text: '5 classes, 5 one-dimensional irreducible representations'
      - text: '4 classes, 4 irreducible representations of dimensions 1, 1, 2 and 2'
    explain: 'Secs. 2.2 and 2.3. $D_n$ with even $n$ has $n/2+3 = 5$ classes, and there are as many irreducible representations as classes. Eq. (3) then fixes the dimensions: $1+1+1+1+2^2 = 8 = h$. Only the two-dimensional $\Gamma_5/e$ makes the sum come out right.'
  - q: 'The $p$ shell ($l=1$) has the $D_4$ characters $\chi(E)=3$, $\chi(C^4)=1$, $\chi(C^2)=-1$, $\chi(C_2^\prime)=-1$, $\chi(C_2^{\prime\prime})=-1$. Into which irreducible representations of Table 2 does it decompose?'
    options:
      - text: '$\Gamma_2/a_2$ and $\Gamma_5/e$'
        correct: true
      - text: '$\Gamma_1/a_1$ and $\Gamma_5/e$'
      - text: '$\Gamma_3/b_1$ and $\Gamma_5/e$'
      - text: '$\Gamma_1/a_1$, $\Gamma_3/b_1$ and $\Gamma_4/b_2$'
    explain: 'Eq. (4) of Sec. 2.3 with the class weights 1, 2, 1, 2, 2. For example $n(\Gamma_2) = (3 + 2 - 1 + 2 + 2)/8 = 1$, $n(\Gamma_1) = (3 + 2 - 1 - 2 - 2)/8 = 0$ and $n(\Gamma_5) = (6 + 2)/8 = 1$. Forgetting the class weights is the typical mistake.'
  - q: 'Which statements about the character $\chi$ of the representation spanned by an $l$ shell are correct?'
    options:
      - text: 'For a rotation by $\alpha$ about any axis, $\chi(\alpha) = \sin((l+\frac12)\alpha)/\sin(\alpha/2)$.'
        correct: true
      - text: 'All elements of one class have the same character.'
        correct: true
      - text: 'For the $d$ shell, $\chi(C^4) = -1$ and $\chi(C^2) = 1$.'
        correct: true
      - text: 'The character of a rotation about an axis other than $z$ has to be computed in a new basis and differs from the one about $z$.'
      - text: 'The character changes under a unitary change of basis, so it depends on the choice of real or complex orbitals.'
    explain: 'Sec. 2.4, Eqs. (9) and (10). A rotation about another axis is a rotation about $z$ conjugated by a unitary transformation, and the trace does not change under unitary transformations (Sec. 2.3). That is also why the character is a class function.'
  - q: 'Two $d$ orbitals belong to the same irreducible representation of the point group of a site. What can a crystal field with this symmetry do to them?'
    options:
      - text: 'Nothing that separates them: they stay degenerate, however strong the crystal field is.'
        correct: true
      - text: 'It splits them once the crystal field is larger than the spin-orbit coupling.'
      - text: 'It splits them if the irreducible representation is two-dimensional.'
      - text: 'It splits them only when the site lacks inversion symmetry.'
    explain: 'Sec. 2.3: the crystal field can at most lift the degeneracy by splitting irreducible representations. This is the same argument as for the spherically symmetric Coulomb interaction, which cannot split the states of one $L, S$ term.'
  - q: 'Why does the cubic crystal-field operator of a $d$ shell contain, apart from a constant, only $Y_{4,m}$ and no $Y_{2,m}$?'
    options:
      - text: 'The fully symmetric representation $a_{1g}$ of $O_h$ is contained once in the $Y_{4,m}$ and not at all in the $Y_{2,m}$, and $k > 4$ does not contribute within a $d$ shell.'
        correct: true
      - text: 'The $Y_{2,m}$ are odd under inversion and drop out in $O_h$.'
      - text: 'The $Y_{2,m}$ would contribute, but their prefactors vanish in the Ewald sum of point charges.'
      - text: 'Only the largest allowed $k = 2l$ ever enters a crystal-field operator.'
    explain: 'Sec. 2.5. With the cubic characters $(5, -1, 1, -1, 1)$ and $(9, 0, 1, 1, 1)$ and the weights $(1, 8, 3, 6, 6)$, Eq. (4) gives $n(a_{1g}) = 0$ for $Y_{2,m}$ and $1$ for $Y_{4,m}$. In lower symmetry (tetragonal or trigonal) $Y_{2,0}$ does contribute, so $k = 2$ is not excluded in general.'
  - q: 'For a crystal-field operator acting inside one shell ($l_a = l_b = l$), which statements explain why only even $k \le 2l$ appear?'
    options:
      - text: 'The integral over three spherical harmonics in Eq. (55) vanishes unless $l_a + l_b \ge k$, so $k \le 2l$.'
        correct: true
      - text: 'It also vanishes unless $k + l_a + l_b$ is even, which for $l_a = l_b$ means $k$ even.'
        correct: true
      - text: 'Odd $k$ are removed because the crystal-field potential must be real.'
      - text: 'The cutoff is $k \le l$, because the potential cannot vary faster than the orbitals.'
    explain: 'Secs. 2.5 and 7.3. The same selection rules of the angular integral restrict the Coulomb interaction to even $\lambda \le 2l$ in Sec. 3.1. For a $4f$ shell this leaves $k = 0, 2, 4, 6$.'
  - q: 'Which statement about the Slater integral $F^0$ is correct?'
    options:
      - text: 'It only adds $\frac12 F^0 n_e(n_e-1)$ to every state of the configuration, because $\langle l,0,m_i,0\vert l,m_j\rangle = \delta_{i,j}$, so it cannot split terms.'
        correct: true
      - text: 'It is the only contribution to the average energy of a configuration.'
      - text: 'It separates the high-spin from the low-spin terms.'
      - text: 'It vanishes for a $d$ shell, so a $d$ shell needs only $F^2$ and $F^4$.'
    explain: 'Sec. 3.1. $F^0$ is the monopole and is diagonal in the many-body basis. Eq. (30) shows that $F^2$ and $F^4$ also shift the average energy, by $-\frac{2}{63}(F^2+F^4)$ per pair of electrons.'
  - q: 'The $3d^3$ configuration contains the ${}^2D$ term twice. Which statements are correct?'
    options:
      - text: 'Each ${}^2D$ term is $(2L+1)(2S+1) = 10$-fold degenerate.'
        correct: true
      - text: 'The two ${}^2D$ terms can have different energies, so $V^C$ cannot be a linear combination of $\vb{L}^2$ and $\vb{S}^2$.'
        correct: true
      - text: 'One of them is a single $d$ electron plus an $L = S = 0$ pair (seniority $v_s = 1$), the other has no such pair ($v_s = 3$).'
        correct: true
      - text: 'They are degenerate, because $V^C$ commutes with $\vb{L}^2$ and $\vb{S}^2$.'
    explain: 'Secs. 3 and 4. Commuting with $\vb{L}^2$ and $\vb{S}^2$ only means that $L$ and $S$ are good quantum numbers. It does not force two terms with the same $L$ and $S$ to have the same energy. In a $p$ shell no term occurs twice.'
  - q: 'Which statements about the pair operator $\hat Q = (2l+1)P_l^\dagger P_l$ hold for the $d$ shell?'
    options:
      - text: '$[\hat Q, \vb{L}^2] = [\hat Q, \vb{S}^2] = 0$'
        correct: true
      - text: '$[V^C, \hat Q] = 0$ only in the unphysical case $F^4/F^2 = 9/5$.'
        correct: true
      - text: 'In a cubic crystal field the Coulomb interaction on the $t_{2g}$ subspace can be written as a linear combination of $\hat Q$ and $\vb{S}^2$.'
        correct: true
      - text: '$[V^C, \hat Q] = 0$ for all Slater integrals, so the seniority is an exact quantum number in spherical symmetry.'
    explain: 'Secs. 4 and 5, Eqs. (33) and (34). In spherical symmetry $V^C$ and $\hat Q$ diagonalize differently on a subspace of fixed $L$. On the $t_{2g}$ subspace, “same orbital” versus “different orbitals” plus the total spin is all the Coulomb interaction distinguishes.'
  - q: 'Which statements about particle-hole symmetry in an open shell are correct?'
    options:
      - text: 'The Coulomb operator (29) gives the same term splitting for $n$ electrons and $n$ holes.'
        correct: true
      - text: 'The transformation (43) is chosen so that $\vb{L}$ and $\vb{S}$ keep their form in the hole operators, Eqs. (46) and (47).'
        correct: true
      - text: 'The spin-orbit operator (52) is particle-hole symmetric as well, because it is a single-particle operator.'
      - text: 'The hole vacuum $\vert 0\rangle_a$ is the empty shell.'
    explain: 'Secs. 3.1 and 7. The spin-orbit coupling breaks the particle-hole symmetry: for a single hole in the $d$ shell the order of the $j = 3/2$ and $j = 5/2$ levels is reversed compared with a single electron. By Eq. (45) the hole vacuum is the filled shell.'
---
Ten questions on the central ideas of the crash course. Several questions have more than one correct answer.
