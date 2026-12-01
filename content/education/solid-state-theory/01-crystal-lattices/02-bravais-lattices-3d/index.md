---
title: "Bravais Lattice, Wigner-Seitz Cell, Crystal Structure II: conventional and primitive cells, the 14 Bravais lattices"
section: "1.1"
description: "The seven crystal systems and fourteen Bravais lattices in three dimensions, and why the conventional cubic cell of bcc and fcc is not primitive."
minutes: 15
weight: 20
---
## 1.1.3 Conventional vs. primitive cells: the cubic example

A subtlety occurs already in the simplest 3D system. For the cubic system, the symmetry classification yields three Bravais lattices: simple cubic (sc), body-centered cubic (bcc), and face-centered cubic (fcc). For sc, the conventional cube is also a primitive cell. For bcc and fcc, however, the *conventional* (cubic) unit cell is *not* the smallest possible unit cell: it contains 2 (bcc) or 4 (fcc) lattice points. The conventional cell is preferred whenever one wants the cubic symmetry of the lattice to be manifest in the cell itself.

**Table 1.1:** The seven crystal systems in three dimensions. Standard crystallographic notation: $a,b,c$ are the conventional cell edge lengths and $\alpha=\angle(b,c)$, $\beta=\angle(a,c)$, $\gamma=\angle(a,b)$ the inter-axial angles. Systems are ordered from highest to lowest symmetry.

| Crystal system | Edge lengths | Angles | Centerings | # |
|:--|:--|:--|:-:|:-:|
| Cubic | $a=b=c$ | $\alpha=\beta=\gamma=90^\circ$ | P, I, F | 3 |
| Tetragonal | $a=b\neq c$ | $\alpha=\beta=\gamma=90^\circ$ | P, I | 2 |
| Orthorhombic | $a\neq b\neq c$ | $\alpha=\beta=\gamma=90^\circ$ | P, C, I, F | 4 |
| Rhombohedral | $a=b=c$ | $\alpha=\beta=\gamma\neq 90^\circ$ | P | 1 |
| Hexagonal | $a=b\neq c$ | $\alpha=\beta=90^\circ,\;\gamma=120^\circ$ | P | 1 |
| Monoclinic | $a\neq b\neq c$ | $\alpha=\gamma=90^\circ,\;\beta\neq 90^\circ$ | P, C | 2 |
| Triclinic | $a\neq b\neq c$ | $\alpha\neq\beta\neq\gamma$ | P | 1 |
| | | | Total | 14 |

{{< box type="example" title="Example 1.2: Primitive cell of the fcc lattice" >}}
A primitive set of basis vectors for the fcc lattice with conventional cubic edge length $a$ is

$$
\vb a_1 = \tfrac{a}{2}\!\begin{pmatrix}1\\1\\0\end{pmatrix}, \qquad
\vb a_2 = \tfrac{a}{2}\!\begin{pmatrix}1\\0\\1\end{pmatrix}, \qquad
\vb a_3 = \tfrac{a}{2}\!\begin{pmatrix}0\\1\\1\end{pmatrix}. \tag{1.5}
$$

Computing $\vb a_1 \cdot (\vb a_2 \times \vb a_3)$ gives the primitive cell volume

$$
V^{\text{fcc}}_\text{p} = \frac{a^3}{4}, \tag{1.6}
$$

in agreement with the fact that the conventional cubic cell of volume $a^3$ contains $4$ lattice points.
{{< /box >}}

{{< fig src="fig1-5.svg" caption="**Figure 1.5:** The 14 Bravais lattices in three dimensions, ordered from highest to lowest symmetry. P = primitive, I = body-centred (*Innenzentriert*), F = face-centred (*Flächenzentriert*), C = base-centred. Dashed edges indicate hidden lines. The corresponding lattice-parameter constraints are listed in Table 1.1." alt="Fourteen unit cells drawn in perspective with lattice points at the corners and, where present, at the body centre, the face centres or the centres of two opposite faces: cubic P, I and F, tetragonal P and I, orthorhombic P, C, I and F, rhombohedral P, hexagonal P, monoclinic P and C, triclinic P." width="520" >}}

{{< box type="insight" title="Watch out!" >}}
Not every centering yields a new Bravais lattice. A face-centred tetragonal cell, for instance, is equivalent to a body-centred tetragonal cell rotated $45^\circ$ in the base plane with $a'=a/\!\sqrt{2}$: no new lattice. Analogous reductions eliminate base-centred cubic (→ tetragonal P) and base-centred tetragonal (→ tetragonal P with $a'=a/\!\sqrt{2}$). The 14 entries in Table 1.1 are exactly those that survive.
{{< /box >}}
