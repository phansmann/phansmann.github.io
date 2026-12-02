---
title: "Self-assessment: Electron-electron Interaction"
description: "Multiple-choice questions on Chapter 5."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'Hubbard dimer with the normal order $\{1\!\uparrow, 1\!\downarrow, 2\!\uparrow, 2\!\downarrow\}$. What is $c^\dagger_{2\uparrow}c^\dagger_{1\uparrow}\ket{0}$?'
    options:
      - text: '$-\ket{\uparrow,\uparrow}$'
        correct: true
      - text: '$+\ket{\uparrow,\uparrow}$'
      - text: 'Zero, because both electrons have spin up'
      - text: '$\ket{\uparrow\downarrow,-}$'
    explain: 'The state $\ket{\uparrow,\uparrow} = \ket{1,0,1,0}$ is defined by the creation operators in normal order, $c^\dagger_{1\uparrow}c^\dagger_{2\uparrow}\ket{0}$. Exchanging the two creation operators gives one minus sign, Eq. (5.55) in Sec. 5.4.1. Equivalently, by Eq. (5.14) the operator $c^\dagger_{2\uparrow}$ acting on $\ket{1,0,0,0}$ finds $S = 1$ occupied state before $2\!\uparrow$. The two electrons sit on different sites, so the Pauli principle does not forbid the state.'
  - q: 'Which statements about the fermionic creation and annihilation operators of Sec. 5.2.5 are correct?'
    options:
      - text: '$\acomm{c_\alpha}{c^\dagger_\beta} = \delta_{\alpha\beta}$'
        correct: true
      - text: '$(c^\dagger_\lambda)^2 = 0$'
        correct: true
      - text: '$c_\lambda\ket{0} = \ket{0}$'
      - text: 'The exponent $S_\lambda$ in the sign $(-1)^{S_\lambda}$ counts the occupied states that follow $\lambda$ in the normal order.'
    explain: 'The algebra Eq. (5.20) contains the mixed anticommutator. The prefactor $(1 - n_\lambda)$ in Eq. (5.14) makes a second creation in the same state vanish (Pauli principle). Annihilating in the empty state gives zero, not the vacuum, because of the factor $n_\lambda$ in Eq. (5.19). $S_\lambda$ counts the occupied states that precede $\lambda$ (Sec. 5.2.5).'
  - q: 'Which statements about the second-quantised Coulomb interaction, Eq. (5.45) and Eq. (5.46), are correct?'
    options:
      - text: 'The total momentum of the two scattering electrons is conserved.'
        correct: true
      - text: 'Each electron keeps its spin.'
        correct: true
      - text: 'Each electron keeps its momentum.'
      - text: '$\tilde U(\vb q)$ is a Fourier coefficient that already contains the factor $1/V$.'
    explain: 'Two electrons with momenta $\vb p$ and $\vb p''$ are scattered into $\vb p + \vb q$ and $\vb p'' - \vb q$, so only the total momentum is conserved. In Eq. (5.46) the operators $c^\dagger_{\vb p+\vb q,\sigma}$ and $c_{\vb p,\sigma}$ carry the same spin $\sigma$, likewise for $\sigma''$. $\tilde U(\vb q) = 4\pi e^2/\vb q^2$ is the Fourier transform without a factor $1/V$, which is written explicitly in the Hamiltonian (Sec. 5.2.8 and Sec. 5.3.1).'
  - q: 'Hubbard dimer with two electrons, $\varepsilon = 0$ and $U \gg t$. Which state is the ground state, and how far below the next level does it lie?'
    options:
      - text: 'The singlet with one electron per site, $E \approx -4t^2/U$, which lies $4t^2/U$ below the triplet.'
        correct: true
      - text: 'The triplet, $E = 0$, which lies $4t^2/U$ below the singlet.'
      - text: 'The singlet, $E \approx -2t$, which lies $2t$ below the triplet.'
      - text: 'The state $\tfrac{1}{\sqrt2}\bigl(\ket{\uparrow\downarrow,-} + \ket{-,\uparrow\downarrow}\bigr)$ with $E \approx -4t^2/U$.'
    explain: 'Expanding Eq. (5.74) for $U \gg t$ gives Eq. (5.77): the singlet lowers its energy by virtual hopping into the doubly occupied states, which the Pauli principle forbids for the triplet (Sec. 5.4.5, Fig. 5.9). The energy $-2t$ is the singlet at $U = 0$, Eq. (5.68). The combination of doubly occupied states lies near $U + 4t^2/U$.'
  - q: 'In Sec. 5.5.3 and Sec. 5.5.4 the Hartree-Fock Hamiltonian is obtained a second time, as the minimum of which quantity over which set of trial states?'
    options:
      - text: 'The functional $\Phi[\rho] = \Tr\bigl(\rho\,(H - \mu\hat N + k_BT\ln\rho)\bigr)$ over the statistical operators of non-interacting Hamiltonians $\sum_k \tilde\varepsilon_k\hat n_k$'
        correct: true
      - text: 'The same functional $\Phi[\rho]$ over all statistical operators'
      - text: 'The energy $\mel{\psi}{H}{\psi}$ over all single Slater determinants'
      - text: 'The energy functional $E\{n(\vb r)\}$ over all densities'
    explain: 'After the mean-field decoupling of Sec. 5.5.1, the variational route minimises the functional Eq. (5.85) over the statistical operators Eq. (5.88) of non-interacting Hamiltonians and recovers the Hartree-Fock Hamiltonian Eq. (5.81) (Sec. 5.5.3 and Sec. 5.5.4). Over all statistical operators the minimum is the exact $\rho_{\mathrm{GC}}$, Eq. (5.87), which is not tractable. Minimising $\mel{\psi}{H}{\psi}$ over single Slater determinants is the zero-temperature Ritz route, which the notes do not follow. $E\{n(\vb r)\}$ belongs to density functional theory (Sec. 5.8).'
  - q: 'Which statements about the Hartree-Fock Hamiltonian $H_{\mathrm{eff}}$, Eq. (5.81), are correct?'
    options:
      - text: 'Its eigenstates are single Slater determinants.'
        correct: true
      - text: 'It depends on occupations that have to be computed with its own eigenstates, so it must be solved self-consistently.'
        correct: true
      - text: 'The sum of its single-particle energies $\tilde\varepsilon_k$ over the occupied states is the Hartree-Fock energy $E^{\mathrm{HF}}$.'
      - text: 'It reproduces the singlet ground state of the Hubbard dimer for $U \gg t$.'
    explain: 'Both correct statements are the two essential properties listed after Eq. (5.81) in Sec. 5.5.1. The sum of the $\tilde\varepsilon_k$ double counts the interaction energy, Eq. (5.98) in Sec. 5.5.5. The singlet of the dimer is not a single Slater determinant and is therefore out of reach (Sec. 5.4.5).'
  - q: 'Which statements about the homogeneous electron gas in Hartree-Fock (Sec. 5.6) are correct?'
    options:
      - text: 'For a homogeneous, charge-neutral system the Hartree term cancels the potential of the positive background.'
        correct: true
      - text: 'The exchange potential is attractive, and only electrons of the same spin contribute to it.'
        correct: true
      - text: 'The slope of $\varepsilon_{\mathrm{HF}}(k)$ diverges at $k = k_F$, a consequence of the long range of the bare Coulomb interaction.'
        correct: true
      - text: 'The exchange energy is positive, because the Pauli principle forces electrons of equal spin into states of higher momentum.'
    explain: 'The cancellation $(*)$ is the jellium model (Sec. 5.6.1), although it subtracts two divergent terms at $\vb q = 0$ (Sec. 5.6.4). The exchange potential and the logarithmic singularity are discussed in Sec. 5.6.2. The exchange energy $-\tfrac{3e^2}{4\pi}k_F$ per electron, Eq. (5.109), is negative: the Pauli principle keeps electrons of equal spin apart and reduces their Coulomb repulsion (Sec. 5.6.3).'
  - q: 'In Thomas-Fermi theory, what is the potential of an external point charge $Q$ in the electron gas?'
    options:
      - text: '$\frac{Q}{r}\,e^{-k_{\mathrm{TF}}r}$'
        correct: true
      - text: '$Q\,\frac{\cos(2k_Fr)}{r^3}$ at large $r$'
      - text: '$\frac{Q}{\varepsilon\,r}$ with a constant dielectric constant $\varepsilon$'
      - text: '$\frac{Q}{r}$, because the static electron gas does not respond'
    explain: 'The Thomas-Fermi dielectric function $1 + k_{\mathrm{TF}}^2/q^2$, Eq. (5.115), turns $4\pi Q/q^2$ into $4\pi Q/(q^2 + k_{\mathrm{TF}}^2)$, whose transform is the Yukawa potential Eq. (5.116) (Example 5.3 in Sec. 5.7.3). The oscillating power law is the large-distance result of Lindhard theory, the Friedel oscillations of Sec. 5.7.5.'
  - q: 'Which statements about the static Lindhard susceptibility of the electron gas (Sec. 5.7.2 and Sec. 5.7.4) are correct?'
    options:
      - text: 'For $q \to 0$ it reduces to the Thomas-Fermi result.'
        correct: true
      - text: 'It is non-analytic at $q = 2k_F$.'
        correct: true
      - text: 'Potentials with wave numbers $q \gg 2k_F$ are screened almost perfectly.'
      - text: 'In one dimension it diverges at $q = 2k_F$.'
        correct: true
    explain: 'For $q \to 0$ the difference quotient in Eq. (5.114) becomes the derivative of the Fermi function, which gives $\chi^{\mathrm{TF}}$, Eq. (5.115) (Sec. 5.7.3). At $q = 2k_F$ the function $F$ is continuous but its slope diverges, because opposite points of the Fermi sphere can be connected at no energy cost. For $q \gg 2k_F$ one has $\varepsilon(q) \sim 1 + \text{const}/q^4$, so short wavelengths are only weakly screened. In one dimension the Fermi surface consists of the two points $\pm k_F$ and $\chi$ diverges (nesting remark of Sec. 5.7.4).'
  - q: 'What is the wavelength of the Friedel oscillations of the screened potential around a point charge?'
    options:
      - text: '$\pi/k_F$'
        correct: true
      - text: '$2\pi/k_F$'
      - text: '$1/k_{\mathrm{TF}}$'
      - text: '$\pi/(2k_F)$'
    explain: 'The asymptotic form Eq. (5.120) contains $\cos(2k_Fr)$, whose period is $2\pi/(2k_F) = \pi/k_F$, set by the diameter $2k_F$ of the Fermi sphere (Sec. 5.7.5). The screening length $1/k_{\mathrm{TF}}$ belongs to the exponential decay of Thomas-Fermi theory.'
  - q: 'Which statements about density functional theory (Sec. 5.8) are correct?'
    options:
      - text: 'The functional $F\{n\} = \min_{\psi\to n}\mel{\psi}{\hat T + \hat U}{\psi}$ of the constrained search is the same for every material.'
        correct: true
      - text: 'The Kohn-Sham eigenvalues $\varepsilon_i$ are, by construction, the excitation energies of the interacting system.'
      - text: 'In the local density approximation the exchange part of $\varepsilon_{\mathrm{xc}}(n)$ is proportional to $n^{1/3}$.'
        correct: true
      - text: 'The exchange-correlation functional also contains the difference between the true kinetic energy and the kinetic energy of the Kohn-Sham orbitals.'
        correct: true
    explain: 'The external potential enters only through $\int V n$, so the constrained search Eq. (5.123) leaves a functional $F\{n\}$ that does not depend on $V$ (Sec. 5.8.1). The Kohn-Sham $\varphi_i$ and $\varepsilon_i$ are auxiliary quantities without direct physical meaning, even though the $\varepsilon_i$ are routinely interpreted as a band structure (Sec. 5.8.3). With $n = k_F^3/(3\pi^2)$ the exchange energy per electron of Eq. (5.109) becomes $\varepsilon_{\mathrm x}(n) = -\tfrac{3e^2}{4\pi}(3\pi^2n)^{1/3}$, which enters Eq. (5.130) (Sec. 5.8.4). By its definition Eq. (5.126), $E_{\mathrm{xc}}$ contains exchange, all correlations and the difference between the true kinetic energy and $T_s$ (Sec. 5.8.2).'
---
Eleven questions on the central ideas of Chapter 5. Some have one correct answer, some several. Each explanation names the section to go back to.
