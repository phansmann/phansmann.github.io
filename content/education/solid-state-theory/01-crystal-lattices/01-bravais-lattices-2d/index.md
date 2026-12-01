---
title: "Bravais Lattice, Wigner-Seitz Cell, Crystal Structure I: lattice points and the two-dimensional Bravais lattices"
section: "1.1"
description: "The Bravais lattice and its primitive unit cell, translation, point and space groups, and the four lattice systems and five Bravais lattices in two dimensions."
minutes: 25
weight: 10
---
The basic question of this section is: *how do we describe a strictly periodic atomic lattice in $d=2$ or $d=3$ dimensions in a mathematically clean way?*

## 1.1.1 Lattice points and unit cell

{{< box type="key" title="Definition 1.1: Bravais lattice" >}}
A **Bravais lattice** is the set of all points

$$
\vb R_{\vb n} \;=\; \sum_{i=1}^{d} n_i\, \vb a_i \,, \qquad \vb n=(n_1,\ldots,n_d)\in\mathbb{Z}^d , \tag{1.1}
$$

where the $d$ linearly independent vectors $\vb a_i$ (not necessarily orthogonal) are called the **primitive basis vectors** (or primitive translation vectors). The volume of the **unit cell** they span is

$$
V_\text{uc}^{\,2D} \;=\; \abs{\vb a_1 \times \vb a_2}, \qquad
V_\text{uc}^{\,3D} \;=\; \abs{\vb a_1 \cdot (\vb a_2 \times \vb a_3)}. \tag{1.2}
$$

The **primitive unit cell** is the smallest possible unit cell, i.e. the one containing exactly one lattice point.
{{< /box >}}

{{< fig src="fig1-1.svg" caption="**Figure 1.1:** Three different choices of primitive basis vectors for the same two-dimensional Bravais lattice. All three choices generate the same set of lattice points." alt="The same square array of lattice points three times. Left: two short orthogonal vectors a1 and a2 spanning a square cell. Middle: a1 along a row and a2 along the diagonal, spanning a parallelogram. Right: two long oblique vectors a1'' and a2'' spanning a larger-looking parallelogram of the same area." width="600" >}}

## 1.1.2 Crystal systems, point and space groups

The systematic classification of Bravais lattices proceeds via their symmetry properties. Two kinds of symmetry operations leave a Bravais lattice invariant:

- (i) **Translational symmetry** with respect to lattice vectors $\vb R_{\vb n}$. The set of all such translations forms the *translation group* of the lattice.
- (ii) **Point symmetry** with respect to a fixed origin: rotations, mirror reflections, and inversion ($\vb r \to -\vb r$). These operations form the *point group*.

The combination of the translation group and the point group is called the *space group* of the lattice. Its rigorous study would require an extended detour into group theory, which is beyond the scope of this lecture; we will instead use the resulting classification as input.

{{< fig src="fig1-2.svg" caption="**Figure 1.2:** The four lattice systems in two dimensions. Each system is characterised by the lengths of the primitive vectors $\vb a_1, \vb a_2$ and the enclosed angle $\alpha$." alt="Four lattices with their primitive vectors a1 and a2 and the angle alpha between them: (a) quadratic, equal lengths and alpha = pi/2, (b) hexagonal, equal lengths and alpha = pi/3, (c) rectangular, different lengths and alpha = pi/2, (d) oblique, different lengths and alpha not equal to pi/2." width="620" >}}

A full mathematical analysis yields:

- In $d=2$: **4 lattice (crystal) systems** and **5 Bravais lattices**.
- In $d=3$: **7 lattice systems** and **14 Bravais lattices**.

The four 2D lattice systems are the *quadratic* ($\abs{\vb a_1}=\abs{\vb a_2},\,\alpha=\pi/2$), *hexagonal* ($\abs{\vb a_1}=\abs{\vb a_2},\,\alpha=\pi/3$), *rectangular* ($\abs{\vb a_1}\neq\abs{\vb a_2},\,\alpha=\pi/2$), and *oblique* ($\abs{\vb a_1}\neq\abs{\vb a_2},\,\alpha\neq\pi/2$). They are illustrated in Figure 1.2. The fifth Bravais lattice in 2D arises in the rectangular system: in addition to the rectangular primitive lattice there is also a *centered rectangular* lattice (Figure 1.3). One could in principle describe the centered case as a primitive oblique lattice, but doing so would obscure its rectangular point symmetries – for that reason it is conventionally listed separately. The complete list of the five 2D Bravais lattices is shown in Figure 1.4, and the seven 3D lattice systems and resulting 14 Bravais lattices in [Figure 1.5](../02-bravais-lattices-3d/).

{{< fig src="fig1-3.svg" caption="**Figure 1.3:** The rectangular lattice system gives rise to two distinct Bravais lattices: a primitive rectangular lattice (a) and a centered rectangular lattice (b,c). Panel (b) shows the conventional rectangular cell (dashed) with orthogonal basis vectors, making the rectangular point symmetry manifest. Panel (c) shows that the same lattice could alternatively be described by a primitive oblique cell — but this hides the rectangular symmetry." alt="Three panels. (a) A rectangular lattice with orthogonal primitive vectors a1 and a2. (b) A centered rectangular lattice with an extra point in the middle of each rectangle, the conventional rectangular cell dashed and spanned by orthogonal vectors. (c) The same centered lattice with two primitive vectors pointing from a corner to the two neighbouring cell centres." width="680" >}}

{{< fig src="fig1-4.svg" caption="**Figure 1.4:** The five Bravais lattices in two dimensions, arising from four lattice systems. The quadratic, hexagonal, and oblique systems each admit one Bravais lattice; the rectangular system admits two — a primitive lattice (c) and a centered lattice (d). Basis vectors are shown for each case; the dashed rectangle in (d) marks the conventional (non-primitive) cell." alt="Five lattices with basis vectors a1 and a2: (a) quadratic primitive, (b) hexagonal primitive, (c) rectangular primitive, (d) rectangular centered with a dashed conventional cell, (e) oblique primitive." width="680" >}}

{{< box type="example" title="Example 1.1: Primitive cell area of the centered rectangular lattice" >}}
Let the conventional rectangular cell have edge lengths $a$ and $b$ (with $a \neq b$, all angles $90^\circ$). From Figure 1.3, a primitive set of basis vectors for the centered rectangular lattice is

$$
\vb a_1 = \tfrac{1}{2}\!\begin{pmatrix}a\\b\end{pmatrix}, \qquad
\vb a_2 = \tfrac{1}{2}\!\begin{pmatrix}a\\-b\end{pmatrix}. \tag{1.3}
$$

In two dimensions the area of the primitive cell is obtained from the magnitude of the cross product $\vb a_1 \times \vb a_2$, evaluated as the $z$-component of the three-dimensional embedding:

$$
A_{\mathrm{p}}
= \abs{\vb a_1 \times \vb a_2}
= \lvert\det\!\begin{pmatrix} a/2 & a/2 \\ b/2 & -b/2 \end{pmatrix}\rvert
= \lvert-\tfrac{ab}{4} - \tfrac{ab}{4}\rvert
= \frac{ab}{2}. \tag{1.4}
$$

The conventional rectangular cell has area $A_{\mathrm{conv}} = ab$, so $A_{\mathrm{p}} = A_{\mathrm{conv}}/2$, in agreement with the fact that the conventional cell contains exactly 2 lattice points (one at the corner, one at the centre).
{{< /box >}}
