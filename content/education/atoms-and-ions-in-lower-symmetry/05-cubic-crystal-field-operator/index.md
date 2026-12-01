---
title: "Deriving the cubic crystal-field operator"
section: "2.5"
description: "The crystal-field potential of a d shell in cubic symmetry from symmetry alone: which spherical harmonics survive, how the C4, C2 and C3 axes fix their weights, and the form with z along a body diagonal."
minutes: 15
weight: 50
---
The next thing we would like to do is find the actual form of the CF operator in the expansion

$$
V(\vb{r}) = V(r,\theta,\varphi) = \sum_{k=0}^{\infty}\sum_{m=-k}^{k}\tilde A_{k,m}\,r^k\,C_k^m(\theta,\varphi) , \tag{11}
$$

where $C_k^m(\theta,\varphi) = \sqrt{4\pi/(2k+1)}\,Y_k^m(\theta,\varphi)$ are renormalized spherical harmonics. As shown in the detailed discussion of the CF operator ([section 7.3](../09-operators-second-quantization/)), we already have some selection rules which tell us that the series can only extend to $k = 2l$ and only even $k$ can contribute for intrashell potentials. Still, for the $d$-shell we remain with many parameters which we will now attack.

We only have to realize that the potential we seek must not change upon all symmetry operations of the point group – we have to find the fully symmetric representation $a_{1g}$ in terms of a linear combination of the spherical harmonics $Y_{\lambda,\kappa}(\theta,\varphi)$. Let us do it for $d$-electrons in an $O_h$ point group: $\lambda\le 4$ and $\lambda$ even, so when neglecting the sphere $Y_0$ we only remain with $Y_{2,m}$ and $Y_{4,m}$, for which we write the cubic character table (derived exactly as we did above for $D_4$):

| $\chi$ | $E$ | $8C^3$ | $3C^2$ | $6C^4$ | $6C_2'$ |
|:--|:-:|:-:|:-:|:-:|:-:|
| $Y_{2,m}$ | $5$ | $-1$ | $1$ | $-1$ | $1$ |
| $Y_{4,m}$ | $9$ | $0$ | $1$ | $1$ | $1$ |

From [eq. (4)](../03-representations-d4/) we see that the $a_{1g}$ irep for $O_h$ is *not* contained in the $Y_{2,m}$ representation (we knew this already, since in the cubic CF our $d$-wavefunctions only split into $e_g$ and $t_{2g}$). However, $a_{1g}$ is contained exactly once in the $Y_{4,m}$ representation. We look for it by applying a group element to our $Y_{4,m}$ – for instance, a $\pi/2$-rotation around $z$ (alternatively we could start with a $2\pi/3$-rotation around the cube diagonal – this will become important later when deriving lower-symmetry cases from the cubic one):

$$
C^4\begin{pmatrix} Y_{4,4}\\ Y_{4,3}\\ Y_{4,2}\\ Y_{4,1}\\ Y_{4,0}\\ Y_{4,-1}\\ Y_{4,-2}\\ Y_{4,-3}\\ Y_{4,-4} \end{pmatrix} = \begin{pmatrix} Y_{4,4}\\ iY_{4,3}\\ -Y_{4,2}\\ -iY_{4,1}\\ Y_{4,0}\\ iY_{4,-1}\\ -Y_{4,-2}\\ -iY_{4,-3}\\ Y_{4,-4} \end{pmatrix} , \tag{12}
$$

so our ansatz reads

$$
V_{\mathrm{CF}}^{O_h} = a\,Y_{4,0} + b\,Y_{4,-4} + c\,Y_{4,4} . \tag{13}
$$

Since we do not care about a constant offset we set $a = 1$:

$$
V_{\mathrm{CF}}^{O_h} \propto Y_{4,0} + d\,Y_{4,-4} + e\,Y_{4,4} . \tag{14}
$$

Next we check the $C_2'$ axes, for which

$$
C_2'\,Y_{4,4} = Y_{4,-4} , \qquad C_2'\,Y_{4,-4} = Y_{4,4} , \tag{15}
$$

which means $d = e$, hence

$$
V_{\mathrm{CF}}^{O_h} \propto Y_{4,0} + d\,(Y_{4,-4} + Y_{4,4}) . \tag{16}
$$

The last constraint comes from the $C^3$ axis (the cube diagonals), for which we must also ensure $C^3\,V_{\mathrm{CF}}^{O_h} = V_{\mathrm{CF}}^{O_h}$. The easiest way is to translate the spherical harmonics to Cartesian coordinates and let $x\to z$, $y\to x$, $z\to y$:

$$
\begin{align}
&\frac{1}{8}\left(35x^4 - 30x^2r^2 + 3r^4\right) + d\sqrt{\frac{35}{128}}\left[(y+iz)^4 + (y-iz)^4\right] \notag\\
&\qquad\overset{!}{=} \frac{1}{8}\left(35z^4 - 30z^2r^2 + 3r^4\right) + d\sqrt{\frac{35}{128}}\left[(x+iy)^4 + (x-iy)^4\right] , \tag{17}
\end{align}
$$

which is fulfilled for $d = \sqrt{5/14}$. We finally choose the only free parameter of this potential (the higher the symmetry, the fewer free parameters), namely its prefactor, so that the splitting energy for $d$-shell states is the historic $10\,\mathrm{Dq}$:

{{< box type="key" >}}

$$
V_{\mathrm{CF}}^{O_h} = 14\sqrt{\pi}\,\mathrm{Dq}\left(Y_{4,0} + \sqrt{\frac{5}{14}}\,(Y_{4,4} + Y_{4,-4})\right) . \tag{18}
$$

{{< /box >}}

{{< fig src="l5-octahedron.webp" width="720" caption="A metal ion (teal) in an octahedron of six ligands (amber spheres) on the Cartesian axes. In the $xy$ plane the $e_g$ orbital $d_{x^2-y^2}$ points at the four ligands, while the $t_{2g}$ orbital $d_{xy}$ points between them (polar plots of the angular part, blue positive, amber negative). The same holds for $d_{z^2}$, which points at the ligands on the $z$ axis, and for $d_{xz}$ and $d_{yz}$. For negatively charged ligands the $e_g$ states therefore lie higher, $E(e_g) - E(t_{2g}) = 10\,\mathrm{Dq} > 0$." alt="Left: an octahedron of six amber ligand spheres around a teal metal ion. Middle: the x squared minus y squared orbital with its lobes on the four in-plane ligands. Right: the xy orbital with its lobes between the ligands." >}}

An important remark is due: as mentioned earlier we could have chosen the $C^3$ axis as our $z$-axis and played the same game. We would arrive at a different form of the potential:

$$
\tilde V_{\mathrm{CF}}^{O_h} = -\frac{2}{3}\cdot 14\sqrt{\pi}\,\mathrm{Dq}\left(Y_{4,0} - \sqrt{\frac{10}{7}}\,(Y_{4,3} - Y_{4,-3})\right) . \tag{19}
$$

Here the new $z$ axis points along $[111]$ and the new $x$ axis along $[11\bar2]$. Turning the $x$ axis by $60^\circ$ about $z$ flips the sign of the $Y_{4,\pm3}$ term.

However, this is just a matter of basis choice about which our point group does not care at all. We realize that each form has its advantage when lowering the symmetry: while eq. (18) is a good choice when going to the tetragonal case (i.e. contraction/elongation of the $C^4$ axis – the $D_{4h}$ case we already discussed) as in the cuprates, eq. (19) is the way to go when approaching the trigonal case (i.e. contraction/elongation of the $C^3$ axis) as found in V$_2$O$_3$. In both lower-symmetry cases we also find that $Y_{2,0}$ contributes to the $a_{1g}$ irep.

{{< fig src="l5-levels.svg" width="760" caption="Left, to scale: the cubic crystal field splits the $d$ level into $e_g$ (2) at $+6\,\mathrm{Dq}$ and $t_{2g}$ (3) at $-4\,\mathrm{Dq}$. The barycentre stays at zero ($2\cdot 6 - 3\cdot 4 = 0$) and $E(e_g) - E(t_{2g}) = 10\,\mathrm{Dq}$. Right, schematic: lowering the symmetry to $D_{4h}$ splits $e_g$ into $a_{1g} + b_{1g}$ and $t_{2g}$ into $b_{2g} + e_g$. Lowering it to $D_{3d}$ splits $t_{2g}$ into $a_{1g} + e_g^{\pi}$ and leaves $e_g$ (here $e_g^{\sigma}$) intact, the superscripts only distinguish the two $e_g$ levels. The order drawn holds for an elongation along $z$ ($D_{4h}$) and for one sign of the trigonal distortion ($D_{3d}$). It reverses with the sign of the distortion, and the distortion energies are not to scale." alt="Level diagram: a five-fold d level splits into e_g at plus 6 Dq and t_2g at minus 4 Dq, 10 Dq apart. A second diagram shows the cubic levels splitting further in D_3d to the left and D_4h to the right." >}}

{{< sim name="crystal-field-levels" widget="true" caption="**Interactive:** single-particle levels of a $d$ shell (10 spin orbitals) in a cubic crystal field, normalised so that $E(e_g) - E(t_{2g}) = 10\,\mathrm{Dq}$, with an optional tetragonal ($\mathrm{Ds}$, $\mathrm{Dt}$) or trigonal distortion and spin-orbit coupling $\zeta\,\mathbf{l}\cdot\mathbf{s}$, Eq. (52), from exact diagonalisation. Left: the levels against one parameter. Right: the levels at the current parameters with their irreducible representations (double-group labels when $\zeta \neq 0$)." >}}

Further remarks:

- For $f$-electrons one has to consider higher-order contributions of the CF potential.
- For $f$-electrons the (rather cumbersome) Stevens operators are widespread for writing the CF potential. These so-called operator equivalents are derived from the Wigner–Eckart theorem and rely on the fact that the CF potential can be formulated in terms of the total angular momentum operators $J$, $J_z$ on an invariant subspace of $J^2$ (neglecting the mixing of different $J$-subspaces due to the CF). This is valid since for the $f$-electrons the CF is much smaller than the spin–orbit coupling.
