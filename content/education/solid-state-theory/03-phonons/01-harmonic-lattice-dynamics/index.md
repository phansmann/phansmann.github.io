---
title: "Harmonic Lattice Dynamics I: the harmonic potential on a lattice"
section: "3.1"
description: "The nuclear Hamiltonian, its expansion to second order in the displacements, the decomposition of atomic positions into lattice vector, basis vector and displacement, translational invariance of the force constants and the classical equations of motion on a lattice."
minutes: 15
weight: 10
---
In this section we treat the nuclei (or ions) as point masses interacting via an effective potential: **no electrons** appear explicitly. We pretend that the electronic problem has been solved, and that its output is the potential energy surface $V_{\text{eff}}(\{\vb R\})$.

## 3.1.1 The nuclear Hamiltonian

The Hamiltonian for $N$ nuclei (ions) of masses $M_l$ reads

$$
\begin{align}
H \;=\; \sum_{l=1}^{N} \frac{\vb P_l^2}{2M_l} \;+\; V_{\text{eff}}(\{\vb R\}) . \tag{3.1}
\end{align}
$$

Here $\vb R_l$ and $\vb P_l$ are the position and momentum of the $l$-th nucleus, and $V_{\text{eff}}$ is the Born-Oppenheimer potential energy surface from [Chapter 2](../../02-lattice-and-electron-dynamics/).

## 3.1.2 Taylor expansion around equilibrium

Let $\{\vb R^0\} = (\vb R_1^0,\ldots,\vb R_N^0)$ denote the equilibrium configuration, the absolute minimum of $V_{\text{eff}}$. We introduce the **displacements**

$$
\begin{align}
\vb R_l \;=\; \vb R_l^0 \;+\; \vb u_l , \tag{3.2}
\end{align}
$$

and expand $V_{\text{eff}}$ in powers of the displacements:

$$
\begin{align}
V_{\text{eff}}(\{\vb R\}) \;=\;
V(\{\vb R^0\})
\;+\; \underbrace{\sum_{l,\alpha}\left.\frac{\partial V_{\text{eff}}}{\partial R_{l,\alpha}}\right|_{\{\vb R^0\}}}_{=\;0\;\text{(equilibrium)}} u_{l,\alpha}
\;+\; \frac{1}{2}\sum_{\substack{l,\alpha \\ m,\beta}}
\underbrace{\left.\frac{\partial^2 V_{\text{eff}}}{\partial R_{l,\alpha}\,\partial R_{m,\beta}}\right|_{\{\vb R^0\}}}_{=:\;\Phi_{l\alpha,\,m\beta}}\; u_{l,\alpha}\,u_{m,\beta}
\;+\; \cdots \tag{3.3}
\end{align}
$$

where $\alpha,\beta \in \{x,y,z\}$ label the Cartesian components. The first-order term vanishes because we expand around a minimum. The second-order coefficients $\Phi_{l\alpha,\,m\beta}$ are the **force constants**: they form a real, symmetric, positive semi-definite matrix of size $dN \times dN$ (with $d=3$ the spatial dimension). The zero eigenvalues belong to rigid translations of the whole crystal, which cost no energy.

## 3.1.3 Lattice and basis

In a crystal the equilibrium positions form a lattice with a basis ([Chapter 1](../../01-crystal-lattices/)). We write the position of atom $\mu$ in unit cell $n$ as the sum of a **lattice vector** $\vb R_n$, a **basis vector** $\boldsymbol\tau_\mu$ and the **displacement** $\vb u_{n\mu}$ away from equilibrium:

$$
\begin{align}
\vb R_{n\mu} \;=\; \vb R_n \;+\; \boldsymbol\tau_\mu \;+\; \vb u_{n\mu} . \tag{3.4}
\end{align}
$$

Here $n$ labels the unit cell ($n = 1,\ldots,N$, with $N$ the number of unit cells), $\mu$ labels the atom within the basis ($\mu = 1,\ldots,N_{\text{at}}$), and $\alpha$ (Cartesian component $x,y,z$) is left implicit.

{{< fig src="fig3-1.svg" width="620" alt="Two square grids of unit cells with a two-atom basis, at equilibrium and with the atoms displaced, with the lattice vector to cell 6, the basis vectors and the displacements drawn as arrows" caption=`**Figure 3.1:** Decomposition of atomic positions in a crystal with a two-atom basis ($A$ = filled, $B$ = open circles). Red dots mark the lattice points (corners of the dashed unit cells, numbered 1 to 9). Left: equilibrium configuration; the blue arrow shows the lattice vector $\vb R_6$ to cell 6, and the purple arrows show the basis vectors $\boldsymbol\tau_A$, $\boldsymbol\tau_B$. Right: displaced configuration; the orange arrows indicate the displacements $\vb u_{6A}$, $\vb u_{6B}$ of the two atoms in cell 6 from their equilibrium positions.` >}}

## 3.1.4 Force constants on a lattice

With the decomposition (3.4) the force constants of (3.3) carry cell and basis indices, $\Phi_{n\mu\alpha,\,n'\mu'\alpha'}$. The lattice symmetry restricts their cell dependence before we write down any equation of motion. A shift of the whole crystal by a lattice vector maps it onto itself, so the coupling between two cells can depend only on the lattice vector that separates them:

$$
\begin{align}
\boxed{
\Phi_{n\mu\alpha,\,n'\mu'\alpha'} \;=\; \Phi_{\mu\alpha,\,\mu'\alpha'}\!\left(\vb R_n - \vb R_{n'}\right)
} \tag{3.5}
\end{align}
$$

Two more properties follow from the definition (3.3):

1. **Symmetry:** $\Phi_{\mu\alpha,\,\mu'\alpha'}(\vb R) = \Phi_{\mu'\alpha',\,\mu\alpha}(-\vb R)$, because the order of the two derivatives does not matter.
2. **Equilibrium sum rule:** $\sum_{n'\mu'} \Phi_{\mu\alpha,\,\mu'\alpha'}(\vb R_n - \vb R_{n'}) = 0$ for all $\alpha,\alpha'$: a rigid translation of the entire crystal produces no restoring force.

The **classical equation of motion** of atom $\mu$ in cell $n$ is Newton's law with the harmonic force,

$$
\begin{align}
\boxed{
M_\mu\,\ddot{u}_{n\mu\alpha} \;=\; -\sum_{n'\mu'\alpha'} \Phi_{\mu\alpha,\,\mu'\alpha'}\!\left(\vb R_n - \vb R_{n'}\right) u_{n'\mu'\alpha'}
} \tag{3.6}
\end{align}
$$

The force on an atom is a sum over the displacements of all atoms, weighted by a function of the separation only: a convolution on the lattice.

{{< box type="insight" title="ODE, not PDE, and the road to elasticity theory." >}}

Equation (3.6) is a system of coupled *ordinary* differential equations (**ODEs**): time $t$ is the only continuous variable, while the indices $n,\mu,\alpha$ are discrete lattice labels. There is no second continuous variable to differentiate with respect to, so *no partial derivatives appear*.

The continuum limit reveals how we cross over to *partial* differential equations (**PDEs**). Consider for simplicity a monatomic chain with nearest-neighbour force constant $\Phi$ and lattice spacing $a$. The EOM reads $M\ddot{u}_n = -\Phi(2u_n - u_{n+1} - u_{n-1})$. For long wavelengths ($qa\ll 1$), displacements vary slowly from site to site, so we promote $u_n(t)\to u(x,t)$ with $x = na$ and Taylor-expand:

$$
\begin{align*}
u_{n\pm 1} = u(x\pm a,t) \approx u \pm a\,\frac{\partial u}{\partial x} + \frac{a^2}{2}\,\frac{\partial^2 u}{\partial x^2} \pm \cdots
\end{align*}
$$

The odd-order terms cancel and one obtains

$$
\begin{align*}
\rho\,\frac{\partial^2 u}{\partial t^2} = \frac{\Phi\,a^2}{M}\;\rho\;\frac{\partial^2 u}{\partial x^2} \;=\; c^2\,\rho\,\frac{\partial^2 u}{\partial x^2},
\qquad c = a\sqrt{\frac{\Phi}{M}}\,,
\end{align*}
$$

which is the **wave equation**, now a genuine PDE, with the speed of sound $c$ set by the microscopic force constant and the lattice spacing. In 3D, the same coarse-graining promotes the force-constant matrix $\Phi$ to the elastic stiffness tensor $C_{ijkl}$, yielding the anisotropic elastic wave equation $\rho\,\ddot{u}_i = C_{ijkl}\,\partial^2 u_l / \partial x_j\,\partial x_k$ (Navier's equation). So **continuum elasticity is the long-wavelength shadow of lattice dynamics**: everything it captures (sound velocities, elastic anisotropy) is encoded in the $\vb q\to 0$ limit of the dynamical matrix; everything it misses (optical branches, van Hove singularities, zone-boundary effects, see Sections [3.3](../04-quantisation-phonons/) and [3.5](../06-phonon-density-of-states/)) requires the full discrete description.

{{< /box >}}
