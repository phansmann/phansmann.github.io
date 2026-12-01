---
title: "Local Operators of Atoms and Ions II: crystal field and spin-orbit coupling"
section: "1.6"
description: "The crystal field as a one-body operator diagonal in the symmetry-adapted orbitals, and spin-orbit coupling in second quantization with total angular momentum as its conserved quantity."
minutes: 20
weight: 80
---
## 1.6.2 Crystal field

In a solid the ion is not isolated. The electrostatic potential of the surrounding ions (the **Madelung potential**) adds to $V_{\mathrm{eff}}$ a contribution $V_{\mathrm{CF}}(\vb r)$ that is no longer spherical but only invariant under the finite **point group** of the site. For instance, the cubic group $O_h$ for an ion surrounded by an octahedron of ligands. As a one-body operator within a shell, [Eq. (1.42)](../05-one-body-operators/),

$$
\hat H_{\mathrm{CF}} = \sum_{\sigma}\sum_{m,m'} v^{\mathrm{CF}}_{mm'}\;\cre{m\sigma}\ann{m'\sigma},
\qquad
v^{\mathrm{CF}}_{mm'} = \int\dd^3r\;\varphi^*_{nlm}(\vb r)\,V_{\mathrm{CF}}(\vb r)\,\varphi_{nlm'}(\vb r) . \tag{1.64}
$$

The long way to evaluate it is to expand $V_{\mathrm{CF}}$ in harmonic polynomials and to compute the integrals. The short way uses symmetry only: the $2l+1$ orbitals of a shell form a (in general reducible) representation of the point group, and the matrix $v^{\mathrm{CF}}$ is diagonalised by those linear combinations of the $Y_{lm}$ that transform according to its so called **irreducible representations**. In this symmetry-adapted basis the crystal field is simply

{{< box type="key" >}}
$$
\hat H_{\mathrm{CF}} = \sum_{\lambda\in\text{irreps}}\sum_\sigma \varepsilon_\lambda\,\hat n_{\lambda\sigma} . \tag{1.65}
$$
{{< /box >}}

{{< box type="example" title="Example 1.4: The $d$ shell in a cubic crystal field" >}}
For an ion at the centre of a regular octahedron of ligands the point group is $O_h$. The five $d$ orbitals decompose into the two-dimensional irreducible representation $e_g$ and the three-dimensional $t_{2g}$ (Fig. 1.6), spanned by the real combinations

$$
\begin{aligned}
e_g:\quad & d_{3z^2-r^2} = Y_{20},\qquad d_{x^2-y^2} = \tfrac{1}{\sqrt2}\bigl(Y_{22} + Y_{2,-2}\bigr),\\
t_{2g}:\quad & d_{xy} = \tfrac{i}{\sqrt2}\bigl(Y_{2,-2} - Y_{22}\bigr),\qquad d_{xz} = \tfrac{1}{\sqrt2}\bigl(Y_{2,-1} - Y_{21}\bigr),\qquad d_{yz} = \tfrac{i}{\sqrt2}\bigl(Y_{2,-1} + Y_{21}\bigr).
\end{aligned} \tag{1.66}
$$

The $e_g$ orbitals point towards the negatively charged ligands and are raised in energy, the $t_{2g}$ orbitals point between them. The splitting $\varepsilon_{e_g} - \varepsilon_{t_{2g}} =: 10Dq$ is of the order of $1$ to $3\,$eV in transition-metal oxides. A distortion of the octahedron lowers the symmetry and splits the remaining degeneracies, as in the tetragonal case shown in the figure. For Cu$^{2+}$ in La$_2$CuO$_4$ the octahedron is elongated along $z$, and the single hole of $3d^9$ resides in the $d_{x^2-y^2}$ orbital.
{{< /box >}}

{{< fig src="fig1-6.svg" caption="**Figure 1.6:** Crystal-field splitting of a $d$ shell. In a cubic environment the five degenerate orbitals split into the triplet $t_{2g}$ and the doublet $e_g$. A tetragonal distortion (elongated octahedron, as for Cu$^{2+}$ in La$_2$CuO$_4$) splits both further. The labels are the irreducible representations of the point groups $O_h$ and $D_{4h}$." alt="Level diagram: five degenerate 3d levels split into t2g and eg in cubic symmetry, and further into b2g, eg, a1g and b1g in tetragonal symmetry." width="600" >}}

A crystal field is often the justification for lattice models with a **reduced number of orbitals** ([Chapter 2](../../02-models/)): if the splitting is large compared to the other energy scales, only the partially filled irreducible representation matters. The $e_g$ orbitals are real and carry no orbital angular momentum, so they are insensitive to the spin-orbit coupling discussed next but hybridise strongly with the ligands (cuprates, nickelates). The $t_{2g}$ orbitals carry an effective angular momentum $l = 1$ and are affected by spin-orbit coupling (compounds of Ti, V, Cr, and the $4d$ and $5d$ elements).

## 1.6.3 Spin-orbit coupling

The relativistic correction that couples the spin of an electron to its orbital motion in the potential $V_{\mathrm{eff}}$ is, in first quantization,

$$
\hat H_{\mathrm{SOC}} = \sum_{\alpha=1}^N \xi(\hat r_\alpha)\;\hat{\vb l}_\alpha\cdot\hat{\vb s}_\alpha ,
\qquad
\xi(r) = \frac{1}{2m_e^2c^2}\,\frac{1}{r}\,\dv{V_{\mathrm{eff}}}{r} , \tag{1.67}
$$

with the electron mass $m_e$ (not to be confused with the magnetic quantum number). It is a one-body operator that acts on orbital and spin degrees of freedom at once. With $\vb l\cdot\vb s = l_z s_z + \tfrac12(l_+ s_- + l_- s_+)$ and the matrix elements [Eq. (1.63)](../07-atomic-terms/) its second-quantised form within a shell $nl$ reads

{{< box type="key" >}}
$$
\begin{aligned}
\hat H_{\mathrm{SOC}} ={}& \xi_{nl}\sum_{m,\sigma} m\,\sigma\;\hat n_{m\sigma}\\
&+ \frac{\xi_{nl}}{2}\sum_{m=-l}^{l-1}\sqrt{(l+m+1)(l-m)}\;\Bigl(\cre{m+1,\downarrow}\ann{m\uparrow} + \cre{m\uparrow}\ann{m+1,\downarrow}\Bigr),\\
\xi_{nl} ={}& \int_0^\infty\dd r\;R_{nl}^2(r)\,\xi(r) > 0 ,
\end{aligned} \tag{1.68}
$$
{{< /box >}}

where $\sigma = \pm\tfrac12$ in the first term. The first term is diagonal, the second flips the spin and simultaneously changes $m$ by one, so that $m + \sigma$ is conserved.

{{< box type="insight" title="Conserved quantities." >}}
You may convince yourself that $\comm{\hat H_{\mathrm{SOC}}}{\hat{\vb L}} \neq 0$ and $\comm{\hat H_{\mathrm{SOC}}}{\hat{\vb S}} \neq 0$, but

$$
\comm{\hat H_{\mathrm{SOC}}}{\hat{\vb J}} = 0,
\qquad
\hat{\vb J} = \hat{\vb L} + \hat{\vb S} . \tag{1.69}
$$

{{< reveal "Proof" >}}
$\vb l\cdot\vb s$ is a scalar product of two vectors and hence invariant under a simultaneous rotation of orbital and spin space, which is generated by $\hat{\vb J}$. A rotation of orbital space alone (generated by $\hat{\vb L}$) or of spin space alone (generated by $\hat{\vb S}$) changes the angle between $\vb l$ and $\vb s$. Spin-orbit coupling thus ties the spin to the “real world” of the lattice: the good quantum numbers become $J$ and $M_J$ instead of $L$, $M_L$, $S$, $M_S$. For a single electron the eigenvalues of $\vb l\cdot\vb s$ follow from $\vb j^2 = \vb l^2 + \vb s^2 + 2\,\vb l\cdot\vb s$. They are $\xi_{nl}\,l/2$ for $j = l+\tfrac12$ and $-\xi_{nl}(l+1)/2$ for $j = l-\tfrac12$ ([Exercise 1.4](../problems/)).
{{< /reveal >}}
{{< /box >}}

The coupling constant $\xi_{nl}$ grows rapidly with the nuclear charge. In the $3d$ shell it amounts to a few tens of meV and can be treated perturbatively. In $5d$ and $5f$ shells it competes with, or exceeds, the crystal-field splitting. Spin-orbit coupling is also the origin of the Rashba (surfaces) and Dresselhaus (bulk) spin splittings of band structures, and the spin-orbit splitting of core levels, e.g. into $2p_{1/2}$ and $2p_{3/2}$, is what X-ray spectroscopies resolve.
