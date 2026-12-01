---
title: "Self-assessment: Separation of Lattice and Electron Dynamics"
description: "Multiple-choice questions on Chapter 2."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'The Hamiltonian of a solid is rewritten in atomic units, Eq. (2.8). Which physical inputs survive in the dimensionless form?'
    options:
      - text: 'The nuclear charge numbers $\{Z_k\}$'
        correct: true
      - text: 'The lattice constant of the crystal'
      - text: 'The mass ratios $\{m/M_k\}$'
        correct: true
      - text: 'The elementary charge $e$ and Planck''s constant $\hbar$ as separate parameters'
    explain: 'Sec. 2.1.1. Lengths are measured in Bohr radii $a_0 = \hbar^2/(me^2)$ and energies in hartree $E_0 = e^2/a_0$, which absorbs $e$, $\hbar$ and $m$. Nuclear positions are dynamical variables, so no lattice constant enters the Hamiltonian.'
  - q: 'Why is the nuclear kinetic energy $T_K$ the natural small piece of the Hamiltonian?'
    options:
      - text: 'The nuclei are far apart, so all Coulomb terms that involve nuclei are weak.'
      - text: 'The nuclear charges are much smaller than the total electronic charge.'
      - text: 'In atomic units it carries the prefactor $m/M_k \sim 10^{-3}$ to $10^{-5}$, while all Coulomb terms and the electronic kinetic energy are of order unity.'
        correct: true
      - text: 'Nuclei obey classical mechanics, so their kinetic energy does not enter the Schrödinger equation.'
    explain: 'Sec. 2.1.1, Eqs. (2.8) and (2.9). Even for the lightest nucleus, the proton, $M_k/m \approx 1836$, i.e. $m/M_k \approx 5\times10^{-4}$. Charge neutrality, Eq. (2.1), makes the nuclear and the electronic charge equal.'
  - q: 'Electrons and nuclei carry charges of the same order and feel Coulomb forces of similar size. What follows for their motion?'
    options:
      - text: 'They move with similar velocities, so neither can be treated as static.'
      - text: 'Their accelerations differ by the mass ratio. The electrons relax to the instantaneous ground state of the potential of the slowly moving nuclei.'
        correct: true
      - text: 'The electrons are static and the nuclei move around them.'
      - text: 'Their kinetic energies are equal by the virial theorem.'
    explain: 'Sec. 2.1.2, Eq. (2.10), the picture of dogs (nuclei) and fleas (electrons). This is the adiabatic decoupling that Sec. 2.2 formalises.'
  - q: 'Which statements about the electronic problem at fixed nuclei, $H_0\,\phi_\alpha(\{\vb r\};\{\vb R\}) = \varepsilon_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\})$, are correct?'
    options:
      - text: 'The nuclear positions $\{\vb R\}$ enter only as parameters, because $H_0$ contains no derivatives with respect to them.'
        correct: true
      - text: 'For each fixed $\{\vb R\}$ the eigenfunctions $\phi_\alpha$ form a complete orthonormal system on the electronic Hilbert space.'
        correct: true
      - text: 'It is an effective single-particle problem, since the nuclei are frozen.'
      - text: 'Its eigenvalues $\varepsilon_\alpha$ do not depend on the nuclear configuration.'
    explain: 'Secs. 2.2 and 2.2.1, Eqs. (2.11) to (2.14). Equation (2.13) is still an interacting many-electron problem, and a different nuclear configuration gives a different electronic problem with different eigenenergies.'
  - q: 'The full wavefunction is expanded as $\psi(\{\vb r\},\{\vb R\}) = \sum_\alpha \chi_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\})$, Eq. (2.16). Which statements are correct?'
    options:
      - text: 'The expansion assumes that the electrons stay in their ground state.'
      - text: 'The expansion is exact at this stage.'
        correct: true
      - text: 'The coefficients $\chi_\alpha(\{\vb R\})$ play the role of nuclear wavefunctions, one for each electronic channel.'
        correct: true
      - text: 'Acting with $T_K$ on the product $\chi_\alpha\phi_\alpha$ also differentiates $\phi_\alpha$, which couples different electronic channels.'
        correct: true
    explain: 'Secs. 2.2.2 and 2.2.3. The sum runs over all electronic channels $\alpha$. The product rule, Eq. (2.20), produces the non-adiabatic coupling $A_{\beta\alpha}$ of Eq. (2.22).'
  - q: 'What is the status of the nuclear Schrödinger equation (2.21) with the coupling operator $A_{\beta\alpha}$?'
    options:
      - text: 'It is exact: a set of coupled differential equations for the nuclear wavefunctions $\chi_\beta$, one for each electronic channel.'
        correct: true
      - text: 'It is the adiabatic approximation, valid to order $m/M$.'
      - text: 'It is the harmonic approximation of the nuclear motion.'
      - text: 'It holds only for insulators.'
    explain: 'Sec. 2.2.3. No approximation has been made up to Eq. (2.21). The adiabatic approximation, Eq. (2.23), follows only when $A_{\beta\alpha}$ is neglected (Sec. 2.2.4).'
  - q: 'In the scaling estimate of Sec. 2.2.5, how do the terms of the nuclear equation (2.21) scale with the mass ratio $m/M$?'
    options:
      - text: 'The leading terms $T_K$ and $\varepsilon_\beta$ scale as $(m/M)\,E_{\mathrm{el}}$, the non-adiabatic coupling as $(m/M)^{1/2}\,E_{\mathrm{el}}$.'
      - text: 'The leading terms scale as $(m/M)^{1/2}\,E_{\mathrm{el}}$, the more dangerous Term 2 of $A_{\beta\alpha}$ as $(m/M)^{3/4}\,E_{\mathrm{el}}$, and Term 1 as $(m/M)\,E_{\mathrm{el}}$.'
        correct: true
      - text: 'All terms scale as $(m/M)^{1/2}\,E_{\mathrm{el}}$, so the adiabatic approximation has no small parameter.'
      - text: 'Term 1 of $A_{\beta\alpha}$ is the largest, because it contains the second derivative $\nabla^2_{\vb R_k}\phi_\alpha$.'
    explain: 'Sec. 2.2.5, Eqs. (2.24) to (2.26). The phonon energy is $E_{\mathrm{nuc}}\sim\hbar\omega\sim(m/M)^{1/2}E_{\mathrm{el}}$. In Term 2 only one of the two nuclear gradients can be traded for an electronic one, the other acts on $\chi_\alpha$ and gives a nuclear momentum $\sim\sqrt{M E_{\mathrm{nuc}}}$. The leading term $\varepsilon_\beta$ means its variation around the minimum: its value at the minimum is of order $E_{\mathrm{el}}$, but it only shifts the energy.'
  - q: 'By which factor is the non-adiabatic coupling suppressed relative to the leading terms of the nuclear equation?'
    options:
      - text: '$m/M\sim10^{-3}$ to $10^{-5}$'
      - text: '$(m/M)^{1/2}\sim10^{-2}$'
      - text: '$(m/M)^{3/4}$'
      - text: '$(m/M)^{1/4}\sim10^{-1}$'
        correct: true
    explain: 'Sec. 2.2.5, Eq. (2.27): the ratio $(m/M)^{3/4}/(m/M)^{1/2}$, about $0.15$ for hydrogen and $0.04$ for the heaviest nuclei. Small enough to be encouraging, but not overwhelmingly small: the Born-Oppenheimer approximation is a good starting point, not an exact result.'
  - q: 'The scaling estimate rests on an energy denominator. What happens in a metal?'
    options:
      - text: 'The off-diagonal Hellmann-Feynman identity puts $\varepsilon_\alpha - \varepsilon_\beta$ in the denominator of $\langle\phi_\beta|\nabla_{\vb R_k}\phi_\alpha\rangle$, so a gapless spectrum spoils the term-by-term bound.'
        correct: true
      - text: 'The adiabatic decoupling breaks down completely, and the Born-Oppenheimer approximation cannot be used for metals.'
      - text: 'The decoupling survives because only particle-hole excitations within a shell of width $\hbar\omega$ around the Fermi surface contribute, a phase space of order $\sqrt{m/M}$.'
        correct: true
      - text: 'In a metal the non-adiabatic coupling vanishes exactly, because the electrons screen the nuclei.'
    explain: 'Sec. 2.2.5, second caveat. In an insulator the gap $\Delta$ guarantees a finite level spacing. In a metal the bound is rescued by phase space: this is the content of the Migdal theorem.'
  - q: 'Which statements about pair potentials for the effective nuclear interaction are correct?'
    options:
      - text: 'The Born-Oppenheimer potential $\varepsilon_0(\{\vb R\})$ is exactly a sum of pair potentials, because the bare Coulomb interaction is pairwise.'
      - text: 'The Lennard-Jones potential vanishes at $r = \sigma$ and has its minimum $-\varepsilon$ at $r_0 = 2^{1/6}\sigma$.'
        correct: true
      - text: 'The $1/r^6$ attraction of the van der Waals bond comes from correlated fluctuating dipoles on neighbouring atoms.'
        correct: true
      - text: 'The $1/r^{12}$ repulsion of the Lennard-Jones potential is derived exactly from the Pauli principle.'
    explain: 'Secs. 2.3 and 2.3.1. The effective potential is a genuine $N$-body object (bond angles, screening, the Axilrod-Teller correction), and Eq. (2.29) truncates its expansion after the two-body term. The $r^{-12}$ repulsion is a heuristic model.'
  - q: 'Which statements about the ionic bond and the Madelung constant are correct?'
    options:
      - text: 'The Madelung sum converges only conditionally: its value depends on the order in which the terms are included.'
        correct: true
      - text: 'The Born-Mayer repulsion must be summed over the whole lattice, like the Coulomb term.'
      - text: 'The Madelung constant depends only on the crystal structure, e.g. $\alpha\approx1.748$ for NaCl.'
        correct: true
      - text: 'The Ewald summation splits each $1/r$ into a short-range part summed in real space and a smooth long-range part summed in reciprocal space.'
        correct: true
    explain: 'Sec. 2.3.2. The short-range repulsion matters only for nearest neighbours, Eq. (2.34). The long-range Coulomb sum over the entire lattice gives the Madelung constant, Eq. (2.35). With the minus sign in its definition and the distances measured in units of the nearest-neighbour distance $a$, it is positive, $\alpha\approx1.748$ for NaCl ($3.495$ in units of the conventional cubic lattice constant $2a$).'
  - q: 'All pair potentials of Sec. 2.3 are expanded to second order around their minimum, $v(r)\approx V_0 + \frac K2 (r-r_0)^2$. Which statement is correct?'
    options:
      - text: 'The expansion is exact for the Morse potential.'
      - text: 'The force constant is $K = v''''(r_0)$, and the expansion becomes the spring model, the starting point for phonons.'
        correct: true
      - text: 'The expansion is good at high temperatures, where the nuclei explore the whole well.'
      - text: 'Going to fourth order in the displacements needs no further corrections to the Born-Oppenheimer approximation.'
    explain: 'Sec. 2.3.4, Eq. (2.37), and the first caveat of Sec. 2.2.5. The expansion holds for small oscillations at low temperatures. Beyond the harmonic order, non-adiabatic corrections must be included for consistency.'
---
Test your understanding of the Born-Oppenheimer approximation and of the heuristic models for the chemical bond.
