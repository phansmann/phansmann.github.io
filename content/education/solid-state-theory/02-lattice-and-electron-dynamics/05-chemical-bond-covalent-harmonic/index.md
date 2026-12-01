---
title: "Heuristic Models for the Chemical Bond II: covalent and metallic bonds, harmonic approximation"
section: "2.3"
description: "Bonding and antibonding orbitals and the Morse potential, the metallic bond, and the expansion of any pair potential to second order: the spring model behind phonons."
minutes: 15
weight: 50
---
## 2.3.3 Covalent and metallic bonds

**Covalent bond.** Unlike the van der Waals and ionic bonds, the covalent bond is **intrinsically quantum mechanical**: it arises from the constructive interference (hybridisation) of atomic orbitals on neighbouring atoms, forming *bonding* and *antibonding* molecular orbitals. The prototypical example is the H$_2$ molecule, where the two 1$s$ orbitals combine into a symmetric (bonding, lower energy) and an antisymmetric (antibonding, higher energy) state — as explored quantitatively in the H$_2^+$ exercise of the section [Problems for Chapter 2](../problems/).

A widely used heuristic pair potential for covalently bonded systems is the **Morse potential**,

$$
\begin{align}
v(r) \;=\; D\bigl(e^{-2\alpha(r - r_0)} - 2\,e^{-\alpha(r - r_0)}\bigr) , \tag{2.36}
\end{align}
$$

with three fit parameters: the well depth $D$, the equilibrium separation $r_0$, and the range parameter $\alpha$.

{{< fig src="fig2-5.svg" width="660" alt="Left: energy level diagram with the 1s levels of two hydrogen atoms splitting into a lower bonding level holding two electrons of opposite spin and a higher antibonding level. Right: the Morse potential in units of D against r over r_0, with its repulsive and attractive exponential parts as dashed curves and the minimum minus D at r over r_0 equal to 1." caption=`**Figure 2.5:** Covalent bond and Morse potential. *Left:* Molecular orbital diagram for H$_2$ — the two atomic $1s$ levels split into a bonding ($\sigma_g$) and an antibonding ($\sigma_u^*$) state; both electrons occupy the bonding orbital. *Right:* Morse potential $v(r)/D = e^{-2\alpha(r-r_0)} - 2\,e^{-\alpha(r-r_0)}$ (solid) decomposed into its repulsive (dashed red) and attractive (dashed blue) exponential contributions, with the minimum $v = -D$ at $r = r_0$.` >}}

**Metallic bond.** In metals the valence electrons are delocalised over the entire crystal, forming an “electron gas” that provides the cohesion. The mechanism is conceptually similar to the covalent bond (orbital hybridisation), but extended to a macroscopic number of atoms. The metallic bond will be treated properly once we have the tools of band theory at our disposal.

## 2.3.4 The harmonic approximation

Despite their different physical origins, all of the pair potentials discussed above share the same qualitative shape: a repulsive core, an attractive well with a minimum at $r_0$, and a gradual decay to zero at large separations. At low temperatures, the nuclei oscillate with small amplitudes around their equilibrium positions. It is then sufficient to expand $v(r)$ to second order around $r_0$:

$$
\begin{align}
v(r) \;\approx\; V_0 \;+\; \frac{K}{2}\,(r - r_0)^2 ,
\qquad
K \;=\; v''(r)\big|_{r = r_0} , \tag{2.37}
\end{align}
$$

where $V_0 = v(r_0)$ is the binding energy per bond. This is the **spring model**: each pair of neighbouring atoms is connected by a harmonic spring with force constant $K$. The systematic treatment of coupled harmonic oscillators on a lattice — including their quantisation into **phonons** — is the subject of the [next chapter](../../03-phonons/).

{{< fig src="fig2-6.svg" width="310" alt="A pair potential v(r) with its minimum V_0 at r_0 and a dashed parabola that matches it near the minimum." caption=`**Figure 2.6:** Any pair potential $v(r)$ (solid curve) can be approximated near its minimum $r_0$ by a harmonic potential (dashed). The spring constant $K = v''(r_0)$ determines the phonon frequencies.` >}}
