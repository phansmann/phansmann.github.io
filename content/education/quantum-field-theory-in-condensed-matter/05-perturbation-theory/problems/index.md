---
title: "Problems for Chapter 5"
section: "P"
description: "Four problems on a solvable S operator, Wick's theorem for a single level, the six first-order contractions, and the first-order self-energy in frequency space with spin."
minutes: 180
weight: 900
---
{{< box type="exercise" title="Problem 5.1: A solvable S operator" >}}
Take a single fermionic level, $\hat H_0 = \xi\,\hat n$, perturbed by a shift of its energy, $\hat H_1 = \Delta\,\hat n$.

(a) Show that $\hat H_1(\tau) = \hat H_1$ and that the series (5.10) sums to $\hat S(\tau) = e^{-\Delta\hat n\tau}$. Check this directly with $\hat S(\tau) = e^{\hat H_0\tau}e^{-\hat H\tau}$.

(b) Compute $\expval{\hat S(\beta)}_0$ and confirm that it equals $\mathcal Z/\mathcal Z_0$.

(c) Evaluate (5.11) for $0<\tau<\beta$ and show that the result is the free Green's function (3.29) with $\xi\to\xi + \Delta$.

(d) Expand the result of (c) to first order in $\Delta$ and show that $G(\tau) = G^0(\tau) + \Delta\int_0^\beta\dd\tau_1\,G^0(\tau - \tau_1)\,G^0(\tau_1) + \mathcal O(\Delta^2)$. Hint: $\partial_\xi G^0(i\omega_n) = G^0(i\omega_n)^2$. Compare with the Hartree term of (5.18).
{{< /box >}}

{{< box type="exercise" title="Problem 5.2: Wick's theorem for a single level" >}}
Take a single fermionic level, $\hat H_0 = \xi\,\hat n$, and times $\tau_1 > \tau_2 > \tau_3 > \tau_4$ in $[0,\beta)$.

(a) Compute $\expval{\hat c(\tau_1)\,\hat c^\dagger(\tau_2)\,\hat c(\tau_3)\,\hat c^\dagger(\tau_4)}_0$ directly with (5.4). Use $\hat c\hat c^\dagger\hat c\hat c^\dagger = \hat c\hat c^\dagger$.

(b) Compute the same average with Wick's theorem (5.13). Which of the three pairings vanishes? Show that the two others give $(1 - n_F)^2$ and $(1 - n_F)\,n_F$ times the same exponential, and that their sum agrees with (a).
{{< /box >}}

{{< box type="exercise" title="Problem 5.3: The six contractions" >}}
(a) Derive the six entries of Table 5.1 ([Sec. 5.3.1](../06-linked-cluster-theorem/)), including the signs. Count the exchanges needed to bring the paired operators next to each other, and use (5.14).

(b) Show that options 1 and 2, summed over $\vb k'$, $\vb k''$, $\vb q$ and integrated over $\tau_1$, give ② ④ of (5.16).

(c) Show that options 3 and 4, and options 5 and 6, give identical contributions, and derive (5.18).
{{< /box >}}

{{< box type="exercise" title="Problem 5.4: First order in frequency, with spin" >}}
(a) Show with the Fourier representation of [Sec. 3.3.3](../../03-greens-functions/06-self-energy/) that $\int_0^\beta\dd\tau_1\,G^0(\vb k,\tau - \tau_1)\,G^0(\vb k,\tau_1) = \frac1\beta\sum_ne^{-i\omega_n\tau}\,G^0(\vb k,i\omega_n)^2$, and obtain (5.19).

(b) Show that (5.19) is the first-order expansion of $G = 1/\bigl(i\omega_n - \xi_{\vb k} - \Sigma^{(1)}(\vb k)\bigr)$. What is the effect of $\Sigma^{(1)}$ on the poles?

(c) Repeat the calculation for spin-$\frac12$ fermions,

$$
\hat H_1 = \frac{1}{2\Omega}\sum_{\sigma\sigma'}\sum_{\vb k',\vb k'',\vb q}V(\vb q)\,\ccre{\vb k''+\vb q\,\sigma}\,\ccre{\vb k'-\vb q\,\sigma'}\,\cann{\vb k'\sigma'}\,\cann{\vb k''\sigma} .
$$

Show that the Hartree term contains the sum over $\sigma'$ and the Fock term only $\sigma' = \sigma$.

(d) For a contact interaction, $V(\vb q) = U$, show that $\Sigma^{(1)}_\sigma = U\,n_{-\sigma}$, with the density $n_{-\sigma}$ of particles with the opposite spin. Why do particles with equal spin not feel a contact interaction?
{{< /box >}}
