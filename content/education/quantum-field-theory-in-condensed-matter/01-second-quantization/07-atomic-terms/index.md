---
title: "Local Operators of Atoms and Ions I: atomic terms"
section: "1.6"
description: "The single-particle basis of an ion, the multiplet problem of a partially filled shell, and total angular momentum and spin as the labels of atomic terms."
minutes: 20
weight: 70
---
*Readers who are not interested in material-realistic operators based on atomic physics can safely skip this section and continue with [Chapter 2](../../02-models/).*

The examples so far, free particles in a box and their Coulomb scattering, belong to the **delocalised limit**. We now make an excursion to the opposite, **localised limit**: the electrons of a single atom or ion. After all, ions are the building blocks of solids (a fact that is easily forgotten even by professionals), and some of the most interesting materials are closer to this limit than to the electron gas. The operators collected here, the crystal field, the spin-orbit coupling and the local Coulomb interaction, reappear as the local terms of every lattice model in [Chapter 2](../../02-models/).

**Single-particle basis.** Recall the hydrogen atom. Its generalisation to a many-electron atom in a single-particle (mean-field) description is

$$
\hat h = \frac{\hat{\vb p}^2}{2m} + V_{\mathrm{eff}}(r) , \tag{1.59}
$$

where the **spherical effective potential** $V_{\mathrm{eff}}(r)$ felt by a valence electron contains the nuclear charge screened by the core electrons (Fig. 1.5). Because $V_{\mathrm{eff}}$ is spherical, the principal quantum number $n$, the angular momentum $l$, its projection $m$ (the eigenvalue of $l_z$) and the spin $\sigma$ remain good quantum numbers, and the single-particle wave functions factorise into a radial and an angular part,

$$
\varphi_{nlm}(\vb r) = \frac{1}{r}\,R_{nl}(r)\,Y_{lm}(\theta,\phi) ,
\qquad
\int_0^\infty \dd r\, R_{nl}^2(r) = 1 , \tag{1.60}
$$

with the spherical harmonics $Y_{lm}$. In contrast to the hydrogen atom, the single-particle energies $\varepsilon_{nl}$ depend on $l$ and not only on $n$. The one-body Hamiltonian built from Eq. (1.59) is diagonal in this basis, $\hat H_0 = \sum_{nlm\sigma}\varepsilon_{nl}\,\hat n_{nlm\sigma}$.

{{< fig src="fig1-5.svg" caption="**Figure 1.5:** The valence electrons of an ion (here the $3d$ shell) move in the spherical effective potential of the nucleus screened by the closed inner shells ($1s$ to $3p$). The quantum numbers $n$, $l$, $m$, $\sigma$ of the hydrogen atom survive, but the energies depend on $n$ and $l$." alt="Left: nucleus with electron shells. Right: the inner shells merged into a screened core potential, surrounded by the 3d valence shell." width="490" >}}

{{< box type="insight" title="Question." >}}
What is the Hamiltonian of the hydrogen atom in second quantization?

{{< reveal "Answer" >}}
$\hat H = \sum_{\lambda}\varepsilon_{n}\,\hat n_{\lambda}$ with $\varepsilon_n = -\mathrm{Ry}/n^2$, where $\lambda = (n,l,m,\sigma)$ and the eigenvalue depends on the principal quantum number only. Every one-body operator is diagonal in its own eigenbasis, cf. [Eq. (1.44)](../05-one-body-operators/).
{{< /reveal >}}
{{< /box >}}

{{< box type="example" title="Example 1.3: Cu$^{2+}$ in La$_2$CuO$_4$" >}}
The copper ion in the parent compound of the cuprate superconductors has the electronic configuration $[\mathrm{Ar}]\,3d^9$: the closed shells of argon plus nine electrons in the $3d$ shell, i.e., one hole. Along the series of divalent $3d$ transition-metal ions the shell is filled from $3d^1$ (Sc$^{2+}$) to $3d^9$ (Cu$^{2+}$), and the dimensions of the corresponding $N$-particle sectors are those of [Example 1.1](../02-occupation-numbers-fock-space/):

$$
\begin{array}{c|ccccccccc}
N & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9\\\hline
\text{ion} & \mathrm{Sc}^{2+} & \mathrm{Ti}^{2+} & \mathrm{V}^{2+} & \mathrm{Cr}^{2+} & \mathrm{Mn}^{2+} & \mathrm{Fe}^{2+} & \mathrm{Co}^{2+} & \mathrm{Ni}^{2+} & \mathrm{Cu}^{2+}\\
\dim\Fock^N & 10 & 45 & 120 & 210 & 252 & 210 & 120 & 45 & 10
\end{array}
$$

In the single-particle picture all configurations of a given $N$ are degenerate, since $\hat H_0$ assigns the same energy $N\varepsilon_{3d}$ to each of them. Experiment shows instead a rich **multiplet structure**. The lesson is to stop thinking about the energy of *shells* and to think about the energy of *configurations*: the degeneracy is lifted by the operators that we now introduce.
{{< /box >}}

## 1.6.1 Atomic terms: angular momentum and the Coulomb operator

The dominant term beyond $\hat H_0$ is the Coulomb repulsion between the valence electrons, in first quantization

$$
\hat V_{\mathrm C} = \frac{e^2}{2}\sum_{\alpha\neq\beta}\frac{1}{\abs{\hat{\vb r}_\alpha - \hat{\vb r}_\beta}} . \tag{1.61}
$$

It is not invariant under a rotation of an individual electron, so $l$ and $m$ of a single electron are no longer good quantum numbers. It *is* invariant under a simultaneous rotation of all electrons, and it does not depend on spin. Consequently the **total** orbital angular momentum and the total spin,

{{< box type="key" >}}
$$
\hat{\vb L} = \sum_{\sigma}\sum_{m,m'}\cre{m\sigma}\,(\vb l)_{mm'}\,\ann{m'\sigma},
\qquad
\hat{\vb S} = \sum_{m}\sum_{\sigma,\sigma'}\cre{m\sigma}\,(\vb S)_{\sigma\sigma'}\,\ann{m\sigma'}, \tag{1.62}
$$
{{< /box >}}

commute with $\hat V_{\mathrm C}$. Both are one-body operators of the form [Eq. (1.42)](../05-one-body-operators/). The spin matrices are those of Eq. (1.49), and the orbital matrices in the basis $\ket{lm}$ of a given shell are

$$
(l_z)_{mm'} = m\,\delta_{mm'},
\qquad
(l_\pm)_{mm'} = \sqrt{l(l+1) - m'(m'\pm1)}\;\delta_{m,\,m'\pm1},
\qquad
l_\pm = l_x \pm i\,l_y . \tag{1.63}
$$

{{< box type="insight" title="Question." >}}
Why is the total spin conserved although $\hat V_{\mathrm C}$ does not depend on spin at all?

{{< reveal "Answer" >}}
Precisely *because* it does not depend on spin: a spin-independent operator commutes with every spin rotation, hence with $\hat{\vb S}$. The non-trivial point is that the *energies* nevertheless depend on $S$, through the antisymmetry of the wave function (Hund's first rule, see [Exercise 1.5](../problems/)).
{{< /reveal >}}
{{< /box >}}

{{< box type="insight" title="Question." >}}
$\hat{\vb L}$ and $\hat{\vb S}$ are vector operators. Which eigenvalues can serve as quantum numbers?

{{< reveal "Answer" >}}
The components do not commute among each other, so one chooses the commuting set $\hat{\vb L}^2$, $\hat L_z$, $\hat{\vb S}^2$, $\hat S_z$ with eigenvalues $L(L+1)$, $M_L$, $S(S+1)$, $M_S$. Since $\hat V_{\mathrm C}$ commutes with $\hat L_\pm$ and $\hat S_\pm$, states that differ only in $M_L$ or $M_S$ are degenerate. The multiplets are therefore labelled by $L$ and $S$ alone, as **atomic terms** ${}^{2S+1}L$ with the spectroscopic letters $S,P,D,F,G,\ldots$ for $L = 0,1,2,3,4,\ldots$ The ground state of $3d^9$, for instance, is the term ${}^2D$ (one hole in a $d$ shell), while $3d^5$ (Mn$^{2+}$) has the ground term ${}^6S$.
{{< /reveal >}}
{{< /box >}}

Up to here we have used only symmetry (a real theoretician is, obviously, lazy and avoids explicit calculations whenever possible). To compute the energies of the terms, we need the matrix elements of $\hat V_{\mathrm C}$. We will compute them in [Sec. 1.6.4](../09-slater-kanamori-cluster/). Before that, we collect two further one-body operators that are important in models for real materials (see the next lesson).
