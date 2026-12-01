---
title: "Self-check: analytic functions and Green's functions"
description: "Multiple-choice questions on Green's functions in the complex plane, conformal maps and analytic continuation."
layout: "quiz"
minutes: 15
weight: 999
questions:
  - q: 'In which half of the complex frequency plane is $G^R(z)$ analytic, and why?'
    options:
      - text: 'In the upper half-plane, because $G^R(t)$ vanishes for $t > 0$'
      - text: 'In the whole plane, because the Lehmann representation is a sum of simple poles'
      - text: 'In the upper half-plane, because $G^R(t)$ vanishes for $t < 0$'
        correct: true
      - text: 'In the lower half-plane, because $G^R(t)$ vanishes for $t < 0$'
    explain: 'With $z = \omega + i\nu$, the integral $\int_0^\infty\dd t\,e^{i\omega t}e^{-\nu t}G^R(t)$ converges for $\nu > 0$. This is the frequency-space form of causality. The poles lie on the real axis, so no Green''s function is analytic in the whole plane. See Sec. 3.5.2.'
  - q: 'How is the spectral function obtained from the retarded Green''s function?'
    options:
      - text: '$A_{\alpha\alpha}(\omega) = -\frac{1}{\pi}\operatorname{Im}G_{\alpha\alpha}(i\omega_n)$ with $\omega_n = \omega$'
      - text: '$A_{\alpha\alpha}(\omega) = -\frac{1}{\pi}\operatorname{Im}G^R_{\alpha\alpha}(\omega)$'
        correct: true
      - text: '$A_{\alpha\alpha}(\omega) = +\frac{1}{\pi}\operatorname{Im}G^R_{\alpha\alpha}(\omega)$'
      - text: '$A_{\alpha\alpha}(\omega) = -\frac{1}{\pi}\operatorname{Re}G^R_{\alpha\alpha}(\omega)$'
    explain: 'With $1/(x + i\delta) = \mathcal P(1/x) - i\pi\delta(x)$ the imaginary part of $G^R = \int\dd\omega''\,A(\omega'')/(\omega - \omega'' + i\delta)$ is $-\pi A(\omega)$, Eq. (3.61). The values at the Matsubara frequencies are a blurred version of the spectrum, not the spectrum itself. See Sec. 3.5.2.'
  - q: 'Which statements hold for an analytic function $f$ at a point $z_0$ with $f''(z_0) \neq 0$?'
    options:
      - text: 'Finite grid cells are mapped to exact squares with straight edges'
      - text: 'It preserves angles: grid lines crossing at right angles cross at right angles in the image'
        correct: true
      - text: 'Its Jacobian matrix is a rotation times a uniform scale'
        correct: true
      - text: 'It can shear infinitesimal squares into parallelograms'
    explain: 'Locally $f$ multiplies every small displacement by the complex number $f''(z_0) = re^{i\varphi}$, which is the Cauchy-Riemann form (3.64) of the Jacobian. The statement is exact only for infinitesimal cells, finite cells have curved edges because $f''$ varies. See Sec. 3.5.4.'
  - q: 'The map $f(z) = z^2$ has $f''(0) = 0$. What happens at $z = 0$ to the right angle between the positive real and the positive imaginary axis?'
    options:
      - text: 'It stays a right angle, since every analytic map preserves angles'
      - text: 'It is doubled to a straight angle: the quarter-plane opens to the upper half-plane'
        correct: true
      - text: 'It is halved to an angle of $\pi/4$'
      - text: 'It is mapped to a single ray, angle zero'
    explain: 'Conformality needs $f''(z_0) \neq 0$. At a point with $f''(z_0) = 0$ angles are not preserved but multiplied, for $z^2$ at the origin by two, since $\arg z^2 = 2\arg z$. See Sec. 3.5.4 and Fig. 3.7.'
  - q: 'What is the image of the horizontal line $\operatorname{Im}z = y$, $y > 0$, under the map $1/z$?'
    options:
      - text: 'A circle of diameter $1/y$ with centre $-i/(2y)$, which passes through the origin'
        correct: true
      - text: 'A circle of radius $1/y$ around the origin'
      - text: 'A circle of diameter $1/y$ with centre $+i/(2y)$, in the upper half-plane'
      - text: 'The horizontal line $\operatorname{Im}w = -1/y$'
    explain: 'From $1/(x + iy) = (x - iy)/(x^2 + y^2)$: the image point leaves the origin for $x\to-\infty$, reaches its lowest point $-i/y$ at $x = 0$ and returns to the origin for $x\to+\infty$. Higher lines give smaller circles, and all lie in the lower half-plane. See Sec. 3.5.4 and Exercise 3.8.'
  - q: 'Let $G(z)$ be a Green''s function (3.58) with a nonzero spectral function, and $\operatorname{Im}z > 0$. What is the sign of $\operatorname{Im}G(z)$?'
    options:
      - text: 'It depends on the sign of $\operatorname{Re}z$'
      - text: 'It depends on whether the particles are added or removed'
      - text: 'Negative: the upper half-plane is mapped into the lower half of the $G$-plane'
        correct: true
      - text: 'Positive: the upper half-plane is mapped into the upper half of the $G$-plane'
    explain: 'Eq. (3.65): $\operatorname{Im}G(z) = -\operatorname{Im}z\int\dd\omega''\,A(\omega'')/\abs{z - \omega''}^2$ with $A \ge 0$. As for $1/z$, the image of the upper half-plane lies in the lower half-plane. See Sec. 3.5.5.'
  - q: 'Follow the image of the line $z = \omega + iy$ at fixed height $y > 0$ under a Green''s function $G(z)$ (3.58). What is its depth $-\frac{1}{\pi}\operatorname{Im}G(\omega + iy)$ as a function of $\omega$?'
    options:
      - text: 'The spectral function $A(\omega)$ itself, for every $y$'
      - text: 'The spectral function shifted by $y$, $A(\omega - y)$'
      - text: 'The spectral function convolved with a Lorentzian of half width $y$'
        correct: true
      - text: 'The real part $\operatorname{Re}G^R(\omega)$, by the Kramers-Kronig relations'
    explain: 'Eq. (3.66): $-\operatorname{Im}G(\omega + iy)/\pi = \int\dd\omega''\,A(\omega'')\,\frac{1}{\pi}\frac{y}{(\omega - \omega'')^2 + y^2}$. High lines give small featureless loops, and for $y\to0^+$ the Lorentzian becomes a delta function and the depth is $A(\omega)$, Eq. (3.61). See Sec. 3.5.5.'
  - q: 'Where in the $G$-plane of Fig. 3.8 does a Matsubara value $G(i\omega_n)$ with $\omega_n > 0$ lie?'
    options:
      - text: 'On the image of the horizontal line $\operatorname{Im}z = \omega_n$, at the point $\omega = 0$'
        correct: true
      - text: 'On the image of the positive imaginary axis'
        correct: true
      - text: 'On the image of the real axis, at the point $\omega = \omega_n$'
      - text: 'In the upper half of the $G$-plane'
    explain: 'The point $z = i\omega_n$ lies on the horizontal line at height $\omega_n$ (at $\omega = 0$) and on the positive imaginary axis, so its image lies on both image curves. Like every point of the upper half-plane it is mapped into the lower half of the $G$-plane. The data of a thermal calculation are one point per loop. See Sec. 3.5.5.'
  - q: 'For fermions, $G(z) + c\,(e^{\beta z} + 1)$ with a constant $c \neq 0$ takes the same values as $G(z)$ at all Matsubara frequencies. Which statements are correct?'
    options:
      - text: 'It does not decay as $1/z$ for large $\abs{z}$, so it is not a Green''s function'
        correct: true
      - text: 'Its image of the upper half-plane leaves the lower half of the $G$-plane'
        correct: true
      - text: 'It shows that the continuation from the Matsubara frequencies is not unique even for Green''s functions with the decay $1/z$'
      - text: 'It differs from $G(z)$ only on the real axis'
    explain: 'Since $e^{i\omega_n\beta} = -1$, the added term vanishes at every $i\omega_n$. But it grows exponentially, so the function neither decays as $1/z$ nor stays in the lower half-plane. Among the functions with the decay of a Green''s function only one passes through all Matsubara values (Baym and Mermin 1961). See Sec. 3.5.6 and Exercise 3.8.'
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
Ten questions on the spin-off. Some have one correct answer, some several. Each answer comes with an explanation and the section of the notes to reread.
