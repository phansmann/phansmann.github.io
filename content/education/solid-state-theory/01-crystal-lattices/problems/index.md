---
title: "Problems for Chapter 1"
section: "P"
description: "Volume of the Brillouin zone, the reciprocal of the reciprocal lattice, the reciprocal lattices of fcc and bcc, and discrete Fourier analysis on a finite lattice."
minutes: 90
weight: 900
---
{{< box type="exercise" title="Problem 1.1: Bravais lattices and reciprocal lattice (parts (b) and (c) after Czycholl, Problem 2.2)" >}}
Consider a three-dimensional Bravais lattice with primitive vectors $\vb a_i$ and primitive cell volume $V_\text{p} = |\vb a_1 \cdot (\vb a_2 \times \vb a_3)|$.

(a) Prove that the volume of the first Brillouin zone is $V_\text{rec} = (2\pi)^3 / V_\text{p}$.

(b) Prove that the reciprocal of the reciprocal lattice is the direct lattice: starting from the reciprocal $\vb b_i$, construct their reciprocal basis and show that it equals the $\vb a_i$.\
*Hint:* Use $\vb A \times (\vb B \times \vb C) = \vb B(\vb A \cdot \vb C) - \vb C(\vb A \cdot \vb B)$.

(c) Determine the primitive vectors of the reciprocal lattices of the fcc and bcc lattices. What type of Bravais lattice does each reciprocal lattice form?
{{< /box >}}

{{< box type="exercise" title="Problem 1.2: Discrete Fourier analysis on a lattice" >}}
Consider a finite portion $\mathcal{L}_N$ of a Bravais lattice with $N = L^3$ sites, and the set $\mathcal{B}_N$ of $N$ discrete wave vectors $\vb q = \sum_i (n_i/L)\,\vb b_i$ ($n_i = 0,\ldots,L-1$) within one reciprocal unit cell.

(a) Prove the orthogonality relations

$$
\sum_{\vb R \in \mathcal{L}_N} e^{i\vb q \cdot \vb R} = N\,\delta_{\vb q,\vb 0}
\quad\text{and}\quad
\sum_{\vb q \in \mathcal{B}_N} e^{i\vb q \cdot \vb R} = N\,\delta_{\vb R,\vb 0}.
$$

*Hint:* Start with the 1D case.

(b) Use (a) to establish the Fourier pair $f_{\vb R} = \frac{1}{N}\sum_{\vb q} e^{i\vb q \cdot \vb R}\, f_{\vb q}$, $f_{\vb q} = \sum_{\vb R} e^{-i\vb q \cdot \vb R}\, f_{\vb R}$. Take the limit $N\to\infty$ and express $\frac{1}{N}\sum_{\vb q}$ as an integral.

(c) For the infinite 1D lattice with spacing $a$, compute the Fourier transform of $f_{ja} = e^{-\kappa|j|}$ and verify that it is periodic with period $2\pi/a$.
{{< /box >}}

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
