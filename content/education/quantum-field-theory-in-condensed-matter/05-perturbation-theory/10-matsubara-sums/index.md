---
title: "Matsubara Sums: from frequency sums to residues"
section: "5.5"
description: "Sums over Matsubara frequencies as contour integrals with the Fermi or the Bose function, the deformation of the contour, why the convergence factor matters, and the general recipe for fermionic and bosonic sums."
minutes: 25
weight: 100
---
## 5.5.1 A frequency sum as a sum over residues

Rule (v) of [Sec. 5.4.2](../08-feynman-rules/) tells us that we will frequently be confronted with sums over internal Matsubara frequencies when we compute Feynman diagrams. Consider the Hartree diagram (5.20),

$$
G^{(1)}_{\mathrm{Hartree}} = (2s+1)\,V(0)\,G^0(\vb k,i\omega_n)^2\;\frac{1}{\Omega}\sum_{\vb k'}\,\frac1\beta\,S(\xi_{\vb k'}) ,
\qquad
S(\xi) = \sum_{n'}\frac{e^{i\omega_{n'}0^+}}{i\omega_{n'} - \xi} . \tag{5.22}
$$

The right ansatz for the sum $S$ is to read it as a sum over residues.

{{< box type="insight" title="Question." >}}
Which function has poles at the Matsubara frequencies?

{{< reveal "Answer" >}}
The Fermi and the Bose function, continued to complex arguments. The denominator of $n_F(z) = 1/(e^{\beta z} + 1)$ vanishes for $e^{\beta z} = -1$, that is at $z = i(2n+1)\pi/\beta = i\omega_n$. The denominator of $n_B(z) = 1/(e^{\beta z} - 1)$ vanishes at the bosonic frequencies $z = 2m\pi i/\beta = i\nu_m$.
{{< /reveal >}}
{{< /box >}}

{{< box type="insight" title="Question." >}}
What are the residues at these poles?

{{< reveal "Answer" >}}
The poles are of first order. With the rule of de l'Hospital and $e^{i\omega_n\beta} = -1$,

$$
\operatorname{Res}(n_F,i\omega_n) = \lim_{z\to i\omega_n}\frac{z - i\omega_n}{e^{\beta z} + 1} = \lim_{z\to i\omega_n}\frac{1}{\beta\,e^{\beta z}} = -\frac1\beta ,
$$

and in the same way $\operatorname{Res}(n_B,i\nu_m) = +1/\beta$.
{{< /reveal >}}
{{< /box >}}

We write $S(\xi) = \sum_{n'}g(i\omega_{n'})$ with $g(z) = e^{z0^+}/(z - \xi)$. This function has no poles at the Matsubara frequencies, but only one on the real axis, at $z = \xi$. Let $C$ be a contour that encircles the imaginary axis counterclockwise (Fig. 5.8a). By the residue theorem (3.54),

$$
\oint_C\frac{\dd z}{2\pi i}\;n_F(z)\,g(z) = \sum_{n'}\operatorname{Res}(n_F,i\omega_{n'})\;g(i\omega_{n'}) = -\frac1\beta\,S(\xi) . \tag{5.23}
$$

The frequency sum has become a contour integral, and contours can be deformed.

{{< fig src="fig5-8.svg" alt="(a) Complex z-plane with crosses at the fermionic Matsubara frequencies on the imaginary axis, a narrow contour C around them running counterclockwise, and the pole of g(z) at xi on the real axis. (b) The deformed contour C prime: two large rectangles closed at infinity, one in each half-plane, running clockwise around the pole at xi." caption=`**Figure 5.8:** (a) The contour $C$ encircles the poles of $n_F(z)$ at the fermionic Matsubara frequencies counterclockwise. (b) The integrand vanishes at infinity, so each line of $C$ can be closed in its own half-plane. The deformed contour $C'$ runs clockwise around the pole of $g(z)$ at $z = \xi$.` >}}

## 5.5.2 Deforming the contour

We can actually compute the integral. The integrand $n_F(z)\,g(z)$ vanishes exponentially for $\abs{\operatorname{Re}z}\to\infty$: on the right $n_F(z)$ decays as $e^{-\beta z}$, and on the left, where $n_F(z)\to1$, the factor $e^{z0^+}$ decays. This is the reason for keeping track of the convergence factor. Each of the two lines of $C$ can therefore be closed by an arc at infinity in its own half-plane, which adds nothing. The result is the contour $C'$ of Fig. 5.8b. We are left with an integral over closed paths which circle the poles of $g$ once, clockwise. The only pole lies on the real axis at $z = \xi$, the residue of the integrand there is $n_F(\xi)$, and a clockwise path contributes $-2\pi i$ times the residue:

$$
-\frac1\beta\,S(\xi) = \oint_{C'}\frac{\dd z}{2\pi i}\;n_F(z)\,\frac{e^{z0^+}}{z - \xi} = -\,n_F(\xi) .
$$

Hence

{{< box type="key" >}}
$$
\frac1\beta\sum_n\frac{e^{i\omega_n0^+}}{i\omega_n - \xi} = n_F(\xi) , \tag{5.24}
$$
{{< /box >}}

and the Hartree diagram (5.22) becomes

$$
G^{(1)}_{\mathrm{Hartree}}(\vb k,i\omega_n) = (2s+1)\,V(0)\,n_0\;G^0(\vb k,i\omega_n)^2 ,
\qquad
n_0 = \frac1\Omega\sum_{\vb k'}n_F(\xi_{\vb k'}) , \tag{5.25}
$$

with the density $n_0$ of the non-interacting particles per spin direction. In $\tau$ space this result was more obvious, since the loop is simply $G^0(\vb k',0^-)$, but at least we practised the sums.

## 5.5.3 The general recipe

Nothing in the argument was special to the Hartree diagram. Let $g(z)$ be analytic except for poles $z_j$ away from the imaginary axis, and let its product with the distribution function decay faster than $1/\abs{z}$ for $\abs{z}\to\infty$. Then (5.23) and the deformation of the contour give

{{< box type="key" >}}
$$
\begin{split}
\frac1\beta\sum_n g(i\omega_n) &= +\sum_j n_F(z_j)\,\operatorname{Res}(g,z_j) \qquad\text{(fermionic frequencies)},
\\
\frac1\beta\sum_m g(i\nu_m) &= -\sum_j n_B(z_j)\,\operatorname{Res}(g,z_j) \qquad\text{(bosonic frequencies)}.
\end{split} \tag{5.26}
$$
{{< /box >}}

The relative sign comes from the residues $\mp1/\beta$ of the two distribution functions. This is how thermal occupation numbers enter the diagrams: a frequency sum over a product of propagators becomes a sum over their poles, each weighted with a Fermi or a Bose function ([Exercise 5.6](../problems/)). If $g$ has branch cuts instead of poles, as an interacting Green's function does ([Sec. 3.5.2](../../03-greens-functions/09-retarded-advanced-kramers-kronig/)), $C'$ wraps around the cuts, and the sum becomes an integral over a spectral function. See also Ref. (Coleman 2015, Sec. 8.3).

## References

- P. Coleman, *Introduction to Many-Body Physics* (Cambridge University Press, Cambridge, 2015).
