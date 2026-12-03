---
title: "The function and its continuation"
description: "The series and the Euler product for Re s > 1, the continuation to the whole plane by the alternating series and the functional equation, and the zeta function seen as a conformal map."
minutes: 15
weight: 10
---
## The series

For a complex variable $s = \sigma + it$ the Riemann zeta function is defined by the series

$$
\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \dots ,
\qquad \operatorname{Re} s > 1 .
$$

Since $\abs{n^{-s}} = n^{-\sigma}$, the series converges absolutely for $\sigma > 1$, uniformly on every half-plane $\sigma \geq \sigma_0 > 1$, and defines an analytic function there. At $s = 1$ it is the harmonic series, which diverges. Two familiar values are $\zeta(2) = \pi^2/6$ and $\zeta(4) = \pi^4/90$.

## The Euler product: primes enter

Every integer $n \geq 2$ is a product of primes in exactly one way. Expand each factor $(1 - p^{-s})^{-1} = 1 + p^{-s} + p^{-2s} + \dots$ in a geometric series and multiply over all primes $p$: every term $n^{-s}$ appears exactly once. This gives Euler's product (Euler 1737, for real $s$)

$$
\zeta(s) = \prod_{p\ \text{prime}} \frac{1}{1 - p^{-s}} ,
\qquad \operatorname{Re} s > 1 .
$$

Three consequences are used in the following episodes.

- **No zeros for $\operatorname{Re} s > 1$.** The product converges there and none of its factors vanishes, so $\zeta(s) \neq 0$. All zeros lie to the left of the line $\operatorname{Re} s = 1$.
- **Infinitely many primes.** With finitely many primes the product would stay finite at $s = 1$, but $\zeta(\sigma) \to \infty$ for $\sigma \to 1^+$. This is Euler's proof. It even shows that $\sum_p 1/p$ diverges.
- **The logarithmic derivative counts prime powers.** From $\ln\zeta(s) = -\sum_p \ln(1 - p^{-s})$,

$$
\frac{-\zeta'(s)}{\zeta(s)} = \sum_p \sum_{k\geq1} \frac{\ln p}{p^{ks}} = \sum_{n=1}^{\infty} \frac{\Lambda(n)}{n^s} ,
\qquad
\Lambda(n) = \begin{cases} \ln p & n = p^k ,\ k \geq 1 \\ 0 & \text{otherwise.} \end{cases}
$$

The function $\Lambda(n)$ is the von Mangoldt function. This sum is the bridge from the zeros of $\zeta$ to the primes in [episode 3](../03-primes-from-zeros/).

## Continuation to the whole plane

The series diverges for $\operatorname{Re} s \leq 1$. But an analytic function on the half-plane $\operatorname{Re} s > 1$ has at most one analytic continuation to a larger connected domain: this is the identity theorem, the rigidity discussed in the course lesson on [conformal maps](../../quantum-field-theory-in-condensed-matter/03-greens-functions/10-conformal-maps/) and in the [spin-off episode](../../analytic-functions-as-conformal-maps/04-conformal-maps/). Two steps construct the continuation.

**Step 1: the strip $0 < \operatorname{Re} s \leq 1$.** The alternating series (the Dirichlet eta function)

$$
\eta(s) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^s} = 1 - \frac{1}{2^s} + \frac{1}{3^s} - \dots
$$

converges for $\operatorname{Re} s > 0$ and is analytic there, because the cancellations between neighbouring terms make it converge where the series of absolute values does not. For $\operatorname{Re} s > 1$, subtracting twice the even terms from $\zeta$ gives $\eta(s) = \zeta(s) - 2\cdot2^{-s}\zeta(s)$, hence

$$
\zeta(s) = \frac{\eta(s)}{1 - 2^{1-s}} .
$$

The right-hand side is analytic for $\operatorname{Re} s > 0$ except where $1 - 2^{1-s} = 0$, that is at $s = 1 + 2\pi i k/\ln 2$ with integer $k$. At $s = 1$ the numerator is $\eta(1) = \ln 2$ and the denominator is $(s-1)\ln 2 + \dots$, so $\zeta$ has a simple pole with residue 1. At the points with $k \neq 0$ the function $\eta$ vanishes as well and $\zeta$ stays finite.

**Step 2: the half-plane $\operatorname{Re} s \leq 0$.** Riemann (1859) proved the functional equation

$$
\zeta(s) = 2^s \pi^{s-1} \sin\!\left(\frac{\pi s}{2}\right) \Gamma(1-s)\, \zeta(1-s) .
$$

For $\operatorname{Re} s \leq 0$ the right-hand side needs $\zeta$ only at $\operatorname{Re}(1-s) \geq 1$, where it is already known. (At $s = 0$ the zero of the sine cancels the pole of $\zeta(1-s)$ and gives $\zeta(0) = -1/2$.)

{{< box type="remark" title="The Gamma function" >}}
Euler's Gamma function is defined for $\operatorname{Re} s > 0$ by the integral

$$
\Gamma(s) = \int_0^\infty x^{s-1} e^{-x}\, dx .
$$

Integration by parts gives $\Gamma(s+1) = s\,\Gamma(s)$, and with $\Gamma(1) = 1$ the function interpolates the factorial, $\Gamma(n+1) = n!$. Used the other way round, $\Gamma(s) = \Gamma(s+1)/s$ continues it strip by strip to the whole plane. The continuation is analytic except for simple poles at $s = 0, -1, -2, \dots$, and it has no zeros (this follows from the reflection formula $\Gamma(s)\,\Gamma(1-s) = \pi/\sin(\pi s)$). In the functional equation the poles of $\Gamma(1-s)$ therefore sit at $s = 1, 2, 3, \dots$
{{< /box >}}

An equivalent, symmetric form of the functional equation is

$$
\pi^{-s/2}\, \Gamma\!\left(\frac{s}{2}\right) \zeta(s) = \pi^{-(1-s)/2}\, \Gamma\!\left(\frac{1-s}{2}\right) \zeta(1-s) ,
$$

a mirror symmetry about the line $\operatorname{Re} s = 1/2$.

{{< box type="key" >}}
The zeta function continues to an analytic function on the whole complex plane except for a simple pole at $s = 1$ with residue 1. The continuation is unique.
{{< /box >}}

Values such as $\zeta(0) = -1/2$ and $\zeta(-1) = -1/12$ are values of this continuation, not sums of the divergent series. The often quoted "$1 + 2 + 3 + \dots = -1/12$" is a joke: the series diverges. What is true is the value $\zeta(-1) = -1/12$ of the continuation.

## The zeta function as a conformal map

As in the course, we picture $\zeta$ by the image of a square grid ([Sec. 3.5.4](../../quantum-field-theory-in-condensed-matter/03-greens-functions/10-conformal-maps/)). The animation builds the image from right to left.

{{< video src="zeta_continuation.mp4" poster="zeta_continuation_poster.png" caption="The grid of the $s$-plane (left) and its image under $\zeta(s)$ (right). A front sweeps from $\operatorname{Re} s = 4.5$ to the left, stops at $\operatorname{Re} s = 1$ and continues into the continuation. Colours mark where a piece of a grid line comes from: $\operatorname{Re} s > 1$, where the series converges (blue), the critical strip $0 < \operatorname{Re} s < 1$ (amber) and $\operatorname{Re} s < 0$ (red). The dots are the tips of the horizontal lines. The thick amber curve is the image of the critical line $\operatorname{Re} s = 1/2$. The last frame marks $s = -1$ and its image $\zeta(-1) = -1/12$." >}}

Three features can be read off the image.

- **Far to the right** $\zeta(s) \approx 1 + 2^{-s}$, and $2^{-\sigma - it} = 2^{-\sigma} e^{-it\ln 2}$. A vertical grid line $\operatorname{Re} s = \sigma$ is mapped approximately onto a circle of radius $2^{-\sigma}$ around 1. These are the nested blue circles that shrink onto the point 1.
- **Near the pole** $\zeta(s) \approx 1/(s-1)$. Grid lines close to $s = 1$ are mapped onto large circles, as for the map $1/z$ of Fig. 3.7 of the course.
- **Right angles survive.** Wherever $\zeta' \neq 0$ the grid lines of the image cross at right angles. The red and amber parts of the image are not computed from the series, which diverges there. They are the only way to continue the blue mesh square against square.

The same question, how far an analytic function is fixed by its values on part of its domain, decides the continuation from Matsubara frequencies to real frequencies in the course ([Sec. 3.5.6](../../quantum-field-theory-in-condensed-matter/03-greens-functions/11-analytic-continuation/), and the [spin-off episode](../../analytic-functions-as-conformal-maps/06-analytic-continuation/)). There the data are a discrete set of noisy numbers and the continuation is ill-posed. Here the function is known exactly on a whole half-plane, and the eta series and the functional equation continue it in a numerically stable way.

## References

- L. Euler, "Variae observationes circa series infinitas", *Commentarii academiae scientiarum Petropolitanae* **9**, 160 (1744), presented in 1737.
- B. Riemann, "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse", *Monatsberichte der Königlichen Preußischen Akademie der Wissenschaften zu Berlin*, 671 (1859).
- E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd edition, revised by D. R. Heath-Brown (Oxford University Press, Oxford, 1986).
- H. M. Edwards, *Riemann's Zeta Function* (Academic Press, New York, 1974, reprinted by Dover, 2001).
