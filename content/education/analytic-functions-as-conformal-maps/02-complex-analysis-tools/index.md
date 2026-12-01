---
title: "Tools from complex analysis"
section: "3.5.1"
description: "Residue theorem, Cauchy's integral formula, identity theorem, convolution theorem and the Fourier transform of the step function with the Cauchy principal value."
minutes: 15
weight: 20
---
In the Lehmann representation (3.49) the frequency $i\omega_n$ enters only through the denominator, and everything else is contained in the spectral function. This invites us to treat the frequency as a complex variable and to regard the thermal Green's function and two new ones, the **retarded** and the **advanced** Green's function, as values of one analytic function. We first recall some useful tools from complex analysis, then define the retarded and advanced Green's functions and derive the constraints that analyticity imposes. Two subsections then look at analytic functions geometrically, as conformal maps of the complex plane, and the last one discusses how the continuation to real frequencies is done in practice.

## 3.5.1 Tools from complex analysis

We recall five results without proof. A function $f:\mathbb C\to\mathbb C$ is **analytic** on a domain (an open connected set) if it is complex differentiable at every point of it.

**1. Residue theorem.** Let $f$ be analytic on $\mathbb C$ except at isolated points $a_1,\dots,a_m$, and let $\gamma$ be a closed contour, traversed counterclockwise, which encloses $a_1,\dots,a_k$ and passes through none of the $a_j$. Then

$$
\begin{split}
\oint_\gamma\dd z\;f(z) &= 2\pi i\sum_{j=1}^{k}\operatorname{Res}(f,a_j) ,
\\
\operatorname{Res}(f,a_j) &= \frac{1}{(n-1)!}\lim_{z\to a_j}\frac{\dd^{\,n-1}}{\dd z^{\,n-1}}\Bigl[(z - a_j)^n f(z)\Bigr] ,
\end{split} \tag{3.54}
$$

where the second line holds if $f$ has a pole of order $n$ at $a_j$. For a simple pole it reduces to $\operatorname{Res}(f,a_j) = \lim_{z\to a_j}(z - a_j)f(z)$. Singularities outside $\gamma$ do not contribute.

{{< fig src="residue.svg" width="420" alt="A closed counterclockwise contour gamma in the complex plane enclosing the singular points a_1 to a_k, with a_(k+1) to a_m outside" >}}

We will use the residue theorem for frequency integrals and, in the chapters on perturbation theory, for sums over Matsubara frequencies.

**2. Cauchy's integral formula.** If $g$ is analytic inside and on $\gamma$ and $z_0$ lies inside $\gamma$, then

$$
g(z_0) = \frac{1}{2\pi i}\oint_\gamma\dd z\;\frac{g(z)}{z - z_0} . \tag{3.55}
$$

This is a direct consequence of Eq. (3.54): $g(z)/(z - z_0)$ has a single simple pole inside $\gamma$, at $z_0$, with residue $g(z_0)$. The values of an analytic function inside a contour are fixed by its values on the contour.

**3. Identity theorem.** Let $f$ and $g$ be analytic on a domain $D\subset\mathbb C$, and let $w_n\in D$ be a sequence with an accumulation point $w = \lim_{n\to\infty}w_n$ that also lies in $D$. If $f(w_n) = g(w_n)$ for all $n$, then $f(z) = g(z)$ for all $z\in D$. In words: two analytic functions that agree on a sequence of points with an accumulation point in $D$ agree everywhere in $D$. This is why the analytic continuation of a Green's function is unique, with a subtlety discussed in [Sec. 3.5.6](../06-analytic-continuation/).

**4. Convolution theorem.** With the Fourier transform $\tilde f(\omega) = \int\dd t\;e^{i\omega t}f(t)$ of [Sec. 3.1.2](../../quantum-field-theory-in-condensed-matter/03-greens-functions/02-free-causal-greens-function/), the transform of a product is a convolution,

$$
\int_{-\infty}^{\infty}\dd t\;e^{i\omega t}\,f(t)\,g(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty}\dd\omega'\;\tilde f(\omega')\,\tilde g(\omega - \omega') , \tag{3.56}
$$

and conversely a convolution in time becomes a product in frequency, as we saw for the self-energy in [Sec. 3.3.3](../../quantum-field-theory-in-condensed-matter/03-greens-functions/06-self-energy/).

**5. Fourier transform of the step function.** The time integral of Eq. (3.13) is the Fourier transform of $\theta(t)$. Splitting it into real and imaginary parts,

$$
\int_{-\infty}^{\infty}\dd t\;e^{i\omega t}\,\theta(t) = \lim_{\delta\to0^+}\frac{i}{\omega + i\delta} = \lim_{\delta\to0^+}\Bigl(\frac{\delta}{\omega^2 + \delta^2} + i\,\frac{\omega}{\omega^2 + \delta^2}\Bigr) = \pi\,\delta(\omega) + i\,\mathcal P\frac{1}{\omega} . \tag{3.57}
$$

The first term is a Lorentzian of width $\delta$ and weight $\pi$, which becomes $\pi\delta(\omega)$. The second term equals $1/\omega$ away from $\omega = 0$ and is cut off symmetrically around it. Under an integral it gives the **Cauchy principal value**,

$$
\mathcal P\!\int\dd\omega\;\frac{f(\omega)}{\omega} := \lim_{\varepsilon\to0^+}\biggl(\int_{-\infty}^{-\varepsilon} + \int_{\varepsilon}^{\infty}\biggr)\dd\omega\;\frac{f(\omega)}{\omega} .
$$

Dividing Eq. (3.57) by $i$, and taking the complex conjugate for the lower sign, gives for real $x$

$$
\frac{1}{x \pm i\delta} = \mathcal P\frac{1}{x} \mp i\pi\,\delta(x) .
$$

Close to the real axis, $1/x$ splits into its principal value and a delta function at the pole, whose sign depends on whether the axis is approached from above or from below. We will use this repeatedly.
