---
title: "Self-assessment: Paradigmatic Models"
description: "Multiple-choice questions on Chapter 2."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'At half filling, let $\hat Q_m$ project onto the states with $m$ doublons and $\hat P = \hat Q_0$. Which operator identities hold for the hopping $\hat T$ of the Hubbard model?'
    options:
      - text: '$\hat P\hat T\hat P = 0$'
        correct: true
      - text: '$\hat T\hat P = \hat Q_1\hat T\hat P$'
        correct: true
      - text: '$\hat Q_2\hat T\hat Q_0 = 0$'
        correct: true
      - text: '$\hat Q_1\hat T\hat Q_1 = 0$ on any lattice'
    explain: 'Sec. 2.2.3. One hop changes the doublon number by $-1$, $0$ or $+1$, and from the spin block only by $+1$. Inside $\hat Q_1\mathcal H$ the hopping moves doublons and holons, so $\hat Q_1\hat T\hat Q_1\neq0$ in general. On a dimer it vanishes exactly (remark in Sec. 2.2.5).'
  - q: 'The exact elimination gives $\hat H_{\mathrm{eff}}(E) = \hat H_{PP} + \hat H_{PQ}\,\hat G_Q(E)\,\hat H_{QP}$ on $\hat P\mathcal H$. Which statement is correct?'
    options:
      - text: 'It is exact: every eigenvalue $E$ of $\hat H$ with $\hat P\ket\psi\neq0$ is an eigenvalue of $\hat H_{\mathrm{eff}}(E)$, at the price of an eigenvalue problem that is non-linear in $E$.'
        correct: true
      - text: 'It is the second-order perturbation result and holds only to order $t^2/U$.'
      - text: 'It is specific to the Hubbard model at half filling.'
      - text: 'It requires $\hat H_{QQ}$ to be diagonal in the occupation-number basis.'
    explain: 'Sec. 2.2.4. The only approximation of the derivation comes afterwards (Sec. 2.2.5). The partitioning (Löwdin partitioning, Feshbach projection, downfolding) works for any Hamiltonian, and the same formula gives the Kondo model in Sec. 2.3.'
  - q: 'Which statements about the resolvent $\hat G_Q(E) = (E\hat Q - \hat H_{QQ})^{-1}$ are correct?'
    options:
      - text: 'It is an inverse on $\hat Q\mathcal H$ only.'
        correct: true
      - text: 'It exists whenever $E$ is not an eigenvalue of $\hat H_{QQ}$.'
        correct: true
      - text: 'In the eigenbasis of $\hat H_{QQ}$ it reads $\sum_k\dyad{k}{k}/(E - E_k)$.'
        correct: true
      - text: 'It is the inverse of $E - \hat H$ on the full Fock space.'
      - text: 'It does not depend on $E$.'
    explain: 'Sec. 2.2.4, Eqs. (2.17) and (2.18). On the full space $E\hat Q - \hat H_{QQ}$ maps every vector of $\hat P\mathcal H$ to zero and cannot be inverted there. For each value of $E$ the resolvent is a different operator.'
  - q: 'What is the exchange coupling of the Heisenberg model obtained from the half-filled Hubbard model at $U\gg\abs{t}$?'
    options:
      - text: '$J = 4t^2/U > 0$, antiferromagnetic'
        correct: true
      - text: '$J = 2t^2/U > 0$, antiferromagnetic'
      - text: '$J = -4t^2/U$, ferromagnetic, because $t<0$'
      - text: '$J = 4\abs{t}^3/U^2$, antiferromagnetic'
    explain: 'Sec. 2.2.8, Eq. (2.37). Only $t^2$ enters, so the sign convention $t<0$ plays no role.'
  - q: 'Why is the superexchange of the one-orbital Hubbard model antiferromagnetic?'
    options:
      - text: 'For parallel neighbouring spins the virtual hop is forbidden by the Pauli principle, so only antiparallel configurations gain energy from the excursion to the doublon-holon block.'
        correct: true
      - text: 'The direct Coulomb exchange integral between neighbouring Wannier orbitals favours antiparallel spins.'
      - text: 'The hopping amplitude is negative, $t<0$.'
      - text: 'Hund''s coupling on the doubly occupied site favours a singlet.'
    explain: 'Secs. 2.2.7 and 2.2.8. The coupling is kinetic exchange from virtual charge fluctuations, not the direct exchange. With several orbitals and Hund''s coupling the superexchange can become ferromagnetic (Problem 2.5).'
  - q: 'On the square lattice, what is the order of the first correction to the leading effective Hamiltonian $-\hat P\hat T^2\hat P/U$?'
    options:
      - text: '$t^4/U^3$'
        correct: true
      - text: '$t^3/U^2$'
      - text: '$t^2/U^2$'
      - text: '$\abs{t}$'
    explain: 'Remark in Sec. 2.2.5 and Problem 2.4. On a bipartite lattice $\hat P\hat T^n\hat P = 0$ for odd $n$, so the order $t^3/U^2$ vanishes. On the triangular lattice it does not.'
  - q: 'Which statements describe real differences between the Anderson-to-Kondo and the Hubbard-to-Heisenberg downfolding?'
    options:
      - text: 'The kept block has dynamics of its own, $\hat H_{PP} = (\hat H_c + \varepsilon_d)\hat P_1\neq0$.'
        correct: true
      - text: 'The hybridisation has no matrix elements inside the high-energy block, $\hat Q\hat H_V\hat Q = 0$, so the resolvent is known exactly.'
        correct: true
      - text: 'All virtual processes share the impurity site, so there is no reduction to independent bonds and the interaction is a matrix in $\vb k$, $\vb k^\prime$.'
        correct: true
      - text: 'The resulting exchange coupling is ferromagnetic.'
      - text: 'No approximation is needed to reach the Kondo model.'
    explain: 'Secs. 2.3.2 to 2.3.6. The Kondo coupling is antiferromagnetic for the same Pauli reason as in the Hubbard model, and two approximations (A and B) are needed.'
  - q: 'What is Approximation B in the derivation of the Kondo model?'
    options:
      - text: 'The restriction of the effective model to band states near the Fermi surface, which turns $J_{\vb k\vb k^\prime}$ and $K_{\vb k\vb k^\prime}$ into constants. It is not part of the downfolding.'
        correct: true
      - text: 'The expansion of the energy denominators in $\Gamma/\abs{\varepsilon_d}$ and $\Gamma/(U + \varepsilon_d)$.'
      - text: 'Dropping the potential scattering $K$.'
      - text: 'A step that was also needed in the Hubbard-to-Heisenberg derivation.'
    explain: 'Sec. 2.3.8. The expansion of the denominators is Approximation A (Sec. 2.3.5). Potential scattering should not be dropped silently, and Approximation B has no Hubbard counterpart.'
  - q: 'At the symmetric point $\varepsilon_d = -U/2$ of the Anderson model, what are the Kondo coupling $J$ and the potential scattering $K$?'
    options:
      - text: '$J = 8V^2/U$, $K = 0$'
        correct: true
      - text: '$J = 4V^2/U$, $K = 0$'
      - text: '$J = 8V^2/U$, $K = V^2/U$'
      - text: '$J = 2V^2/U$, $K = 0$'
    explain: 'Sec. 2.3.8, Eq. (2.67). Both costs equal $U/2$. The factor $2$ relative to $4t^2/U$ is the two virtual paths.'
  - q: 'Why does the Kondo model produce the logarithm $\rho J\ln(D/T)$ and the Kondo scale $T_K$, while no such logarithm appeared in the Heisenberg derivation?'
    options:
      - text: 'The kept block of the Kondo problem is gapless: second-order processes in $J$ involve band particle-hole pairs of arbitrarily small energy. In the Hubbard case every intermediate state cost at least $U - 2z\abs{t}$.'
        correct: true
      - text: 'The coupling $\rho J$ is large, so perturbation theory fails.'
      - text: 'The resolvent of the Anderson model is not known exactly.'
      - text: 'The Kondo model has a ferromagnetic coupling.'
    explain: 'Sec. 2.3.9. Same technique, opposite outcome: the spectrum of the kept block decides. $\rho J\ll1$ is small by Approximation A.'
  - q: 'Which statements about the $t$-$J$ model (2.77) are correct?'
    options:
      - text: 'Away from half filling $\hat H_{PP} = \hat P\hat T\hat P\neq0$: holes hop at first order in $t$.'
        correct: true
      - text: 'The factor $\hat n_i\hat n_j$ switches off the exchange on bonds that contain a hole.'
        correct: true
      - text: 'The three-site terms are of higher order, $t^4/U^3$.'
      - text: 'The model allows doubly occupied sites at an energy cost $U$.'
    explain: 'Sec. 2.4.2.5. The three-site terms are of the same order $t^2/U$ and are usually dropped. The $t$-$J$ model acts in the space without doublons.'
  - q: 'Which of these models has long-range order at a finite temperature in two dimensions?'
    options:
      - text: 'The Ising model with $J_z>0$'
        correct: true
      - text: 'The Heisenberg model with nearest-neighbour $J>0$'
      - text: 'The XY model'
      - text: 'None of them, by the Mermin-Wagner theorem'
    explain: 'Secs. 2.2.9 and 2.4.2.3. The Mermin-Wagner theorem forbids the spontaneous breaking of a continuous symmetry at finite temperature in two dimensions with short-range interactions. The Ising model has only a discrete symmetry. The XY model has the Berezinskii-Kosterlitz-Thouless transition, but no long-range order.'
---
Test your understanding of the Hubbard and Anderson models and of their strong-coupling limits.
