---
title: "Feynman Rules II: zeroth and first order"
section: "5.4"
description: "The rules at work: the Hartree and the Fock diagram with their labels, loops and prefactors, the first-order self-energy with spin, and why the frequency of the interaction line does not matter yet."
minutes: 20
weight: 90
---
## 5.4.3 Zeroth and first order

Let us try the rules of [Sec. 5.4.2](../08-feynman-rules/).

**Zeroth order.** No wavy line and one propagator line: $G(\vb k,i\omega_n) = G^0(\vb k,i\omega_n) = (i\omega_n - \xi_{\vb k})^{-1}$. There are no internal variables.

**First order.** One wavy line and three propagator lines. Two of the lines are external, and the third one has to close the remaining open ends of the two vertices. There are two ways to do this (Fig. 5.7a): the internal line connects the two ends of the wavy line, or it closes on one of them. These are the Fock and the Hartree diagram of Fig. 5.4. Rule (ii) gives the labels of Fig. 5.7b. In the Fock diagram the internal line carries $\vb k - \vb q$ with a free $\vb q$. In the Hartree diagram the wavy line cannot transfer anything, and the loop carries a free $\vb k'$. Rules (iii) to (vi) then give

$$
\begin{split}
G^{(1)}_{\mathrm{Fock}}(\vb k,i\omega_n) &= -\,G^0(\vb k,i\omega_n)^2\;\frac{1}{\beta\Omega}\sum_{\vb q,n'}V(\vb q)\,G^0(\vb k - \vb q,i\omega_{n'})\,e^{i\omega_{n'}0^+} ,
\\
G^{(1)}_{\mathrm{Hartree}}(\vb k,i\omega_n) &= +(2s+1)\,G^0(\vb k,i\omega_n)^2\;V(0)\,\frac{1}{\beta\Omega}\sum_{\vb k',n'}G^0(\vb k',i\omega_{n'})\,e^{i\omega_{n'}0^+} .
\end{split} \tag{5.20}
$$

{{< fig src="fig5-7.svg" alt="(a) Two external legs meeting a vertical wavy line: the internal line either connects the two ends of the wavy line or closes on one of them as a loop. (b) The labelled Fock diagram, internal line k minus q, n = 1, F = 0, prefactor minus 1, and the labelled Hartree diagram, loop k prime, wavy line q = 0, n = 1, F = 1, prefactor plus (2s+1). (c) Spin: the Hartree loop carries its own spin sigma prime, the Fock line keeps the external spin sigma." caption=`**Figure 5.7:** First order with the Feynman rules. (a) Rule (i): the internal line connects the two ends of the wavy line, or it closes on one of them. (b) Rule (ii): labels of the Fock and the Hartree diagram, with the number of loops $F$ and the prefactor of rule (iv). (c) Spin: the loop of the Hartree diagram has its own spin $\sigma'$, which is summed over, while the line of the Fock diagram keeps the external spin $\sigma$.` >}}

The frequency sums are the equal-time Green's functions discussed above. By (5.14),

$$
\frac1\beta\sum_{n'}G^0(\vb k',i\omega_{n'})\,e^{i\omega_{n'}0^+} = G^0(\vb k',\tau = 0^-) = n_F(\xi_{\vb k'}) ,
$$

and the two diagrams add up to

{{< box type="key" >}}
$$
\begin{split}
G(\vb k,i\omega_n) &= G^0(\vb k,i\omega_n) + G^0(\vb k,i\omega_n)\,\Sigma^{(1)}(\vb k)\,G^0(\vb k,i\omega_n) + \mathcal O(V^2) ,
\\
\Sigma^{(1)}(\vb k) &= \frac1\Omega\sum_{\vb q}\bigl[(2s+1)\,V(0) - V(\vb q)\bigr]\,n_F(\xi_{\vb k - \vb q}) .
\end{split} \tag{5.21}
$$
{{< /box >}}

This is the Hartree-Fock result (5.19), now with spin. We arrived at it after half a page, instead of pages of permutations and contractions. Three comments are in order.

**Frequency of the interaction line.** In the Fock diagram the wavy line carries the frequency $i\omega_n - i\omega_{n'}$, but nothing depends on it. The unscreened Coulomb interaction, for example, is instantaneous and does not depend on frequency, $V_C(\vb q,i\nu_m) = V_C(\vb q)$.

**Spin.** You may have spotted the factor $2s+1$ in the Hartree term, which was absent in (5.19). The reason is the internal sum over the spin $\sigma'$ of the loop, which we have now carried out. Such a sum does not occur in the Fock term, because the spin is conserved along a propagator line, and the internal line of the Fock diagram is connected to the external spin $\sigma$ (Fig. 5.7c).

**Hartree versus Fock.** In the Fock diagram the momentum sum depends on the form of $V(\vb q)$. The Hartree expression is easier, and both its momentum sum and its frequency sum can be carried out explicitly. Above we took a shortcut through $\tau = 0^-$ for the frequency sum. From second order on there is no such shortcut, and we need a technique for sums over Matsubara frequencies. You might want to have the tools of [Sec. 3.5.1](../../03-greens-functions/08-complex-analysis-tools/) at hand.
