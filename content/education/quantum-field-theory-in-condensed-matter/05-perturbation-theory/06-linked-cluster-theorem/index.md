---
title: "The Linked-Cluster Theorem I: disconnected diagrams cancel"
section: "5.3"
description: "The Green's function to first order in the interaction, the six contractions of the six-operator average, and why the disconnected terms cancel against the denominator in all orders."
minutes: 25
weight: 60
---
## 5.3.1 Zeroth and first order

We take a very concrete approach and compute the perturbative orders explicitly. In zeroth order in $V$ we found $G = G^0$. To first order, $\hat S(\beta)\approx1 - \int_0^\beta\dd\tau_1\hat H_1(\tau_1)$, and (5.11) becomes

$$
G(\vb k,\tau) \approx \frac{
\overbrace{-\expval{\hat T_\tau\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_0}^{\text{②}\;=\;G^0(\vb k,\tau)}
\;+\;
\overbrace{\int_0^\beta\dd\tau_1\,\expval{\hat T_\tau\,\hat H_1(\tau_1)\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_0}^{\text{③}}
}{
\underbrace{\expval{1}_0}_{\text{①}\;=\;1}
\;\underbrace{-\int_0^\beta\dd\tau_1\,\expval{\hat H_1(\tau_1)}_0}_{\text{④}}
} . \tag{5.16}
$$

Terms ① and ② are of order $V^0$, terms ③ and ④ of order $V$.

{{< box type="insight" title="Question." >}}
Rewrite (5.16) to obtain a $G(\vb k,\tau)$ that contains only terms up to first order in $V$.

{{< reveal "Answer" >}}
With $1/(1 + x) = 1 - x + \mathcal O(x^2)$,

$$
G(\vb k,\tau) = \bigl(\text{②} + \text{③}\bigr)\bigl(1 - \text{④}\bigr) + \mathcal O(V^2) = \text{②} + \bigl(\text{③} - \text{②}\,\text{④}\bigr) + \mathcal O(V^2) .
$$
{{< /reveal >}}
{{< /box >}}

Term ④ we computed in [Sec. 5.2.3](../05-first-order-denominator/). Term ③ contains the six-operator average of [Sec. 5.2.1](../04-wicks-theorem/). Its three annihilators $\cann{\vb k'}$, $\cann{\vb k''}$, $\cann{\vb k}$ can be paired with the three creators $\ccre{\vb k''+\vb q}$, $\ccre{\vb k'-\vb q}$, $\ccre{\vb k}$ in $3! = 6$ ways, listed in Table 5.1. The sign of each term follows from the number of exchanges in Wick's theorem (5.13), and the factors from (5.14) ([Exercise 5.3](../problems/)).

| option | $\hat c_{\vb k}(\tau)$ with | $\hat c^\dagger_{\vb k}(0)$ with | third pair | contribution |
|:-:|:--|:--|:--|:--|
| 1 | $\hat c^\dagger_{\vb k}(0)$ | $\hat c_{\vb k}(\tau)$ | $\ccre{\vb k''+\vb q}\cann{\vb k''}$, $\ccre{\vb k'-\vb q}\cann{\vb k'}$ | $-\delta_{\vb q,0}\,G^0(\vb k,\tau)\,n_{\vb k'}n_{\vb k''}$ |
| 2 | $\hat c^\dagger_{\vb k}(0)$ | $\hat c_{\vb k}(\tau)$ | $\ccre{\vb k''+\vb q}\cann{\vb k'}$, $\ccre{\vb k'-\vb q}\cann{\vb k''}$ | $+\delta_{\vb k',\vb k''+\vb q}\,G^0(\vb k,\tau)\,n_{\vb k'}n_{\vb k''}$ |
| 3 | $\ccre{\vb k''+\vb q}$ | $\cann{\vb k''}$ | $\ccre{\vb k'-\vb q}\cann{\vb k'}$ | $+\delta_{\vb q,0}\,\delta_{\vb k'',\vb k}\;\Gamma\,n_{\vb k'}$ |
| 4 | $\ccre{\vb k'-\vb q}$ | $\cann{\vb k'}$ | $\ccre{\vb k''+\vb q}\cann{\vb k''}$ | $+\delta_{\vb q,0}\,\delta_{\vb k',\vb k}\;\Gamma\,n_{\vb k''}$ |
| 5 | $\ccre{\vb k''+\vb q}$ | $\cann{\vb k'}$ | $\ccre{\vb k'-\vb q}\cann{\vb k''}$ | $-\delta_{\vb k',\vb k}\,\delta_{\vb k'',\vb k-\vb q}\;\Gamma\,n_{\vb k-\vb q}$ |
| 6 | $\ccre{\vb k'-\vb q}$ | $\cann{\vb k''}$ | $\ccre{\vb k''+\vb q}\cann{\vb k'}$ | $-\delta_{\vb k'',\vb k}\,\delta_{\vb k',\vb k+\vb q}\;\Gamma\,n_{\vb k+\vb q}$ |

**Table 5.1:** The six complete contractions of the six-operator average in $\expval{\hat T_\tau\,\hat H_1(\tau_1)\,\cann{\vb k}(\tau)\,\ccre{\vb k}(0)}_0$ ([Sec. 5.2.1](../04-wicks-theorem/)), for fixed $\vb k'$, $\vb k''$, $\vb q$ and $0<\tau_1,\tau<\beta$. Creators of $\hat H_1$ at $\tau_1^+$, annihilators at $\tau_1$, with $n_{\vb k} = n_F(\xi_{\vb k})$ and $\Gamma = G^0(\vb k,\tau - \tau_1)\,G^0(\vb k,\tau_1)$. Options 1 and 2 are disconnected, options 3 and 4 give the Hartree term, options 5 and 6 the Fock term.

In options 1 and 2 the external operators $\cann{\vb k}(\tau)$ and $\ccre{\vb k}(0)$ are contracted with each other, and $\hat H_1(\tau_1)$ is contracted with itself. These terms are products of $-G^0(\vb k,\tau)$ with the two options of [Sec. 5.2.3](../05-first-order-denominator/). After the sums and the $\tau_1$ integral they give exactly $\text{②}\,\text{④} = G^0(\vb k,\tau)\bigl(-\beta\expval{\hat H_1}_0\bigr)$. The two disconnected options of ③ are therefore cancelled precisely by the term $-\text{②}\,\text{④}$ that came from the denominator.

## 5.3.2 Disconnected diagrams cancel

Such a cancellation happens in all orders. It occurs for all terms that, in diagrammatic form, are products of a part attached to the external operators and a disconnected part made of $\hat H_1$ alone. This is the **linked-cluster theorem** (sometimes called the cancellation theorem):

{{< box type="key" >}}
$$
G(\vb k,\tau) = -\expval{\hat T_\tau\,\hat S(\beta)\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_{0,\,\mathrm{connected}} , \tag{5.17}
$$
{{< /box >}}

where only the contractions are kept in which every $\hat H_1(\tau_j)$ is linked to the external operators through a chain of contractions. The denominator $\expval{\hat S(\beta)}_0$ drops out.

**Why it works.** Consider the term of order $n$ in the numerator of (5.12). Each Wick contraction links some number $m$ of the $n$ factors $\hat H_1(\tau_j)$ to the external operators, while the other $n - m$ are contracted only among themselves. Since the factors $\hat H_1(\tau_j)$ are identical, bosonic, and integrated over the same interval, all $\binom nm$ choices of which factors are linked give the same value. With $\frac{1}{n!}\binom nm = \frac{1}{m!}\frac{1}{(n-m)!}$, the double sum over $n$ and $m$ factorises,

$$
\begin{aligned}
\sum_{n=0}^\infty\frac{(-1)^n}{n!}\int\expval{\dots}_0 = {}&\Bigl[\sum_{m=0}^\infty\frac{(-1)^m}{m!}\int\expval{\hat T_\tau\,\hat H_1\cdots\hat H_1\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_{0,\,\mathrm{connected}}\Bigr]
\\
&\times\Bigl[\sum_{l=0}^\infty\frac{(-1)^l}{l!}\int\expval{\hat T_\tau\,\hat H_1\cdots\hat H_1}_0\Bigr] ,
\end{aligned}
$$

and the second bracket is $\expval{\hat S(\beta)}_0$. For a full proof see Ref. (Coleman 2015, Sec. 8.5.3).

## References

- P. Coleman, *Introduction to Many-Body Physics* (Cambridge University Press, Cambridge, 2015).
