---
title: "The Perturbative Series III: the Green's function as a free average"
section: "5.1"
description: "Translating the interacting thermal Green's function into the interaction picture: a ratio of averages in the non-interacting system with the S operator inside."
minutes: 20
weight: 30
---
## 5.1.4 The Green's function as a free average

We now use this series in powers of $\hat H_1$ to express the Green's function of the interacting system. We recall its definition (3.23) in momentum space ([Sec. 3.2.1](../../03-greens-functions/04-thermal-greens-function/)). For a translation-invariant system it is diagonal in $\vb k$, and we take both times in $[0,\beta)$,

$$
G(\vb k;\tau,\tau') = -\frac{1}{\mathcal Z}\Tr\Bigl[e^{-\beta\hat H}\,\hat T_\tau\,\hat c_{\vb k,H}(\tau)\,\hat c^\dagger_{\vb k,H}(\tau')\Bigr] ,
\qquad
\mathcal Z = \Tr e^{-\beta\hat H} .
$$

We translate everything into the interaction picture.

**Step 1: the Boltzmann factor.** By (5.5), $e^{-\beta\hat H} = e^{-\beta\hat H_0}\,\hat S(\beta)$, and therefore also $\mathcal Z = \Tr[e^{-\beta\hat H_0}\hat S(\beta)]$.

**Step 2: the operators.** We use (5.7) for both operators. For $\tau > \tau'$ the trace contains

$$
\begin{aligned}
e^{-\beta\hat H}\,\hat c_{\vb k,H}(\tau)\,\hat c^\dagger_{\vb k,H}(\tau')
&= e^{-\beta\hat H_0}\,\hat S(\beta)\,\hat S^{-1}(\tau)\,\hat c_{\vb k}(\tau)\,\hat S(\tau)\,\hat S^{-1}(\tau')\,\hat c^\dagger_{\vb k}(\tau')\,\hat S(\tau')
\\
&= e^{-\beta\hat H_0}\,\underbrace{\hat S(\beta,\tau)}_{\beta > \tau_j > \tau}\,\hat c_{\vb k}(\tau)\,\underbrace{\hat S(\tau,\tau')}_{\tau > \tau_j > \tau'}\,\hat c^\dagger_{\vb k}(\tau')\,\underbrace{\hat S(\tau',0)}_{\tau' > \tau_j > 0} ,
\end{aligned}
$$

where we used the group properties (5.6).

**Step 3: time ordering.** Each S operator is a time-ordered series in $\hat H_1(\tau_j)$ with the times $\tau_j$ indicated below it. All operators in this product therefore already stand in time order, later times to the left. Under $\hat T_\tau$ we may write them in any order, and since $\hat T_\tau\exp$ of a sum of integrals over adjacent intervals is the product of the time-ordered exponentials, $\hat S(\beta,\tau)\,\hat S(\tau,\tau')\,\hat S(\tau',0)$ combines into $\hat S(\beta) = \hat S(\beta,0)$:

$$
e^{-\beta\hat H}\,\hat c_{\vb k,H}(\tau)\,\hat c^\dagger_{\vb k,H}(\tau') = e^{-\beta\hat H_0}\;\hat T_\tau\Bigl[\hat S(\beta)\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(\tau')\Bigr] .
$$

For $\tau' > \tau$ the same steps, with the order of the two operators and the sign $\zeta$ of $\hat T_\tau$ exchanged, give the same result. The definition of $\hat T_\tau$ alone thus explains why $\hat S^{-1}(\tau)$ and $\hat S(\tau)$ seem to cancel. With $\tau' = 0$ and the **non-interacting average**

$$
\expval{\dots}_0 = \frac{\Tr\bigl[e^{-\beta\hat H_0}\dots\bigr]}{\Tr e^{-\beta\hat H_0}} ,
$$

we obtain

{{< box type="key" >}}
$$
G(\vb k,\tau) = -\,\frac{\expval{\hat T_\tau\,\hat S(\beta)\,\hat c_{\vb k}(\tau)\,\hat c^\dagger_{\vb k}(0)}_0}{\expval{\hat S(\beta)}_0} ,
\qquad
\hat S(\beta) = \hat T_\tau\exp\Bigl(-\int_0^\beta\dd\tau'\;\hat H_1(\tau')\Bigr) . \tag{5.11}
$$
{{< /box >}}

What we have achieved here is a formula for the interacting Green's function in terms of

- (i) expectation values in the **non-interacting** system, $\expval{\dots}_0$, of operators in the interaction picture, and
- (ii) a **Taylor series in the interaction** through $\hat S(\beta)$.

Until here we have only rewritten the problem, but in a very clever way. The denominator has a meaning of its own: $\expval{\hat S(\beta)}_0 = \mathcal Z/\mathcal Z_0$ is the ratio of the interacting and the non-interacting partition function.
