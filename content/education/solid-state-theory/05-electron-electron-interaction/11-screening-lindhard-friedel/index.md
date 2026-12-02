---
title: "Screening II: the Lindhard function at zero temperature and Friedel oscillations"
section: "5.7"
description: "The static Lindhard dielectric function of the electron gas at zero temperature, its non-analyticity at twice the Fermi momentum, nesting, and the Friedel oscillations that follow from it."
minutes: 25
weight: 110
---
## 5.7.4 The Lindhard function at $T = 0$

At $T = 0$ the occupations are $f_{\vb k} = \Theta(k_F - k)$, and the sum in [Eq. (5.114)](../10-screening-thomas-fermi/) becomes an integral over the Fermi sphere, $\frac2V\sum_{\vb k} \to 2\int\frac{\dd^3k}{(2\pi)^3}$. The angular and then the radial integration are elementary (see e.g. Ashcroft and Mermin 1976, Ch. 17), and the result depends only on $q = \abs{\vb q}$:

{{< box type="key" >}}
$$
\varepsilon^{\mathrm{Lindhard}}(q) = 1 + \frac{k_{\mathrm{TF}}^2}{q^2}\,F\!\left(\frac{q}{2k_F}\right),
\qquad
k_{\mathrm{TF}}^2 = \frac{4mk_Fe^2}{\pi\hbar^2}, \tag{5.118}
$$
{{< /box >}}

with the same function $F(x) = \frac12 + \frac{1 - x^2}{4x}\ln\abs{\frac{1+x}{1-x}}$ as in the Hartree-Fock dispersion, [Eq. (5.106)](../09-electron-gas-in-hartree-fock/). It is shown in Fig. 5.14. Three regimes can be distinguished:

1. $q \ll 2k_F$: $F \to 1$, so $\chi(q) = \text{const}$ and $\varepsilon(q) = 1 + k_{\mathrm{TF}}^2/q^2$, which diverges for $q \to 0$. This is the Thomas-Fermi limit: long-wavelength potentials are screened perfectly.
2. $q \gg 2k_F$: $F(x) \to 1/(3x^2)$, so $\chi(q) \sim 1/q^2$ and $\varepsilon(q) \sim 1 + \text{const}/q^4$. Potentials with short wavelengths are only weakly screened.
3. $q \approx 2k_F$: $F$ is continuous, $F(1) = \tfrac12$, but the logarithm makes its slope diverge. $\chi(q)$ is **non-analytic** at $q = 2k_F$.

{{< fig src="fig5-14.svg" caption="**Figure 5.14:** The function $F(x)$ of Eq. (5.118), $x = q/2k_F$, which determines the static Lindhard dielectric function of the three-dimensional electron gas at $T = 0$. Inset: the slope $\dd F/\dd x$ diverges logarithmically at $q = 2k_F$." alt="The function F(x) decreasing from 1 at x = 0 through one half at x = 1 towards zero, with an inset in which the slope diverges at q = 2k_F." width="520" >}}

The origin of the singularity at $2k_F$ can be seen directly in [Eq. (5.114)](../10-screening-thomas-fermi/). The denominator is the energy of a particle-hole pair, and the numerator requires one of the two states to be occupied and the other one empty. Any two opposite points of the Fermi sphere are connected by a vector of length $2k_F$ and have the same energy $\varepsilon_F$ (Fig. 5.15a). For $q = 2k_F$ the electron gas can therefore be rearranged at vanishing energy cost, while for $q > 2k_F$ no such processes across the Fermi surface exist.

{{< box type="remark" >}}
For the free-electron sphere in three dimensions only single pairs of points are connected in this way, and the effect is the weak singularity of $F$. For more complex Fermi surfaces in solids, where $\varepsilon_{\vb k}$ is not proportional to $k^2$, it can be much stronger. If whole (nearly) parallel pieces of the Fermi surface are connected by one and the same vector $\vb q_0$, then $\chi(\vb q)$ develops a pronounced peak around $\vb q_0$. This is called **nesting** (Fig. 5.15b). In one dimension, where the Fermi “surface” consists of the two points $\pm k_F$, $\chi(q)$ diverges at $q = 2k_F$.
{{< /box >}}

{{< fig src="fig5-15.svg" caption="**Figure 5.15:** (a) Fermi sphere of the homogeneous electron gas. Opposite points of the Fermi surface are connected by vectors of length $2k_F$. (b) Nesting: in a solid, (nearly) parallel pieces of the Fermi surface can be connected by one and the same vector $\vb q_0$." alt="Panel a: a Fermi circle with a diameter of length 2k_F. Panel b: a square Fermi surface with rounded corners inside the Brillouin zone, with parallel arrows q_0 connecting its opposite flat sides." width="530" >}}

## 5.7.5 Friedel oscillations

What does Lindhard screening do to the point charge of [Example 5.3](../10-screening-thomas-fermi/)? With $\phi(q) = 4\pi Q/\bigl(q^2\varepsilon(q)\bigr)$ and the angular integration done, the screened potential in real space is

$$
\phi(r) = \int\frac{\dd^3q}{(2\pi)^3}\,\phi(q)\,e^{i\vb q\cdot\vb r} = \frac{2Q}{\pi r}\int_0^\infty\dd q\,\frac{\sin(qr)}{q\,\varepsilon(q)} . \tag{5.119}
$$

At large $r$ the rapidly oscillating $\sin(qr)$ averages out wherever the rest of the integrand is smooth, and the integral is dominated by the points where it is not. With the Thomas-Fermi form $\varepsilon = 1 + k_{\mathrm{TF}}^2/q^2$ the integrand is analytic, and the integral gives the exponential decay [Eq. (5.116)](../10-screening-thomas-fermi/). The Lindhard function has a logarithmic singularity in its slope at $q = 2k_F$ (Fig. 5.14). A Fourier integral over such a kink decays only as a power of $r$ and oscillates with the wave number of the kink:

{{< box type="key" >}}
$$
\phi(r) \;\propto\; Q\,\frac{\cos(2k_Fr)}{r^3}
\qquad (r \to \infty) . \tag{5.120}
$$
{{< /box >}}

These are the **Friedel oscillations**. Their wavelength $\pi/k_F$ is set by the diameter of the Fermi sphere, and the induced electron density oscillates in the same way. In lower dimensions the oscillations decay more slowly (Fig. 5.16). They can be observed directly as standing-wave patterns around impurities on metal surfaces in scanning tunnelling microscopy.

{{< fig src="fig5-16.svg" caption="**Figure 5.16:** Friedel oscillations in one, two and three dimensions (schematic). Shown is the asymptotic form $\cos(2k_Fr)/r^d$ in $d$ dimensions, without phase shifts and prefactors." alt="Three panels with the curves cos(2 k_F r) divided by r, by r squared and by r cubed, which decay faster with increasing dimension." width="715" >}}

{{< box type="remark" >}}
Closely related to the Friedel oscillations is the RKKY interaction (named after Ruderman, Kittel, Kasuya and Yosida). There it is not a charge but a magnetic moment that is “screened” by the conduction electrons. The induced spin polarisation oscillates with $2k_F$ and couples to a second magnetic moment at a distance, with a sign that depends on this distance.
{{< /box >}}

## References

- N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Holt, Rinehart and Winston, New York, 1976).
