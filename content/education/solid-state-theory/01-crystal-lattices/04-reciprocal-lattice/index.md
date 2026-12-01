---
title: "The Reciprocal Lattice and the Brillouin Zone"
section: "1.2"
description: "Reciprocal basis vectors and the reciprocal lattice, the first Brillouin zone as its Wigner-Seitz cell, and reciprocal lattice vectors as normals of lattice planes with Miller indices."
minutes: 25
weight: 40
---
To every Bravais lattice we can associate a second lattice, its **reciprocal lattice**, which lives in $k$-space (momentum space) and which will be the natural arena for almost everything we do later (band structures, phonon dispersions, scattering experiments, $\ldots$).

## 1.2.1 Definition via dual basis vectors

{{< box type="key" title="Definition 1.3: Reciprocal lattice" >}}
Given a real-space basis $\{\vb a_1,\vb a_2,\vb a_3\}$ with primitive cell volume $V_\text{p}=\abs{\vb a_1\cdot(\vb a_2\times\vb a_3)}$, the **reciprocal basis vectors** are

$$
\vb b_1 = \frac{2\pi}{V_\text{p}}\,(\vb a_2\times\vb a_3), \qquad
\vb b_2 = \frac{2\pi}{V_\text{p}}\,(\vb a_3\times\vb a_1), \qquad
\vb b_3 = \frac{2\pi}{V_\text{p}}\,(\vb a_1\times\vb a_2), \tag{1.8}
$$

satisfying the duality relation $\vb a_i \cdot \vb b_j = 2\pi\,\delta_{ij}$. The **reciprocal lattice** is the set of all integer linear combinations

$$
\vb G \;=\; h_1 \vb b_1 + h_2 \vb b_2 + h_3 \vb b_3, \qquad h_i \in \mathbb{Z}. \tag{1.9}
$$
{{< /box >}}

A direct consequence of the duality is that for any real-space lattice vector $\vb R_{\vb n}$ and any reciprocal vector $\vb G$,

$$
\vb R_{\vb n}\cdot \vb G \;=\; \sum_{i=1}^{3} n_i \vb a_i \cdot \sum_{j=1}^{3} h_j \vb b_j \;=\; 2\pi \sum_{i=1}^{3} n_i h_i \;\in\; 2\pi\,\mathbb{Z}. \tag{1.10}
$$

This property can be turned around to *define* the reciprocal lattice: any vector $\vb w$ such that $\vb R_{\vb n}\cdot \vb w \in 2\pi\mathbb{Z}$ for every $\vb R_{\vb n}$ in the Bravais lattice is necessarily a reciprocal lattice vector.

The volume of the primitive unit cell of the reciprocal lattice is

$$
V_\text{rec} \;=\; \frac{(2\pi)^3}{V_\text{p}}. \tag{1.11}
$$

**First Brillouin zone.** The **first Brillouin zone (BZ)** is defined as the **Wigner-Seitz cell of the reciprocal lattice**. Like every Wigner-Seitz cell, it is a primitive cell with the full point symmetry of the (reciprocal) lattice and is a particularly convenient choice when working with crystal momenta. The Brillouin zones of the simple, body-centered, and face-centered cubic lattices are shown in Figure 1.10; one should remember in particular that the reciprocal of a bcc lattice is fcc and vice versa, which is why the BZ of the bcc lattice is the (rhombic-dodecahedron-shaped) Wigner-Seitz cell of the fcc lattice and vice versa.

{{< fig src="fig1-10.svg" caption="**Figure 1.10:** First Brillouin zones of the three cubic Bravais lattices, with high-symmetry points labelled. The reciprocal of bcc is fcc and vice versa, so the BZ of bcc is the rhombic dodecahedron (Wigner-Seitz cell of fcc) and the BZ of fcc is the truncated octahedron (Wigner-Seitz cell of bcc)." alt="Three wire-frame Brillouin zones with hidden edges dashed and the high-symmetry points marked by dots. (a) A cube for sc with the points Gamma, X, M and R. (b) A truncated octahedron for fcc with Gamma, X, L, W and K. (c) A rhombic dodecahedron for bcc with Gamma, N, P and H." width="680" >}}

## 1.2.2 Geometric meaning: lattice planes and Miller indices

The reciprocal lattice vectors are not only an algebraic device: they have a direct geometric interpretation in real space. Consider a family of *parallel lattice planes* in the Bravais lattice, separated by a distance $d$, and let $\hat{\vb n}$ be the unit normal to these planes. We claim that to every such family there corresponds a reciprocal lattice vector

$$
\vb G \;=\; \frac{2\pi}{d}\,\hat{\vb n}. \tag{1.12}
$$

**Why?** Take two lattice points $\vb R_1, \vb R_2$ that lie in the *same* plane of the family. Then $\vb R_1-\vb R_2$ lies in the plane and is therefore perpendicular to $\hat{\vb n}$, so

$$
\vb G\cdot(\vb R_1-\vb R_2) \;=\; 0. \tag{1.13}
$$

If instead $\vb R_1$ and $\vb R_2$ are in two different planes of the same family, separated by $\ell$ inter-plane spacings ($\ell\in\mathbb{N}$), the projection of $\vb R_1-\vb R_2$ onto $\hat{\vb n}$ has length $\ell d$ and we get

$$
\vb G\cdot(\vb R_1-\vb R_2) \;=\; \frac{2\pi}{d}\cdot \ell d \;=\; 2\pi\,\ell . \tag{1.14}
$$

Since the origin can always be taken to lie in one of the planes, this gives $\vb G\cdot \vb R = 2\pi\ell$ for every lattice point $\vb R$, i.e. exactly the property Eq. (1.10) that characterises a reciprocal lattice vector. So $\vb G = (2\pi/d)\hat{\vb n}$ is indeed a reciprocal lattice vector.

**Miller indices.** The shortest reciprocal lattice vector associated with a given family of lattice planes has the form

$$
\vb G_{hk\ell} \;=\; h\,\vb b_1 + k\,\vb b_2 + \ell\,\vb b_3, \tag{1.15}
$$

and the integer triple $(h k \ell)$ is, by definition, the set of **Miller indices** of the corresponding plane family. The associated inter-plane spacing is $d_{hk\ell} = 2\pi / |\vb G_{hk\ell}|$.
