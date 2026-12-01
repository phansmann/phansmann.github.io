---
title: "Analytic continuation in practice"
section: "3.5.6"
description: "From Matsubara data to the real axis: why the continuation is unique with the decay of a Green's function, and why it is ill-posed with noisy data."
minutes: 15
weight: 60
---
## 3.5.6 Analytic continuation in practice

In practice one often computes the thermal Green's function, for instance with perturbation theory on the imaginary axis or with quantum Monte Carlo methods, and needs the retarded function on the real axis to obtain the spectrum from Eq. (3.61). The two are connected by the replacement

$$
G^R_{\alpha\alpha'}(\omega) = G_{\alpha\alpha'}(i\omega_n\to\omega + i\delta) ,
\qquad
G^A_{\alpha\alpha'}(\omega) = G_{\alpha\alpha'}(i\omega_n\to\omega - i\delta) ,
$$

the **analytic continuation**. Is it unique? The identity theorem suggests yes, but the Matsubara frequencies accumulate only at infinity, not at a point inside the half-plane, so the theorem does not apply directly. Indeed, for fermions $e^{i\omega_n\beta} = -1$, so $G(z) + (e^{\beta z} + 1)\,h(z)$ with any entire function $h$ takes the same values at all $i\omega_n$. Such additions grow exponentially for large $\abs{z}$. If we require in addition that $G(z)$ is analytic off the real axis and decays as $1/z$, which the Lehmann representation guarantees, the continuation is unique (Baym and Mermin 1961).

**The geometric picture.** In the language of [Sec. 3.5.5](../05-greens-function-as-conformal-map/), the data are the dots of Fig. 3.8: one point per loop, not whole curves. A function such as $G(z) + c\,(e^{\beta z} + 1)$ passes through every dot, but for any $c\neq0$ its image leaves the lower half-plane and it does not return to the origin for large $\abs{z}$ ([Exercise 3.8](../../quantum-field-theory-in-condensed-matter/03-greens-functions/problems/)). Among the functions with the decay of a Green's function only one passes through all dots, and by the rigidity of analytic functions it fixes the whole nested family of loops, down to the loop of the real axis, which is $G^R(\omega)$. Following the lines from the Matsubara points down to the real axis is forced, not arbitrary.

If $G(i\omega_n)$ is known in closed form, as in Eq. (3.31) or Eq. (3.42), the continuation is a simple replacement. If it is known only numerically, at a finite number of Matsubara frequencies and with statistical noise, as in quantum Monte Carlo, the continuation is an ill-posed problem. The Lehmann representation (3.49) is a smoothing integral transform, and very different spectral functions produce values of $G(i\omega_n)$ that differ by less than the noise. Equation (3.66) makes this concrete: the Matsubara value $G(i\omega_n)$ belongs to the spectrum blurred with a Lorentzian of half width $\omega_n\geq\pi/\beta$, and going back from the dots to a sharp $A(\omega)$ is a deblurring problem. It is unique in principle and badly conditioned in practice. Figure 3.9 shows an example. The Green's function $G_B$ has the left peak of Eq. (3.67) split into two and the right peak broadened, and its values at all Matsubara frequencies differ from those of $G_A$ by less than $0.003$, which is below one percent. A calculation with errors of this size cannot tell whether the spectrum has two peaks or three. Methods such as the maximum entropy method or Padé approximants regularise the problem with additional assumptions about $A(\omega)$, and their results must be read with corresponding care. Practitioners only half jokingly call this black magic.

{{< fig src="fig3-9.svg" alt="Two Green's functions that differ clearly on the real axis but coincide at the Matsubara frequencies within a small error disc" caption=`**Figure 3.9:** Two Green's functions in the representation of Fig. 3.8. Solid lines and dots: $G_A$ of Eq. (3.67). Dashed lines and crosses: $G_B$ with three Lorentzians at $\varepsilon = -1.22$, $-0.80$ (half width $0.08$, weights $0.298$, $0.277$) and $1.484$ (half width $0.25$, weight $0.425$). On the real axis (left) the two are clearly different. At the Matsubara frequencies (right) the crosses lie on the dots. Inset: the point $n = 0$ magnified, with a disc of radius $0.005$ around $G_A(i\omega_0)$ that represents a typical statistical error.` >}}

{{< sim name="continuation" widget="true" caption="**Interactive:** the two Green's functions of Fig. 3.9, $G_A$ (two peaks) and $G_B$ (three peaks), on the line $z = \omega + iy$. Near the real axis they differ strongly. At the Matsubara frequencies the difference is below a typical statistical error $\sigma$. Drag in the lower plot to change $y$, and change $\beta$ and $\sigma$. Note that $G_B$ was fitted at $\beta = 10$." >}}

{{< box type="side" title="See also" >}}
The same geometric picture applied to a famous function of pure mathematics: the special topic [The Riemann Zeta Function and Its Zeros](../../riemann-zeta-function/).
{{< /box >}}
