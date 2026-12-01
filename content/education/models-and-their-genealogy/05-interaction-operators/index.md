---
title: "Interaction operators of Hubbard-type models"
description: "The on-site interaction of a multi-orbital model at three levels: the full Coulomb interaction of a shell with Slater integrals, the Kanamori interaction, and the density-density form. What each keeps, what it drops, and which symmetries survive."
minutes: 20
weight: 50
---
With one orbital per site the on-site interaction is $U\hat n_{i\uparrow}\hat n_{i\downarrow}$ and nothing else. With several orbitals it is the general two-body operator of a shell ([Sec. 1.6.4](../../quantum-field-theory-in-condensed-matter/01-second-quantization/09-slater-kanamori-cluster/)),

$$
\hat V^{nl}_{\mathrm C} = \frac12\sum_{m_1m_2m_3m_4}\sum_{\sigma\sigma'} v^{nl}_{m_1m_2m_3m_4}\;\cre{m_1\sigma}\cre{m_2\sigma'}\ann{m_3\sigma'}\ann{m_4\sigma} , \tag{1.70}
$$

with $(2l+1)^4$ matrix elements, $625$ for a $d$ shell. Hubbard-type models use it at three levels of detail. The pictures first:

{{< fig src="processes.svg" width="760" alt="Electron configurations in two orbitals for the density-density terms, spin flip and pair hopping as arrows between two configurations, and a scattering process between the five m levels of a d shell" caption=`The processes of the three interaction operators. (a) Density-density: only products of occupation numbers, diagonal in the occupation-number basis. Two electrons in one orbital cost $U$, in two different orbitals $U'$ for antiparallel and $U' - J_{\mathrm H}$ for parallel spins. (b) Kanamori: in addition the spin flip, which exchanges the spins of two electrons in different orbitals, and the pair hopping, which moves a pair from one orbital to another, both with amplitude $J_{\mathrm H}$. (c) Full Coulomb interaction of a $d$ shell: every process that conserves $L_z$, $m_1 + m_2 = m_3 + m_4$, for example two electrons scattering from $m = 2$ and $m = -1$ into $m = 1$ and $m = 0$.` >}}

## Full Coulomb interaction: Slater integrals

The multipole expansion of $e^2/\abs{\vb r - \vb r'}$ factorises every matrix element into radial integrals, the **Slater integrals** $F^k$ (1.73), and pure numbers, the Gaunt coefficients $c^k$ (1.74):

{{< box type="key" >}}
$$
v^{nl}_{m_1m_2m_3m_4} = \delta_{m_1+m_2,\,m_3+m_4}\sum_{k=0,2,\ldots,2l} F^k\;c^k(lm_1,lm_4)\;c^k(lm_3,lm_2) . \tag{1.75}
$$
{{< /box >}}

- **Parameters:** $l + 1$ numbers, $F^0$, $F^2$, $F^4$ for a $d$ shell, $F^0$ to $F^6$ for an $f$ shell. $F^0$ is strongly screened in a solid and treated as adjustable, while $F^4/F^2\approx0.63$ stays close to the atomic value for $3d$ shells.
- **Symmetry:** the interaction is invariant under a simultaneous rotation of all electrons and does not depend on spin, so the total $\hat{\vb L}$ and $\hat{\vb S}$ commute with it. The Kronecker delta is the conservation of $L_z$.
- **Limits:** the Slater form assumes atomic orbitals. Wannier orbitals contain multipole components beyond $l$, so for them already (1.75) is an approximation.

The two parameters used throughout are shell averages of the direct and exchange elements $U_{mm'} = v_{mm'm'm}$ and $J_{mm'} = v_{mm'mm'}$:

$$
\begin{aligned}
U &:= \frac{1}{(2l+1)^2}\sum_{mm'} U_{mm'} = F^0,\\
U - J_{\mathrm H} &:= \frac{1}{2l(2l+1)}\sum_{m\neq m'}\bigl(U_{mm'} - J_{mm'}\bigr)
\quad\Longrightarrow\quad
J_{\mathrm H} = \frac{F^2 + F^4}{14}\quad(d\text{ shell}).
\end{aligned} \tag{1.76}
$$

Three integrals cannot be encoded in two numbers without a further assumption, here the atomic ratio $F^4/F^2$.

## Kanamori interaction

For a set of real, symmetry-equivalent orbitals $\alpha$, for instance the $t_{2g}$ or the $e_g$ orbitals in a cubic crystal field, assume that (i) matrix elements in which an orbital index appears an odd number of times vanish and (ii) all orbitals are equivalent. Three numbers remain,

$$
U := v_{\alpha\alpha\alpha\alpha},
\qquad
U' := v_{\alpha\alpha'\alpha'\alpha},
\qquad
J_{\mathrm H} := v_{\alpha\alpha'\alpha\alpha'} = v_{\alpha\alpha\alpha'\alpha'}
\qquad(\alpha\neq\alpha') , \tag{1.77}
$$

and the sum over spins gives the **Kanamori interaction**

{{< box type="key" >}}
$$
\begin{aligned}
\hat H_{\mathrm{K}} ={}& U\sum_\alpha \hat n_{\alpha\uparrow}\hat n_{\alpha\downarrow} + \frac12\sum_{\alpha\neq\alpha'}\sum_{\sigma\sigma'}\bigl(U' - \delta_{\sigma\sigma'}J_{\mathrm H}\bigr)\,\hat n_{\alpha\sigma}\hat n_{\alpha'\sigma'}\\
&- J_{\mathrm H}\sum_{\alpha\neq\alpha'}\cre{\alpha\uparrow}\ann{\alpha\downarrow}\cre{\alpha'\downarrow}\ann{\alpha'\uparrow} + J_{\mathrm H}\sum_{\alpha\neq\alpha'}\cre{\alpha\uparrow}\cre{\alpha\downarrow}\ann{\alpha'\downarrow}\ann{\alpha'\uparrow} .
\end{aligned} \tag{1.78}
$$
{{< /box >}}

The four terms: intra-orbital repulsion $U$, inter-orbital repulsion $U'$ reduced by $J_{\mathrm H}$ for parallel spins (Hund's first rule as a density-density term), **spin flip**, and **pair hopping**. Evaluating (1.75) in the cubic basis fixes the three parameters by the Slater integrals:

$$
\begin{array}{l|ccc}
 & U & U' & J_{\mathrm H}\\\hline
t_{2g} & F^0 + \frac{4}{49}\,(F^2 + F^4) & F^0 - \frac{2}{49}F^2 - \frac{4}{441}F^4 & \frac{3}{49}F^2 + \frac{20}{441}F^4\\[3pt]
e_g & F^0 + \frac{4}{49}\,(F^2 + F^4) & F^0 - \frac{4}{49}F^2 + \frac{6}{441}F^4 & \frac{4}{49}F^2 + \frac{15}{441}F^4
\end{array} \tag{1.79}
$$

In both cases $U' = U - 2J_{\mathrm H}$, a relation that is often imposed from the outset. It holds only for symmetry-equivalent orbitals, and when the shell is not a single irreducible representation the full four-index tensor replaces $\hat H_{\mathrm K}$. For $3d$ oxides typical values are $U\approx2$ to $5\,$eV after screening and $J_{\mathrm H}\approx0.5$ to $1\,$eV.

## Density-density approximation

Keeping only the first line of (1.78),

$$
\begin{aligned}
\hat H_{\mathrm{dd}} = U\sum_\alpha \hat n_{\alpha\uparrow}\hat n_{\alpha\downarrow} + \frac12\sum_{\alpha\neq\alpha'}\sum_{\sigma\sigma'}\bigl(U' - \delta_{\sigma\sigma'}J_{\mathrm H}\bigr)\,\hat n_{\alpha\sigma}\hat n_{\alpha'\sigma'} ,
\end{aligned}
$$

gives an operator that is diagonal in the occupation-number basis. It is popular in quantum Monte Carlo calculations, but it **breaks the spin-rotation invariance**. The spin flip and the pair hopping are exactly what makes $\hat H_{\mathrm K}$ commute with $\hat{\vb S}$, and without them the members of a Hund's rule multiplet are no longer degenerate. Two electrons in two orbitals show it directly:

{{< fig src="two-electron.svg" width="680" alt="Level diagram: three pairs of degenerate density-density levels connected by dashed lines to the Kanamori triplet and three singlets" caption=`Two electrons in two equivalent orbitals ([Exercise 1.5](../../quantum-field-theory-in-condensed-matter/01-second-quantization/problems/)). Left: the density-density operator is diagonal, with three doubly degenerate levels. Right: in the Kanamori interaction the spin flip mixes the two antiparallel configurations into the $M_S = 0$ member of the triplet at $U' - J_{\mathrm H}$ and a singlet at $U' + J_{\mathrm H}$, and the pair hopping mixes the two doubly occupied configurations into singlets at $U \pm J_{\mathrm H}$. The triplet is the ground state (Hund's first rule). In the density-density form its $M_S = 0$ member sits at $U'$, above $M_S = \pm1$. Drawn for $U' = U - 2J_{\mathrm H}$, where $U' + J_{\mathrm H} = U - J_{\mathrm H}$.` >}}

## Comparison

| | full Coulomb (1.75) | Kanamori (1.78) | density-density |
|:--|:--|:--|:--|
| parameters | $l + 1$: $F^0$, $F^2$, $F^4$ ($d$) | $U$, $U'$, $J_{\mathrm H}$ (two with $U' = U - 2J_{\mathrm H}$) | $U$, $U'$, $J_{\mathrm H}$ |
| processes | all with $m_1 + m_2 = m_3 + m_4$ | $\hat n\hat n$, spin flip, pair hopping | $\hat n\hat n$ only |
| spin rotations | yes | yes | no |
| orbital rotations | rotations of the shell, $\hat{\vb L}$ conserved | yes for $U' = U - 2J_{\mathrm H}$, otherwise no | no (for $J_{\mathrm H}\neq0$) |
| what is dropped | nothing within the shell (atomic orbitals assumed) | elements with an orbital index appearing an odd number of times, inequivalent orbitals | spin flip and pair hopping |
| typical use | atoms and ions, cluster calculations | $t_{2g}$ or $e_g$ shells, multi-orbital Hubbard (2.69) | quantum Monte Carlo |

The orbital-rotation entries for the Kanamori and the density-density form go beyond the lecture notes. With $U' = U - 2J_{\mathrm H}$ the operator (1.78) commutes with the generators $\sum_\sigma(\cre{\alpha\sigma}\ann{\alpha'\sigma} - \cre{\alpha'\sigma}\ann{\alpha\sigma})$ of real rotations among the equivalent orbitals, as a direct computation for two and three orbitals confirms. For $U'\neq U - 2J_{\mathrm H}$, and for the density-density form, it does not.

{{< box type="remark" title="Same letters, different numbers." >}}

$U$ and $J_{\mathrm H}$ mean different things in (1.76) and (1.77). The shell average is $U = F^0$, the Kanamori $U$ is the intra-orbital element $F^0 + \frac{4}{49}(F^2 + F^4)$, larger by $\frac{4}{49}(F^2 + F^4)$. With $F^4/F^2 = 0.63$ the shell average $J_{\mathrm H} = (F^2 + F^4)/14$ is $0.116\,F^2$, while the Kanamori $J_{\mathrm H}$ of (1.79) is $0.090\,F^2$ for $t_{2g}$ and $0.103\,F^2$ for $e_g$. Always check which definition a parameter set uses before comparing values.

{{< /box >}}

Where Hund's coupling matters in the other episodes: it makes the superexchange between different orbitals ferromagnetic ([spin models](../04-spin-models/)), it is the ferromagnetic coupling of double exchange, and it produces the Hund's metals of the multi-orbital Hubbard model ([itinerant electrons](../02-itinerant-electrons/)).

Full lessons: [Secs. 1.6.4 to 1.6.6](../../quantum-field-theory-in-condensed-matter/01-second-quantization/09-slater-kanamori-cluster/) and, for the atomic terms, [Sec. 1.6.1](../../quantum-field-theory-in-condensed-matter/01-second-quantization/07-atomic-terms/).
