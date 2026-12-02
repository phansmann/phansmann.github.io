---
title: "Slater-Koster tables and distance laws"
description: "How tight-binding hoppings between orbitals on two atoms follow from a few bond integrals, and how these integrals depend on the distance."
area: "Playground background"
# The page lived at /playground/slater-koster/ before the Playground got its sections.
aliases: ["/playground/slater-koster/"]
math: true
build:
  list: never
---
A tight-binding model needs the hopping matrix elements $t_{ij} = \mel{\phi_i}{\hat H}{\phi_j}$ between orbitals on two atoms. Slater and Koster (1954) showed how to obtain all of them from a handful of numbers.

## The two-centre approximation

Keep only the part of the potential that belongs to the two atoms of the bond. The matrix element then depends only on the bond vector $\vb d = \vb R_j - \vb R_i$, and it is invariant under rotations about the bond axis. Expanding both orbitals about that axis, only components with the same angular-momentum projection $m$ on the axis couple. Each pair of shells therefore needs one **bond integral** per $m$: $\sigma$ ($m = 0$), $\pi$ ($\abs m = 1$), $\delta$ ($\abs m = 2$).

{{< fig src="sk-bonds.svg" width="760" caption="The bond integrals of $s$ and $p$ orbitals (blue positive, amber negative lobes). An $s$ orbital couples to a $p$ orbital only through the $p$ component along the bond, which is why there is no $V_{sp\pi}$. For a bond in a general direction, the direction cosines $(l, m, n) = \vb d / \abs{\vb d}$ project each orbital onto the bond axis." alt="Five panels: s-s sigma, s-p sigma, p-p sigma, p-p pi bonds, and the direction cosine of a bond vector." >}}

## The table

The **Slater-Koster table** lists each matrix element as the bond integrals weighted by the direction cosines $(l, m, n)$ of $\vb d$. For $s$ and $p$ orbitals:

| Orbitals | Matrix element |
|---|---|
| $s$, $s$ | $V_{ss\sigma}$ |
| $s$, $p_x$ | $l\,V_{sp\sigma}$ |
| $p_x$, $p_x$ | $l^2\,V_{pp\sigma} + (1 - l^2)\,V_{pp\pi}$ |
| $p_x$, $p_y$ | $l m\,(V_{pp\sigma} - V_{pp\pi})$ |
| $p_x$, $p_z$ | $l n\,(V_{pp\sigma} - V_{pp\pi})$ |

The other entries follow by cyclic permutation of $x, y, z$ together with $l, m, n$. Exchanging the two orbitals gives a factor $(-1)^{l_1 + l_2}$ from parity, for example $\mel{p_x}{\hat H}{s} = -l\,V_{sp\sigma}$. The original paper also gives the entries with $d$ orbitals, which need $V_{dd\sigma}$, $V_{dd\pi}$ and $V_{dd\delta}$.

## The distance law

The bond integrals themselves depend on the bond length $d = \abs{\vb d}$. A widely used choice is Harrison's scaling for $s$ and $p$ orbitals,

$$
V_{ll'm}(d) = \eta_{ll'm}\,\frac{\hbar^2}{m_e d^2} , \qquad \frac{\hbar^2}{m_e} = 7.62\ \mathrm{eV\,\AA^2},
$$

with dimensionless constants $\eta_{ll'm}$ fitted once for a whole class of materials. Bond integrals with $d$ orbitals decay faster, as $d^{-7/2}$ for $s$ or $p$ with $d$, and as $d^{-5}$ between two $d$ orbitals. Other common choices are an exponential decay, or bond integrals fitted to Wannier functions from DFT.

## What the Hamiltonian builder uses

The [builder](/playground/lattices/) has one $s$ orbital per site, so only $V_{ss\sigma}$ enters. In the mode "Slater-Koster distance law", every neighbour within the cutoff $r_c$ gets the hopping

$$
t(d) = V_{ss\sigma}(d_1)\left(\frac{d_1}{d}\right)^2 ,
$$

with $d_1$ the nearest-neighbour distance. The $d^{-2}$ law decays slowly, so the result depends on the cutoff: watch the bands change as you move it.

## References

- J. C. Slater and G. F. Koster, Simplified LCAO method for the periodic potential problem, Phys. Rev. 94, 1498 (1954), [doi:10.1103/PhysRev.94.1498](https://doi.org/10.1103/PhysRev.94.1498).
- W. A. Harrison, *Electronic Structure and the Properties of Solids* (Freeman, San Francisco, 1980, reprinted by Dover, 1989).
