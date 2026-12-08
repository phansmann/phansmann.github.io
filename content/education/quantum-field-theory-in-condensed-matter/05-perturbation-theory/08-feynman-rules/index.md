---
title: "Feynman Rules I: the ingredients and the rules"
section: "5.4"
description: "Propagator lines and interaction lines in momentum and frequency space, the rules to draw and to compute the diagrams of the Green's function, and where the factors, signs and convergence factors come from."
minutes: 20
weight: 80
---
The three steps are done. The first-order calculation of [Sec. 5.3](../06-linked-cluster-theorem/) has also shown how tedious the bookkeeping of contractions, signs and momentum sums becomes. The concept of this section is to derive the terms of order $n$ of the Green's function, and later of the self-energy ([Sec. 5.6](../13-dyson-equation-and-self-energy/)), by drawing diagrams and translating them into algebraic expressions. We formulate the rules in momentum and frequency space, where the conservation laws are most useful. From here on we carry the spin again. The interaction (5.3) acts between particles of any spin and does not flip it,

$$
\hat H_1 = \frac{1}{2\Omega}\sum_{\sigma\sigma'}\sum_{\vb k',\vb k'',\vb q}V(\vb q)\;\ccre{\vb k''+\vb q\,\sigma}\,\ccre{\vb k'-\vb q\,\sigma'}\,\cann{\vb k'\sigma'}\,\cann{\vb k''\sigma} ,
$$

and $G^0$ does not depend on the spin.

## 5.4.1 Ingredients

The diagrams are built from two elements (Fig. 5.6).

**The propagator line.** A solid line with an arrow stands for the non-interacting Green's function $G^0(\vb k,i\omega_n)$ of (5.2). It comes from one contraction (5.14), runs from the creator to the annihilator, and carries a momentum, a fermionic Matsubara frequency and a spin. The arrow gives the direction in which they flow. A line with the labels $\vb k,i\omega_n$ that is read against its arrow carries $-\vb k,-i\omega_n$.

**The interaction line.** A wavy line stands for the two-particle interaction $V(\vb q)$. Its two ends are the **vertices**. At each vertex one propagator line enters and one leaves, the annihilator and the creator of one of the two particles in (5.3), and the wavy line transfers the momentum $\vb q$ from one particle to the other. If $V(\vb q)$ is even in $\vb q$, the wavy line needs no arrow, which is also true for phonons. Since a fermionic frequency enters and another one leaves at each vertex, the wavy line carries their difference, a bosonic Matsubara frequency $i\nu_m$ with $\nu_m = 2m\pi/\beta$. Our $V$ does not depend on it. What an interaction $V(\vb q,i\nu_m)$ would mean we will see in [Sec. 5.5.4](../11-second-order-bubble/).

{{< fig src="fig5-6.svg" alt="(a) A horizontal line with an arrow from c-dagger to c, labelled k, i omega_n, and the formula G^0 = 1 over (i omega_n minus xi_k). (b) Two incoming and two outgoing lines meeting at two vertices joined by a horizontal wavy line V(q), with the transfer q, i nu_m marked by an arrow." caption=`**Figure 5.6:** The two elements of a diagram in momentum and frequency space. (a) Propagator line: the free Green's function, from the creator to the annihilator. (b) Interaction line with its two vertices. Momentum and frequency are conserved at each vertex. The wavy line transfers the momentum $\vb q$ and the bosonic frequency $i\nu_m$.` >}}

## 5.4.2 The rules

The rules come in two parts. The first tells us what to draw, the second how to translate the drawing into a formula.

{{< box type="key" >}}
**Feynman rules for $G(\vb k,i\omega_n)$ in order $n$.**

*Part 1: draw.*

(i) Take $n$ wavy lines and $2n+1$ propagator lines and draw all diagrams that are **fully connected** and **topologically different** ([Sec. 5.6.1](../12-topology-and-second-order/)).

(ii) Distribute the labels. One line enters and one line leaves the diagram with the external momentum, frequency and spin. Make sure that momentum, frequency and all other conserved quantities such as the spin are conserved at each vertex: what flows in flows out.

*Part 2: compute.*

(iii) Each propagator line with labels $\vb k',i\omega_{n'}$ gives a factor $G^0(\vb k',i\omega_{n'}) = (i\omega_{n'} - \xi_{\vb k'})^{-1}$, each wavy line a factor $V(\vb q)$.

(iv) Multiply by the overall prefactor $(-1)^{n+F}\,(2s+1)^F$, where $s$ is the spin and $F$ the number of **closed loops** of propagator lines.

(v) Sum over all **internal** momenta and frequencies, with $\frac{1}{\beta\Omega}\sum_{\vb k',n'}$ for each of them. In the continuum limit $\frac1\Omega\sum_{\vb k'}\to\int\frac{\dd^3k'}{(2\pi)^3}$.

(vi) A propagator line that closes on itself, or that connects the two ends of the same wavy line, gets a factor $e^{i\omega_{n'}0^+}$.
{{< /box >}}

Where do these rules come from? Each diagram stands for a set of contractions in the connected average (5.17), and the rules collect what we did by hand in [Sec. 5.3](../06-linked-cluster-theorem/). For a derivation see Ref. (Coleman 2015, Sec. 8.5.2).

**No factors $1/n!$ and $\frac12$.** Relabelling the $n$ factors $\hat H_1(\tau_j)$, or exchanging the two particles of one $\hat H_1$, changes the contraction but not the diagram. Each diagram therefore stands for $2^n\,n!$ equal contractions, which cancel the $1/n!$ of (5.10) and the $n$ factors $\frac12$ of (5.3). We saw this in first order, where options 3 and 4 of Table 5.1 gave the same term.

**Signs and spin.** The factor $(-1)^n$ is the sign of the order $n$ in the series (5.10). Each closed loop adds a factor $-1$, because an odd number of exchanges is needed to bring its operators into the order of the pairs. The fermionic minus sign of the Fock term in (5.18) is of this kind: the Fock diagram has one loop less than the Hartree diagram. The spin of a closed loop is not fixed by the external spin, and the sum over it gives the factor $2s+1$.

**Internal sums.** The two external lines carry the given $\vb k$ and $i\omega_n$. The conservation laws at the $2n$ vertices fix all but $n$ of the remaining momenta and frequencies, so a diagram of order $n$ contains $n$ sums $\frac{1}{\beta\Omega}\sum$.

**The convergence factor.** A line that starts and ends at the same interaction is a contraction of two operators of one $\hat H_1(\tau_1)$. Its creator sits at $\tau_1^+$ ([Sec. 5.2.1](../04-wicks-theorem/)), so the line is the equal-time Green's function $G^0(\vb k',\tau = 0^-)$, and the Fourier series (3.28) at $\tau = 0^-$ contains the factor $e^{-i\omega_{n'}0^-} = e^{i\omega_{n'}0^+}$. Without it the frequency sum would not be defined, since $G^0$ decays only as $1/i\omega_{n'}$.

## References

- P. Coleman, *Introduction to Many-Body Physics* (Cambridge University Press, Cambridge, 2015).
