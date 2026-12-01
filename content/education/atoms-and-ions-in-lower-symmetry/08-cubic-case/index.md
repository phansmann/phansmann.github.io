---
title: "The cubic case"
section: "5"
description: "Crystal field versus ligand field, the cubic harmonics of the t2g and eg subspaces, why the pair operator captures the Coulomb interaction there, and what changes with different radial functions and Wannier orbitals."
minutes: 10
weight: 80
---
Before discussing the Coulomb interaction, a remark about the term “crystal field” right from the beginning: the crystal field is, on a given basis, by definition expressed as a single-particle operator. However, it is an *effective* operator meaning that it implicitly includes effects like hybridization with ligands. This distinction between crystal fields (CF) and ligand fields (LF) is well known to chemists and connected by means of downfolding (the CF being the downfolded LF). The operator does not care about spin!

Now to the Coulomb interaction: why do we find that the $\hat Q$ operator from the previous section carries the essence of the Coulomb interaction as soon as a cubic CF is present? As a basis we take the cubic harmonics (as opposed to the spherical ones) so that the cubic crystal field splits the well-known $t_{2g}$ and $e_g$ representations apart. The eigenfunctions of the single-particle CF operator are (the angular parts are just the cubic harmonics, with the Condon-Shortley phase convention of the $Y_{l,m}$):

$$
\begin{align}
\vert xy\rangle &= R_{t_{2g}}(r)\cdot\frac{i}{\sqrt2}\left(Y_{2,-2} - Y_{2,2}\right) , \tag{35}\\
\vert xz\rangle &= R_{t_{2g}}(r)\cdot\frac{1}{\sqrt2}\left(Y_{2,-1} - Y_{2,1}\right) , \tag{36}\\
\vert yz\rangle &= R_{t_{2g}}(r)\cdot\frac{i}{\sqrt2}\left(Y_{2,-1} + Y_{2,1}\right) , \tag{37}
\end{align}
$$

for the $t_{2g}$ subspace, and

$$
\begin{align}
\vert 3z^2 - r^2\rangle &= R_{e_g}(r)\cdot Y_{2,0} , \tag{38}\\
\vert x^2 - y^2\rangle &= R_{e_g}(r)\cdot\frac{1}{\sqrt2}\left(Y_{2,2} + Y_{2,-2}\right) , \tag{39}
\end{align}
$$

for the $e_g$ subspace. Let us, for now, assume that the radial wavefunctions are the same ($R_{t_{2g}}(r) = R_{e_g}(r)$) – this is an important point also for later.

{{< fig src="l8-orbitals.webp" width="760" caption="The five real $d$ orbitals of Eqs. (35) to (39), drawn as angular plots $r = \vert f(\theta,\varphi)\vert$ computed from the $Y_{2,m}$ (blue $f>0$, amber $f<0$). The $t_{2g}$ lobes point between the coordinate axes, the $e_g$ lobes along them." alt="Three-dimensional lobe pictures of the orbitals xy, xz and yz, grouped as t2g, and 3z squared minus r squared and x squared minus y squared, grouped as eg." >}}

Turning back to the operator $\hat Q$: what can we expect from this operator? The operator counts electron pairs with opposite $m$ ($z$-axis projection)... now we realize that, as long as we have inversion symmetry in our point group, we can get real eigenfunctions by combining degenerate $m$ and $-m$ states, and the bell starts to ring. The double occupation of a real-space orbital reflects in a finite expectation value of $\hat Q$ for the respective many-body wavefunction. So $\hat Q$ knows when two electrons sit close – good!

What $\hat Q$, however, does *not* know is what two electrons do when they do not sit in the same orbital, since it just gives zero. As it turns out, this knowledge, together with total spin conservation, is completely sufficient to understand the full Coulomb interaction on the $t_{2g}$ subspace. The reason is easy to understand by looking at the wavefunctions: case 1) two electrons occupy the same $t_{2g}$ orbital, and case 2) they occupy different $t_{2g}$ orbitals. The overlap between the different $t_{2g}$ states is always the same ($xy$ with $xz$ is the same as $xz$ with $yz$ or any other permutation), so that the straightforward distinction between “same orbital” and “not same orbital” is completely sufficient (the same is true, by the way, for the entire $p$-shell). By the same arguments $\hat Q$ is fine also for the $e_g$ subspace.

So what goes wrong when we go back to the spherical limit? Along the lines of the previous argument it is quite simple to understand: in spherical symmetry $t_{2g}$ and $e_g$ states are degenerate and we have mixed states, i.e. the eigenstates of the Coulomb interaction are not pure $e_g$ or $t_{2g}$ states. Now we realize that the overlap of the $3z^2 - r^2$ orbital with the $x^2 - y^2$ orbital is much less than the overlap of $3z^2 - r^2$ with $xz$ – and $\hat Q$ does not have a clue!

{{< fig src="l8-coulomb-matrix.svg" width="560" caption="Direct ($U_{ab} = v_{abba}$) and exchange ($J_{ab} = v_{abab}$) Coulomb integrals between the real $d$ orbitals, computed from Eq. (28) and written with the Racah parameters $A = F^0 - F^4/9$, $B = F^2/49 - 5F^4/441$ and $C = 35F^4/441$. Inside the $t_{2g}$ block every pair of different orbitals has the same $U_{ab}$ and the same $J_{ab}$, so only “same orbital” or “different orbital” matters. Across the blocks the values depend on the pair: $3z^2-r^2$ and $x^2-y^2$ repel each other less ($A-4B+C$) than $3z^2-r^2$ and $xz$ ($A+2B+C$)." alt="Two five by five tables of Coulomb integrals in terms of A, B and C. In the three by three t2g block all off-diagonal entries are equal, A minus 2B plus C for the direct and 3B plus C for the exchange integrals, while the entries between t2g and eg orbitals vary." >}}

## 6 Additional remarks

- When we look back at the eigenfunctions of the cubic crystal field, I denoted the radial part of the wavefunctions explicitly. In fact $R_{e_g}(r)\neq R_{t_{2g}}(r)$ and a large part of the crystal field is inside the Coulomb operator because of that. In [eq. (25)](../06-coulomb-interaction-open-shell/) we integrated over the product of two squares of the radial wavefunctions $R^2_{nl}(x)\,R^2_{nl}(y)$. In the cubic case we can distinguish between $R_{e_g}(r)$ and $R_{t_{2g}}(r)$ so that, depending on the interaction, we have to integrate over $R^2_{t_{2g}}(x)\,R^2_{t_{2g}}(y)$, or $R^2_{t_{2g}}(x)\,R^2_{e_g}(y)$, or $R^2_{e_g}(x)\,R^2_{e_g}(y)$ – i.e. our free parameters triple and we have nine instead of three Slater integrals...
- After reading the previous point, do not start to be too happy for the models: in the models we have Wannier functions, not atomic wavefunctions... An expansion of NMTO (N-th order muffin-tin orbital) Wannier functions in spherical harmonics, for example, had to be broken off when it required states with $L > 14$. That means our selection rules are screwed and the Slater integrals have to be calculated to much higher order – how to converge this series is so far unclear...
