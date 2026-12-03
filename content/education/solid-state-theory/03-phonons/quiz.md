---
title: "Self-assessment: Lattice Vibrations and Phonons"
description: "Multiple-choice questions on Chapter 3."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'A three-dimensional crystal has $N$ unit cells with $N_{\text{at}}$ atoms each. After the plane-wave ansatz, which matrix has to be diagonalised for each allowed wavevector $\vb q$?'
    options:
      - text: 'The $3N N_{\text{at}} \times 3N N_{\text{at}}$ force-constant matrix of the whole crystal'
      - text: 'An $N \times N$ matrix that couples the unit cells'
      - text: 'The $3N_{\text{at}} \times 3N_{\text{at}}$ dynamical matrix $D_{\mu\alpha,\,\mu''\alpha''}(\vb q)$'
        correct: true
      - text: 'A $3 \times 3$ matrix, whatever the number of atoms in the basis'
    explain: 'Translational invariance, Eq. (3.5), lets the force constants depend only on $\vb R_n - \vb R_{n''}$. The plane-wave ansatz then reduces the problem to the eigenvalue problem (3.9) of size $d \cdot N_{\text{at}} \times d \cdot N_{\text{at}}$ (Sec. 3.1.5). Only for one atom per unit cell is this a $3\times 3$ matrix.'
  - q: 'How many acoustic and how many optical branches does a three-dimensional crystal with $N_{\text{at}} = 2$ atoms per unit cell have?'
    options:
      - text: '1 acoustic and 5 optical branches'
      - text: '3 acoustic and 3 optical branches'
        correct: true
      - text: '2 acoustic and 4 optical branches'
      - text: '6 acoustic and no optical branches'
    explain: 'There are $d \cdot N_{\text{at}} = 6$ branches in total. Exactly $d = 3$ of them vanish linearly at $\vb q \to \vb 0$ (acoustic), the remaining $d\,(N_{\text{at}} - 1) = 3$ have $\omega_j(\vb 0) > 0$ (optical), Sec. 3.1.7.'
  - q: 'Which statements about Born-von Kármán boundary conditions are correct?'
    options:
      - text: 'The allowed wavevectors depend on the masses of the atoms.'
      - text: 'There are exactly $N = N_1 N_2 N_3$ distinct allowed wavevectors in the first Brillouin zone.'
        correct: true
      - text: 'They describe the surface of a finite crystal more accurately than open boundaries do.'
      - text: 'Together with the $d \cdot N_{\text{at}}$ branches they give as many normal modes as the crystal has mechanical degrees of freedom.'
        correct: true
    explain: 'Periodicity with the system size gives $\vb q = \sum_\alpha (n_\alpha/N_\alpha)\,\vb b_\alpha$ with $n_\alpha = 0,\ldots,N_\alpha - 1$, Eq. (3.16). This fixes $N$ values that depend only on the lattice, and $d \cdot N_{\text{at}} \cdot N$ normal modes in total (Sec. 3.2.2). The point of the construction is to eliminate surface effects, not to describe them (Sec. 3.2.1).'
  - q: 'Why does every crystal have $d$ branches with $\omega_j(\vb 0) = 0$?'
    options:
      - text: 'Because the Born-von Kármán boundary conditions remove the zero-point motion.'
      - text: 'Because all atoms of the basis have the same mass.'
      - text: 'Because phonons obey Bose-Einstein statistics.'
      - text: 'Because of the equilibrium sum rule: a rigid translation of the whole crystal produces no restoring force.'
        correct: true
    explain: 'At $\vb q = \vb 0$ the $d$ displacement patterns in which all atoms move in the same direction with the same amplitude, $w^{(\beta)}_{\mu\alpha} = \sqrt{M_\mu}\,\delta_{\alpha\beta}$, are eigenvectors of $D(\vb 0)$ with eigenvalue zero by the sum rule, Eq. (3.12) (Sec. 3.1.7). At a stable equilibrium the term linear in $\vb q$ cannot shift $\omega_j^2$, so these branches start as $\omega_j^2 \propto q^2$, that is $\omega_j \propto \abs{\vb q}$, Eq. (3.13).'
  - q: 'How does the amplitude of mode $(j,\vb q)$ in the displacement field operator $\hat{\vb u}_{n\mu}$, Eq. (3.28), depend on the frequency?'
    options:
      - text: '$\sqrt{\hbar/(2NM_\mu\,\omega_j(\vb q))}$, so it diverges for acoustic modes at $\vb q \to \vb 0$'
        correct: true
      - text: '$\sqrt{\hbar\,\omega_j(\vb q)/(2NM_\mu)}$, so it vanishes for acoustic modes at $\vb q \to \vb 0$'
      - text: '$\sqrt{\hbar/(2NM_\mu)}$, independent of the frequency'
      - text: '$\hbar/(2NM_\mu\,\omega_j(\vb q))$, without a square root'
    explain: 'Quantising the mode amplitudes gives $\hat Q_j(\vb q) = \sqrt{\hbar/(2\omega_j(\vb q))}\,(b_{j,\vb q} + b_{j,-\vb q}^\dagger)$, Eq. (3.27), and the normal-mode expansion (3.20) contributes $1/\sqrt{NM_\mu}$. Sec. 3.3.3 discusses the infrared divergence for acoustic phonons and the cutoff $\abs{\vb q_{\min}} \sim 2\pi/L$ of a finite crystal.'
  - q: 'Which statements about the specific heat of phonons are correct?'
    options:
      - text: 'At low temperatures $C_V \propto T^3$, produced by the acoustic phonons with linear dispersion.'
        correct: true
      - text: 'Only the Debye model reaches the Dulong-Petit value at high temperatures.'
      - text: 'The Einstein model gives an exponential freeze-out of $C_V$ at low temperatures, because its spectrum has a gap $\hbar\omega_0$.'
        correct: true
      - text: 'The Einstein model reproduces the $T^3$ law if $\omega_0$ is chosen small enough.'
    explain: 'The $T^3$ law follows from the linear acoustic dispersion, Eq. (3.56). For $T \ll \Theta_E$ the Einstein specific heat (3.60) decays as $C_V \propto (\Theta_E/T)^2 e^{-\Theta_E/T}$ for any $\omega_0 > 0$ and misses the $T^3$ law (Sec. 3.6.5). At high temperatures the shape of the spectrum is irrelevant and both models reduce to Dulong-Petit (Secs. 3.6.2, 3.6.4 and 3.6.5).'
  - q: 'What is the Debye temperature $\Theta_D$?'
    options:
      - text: '$\hbar\omega_0/k_B$, with the frequency $\omega_0$ shared by all modes'
      - text: '$\hbar\bar c_s q_D/k_B$, with the radius $q_D = (6\pi^2 N/V)^{1/3}$ of a sphere that holds $N$ wavevectors'
        correct: true
      - text: 'The temperature above which $C_V$ grows as $T^3$'
      - text: '$\hbar\bar c_s\pi/(a k_B)$, with $\pi/a$ the boundary of the first Brillouin zone along a cubic axis'
    explain: 'The Debye model replaces the Brillouin zone by a sphere of radius $q_D$ that holds $N$ wavevectors and defines $\Theta_D = \hbar\omega_D/k_B$ with the Debye frequency $\omega_D = \bar c_s q_D$, Eq. (3.46) (Sec. 3.5). The Einstein temperature $\Theta_E$, Eq. (3.47), is $\hbar\omega_0/k_B$ with one frequency for all modes. The $T^3$ law holds for $T \ll \Theta_D$, not above (Sec. 3.6.4).'
  - q: 'Face-centred cubic lattice with nearest-neighbour central springs $k$. Which statements about the branches along $\Gamma \to X$, $\vb q = (q,0,0)$, are correct?'
    options:
      - text: 'The dynamical matrix is diagonal along this direction, and the two transverse branches are degenerate.'
        correct: true
      - text: 'The transverse branches vanish, $\omega_T = 0$, because central springs cannot transmit shear.'
      - text: 'At $X$ the maximum frequencies are $\sqrt{8k/M}$ (longitudinal) and $2\sqrt{k/M}$ (transverse), so $\omega_L/\omega_T = \sqrt2$.'
        correct: true
      - text: 'The longitudinal branch stays linear in $q$ all the way to $X$.'
    explain: 'Along $(q,0,0)$ the off-diagonal elements (3.39) vanish, and Eqs. (3.40) and (3.41) give $\omega_L^2 = (8k/M)\sin^2(qa/4)$ and the doubly degenerate $\omega_T^2 = (4k/M)\sin^2(qa/4)$, linear only near $\Gamma$ (Sec. 3.4.1, Fig. 3.5). The transverse branches are finite because the fcc bonds are not parallel to the cubic axes. Nearest-neighbour springs along the axes of a simple cubic lattice would give $\omega_T = 0$.'
  - q: 'What does the phonon density of states look like near a saddle point of the dispersion in two dimensions?'
    options:
      - text: 'An inverse-square-root divergence'
      - text: 'A kink of square-root form, without divergence'
      - text: 'A step'
      - text: 'A logarithmic divergence'
        correct: true
    explain: 'The integrand of the surface integral (3.44) diverges where $\nabla_{\vb q}\omega_j = 0$. In $d = 2$ a saddle point gives $n(\omega) \propto -\ln\abs{\omega - \omega_c}$, while the inverse square root belongs to $d = 1$, the kink to the saddle points $M_1$ and $M_2$ in $d = 3$ and the step to minima and maxima in $d = 2$ (Sec. 3.5). Fig. 3.6 shows the change of topology of the iso-frequency contours at the saddle.'
  - q: 'Which statements about three-phonon processes are correct?'
    options:
      - text: 'Normal processes alone give a finite thermal conductivity, because they redistribute energy among the modes.'
      - text: 'Normal processes conserve the total crystal momentum of the phonons and do not relax a heat current.'
        correct: true
      - text: 'In an Umklapp process the crystal momentum $\hbar\vb G$ is transferred to the lattice as a whole.'
        correct: true
      - text: 'A continuous elastic medium has Umklapp processes as well.'
    explain: 'Crystal momentum is conserved modulo a reciprocal lattice vector, Eq. (3.66). Normal processes ($\vb G = \vb 0$) preserve the drift momentum, so they alone would still give $\kappa = \infty$. Umklapp processes change it by $-\hbar\vb G$ and give a finite $\kappa$. They require a finite Brillouin zone, which a continuous medium lacks (Sec. 3.7.3).'
  - q: 'Monatomic chain with lattice constant $a$. Two phonons with $q_1 = 0.9\,\pi/a$ and $q_2 = 0.5\,\pi/a$ merge into one. Which process is it?'
    options:
      - text: 'An Umklapp process with $q_3 = -0.6\,\pi/a$ and $G = 2\pi/a$'
        correct: true
      - text: 'A Normal process with $q_3 = 1.4\,\pi/a$ and $G = 0$'
      - text: 'An Umklapp process with $q_3 = 0.6\,\pi/a$ and $G = 2\pi/a$'
      - text: 'It is forbidden, because $q_1 + q_2$ lies outside the first Brillouin zone.'
    explain: 'The sum $1.4\,\pi/a$ lies outside the zone $[-\pi/a,\pi/a]$, so $q_1 + q_2 = q_3 + G$, Eq. (3.68), needs $G = 2\pi/a$ to map it back: $q_3 = 1.4\,\pi/a - 2\pi/a = -0.6\,\pi/a$ (Sec. 3.7.3). On the lattice sites, $1.4\,\pi/a$ and $-0.6\,\pi/a$ give the same wave $e^{iqna}$, but only the latter lies in the first Brillouin zone.'
  - q: 'How does the thermal conductivity $\kappa$ of a pure insulating crystal depend on temperature?'
    options:
      - text: '$\kappa \propto T^3$ for $T \gg \Theta_D$ and $\kappa \propto 1/T$ for $T \ll \Theta_D$'
      - text: '$\kappa$ is constant above $\Theta_D$, because $C_V$ is constant there'
      - text: '$\kappa \propto 1/T$ for $T \gg \Theta_D$, a steep rise $\kappa \propto e^{\Theta_D/bT}$ on cooling below $\Theta_D$, and a decrease as $T^3$ at the lowest temperatures'
        correct: true
      - text: '$\kappa$ grows monotonically with temperature, because more phonons carry heat'
    explain: 'At high temperatures the number of phonons that scatter grows as $T$, so $\ell \propto 1/T$ with constant $C_V$ and $v$, Eq. (3.70). At low temperatures Umklapp processes freeze out exponentially, Eq. (3.71), until boundary scattering takes over and $\kappa$ follows the heat capacity (Sec. 3.7.4). This gives the thermal conductivity peak.'
---
