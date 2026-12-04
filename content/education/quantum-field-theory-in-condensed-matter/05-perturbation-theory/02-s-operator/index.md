---
title: "The Perturbative Series II: the S operator as a time-ordered exponential"
section: "5.1"
description: "The differential equation of the S operator, its solution by iteration, and why the nested integrals become a time-ordered exponential."
minutes: 20
weight: 20
---
## 5.1.3 The S operator as a time-ordered exponential

We would like an expression for $\hat S$ that shows its explicit dependence on $\hat H_1$. After all, our goal is a series in powers of $\hat H_1$.

{{< box type="insight" title="Question." >}}
What is $\partial_\tau\hat S(\tau)$?

{{< reveal "Answer" >}}
Since $\hat H_0$ commutes with its own exponential,

$$
\begin{aligned}
\partial_\tau\hat S(\tau) &= \hat H_0\,e^{\hat H_0\tau}e^{-\hat H\tau} - e^{\hat H_0\tau}\,\hat H\,e^{-\hat H\tau}
= e^{\hat H_0\tau}\,(\hat H_0 - \hat H)\,e^{-\hat H\tau}
\\
&= -\,e^{\hat H_0\tau}\,\hat H_1\,e^{-\hat H_0\tau}\;e^{\hat H_0\tau}\,e^{-\hat H\tau} ,
\end{aligned}
$$

where we inserted $1 = e^{-\hat H_0\tau}e^{\hat H_0\tau}$.
{{< /reveal >}}
{{< /box >}}

The interaction appears automatically in the interaction picture, $\hat H_1(\tau) = e^{\hat H_0\tau}\hat H_1e^{-\hat H_0\tau}$, and

{{< box type="key" >}}
$$
\partial_\tau\hat S(\tau) = -\,\hat H_1(\tau)\,\hat S(\tau) ,
\qquad \hat S(0) = 1 . \tag{5.8}
$$
{{< /box >}}

If $\hat H_1(\tau)$ were a number, the solution would be $\exp(-\int_0^\tau\dd\tau'\hat H_1(\tau'))$. But $\hat H_1(\tau)$ is an operator, and at different times it does not commute with itself. We integrate (5.8) from $0$ to $\tau$,

$$
\hat S(\tau) = 1 - \int_0^\tau\dd\tau_1\;\hat H_1(\tau_1)\,\hat S(\tau_1) ,
$$

and solve this integral equation by iteration: we insert it into itself,

$$
\hat S(\tau) = 1 - \int_0^\tau\dd\tau_1\;\hat H_1(\tau_1)\Bigl(1 - \int_0^{\tau_1}\dd\tau_2\;\hat H_1(\tau_2)\,\hat S(\tau_2)\Bigr) = \dots ,
$$

and obtain

$$
\hat S(\tau) = 1 + \sum_{n=1}^\infty(-1)^n\int_0^\tau\dd\tau_1\int_0^{\tau_1}\dd\tau_2\cdots\int_0^{\tau_{n-1}}\dd\tau_n\;\hat H_1(\tau_1)\,\hat H_1(\tau_2)\cdots\hat H_1(\tau_n) . \tag{5.9}
$$

The integration domain is $\tau > \tau_1 > \tau_2 > \dots > \tau_n > 0$, and in the integrand the operators stand in this order: later times to the left. We would like to shift the upper boundary of each integral from $\tau_{j-1}$ to $\tau$. For $n = 2$ the nested domain is the lower triangle of the square $[0,\tau]^2$ (Fig. 5.2). The upper triangle gives the same integral if we also reorder the operators in the integrand, so that the later time stands to the left. This is what the **imaginary-time ordering operator** $\hat T_\tau$ of [Chapter 3](../../03-greens-functions/04-thermal-greens-function/) does:

$$
\int_0^\tau\dd\tau_1\int_0^{\tau_1}\dd\tau_2\;\hat H_1(\tau_1)\,\hat H_1(\tau_2) = \frac12\int_0^\tau\dd\tau_1\int_0^\tau\dd\tau_2\;\hat T_\tau\bigl[\hat H_1(\tau_1)\,\hat H_1(\tau_2)\bigr] .
$$

$\hat H_1$ contains an even number of fermion operators, so the reordering produces no sign. At order $n$ the cube $[0,\tau]^n$ consists of $n!$ domains, one for each ordering of $\tau_1,\dots,\tau_n$, and after time ordering each of them gives the same contribution. Hence

{{< fig src="fig5-2.webp" width="300" alt="The square with corners 0 and tau in the tau_1, tau_2 plane, divided by its diagonal into a lower triangle tau_1 greater than tau_2 and an upper triangle tau_2 greater than tau_1." caption=`**Figure 5.2:** Integration domain of the term $n = 2$ in (5.9). The nested integral covers the lower triangle $\tau_1 > \tau_2$. The upper triangle is its mirror image and gives the same contribution once the operators are time ordered.` >}}

{{< box type="key" >}}
$$
\begin{split}
\hat S(\tau) &= 1 + \sum_{n=1}^\infty\frac{(-1)^n}{n!}\int_0^\tau\dd\tau_1\cdots\int_0^\tau\dd\tau_n\;\hat T_\tau\bigl[\hat H_1(\tau_1)\cdots\hat H_1(\tau_n)\bigr]
\\
&= \hat T_\tau\exp\Bigl(-\int_0^\tau\dd\tau'\;\hat H_1(\tau')\Bigr) .
\end{split} \tag{5.10}
$$
{{< /box >}}

No need to be confused by the time-ordered exponential: it is only a short-hand for the series, with the time-ordering operator acting on each order of the Taylor expansion of the exponential. The same steps give $\hat S(\tau_2,\tau_1) = \hat T_\tau\exp(-\int_{\tau_1}^{\tau_2}\dd\tau'\hat H_1(\tau'))$ for $\tau_2\ge\tau_1$. For the following discussion see also Refs. (Coleman 2015, Sec. 5.1 and Ch. 8) and (Abrikosov, Gorkov and Dzyaloshinski 1975).

## References

- A. A. Abrikosov, L. P. Gorkov and I. E. Dzyaloshinski, *Methods of Quantum Field Theory in Statistical Physics* (Dover Publications, New York, 1975).
- P. Coleman, *Introduction to Many-Body Physics* (Cambridge University Press, Cambridge, 2015).
