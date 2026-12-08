---
title: "Self-assessment: Perturbation Theory and Feynman Diagrams"
description: "Multiple-choice questions on Chapter 5."
layout: "quiz"
minutes: 30
weight: 999
questions:
  - q: 'In the interaction picture, with $\hat H_0 = \sum_{\vb k}\xi_{\vb k}\,\ccre{\vb k}\cann{\vb k}$, what is $\hat c_{\vb k,I}(\tau)$?'
    options:
      - text: '$e^{-\xi_{\vb k}\tau}\,\cann{\vb k}$'
        correct: true
      - text: '$e^{\xi_{\vb k}\tau}\,\cann{\vb k}$'
      - text: '$e^{\hat H\tau}\,\cann{\vb k}\,e^{-\hat H\tau}$, the full Heisenberg operator'
      - text: '$\cann{\vb k}$, since in the interaction picture the operators do not depend on time'
    explain: 'In the interaction picture the operators evolve with $\hat H_0$ alone, $\hat c_I(\tau) = e^{\hat H_0\tau}\,\hat c\,e^{-\hat H_0\tau}$, which for the free Hamiltonian gives Eq. (5.4). The evolution with $\hat H$ is the Heisenberg picture, the time-independent operators the Schrödinger picture. See Sec. 5.1.2.'
  - q: 'Why is the solution of $\partial_\tau\hat S(\tau) = -\hat H_1(\tau)\,\hat S(\tau)$ not simply $\exp\bigl(-\int_0^\tau\dd\tau''\,\hat H_1(\tau'')\bigr)$?'
    options:
      - text: 'Because $\hat H_1(\tau)$ does not commute with itself at different times'
        correct: true
      - text: 'Because the evolution in imaginary time is not unitary'
      - text: 'Because $\hat H_1$ contains an even number of fermion operators'
      - text: 'Because the integral over $\tau''$ diverges for $\tau\to\beta$'
    explain: 'For a number the exponential would solve the equation. For operators that do not commute at different times the iteration gives nested integrals with the operators in time order, which is what $\hat T_\tau\exp$ abbreviates. See Sec. 5.1.3.'
  - q: 'Where does the factor $1/n!$ in the time-ordered series (5.10) come from?'
    options:
      - text: 'From the Taylor series of an ordinary exponential, without further reason'
      - text: 'The cube $[0,\tau]^n$ splits into $n!$ domains, one for each ordering of the times, and after time ordering each gives the same contribution as the nested integral'
        correct: true
      - text: 'From the $n!$ ways to contract the operators in Wick''s theorem'
      - text: 'From the normalisation of the $n$-particle states'
    explain: 'The nested integral of Eq. (5.9) covers only the domain $\tau > \tau_1 > \dots > \tau_n > 0$. Extending every integral to $[0,\tau]$ counts each of the $n!$ orderings once, and $\hat T_\tau$ makes all of them equal, so one divides by $n!$. For $n = 2$ these are the two triangles of Fig. 5.2. See Sec. 5.1.3.'
  - q: 'What is the denominator $\expval{\hat S(\beta)}_0$ of Eq. (5.11)?'
    options:
      - text: 'The ratio $\mathcal Z/\mathcal Z_0$ of the interacting and the non-interacting partition function'
        correct: true
      - text: 'Exactly $1$, because $\hat S$ is unitary'
      - text: 'The free Green''s function at equal times'
      - text: 'The ground-state energy of the interacting system'
    explain: 'With $e^{-\beta\hat H} = e^{-\beta\hat H_0}\,\hat S(\beta)$ one finds $\mathcal Z = \Tr[e^{-\beta\hat H_0}\hat S(\beta)] = \mathcal Z_0\expval{\hat S(\beta)}_0$. In imaginary time $\hat S$ is not unitary. See Sec. 5.1.4.'
  - q: 'Which statements about Eq. (5.11) are correct?'
    options:
      - text: 'It is exact, nothing has been approximated yet'
        correct: true
      - text: 'It contains only averages in the non-interacting system, of operators in the interaction picture'
        correct: true
      - text: 'It is valid only to first order in $\hat H_1$'
      - text: 'It contains Heisenberg operators and interacting averages'
    explain: 'Eq. (5.11) is a rewriting of the definition of $G$: the interaction sits entirely in $\hat S(\beta)$, and all averages are taken with $\hat H_0$. The approximation enters only when the series of $\hat S(\beta)$ is truncated. See Sec. 5.1.4.'
  - q: 'Why does Wick''s theorem hold for the averages $\expval{\dots}_0$?'
    options:
      - text: 'Because the interaction $\hat H_1$ is small'
      - text: 'Because $\hat H_0$ is a one-body operator, quadratic in $\hat c$ and $\hat c^\dagger$'
        correct: true
      - text: 'Only at zero temperature, where the average is taken in the Fermi sea'
      - text: 'Because the time-ordering operator removes all signs'
    explain: 'The theorem is a property of averages with a quadratic Hamiltonian, at any temperature, and it is exact. It says nothing about the size of $\hat H_1$, and the signs $\zeta^P$ of the exchanges remain. With the interacting Hamiltonian in the exponent it fails. See Sec. 5.2.2.'
  - q: 'What does a contraction of a creator and an annihilator within the same $\hat H_1(\tau_1)$ give for momentum $\vb k$?'
    options:
      - text: 'Zero, operators at equal times cannot be contracted'
      - text: '$G^0(\vb k,0^+) = n_F(\xi_{\vb k}) - 1$'
      - text: 'The occupation $G^0(\vb k,0^-) = n_F(\xi_{\vb k})$'
        correct: true
      - text: '$\delta(\tau_1)$'
    explain: 'In $\hat H_1$ the creators stand to the left of the annihilators. Giving them the time $\tau_1^+$ keeps this order under $\hat T_\tau$, so the contraction is $\expval{\ccre{\vb k}\cann{\vb k}}_0 = n_F(\xi_{\vb k})$, Eq. (5.14). In a diagram it is a line that closes on itself. See Secs. 5.2.1 and 5.2.2.'
  - q: 'How many complete contractions does the six-operator average of first order, $\expval{\hat T_\tau\,\hat H_1(\tau_1)\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_0$, have?'
    options:
      - text: '$2$'
      - text: '$6$'
        correct: true
      - text: '$15$'
      - text: '$4$'
    explain: 'Only pairs of one creator and one annihilator contribute. Three annihilators can be paired with three creators in $3! = 6$ ways (Table 5.1). The $15$ pairings of six arbitrary operators include creator-creator pairs, whose averages vanish. See Sec. 5.3.1.'
  - q: 'Which terms does the linked-cluster theorem remove from the numerator of Eq. (5.12)?'
    options:
      - text: 'All terms of second and higher order'
      - text: 'The terms with a part made of $\hat H_1$ alone that is not linked to the external operators'
        correct: true
      - text: 'The Fock terms, which cancel against the Hartree terms'
      - text: 'All terms in which a line closes on itself'
    explain: 'The disconnected parts factorise and sum up to $\expval{\hat S(\beta)}_0$, which cancels the denominator. At first order these are options 1 and 2 of Table 5.1, cancelled by $-\text{②}\,\text{④}$. Closed loops attached to the external line, as in the Hartree diagram, are connected and stay. See Secs. 5.3.1 and 5.3.2.'
  - q: 'Which statements about the first-order terms of Eq. (5.18) are correct?'
    options:
      - text: 'The Hartree term transfers no momentum and contains the average density'
        correct: true
      - text: 'The Fock term carries a minus sign from the exchange of fermions'
        correct: true
      - text: 'The Hartree term depends on $\vb k$ through $V(\vb k - \vb k'')$'
      - text: 'For the Coulomb interaction the Hartree term is finite and large in the homogeneous electron gas'
    explain: 'The Hartree term is $V(0)$ times the density $n_0$, the same for all $\vb k$. The Fock term contains $V(\vb q)\,n_F(\xi_{\vb k-\vb q})$ with the fermionic sign. For the Coulomb interaction $V(0)$ diverges, but the neutralising background of the ions cancels it, and the Hartree term drops out. See Sec. 5.3.3.'
  - q: 'What does the static first-order self-energy $\Sigma^{(1)}(\vb k)$ of Eq. (5.19) do to the poles of $G(\vb k,\omega)$?'
    options:
      - text: 'It shifts the pole from $\xi_{\vb k}$ to $\xi_{\vb k} + \Sigma^{(1)}(\vb k)$, and the quasi-particle keeps an infinite lifetime'
        correct: true
      - text: 'It gives the pole a finite imaginary part, i.e. a finite lifetime'
      - text: 'It splits each pole into a lower and an upper Hubbard band'
      - text: 'It reduces the weight of the pole to a quasi-particle weight $Z < 1$'
    explain: 'Summed as a Dyson series, $G = 1/(i\omega_n - \xi_{\vb k} - \Sigma^{(1)}(\vb k))$. $\Sigma^{(1)}$ is real and independent of frequency, so it only renormalises the dispersion. Damping and $Z < 1$ need a frequency-dependent self-energy, which starts at second order. See Sec. 5.3.3 and Exercise 5.4.'
  - q: 'For spin-$\frac12$ fermions with a contact interaction $V(\vb q) = U$, the first-order self-energy is $\Sigma^{(1)}_\sigma = U\,n_{-\sigma}$. Why do particles with equal spin not contribute?'
    options:
      - text: 'Because the contact interaction acts only between opposite spins by definition'
      - text: 'For equal spins the Hartree and the Fock term are equal and opposite, $V(0) - V(\vb q) = 0$'
        correct: true
      - text: 'Because the Hartree loop is not summed over spin'
      - text: 'Because the Fock term vanishes for a contact interaction'
    explain: 'The Hartree term contains both spins of the loop, the Fock term only $\sigma'' = \sigma$. For $V(\vb q) = U$ the Fock term exactly cancels the equal-spin part of the Hartree term: by the Pauli principle two particles with equal spin are never at the same place, so they do not feel a contact interaction. See Exercise 5.4.'
  - q: 'A diagram of the Green''s function for spin-$\frac12$ fermions has two wavy lines and one closed loop of propagator lines. What is its prefactor by rule (iv)?'
    options:
      - text: '$-2$'
        correct: true
      - text: '$+2$'
      - text: '$-1$'
      - text: '$+\frac14$, from the factor $\frac12$ of each $\hat H_1$'
    explain: 'The prefactor is $(-1)^{n+F}\,(2s+1)^F$ with $n = 2$ and $F = 1$, so $(-1)^3\cdot2 = -2$. The factors $\frac12$ of $\hat H_1$ and $1/n!$ do not appear: each diagram stands for $2^n\,n!$ equal contractions, which cancel them. See Sec. 5.4.2.'
  - q: 'Why does the loop of the Hartree diagram carry the convergence factor $e^{i\omega_{n''}0^+}$?'
    options:
      - text: 'It is a contraction of two operators of the same $\hat H_1(\tau_1)$ with the creator at $\tau_1^+$, the equal-time function $G^0(\vb k'',0^-)$, and without the factor the frequency sum is not defined'
        correct: true
      - text: 'It makes the momentum sum converge for the Coulomb interaction'
      - text: 'It is needed for every internal line of every diagram'
      - text: 'It removes the bosonic frequencies from the sum'
    explain: 'Only a line that closes on itself, or connects the two ends of one wavy line, is an equal-time Green''s function. Its Fourier series at $\tau = 0^-$ contains the factor, and since $G^0$ decays only as $1/i\omega_{n''}$ the sum would otherwise depend on how it is cut off. Lines between different vertices need no such factor, as in the bubble diagram. See Secs. 5.4.2 and 5.5.4.'
  - q: 'What is $\frac1\beta\sum_n e^{i\omega_n0^+}/(i\omega_n - \xi)$ for fermionic Matsubara frequencies?'
    options:
      - text: '$n_F(\xi)$'
        correct: true
      - text: '$n_F(\xi) - 1$'
      - text: '$-n_B(\xi)$'
      - text: '$0$, since the terms with $\pm\omega_n$ cancel'
    explain: 'Write the sum as a contour integral with $n_F(z)$, whose poles at $i\omega_n$ have the residue $-1/\beta$, and deform the contour around the pole of the summand at $z = \xi$. The result is Eq. (5.24). The opposite convergence factor $e^{-i\omega_n0^+}$ gives $n_F(\xi) - 1$ (Exercise 5.6). See Secs. 5.5.1 and 5.5.2.'
  - q: 'Which diagrams make up the self-energy $\Sigma$ in the Dyson equation $G = G^0 + G^0\Sigma G$?'
    options:
      - text: 'All one-particle irreducible diagrams without external legs'
        correct: true
      - text: 'All connected diagrams of the Green''s function without external legs'
      - text: 'Only the first-order Hartree and Fock diagrams'
      - text: 'All diagrams that fall apart when one internal line is cut'
    explain: 'The Dyson equation generates every chain of self-energy pieces along the line. A diagram that falls apart when one internal line is cut (one-particle reducible, type A) is such a chain, and including it in $\Sigma$ would count it twice. See Sec. 5.6.4.'
  - q: 'Why is the Green''s function to first order, $G^{(1)} = G^0 + G^0\,\Sigma^{(1)}\,G^0$, unphysical close to $i\omega_n = \xi_{\vb k}$, while $G[\Sigma^{(1)}] = (i\omega_n - \xi_{\vb k} - \Sigma^{(1)})^{-1}$ is not?'
    options:
      - text: '$G^{(1)}$ has a double pole at the unperturbed energy, which the Lehmann representation does not allow, while $G[\Sigma^{(1)}]$ has a simple pole at the shifted energy'
        correct: true
      - text: '$G^{(1)}$ violates momentum conservation'
      - text: '$G[\Sigma^{(1)}]$ contains only diagrams of first order'
      - text: 'The two are identical, they differ only in notation'
    explain: 'The term $G^0\Sigma^{(1)}G^0$ is proportional to $(i\omega_n - \xi_{\vb k})^{-2}$. The solution of the Dyson equation sums all chains of Hartree and Fock insertions, diagrams of all orders, and moves the simple pole to $\xi_{\vb k} + \Sigma^{(1)}(\vb k)$. Perturbation theory for $G$ and for $\Sigma$ in the same order are different. See Sec. 5.6.4.'
  - q: 'You compute a self-consistent self-energy $\Sigma[G]$ with full propagators (double lines). Which second-order diagrams do you include?'
    options:
      - text: 'Only the bubble and the exchange diagram with crossed interaction lines, the skeleton diagrams of second order'
        correct: true
      - text: 'All six one-particle irreducible diagrams of second order'
      - text: 'None, the self-consistency generates all of them from the first-order diagrams'
      - text: 'The Hartree diagram with a Hartree insertion on its loop, since it has no counterpart in first order'
    explain: 'A diagram with a self-energy insertion on one of its lines (type B, it falls apart when two lines are cut) is already contained in a first-order diagram with a double line, and including it would count it twice. The new diagrams of type C are not generated and must be drawn. See Secs. 5.7.1 and 5.7.2.'
---
Eighteen questions on Chapter 5. Some have one correct answer, some several. Try them after the fourteen lessons.
