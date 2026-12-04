---
title: "Wick's Theorem I: time ordering and the theorem"
section: "5.2"
description: "The generalised time-ordering operator, the six-operator average of first order, and Wick's theorem as a sum over pairwise contractions."
minutes: 20
weight: 40
---
## 5.2.1 Time ordering of many operators

Inserting the series (5.10) for $\hat S(\beta)$ into the numerator of (5.11) gives

$$
G(\vb k,\tau) = -\frac{1}{\expval{\hat S(\beta)}_0}\sum_{n=0}^\infty\frac{(-1)^n}{n!}\int_0^\beta\dd\tau_1\cdots\dd\tau_n\;\expval{\hat T_\tau\bigl[\hat H_1(\tau_1)\cdots\hat H_1(\tau_n)\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)\bigr]}_0 . \tag{5.12}
$$

Here $\hat T_\tau$ is the generalised time-ordering operator. It orders the creation and annihilation operators according to their times, later times to the left, and multiplies by $(-1)^P$, where $P$ is the number of exchanges of fermion operators needed. For three fermion operators, for example,

$$
\hat T_\tau\bigl[\hat A(\tau_1)\,\hat B(\tau_2)\,\hat C(\tau_3)\bigr] =
\begin{cases}
+\hat A(\tau_1)\,\hat B(\tau_2)\,\hat C(\tau_3) & \tau_1 > \tau_2 > \tau_3 , \\
-\hat B(\tau_2)\,\hat A(\tau_1)\,\hat C(\tau_3) & \tau_2 > \tau_1 > \tau_3 , \\
+\hat C(\tau_3)\,\hat A(\tau_1)\,\hat B(\tau_2) & \tau_3 > \tau_1 > \tau_2 , \\
\quad\vdots
\end{cases}
$$

The four operators of $\hat H_1(\tau_1)$ all carry the same time. Under $\hat T_\tau$ they keep their order in (5.3), which we make explicit by giving the creators the time $\tau_1^+ = \tau_1 + 0^+$, as in (3.37).

{{< box type="insight" title="Question." >}}
What does (5.12) give in zeroth order?

{{< reveal "Answer" >}}
For $\hat H_1 = 0$, $\hat S(\beta) = 1$ and $\expval{\hat S(\beta)}_0 = 1$, so $G = -\expval{\hat T_\tau\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_0 = G^0(\vb k,\tau)$, the free Green's function (3.29) with $\vb p\to\vb k$.
{{< /reveal >}}
{{< /box >}}

With $\hat H_1$ from (5.3), the first-order term of the numerator contains

$$
\begin{aligned}
&\expval{\hat T_\tau\,\hat H_1(\tau_1)\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_0
\\
&\quad= \frac{1}{2\Omega}\sum_{\vb k',\vb k'',\vb q}V(\vb q)\,\expval{\hat T_\tau\,\hat c^\dagger_{\vb k''+\vb q}(\tau_1^+)\,\hat c^\dagger_{\vb k'-\vb q}(\tau_1^+)\,\hat c_{\vb k'}(\tau_1)\,\hat c_{\vb k''}(\tau_1)\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_0 ,
\end{aligned}
$$

the free average of a time-ordered product of six operators. The denominator is slightly simpler. To first order,

$$
\begin{aligned}
\expval{\hat S(\beta)}_0 &= 1 - \int_0^\beta\dd\tau_1\;\expval{\hat H_1(\tau_1)}_0 + \dots ,
\\
\expval{\hat H_1(\tau_1)}_0 &= \frac{1}{2\Omega}\sum_{\vb k',\vb k'',\vb q}V(\vb q)\,\expval{\hat c^\dagger_{\vb k''+\vb q}\,\hat c^\dagger_{\vb k'-\vb q}\,\hat c_{\vb k'}\,\hat c_{\vb k''}}_0 .
\end{aligned}
$$

How do we compute something like this? The key is that the averages are taken with $\hat H_0$ and that the operators evolve with $\hat H_0$. There may be a lot to calculate, but at least we know how to do it. We came across something similar in the equation of motion (3.37) ([Sec. 3.3.2](../../03-greens-functions/05-equation-of-motion/)). The big difference is that there we had Heisenberg operators and the interacting average $\expval{\dots}$, and the four-operator average could not be computed.

## 5.2.2 Statement of Wick's theorem

**Wick's theorem** reduces free averages of time-ordered products of creation and annihilation operators in the interaction picture to products of averages of pairs. We state it without proof (for a proof see Ref. (Coleman 2015, Sec. 8.4)). Let $\hat A,\hat B,\hat C,\dots,\hat Y,\hat Z$ be creation or annihilation operators in the interaction picture, each at its own time. Then

{{< box type="key" >}}
$$
\begin{split}
\expval{\hat T_\tau\bigl[\hat A\hat B\hat C\hat D\cdots\hat Y\hat Z\bigr]}_0
= {}&\expval{\hat T_\tau\hat A\hat B}_0\,\expval{\hat T_\tau\hat C\hat D}_0\cdots\expval{\hat T_\tau\hat Y\hat Z}_0
\\
&+ \zeta\,\expval{\hat T_\tau\hat A\hat C}_0\,\expval{\hat T_\tau\hat B\hat D}_0\cdots\expval{\hat T_\tau\hat Y\hat Z}_0 + \dots
\end{split} \tag{5.13}
$$
{{< /box >}}

The sum runs over all ways to split the operators into pairs, the **pairwise contractions**. Each term carries the factor $\zeta^P$, where $P$ is the number of exchanges that bring the operators into the order of the pairs, so $\pm1$ for bosons and fermions in the second line. The theorem holds because $\hat H_0$ is a one-body operator, quadratic in $\hat c$ and $\hat c^\dagger$. For our fermion operators, the average is nonzero only if there are equally many creation and annihilation operators, and only pairs of one creator and one annihilator contribute. These pairs are the Green's functions of the non-interacting system. Since $\hat H_0$ conserves momentum,

$$
\expval{\hat T_\tau\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k'}(\tau')}_0 = -\delta_{\vb k\vb k'}\,G^0(\vb k,\tau - \tau') ,
\qquad
G^0(\vb k,0^-) = \expval{\ccre{\vb k}\cann{\vb k}}_0 = n_F(\xi_{\vb k}) , \tag{5.14}
$$

where the second relation, from (3.29), covers the contractions within one $\hat H_1(\tau_1)$.

## References

- P. Coleman, *Introduction to Many-Body Physics* (Cambridge University Press, Cambridge, 2015).
