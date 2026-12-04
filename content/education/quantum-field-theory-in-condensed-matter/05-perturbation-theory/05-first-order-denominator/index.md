---
title: "Wick's Theorem II: the first order of the denominator"
section: "5.2"
description: "Wick's theorem at work on the first order of the partition function ratio, the direct and exchange terms, and a first look at Feynman diagrams."
minutes: 20
weight: 50
---
## 5.2.3 Example: the first order of the denominator

Let us check the first-order term of $\expval{\hat S(\beta)}_0$ for practice. In $\expval{\ccre{\vb k''+\vb q}\,\ccre{\vb k'-\vb q}\,\cann{\vb k'}\,\cann{\vb k''}}_0$ each creator must be paired with an annihilator, and there are two options (Fig. 5.3a). In option 1 the outer and the inner pair are contracted. This needs two exchanges, an even number, and the momenta must agree, $\vb k''+\vb q = \vb k''$ and $\vb k'-\vb q = \vb k'$, so $\vb q = 0$. In option 2 the first creator is paired with $\cann{\vb k'}$ and the second with $\cann{\vb k''}$. This needs one exchange, and the momenta require $\vb k' = \vb k''+\vb q$. With (5.14),

$$
\expval{\ccre{\vb k''+\vb q}\,\ccre{\vb k'-\vb q}\,\cann{\vb k'}\,\cann{\vb k''}}_0
= \underbrace{\delta_{\vb q,0}\;n_F(\xi_{\vb k''})\,n_F(\xi_{\vb k'})}_{\text{option 1}}
\;-\; \underbrace{\delta_{\vb k',\vb k''+\vb q}\;n_F(\xi_{\vb k''})\,n_F(\xi_{\vb k'})}_{\text{option 2}} .
$$

To obtain $\expval{\hat S(\beta)}_0$ we still have to sum over $\vb k'$, $\vb k''$, $\vb q$ and integrate over $\tau_1$, which only gives a factor $\beta$ here:

$$
\begin{split}
\expval{\hat S(\beta)}_0 &= 1 - \frac{\beta}{2\Omega}\Bigl[V(0)\,N_0^2 - \sum_{\vb k',\vb k''}V(\vb k' - \vb k'')\,n_F(\xi_{\vb k'})\,n_F(\xi_{\vb k''})\Bigr] + \dots ,
\\
N_0 &= \sum_{\vb k}n_F(\xi_{\vb k}) .
\end{split} \tag{5.15}
$$

The bracket divided by $2\Omega$ is the first-order energy of the free Fermi gas, with a direct (Hartree) and an exchange (Fock) term, and $\mathcal Z/\mathcal Z_0\approx1 - \beta\expval{\hat H_1}_0$ is the expansion of $e^{-\beta\expval{\hat H_1}_0}$.

{{< fig src="fig5-3.svg" alt="(a) The operator string of H_1 with two bracket patterns: option 1 pairs the outer and the inner operators, option 2 pairs crossed. (b) The diagrams: option 1 two closed loops joined by a vertical wavy line V(0), option 2 one loop with the wavy line across it." caption=`**Figure 5.3:** First order of $\expval{\hat S(\beta)}_0$. (a) The two complete pairings of the four operators of $\hat H_1$. (b) The corresponding diagrams: each pair is a closed line (a free Green's function at equal times), the wavy line is the interaction. Option 1 has $\vb q = 0$, in option 2 the interaction carries $\vb q = \vb k' - \vb k''$.` >}}

**Sneak preview.** The resulting sums can be translated into a cartoon language (Fig. 5.3b): every contraction becomes a line, every interaction a wavy line, and momentum is conserved where they meet. We will see that these sketches are more than mere visualisations of the algebraic terms. Together with a set of rules for how to draw them, they are a means to derive the terms of the perturbative series to any order. These are the **Feynman diagrams**.

{{< box type="key" title="Insight at this point." >}}
- The Taylor expansion of $\hat S(\beta)$ in the interaction defines the perturbative order.
- Wick's theorem computes the free averages of time-ordered products of $\hat c$ and $\hat c^\dagger$ (in the interaction picture) as a sum over products of all pairwise contractions.
- The result is a sum of integrals over products of non-interacting Green's functions $G^0$ and interactions $V(\vb q)$ for each perturbative order.

Digest how useful the interaction picture turned out to be in connection with Wick's theorem: the Heisenberg operators of [Chapter 3](../../03-greens-functions/) would not have allowed any of this.
{{< /box >}}

Before we turn to the diagrams, we will see that we do not need to compute all terms of the numerator and the denominator of (5.12), because many of them cancel.
