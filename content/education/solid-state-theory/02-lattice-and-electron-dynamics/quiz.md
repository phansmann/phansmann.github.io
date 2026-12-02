---
title: "Self-assessment: Separation of Lattice and Electron Dynamics"
description: "Multiple-choice questions on Chapter 2."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'The Hamiltonian of a solid is written in atomic units, Sec. 2.1.2. Which physical inputs survive in the dimensionless form?'
    options:
      - text: 'The nuclear charge numbers $\{Z_I\}$'
        correct: true
      - text: 'The lattice constant of the crystal'
      - text: 'The mass ratios $\{m/M_I\}$'
        correct: true
      - text: 'The elementary charge $e$ and Planck''s constant $\hbar$ as separate parameters'
    explain: 'Sec. 2.1.2, Eq. (2.6). Lengths are measured in Bohr radii $a_0 = \hbar^2/(me^2)$, Eq. (2.1), and energies in units of the Hartree energy $E_h = e^2/a_0$, Eq. (2.2), which absorbs $e$, $\hbar$ and $m$. Nuclear positions are dynamical variables, so no lattice constant enters the Hamiltonian.'
  - q: 'Why is the nuclear kinetic energy $T_n$ the natural small piece of the Hamiltonian?'
    options:
      - text: 'The nuclei are far apart, so all Coulomb terms that involve nuclei are weak.'
      - text: 'The nuclear charges are much smaller than the total electronic charge.'
      - text: 'In atomic units it carries the prefactor $m/M_I$, between about $5\times10^{-4}$ and $2\times10^{-6}$, while all Coulomb terms and the electronic kinetic energy contain no parameters apart from the charge numbers.'
        correct: true
      - text: 'Nuclei obey classical mechanics, so their kinetic energy does not enter the Schrödinger equation.'
    explain: 'Sec. 2.1.2, Eq. (2.6). Even for the lightest nucleus, the proton, $M/m \approx 1836$, i.e. $m/M \approx 5\times10^{-4}$. Charge neutrality, $N_e = \sum_I Z_I$, makes the nuclear and the electronic charge equal.'
  - q: 'Electrons and nuclei carry charges of the same order and feel Coulomb forces of similar size. What follows for their motion?'
    options:
      - text: 'They move with similar velocities, so neither can be treated as static.'
      - text: 'Their accelerations differ by the mass ratio. The electrons relax to the instantaneous ground state of the potential of the slowly moving nuclei.'
        correct: true
      - text: 'The electrons are static and the nuclei move around them.'
      - text: 'Their kinetic energies are equal by the virial theorem.'
    explain: 'Sec. 2.1.3, Eq. (2.7), the picture of dogs (nuclei) and fleas (electrons). This is the adiabatic decoupling that Sec. 2.2 formalises.'
  - q: 'Which statements about the electronic problem at fixed nuclei, $H_e\,\phi_\alpha(\{\vb r\};\{\vb R\}) = \varepsilon_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\})$, are correct?'
    options:
      - text: 'The nuclear positions $\{\vb R\}$ enter only as parameters, because $H_e$ contains no derivatives with respect to them.'
        correct: true
      - text: 'For each fixed $\{\vb R\}$ the eigenfunctions $\phi_\alpha$ form a complete orthonormal set on the electronic Hilbert space.'
        correct: true
      - text: 'It is an effective single-particle problem, since the nuclei are frozen.'
      - text: 'Its eigenvalues $\varepsilon_\alpha$ do not depend on the nuclear configuration.'
    explain: 'Secs. 2.2 and 2.2.1, Eqs. (2.8) and (2.9). Equation (2.9) is still the full interacting many-electron problem, and a different nuclear configuration gives a different electronic problem with different eigenenergies.'
  - q: 'The full wave function is expanded as $\psi(\{\vb r\},\{\vb R\}) = \sum_\alpha \chi_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\})$, Eq. (2.11). Which statements are correct?'
    options:
      - text: 'The expansion assumes that the electrons stay in their ground state.'
      - text: 'The expansion is exact.'
        correct: true
      - text: 'The coefficients $\chi_\alpha(\{\vb R\})$ are nuclear wave functions, one for each electronic state.'
        correct: true
      - text: 'Acting with $T_n$ on the product $\chi_\alpha\phi_\alpha$ also differentiates $\phi_\alpha$, which couples different electronic states.'
        correct: true
    explain: 'Sec. 2.2.2. The sum runs over all electronic states $\alpha$. Acting with $\nabla_I^2$ on $\chi_\alpha\phi_\alpha$ and projecting onto $\phi_\beta$ gives Eq. (2.12), with the nonadiabatic couplings $\vb d^I_{\beta\alpha}$ and $D^I_{\beta\alpha}$ of Eq. (2.13).'
  - q: 'What is the status of the nuclear Schrödinger equation (2.14) with the nonadiabatic couplings $\vb d^I_{\beta\alpha}$ and $D^I_{\beta\alpha}$?'
    options:
      - text: 'It is exact: a set of coupled equations for the nuclear wave functions $\chi_\beta$, one for each electronic state.'
        correct: true
      - text: 'It is the adiabatic approximation, valid to order $m/M$.'
      - text: 'It is the harmonic approximation of the nuclear motion.'
      - text: 'It holds only for insulators.'
    explain: 'Sec. 2.2.2. No approximation has been made up to Eq. (2.14). The adiabatic approximation, Eq. (2.16), follows only when the nonadiabatic couplings are neglected (Sec. 2.2.3).'
  - q: 'In the Born-Oppenheimer hierarchy of Sec. 2.2.4, with $\kappa = (m/M)^{1/4}$, which orders of magnitude are correct?'
    options:
      - text: 'Vibrational energies $\hbar\omega$ are of order $\kappa^2 E_h$.'
        correct: true
      - text: 'The nonadiabatic term $(\hbar^2/M)\,\vb d\cdot\nabla\chi$ is of order $\kappa^3 E_h$, because the nuclear wave function varies on the scale of the zero-point amplitude $u_0 \sim \kappa a_0$.'
        correct: true
      - text: 'The nonadiabatic term $(\hbar^2/M)\,D\,\chi$ is of order $\kappa E_h$, the largest correction, because it contains the second derivative of $\phi_\alpha$.'
      - text: 'Vibrational energies are of order $(m/M)\,E_h$, because the nuclear kinetic energy carries the prefactor $m/M$.'
    explain: 'Sec. 2.2.4, Eqs. (2.17) and (2.18). The curvature of $\varepsilon_\beta$ at its minimum is $K \sim E_h/a_0^2$, so $\hbar\omega \sim \hbar\sqrt{K/M} \sim \sqrt{m/M}\,E_h = \kappa^2 E_h$. The electronic wave functions vary on the scale $a_0$, so $\abs{\vb d^I} \sim 1/a_0$ and $\abs{D^I} \sim 1/a_0^2$, while $\abs{\nabla_I\chi} \sim \chi/u_0$. With the prefactor $\hbar^2/M$ this gives $\kappa^3 E_h$ for the $\vb d$ term and $\kappa^4 E_h$ for the $D$ term.'
  - q: 'By which factor are the nonadiabatic couplings at least suppressed relative to the vibrational energies?'
    options:
      - text: '$m/M\sim10^{-3}$ to $10^{-6}$'
      - text: '$(m/M)^{1/2}\sim10^{-2}$'
      - text: '$(m/M)^{3/4}$'
      - text: '$(m/M)^{1/4}\sim10^{-1}$'
        correct: true
    explain: 'Sec. 2.2.4, Eq. (2.17): the vibrational energies are of order $\kappa^2 E_h$, the nonadiabatic terms of order $\kappa^3 E_h$ and $\kappa^4 E_h$, so they are smaller by at least one power of $\kappa = (m/M)^{1/4}$, about $0.15$ for hydrogen and $0.04$ for the heaviest nuclei. Small enough to make the adiabatic approximation a good starting point, but not so small that corrections can always be ignored.'
  - q: 'The estimate of the nonadiabatic couplings rests on an energy denominator. What happens in a metal?'
    options:
      - text: 'The off-diagonal Hellmann-Feynman relation puts $\varepsilon_\alpha - \varepsilon_\beta$ in the denominator of $\vb d^I_{\beta\alpha}$, so a gapless spectrum spoils the term-by-term estimate.'
        correct: true
      - text: 'The adiabatic decoupling breaks down completely, and the Born-Oppenheimer approximation cannot be used for metals.'
      - text: 'The decoupling survives because only particle-hole excitations within a shell of width $\hbar\omega$ around the Fermi surface contribute, a phase space of order $\sqrt{m/M}$.'
        correct: true
      - text: 'In a metal the nonadiabatic couplings vanish exactly, because the electrons screen the nuclei.'
    explain: 'Sec. 2.2.4, second caveat, and Eq. (2.15). In an insulator the gap $\Delta$ guarantees a finite level spacing. In a metal the decoupling is rescued by phase space: this is the content of the Migdal theorem.'
  - q: 'Which statements about pair potentials for the effective nuclear interaction are correct?'
    options:
      - text: 'The Born-Oppenheimer potential $\varepsilon_0(\{\vb R\})$ is exactly a sum of pair potentials, because the bare Coulomb interaction is pairwise.'
      - text: 'The Lennard-Jones potential vanishes at $r = \sigma$ and has its minimum $-\varepsilon$ at $r_0 = 2^{1/6}\sigma$.'
        correct: true
      - text: 'The $1/r^6$ attraction of the van der Waals bond comes from correlated fluctuating dipoles on neighbouring atoms.'
        correct: true
      - text: 'The $1/r^{12}$ repulsion of the Lennard-Jones potential is derived exactly from the Pauli principle.'
    explain: 'Secs. 2.3 and 2.3.1. The effective potential is a genuine $N$-body object (bond angles, screening, the Axilrod-Teller correction), and Eq. (2.20) truncates its expansion after the two-body term. The $r^{-12}$ repulsion is a heuristic model.'
  - q: 'Which statements about the ionic bond and the Madelung constant are correct?'
    options:
      - text: 'The Madelung sum converges only conditionally: its value depends on the order in which the terms are included.'
        correct: true
      - text: 'The Born-Mayer repulsion must be summed over the whole lattice, like the Coulomb term.'
      - text: 'The Madelung constant depends only on the crystal structure, e.g. $\alpha\approx1.748$ for NaCl.'
        correct: true
      - text: 'The Ewald summation splits each $1/r$ into a short-range part summed in real space and a smooth long-range part summed in reciprocal space.'
        correct: true
    explain: 'Sec. 2.3.2. The short-range repulsion matters only for nearest neighbours, Eq. (2.25). The long-range Coulomb sum over the entire lattice gives the Madelung constant, Eq. (2.26). With the minus sign in its definition and the distances measured in units of the nearest-neighbour distance $a$, it is positive, $\alpha\approx1.748$ for NaCl ($3.495$ in units of the conventional cubic lattice constant $2a$).'
  - q: 'All pair potentials of Sec. 2.3 are expanded to second order around their minimum, $v(r)\approx V_0 + \frac K2 (r-r_0)^2$. Which statement is correct?'
    options:
      - text: 'The expansion is exact for the Morse potential.'
      - text: 'The force constant is $K = v''''(r_0)$, and the expansion becomes the spring model, the starting point for phonons.'
        correct: true
      - text: 'The expansion is good at high temperatures, where the nuclei explore the whole well.'
      - text: 'Going to fourth order in the displacements needs no further corrections to the Born-Oppenheimer approximation.'
    explain: 'Sec. 2.3.4, Eq. (2.28), and the first caveat of Sec. 2.2.4. The expansion holds for small oscillations at low temperatures. Cubic and quartic terms are of order $\kappa^3 E_h$ and $\kappa^4 E_h$, the same orders as the nonadiabatic couplings, so beyond the harmonic order these couplings must be included for consistency.'
---
Test your understanding of the Born-Oppenheimer approximation and of the heuristic models for the chemical bond.
