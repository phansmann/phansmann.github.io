---
title: "Higher Orders II: Dyson equation and self-energy"
section: "5.6"
description: "Summing the repetitions of a diagram to all orders gives the Dyson equation, the self-energy as the sum of one-particle irreducible diagrams, and why perturbation theory for G and for the self-energy are not the same."
minutes: 20
weight: 130
---
## 5.6.3 Type A: repetitions and the Dyson equation

Repetitions are easy to imagine up to arbitrary order. Take the Hartree diagram only:

{{< fig src="eq-hartree-chain.svg" width="610" alt="Equation: the double line equals the single line, plus the line with one Hartree insertion, plus the line with two, three and four Hartree insertions in a row, plus dots." >}}

The **double propagator line** on the left stands for the sum, an interacting Green's function $G(\vb k,i\omega_n)$. The series can be summed, because everything behind the first Hartree insertion is the full series again:

{{< fig src="eq-hartree-sum.svg" width="600" alt="Equation: the double line equals the single line plus a line with one Hartree insertion followed by the bracket (single line plus one insertion plus two insertions plus dots), which equals the single line plus one Hartree insertion followed by a double line." >}}

In formulas, a chain of $m$ Hartree insertions has $n = m$ and $F = m$, and by (5.25) each insertion contributes the same factor $\Sigma_{\mathrm H}$ between two factors $G^0$. The series is geometric,

{{< fig src="eq5-29.svg" width="730" alt="Equation 5.29: G equals G^0 times the sum over m from 0 to infinity of (Sigma_H G^0) to the m, equals G^0 plus G^0 Sigma_H G, hence G(k, i omega_n) = 1 over (i omega_n minus xi_k minus Sigma_H). Second line: Sigma_H, drawn as the Hartree diagram without external legs, equals (2s+1) V(0) n_0." >}}

This is our first **diagram for a self-energy**. It looks like a diagram of the Green's function without external propagator lines. We have summed the geometric series formally. The result remains meaningful where the series does not converge, close to the pole of $G^0$.

We can easily generalise this to all type A diagrams. Let a circle with the symbol $\Sigma$ stand for the sum of all pieces that can be repeated along the line. Then

{{< fig src="eq-sigma-chain.svg" width="596" alt="Equation: the double line equals the single line plus the line with one, two and three Sigma circles in a row plus dots, which equals the single line plus a line with one Sigma circle followed by the bracket (single line plus one circle plus two circles plus dots)." >}}

and therefore

{{< box type="key" >}}
{{< fig src="eq5-30.svg" width="700" alt="Equation 5.30: the double line equals the single line plus a line with a Sigma circle followed by a double line, equivalent to G(k, i omega_n) = 1 over (i omega_n minus xi_k minus Sigma(k, i omega_n))." >}}
{{< /box >}}

This is the **Dyson equation** (3.43) with the Green's function (3.42), now as a statement about diagrams. In [Sec. 3.3.3](../../03-greens-functions/06-self-energy/) the self-energy was defined through the equation of motion and contained the unknown two-particle Green's function. Now we know how to compute it order by order.

## 5.6.4 The self-energy: one-particle irreducible diagrams

It is much more common to work on the level of the self-energy than on the level of the Green's function. Drawing and computing self-energy diagrams is the same as for Green's functions. We just need to chop off the external legs,

{{< fig src="eq-chop-legs.svg" width="224" alt="The Fock diagram of the Green's function, with its two external lines, becomes the Fock self-energy diagram with short chopped legs." >}}

The rules of [Sec. 5.4.2](../08-feynman-rules/) apply unchanged, with $2n - 1$ propagator lines and without the two factors $G^0(\vb k,i\omega_n)$ of the external lines. The external momentum and frequency enter and leave through the open vertices.

**Attention.** A given self-energy $\Sigma$ generates all the corresponding type A diagrams of the Green's function through the Dyson equation. Diagrams of type A must therefore not be included in $\Sigma$, as this would lead to **double counting**. More precisely, type A diagrams are called **one-particle reducible**: they fall apart when one single internal $G^0$ line is cut (Fig. 5.12). Hence

{{< box type="key" >}}
$\Sigma$ is the sum of all **one-particle irreducible** diagrams without external legs.
{{< /box >}}

In first order these are the Hartree and the Fock diagram, which give $\Sigma^{(1)}$ of (5.21). In second order the four diagrams of type A drop out, and the six diagrams of types B and C remain.

{{< fig src="fig5-12.svg" alt="Top: two Hartree insertions in a row, the line between them cut by scissors, fall into two pieces, labelled two pieces: reducible, type A, not part of Sigma. Bottom: a Hartree diagram with a Hartree insertion on its loop, the loop cut by scissors, stays in one piece, labelled one piece: irreducible, part of Sigma." caption=`**Figure 5.12:** The scissors test. Top: a diagram of type A falls into two pieces when one internal line is cut. It is one-particle reducible and not part of $\Sigma$. Bottom: a diagram of type B stays in one piece, whichever line is cut.` >}}

**Important remark.** Digest that perturbation theory on the level of the Green's function is different from perturbation theory on the level of the self-energy in the same order of the interaction. Take Hartree-Fock as an example:

{{< fig src="eq5-31.svg" width="676" alt="Equation 5.31: G^(1), the single line plus the line with a Hartree insertion plus the line with a Fock insertion, is not equal to G[Sigma^(1)], the single line plus a single line followed by (Hartree plus Fock self-energy diagram) followed by a double line." >}}

The left-hand side is the Green's function to first order (5.21). The right-hand side, $G[\Sigma^{(1)}] = (i\omega_n - \xi_{\vb k} - \Sigma^{(1)}(\vb k))^{-1}$, is the solution of the Dyson equation with the self-energy to first order. It contains diagrams of all orders, namely every chain of Hartree and Fock insertions. The difference is not a detail: $G^{(1)}$ has a double pole at the unperturbed energy $i\omega_n = \xi_{\vb k}$, which the Lehmann representation of [Sec. 3.4](../../03-greens-functions/07-lehmann-representation/) does not allow, while $G[\Sigma^{(1)}]$ has a simple pole at the shifted energy $\xi_{\vb k} + \Sigma^{(1)}(\vb k)$ ([Exercise 5.4](../problems/)).
