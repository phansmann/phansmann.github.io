---
title: "Why physicists care"
description: "Zeta values in Bose and Fermi integrals, the zeros and the eigenvalue statistics of random matrices, and the idea of a quantum Hamiltonian whose eigenvalues are the zeros."
minutes: 10
weight: 40
---
## Zeta values in statistical physics

The zeta function appears in every Bose integral,

$$
\int_0^\infty \frac{x^{s-1}}{e^x - 1}\, dx = \Gamma(s)\, \zeta(s) ,
\qquad
\int_0^\infty \frac{x^{s-1}}{e^x + 1}\, dx = \Gamma(s)\, \eta(s) ,
$$

and the alternating eta function of [episode 1](../01-zeta-and-its-continuation/) in every Fermi integral (the first for $\operatorname{Re} s > 1$, the second for $\operatorname{Re} s > 0$). Expanding $1/(e^x \mp 1)$ in powers of $e^{-x}$ and integrating term by term gives the series of $\zeta$ and $\eta$ directly. Examples: $\Gamma(4)\zeta(4) = \pi^4/15$ in the Stefan-Boltzmann law and the Debye $T^3$ law, the critical density $n\lambda_T^3 = \zeta(3/2) \approx 2.612$ of Bose-Einstein condensation with the thermal wavelength $\lambda_T$, and $\eta(2) = \pi^2/12$ in the Sommerfeld expansion of a Fermi gas.

## Zeros and random matrices

Montgomery (1973) studied the statistics of the heights $\gamma$ of the zeros. Rescaled to unit mean spacing (the density of zeros at height $T$ is $\frac{1}{2\pi}\ln\frac{T}{2\pi}$), the zeros should have the pair correlation function

$$
R_2(u) = 1 - \left(\frac{\sin \pi u}{\pi u}\right)^2 ,
$$

the density of pairs of zeros at distance $u$. Montgomery proved part of this statement assuming the Riemann hypothesis and conjectured the rest. In a conversation at the Institute for Advanced Study in Princeton, Dyson pointed out that $R_2(u)$ is the pair correlation of the eigenvalues of large random Hermitian matrices of the Gaussian unitary ensemble, the ensemble of quantum systems without time-reversal symmetry. In particular $R_2(u) \approx \pi^2 u^2/3$ for small $u$: the zeros repel each other like energy levels.

Odlyzko computed large sets of zeros far up the critical line, from 1987 on, including zeros near the $10^{20}$-th zero. The spacing distributions agree with those of the Gaussian unitary ensemble to high accuracy.

## A Hamiltonian for the zeros?

An idea attributed to Hilbert and to Pólya, never published by either, is that the zeros might be $\rho_n = \tfrac12 + i\gamma_n$ with $\gamma_n$ the eigenvalues of a self-adjoint operator. The eigenvalues would then be real, which is the Riemann hypothesis. The random-matrix statistics suggest a quantum system without time-reversal symmetry whose classical limit is chaotic. Berry (1986) pointed out that the explicit formula of [episode 3](../03-primes-from-zeros/) has the structure of the Gutzwiller trace formula of quantum chaos: a smooth part plus oscillating terms, with the primes in the role of the periodic orbits and $\ln p$ in the role of their periods. Berry and Keating (1999) discussed the classical Hamiltonian $H = xp$ as a candidate. No such operator is known.

## References

- H. L. Montgomery, "The pair correlation of zeros of the zeta function", in *Analytic Number Theory*, Proceedings of Symposia in Pure Mathematics **24**, 181 (American Mathematical Society, Providence, 1973).
- A. M. Odlyzko, "On the distribution of spacings between zeros of the zeta function", *Mathematics of Computation* **48**, 273 (1987).
- M. V. Berry, "Riemann's zeta function: a model for quantum chaos?", in *Quantum Chaos and Statistical Nuclear Physics*, Lecture Notes in Physics **263**, 1 (Springer, Berlin, 1986).
- M. V. Berry and J. P. Keating, "The Riemann zeros and eigenvalue asymptotics", *SIAM Review* **41**, 236 (1999).
