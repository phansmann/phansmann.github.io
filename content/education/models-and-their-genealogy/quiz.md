---
title: "Self-check: how the models relate"
description: "Multiple-choice questions on the family tree of effective Hamiltonians and on the interaction operators."
layout: "quiz"
minutes: 15
weight: 999
questions:
  - q: 'Which operation leads from the half-filled Hubbard model at $U\gg\abs{t}$ to the Heisenberg model, and with which coupling?'
    options:
      - text: 'Downfolding of the block with doubly occupied sites, $J = 4t^2/U > 0$ (antiferromagnetic)'
        correct: true
      - text: 'Truncation of the hopping, $J = U$'
      - text: 'Downfolding of the block with doubly occupied sites, $J = -4t^2/U$ (ferromagnetic, because $t<0$)'
      - text: 'A mean-field decoupling of $U\hat n_{i\uparrow}\hat n_{i\downarrow}$, $J = U/4$'
    explain: 'Episode 3 and Sec. 2.2. The exact elimination (2.19) followed by the expansion in $t/U$ gives $-\hat P\hat T^2\hat P/U$ and the Heisenberg model (2.37). Only $t^2$ enters, and parallel neighbours cannot hop (Pauli), so the coupling is antiferromagnetic.'
  - q: 'Which relations in the family tree are truncations or special cases, not downfoldings?'
    options:
      - text: 'The extended Hubbard model (2.71) with $V_1 = 0$ is the Hubbard model.'
        correct: true
      - text: 'The multi-orbital Hubbard model (2.69) with one orbital per site is the Hubbard model.'
        correct: true
      - text: 'The XXZ model (2.74) with $J_\perp = 0$ is the Ising model.'
        correct: true
      - text: 'The Kondo model (2.68) follows from the Anderson impurity model (2.38).'
      - text: 'The $t$-$J$ model (2.77) follows from the Hubbard model below half filling.'
    explain: 'Episode 1. The Kondo and the $t$-$J$ model are reached by downfolding (red arrows in Fig. 2.10), the other three by switching off a parameter (grey lines).'
  - q: 'Why does the $t$-$J$ model contain a hopping term at first order in $t$, while the Heisenberg model has none?'
    options:
      - text: 'Below half filling a hole can move to a neighbouring site without creating a doublon, so $\hat P\hat T\hat P\neq0$. At half filling every hop leaves the spin block, $\hat P\hat T\hat P = 0$.'
        correct: true
      - text: 'Below half filling the interaction $U$ is screened to zero.'
      - text: 'The three-site terms of the $t$-$J$ model are of first order in $t$.'
      - text: 'At half filling $t$ changes sign and the first-order terms cancel.'
    explain: 'Episode 3 and Sec. 2.4.2.5. The three-site terms are of the same order $t^2/U$ as the exchange and are usually dropped.'
  - q: 'Which statements about the Kondo lattice model (2.79) are correct?'
    options:
      - text: 'It follows from the periodic Anderson model in the Kondo regime by the downfolding of Sec. 2.3 on every site.'
        correct: true
      - text: 'At second order in $J_K$ the conduction electrons mediate the Ruderman-Kittel-Kasuya-Yosida (RKKY) interaction between the local moments, which competes with the Kondo screening.'
        correct: true
      - text: 'It is a collection of independent Kondo impurities.'
      - text: 'It also exists as a limit of the periodic Anderson model in the mixed-valence regime.'
    explain: 'Episode 4 and Sec. 2.4.3.2. The mapping requires integer valence, $n_f = 1$. The comparison of the RKKY scale $\rho_0J_K^2$ with $T_K$ (Doniach) is a heuristic argument, not a phase diagram.'
  - q: 'The double-exchange model of the manganites and the Kondo lattice model have the same form. What distinguishes them?'
    options:
      - text: 'The sign of the coupling: $-J_{\mathrm H}\sum_i\hat{\vb S}_i\cdot\hat{\vb s}_i$ is the ferromagnetic Hund''s coupling of (1.78), not the result of a downfolding.'
        correct: true
      - text: 'Double exchange is the Kondo lattice model at $J_K\to0$.'
      - text: 'Double exchange contains no conduction electrons.'
      - text: 'Double exchange follows from the Kondo lattice model by a second downfolding.'
    explain: 'Episode 4 and Sec. 2.4.3.3. For $J_{\mathrm H}\gg\abs{t}$ the hopping is reduced to $t\cos(\theta_{ij}/2)$, so mobile electrons favour parallel local spins.'
  - q: 'Why are one-band models used for the cuprates, although the undoped cuprates are charge-transfer insulators of the three-band model (2.70)?'
    options:
      - text: 'A doped hole resides on the O orbitals around a Cu site and binds with the Cu hole into the Zhang-Rice singlet, which moves like the empty site of the $t$-$J$ model.'
        correct: true
      - text: 'Because $U_d < \Delta$ in the cuprates.'
      - text: 'Because the O $p$ orbitals are far away in energy from the Cu $d$ orbitals.'
      - text: 'Because the charge-transfer energy $\Delta$ vanishes upon doping.'
    explain: 'Episode 2 and Sec. 2.4.1.2. Charge-transfer insulator means $\Delta < U_d$: the gap lies between the O $p$ band and the upper Hubbard band.'
  - q: 'Which statements about the Kanamori interaction (1.78) and its density-density approximation are correct?'
    options:
      - text: 'The spin-flip and pair-hopping terms make $\hat H_{\mathrm K}$ invariant under spin rotations.'
        correct: true
      - text: 'For symmetry-equivalent $t_{2g}$ or $e_g$ orbitals, Eq. (1.79) gives $U'' = U - 2J_{\mathrm H}$.'
        correct: true
      - text: 'The density-density form keeps the degeneracy of the members of a Hund''s rule multiplet.'
      - text: 'The Kanamori interaction has one parameter more than the full Coulomb interaction of a $d$ shell.'
    explain: 'Episode 5 and Sec. 1.6.5. Without spin flip and pair hopping, two electrons in two orbitals have the $M_S = 0$ triplet member at $U''$ instead of $U'' - J_{\mathrm H}$. The Kanamori form has three parameters ($U$, $U''$, $J_{\mathrm H}$), the same number as the Slater integrals $F^0$, $F^2$, $F^4$ of a $d$ shell, and two if $U'' = U - 2J_{\mathrm H}$ is imposed.'
  - q: 'How many independent parameters fix the full Coulomb interaction within a $d$ shell, and what are the shell averages $U$ and $J_{\mathrm H}$ of Eq. (1.76)?'
    options:
      - text: 'Three Slater integrals $F^0$, $F^2$, $F^4$, with $U = F^0$ and $J_{\mathrm H} = (F^2 + F^4)/14$'
        correct: true
      - text: '$625$ matrix elements, with $U = F^0 + F^2 + F^4$'
      - text: 'Five Slater integrals $F^0$ to $F^4$, with $U = F^0$ and $J_{\mathrm H} = F^2$'
      - text: 'Two parameters, $U$ and $J_{\mathrm H}$, with $U = F^0 + \frac{4}{49}(F^2 + F^4)$ exactly'
    explain: 'Episode 5 and Sec. 1.6.4. Only even $k\leq2l$ contribute, so a $d$ shell has $l + 1 = 3$ integrals. Note that the Kanamori $U$ of (1.79), $F^0 + \frac{4}{49}(F^2 + F^4)$, is the intra-orbital element and differs from the shell average $F^0$.'
---
Test your understanding of how the effective Hamiltonians descend from one another and of the interaction operators of the Hubbard-type models.
