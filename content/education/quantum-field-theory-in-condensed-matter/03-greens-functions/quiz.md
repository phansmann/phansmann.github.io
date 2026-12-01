---
title: "Self-assessment: Green's Functions"
description: "Multiple-choice questions on Chapter 3."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'Where does the free causal Green''s function $G^0_c(\vb p,\omega)$ of Eq. (3.15) have its pole for a momentum with $\varepsilon_{\vb p} > \mu$?'
    options:
      - text: 'At $\omega = \mu - \varepsilon_{\vb p}$, infinitesimally below the real axis'
      - text: 'On the imaginary axis, at $\omega = i(\varepsilon_{\vb p} - \mu)$'
      - text: 'At $\omega = \varepsilon_{\vb p} - \mu$, infinitesimally below the real axis'
        correct: true
      - text: 'At $\omega = \varepsilon_{\vb p} - \mu$, infinitesimally above the real axis'
    explain: 'For $\varepsilon_{\vb p} > \mu$ only the particle addition term contributes, $1/(\omega + \mu - \varepsilon_{\vb p} + i\delta)$. The pole lies at $\omega = \varepsilon_{\vb p} - \mu - i\delta$, below the real axis. For removal ($\varepsilon_{\vb p} < \mu$) it lies above. See Sec. 3.1.2.'
  - q: 'Which statements about the fermionic thermal Green''s function $G(\tau)$ are correct?'
    options:
      - text: 'It is continuous at $\tau = 0$'
      - text: 'It is antiperiodic, $G(\tau - \beta) = -G(\tau)$ for $0 < \tau < \beta$'
        correct: true
      - text: 'It is defined only for $-\beta \le \tau \le \beta$'
        correct: true
      - text: 'It is periodic with period $\beta$'
    explain: 'The cyclic property of the trace gives $G(\tau - \beta) = \zeta G(\tau)$, antiperiodic for fermions. Outside $[-\beta,\beta]$ one of the exponentials in the trace grows and the trace diverges. At $\tau = 0$ the order of the operators changes and $G$ jumps (by $-1$ for the local function of Fig. 3.5). See Sec. 3.2.1.'
  - q: 'Which values do the fermionic Matsubara frequencies take ($n \in \mathbb Z$)?'
    options:
      - text: '$\omega_n = 2n\pi/\beta$'
      - text: '$\omega_n = n\pi/\beta$'
      - text: '$\omega_n = (2n+1)\pi/(2\beta)$'
      - text: '$\omega_n = (2n+1)\pi/\beta$'
        correct: true
    explain: 'The Fourier coefficients on $[-\beta,\beta]$ carry the factor $(1 + \zeta(-1)^m)/2$, so for fermions ($\zeta = -1$) only odd $m$ survive in $m\pi/\beta$. The even multiples $2n\pi/\beta$ are the bosonic frequencies. See Sec. 3.2.1, Eq. (3.27).'
  - q: 'What does the equation of motion (3.39) of the single-particle Green''s function of an interacting system contain?'
    options:
      - text: 'The two-particle Green''s function $G_2$'
        correct: true
      - text: 'Only $G$ itself, so it is a closed linear equation that can be integrated'
      - text: 'The self-energy, which follows from the free Green''s function $G^0$ alone'
      - text: 'The three-particle Green''s function, but not the two-particle one'
    explain: 'Differentiating $G$ brings in the commutator with the interaction term, which contains three field operators, so the expectation value has four of them: the two-particle Green''s function. The hierarchy does not close, the equation for $G_2$ contains the three-particle function, and so on. See Sec. 3.3.2.'
  - q: 'Which statements about the self-energy $\Sigma$ as defined in Sec. 3.3.3 are correct?'
    options:
      - text: 'The Hartree-Fock self-energy is nonlocal in time'
      - text: 'With $\Sigma$ the problem is solved, since $G$ then follows without any approximation'
      - text: 'Its definition (3.40) is exact, not an approximation'
        correct: true
      - text: 'It satisfies $G^{-1} = (G^0)^{-1} - \Sigma$ (Dyson equation)'
        correct: true
      - text: 'It is complex in general, and its imaginary part describes damping'
        correct: true
    explain: 'Eq. (3.40) only renames the unknown term with $G_2$, so it is exact and nothing is gained yet: $\Sigma$ is as unknown as $G_2$ and has to be approximated. The Hartree-Fock self-energy is instantaneous (static) but nonlocal in space. See Sec. 3.3.3 and Exercise 3.4.'
  - q: 'Which statements about the spectral function $A_{\alpha\alpha}(\omega)$ of fermions are correct?'
    options:
      - text: 'The removal part is $A^-_{\alpha\alpha}(\omega) = n_F(\omega)\,A_{\alpha\alpha}(\omega)$'
        correct: true
      - text: 'The interaction changes the total weight $\int\dd\omega\,A_{\alpha\alpha}(\omega)$'
      - text: 'Inverse photoemission measures $n_F(\omega)\,A(\vb k,\omega)$'
      - text: '$A_{\alpha\alpha}(\omega) \ge 0$'
        correct: true
      - text: '$\int\dd\omega\,A_{\alpha\alpha}(\omega) = 1$'
        correct: true
    explain: 'Positivity follows from the squared matrix elements with positive Boltzmann weights, the sum rule (3.50) from the anticommutator, which is independent of the interaction. Inverse photoemission adds an electron and measures $A^+ = (1 - n_F)A$, photoemission measures $A^- = n_F A$. See Sec. 3.4.2.'
  - q: 'How is the spectral function obtained from the retarded Green''s function?'
    options:
      - text: '$A_{\alpha\alpha}(\omega) = -\frac{1}{\pi}\operatorname{Im}G_{\alpha\alpha}(i\omega_n)$ with $\omega_n = \omega$'
      - text: '$A_{\alpha\alpha}(\omega) = -\frac{1}{\pi}\operatorname{Im}G^R_{\alpha\alpha}(\omega)$'
        correct: true
      - text: '$A_{\alpha\alpha}(\omega) = +\frac{1}{\pi}\operatorname{Im}G^R_{\alpha\alpha}(\omega)$'
      - text: '$A_{\alpha\alpha}(\omega) = -\frac{1}{\pi}\operatorname{Re}G^R_{\alpha\alpha}(\omega)$'
    explain: 'With $1/(x + i\delta) = \mathcal P(1/x) - i\pi\delta(x)$ the imaginary part of $G^R = \int\dd\omega''\,A(\omega'')/(\omega - \omega'' + i\delta)$ is $-\pi A(\omega)$, Eq. (3.61). The values at the Matsubara frequencies are a blurred version of the spectrum, not the spectrum itself. See Sec. 3.5.2.'
  - q: 'In which half of the complex frequency plane is $G^R(z)$ analytic, and why?'
    options:
      - text: 'In the upper half-plane, because $G^R(t)$ vanishes for $t > 0$'
      - text: 'In the whole plane, because the Lehmann representation is a sum of simple poles'
      - text: 'In the upper half-plane, because $G^R(t)$ vanishes for $t < 0$'
        correct: true
      - text: 'In the lower half-plane, because $G^R(t)$ vanishes for $t < 0$'
    explain: 'With $z = \omega + i\nu$, the integral $\int_0^\infty\dd t\,e^{i\omega t}e^{-\nu t}G^R(t)$ converges for $\nu > 0$. This is the frequency-space form of causality. The poles lie on the real axis, so no Green''s function is analytic in the whole plane. See Sec. 3.5.2.'
  - q: 'Why are finite-temperature calculations done with the thermal Green''s function and continued to the real axis afterwards, instead of computing the causal Green''s function directly?'
    options:
      - text: 'The causal Green''s function is not defined at $T > 0$'
      - text: 'The causal Green''s function violates the sum rule at $T > 0$'
      - text: 'The causal Green''s function coincides with the advanced one at $T > 0$'
      - text: 'At $T > 0$ the addition and removal parts of $G^c$ contribute at every $\omega$, so $G^c$ is not the boundary value of one analytic function'
        correct: true
    explain: 'In Eq. (3.60) the addition part has its pole below, the removal part above the real axis. At $T = 0$ they are separated by $\omega = 0$ and $G^c(\omega) = G(\omega + i\delta\operatorname{sgn}\omega)$. At $T > 0$ both are weighted with $1 - n_F$ and $n_F$ at every $\omega$. See Sec. 3.5.2.'
  - q: 'Which statements hold for an analytic function $f$ at a point $z_0$ with $f''(z_0) \neq 0$?'
    options:
      - text: 'Finite grid cells are mapped to exact squares with straight edges'
      - text: 'It preserves angles: grid lines crossing at right angles cross at right angles in the image'
        correct: true
      - text: 'Its Jacobian matrix is a rotation times a uniform scale'
        correct: true
      - text: 'It can shear infinitesimal squares into parallelograms'
    explain: 'Locally $f$ multiplies every small displacement by the complex number $f''(z_0) = re^{i\varphi}$, which is the Cauchy-Riemann form (3.64) of the Jacobian. The statement is exact only for infinitesimal cells, finite cells have curved edges because $f''$ varies. See Sec. 3.5.4.'
  - q: 'Let $G(z)$ be a Green''s function (3.58) with a nonzero spectral function, and $\operatorname{Im}z > 0$. What is the sign of $\operatorname{Im}G(z)$?'
    options:
      - text: 'It depends on the sign of $\operatorname{Re}z$'
      - text: 'It depends on whether the particles are added or removed'
      - text: 'Negative: the upper half-plane is mapped into the lower half of the $G$-plane'
        correct: true
      - text: 'Positive: the upper half-plane is mapped into the upper half of the $G$-plane'
    explain: 'Eq. (3.65): $\operatorname{Im}G(z) = -\operatorname{Im}z\int\dd\omega''\,A(\omega'')/\abs{z - \omega''}^2$ with $A \ge 0$. As for $1/z$, the image of the upper half-plane lies in the lower half-plane. See Sec. 3.5.5.'
  - q: 'Why is the analytic continuation of numerical (noisy) Matsubara data to the real axis an ill-posed problem?'
    options:
      - text: 'The Matsubara frequencies accumulate at a point inside the upper half-plane'
      - text: 'Each value $G(i\omega_n)$ belongs to the spectrum blurred with a Lorentzian of half width $\omega_n \ge \pi/\beta$'
        correct: true
      - text: 'Very different spectral functions give values $G(i\omega_n)$ that differ by less than the statistical noise'
        correct: true
      - text: 'Even for exact data, the continuation with $1/z$ decay is not unique'
    explain: 'With the decay $1/z$ and analyticity off the real axis the continuation of exact data is unique (Baym and Mermin). The Matsubara frequencies accumulate only at infinity. The problem is the conditioning: going from the dots back to a sharp $A(\omega)$ is a deblurring problem, see Eq. (3.66) and Fig. 3.9. See Sec. 3.5.6.'
---
Twelve questions on Chapter 3. Some have one correct answer, some several. Each answer comes with an explanation and the section to reread.
