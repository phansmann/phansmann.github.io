---
title: "The Hubbard Dimer I: basis, symmetries and the non-interacting limit"
section: "5.4"
description: "The two-site Hubbard model: its Fock space, the symmetry sectors of fixed particle number and spin, and the exact solution without interaction."
minutes: 30
weight: 60
---
Before we turn to approximations for the infinite lattice, we solve the smallest non-trivial piece of the Hubbard model [Eq. (5.52)](../05-models-in-second-quantization/) exactly: two sites, one orbital per site, with on-site energy $\varepsilon$, hopping $t$ and on-site interaction $U$. This **Hubbard dimer** can be thought of as two neighbouring sites cut out of the lattice (Fig. 5.8). It is small enough to be diagonalised by hand, and it already shows what a mean-field description must miss.

{{< fig src="fig5-8.svg" caption="**Figure 5.8:** The Hubbard dimer: two neighbouring sites of the lattice with on-site energy $\varepsilon$, hopping $t$ and on-site interaction $U$." alt="A small square lattice with two neighbouring sites framed and enlarged as two circles labelled 1 and 2, connected by a hopping arrow t, each with the labels U and epsilon." width="390" >}}

## 5.4.1 Hamiltonian, basis and symmetries

The Hamiltonian reads

{{< box type="key" >}}
$$
H^{\mathrm{Dimer}} = -t\sum_{\sigma}\bigl(c^\dagger_{1\sigma}c_{2\sigma} + c^\dagger_{2\sigma}c_{1\sigma}\bigr) + U\bigl(\hat n_{1\uparrow}\hat n_{1\downarrow} + \hat n_{2\uparrow}\hat n_{2\downarrow}\bigr) + \varepsilon\,\hat N_e , \tag{5.53}
$$
{{< /box >}}

with the total particle number $\hat N_e = \sum_{i=1,2}\sum_\sigma \hat n_{i\sigma}$. There are $M = 4$ single-particle states. We fix their normal order once and for all as

$$
\{1\!\uparrow,\; 1\!\downarrow,\; 2\!\uparrow,\; 2\!\downarrow\} , \tag{5.54}
$$

and write the Slater determinants in a pictorial notation that lists the occupation of site 1 and site 2, with “$-$” for an empty site. According to [Eq. (5.16)](../03-creation-annihilation-operators/) the creation operators act in normal order, for example

$$
\ket{\uparrow,\uparrow} = \ket{1,0,1,0} = c^\dagger_{1\uparrow}c^\dagger_{2\uparrow}\ket{0} = -\,c^\dagger_{2\uparrow}c^\dagger_{1\uparrow}\ket{0},
\qquad
\ket{\uparrow\downarrow,\uparrow} = \ket{1,1,1,0} = c^\dagger_{1\uparrow}c^\dagger_{1\downarrow}c^\dagger_{2\uparrow}\ket{0} . \tag{5.55}
$$

The sign in the first example is the whole point of fixing a normal order: without it the state is defined only up to a sign. The particle number can take the values $N_e \in \{0,1,2,3,4\}$, and by [Eq. (5.12)](../02-second-quantization-fock-space/)

$$
\dim\mathcal F^{(N_e)} = \binom{4}{N_e} = \{1,\,4,\,6,\,4,\,1\},
\qquad
\dim\mathcal F = 16 = 2^{4} . \tag{5.56}
$$

Our goal is the full set of eigenstates and eigenenergies. **The first thought must always be about symmetries and conservation laws.** Two are obvious here. Neither the hopping nor the interaction changes the number of electrons, and neither flips a spin:

$$
\comm{H^{\mathrm{Dimer}}}{\hat N_e} = 0,
\qquad
\comm{H^{\mathrm{Dimer}}}{\hat S_z^{\mathrm{tot}}} = 0,
\qquad
\hat S_z^{\mathrm{tot}} = \tfrac12\sum_{i=1,2}\bigl(\hat n_{i\uparrow} - \hat n_{i\downarrow}\bigr) . \tag{5.57}
$$

The Hamiltonian is therefore block diagonal if we sort the 16 Slater determinants into sectors of fixed $(N_e, S_z)$:

$$
\def\arraystretch{1.35}\small
\begin{array}{c|c|c|c|c|c}
N_e & S_z = 0 & S_z = +\tfrac12 & S_z = -\tfrac12 & S_z = +1 & S_z = -1 \\\hline
0 & \ket{-,-} \equiv \ket{0} & & & & \\
1 & & \ket{\uparrow,-},\ \ket{-,\uparrow} & \ket{\downarrow,-},\ \ket{-,\downarrow} & & \\
2 & \ket{\uparrow,\downarrow},\ \ket{\downarrow,\uparrow},\ \ket{\uparrow\downarrow,-},\ \ket{-,\uparrow\downarrow} & & & \ket{\uparrow,\uparrow} & \ket{\downarrow,\downarrow} \\
3 & & \ket{\uparrow\downarrow,\uparrow},\ \ket{\uparrow,\uparrow\downarrow} & \ket{\uparrow\downarrow,\downarrow},\ \ket{\downarrow,\uparrow\downarrow} & & \\
4 & \ket{\uparrow\downarrow,\uparrow\downarrow} & & & &
\end{array} \tag{5.58}
$$

The largest block is $4\times4$. Four sectors contain a single state, so four of the 16 eigenstates come for free: $\ket{0}$, $\ket{\uparrow,\uparrow}$, $\ket{\downarrow,\downarrow}$ and $\ket{\uparrow\downarrow,\uparrow\downarrow}$.

## 5.4.2 The non-interacting limit $U=0$

**One-dimensional sectors.** In the vacuum there is nothing to hop and nothing to count, in the full dimer there is no space to hop, and in $\ket{\uparrow,\uparrow}$ the Pauli principle blocks the hopping:

$$
H\ket{0} = 0,
\qquad
H\ket{\uparrow,\uparrow} = 2\varepsilon\ket{\uparrow,\uparrow},
\qquad
H\ket{\downarrow,\downarrow} = 2\varepsilon\ket{\downarrow,\downarrow},
\qquad
H\ket{\uparrow\downarrow,\uparrow\downarrow} = 4\varepsilon\ket{\uparrow\downarrow,\uparrow\downarrow} . \tag{5.59}
$$

**One electron, $N_e = 1$, $S_z = \pm\tfrac12$.** In the basis $\{\ket{\uparrow,-}, \ket{-,\uparrow}\}$ the diagonal elements are $\varepsilon$. The off-diagonal element follows from the anticommutation relations [Eq. (5.20)](../03-creation-annihilation-operators/):

$$
\mel{\uparrow,-}{H}{-,\uparrow} = -t\,\mel{0}{c_{1\uparrow}\,c^\dagger_{1\uparrow}c_{2\uparrow}\,c^\dagger_{2\uparrow}}{0} = -t\,\mel{0}{\bigl(1 - c^\dagger_{1\uparrow}c_{1\uparrow}\bigr)\bigl(1 - c^\dagger_{2\uparrow}c_{2\uparrow}\bigr)}{0} = -t . \tag{5.60}
$$

Hence

$$
H^{N_e=1} = \begin{pmatrix} \varepsilon & -t \\ -t & \varepsilon \end{pmatrix},
\qquad
\frac{1}{\sqrt2}\bigl(\ket{\uparrow,-} \pm \ket{-,\uparrow}\bigr)
\quad\text{with energy}\quad \varepsilon \mp t , \tag{5.61}
$$

and the same for spin down. These are the bonding and antibonding orbitals of the dimer, the two-site version of a tight-binding band.

**Three electrons, $N_e = 3$, $S_z = \pm\tfrac12$.** The diagonal elements are $3\varepsilon$. In the off-diagonal element the operators have to be reordered, and this time a sign survives. Acting on $\ket{\uparrow\downarrow,\uparrow}$, the only allowed process moves the down electron from site 1 to site 2:

$$
\begin{align}
{-t}\,c^\dagger_{2\downarrow}c_{1\downarrow}\;c^\dagger_{1\uparrow}c^\dagger_{1\downarrow}c^\dagger_{2\uparrow}\ket{0}
&= t\,c^\dagger_{2\downarrow}\,c^\dagger_{1\uparrow}\,c_{1\downarrow}c^\dagger_{1\downarrow}\,c^\dagger_{2\uparrow}\ket{0} = t\,c^\dagger_{2\downarrow}c^\dagger_{1\uparrow}c^\dagger_{2\uparrow}\ket{0} \notag \\
&= t\,c^\dagger_{1\uparrow}c^\dagger_{2\uparrow}c^\dagger_{2\downarrow}\ket{0} = t\,\ket{\uparrow,\uparrow\downarrow} . \tag{5.62}
\end{align}
$$

The first sign comes from moving $c_{1\downarrow}$ past $c^\dagger_{1\uparrow}$. Moving $c^\dagger_{2\downarrow}$ to the right past two creation operators gives no further sign. Therefore

$$
H^{N_e=3} = \begin{pmatrix} 3\varepsilon & t \\ t & 3\varepsilon \end{pmatrix},
\qquad
\frac{1}{\sqrt2}\bigl(\ket{\uparrow\downarrow,\uparrow} \pm \ket{\uparrow,\uparrow\downarrow}\bigr)
\quad\text{with energy}\quad 3\varepsilon \pm t , \tag{5.63}
$$

and again the same for $S_z = -\tfrac12$. Three electrons behave like a single hole.

**Two electrons, $N_e = 2$, $S_z = 0$.** This is the only sector left, and the only one that requires some work. We order the basis as $\{\ket{\uparrow,\downarrow},\ \ket{\downarrow,\uparrow},\ \ket{\uparrow\downarrow,-},\ \ket{-,\uparrow\downarrow}\}$. With the convention Eq. (5.55), for example,

$$
H_t\ket{\uparrow,\downarrow} = -t\bigl(c^\dagger_{1\downarrow}c_{2\downarrow} + c^\dagger_{2\uparrow}c_{1\uparrow}\bigr)c^\dagger_{1\uparrow}c^\dagger_{2\downarrow}\ket{0} = -t\bigl(c^\dagger_{1\uparrow}c^\dagger_{1\downarrow} + c^\dagger_{2\uparrow}c^\dagger_{2\downarrow}\bigr)\ket{0} = -t\bigl(\ket{\uparrow\downarrow,-} + \ket{-,\uparrow\downarrow}\bigr), \tag{5.64}
$$

where $H_t$ denotes the hopping part of Eq. (5.53). In the same way one finds $H_t\ket{\downarrow,\uparrow} = t\,(\ket{\uparrow\downarrow,-} + \ket{-,\uparrow\downarrow})$. The Hamiltonian matrix in this sector is

$$
H^{N_e=2,\,S_z=0}_{U=0} =
\begin{pmatrix}
2\varepsilon & 0 & -t & -t \\
0 & 2\varepsilon & t & t \\
{-t} & t & 2\varepsilon & 0 \\
{-t} & t & 0 & 2\varepsilon
\end{pmatrix} . \tag{5.65}
$$

{{< box type="remark" >}}
The signs of the off-diagonal elements depend on the sign convention for the basis states. Flipping the sign of one basis state flips the sign of its row and column. The eigenvalues do not care.
{{< /box >}}

The structure of Eq. (5.65) suggests to rotate within the two $2\times2$ subspaces in order to get rid of some off-diagonal elements. With

$$
R = \frac{1}{\sqrt2}
\begin{pmatrix}
1 & 1 & 0 & 0 \\
1 & -1 & 0 & 0 \\
0 & 0 & 1 & 1 \\
0 & 0 & 1 & -1
\end{pmatrix},
\qquad
R^\dagger H R =
\begin{pmatrix}
2\varepsilon & 0 & 0 & 0 \\
0 & 2\varepsilon & -2t & 0 \\
0 & -2t & 2\varepsilon & 0 \\
0 & 0 & 0 & 2\varepsilon
\end{pmatrix} , \tag{5.66}
$$

the new basis states are, in this order,

$$
\tfrac{1}{\sqrt2}\bigl(\ket{\uparrow,\downarrow} + \ket{\downarrow,\uparrow}\bigr),\quad
\tfrac{1}{\sqrt2}\bigl(\ket{\uparrow,\downarrow} - \ket{\downarrow,\uparrow}\bigr),\quad
\tfrac{1}{\sqrt2}\bigl(\ket{\uparrow\downarrow,-} + \ket{-,\uparrow\downarrow}\bigr),\quad
\tfrac{1}{\sqrt2}\bigl(\ket{\uparrow\downarrow,-} - \ket{-,\uparrow\downarrow}\bigr) . \tag{5.67}
$$

The first and the last decouple and are eigenstates with energy $2\varepsilon$. The second and third are coupled by $-2t$, which leaves a trivial $2\times2$ problem:

$$
\frac12\Bigl[\bigl(\ket{\uparrow,\downarrow} - \ket{\downarrow,\uparrow}\bigr) \pm \bigl(\ket{\uparrow\downarrow,-} + \ket{-,\uparrow\downarrow}\bigr)\Bigr]
\quad\text{with energy}\quad 2(\varepsilon \mp t) . \tag{5.68}
$$

**Summary for $U=0$.** We have found all 16 eigenstates:

$$
\def\arraystretch{1.3}
\begin{array}{c|l|l}
N_e & \text{eigenstates} & \text{energy} \\\hline
0 & \ket{0} & 0 \\
1 & \tfrac{1}{\sqrt2}(\ket{\sigma,-} \pm \ket{-,\sigma}),\quad \sigma = \uparrow,\downarrow & \varepsilon \mp t \\
2 & \ket{\uparrow,\uparrow},\ \ket{\downarrow,\downarrow},\ \tfrac{1}{\sqrt2}(\ket{\uparrow,\downarrow} + \ket{\downarrow,\uparrow}),\ \tfrac{1}{\sqrt2}(\ket{\uparrow\downarrow,-} - \ket{-,\uparrow\downarrow}) & 2\varepsilon \\
2 & \tfrac12\bigl[(\ket{\uparrow,\downarrow} - \ket{\downarrow,\uparrow}) \pm (\ket{\uparrow\downarrow,-} + \ket{-,\uparrow\downarrow})\bigr] & 2(\varepsilon \mp t) \\
3 & \tfrac{1}{\sqrt2}(\ket{\uparrow\downarrow,\sigma} \pm \ket{\sigma,\uparrow\downarrow}),\quad \sigma = \uparrow,\downarrow & 3\varepsilon \pm t \\
4 & \ket{\uparrow\downarrow,\uparrow\downarrow} & 4\varepsilon
\end{array} \tag{5.69}
$$

As it must be for non-interacting electrons, every energy is a sum of the single-particle energies $\varepsilon \pm t$ of the occupied bonding and antibonding orbitals.
