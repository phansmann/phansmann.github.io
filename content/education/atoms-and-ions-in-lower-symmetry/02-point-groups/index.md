---
title: "Point groups"
section: "2"
description: "What the crystal-field part sets out to derive, the basic notions of point-group theory (axes, classes, order), and the point groups of the first and second kind."
minutes: 10
weight: 20
---
As we will see later, the local single-particle crystal-field (CF) potential is written as a multipole expansion. In this section we will derive, from scratch,

i) how the CF splits the electronic states using symmetry arguments alone, and

ii) how to obtain that the cubic crystal-field operator can be written as

$$
V_{\mathrm{CF}}^{O_h} = 14\sqrt{\pi}\,\mathrm{Dq}\left(Y_{4,0} + \sqrt{\frac{5}{14}}\,(Y_{4,4} + Y_{4,-4})\right) , \tag{1}
$$

where “Dq” is the historic notation for the single parameter of the cubic crystal field, i.e. the splitting energy of the $t_{2g}$ and the $e_g$ states ($E(e_g) - E(t_{2g}) = 10\,\mathrm{Dq}$).

## 2.1 Introductory remarks on point-group theory

- All point groups are subgroups of the complete orthogonal group $O(3)$, which is the group of all proper ($\det = +1$) and improper ($\det = -1$) rotations in three-dimensional space.
- Point groups that include only proper rotations are called point groups of the 1st kind; all others are of the 2nd kind: they also contain improper rotations (reflections, rotoreflections or the inversion).
- In the following we are interested in the point groups in three dimensions: in these we can always identify rotation axes $\vb{k}$ which we call $n$-fold if rotation around $\vb{k}$ by an angle $\varphi = 2\pi/n$, denoted $C_{\vb{k}}(2\pi/n)$, is a symmetry operation.
- Two axes $\vb{k}$ and $\vb{k}'$ are said to be equivalent if an element $g$ from the group transforms $\vb{k}$ to $\vb{k}'$, i.e. $\vb{k}' = g\vb{k}$.
- Two elements $f$ and $g$ of a given point group $G$ are said to belong to the same class when there exists an element $x\in G$ for which $xfx^{-1} = g$.
- The number of symmetry operations is called the *order* of the group.

## 2.2 Some point groups in three dimensions

The point groups of the “first kind” are (see also fig. 1):

- The *cyclic* groups $C_n$ (with $n$ classes of rotations): perpendicular pyramids on top of a regular polygon.
- The *dihedral* groups $D_n$ (with $n/2 + 3$ classes if $n$ is even and $(n-1)/2 + 2$ classes if $n$ is odd): perpendicular prisms on top of regular polygons.
- The tetrahedral group $T$ (with 4 classes).
- The octahedral group $O$ (with 5 classes).

{{< fig src="l2-point-groups.svg" width="720" caption="**Figure 1:** Some examples of point groups of the first kind. From left to right: the cyclic group $C_3$ (triangular pyramid), the dihedral group $D_4$ (square prism), the tetrahedral group $T$, and the octahedral group $O$. Principal rotation axes are indicated in red." alt="A triangular pyramid, a square prism, a tetrahedron and an octahedron, each with its principal rotation axis drawn as a red dashed arrow labelled C3 or C4." >}}

The point groups of the “second kind” will not all be listed here. We add just one class to our repertoire:

- The group of rotoreflections $S_{2n}$ (a rotation combined with a reflection at the plane perpendicular to the rotation axis).
- Specifically, $S_2 = \{e, I\}$ contains only the identity and the inversion operator.
- With $S_2$ alone we can derive a number of point groups, for example:
  - $T_h := T\times S_2$ (fun fact: since the tetrahedron lacks inversion, $T_h$ is *not* the point group of the tetrahedron).
  - $O_h := O\times S_2$ (including nine mirror planes plus inversions; the formerly 3-fold axis becomes a 6-fold rotoreflection).

After introducing these notions we realize that our understanding of the groups is still quite abstract.
