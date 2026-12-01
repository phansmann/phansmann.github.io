---
title: "Analytic Properties of Green's Functions IV: the Green's function as a conformal map and analytic continuation"
section: "3.5"
description: "Every Green's function maps the upper half-plane into the lower one, loops as blurred spectra, Matsubara data as one point per loop, uniqueness of the continuation and why it is ill-posed with noisy data."
minutes: 25
weight: 110
---
## 3.5.5 The Green's function as a conformal map

The function $G_{\alpha\alpha}(z)$ of Eq. (3.58) is a superposition of the single-pole maps $1/(z - \omega')$ with the positive weights $A_{\alpha\alpha}(\omega')$, each of them the circle picture of Fig. 3.7 ([previous lesson](../10-conformal-maps/)) shifted by $\omega'$. We drop the index $\alpha$ in this subsection. Two properties of $1/z$ carry over to every Green's function.

**Sign of the imaginary part.** The imaginary part of Eq. (3.58) is

$$
\operatorname{Im}G(z) = -\operatorname{Im}z\int\dd\omega'\;\frac{A(\omega')}{\abs{z - \omega'}^2} . \tag{3.65}
$$

Since $A\geq0$, the upper half of the $z$-plane is mapped into the lower half of the $G$-plane and vice versa. No Green's function can enter the forbidden half. (Analytic functions with this property are called Nevanlinna or Herglotz functions.)

**Decay.** By the sum rule (3.50), $G(z)\to1/z$ for $\abs{z}\to\infty$. The image of every horizontal line $\operatorname{Im}z = y$ is therefore a closed loop that starts and ends at the origin, as for a single pole.

**The depth of a loop is a blurred spectrum.** On the line at height $y > 0$, Eq. (3.65) reads

$$
{-\frac1\pi}\operatorname{Im}G(\omega + iy) = \int\dd\omega'\;A(\omega')\,\frac1\pi\,\frac{y}{(\omega - \omega')^2 + y^2} . \tag{3.66}
$$

The vertical coordinate of the loop, read as a function of $\omega$, is the spectral function convolved with a Lorentzian of half width $y$. High lines give small, round and featureless loops. As the line is lowered, the loop grows and develops structure, and for $y\to0^+$ the Lorentzian becomes a delta function and the loop is $G^R(\omega)$ with the depth $\pi A(\omega)$, which is Eq. (3.61).

{{< fig src="fig3-8.svg" alt="The grid of the upper half-plane and its image under a two-peak Green's function, the real-axis loop with its projections, and an enlargement with the Matsubara values" caption=`**Figure 3.8:** A Green's function with two peaks (3.67) at $\beta = 10$. Top: a square grid in the upper half of the $z$-plane and its image in the $G$-plane, with the colours of Fig. 3.7. The real axis is black, the imaginary axis is the thick amber line with the first four Matsubara frequencies as coloured dots, and the crosses are the poles at $\varepsilon_k - i\gamma$ of the expression (3.67) continued into the lower half-plane. Bottom left: the image of the real axis in the $G$-plane is a loop with one lobe per peak, entirely in the lower half-plane (the forbidden upper half is shaded). Its two projections are the spectrum $A(\omega) = -\operatorname{Im}G^R(\omega)/\pi$ (right panel) and $\operatorname{Re}G^R(\omega)$ (lower panel). The symbols mark $\omega = -1$, $0$ and $1.5$. Bottom right: enlargement of the dashed square. The amber curve is the image of the positive imaginary axis, and the Matsubara values $G(i\omega_n)$ are the dots on it. The thin coloured curves are the images of the horizontal lines through $i\omega_0,\dots,i\omega_3$. The projections give $\operatorname{Im}G(i\omega_n)$ with its tail $-1/\omega_n$ and $\operatorname{Re}G(i\omega_n)$.` >}}

**An example with two peaks.** Figure 3.8 shows these statements for a spectral function that consists of two Lorentzians of half width $\gamma$,

$$
G(z) = \sum_{k=1,2}\frac{w_k}{z - \varepsilon_k + i\gamma}\qquad(\operatorname{Im}z > 0) , \tag{3.67}
$$

with the weights $w = (0.6, 0.4)$, the positions $\varepsilon = (-1, 1.5)$ and $\gamma = 0.15$. The top row shows the map as a whole. The grid of the upper half-plane is wrapped into the region enclosed by the image of the real axis, every horizontal line becomes a loop with two lobes that closes at the origin, and every vertical line runs from the real-axis loop to the origin. The bottom row singles out the two lines that matter in practice. The image of the real axis is one curve in the $G$-plane, and the two functions we usually plot are its shadows. The projection onto the vertical axis is the spectrum, the projection onto the horizontal axis is $\operatorname{Re}G^R(\omega)$, its Kramers-Kronig partner (3.62). Each peak of $A(\omega)$ is one lobe of the loop. The image of the imaginary axis is a second curve, which runs from $G(i0^+)$ on the real-axis loop to the origin, and the thermal Green's function consists of discrete points on it. Each Matsubara value $G(i\omega_n)$ lies on the loop that belongs to the height $y = \omega_n$, at the point $\omega = 0$.

{{< sim name="conformal-map" widget="true" caption="**Interactive:** the Green's function (3.67) as a conformal map. Drag the probe point $z = \omega + iy$ in the upper half-plane and follow its image and the image of the line at height $y$. The depth of that loop is the spectrum blurred by a Lorentzian of half width $y$. Drag the poles to change the spectrum, change $\beta$ to move the Matsubara frequencies, or press *Lower the line* to go down to the real axis." >}}

{{< box type="insight" title="Question." >}}
The loop through $G(i\omega_0)$ in Fig. 3.8 still shows two lobes, the loop through $G(i\omega_3)$ does not. Why?

{{< reveal "Answer" >}}
By Eq. (3.66) the loop at height $\omega_n$ is the spectrum blurred with a Lorentzian of half width $\omega_n = (2n+1)\pi/\beta$. At $\beta = 10$ this is $0.31$ for $n = 0$, much less than the distance $2.5$ of the two peaks, and $2.2$ for $n = 3$, comparable to it. Lowering the temperature moves the Matsubara points closer to the real axis.
{{< /reveal >}}
{{< /box >}}

{{< video src="continuation_full_projection.mp4" poster="continuation_full_projection_poster.png" caption=`**Animation: from the real axis up to the Matsubara points.** The two-peak Green's function (3.67) of Fig. 3.8. Panel 1: the $z$-plane with the green line $\operatorname{Im}z = y$, which rises from the real axis, the Matsubara frequencies on the imaginary axis (open circles) and the poles of Eq. (3.67) continued into the lower half-plane (red crosses). Panel 2: the image of the green line in the $G$-plane (forbidden upper half shaded) with its two projections, the depth $-\operatorname{Im}G(\omega + iy)/\pi$ (right) and $\operatorname{Re}G(\omega + iy)$ (below). The symbols mark $\omega = -1$, $0$ and $1.5$. As $y$ grows the loop shrinks and loses its structure: it is the spectrum blurred with a Lorentzian of half width $y$, Eq. (3.66). Panel 3: enlargement near the origin with the image of the positive imaginary axis. Whenever the line passes a Matsubara frequency, its point at $\omega = 0$ is a Matsubara value $G(i\omega_n)$, and the panels on the right collect these values, $\operatorname{Im}G(i\omega_n)$ with its tail $-1/\omega_n$ and $\operatorname{Re}G(i\omega_n)$. The data of a thermal calculation are one point per loop.` >}}

## 3.5.6 Analytic continuation in practice

In practice one often computes the thermal Green's function, for instance with perturbation theory on the imaginary axis or with quantum Monte Carlo methods, and needs the retarded function on the real axis to obtain the spectrum from Eq. (3.61). The two are connected by the replacement

$$
G^R_{\alpha\alpha'}(\omega) = G_{\alpha\alpha'}(i\omega_n\to\omega + i\delta) ,
\qquad
G^A_{\alpha\alpha'}(\omega) = G_{\alpha\alpha'}(i\omega_n\to\omega - i\delta) ,
$$

the **analytic continuation**. Is it unique? The identity theorem suggests yes, but the Matsubara frequencies accumulate only at infinity, not at a point inside the half-plane, so the theorem does not apply directly. Indeed, for fermions $e^{i\omega_n\beta} = -1$, so $G(z) + (e^{\beta z} + 1)\,h(z)$ with any entire function $h$ takes the same values at all $i\omega_n$. Such additions grow exponentially for large $\abs{z}$. If we require in addition that $G(z)$ is analytic off the real axis and decays as $1/z$, which the Lehmann representation guarantees, the continuation is unique (Baym and Mermin 1961).

**The geometric picture.** In the language of Sec. 3.5.5, the data are the dots of Fig. 3.8: one point per loop, not whole curves. A function such as $G(z) + c\,(e^{\beta z} + 1)$ passes through every dot, but for any $c\neq0$ its image leaves the lower half-plane and it does not return to the origin for large $\abs{z}$ ([Exercise 3.8](../problems/)). Among the functions with the decay of a Green's function only one passes through all dots, and by the rigidity of analytic functions it fixes the whole nested family of loops, down to the loop of the real axis, which is $G^R(\omega)$. Following the lines from the Matsubara points down to the real axis is forced, not arbitrary.

If $G(i\omega_n)$ is known in closed form, as in Eq. (3.31) or Eq. (3.42), the continuation is a simple replacement. If it is known only numerically, at a finite number of Matsubara frequencies and with statistical noise, as in quantum Monte Carlo, the continuation is an ill-posed problem. The Lehmann representation (3.49) is a smoothing integral transform, and very different spectral functions produce values of $G(i\omega_n)$ that differ by less than the noise. Equation (3.66) makes this concrete: the Matsubara value $G(i\omega_n)$ belongs to the spectrum blurred with a Lorentzian of half width $\omega_n\geq\pi/\beta$, and going back from the dots to a sharp $A(\omega)$ is a deblurring problem. It is unique in principle and badly conditioned in practice. Figure 3.9 shows an example. The Green's function $G_B$ has the left peak of Eq. (3.67) split into two and the right peak broadened, and its values at all Matsubara frequencies differ from those of $G_A$ by less than $0.003$, which is below one percent. A calculation with errors of this size cannot tell whether the spectrum has two peaks or three. Methods such as the maximum entropy method or Padé approximants regularise the problem with additional assumptions about $A(\omega)$, and their results must be read with corresponding care. Practitioners only half jokingly call this black magic.

{{< fig src="fig3-9.svg" alt="Two Green's functions that differ clearly on the real axis but coincide at the Matsubara frequencies within a small error disc" caption=`**Figure 3.9:** Two Green's functions in the representation of Fig. 3.8. Solid lines and dots: $G_A$ of Eq. (3.67). Dashed lines and crosses: $G_B$ with three Lorentzians at $\varepsilon = -1.22$, $-0.80$ (half width $0.08$, weights $0.298$, $0.277$) and $1.484$ (half width $0.25$, weight $0.425$). On the real axis (left) the two are clearly different. At the Matsubara frequencies (right) the crosses lie on the dots. Inset: the point $n = 0$ magnified, with a disc of radius $0.005$ around $G_A(i\omega_0)$ that represents a typical statistical error.` >}}

{{< sim name="continuation" widget="true" caption="**Interactive:** the two Green's functions of Fig. 3.9, $G_A$ (two peaks) and $G_B$ (three peaks), on the line $z = \omega + iy$. Near the real axis they differ strongly. At the Matsubara frequencies the difference is below a typical statistical error $\sigma$. Drag in the lower plot to change $y$, and change $\beta$ and $\sigma$. Note that $G_B$ was fitted at $\beta = 10$." >}}

{{< box type="side" title="See also" only="course" >}}
This material is also available as a stand-alone spin-off, [Analytic Functions as Conformal Maps](../../../analytic-functions-as-conformal-maps/), and the same picture applied to the Riemann zeta function is the special topic [The Riemann Zeta Function and Its Zeros](../../../riemann-zeta-function/).
{{< /box >}}
