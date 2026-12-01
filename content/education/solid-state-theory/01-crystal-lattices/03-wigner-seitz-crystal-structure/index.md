---
title: "Bravais Lattice, Wigner-Seitz Cell, Crystal Structure III: the Wigner-Seitz cell and the structure basis"
section: "1.1"
description: "The Wigner-Seitz cell as the primitive cell with the full point symmetry of the lattice, and crystal structures as a Bravais lattice plus a basis of atoms: CsCl, NaCl, diamond and zinc blende."
minutes: 20
weight: 30
---
## 1.1.4 The Wigner-Seitz cell

{{< box type="key" title="Definition 1.2: Wigner-Seitz cell" >}}
The **Wigner-Seitz cell** is the primitive unit cell defined entirely by the lattice geometry. Starting from a lattice point:

- (i) Draw straight lines to all (nearest, and where needed next-nearest) neighboring lattice points.
- (ii) Place a perpendicular bisector plane (in 2D: line) at the midpoint of each such line.
- (iii) The Wigner-Seitz cell is the smallest convex region around the chosen point bounded by these planes.

Equivalently, it is the set of all points in space closer to the chosen lattice site than to any other. It inherits the full point symmetry of the lattice.
{{< /box >}}

Examples in two and three dimensions are collected in Figure 1.6. Particularly noteworthy are the 3D Wigner-Seitz cells of the bcc and fcc lattices: a truncated octahedron and a rhombic dodecahedron, respectively.

{{< fig src="fig1-6.svg" caption="**Figure 1.6:** Wigner-Seitz cells for selected lattices. Top: 2D examples — the WS cell of a rectangular lattice is a rectangle, that of a hexagonal (triangular) lattice a regular hexagon. Bottom: 3D examples — the bcc WS cell is a truncated octahedron (14 faces: 8 hexagons, 6 squares), the fcc WS cell a rhombic dodecahedron (12 rhombic faces)." alt="Top row: a rectangular lattice with a rectangle drawn around one lattice point, and a triangular lattice with a regular hexagon drawn around one lattice point. Bottom row: wire-frame drawings of a truncated octahedron for bcc and of a rhombic dodecahedron for fcc, hidden edges dashed." width="680" >}}

## 1.1.5 From lattices to crystal structures: the structure basis

Importantly, a *Bravais lattice* is a purely geometrical concept: a set of points. The actual **crystal structure** of a real solid is obtained by attaching to every lattice point a fixed group of atoms – the so-called **structure basis**. If the basis consists of $s$ atoms at relative positions $\vb R_\mu$ ($\mu=1,\ldots,s$) inside the unit cell, then the position of atom $\mu$ in the unit cell labelled by $\vb n$ is

$$
\vb R_{\vb n,\mu} \;=\; \vb R_{\vb n} \;+\; \vb R_\mu . \tag{1.7}
$$

A few classic examples (all built on cubic Bravais lattices) are:

- **CsCl** (Figure 1.7): simple cubic Bravais lattice + basis $\{\vb R_\text{Cs}=(0,0,0),\;\vb R_\text{Cl}=(\tfrac12,\tfrac12,\tfrac12)\}$.
- **NaCl** (Figure 1.8): face-centered cubic + basis $\{\vb R_\text{Na}=(0,0,0),\;\vb R_\text{Cl}=(\tfrac12,\tfrac12,\tfrac12)\}$.
- **Diamond** (Figure 1.9, left): face-centered cubic + basis $\{\vb R_\text{C}=(0,0,0),\;\vb R_\text{C}=(\tfrac14,\tfrac14,\tfrac14)\}$.
- **Zinc blende** (Figure 1.9, right): face-centered cubic + basis $\{\vb R_\text{Zn}=(0,0,0),\;\vb R_\text{S}=(\tfrac14,\tfrac14,\tfrac14)\}$.

Note that CsCl is *not* a bcc Bravais lattice – the central atom is chemically distinct from the corner atoms, so it cannot be reached by a lattice translation. The same warning applies to NaCl, diamond, and zinc blende: they are all crystal structures built on a Bravais lattice plus a non-trivial basis.

{{< fig src="fig1-7.svg" caption="**Figure 1.7:** The CsCl crystal structure: a simple cubic Bravais lattice with a two-atom basis (Cs at the origin, Cl at the cube center)." alt="A cube with filled circles (Cs) at the eight corners and an open circle (Cl) at the centre." width="240" >}}

{{< fig src="fig1-8.svg" caption="**Figure 1.8:** The NaCl (rock salt) structure: an fcc Bravais lattice with Na ($\bullet$) and Cl ($\circ$) shifted by $(\tfrac12,\tfrac12,\tfrac12)$." alt="A cube subdivided into eight small cubes whose corners are occupied alternately by filled circles (Na) and open circles (Cl), with thin lines joining nearest neighbours." width="240" >}}

{{< fig src="fig1-9.svg" caption="**Figure 1.9:** The diamond structure (a) and the zinc blende structure (b). Both are built on an fcc Bravais lattice with a two-atom basis at $(0,0,0)$ and $(\tfrac14,\tfrac14,\tfrac14)$. In diamond the two basis atoms are chemically identical, in zinc blende they are distinct (Zn and S)." alt="Two conventional fcc cubes with atoms at the corners and face centres and four further atoms inside, each bonded to its four tetrahedral neighbours. (a) Diamond: all atoms carbon, drawn as filled circles. (b) Zinc blende: the corner and face atoms filled (Zn), the four inner atoms open (S)." width="560" >}}
