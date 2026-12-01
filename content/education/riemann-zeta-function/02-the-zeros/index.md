---
title: "The zeros"
description: "Trivial zeros from the sine in the functional equation, non-trivial zeros in the critical strip and their symmetries, the Riemann hypothesis, and the critical line as a curve through the origin."
minutes: 15
weight: 20
---
## Trivial zeros

The functional equation of [episode 1](../01-zeta-and-its-continuation/),

$$
\zeta(s) = 2^s \pi^{s-1} \sin\!\left(\frac{\pi s}{2}\right) \Gamma(1-s)\, \zeta(1-s) ,
$$

locates all zeros with $\operatorname{Re} s < 0$. There $\operatorname{Re}(1-s) > 1$, so $\zeta(1-s) \neq 0$ by the Euler product, and $\Gamma(1-s)$ is finite and never zero. A zero can only come from the sine, which vanishes at $s = -2, -4, -6, \dots$ These are the **trivial zeros**. At $s = 2, 4, \dots$ the sine vanishes as well, but there the poles of $\Gamma(1-s)$ cancel it, and $\zeta(2n) \neq 0$. At $s = 0$ the pole of $\zeta(1-s)$ cancels it, and $\zeta(0) = -1/2$.

## Non-trivial zeros

All other zeros are called **non-trivial**. The Euler product excludes them from $\operatorname{Re} s > 1$, and the functional equation then excludes them from $\operatorname{Re} s < 0$. The boundary line $\operatorname{Re} s = 1$ is free of zeros as well: this was the key step in the proof of the prime number theorem by Hadamard and by de la Vallée Poussin (1896). By the functional equation the line $\operatorname{Re} s = 0$ is free too. So every non-trivial zero $\rho = \beta + i\gamma$ lies in the open **critical strip** $0 < \beta < 1$.

Two symmetries organise them.

- **Reflection about the real axis.** $\zeta$ is real on the real axis, so $\zeta(\bar s) = \overline{\zeta(s)}$ (Schwarz reflection principle). If $\rho$ is a zero, so is $\bar\rho$.
- **Reflection about $\operatorname{Re} s = 1/2$.** In the symmetric form $\pi^{-s/2}\Gamma(s/2)\zeta(s) = \pi^{-(1-s)/2}\Gamma((1-s)/2)\zeta(1-s)$, the factors $\pi^{-s/2}$ and $\Gamma(s/2)$ have no zeros and no poles in the strip. If $\rho$ is a zero, so is $1 - \rho$, and with the first symmetry also $1 - \bar\rho$.

Zeros therefore come in groups of four, $\rho$, $\bar\rho$, $1-\rho$, $1-\bar\rho$, which collapse to the pair $\rho$, $\bar\rho$ when $\beta = 1/2$. The first ones are

$$
\rho = \tfrac12 \pm 14.134725\,i ,\quad \tfrac12 \pm 21.022040\,i ,\quad \tfrac12 \pm 25.010858\,i ,\quad \dots
$$

There are infinitely many. The number with $0 < \gamma \leq T$ is $\frac{T}{2\pi}\ln\frac{T}{2\pi e} + \mathcal O(\ln T)$, conjectured by Riemann and proved by von Mangoldt (1905). Hardy (1914) proved that infinitely many of them lie on the line $\operatorname{Re} s = 1/2$.

## The Riemann hypothesis

Riemann (1859) wrote the non-trivial zeros as the roots of the function

$$
\xi(t) = \tfrac12\, s(s-1)\, \pi^{-s/2}\, \Gamma\!\left(\frac{s}{2}\right) \zeta(s) ,
\qquad s = \tfrac12 + it .
$$

The prefactor $s(s-1)$ removes the pole at $s = 1$ and the poles of $\Gamma(s/2)$ remove the trivial zeros, so $\xi(t)$ is analytic in the whole plane and its zeros are exactly the non-trivial zeros of $\zeta$. By the two symmetries it is real for real $t$. A real root $t$ means a zero on the line $\operatorname{Re} s = 1/2$. Riemann wrote: "es ist sehr wahrscheinlich, dass alle Wurzeln reell sind" (it is very likely that all roots are real).

{{< box type="key" title="Riemann hypothesis" >}}
All non-trivial zeros of $\zeta(s)$ lie on the **critical line** $\operatorname{Re} s = 1/2$.
{{< /box >}}

This was an open problem for more than 160 years. Hilbert put it on his list of problems for the twentieth century in 1900 (Problem 8), and the Clay Mathematics Institute named it one of its seven Millennium Prize Problems in 2000. Numerically it had been confirmed for all zeros up to height $\gamma = 3\cdot10^{12}$, more than $10^{13}$ zeros (Platt and Trudgian 2021). Such checks use that on the critical line $\zeta(\tfrac12 + it) = e^{-i\vartheta(t)} Z(t)$ with an explicitly known real phase $\vartheta(t)$ and a real function $Z(t)$. Zeros on the line are sign changes of $Z(t)$, and Turing (1953) showed how to prove that the sign changes found up to height $T$ account for all zeros below $T$.

{{< box type="side" title="News, November 2026" >}}
On 20 November 2026 Levent Alpöge released a [proof of the Riemann hypothesis](https://alpo.ge/remark.pdf) as a library for [Lean](<https://en.wikipedia.org/wiki/Lean_(proof_assistant)>), a proof assistant in which proofs are checked by computer. The library has about 17 million lines and depends directly only on Mathlib, the mathematical library of Lean. On 21 November 2026 the Lean Focused Research Organization (Lean FRO) and the Mathlib Initiative certified in a [joint statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) that both the statement and the proof are correct. According to the statement, the proof was accepted by several independent proof checkers, including the official kernel of Lean, and the theorem proved is exactly [Mathlib's statement of the Riemann hypothesis](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/LSeries/RiemannZeta.html#RiemannHypothesis). An explanation of the new ideas in the proof is still to come.
{{< /box >}}

## A zero in the picture of the conformal map

A zero of $\zeta$ is a point of the $s$-plane that is mapped onto the origin. In the picture of [episode 1](../01-zeta-and-its-continuation/), the image of a line through a zero passes through the origin. The animation follows first the horizontal line through the first zero, then the critical line.

{{< video src="zeta_zero.mp4" poster="zeta_zero_poster.png" caption="Left: the $s$-plane, not to scale (the imaginary axis is compressed). Right: the image under $\zeta(s)$. First the horizontal line $\operatorname{Im} s = 14.1347$ through the first non-trivial zero is swept from $\operatorname{Re} s = 4.5$ to the left. Its image starts close to 1 and reaches the origin exactly on the critical line. Then the critical line $s = \tfrac12 + it$ is traced from $t = 0$ to $27$. Its image passes through the origin at every non-trivial zero, at $t = 14.13$, $21.02$ and $25.01$." >}}

All zeros found so far are simple, $\zeta'(\rho) \neq 0$. The map is then conformal at $\rho$: the horizontal line and the critical line cross at a right angle in the $s$-plane, and their images cross at a right angle in the origin. Each passage of this image through the origin is a sign change of $Z(t)$.

## References

- B. Riemann, "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse", *Monatsberichte der Königlichen Preußischen Akademie der Wissenschaften zu Berlin*, 671 (1859).
- J. Hadamard, "Sur la distribution des zéros de la fonction ζ(s) et ses conséquences arithmétiques", *Bulletin de la Société Mathématique de France* **24**, 199 (1896).
- C.-J. de la Vallée Poussin, "Recherches analytiques sur la théorie des nombres premiers", *Annales de la Société Scientifique de Bruxelles* **20**, 183 (1896).
- H. von Mangoldt, "Zur Verteilung der Nullstellen der Riemannschen Funktion ξ(t)", *Mathematische Annalen* **60**, 1 (1905).
- G. H. Hardy, "Sur les zéros de la fonction ζ(s) de Riemann", *Comptes Rendus de l'Académie des Sciences Paris* **158**, 1012 (1914).
- A. M. Turing, "Some calculations of the Riemann zeta-function", *Proceedings of the London Mathematical Society* **s3-3**, 99 (1953).
- D. J. Platt and T. S. Trudgian, "The Riemann hypothesis is true up to $3\cdot10^{12}$", *Bulletin of the London Mathematical Society* **53**, 792 (2021).
- Lean FRO and Mathlib Initiative, "[Lean verification of the Riemann Hypothesis](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)", 21 November 2026.
- E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd edition, revised by D. R. Heath-Brown (Oxford University Press, Oxford, 1986).
