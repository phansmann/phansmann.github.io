---
title: "Self-assessment: Non-interacting Electrons"
description: "Multiple-choice questions on Chapter 4."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'Which operator form does the lattice translation $T_{\vb R}\,f(\vb r) = f(\vb r + \vb R)$ take?'
    options:
      - text: '$T_{\vb R} = e^{(i/\hbar)\,\vb R\cdot\hat{\vb p}}$ with $\hat{\vb p} = -i\hbar\nabla$'
        correct: true
      - text: '$T_{\vb R} = e^{-(i/\hbar)\,\vb R\cdot\hat{\vb p}}$ with $\hat{\vb p} = -i\hbar\nabla$'
      - text: '$T_{\vb R} = e^{i\vb k\cdot\vb R}$, a number for every lattice vector'
      - text: '$T_{\vb R} = \id + (i/\hbar)\,\vb R\cdot\hat{\vb p}$ exactly, for any lattice vector'
    explain: 'Sec. 4.1.1, Eq. (4.4). The Taylor series of $f(\vb r + \vb R)$ is $e^{\vb R\cdot\nabla}f(\vb r)$, and $\nabla = (i/\hbar)\hat{\vb p}$. The phase $e^{i\vb k\cdot\vb R}$ is the eigenvalue of $T_{\vb R}$ on a Bloch state, not the operator. The linear form holds only for an infinitesimal translation.'
  - q: 'Which statements hold for a Bloch state $\psi_{n\vb k}(\vb r) = e^{i\vb k\cdot\vb r}u_{n\vb k}(\vb r)/\sqrt V$ in a periodic potential?'
    options:
      - text: 'It is an eigenstate of every $T_{\vb R}$ with eigenvalue $e^{i\vb k\cdot\vb R}$.'
        correct: true
      - text: 'The density $|\psi_{n\vb k}(\vb r)|^2$ is lattice-periodic.'
        correct: true
      - text: 'It is an eigenstate of the momentum operator $\hat{\vb p}$ with eigenvalue $\hbar\vb k$.'
      - text: 'The wave function $\psi_{n\vb k}$ itself is lattice-periodic.'
    explain: 'Secs. 4.1.3 and 4.1.5. The Bloch condition (4.11) gives $\psi(\vb r + \vb R) = e^{i\vb k\cdot\vb R}\psi(\vb r)$, so only the density is periodic. The momentum operator gives $e^{i\vb k\cdot\vb r}(\hbar\vb k + \hat{\vb p})u_{n\vb k}/\sqrt V$, which equals $\hbar\vb k\,\psi_{n\vb k}$ only for constant $u_{n\vb k}$, that is for free electrons. $\hbar\vb k$ is a crystal momentum.'
  - q: 'A crystal of $N = N_1\cdots N_d$ unit cells has Born-von Kármán boundary conditions. Which statements about the lattice translations and the labels of the Bloch states are correct?'
    options:
      - text: 'The lattice translations form a finite abelian group of $N$ elements.'
        correct: true
      - text: 'The irreducible representations of this group are labelled by the $N$ allowed wave vectors $\vb k$ in the first Brillouin zone.'
        correct: true
      - text: 'The wave vectors $\vb k$ and $\vb k + \vb G$ label different irreducible representations.'
      - text: 'The band index $n$ plays the role of $m_l$: it labels the states inside one irreducible representation of the translation group.'
    explain: 'Secs. 4.1.2 and 4.1.3, and the insight in Sec. 4.1.7. The boundary conditions (4.7) make $T_{N_\alpha\vb a_\alpha}$ the identity. The phases $c(\vb R) = e^{i\vb k\cdot\vb R}$ of Eq. (4.9) do not change under $\vb k \to \vb k + \vb G$, and Eq. (4.10) leaves $N$ distinct values of $\vb k$ in the first Brillouin zone. The irreducible representations are one-dimensional, so $n$ is not a multiplet index: it counts the eigenstates of the Hamiltonian within one irreducible representation.'
  - q: 'Why does a single wave vector $\vb k$, without any internal index, suffice to label how the lattice translations act on a Bloch state?'
    options:
      - text: 'The translation group is abelian, so by Schur''s lemma its complex irreducible representations are one-dimensional: each $T_{\vb R}$ acts as a phase.'
        correct: true
      - text: 'The periodic potential is weak, so the eigenstates are close to plane waves.'
      - text: 'Time-reversal symmetry pairs $\vb k$ with $-\vb k$ and removes the internal index.'
      - text: 'The translation operators are unitary.'
    explain: 'Sec. 4.1.3 and the insight on abelian translations and non-abelian rotations in Sec. 4.1.7. The rotations are non-abelian, their irreducible representations have dimension $2l+1$, and two labels $(l, m_l)$ are needed.'
  - q: 'In the nearly-free-electron picture two free-electron bands $\vb G_0$ and $\vb G_1$ are degenerate at the zone boundary. What gap opens there to first order in the periodic potential?'
    options:
      - text: '$\Delta E = 2\,|V_{\vb G_0 - \vb G_1}|$'
        correct: true
      - text: '$\Delta E = |V_{\vb G_0 - \vb G_1}|$'
      - text: '$\Delta E = 2\,|V_{\vb G_0 - \vb G_1}|^2/\bar\varepsilon$'
      - text: 'No gap, the degeneracy persists to all orders.'
    explain: 'Sec. 4.2.3, Eqs. (4.28) and (4.29). The $2\times2$ problem (4.27) at the degeneracy point has the eigenvalues $\bar\varepsilon \pm |V_{\vb G_0 - \vb G_1}|$. Away from degeneracies the corrections are of second order, Eq. (4.26).'
  - q: 'One dimension, ions at $x = na$ with an attractive potential. At $k = \pi/a$ the states $e^{\pm i\pi x/a}$ mix into standing waves. Which one forms the lower edge of the gap?'
    options:
      - text: '$\psi_+ \propto \cos(\pi x/a)$, whose density is largest at the ions'
        correct: true
      - text: '$\psi_- \propto \sin(\pi x/a)$, whose density vanishes at the ions'
      - text: 'Both have the same energy, since $|e^{i\pi x/a}|^2 = |e^{-i\pi x/a}|^2$.'
      - text: 'The running wave $e^{i\pi x/a}$, since it carries current'
    explain: 'Sec. 4.2.4, insight on the opening of band gaps. The density of $\psi_+$ sits where the potential energy is low, $\psi_-$ has nodes there. Problem 4.2 works this out for a cosine potential.'
  - q: 'Which statements about the effective mass tensor are correct?'
    options:
      - text: 'At any $\vb k_0$, $1/m^*_{n,\alpha\beta}(\vb k_0) = \hbar^{-2}\,\partial^2\varepsilon_n/\partial k_\alpha\partial k_\beta$ at $\vb k_0$.'
        correct: true
      - text: 'Near the top of a band the effective mass is negative, and an empty state there behaves like a positively charged particle with positive mass $|m^*|$.'
        correct: true
      - text: 'The effective mass is always larger than the free-electron mass $m$.'
      - text: 'A Bloch wave packet moves with the velocity $\hbar\vb k/m$, as a free particle.'
    explain: 'Secs. 4.3.1 to 4.3.3. By Eq. (4.35) bands below band $n$ make it lighter and bands above make it heavier: the conduction band of InSb has $m^* \approx 0.014\,m$, and near the top of a valence band $1/m^*$ can be negative. The wave packet moves with the group velocity $\vb v_n = \hbar^{-1}\nabla_{\vb k}\varepsilon_n(\vb k)$, Eq. (4.37).'
  - q: 'Under which condition does $\varepsilon_n(\vb k) = \varepsilon_n(-\vb k)$ hold?'
    options:
      - text: 'Always for the Hamiltonian (4.1), as a consequence of time-reversal symmetry, even without inversion symmetry of the crystal'
        correct: true
      - text: 'Only if the crystal potential has inversion symmetry'
      - text: 'Only at the high-symmetry points of the Brillouin zone'
      - text: 'Only for bands built from $s$ orbitals'
    explain: 'Sec. 4.3.4, Eq. (4.40). Since $H$ is real, $\psi^*_{n\vb k}$ is an eigenfunction with the same energy, and it satisfies the Bloch condition (4.11) with $-\vb k$. Inversion symmetry gives the same relation independently, through Eq. (4.41).'
  - q: 'Which statements about the tight-binding construction are correct?'
    options:
      - text: 'Atomic orbitals on different sites are not orthogonal, so the Bloch sums lead to a generalised eigenvalue problem with the overlap matrix $S(\vb k)$.'
        correct: true
      - text: 'Wannier functions, the Fourier transforms of the Bloch states, are orthonormal and localised around the lattice sites.'
        correct: true
      - text: 'Neglecting the overlap, one $s$ orbital per site on a chain with transfer integral $\beta$ gives a cosine band of width $W = 4|\beta|$.'
        correct: true
      - text: 'The Wannier functions of a band are uniquely fixed by the band structure.'
    explain: 'Secs. 4.4.3 to 4.4.6. The Bloch states can be multiplied by a $\vb k$-dependent phase $e^{i\theta_n(\vb k)}$ without changing any observable, and this gauge freedom changes the Wannier functions. It is used to construct maximally localised Wannier functions. For $s$ orbitals $\beta < 0$, so the cosine band has its minimum at $k = 0$ with the positive effective mass $m^* = \hbar^2/(2|\beta|a^2)$ (Sec. 4.4.5).'
  - q: 'No spin-orbit coupling. Which statements about counting the $n_v$ valence electrons per primitive cell are correct?'
    options:
      - text: 'For non-interacting electrons, an odd $n_v$ gives a metal.'
        correct: true
      - text: 'Ca has $n_v = 2$ and is nevertheless a metal, because its bands overlap.'
        correct: true
      - text: 'An even $n_v$ always gives a semiconductor or an insulator.'
      - text: 'CoO has an odd number of electrons per primitive cell and is therefore a metal.'
    explain: 'Secs. 4.5.2 and 4.5.4. Each band holds $2N$ electrons because of the spin, so with an odd $n_v$ the highest occupied band is half filled. With an even $n_v$ the crystal is insulating only if a gap separates the filled from the empty bands: Ca is a metal and Bi a semimetal. The rule holds for non-interacting electrons only. CoO is an insulator because the Coulomb repulsion localises the $d$ electrons (a Mott insulator).'
  - q: 'Close to a parabolic band edge $E_c$, how does the density of states behave in two dimensions?'
    options:
      - text: 'It jumps to a constant: $\rho_n(E) \propto \Theta(E - E_c)$.'
        correct: true
      - text: 'It rises as $(E - E_c)^{1/2}$.'
      - text: 'It diverges as $(E - E_c)^{-1/2}$.'
      - text: 'It diverges logarithmically.'
    explain: 'Sec. 4.6.2, Eq. (4.65). The square-root rise is the three-dimensional case, the inverse square root the one-dimensional case. Logarithmic divergences in two dimensions come from saddle points of the dispersion, not from band edges (Sec. 4.6.3). In three dimensions saddle points give only square-root kinks: the density of states stays finite and its derivative diverges.'
  - q: 'What is the Fermi surface of the nearest-neighbour tight-binding band on the square lattice at half filling, $E_F = 0$?'
    options:
      - text: 'A square rotated by 45° with respect to the Brillouin zone'
        correct: true
      - text: 'A circle, as for free electrons'
      - text: 'The boundary of the Brillouin zone'
      - text: 'A single point at $\Gamma$'
    explain: 'Sec. 4.6.4. At low filling the Fermi surface is nearly circular. At half filling it is a perfect square whose flat, parallel segments are all connected by the same wavevector $\vb Q = (\pi/a,\pi/a)$, the property known as Fermi surface nesting. The interactive model in Sec. 4.6 shows both.'
---
Test your understanding of Bloch states, of the nearly-free-electron and tight-binding limits, and of band filling, density of states and Fermi surfaces.
