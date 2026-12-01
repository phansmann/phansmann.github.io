---
title: "Wavefunctions as representations: splitting the d shell"
section: "2.4"
description: "The character of a rotation for an l shell, and how the d shell decomposes into the irreducible representations of D4."
minutes: 10
weight: 40
---
The electronic wavefunctions, e.g. of the $3d$ shell, can be interpreted as a representation of a point group. We define the basis such that

$$
\psi^{3d}_m = R_{3d}(r)\,Y_{2,m}(\theta,\varphi) , \qquad \psi^{3d}_2 \equiv \begin{pmatrix}1\\0\\0\\0\\0\end{pmatrix} . \tag{5}
$$

The easiest symmetry operations to handle are the rotations around the $z$-axis, since they simply multiply our spherical harmonic by an exponential:

$$
\psi^{3d}_m = R_{3d}(r)\,P_2^m(\cos\theta)\,\frac{e^{im\varphi}}{\sqrt{2\pi}} \xrightarrow{\ \mathrm{Rot}_z(\alpha)\ } R_{3d}(r)\,P_2^m(\cos\theta)\,\frac{e^{im(\varphi+\alpha)}}{\sqrt{2\pi}} , \tag{6}
$$

so that the rotation around the $z$-axis takes the matrix form

$$
S(\alpha) = \begin{pmatrix} e^{il\alpha} & 0 & \cdots & 0 \\ 0 & e^{i(l-1)\alpha} & & \vdots \\ \vdots & & \ddots & 0 \\ 0 & \cdots & 0 & e^{-il\alpha} \end{pmatrix} . \tag{7}
$$

The trace, i.e. the character of our representation for rotation around the $z$-axis, is easily evaluated:

$$
\chi(\alpha) = \sum_{m=-l}^{l} e^{im\alpha} , \tag{8}
$$

which we can rewrite as

$$
\chi(\alpha) = e^{-il\alpha}\sum_{n=0}^{2l}\left(e^{i\alpha}\right)^n = \frac{\sin\!\left(\left(l+\frac12\right)\alpha\right)}{\sin(\alpha/2)} . \tag{9}
$$

Since we need only the trace, we can express all other rotations by means of eq. (7) combined with a unitary transformation to the desired axis. (Note that these unitary transformations are not necessarily symmetry operations of the group – nonetheless they are unitary and will not change the character.) Evaluating for specific cases:

$$
\chi(C^2) = (-1)^l , \qquad \chi(C^4) = \begin{cases} \phantom{-}1 & \text{for } l = 0, 1, 4, 5, \ldots \\ -1 & \text{for } l = 2, 3, 6, 7, \ldots \end{cases} \tag{10}
$$

So for our $d$-shell we get:

| $\psi^{3d}$ | $E$ | $2C^4$ | $C^2$ | $2C_2'$ | $2C_2''$ |
|:--|:-:|:-:|:-:|:-:|:-:|
|  | $5$ | $-1$ | $1$ | $1$ | $1$ |

which we directly use in [eq. (4)](../03-representations-d4/) to determine which ireps are contained:

$$
n(\Gamma_1/a_1) = 1, \quad n(\Gamma_2/a_2) = 0, \quad n(\Gamma_3/b_1) = 1, \quad n(\Gamma_4/b_2) = 1, \quad n(\Gamma_5/e) = 1.
$$

From this we infer that within a $D_4$ point group the $d$-shell will be split into four different ireps: three one-dimensional ones ($\Gamma_1, \Gamma_3, \Gamma_4$) and the two-dimensional $\Gamma_5$. Additionally, we can introduce the symmetry operation of inversion (which we have not considered yet). Then we have to indicate how the different ireps behave (sign change) under inversion, which is denoted by the subscript “$g$” or “$u$” (gerade = even and ungerade = odd). We find that $d$-wavefunctions all behave evenly, so we get $a_{1g}$, $b_{1g}$, $b_{2g}$, and $e_g$.

{{< fig src="l4-d-splitting-d4.svg" width="600" caption="Splitting of the $d$ shell in $D_4$, $d\,(5) \to a_1 + b_1 + b_2 + e$, with the degeneracies in parentheses and the real $d$ orbitals that span each irreducible representation (polar plots of the angular part in the plane indicated, blue positive, amber negative). Symmetry fixes only the degeneracies. The order and the spacing of the levels depend on the actual crystal field, the order drawn is the one of an octahedron elongated along $z$." alt="A five-fold level splits into four levels labelled b1, a1, b2 and e, each shown with its d orbital: x squared minus y squared, z squared, xy, and the pair xz and yz." >}}

{{< sim name="point-group-decomposition" widget="true" caption="**Interactive:** decomposition of the $2l+1$ spherical harmonics $Y_{lm}$ into irreducible representations of a point group. The characters $\chi_l$ follow from Eq. (9), with the parity $(-1)^l$ for improper operations, and the multiplicities from the reduction formula, Eq. (4). Start with $D_4$ and the $d$ shell to redo the example above, then try $O_h$ and the $f$ shell. Click a row of the character table to see its sum." >}}
