---
title: "Self-check: the zeta function and its zeros"
description: "Multiple-choice questions on the continuation of the zeta function, its zeros and the explicit formula for the primes."
layout: "quiz"
minutes: 10
weight: 999
questions:
  - q: 'Where does the series $\sum_{n\geq1} n^{-s}$ converge absolutely?'
    options:
      - text: 'For $\operatorname{Re} s > 1$'
        correct: true
      - text: 'For $\operatorname{Re} s > 0$'
      - text: 'For all $s \neq 1$'
      - text: 'For $\operatorname{Re} s > 1/2$'
    explain: 'Since $\abs{n^{-s}} = n^{-\operatorname{Re} s}$, the series converges absolutely exactly for $\operatorname{Re} s > 1$. The alternating eta series converges for $\operatorname{Re} s > 0$, and only the continuation exists for all $s \neq 1$. See episode 1.'
  - q: 'Why does $\zeta(s)$ have no zeros for $\operatorname{Re} s > 1$?'
    options:
      - text: 'Because it is a convergent Euler product over primes, and no factor $(1 - p^{-s})^{-1}$ vanishes'
        correct: true
      - text: 'Because all terms $n^{-s}$ of the series are positive'
      - text: 'Because of the functional equation'
      - text: 'Because $\zeta(s)$ has a pole at $s = 1$'
    explain: 'For complex $s$ the terms $n^{-s}$ are complex, so positivity is no argument. The Euler product converges for $\operatorname{Re} s > 1$ and its factors are finite and nonzero. See episode 1.'
  - q: 'What does $\zeta(-1) = -1/12$ mean?'
    options:
      - text: 'The value at $s = -1$ of the unique analytic continuation of the series from $\operatorname{Re} s > 1$'
        correct: true
      - text: 'The series $1 + 2 + 3 + \dots$ converges to $-1/12$'
      - text: 'The continuation is one of several possible ones, chosen so that $\zeta(-1)$ is finite'
    explain: 'The series diverges at $s = -1$. The continuation is unique by the identity theorem, and the functional equation gives its value $-1/12$. See episode 1.'
  - q: 'Which of these points are zeros of $\zeta(s)$?'
    options:
      - text: '$s = -2$'
        correct: true
      - text: '$s = -4$'
        correct: true
      - text: '$s = -1$'
      - text: '$s = 0$'
      - text: '$s = 2$'
    explain: 'The trivial zeros are the zeros $s = -2, -4, \dots$ of $\sin(\pi s/2)$ in the functional equation. At $s = 2, 4, \dots$ the poles of $\Gamma(1-s)$ cancel the zeros of the sine, and at $s = 0$ the pole of $\zeta(1-s)$ cancels it: $\zeta(2) = \pi^2/6$, $\zeta(0) = -1/2$, $\zeta(-1) = -1/12$. See episode 2.'
  - q: 'If $\rho$ is a non-trivial zero, which of these are also zeros?'
    options:
      - text: '$\bar\rho$'
        correct: true
      - text: '$1 - \rho$'
        correct: true
      - text: '$1 - \bar\rho$'
        correct: true
      - text: '$-\rho$'
      - text: '$\rho + 1$'
    explain: 'Reflection about the real axis, $\zeta(\bar s) = \overline{\zeta(s)}$, gives $\bar\rho$. The functional equation gives $1 - \rho$, and both together give $1 - \bar\rho$, the mirror image about $\operatorname{Re} s = 1/2$. See episode 2.'
  - q: 'What does the Riemann hypothesis state?'
    options:
      - text: 'All non-trivial zeros of $\zeta(s)$ have real part $1/2$'
        correct: true
      - text: 'All zeros of $\zeta(s)$ have real part $1/2$'
      - text: 'All non-trivial zeros lie in the strip $0 < \operatorname{Re} s < 1$'
      - text: 'Infinitely many zeros lie on the line $\operatorname{Re} s = 1/2$'
    explain: 'The trivial zeros $-2, -4, \dots$ are not on the critical line. That the non-trivial zeros lie in the open strip follows from the Euler product, the functional equation and the absence of zeros on $\operatorname{Re} s = 1$. Infinitely many zeros on the line is the theorem of Hardy (1914). See episode 2.'
  - q: 'In the explicit formula for $\psi(x)$, which term comes from the pole of $\zeta$ at $s = 1$?'
    options:
      - text: '$x$'
        correct: true
      - text: '$-\ln 2\pi$'
      - text: '$-\frac12\ln(1 - x^{-2})$'
      - text: '$-\sum_\rho x^\rho/\rho$'
    explain: 'Every singularity of $-\zeta''(s)\,x^s/(\zeta(s)\,s)$ gives one term: the pole at $s = 1$ gives $x$, the point $s = 0$ gives $-\ln 2\pi$, the trivial zeros give $-\frac12\ln(1 - x^{-2})$, and the non-trivial zeros give the sum over $\rho$. See episode 3.'
  - q: 'A pair of zeros $\rho = \beta \pm i\gamma$ adds the wave $2x^\beta\cos(\gamma\ln x - \arg\rho)/\abs{\rho}$ to the explicit formula. Which statements are correct?'
    options:
      - text: 'Near $x$ its period in $x$ is about $2\pi x/\gamma$, so zeros with larger $\gamma$ resolve finer details of the staircase'
        correct: true
      - text: 'A larger real part $\beta$ makes the wave grow faster with $x$'
        correct: true
      - text: 'The wave is periodic in $x$ with period $2\pi/\gamma$'
      - text: 'Its amplitude decreases with $x$ when $\beta = 1/2$'
    explain: 'The wave is periodic in $\ln x$ with period $2\pi/\gamma$, which near $x$ means a period of about $2\pi x/\gamma$ in $x$. Its amplitude grows like $x^\beta$, like $\sqrt{x}$ for zeros on the critical line. See episode 3.'
---
Eight questions on the four episodes. Several questions have more than one correct answer.
