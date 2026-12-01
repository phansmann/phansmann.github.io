---
title: "Screening II: Lindhard theory and Friedel oscillations"
section: "5.7"
description: "The Lindhard susceptibility from perturbation theory, its Thomas-Fermi limit, the non-analyticity at twice the Fermi momentum, nesting and Friedel oscillations."
minutes: 30
weight: 110
---
The presentation in this section follows Czycholl (2023, Sec. 6.6) closely.

## 5.7.3 Lindhard theory

We start from the same single-particle equation [Eq. (5.111)](../10-screening-thomas-fermi/) as in Thomas-Fermi theory, but treat the potential as a perturbation,

$$
\left(H_0 + H_1\right)\psi_{\vb k} = \varepsilon\,\psi_{\vb k},
\qquad
H_0 = -\frac{\hbar^2\nabla^2}{2m},
\qquad
H_1 = -e\,\phi(\vb r) . \tag{5.118}
$$

The unperturbed states are the box-normalised plane waves $\psi^0_{\vb k}(\vb r) = e^{i\vb k\cdot\vb r}/\sqrt V$ with $\varepsilon_{\vb k} = \hbar^2k^2/2m$. To first order in $H_1$,

$$
\ket{\psi_{\vb k}} = \ket{\psi^0_{\vb k}} + \sum_{\vb k'\neq\vb k}\ket{\psi^0_{\vb k'}}\frac{\mel{\psi^0_{\vb k'}}{H_1}{\psi^0_{\vb k}}}{\varepsilon_{\vb k} - \varepsilon_{\vb k'}} , \tag{5.119}
$$

with the matrix elements

$$
\mel{\psi^0_{\vb k+\vb q}}{H_1}{\psi^0_{\vb k}} = -\frac eV\int\dd^3r\,e^{-i\vb q\cdot\vb r}\phi(\vb r) = -e\,\phi(\vb q) , \tag{5.120}
$$

where $\phi(\vb q)$ is the Fourier coefficient of the potential, $\phi(\vb r) = \sum_{\vb q}\phi(\vb q)e^{i\vb q\cdot\vb r}$. The electron density is obtained by occupying the perturbed states with the Fermi function $f_{\vb k} = \bigl[e^{\beta(\varepsilon_{\vb k} - \mu)} + 1\bigr]^{-1}$ (the factor 2 accounts for spin). To linear order in $\phi$,

$$
n(\vb r) = 2\sum_{\vb k}f_{\vb k}\abs{\psi_{\vb k}(\vb r)}^2 = \underbrace{\frac2V\sum_{\vb k}f_{\vb k}}_{n^0} - \frac{2e}{V}\sum_{\vb q}\phi(\vb q)\,e^{i\vb q\cdot\vb r}\sum_{\vb k}f_{\vb k}\left(\frac{1}{\varepsilon_{\vb k} - \varepsilon_{\vb k+\vb q}} + \frac{1}{\varepsilon_{\vb k} - \varepsilon_{\vb k-\vb q}}\right) , \tag{5.121}
$$

where the second term in the bracket comes from the complex conjugate after renaming $\vb q \to -\vb q$ and using $\phi(-\vb q) = \phi^*(\vb q)$. Shifting $\vb k \to \vb k + \vb q$ in this second term combines the two contributions into $(f_{\vb k} - f_{\vb k+\vb q})/(\varepsilon_{\vb k} - \varepsilon_{\vb k+\vb q})$. A final symmetric shift $\vb k \to \vb k - \vb q/2$, together with $\varepsilon_{\vb k+\vb q/2} - \varepsilon_{\vb k-\vb q/2} = \hbar^2\vb k\cdot\vb q/m$, gives the induced charge density $\rho^{\mathrm{ind}} = -e\,(n - n^0)$ in the form

$$
\rho^{\mathrm{ind}}(\vb r) = \sum_{\vb q}e^{i\vb q\cdot\vb r}\,\underbrace{\phi(\vb q)\,\frac{2e^2}{V}\sum_{\vb k}\frac{f_{\vb k+\vb q/2} - f_{\vb k-\vb q/2}}{\hbar^2\,\vb k\cdot\vb q/m}}_{\rho^{\mathrm{ind}}(\vb q)} . \tag{5.122}
$$

Comparing with $\rho^{\mathrm{ind}}(\vb q) = \chi(\vb q)\phi(\vb q)$ we can read off the

{{< box type="key" >}}
$$
\text{\textbf{Lindhard susceptibility}}\qquad
\chi(\vb q) = \frac{2e^2}{V}\sum_{\vb k}\frac{f_{\vb k+\vb q/2} - f_{\vb k-\vb q/2}}{\hbar^2\,\vb k\cdot\vb q/m} . \tag{5.123}
$$
{{< /box >}}

**How to reproduce Thomas-Fermi theory.** For small $q$ we expand the Fermi functions around $\vb q = 0$,

$$
f_{\vb k\pm\vb q/2} = \left[e^{\beta\left(\frac{\hbar^2(\vb k\pm\vb q/2)^2}{2m} - \mu\right)} + 1\right]^{-1}
\simeq f_{\vb k} \mp \frac{\hbar^2\,\vb k\cdot\vb q}{2m}\,\frac{\partial f_{\vb k}}{\partial \mu} , \tag{5.124}
$$

so that the $\vb q$-dependence drops out of Eq. (5.123):

$$
\chi(\vb q \to 0) = \frac{2e^2}{V}\sum_{\vb k}\frac{-\frac{\hbar^2\vb k\cdot\vb q}{m}\,\frac{\partial f_{\vb k}}{\partial \mu}}{\hbar^2\,\vb k\cdot\vb q/m} = -e^2\,\frac{\partial}{\partial \mu}\,\frac2V\sum_{\vb k}f_{\vb k} = -e^2\,\frac{\partial n_0}{\partial \mu} = \chi^{\mathrm{TF}} , \tag{5.125}
$$

and therefore $\varepsilon^{\mathrm{Lindhard}}(\vb q \to 0) \to \varepsilon^{\mathrm{TF}}(\vb q)$. A potential whose Fourier components $\phi(\vb q)$ are finite only at small $\abs{\vb q}$ is slowly varying in real space and fulfils Approximation 1 of Thomas-Fermi theory. This limit is contained in Lindhard theory. The Lindhard theory is, however, more general.

**The Lindhard function at $T = 0$.** Converting the sum in Eq. (5.123) into an integral,

$$
\varepsilon^{\mathrm{Lindhard}}(\vb q) = 1 - \frac{e^2m}{\hbar^2\pi^2q^2}\int\dd^3k\,\frac{f_{\vb k+\vb q/2} - f_{\vb k-\vb q/2}}{\vb k\cdot\vb q} , \tag{5.126}
$$

which depends only on $\abs{\vb q}$. At $T = 0$ the integral can be done in closed form. After some calculation,

{{< box type="key" >}}
$$
\varepsilon^{\mathrm{Lindhard}}(q) = 1 + \frac{k_{\mathrm{TF}}^2}{q^2}\,F\!\left(\frac{q}{2k_F}\right),
\qquad
k_{\mathrm{TF}}^2 = \frac{4mk_Fe^2}{\pi\hbar^2}, \tag{5.127}
$$
{{< /box >}}

with the same function $F(x) = \frac12 + \frac{1 - x^2}{4x}\ln\abs{\frac{1+x}{1-x}}$ as in the Hartree-Fock dispersion, [Eq. (5.104)](../09-electron-gas-in-hartree-fock/). It is shown in Fig. 5.14. Three regimes can be distinguished:

1. $q \ll 2k_F$: $F \to 1$, so $\chi(q) = \text{const}$ and $\varepsilon(q) = 1 + k_{\mathrm{TF}}^2/q^2$, which diverges for $q \to 0$. This is the Thomas-Fermi limit: long-wavelength potentials are screened perfectly.
2. $q \gg 2k_F$: $F(x) \to 1/(3x^2)$, so $\chi(q) \sim 1/q^2$ and $\varepsilon(q) \sim 1 + \text{const}/q^4$. Potentials with short wavelengths are only weakly screened.
3. $q \approx 2k_F$: $F$ is continuous, $F(1) = \tfrac12$, but the logarithm makes its slope diverge. $\chi(q)$ is **non-analytic** at $q = 2k_F$.

{{< fig src="fig5-14.svg" caption="**Figure 5.14:** The function $F(x)$ of Eq. (5.127), $x = q/2k_F$, which determines the static Lindhard dielectric function of the three-dimensional electron gas at $T = 0$. Inset: the slope $\dd F/\dd x$ diverges logarithmically at $q = 2k_F$." alt="The function F(x) decreasing from 1 at x = 0 through one half at x = 1 towards zero, with an inset in which the slope diverges at q = 2k_F." width="520" >}}

The origin of the singularity at $2k_F$ can be seen directly in Eq. (5.123). The denominator is the energy difference $\varepsilon_{\vb k+\vb q/2} - \varepsilon_{\vb k-\vb q/2}$, and the numerator is non-zero only if one of the two states is occupied and the other one empty. Any two opposite points of the Fermi sphere are connected by a vector of length $2k_F$ and have the same energy $\varepsilon_F$ (Fig. 5.15a). For $q = 2k_F$ the electron gas can therefore be rearranged at vanishing energy cost, while for $q > 2k_F$ no such processes across the Fermi surface exist.

{{< box type="remark" >}}
For the free-electron sphere in three dimensions only single pairs of points are connected in this way, and the effect is the weak singularity of $F$. For more complex Fermi surfaces in solids, where $\varepsilon_{\vb k}$ is not proportional to $k^2$, it can be much stronger. If whole (nearly) parallel pieces of the Fermi surface are connected by one and the same vector $\vb q_0$, then $\chi(\vb q)$ develops a pronounced peak around $\vb q_0$. This is called **nesting** (Fig. 5.15b). In one dimension, where the Fermi “surface” consists of the two points $\pm k_F$, $\chi(q)$ diverges at $q = 2k_F$.
{{< /box >}}

{{< fig src="fig5-15.svg" caption="**Figure 5.15:** (a) Fermi sphere of the homogeneous electron gas. Opposite points of the Fermi surface are connected by vectors of length $2k_F$. (b) Nesting: in a solid, (nearly) parallel pieces of the Fermi surface can be connected by one and the same vector $\vb q_0$." alt="Panel a: a Fermi circle with a diameter of length 2k_F. Panel b: a square Fermi surface with rounded corners inside the Brillouin zone, with parallel arrows q_0 connecting its opposite flat sides." width="530" >}}

{{< sim name="hamiltonian-builder" widget="true" caption="**Interactive:** tight-binding bands, density of states and Fermi surface. The default setting, the square lattice with nearest-neighbour hopping at half filling ($n = 1$), has a Fermi surface in the shape of a square rotated by 45 degrees. Its opposite sides are connected by one and the same vector $\vb q_0 = (\pi/a, \pi/a)$: perfect nesting as in Fig. 5.15b. A second-neighbour hopping $t_2$ or a different filling bends the sides and spoils the nesting. The chain shows the two Fermi points $\pm k_F$ of the one-dimensional case." >}}

## 5.7.4 Friedel oscillations

What does Lindhard screening do to the point charge of [Example 5.3](../10-screening-thomas-fermi/)? Writing

$$
\varepsilon(q) = 1 + \frac{k_{\mathrm{TF}}^2\,F(q/2k_F)}{q^2} =: 1 + \frac{g^2(q)}{q^2}
\quad\Longrightarrow\quad
\phi(q) = \frac{4\pi Q}{q^2 + g^2(q)} , \tag{5.128}
$$

the transformation back to real space is, with $\vb q\cdot\vb r = qr\cos\theta$ and $u = \cos\theta$,

$$
\phi(r) = \int\frac{\dd^3q}{(2\pi)^3}\,\phi(q)\,e^{i\vb q\cdot\vb r} = \frac{1}{(2\pi)^2}\int_0^\infty\dd q\,q^2\,\phi(q)\int_{-1}^{1}\dd u\,e^{iqru} = \frac Qr\,\frac2\pi\int_0^\infty\dd q\,\frac{q\,\sin(qr)}{q^2 + g^2(q)} . \tag{5.129}
$$

If $g$ were a constant, $g = k_{\mathrm{TF}}$, this integral would reproduce the exponential decay [Eq. (5.116)](../10-screening-thomas-fermi/). The non-analyticity of $g^2(q)$ at $q = 2k_F$ changes the behaviour at large distances qualitatively. Instead of decaying exponentially, the screened potential oscillates and falls off only as a power law:

{{< box type="key" >}}
$$
\phi(r) \;\propto\; Q\,\frac{\cos(2k_Fr)}{r^3}
\qquad (r \to \infty) . \tag{5.130}
$$
{{< /box >}}

These are the **Friedel oscillations**. Their wavelength $\pi/k_F$ is set by the diameter of the Fermi sphere, and the induced electron density oscillates in the same way. In lower dimensions the oscillations decay more slowly (Fig. 5.16). They can be observed directly as standing-wave patterns around impurities on metal surfaces in scanning tunnelling microscopy.

{{< fig src="fig5-16.svg" caption="**Figure 5.16:** Friedel oscillations in one, two and three dimensions (schematic). Shown is the asymptotic form $\cos(2k_Fr)/r^d$ in $d$ dimensions, without phase shifts and prefactors." alt="Three panels with the curves cos(2 k_F r) divided by r, by r squared and by r cubed, which decay faster with increasing dimension." width="715" >}}

{{< box type="remark" >}}
Closely related to the Friedel oscillations is the RKKY interaction (named after Ruderman, Kittel, Kasuya and Yosida). There it is not a charge but a magnetic moment that is “screened” by the conduction electrons. The induced spin polarisation oscillates with $2k_F$ and couples to a second magnetic moment at a distance, with a sign that depends on this distance.
{{< /box >}}

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
