---
title: "Self-assessment: Fermi Liquid Theory"
description: "Multiple-choice questions on Chapter 4."
layout: "quiz"
minutes: 15
weight: 999
questions:
  - q: 'In the Gedanken experiment the interaction $\lambda\hat V$ is switched on from $\lambda = 0$ to $\lambda = 1$. Which scenario does Fermi liquid theory describe?'
    options:
      - text: 'The low-lying eigenstates evolve smoothly with $\lambda$ and keep their labels from the Fermi gas (adiabatic connection).'
        correct: true
      - text: 'A state of different symmetry crosses the ground state at a critical $\lambda_c$.'
      - text: 'The interaction is weak, so that first-order perturbation theory in $\lambda\hat V$ is enough.'
      - text: 'A gap opens at the Fermi surface, and the excitations become long-lived because they cannot decay into states inside the gap.'
    explain: 'Option 2 of Sec. 4.1.1. Option 1 (level crossing at $\lambda_c$, for example a superconductor or a Mott insulator) is the alternative. The Coulomb interaction is never small, so the theory does not rest on weak interaction.'
  - q: 'Which properties does the quasi-electron $\ccre{\vb p\sigma}\ket\phi$ have?'
    options:
      - text: 'It is a fermion.'
        correct: true
      - text: 'It has spin $1/2$ and charge $-e$.'
        correct: true
      - text: 'Its mass is renormalised, $m\to m^*$.'
        correct: true
      - text: 'It is an exact eigenstate of the interacting Hamiltonian.'
      - text: 'It is a valid concept at all energies, not only around $\varepsilon_F$.'
    explain: 'Sec. 4.1.2. The state $\ccre{\vb p\sigma}\ket\phi$ is in general not an eigenstate and decays. The concept is valid only close to $\varepsilon_F$, where the lifetime is long.'
  - q: 'At $T = 0$ a particle is added at energy $\varepsilon_1$ slightly above $\varepsilon_F$. How does its scattering rate $\tau^{-1}$ depend on $\varepsilon_1 - \varepsilon_F$?'
    options:
      - text: '$\tau^{-1}\propto(\varepsilon_1 - \varepsilon_F)^2$'
        correct: true
      - text: '$\tau^{-1}\propto\varepsilon_1 - \varepsilon_F$'
      - text: '$\tau^{-1}$ is independent of $\varepsilon_1$ and set by the interaction strength.'
      - text: '$\tau^{-1}\propto(\varepsilon_1 - \varepsilon_F)^{1/2}$'
    explain: 'Sec. 4.1.3. Two of the energies ($\varepsilon_3$, $\varepsilon_4$) can be chosen freely in a shell of width $\varepsilon_1 - \varepsilon_F$, the third is fixed by energy conservation. The allowed region has the area $\frac12(\varepsilon_1 - \varepsilon_F)^2$.'
  - q: 'Which ingredients does the phase-space argument for $\tau^{-1}$ use?'
    options:
      - text: 'The Pauli principle (final states must be empty).'
        correct: true
      - text: 'Energy and momentum conservation.'
        correct: true
      - text: 'Second-order perturbation theory in the Coulomb interaction.'
      - text: 'The assumption that the bare Coulomb interaction is small compared with $\varepsilon_F$.'
    explain: 'Sec. 4.1.3, first remark after Eq. (4.2): the argument is not perturbative. It uses only the Pauli principle and the conservation laws, and the interaction strength enters only through the constants $a$ and $b$.'
  - q: 'At finite temperature a particle sits exactly at $\varepsilon_F$. Why does its scattering rate grow as $T^2$?'
    options:
      - text: 'The number of thermally excited partners is proportional to $T$, and so is the width of the shell of final states.'
        correct: true
      - text: 'The Fermi function $n_F(\varepsilon_F)$ equals $1/2$ and the rate is proportional to its square.'
      - text: 'The particle velocity grows as $T$, and the rate is proportional to the kinetic energy.'
      - text: 'It does not: a particle at $\varepsilon_F$ never scatters, at any temperature.'
    explain: 'Sec. 4.1.3, paragraph "Finite temperature". The two factors proportional to $T$ give the term $b\,(k_BT)^2$ in Eq. (4.2). Only at $T = 0$ does a particle at $\varepsilon_F$ never scatter.'
  - q: 'What does the phase-space argument say about the quasi-particle as $\varepsilon_1\to\varepsilon_F$?'
    options:
      - text: 'The ratio of the scattering rate to the excitation energy, $\tau^{-1}/(\varepsilon_1 - \varepsilon_F)$, goes to zero, so the excitation becomes better and better defined.'
        correct: true
      - text: 'The scattering rate goes to zero, but more slowly than the excitation energy, so the quasi-particle is never well defined.'
      - text: 'The lifetime goes to zero, because more partners are available close to the Fermi surface.'
      - text: 'The ratio $\tau^{-1}/(\varepsilon_1 - \varepsilon_F)$ stays constant, so the quasi-particle is equally well defined at all energies.'
    explain: 'Sec. 4.1.3, second remark after Eq. (4.2): the ratio is proportional to $\varepsilon_1 - \varepsilon_F$. The closer the excitation is to the Fermi surface, the better it is defined.'
  - q: 'Which statements on the role of the dimension are made in the notes?'
    options:
      - text: 'In three dimensions momentum conservation restricts the directions of the momenta but does not change the counting of energies.'
        correct: true
      - text: 'In two dimensions momentum conservation adds a logarithm to the $\varepsilon^2$ law.'
        correct: true
      - text: 'In one dimension the argument fails, and with it the Fermi liquid.'
        correct: true
      - text: 'In two dimensions the scattering rate becomes linear in $\varepsilon_1 - \varepsilon_F$.'
    explain: 'Sec. 4.1.3, after the Case 2 integral and third remark after Eq. (4.2).'
  - q: 'For the retarded Fermi-liquid self-energy close to $\omega = 0$ (with $\mu = 0$), which statements are correct?'
    options:
      - text: '$\operatorname{Re}\Sigma_{\mathrm{FL}}$ shifts the poles, $\varepsilon_{\vb p}\to\tilde\varepsilon_{\vb p}$.'
        correct: true
      - text: '$\operatorname{Im}\Sigma_{\mathrm{FL}} = -\tau_{\vb p}^{-1}$, and at $T = 0$ it vanishes as $\omega^2$.'
        correct: true
      - text: '$\operatorname{Im}\Sigma_{\mathrm{FL}}$ is positive, because the pole lies in the upper half plane.'
      - text: 'The low-order terms of the Taylor expansion around $\omega = 0$, $p = p_F$ are purely imaginary.'
    explain: 'Eq. (4.5) and Sec. 4.2.1. The retarded self-energy has $\operatorname{Im}\Sigma\le0$ and the pole moves into the lower half plane by $-i\tau_{\vb p}^{-1}$. Because $\operatorname{Im}\Sigma\sim\omega^2$, the low-order Taylor terms are purely real.'
  - q: 'A momentum-independent self-energy has $\operatorname{Re}\Sigma(\omega)\approx-3\,\omega$ close to $\omega = 0$. What are the quasi-particle weight and the effective mass?'
    options:
      - text: '$Z = 1/4$, $m^* = 4m$'
        correct: true
      - text: '$Z = 4$, $m^* = m/4$'
      - text: '$Z = 1/4$, $m^* = m/4$'
      - text: '$Z = 1/3$, $m^* = 3m$'
    explain: 'Eq. (4.8): $Z = (1 - \partial_\omega\operatorname{Re}\Sigma|_{\omega=0})^{-1} = (1 + 3)^{-1} = 1/4$. For a momentum-independent self-energy Eq. (4.9) gives $m^*/m = 1/Z = 4$.'
  - q: 'Why is $0\le Z\le1$?'
    options:
      - text: 'The Kramers-Kronig relation with $\operatorname{Im}\Sigma\le0$ gives $\partial_\omega\operatorname{Re}\Sigma(0)\le0$.'
        correct: true
      - text: 'Luttinger''s theorem fixes the volume of the Fermi sphere.'
      - text: 'The scattering rate is positive, so $\operatorname{Re}\Sigma$ must be negative.'
      - text: 'The phase-space argument gives $\operatorname{Im}\Sigma\sim\omega^2$, so the slope of $\operatorname{Re}\Sigma$ vanishes.'
    explain: 'Sec. 4.2.1, after Eq. (4.8): $\partial_\omega\operatorname{Re}\Sigma(0) = \frac1\pi\int\dd\omega''\,\operatorname{Im}\Sigma(\omega'')/\omega''^2\le0$. Luttinger''s theorem is used for a different purpose, to make the constant term in Eq. (4.7) vanish.'
  - q: 'The quasi-particle pole carries the spectral weight $Z < 1$. What happens to the remaining weight $1 - Z$?'
    options:
      - text: 'It sits in the incoherent part of $A(\vb p,\omega)$ away from the Fermi level, for example in Hubbard bands.'
        correct: true
      - text: 'It is lost through the finite lifetime of the quasi-particle.'
      - text: 'It goes into the polarisation cloud and does not appear in the spectral function.'
      - text: 'Nothing: the sum rule fixes the weight of the quasi-particle pole to one.'
    explain: 'Eq. (4.10) and Sec. 4.2.2. The spectral function integrates to one by the sum rule Eq. (3.50), so the weight $1 - Z$ is found elsewhere, in the incoherent part. In Figure 4.2 it forms the two incoherent bands.'
  - q: 'The chain of Figure 4.2 has $\operatorname{Re}\Sigma = -\alpha\omega + \gamma\omega^3$ with $\alpha = 1$ and $\gamma = 0.8\,\mathrm{eV}^{-2}$. How many solutions does $\operatorname{Re}\Sigma(\omega) = \omega - \varepsilon_k$ have at $k = k_F$, and what are they?'
    options:
      - text: 'Three: $\omega = 0$ is the quasi-particle, the two outer solutions belong to the incoherent bands.'
        correct: true
      - text: 'One: $\omega = 0$, the quasi-particle.'
      - text: 'Two: the quasi-particle splits into a bonding and an antibonding band at $\pm\sqrt{(1+\alpha)/\gamma}$.'
      - text: 'Three, and all of them carry the same weight $1/3$.'
    explain: 'Sec. 4.2.2. At $k_F$, $\varepsilon_k = 0$ and $\omega(\gamma\omega^2 - 1 - \alpha) = 0$, so $\omega = 0$ and $\omega = \pm\sqrt{(1+\alpha)/\gamma}\approx\pm1.6\,\mathrm{eV}$. The middle solution is the quasi-particle with weight $Z = 1/2$, the outer ones form the incoherent part.'
---
Twelve questions on Chapter 4. Some have one correct answer, some several. Try them after the four lessons.
