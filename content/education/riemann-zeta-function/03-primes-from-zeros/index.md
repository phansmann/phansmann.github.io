---
title: "Primes from zeros"
description: "The prime staircase psi(x), the explicit formula that writes it as a sum of waves, one per pair of zeros, and what the position of the zeros says about the error in the prime number theorem."
minutes: 20
weight: 30
---
## The prime staircase

Count the primes with a weight: every prime power $p^k \leq x$ contributes $\ln p$,

$$
\psi(x) = \sum_{p^k \leq x} \ln p = \sum_{n \leq x} \Lambda(n) .
$$

This Chebyshev function is a staircase that jumps by $\ln p$ at every prime power $p^k$ (black in Fig. 1). The weight $\ln p$ makes the steps grow on average like $x$: the prime number theorem, $\pi(x) \sim x/\ln x$ for the number $\pi(x)$ of primes up to $x$, is equivalent to $\psi(x) \sim x$. The coefficients $\Lambda(n)$ are those of $-\zeta'/\zeta$ in [episode 1](../01-zeta-and-its-continuation/).

## The explicit formula

Perron's formula picks the terms with $n < x$ out of the Dirichlet series: for $c > 1$ and $x$ not a prime power,

$$
\psi(x) = \frac{1}{2\pi i} \int_{c-i\infty}^{c+i\infty} \left(-\frac{\zeta'(s)}{\zeta(s)}\right) \frac{x^s}{s}\, ds ,
$$

because $\frac{1}{2\pi i}\int y^s\, ds/s$ along this line is 1 for $y > 1$ and 0 for $y < 1$. Shifting the contour to the left and collecting residues ([Sec. 3.5.1](../../quantum-field-theory-in-condensed-matter/03-greens-functions/08-complex-analysis-tools/) of the course) turns every singularity of $-\zeta'(s)\,x^s/(\zeta(s)\, s)$ into one term: the pole of $\zeta$ at $s = 1$ gives $x$, every zero $\rho$ gives $-x^\rho/\rho$, the point $s = 0$ gives $-\zeta'(0)/\zeta(0) = -\ln 2\pi$, and the trivial zeros $s = -2n$ give $\sum_n x^{-2n}/(2n) = -\frac12\ln(1 - x^{-2})$. The result is the explicit formula (von Mangoldt 1895, after Riemann's formula for the prime counting function of 1859):

{{< box type="key" title="Explicit formula" >}}
For $x > 1$,

$$
\psi_0(x) = x - \sum_{\rho} \frac{x^\rho}{\rho} - \ln 2\pi - \frac12 \ln\!\left(1 - x^{-2}\right) ,
$$

where the sum runs over the non-trivial zeros, taken in pairs $\rho$, $\bar\rho$ in order of increasing $\abs{\gamma}$. Here $\psi_0(x) = \psi(x)$ if $x$ is not a prime power, and at a prime power $\psi_0(x)$ is the midpoint of the jump.
{{< /box >}}

The sum converges only conditionally, and the order of summation matters. The smooth part $x - \ln 2\pi - \frac12\ln(1 - x^{-2})$ is the dashed line in Fig. 1. All steps come from the zeros.

## Each pair of zeros is a wave

With $\rho = \beta + i\gamma$, $x^\rho = x^\beta e^{i\gamma\ln x}$ and $1/\rho = e^{-i\arg\rho}/\abs{\rho}$. A pair of conjugate zeros contributes

$$
\frac{x^\rho}{\rho} + \frac{x^{\bar\rho}}{\bar\rho} = \frac{2\,x^\beta}{\abs{\rho}} \cos\!\left(\gamma \ln x - \arg\rho\right) .
$$

Each pair adds a wave that is periodic in $\ln x$ with angular frequency $\gamma$. Its amplitude grows like $x^\beta$, so the real part of the zero sets how large the wave becomes, and the imaginary part sets how fast it oscillates. Near $x$ the period in $x$ is about $2\pi x/\gamma$. With the first $N$ pairs, details of the staircase finer than about $2\pi x/\gamma_N$ are smeared out, and the steps sharpen as $N$ grows.

{{< fig src="primes_explicit.svg" alt="The prime staircase psi of x from 2 to 32 with the explicit formula using no zeros, 10 pairs and 100 pairs of zeros" caption="**Figure 1:** The prime staircase $\psi(x)$ (black) and the explicit formula with no zeros (dashed), with the first 10 pairs (orange) and with the first 100 pairs of non-trivial zeros (blue). The ticks mark the primes." >}}

Try it: the slider sets the number $N$ of pairs of zeros in the sum. With $N = 0$ only the smooth part remains. A few pairs already place the large steps, and around $N = 100$ the curve follows every step up to $x \approx 50$.

{{< sim name="prime-staircase" widget="true" caption="The explicit formula with the first $N$ pairs of zeros $\rho = \tfrac12 \pm i\gamma_n$ drawn over the prime staircase $\psi(x)$. Dashed: the smooth part without zeros. The ticks on the axis mark the primes. The zeros are the first 100 values $\gamma_n$, to ten digits." >}}

## The zeros set the error of the prime number theorem

The size of $\psi(x) - x$ is controlled by the largest wave amplitude, so by $\Theta = \sup_\rho \beta$. Since $\rho$ and $1 - \bar\rho$ are both zeros, $\Theta \geq 1/2$. The error $\psi(x) - x$ grows like $x^\Theta$, up to logarithmic factors. The prime number theorem itself needs only that no zero lies on $\operatorname{Re} s = 1$, which makes $\psi(x) - x$ small compared with $x$.

The Riemann hypothesis, $\beta = 1/2$ for every $\rho$, is the smallest possible value $\Theta = 1/2$. Every wave then grows only like $\sqrt x$. Von Koch (1901) showed that it is equivalent to the bound

$$
\abs{\pi(x) - \operatorname{Li}(x)} = \mathcal O\!\left(\sqrt{x}\,\ln x\right) ,
\qquad
\operatorname{Li}(x) = \int_2^x \frac{dt}{\ln t} ,
$$

and equally to $\psi(x) - x = \mathcal O(\sqrt{x}\,\ln^2 x)$. In this sense, all zeros on the critical line means that the primes are distributed as regularly as the symmetry of the zeros allows.

## References

- B. Riemann, "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse", *Monatsberichte der Königlichen Preußischen Akademie der Wissenschaften zu Berlin*, 671 (1859).
- H. von Mangoldt, "Zu Riemanns Abhandlung 'Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse'", *Journal für die reine und angewandte Mathematik* **114**, 255 (1895).
- H. von Koch, "Sur la distribution des nombres premiers", *Acta Mathematica* **24**, 159 (1901).
- H. M. Edwards, *Riemann's Zeta Function* (Academic Press, New York, 1974, reprinted by Dover, 2001).
- H. Davenport, *Multiplicative Number Theory*, 3rd edition, revised by H. L. Montgomery (Springer, New York, 2000).
