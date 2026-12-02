---
title: "Heuristic Models for the Chemical Bond I: van der Waals and ionic bonds"
section: "2.3"
description: "The Born-Oppenheimer potential approximated by pair potentials, the Lennard-Jones potential of noble-gas crystals, and the ionic bond with its Madelung constant."
minutes: 25
weight: 40
---
The Born-Oppenheimer approximation tells us that the nuclei move in the effective potential $\varepsilon_0(\{\vb R\})$ (taking the electronic ground state for definiteness). In the language of the previous section, this is the *output* of the electronic problem, but solving that problem from first principles is precisely what we are not yet able to do. As a practical detour, we survey several **heuristic pair-potential models** for the effective nuclear interaction. These models are semi-empirical: their functional form is motivated by physical arguments, but the numerical parameters are fitted to experiment.

In all cases one *approximates* the BO potential $V(\{\vb R\}) \equiv \varepsilon_0(\{\vb R\})$ as a **superposition of two-body interactions**,[^1]

$$
\begin{align}
V(\{\vb R\}) \;\approx\; \sum_{n < m} v\bigl(|\vb R_n - \vb R_m|\bigr) , \tag{2.20}
\end{align}
$$

where the pair potential $v(r)$ must satisfy two generic constraints: it is strongly repulsive at short distances (due to Coulomb repulsion between nuclei and Pauli exclusion among core electrons) and attractive at intermediate distances (providing the cohesion that holds the solid together). The resulting curve $v(r)$ has a minimum at some equilibrium separation $r_0$, the bond length (Figure 2.2).

{{< fig src="fig2-2.svg" width="260" alt="A pair potential v(r) against r: steep repulsive wall at small r, a minimum at r_0 below zero, and a slow decay to zero at large r." caption=`**Figure 2.2:** Generic pair potential $v(r)$: strongly repulsive at short distances, attractive at intermediate range with a minimum at the equilibrium bond length $r_0$, decaying to zero at large separations.` >}}

*In light of the full Born-Oppenheimer equations, there is no strict distinction between different types of chemical bonds. The following classification merely identifies limiting cases in which one physical mechanism dominates.*

## 2.3.1 Van der Waals bond and the Lennard-Jones potential

Even noble-gas atoms, which are electrically neutral and have closed electronic shells, form weakly bound solids at low temperatures. The attractive mechanism is the **van der Waals interaction**: quantum fluctuations of the electronic charge cloud create transient electric dipole moments, and the correlation between these induced dipoles on neighbouring atoms produces an attractive potential that falls off as $\sim 1/r^6$ at large separations. (The same $1/r^6$ dependence arises for permanent dipoles; it is a universal feature of dipole-dipole interactions.)

The short-range repulsion is harder to derive from first principles and is typically modelled heuristically as a steep power law $\sim 1/r^{12}$. The combination gives the celebrated **Lennard-Jones potential**:

$$
\begin{align}
v(r) \;=\; 4\varepsilon\left[\left(\frac{\sigma}{r}\right)^{\!12} - \left(\frac{\sigma}{r}\right)^{\!6}\right], \tag{2.21}
\end{align}
$$

with two fit parameters: $\varepsilon$ (the depth of the potential well) and $\sigma$ (the distance at which $v = 0$). The equilibrium separation is $r_0 = 2^{1/6}\,\sigma$ (Figure 2.3).

{{< fig src="fig2-3.webp" width="660" alt="Left: two shaded atoms with fluctuating dipoles p_1 and p_2 at distance r. Right: the Lennard-Jones potential in units of epsilon against r over sigma, with its repulsive r to the minus 12 and attractive minus r to the minus 6 parts as dashed curves and the minimum at r_0." caption=`**Figure 2.3:** Van der Waals / Lennard-Jones interaction. *Left:* The attraction arises from correlated fluctuating dipoles on nearby atoms (London dispersion). *Right:* Lennard-Jones potential $v(r)/\varepsilon = 4[(\sigma/r)^{12} - (\sigma/r)^{6}]$ (solid) decomposed into its repulsive $\sim r^{-12}$ (dashed red) and attractive $\sim -r^{-6}$ (dashed blue) contributions. The minimum is at $r_0 = 2^{1/6}\sigma$.` >}}

For a crystal of $N$ atoms the total Lennard-Jones energy is

$$
\begin{align}
E_0(a) \;=\; 2\,N\,\varepsilon\left[\left(\frac{\sigma}{a}\right)^{\!12} C_{12} \;-\; \left(\frac{\sigma}{a}\right)^{\!6} C_6\right], \tag{2.22}
\end{align}
$$

where $a$ is the lattice constant and we have written $R_{ij} = a\,p_{ij}$, with $p_{ij}$ a dimensionless ratio that depends only on the geometry of the lattice. The **lattice sums** $C_n = \sum_{j\neq i} p_{ij}^{-n}$ are pure numbers (the same for every atom $i$ in a Bravais lattice with a monoatomic basis). Noble gases crystallise in the fcc structure; the equilibrium lattice constant at $T = 0$ is obtained by minimising (2.22):

$$
\begin{align}
a_\text{eq} \;=\; \left(\frac{2\,C_{12}}{C_6}\right)^{\!1/6}\!\sigma . \tag{2.23}
\end{align}
$$

This is a purely classical estimate; zero-point nuclear motion (particularly relevant for helium) can shift the equilibrium appreciably.

## 2.3.2 Ionic bond and the Madelung constant

In ionic crystals (e.g. NaCl) the cohesion arises from the electrostatic attraction between oppositely charged ions. The pair potential is

$$
\begin{align}
v(r) \;=\; \frac{Q_1\,Q_2}{r} \;+\; \lambda\,e^{-r/\rho} , \tag{2.24}
\end{align}
$$

where the first term is the Coulomb interaction between ions of charge $Q_1$ and $Q_2$ (attractive for unlike signs, repulsive for like signs), and the second is a short-range repulsive core (the Born-Mayer form; an alternative is $B/r^n$ with $n \gg 1$).

{{< fig src="fig2-4.svg" width="660" alt="Left: a 3 by 3 square of alternating Na+ and Cl- ions with the spacing a marked. Right: the ionic pair potential against r over r_0, with the Coulomb attraction and the exponential Born-Mayer repulsion as dashed curves and the minimum at r over r_0 equal to 1." caption=`**Figure 2.4:** Ionic bond. *Left:* NaCl crystal structure with alternating Na$^+$ and Cl$^-$ ions; the Madelung constant $\alpha$ encodes the electrostatic environment. *Right:* Ionic pair potential (solid) from the competition of Coulomb attraction $\sim Q_1 Q_2/r$ (dashed blue) and Born-Mayer repulsion $\sim \lambda\,e^{-r/\rho}$ (dashed red), with equilibrium at $r_0$.` >}}

To estimate the ground-state energy of the crystal one notes that the repulsive exponential is relevant only for nearest neighbours, while the long-range Coulomb sum must be carried out over the entire lattice. The result is

$$
\begin{align}
E_0 \;\approx\; N\!\left(z\,v_{\text{rep}}(a) \;-\; \alpha\,\frac{Q^2}{a}\right), \tag{2.25}
\end{align}
$$

where $N$ is the number of ion pairs, $a$ is the nearest-neighbour distance (Figure 2.4), $z$ is the number of nearest neighbours of an ion, $Q = |Q_1| = |Q_2|$, and

$$
\begin{align}
\alpha \;=\; -\sum_{j \neq i} \frac{\operatorname{sign}(Q_i\,Q_j)}{p_{ij}} ,
\qquad p_{ij} = \frac{R_{ij}}{a} , \tag{2.26}
\end{align}
$$

is the **Madelung constant** (here $p_{ij}$ is the distance between ions $i$ and $j$ measured in units of the nearest-neighbour distance $a$), a dimensionless number that encodes the electrostatic environment of each ion in the lattice. It depends only on the crystal structure (e.g. $\alpha \approx 1.748$ for the NaCl structure, or $3.495$ if the conventional cubic lattice constant $2a$ is used as the unit of length) and must be evaluated by careful summation techniques (the series is only conditionally convergent).[^2]

[^1]: While the bare Coulomb interaction is a pairwise interaction, the *effective* nuclear potential $\varepsilon_0(\{\vb R\})$ from the Born-Oppenheimer approximation is a genuine $N$-body object: the electron-mediated interaction between nuclei $n$ and $m$ depends on the positions of all other nuclei, because those shape the electronic density that mediates the interaction. For example, in metals the screening of the ion-ion potential depends on the full ionic configuration; in covalent materials, bond-angle terms are intrinsically **three-body** interactions; and even in noble-gas crystals the so called Axilrod-Teller dipole-dipole-dipole correction contributes a few percent to the cohesive energy. The exact expansion would read $V = \sum_{n<m} v_2(n,m) + \sum_{n<m<l} v_3(n,m,l) + \cdots$, and Eq. (2.20) truncates after the first term.
[^2]: The Madelung sum converges only conditionally: its value depends on the order in which terms are included. Physically, this reflects the long range of the Coulomb interaction: the potential falls off as $1/r$, so shells at distance $R$ contribute a surface charge $\sim R^2$ divided by $R$, giving terms of order $R$ that do not decay. Naively summing over expanding cubes or spheres can give wildly different results. The standard remedy is the *Ewald summation*, which splits each $1/r$ into a short-range part (summed in real space) and a smooth long-range part (summed in reciprocal space via a Fourier transform), both of which converge exponentially fast.
