---
title: "Self-assessment: Crystal Lattices and Reciprocal Space"
description: "Multiple-choice questions on Chapter 1."
layout: "quiz"
minutes: 20
weight: 999
questions:
  - q: 'Which statements about Bravais lattices and lattice systems are correct?'
    options:
      - text: 'In two dimensions there are 4 lattice systems and 5 Bravais lattices.'
        correct: true
      - text: 'In three dimensions there are 7 lattice systems and 14 Bravais lattices.'
        correct: true
      - text: 'The centered rectangular lattice is listed separately, although it could be described by a primitive oblique cell, because that description would hide its rectangular point symmetry.'
        correct: true
      - text: 'In two dimensions the hexagonal system admits two Bravais lattices, a primitive and a centered one.'
    explain: 'Sec. 1.1.2: of the four two-dimensional systems only the rectangular one admits two Bravais lattices, the primitive and the centered rectangular lattice (Figures 1.3 and 1.4). In three dimensions the seven crystal systems give the 14 Bravais lattices of Table 1.1.'
  - q: 'A centered rectangular lattice has a conventional rectangular cell with edges $a$ and $b$. What is the area of its primitive cell?'
    options:
      - text: '$ab/2$'
        correct: true
      - text: '$ab$'
      - text: '$ab/4$'
      - text: '$2ab$'
    explain: 'With $\vb a_1 = \tfrac12(a,b)$ and $\vb a_2 = \tfrac12(a,-b)$ the area is $\abs{\vb a_1\times\vb a_2} = ab/2$, Eq. (1.4) in Example 1.1 (Sec. 1.1.2). The conventional cell contains two lattice points (corner and centre), so it is twice as large as the primitive cell.'
  - q: 'How many lattice points does the conventional cubic cell of the bcc and of the fcc lattice contain?'
    options:
      - text: '2 (bcc) and 4 (fcc)'
        correct: true
      - text: '1 (bcc) and 1 (fcc), since every unit cell of a Bravais lattice is primitive'
      - text: '2 (bcc) and 3 (fcc)'
      - text: '9 (bcc) and 14 (fcc), counting every drawn point'
    explain: 'Sec. 1.1.3: the conventional cubic cell of bcc and fcc is not primitive. It contains 2 (bcc) or 4 (fcc) lattice points, consistent with the fcc primitive volume $a^3/4$ of Eq. (1.6) in Example 1.2. Corner points are shared by eight cells and face-centre points by two, so counting drawn points overcounts.'
  - q: 'A face-centred tetragonal cell describes which Bravais lattice?'
    options:
      - text: 'Body-centred tetragonal, with the base rotated by $45^\circ$ and $a'' = a/\sqrt2$'
        correct: true
      - text: 'A fifteenth Bravais lattice not contained in Table 1.1'
      - text: 'Face-centred cubic'
      - text: 'Simple tetragonal'
    explain: 'The remark “Watch out!” in Sec. 1.1.3: not every centering yields a new Bravais lattice. A face-centred tetragonal cell is a body-centred tetragonal cell rotated by $45^\circ$ in the base plane, so it gives no new lattice. It cannot be cubic because $a = b \neq c$.'
  - q: 'Which statements about the Wigner-Seitz cell are correct?'
    options:
      - text: 'It is the set of all points closer to the chosen lattice site than to any other lattice site.'
        correct: true
      - text: 'It inherits the full point symmetry of the lattice.'
        correct: true
      - text: 'Its shape depends on the choice of the primitive basis vectors.'
      - text: 'For the bcc lattice it is a rhombic dodecahedron.'
    explain: 'Sec. 1.1.4: the Wigner-Seitz cell is defined by the lattice geometry alone (perpendicular bisector planes to the neighbours), not by a choice of basis vectors, and it has the full point symmetry of the lattice. The bcc Wigner-Seitz cell is a truncated octahedron. The rhombic dodecahedron is the Wigner-Seitz cell of fcc (Figure 1.6).'
  - q: 'Which description of the CsCl structure is correct?'
    options:
      - text: 'A simple cubic Bravais lattice with a two-atom basis, Cs at $(0,0,0)$ and Cl at $(\tfrac12,\tfrac12,\tfrac12)$'
        correct: true
      - text: 'A bcc Bravais lattice with a one-atom basis, since the Cl atom sits at the body centre'
      - text: 'An fcc Bravais lattice with Cs at $(0,0,0)$ and Cl at $(\tfrac12,\tfrac12,\tfrac12)$'
      - text: 'An fcc Bravais lattice with Cs at $(0,0,0)$ and Cl at $(\tfrac14,\tfrac14,\tfrac14)$'
    explain: 'Sec. 1.1.5: the central atom is chemically distinct from the corner atoms, so it cannot be reached by a lattice translation and CsCl is not a bcc Bravais lattice. The fcc lattice with a basis at $(0,0,0)$ and $(\tfrac12,\tfrac12,\tfrac12)$ is NaCl, the one with $(\tfrac14,\tfrac14,\tfrac14)$ is zinc blende.'
  - q: 'A Bravais lattice has primitive cell volume $V_\text{p}$. What is the volume of the primitive cell of its reciprocal lattice?'
    options:
      - text: '$(2\pi)^3/V_\text{p}$'
        correct: true
      - text: '$V_\text{p}/(2\pi)^3$'
      - text: '$1/V_\text{p}$'
      - text: '$(2\pi)^3\,V_\text{p}$'
    explain: 'Eq. (1.11) in Sec. 1.2.1, a consequence of the definition Eq. (1.8) with its factor $2\pi$ (proof in Problem 1.1). The product of the two cell volumes is $(2\pi)^3$, so a dense real-space lattice has a large Brillouin zone.'
  - q: 'What is the shape of the first Brillouin zone of the bcc lattice?'
    options:
      - text: 'A rhombic dodecahedron, the Wigner-Seitz cell of the fcc lattice'
        correct: true
      - text: 'A truncated octahedron, the Wigner-Seitz cell of the bcc lattice'
      - text: 'A cube, because the bcc lattice is cubic'
      - text: 'A regular octahedron'
    explain: 'Sec. 1.2.1: the first Brillouin zone is the Wigner-Seitz cell of the reciprocal lattice. The reciprocal of bcc is fcc, so the Brillouin zone of bcc is the Wigner-Seitz cell of fcc, a rhombic dodecahedron (panel (c) of Figure 1.10).'
  - q: 'A family of parallel lattice planes has spacing $d$ and unit normal $\hat{\vb n}$. Which vector is a reciprocal lattice vector?'
    options:
      - text: '$\vb G = (2\pi/d)\,\hat{\vb n}$'
        correct: true
      - text: '$\vb G = (d/2\pi)\,\hat{\vb n}$'
      - text: '$\vb G = 2\pi d\,\hat{\vb n}$'
      - text: 'Any vector lying in the planes'
    explain: 'Eq. (1.12) in Sec. 1.2.2: the plane wave $e^{i\vb G\cdot\vb r}$ with this $\vb G$ equals $1$ on a stack of planes perpendicular to $\hat{\vb n}$ with spacing $d$. With the origin on a lattice point these are the lattice planes, so $e^{i\vb G\cdot\vb R} = 1$ for every lattice point, which is the defining property Eq. (1.10). The spacing follows back as $d_{hk\ell} = 2\pi/\abs{\vb G_{hk\ell}}$ for the shortest such vector, Eq. (1.13).'
  - q: 'A function $f(\vb r)$ is lattice periodic, $f(\vb r) = f(\vb r + \vb R)$ for all Bravais lattice vectors $\vb R$. Which statements are correct?'
    options:
      - text: 'Its Fourier series contains only plane waves $e^{i\vb G\cdot\vb r}$ with $\vb G$ in the reciprocal lattice.'
        correct: true
      - text: 'Its Fourier coefficients $f_{\vb G}$ follow from an integral over a single primitive cell.'
        correct: true
      - text: 'Plane waves $e^{i\vb k\cdot\vb r}$ with $\vb k$ inside the first Brillouin zone and $\vb k \neq 0$ are needed as well, because $f$ is defined on all of space.'
      - text: 'Its Fourier coefficients must be computed with the volume of the whole crystal and therefore vanish for an infinite crystal.'
    explain: 'Sec. 1.3: inserting the series into the periodicity condition requires $e^{i\vb G\cdot\vb R} = 1$ for every $\vb R$, which singles out the reciprocal lattice vectors, Eq. (1.15). The coefficients are given by Eq. (1.16), an integral over one primitive cell divided by $V_\text{p}$, which follows from the orthonormality of the plane waves on the primitive cell, Eq. (1.17). A function periodic on the lattice is fixed by its values in one primitive cell.'
  - q: 'Elastic X-ray scattering from a crystal in first-order Born approximation. When does a scattered wave $\vb k''$ appear?'
    options:
      - text: 'Only if the momentum transfer $\vb k'' - \vb k$ is a reciprocal lattice vector $\vb G$'
        correct: true
      - text: 'Only in forward direction, $\vb k'' = \vb k$, because the potential is periodic'
      - text: 'For every direction, with an intensity that decreases smoothly with the scattering angle'
      - text: 'Only if $\vb k''$ is perpendicular to $\vb k$'
    explain: 'Sec. 1.3.1: the matrix element of the periodic potential is $\sum_{\vb G} V_{\vb G}\,\delta_{\vb k''-\vb k,\vb G}$, Eq. (1.19), which gives the Laue condition $\vb k'' = \vb k + \vb G$, Eq. (1.20). Forward scattering is only the term $\vb G = 0$.'
  - q: 'X-rays of wavelength $\lambda$ are reflected by lattice planes with spacing $d$. For first-order reflection ($n = 1$), which relation holds for the Bragg angle $\theta$ between the incoming beam and the planes?'
    options:
      - text: '$\sin\theta = \lambda/(2d)$'
        correct: true
      - text: '$\cos\theta = \lambda/(2d)$'
      - text: '$\sin\theta = \lambda/d$'
      - text: '$\sin\theta = 2d/\lambda$'
    explain: 'Bragg''s law $2d\sin\theta = n\lambda$, Eq. (1.21) in Sec. 1.3.1, follows from the Laue condition and $\abs{\vb k''} = \abs{\vb k}$: the component of $\vb k$ along $-\vb G$ must be $\abs{\vb G}/2 = \pi n/d$. For the glancing angle $\theta$ between $\vb k$ and the planes this component is $\abs{\vb k}\sin\theta = (2\pi/\lambda)\sin\theta$. The cosine would belong to the angle between $\vb k$ and the plane normal.'
---
Twelve questions on the central ideas of Chapter 1. Some have one correct answer, some several. Each explanation names the section to go back to.
