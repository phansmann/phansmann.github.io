---
title: "Classical Equations of Motion on a Lattice"
section: "3.2"
description: "Force constants with cell and basis indices, the continuum limit towards elasticity theory, translational invariance, the plane-wave ansatz and the dispersion relation from the Fourier-transformed dynamic matrix."
minutes: 25
weight: 20
---
We now exploit the lattice symmetry. Recall from [Chapter 1](../../01-crystal-lattices/) that the position of each atom in a crystal can be decomposed into a **lattice vector** $\vb R_{n,0}$ specifying the unit cell, a **basis vector** $\vb R_\mu$ specifying the position within the unit cell, and a **displacement** $\vb u_{n\mu}$ away from equilibrium:

$$
\begin{align}
\vb R_{n\mu} \;=\; \vb R_{n,0} \;+\; \vb R_\mu \;+\; \vb u_{n\mu} . \tag{3.15}
\end{align}
$$

Here $n$ labels the unit cell ($n = 1,\ldots,N$, with $N$ the number of unit cells), $\mu$ labels the atom within the basis ($\mu = 1,\ldots,N_{\text{at}}$), and $\alpha$ (Cartesian component $x,y,z$) is left implicit.

{{< fig src="fig3-1.svg" width="620" alt="Two square grids of unit cells with a two-atom basis, at equilibrium and with the atoms displaced, with the lattice vector to cell 6, the basis vectors and the displacements drawn as arrows" caption=`**Figure 3.1:** Decomposition of atomic positions in a crystal with a two-atom basis ($A$ = filled, $B$ = open circles). Red dots mark the lattice points (corners of the dashed unit cells, numbered 1 to 9). Left: equilibrium configuration; the blue arrow shows the lattice vector $\vb R_{6,0}$ to cell 6, and the purple arrows show the basis vectors $\vb R_A$, $\vb R_B$. Right: displaced configuration; the orange arrows indicate the displacements $\vb u_{6A}$, $\vb u_{6B}$ of the two atoms in cell 6 from their equilibrium positions.` >}}

## 3.2.1 Force constants on a lattice

With the decomposition (3.15), the harmonic potential acquires additional indices:

$$
\begin{align}
V \;=\; \frac{1}{2}\sum_{\substack{n\mu\alpha \\ n'\mu'\alpha'}} \Phi_{n\mu\alpha,\,n'\mu'\alpha'}\; u_{n\mu\alpha}\; u_{n'\mu'\alpha'} , \tag{3.16}
\end{align}
$$

where $\Phi_{n\mu\alpha,\,n'\mu'\alpha'}$ are the force constants connecting displacement component $\alpha$ of atom $\mu$ in cell $n$ with component $\alpha'$ of atom $\mu'$ in cell $n'$. Newton's second law ($F = ma$) gives the **classical equation of motion**:

$$
\begin{align}
\boxed{
M_\mu\,\ddot{u}_{n\mu\alpha} \;=\; -\frac{\partial V}{\partial u_{n\mu\alpha}} \;=\; -\sum_{n'\mu'\alpha'} \Phi_{n\mu\alpha,\,n'\mu'\alpha'}\; u_{n'\mu'\alpha'}
} \tag{3.17}
\end{align}
$$

That is, the acceleration of atom $\mu$ in cell $n$ equals the sum of all forces exerted by every other atom in the crystal.

The force constants satisfy two important properties:

1. **Symmetry:** $\Phi_{n\mu\alpha,\,n'\mu'\alpha'} = \Phi_{n'\mu'\alpha',\,n\mu\alpha}$ (Newton's third law / action-reaction).
2. **Equilibrium sum rule:** $\sum_{n'\mu'} \Phi_{n\mu\alpha,\,n'\mu'\alpha'} = 0$ for all $\alpha,\alpha'$, which ensures that a rigid translation of the entire crystal produces no restoring force (see also below).

{{< box type="insight" title="ODE, not PDE, and the road to elasticity theory." >}}

Equation (3.17) is a system of coupled *ordinary* differential equations (**ODEs**): time $t$ is the only continuous variable, while the indices $n,\mu,\alpha$ are discrete lattice labels. There is no second continuous variable to differentiate with respect to, so *no partial derivatives appear*.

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

which is the **wave equation**, now a genuine PDE, with the speed of sound $c$ set by the microscopic force constant and the lattice spacing. In 3D, the same coarse-graining promotes the force-constant matrix $\Phi$ to the elastic stiffness tensor $C_{ijkl}$, yielding the anisotropic elastic wave equation $\rho\,\ddot{u}_i = C_{ijkl}\,\partial^2 u_l / \partial x_j\,\partial x_k$ (Navier's equation). So **continuum elasticity is the long-wavelength shadow of lattice dynamics**: everything it captures (sound velocities, elastic anisotropy) is encoded in the $\vb q\to 0$ limit of the dynamical matrix; everything it misses (optical branches, van Hove singularities, zone-boundary effects, see Sections [3.3.4](../03-born-von-karman-wavevectors/) and [3.5.2](../09-phonon-density-of-states/)) requires the full discrete description.

{{< /box >}}

## 3.2.2 Translational invariance and the plane-wave ansatz

Now we invoke the **lattice symmetry**. The force constants cannot depend on the *absolute* positions of the unit cells $\vb R_{n,0}$ and $\vb R_{n',0}$, but only on their **relative distance**:

$$
\begin{align}
\boxed{
\Phi_{n\mu\alpha,\,n'\mu'\alpha'} \;=\; \Phi_{\mu\alpha,\,\mu'\alpha'}\!\left(\vb R_{n,0} - \vb R_{n',0}\right)
} \tag{3.18}
\end{align}
$$

where the right-hand side denotes $\Phi$ as a *function* of the difference vector only (the cell indices $n,n'$ enter solely through $\vb R_{n,0} - \vb R_{n',0}$). This is a crucial simplification. We first split off a harmonic time dependence:

$$
\begin{align}
u_{n\mu\alpha}(t) \;=\; \frac{1}{\sqrt{M_\mu}}\;w_{n\mu\alpha}\;e^{-i\omega t} ,
\qquad\text{with}\quad
\omega^2\,w_{n\mu\alpha} \;=\; \sum_{n'\mu'\alpha'} D_{\mu\alpha,\,\mu'\alpha'}\bigl(\vb R_{n,0} - \vb R_{n',0}\bigr)\; w_{n'\mu'\alpha'} , \tag{3.19}
\end{align}
$$

where we have again introduced the **dynamic matrix** $D = \Phi/\sqrt{M_\mu M_{\mu'}}$.

Note that $w_{n\mu\alpha}$ depends on $n$ (the lattice site label) and on $\mu,\alpha$ (the basis atom and Cartesian direction). Since the force constants depend only on the *difference* $\vb R_{n,0} - \vb R_{n',0}$ (translational invariance), it is natural to try a plane-wave ansatz for the $n$-dependence:

$$
\begin{align}
w_{n\mu\alpha} \;=\; w_{\mu\alpha}\;e^{i\vb q \cdot \vb R_{n,0}} , \tag{3.20}
\end{align}
$$

which leads to an equation for $w_{\mu\alpha}$:

$$
\begin{align}
\omega^2\,w_{\mu\alpha} \;=\; \sum_{\mu'\alpha'}\sum_{n'} D_{\mu\alpha,\,\mu'\alpha'}\bigl(\vb R_{n,0} - \vb R_{n',0}\bigr)\;e^{i\vb q \cdot (\vb R_{n',0} - \vb R_{n,0})}_{} \; w_{\mu'\alpha'} . \tag{3.21}
\end{align}
$$

Since the difference vectors $\vb R_{n,0} - \vb R_{n',0}$ are themselves lattice vectors, we can re-write the sum as

$$
\begin{align}
\omega^2\,w_{\mu\alpha} \;=\; \sum_{\mu'\alpha'}\underbrace{\sum_{n} D_{\mu\alpha,\,\mu'\alpha'}\bigl(\vb R_{n,0}\bigr)\;e^{-i\vb q \cdot \vb R_{n,0}}}_{=:\;D_{\mu\alpha,\,\mu'\alpha'}(\vb q)}\; w_{\mu'\alpha'} . \tag{3.22}
\end{align}
$$

The quantity $D_{\mu\alpha,\,\mu'\alpha'}(\vb q)$ is the **Fourier transform of the dynamical matrix**. The key result is:

$$
\begin{align}
\boxed{
\omega^2\,w_{\mu\alpha} \;=\; \sum_{\mu'\alpha'} D_{\mu\alpha,\,\mu'\alpha'}(\vb q)\; w_{\mu'\alpha'}
} \tag{3.23}
\end{align}
$$

This is an eigenvalue problem of size $d \cdot N_{\text{at}} \times d \cdot N_{\text{at}}$, vastly smaller than the original $d \cdot N \cdot N_{\text{at}} \times d \cdot N \cdot N_{\text{at}}$ problem of Eq. (3.19)! If the basis of a three-dimensional crystal contains only one atom per unit cell, we need to diagonalise a mere $3\times 3$ matrix.

## 3.2.3 Eigenvalues and eigenvectors: the dispersion relation

Equation (3.23) yields $d \cdot N_{\text{at}}$ eigenvalues $\omega_j^2(\vb q)$ (with $j \in \{1,\ldots,d\cdot N_{\text{at}}\}$) that are functions of the wavevector $\vb q$. The corresponding eigenvectors $\vb e_\mu^{(j)}(\vb q)$ are $d$-dimensional vectors that indicate the displacement direction for atom $\mu$ in the oscillation mode $j$ at wavevector $\vb q$.

Inserting these solutions into the plane-wave ansatz (3.20) and then into Eq. (3.19) gives the **normal-mode solutions**:

$$
\begin{align}
\boxed{
\overset{\scriptscriptstyle\rightarrow}{u}{}_{n\mu}^{\;(j)}(\vb q,t) \;=\; \frac{1}{\sqrt{M_\mu}}\;\vb e_\mu^{(j)}(\vb q)\;e^{i(\vb q \cdot \vb R_{n,0}\;-\;\omega_j(\vb q)\,t)}
} \tag{3.24}
\end{align}
$$

Note that any linear combination of these solutions is also a solution (the equations of motion are linear). This freedom allows us to construct specific solutions for a given **boundary condition**, which brings us to the next section.
