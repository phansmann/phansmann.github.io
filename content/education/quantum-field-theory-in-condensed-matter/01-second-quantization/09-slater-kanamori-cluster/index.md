---
title: "Local Operators of Atoms and Ions III: Slater integrals, Kanamori interaction and the cluster Hamiltonian"
section: "1.6"
description: "The Coulomb interaction within a shell reduced by symmetry to a few Slater integrals, the Hubbard U and Hund's coupling, the Kanamori interaction, and the cluster Hamiltonian of an ion in a solid."
minutes: 35
weight: 90
---
## 1.6.4 Coulomb interaction in a shell: Slater integrals

We return to the Coulomb operator [Eq. (1.61)](../07-atomic-terms/). In [Sec. 1.5](../06-two-body-operators/) we evaluated its matrix elements in the momentum basis. For an atom we want them in the basis of angular momentum, $\lambda = (n,l,m,\sigma)$. Since the interaction is spin independent, $\sigma_i = \sigma_l$ and $\sigma_j = \sigma_k$ in [Eq. (1.52)](../06-two-body-operators/). Restricting ourselves to the states of a single shell $nl$ (**intra-shell** matrix elements),

$$
\hat V^{nl}_{\mathrm C} = \frac12\sum_{m_1m_2m_3m_4}\sum_{\sigma\sigma'} v^{nl}_{m_1m_2m_3m_4}\;\cre{m_1\sigma}\cre{m_2\sigma'}\ann{m_3\sigma'}\ann{m_4\sigma}, \tag{1.70}
$$

with, according to [Eq. (1.53)](../06-two-body-operators/),

$$
v^{nl}_{m_1m_2m_3m_4} = \int\dd^3r\,\dd^3r'\;\varphi^*_{nlm_1}(\vb r)\,\varphi^*_{nlm_2}(\vb r')\;\frac{e^2}{\abs{\vb r - \vb r'}}\;\varphi_{nlm_3}(\vb r')\,\varphi_{nlm_4}(\vb r) . \tag{1.71}
$$

Without thinking we would start to compute $(2l+1)^4$ such integrals, $625$ for a $d$ shell. Symmetry reduces this dramatically. The key is the **multipole expansion** of the Coulomb kernel known from electrostatics,

$$
\frac{e^2}{\abs{\vb r-\vb r'}} = e^2\sum_{k=0}^{\infty}\frac{r_<^k}{r_>^{k+1}}\,P_k(\cos\gamma) = e^2\sum_{k=0}^{\infty}\frac{r_<^k}{r_>^{k+1}}\,\frac{4\pi}{2k+1}\sum_{q=-k}^{k} Y_{kq}(\Omega)\,Y^*_{kq}(\Omega') , \tag{1.72}
$$

with $r_< = \min(r,r')$, $r_> = \max(r,r')$, the angle $\gamma$ between $\vb r$ and $\vb r'$, the Legendre polynomials $P_k$, and the solid angles $\Omega = (\theta,\phi)$, $\Omega' = (\theta',\phi')$. Inserting [Eq. (1.60)](../07-atomic-terms/) and Eq. (1.72) into Eq. (1.71), the integral factorises into radial and angular parts. The radial integrals are the **Slater integrals**

{{< box type="key" >}}
$$
F^k := e^2\int_0^\infty\!\dd r\int_0^\infty\!\dd r'\;R_{nl}^2(r)\,R_{nl}^2(r')\,\frac{r_<^k}{r_>^{k+1}} , \tag{1.73}
$$
{{< /box >}}

and the angular integrals are products of two **Gaunt coefficients**, integrals over three spherical harmonics,

$$
c^k(lm,lm') := \sqrt{\frac{4\pi}{2k+1}}\int\dd\Omega\;Y^*_{lm}(\Omega)\,Y_{k,\,m-m'}(\Omega)\,Y_{lm'}(\Omega) , \tag{1.74}
$$

which are pure numbers, tabulated or expressible through Clebsch-Gordan coefficients. They vanish unless $k$ is even (parity of $Y^*_{lm}Y_{lm'}$) and $k\le 2l$ (triangle rule), and the single sum over $q$ in Eq. (1.72) forces $q = m_1 - m_4 = m_3 - m_2$. Altogether,

{{< box type="key" >}}
$$
v^{nl}_{m_1m_2m_3m_4} = \delta_{m_1+m_2,\,m_3+m_4}\sum_{k=0,2,\ldots,2l} F^k\;c^k(lm_1,lm_4)\;c^k(lm_3,lm_2) . \tag{1.75}
$$
{{< /box >}}

The Kronecker delta is the conservation of $L_z$. Instead of $(2l+1)^4$ numbers, the whole interaction within a shell is fixed by $l+1$ parameters, $F^0$, $F^2$, $F^4$ for a $d$ shell and $F^0$, $F^2$, $F^4$, $F^6$ for an $f$ shell. Their calculation requires the radial functions $R_{nl}$. In practice $F^0$ is strongly reduced by screening in the solid and treated as an adjustable parameter, while the ratios of the higher integrals stay close to their atomic values, $F^4/F^2 \approx 0.63$ for $3d$ shells.

{{< box type="insight" title="Hubbard $U$ and Hund's $J_{\mathrm H}$." >}}
The Slater integrals are the atomic origin of the two interaction parameters that we will use throughout: the direct (Hubbard) interaction $U$ and the exchange (Hund's) coupling $J_{\mathrm H}$. They are defined as shell averages of the direct and exchange matrix elements, $U_{mm'} := v_{mm'm'm}$ and $J_{mm'} := v_{mm'mm'}$,

$$
\begin{aligned}
U &:= \frac{1}{(2l+1)^2}\sum_{mm'} U_{mm'} = F^0,\\
U - J_{\mathrm H} &:= \frac{1}{2l(2l+1)}\sum_{m\neq m'}\bigl(U_{mm'} - J_{mm'}\bigr)
\quad\Longrightarrow\quad
J_{\mathrm H} = \frac{F^2 + F^4}{14}\quad(d\text{ shell}).
\end{aligned} \tag{1.76}
$$

$U$ is the average cost of putting two electrons into the same shell, and $U - J_{\mathrm H}$ is the average cost for two electrons with parallel spins in different orbitals, which is lower because the antisymmetric orbital wave function keeps them apart. This is the second-quantised content of **Hund's first rule**: the Coulomb repulsion favours the maximal total spin.

Two words of caution. The reduction of the Slater integrals to $U$ and $J_{\mathrm H}$ is a choice of averages, not an identity. A $d$ shell has three independent integrals $F^0$, $F^2$, $F^4$, which two numbers cannot encode without a further assumption, here the atomic ratio $F^4/F^2\approx0.63$. Moreover, the orbitals of a lattice model are Wannier functions ([Chapter 2](../../02-models/)), which in an expansion around the ion contain multipole components beyond $l=2$, so that already the Slater parametrisation Eq. (1.75) is an approximation for them.
{{< /box >}}

## 1.6.5 Kanamori interaction

In a crystal field the natural orbitals are no longer the $Y_{lm}$ but the real symmetry-adapted combinations of [Example 1.4](../08-crystal-field-spin-orbit/), and often only one irreducible representation, the $t_{2g}$ or the $e_g$ orbitals, is partially filled. The interaction operator can be transformed into this basis with the Slater parametrisation Eq. (1.75). For a small number of orbitals, however, one may write it down almost from scratch. Consider a set of real, symmetry-equivalent orbitals $\alpha,\alpha',\ldots$ and the general form Eq. (1.70) with spin-independent matrix elements $v_{\alpha_1\alpha_2\alpha_3\alpha_4}$. We assume that (i) by the point-group symmetry, matrix elements in which an orbital index appears an odd number of times vanish, so that only $\{\alpha_1,\alpha_2,\alpha_3,\alpha_4\}$ with every orbital occurring twice or four times survive, and (ii) all orbitals are equivalent, so that three numbers suffice:

$$
U := v_{\alpha\alpha\alpha\alpha},
\qquad
U' := v_{\alpha\alpha'\alpha'\alpha},
\qquad
J_{\mathrm H} := v_{\alpha\alpha'\alpha\alpha'} = v_{\alpha\alpha\alpha'\alpha'}
\qquad(\alpha\neq\alpha') . \tag{1.77}
$$

The last equality holds for real orbitals. Carrying out the sum over spins ([Exercise 1.5](../problems/)) gives the **Kanamori interaction**

{{< box type="key" >}}
$$
\begin{aligned}
\hat H_{\mathrm{K}} ={}& U\sum_\alpha \hat n_{\alpha\uparrow}\hat n_{\alpha\downarrow} + \frac12\sum_{\alpha\neq\alpha'}\sum_{\sigma\sigma'}\bigl(U' - \delta_{\sigma\sigma'}J_{\mathrm H}\bigr)\,\hat n_{\alpha\sigma}\hat n_{\alpha'\sigma'}\\
&- J_{\mathrm H}\sum_{\alpha\neq\alpha'}\cre{\alpha\uparrow}\ann{\alpha\downarrow}\cre{\alpha'\downarrow}\ann{\alpha'\uparrow} + J_{\mathrm H}\sum_{\alpha\neq\alpha'}\cre{\alpha\uparrow}\cre{\alpha\downarrow}\ann{\alpha'\downarrow}\ann{\alpha'\uparrow} .
\end{aligned} \tag{1.78}
$$
{{< /box >}}

The four terms have a transparent meaning: the **intra-orbital** repulsion $U$, the **inter-orbital** repulsion $U'$ reduced by the exchange $J_{\mathrm H}$ for parallel spins (Hund's first rule as a density-density term), the **spin flip**, which exchanges the spins of two electrons in different orbitals, and the **pair hopping**, which transfers a pair of electrons from one orbital to another. The spin-flip and pair-hopping terms are what makes $\hat H_{\mathrm K}$ invariant under spin rotations, $\comm{\hat H_{\mathrm K}}{\hat{\vb S}} = 0$: without them the $M_S = 0$ member of a triplet would not be degenerate with $M_S = \pm1$. Evaluating Eq. (1.75) in the cubic basis [Eq. (1.66)](../08-crystal-field-spin-orbit/) gives the three parameters in terms of the Slater integrals,

$$
\begin{array}{l|ccc}
 & U & U' & J_{\mathrm H}\\\hline
t_{2g} & F^0 + \frac{4}{49}\,(F^2 + F^4) & F^0 - \frac{2}{49}F^2 - \frac{4}{441}F^4 & \frac{3}{49}F^2 + \frac{20}{441}F^4\\[3pt]
e_g & F^0 + \frac{4}{49}\,(F^2 + F^4) & F^0 - \frac{4}{49}F^2 + \frac{6}{441}F^4 & \frac{4}{49}F^2 + \frac{15}{441}F^4
\end{array} \tag{1.79}
$$

In both cases $U' = U - 2J_{\mathrm H}$, a relation that is often imposed from the outset. For $3d$ oxides typical values are $U \approx 2$ to $5\,$eV after screening and $J_{\mathrm H} \approx 0.5$ to $1\,$eV. The Kanamori form is the standard interaction of multi-orbital Hubbard models for transition-metal compounds. The detour via the atomic integrals is not always useful, though. In practice one often parametrises the full four-index tensor $v_{\alpha_1\alpha_2\alpha_3\alpha_4}$ directly, by a constrained ab initio calculation or by a fit to experiment, and the Kanamori form is then a convenient truncation of it.

## 1.6.6 The cluster Hamiltonian

At this point we can write down the Hamiltonian of an atom or ion in a solid in second quantization, the **cluster Hamiltonian**

{{< box type="key" >}}
$$
\hat H_{\mathrm{cluster}} = \underbrace{\hat H_0 + \hat H_{\mathrm{CF}} + \hat H_{\mathrm{SOC}}}_{\text{one-body}} + \underbrace{\hat H_{\mathrm{int}}}_{\text{two-body}} , \tag{1.80}
$$
{{< /box >}}

with the interaction in the Slater parametrisation Eq. (1.75) or in the Kanamori form Eq. (1.78). The one-body part fixes which single-particle states are relevant and in which basis the problem is best formulated. The two-body part decides the energies of the configurations within these states. Is this good for something? Yes, trust me! The step from the cluster to the solid, letting electrons move between the clusters, is the subject of the next [Chapter 2](../../02-models/).

{{< box type="side" title="Matthias' rules." >}}
The cuprates (La$_{2-x}$Sr$_x$CuO$_4$: an antiferromagnetic insulator at $x=0$, a superconductor with $T_c \approx 40\,$K upon doping, a “strange metal” above) and the heavy-fermion compounds (antiferromagnetic order at $T_N \sim 10\,$K, superconductivity at $T_c \sim 1\,$K) are both built from ions close to the localised atomic limit. Both contradict the empirical rules for finding superconductors that Bernd Matthias distilled from the conventional superconductors (Matthias 1957, Wikipedia: Matthias rules, Mazin 2010): high symmetry is good, high density of states is good, stay away from oxygen, stay away from magnetism, stay away from insulators, and stay away from theorists. The cuprates violate four of the five physical rules.
{{< /box >}}

## References

- B. T. Matthias, Superconductivity in the Periodic System, *Progress in Low Temperature Physics* **2**, 138-150 (1957).
- Matthias rules, Wikipedia, [https://en.wikipedia.org/wiki/Matthias_rules](https://en.wikipedia.org/wiki/Matthias_rules) (accessed 25 October 2026).
- I. I. Mazin, Superconductivity gets an iron boost, *Nature* **464**, 183-186 (2010).
