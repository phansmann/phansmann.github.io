---
title: "Born-von Kármán Boundary Conditions I: allowed wavevectors and the phonon Hamiltonian"
section: "3.3"
description: "Periodic boundary conditions, the discrete set of allowed wavevectors, Fourier transforms on the lattice, the phonon Hamiltonian as a free bosonic field, and acoustic and optical branches."
minutes: 25
weight: 30
---
The eigenvalue problem (3.23) depends on the wavevector $\vb q$, but so far $\vb q$ can be any vector in reciprocal space. To obtain a *discrete* set of allowed $\vb q$-values (as required for a finite crystal), we impose **periodic** (cyclic) **boundary conditions**, known as **Born-von Kármán boundary conditions**. They are important not only for lattice vibrations but also for the treatment of electrons in the [next chapter](../../04-noninteracting-electrons/).

## 3.3.1 The idea: closing the lattice onto itself

The physical idea is to eliminate surface effects by demanding that any physical quantity is periodic with the **system size** $L_\alpha = N_\alpha\,a_\alpha$ in each direction $\alpha \in \{x,y,z\}$:

$$
\begin{align}
f(\ldots,\;x_\alpha + L_\alpha,\;\ldots) \;=\; f(\ldots,\;x_\alpha,\;\ldots) . \tag{3.25}
\end{align}
$$

For a lattice with $N_\alpha$ unit cells along the $\alpha$-th primitive lattice vector $\vb a_\alpha$, this means $L_\alpha = N_\alpha\,a_\alpha$, so that the crystal is effectively “wrapped around” onto itself:

- in 1D: a chain of $N$ atoms becomes a *ring*;

- in 2D: the lattice becomes a *torus* (opposite edges identified);

- in 3D: a three-torus (impossible to visualise, but mathematically straightforward).

{{< fig src="fig3-2.svg" width="620" alt="A ring of eight atoms labelled 1D, a torus labelled 2D, and a question mark labelled 3-torus for 3D" caption=`**Figure 3.2:** Born-von Kármán boundary conditions in different dimensions. In 1D the chain wraps into a ring; in 2D the lattice closes onto a torus (opposite edges identified). In 3D the boundary condition defines a three-torus, which cannot be embedded in three-dimensional space.` >}}

## 3.3.2 Allowed wavevectors

Applying the periodicity condition (3.25) to the plane-wave ansatz $e^{i\vb q \cdot \vb R_{n,0}}$ requires

$$
\begin{align}
e^{i\vb q \cdot N_\alpha\,\vb a_\alpha} \;=\; 1
\qquad \Longrightarrow \qquad
\vb q \cdot \vb a_\alpha \;=\; \frac{2\pi\,n_\alpha}{N_\alpha} ,
\quad n_\alpha \in \mathbb{Z} . \tag{3.26}
\end{align}
$$

Expressing $\vb q$ in terms of the reciprocal lattice vectors $\vb b_\alpha$ (defined by $\vb a_i \cdot \vb b_j = 2\pi\,\delta_{ij}$), we obtain the **allowed wavevectors**:

$$
\begin{align}
\vb q \;=\; \sum_{\alpha=1}^{3} \frac{n_\alpha}{N_\alpha}\;\vb b_\alpha ,
\qquad n_\alpha = 0,1,\ldots,N_\alpha - 1 . \tag{3.27}
\end{align}
$$

There are exactly $N = N_1 \cdot N_2 \cdot N_3$ distinct $\vb q$-values, all lying within the first Brillouin zone. Combined with $d \cdot N_{\text{at}}$ branches from the eigenvalue problem (3.23), this gives a total of $d \cdot N_{\text{at}} \cdot N = d \cdot N_{\text{total}}$ normal modes, precisely the number of mechanical degrees of freedom in the system, as expected.

## 3.3.3 Discrete Fourier transforms on the lattice

The set of $N$ allowed wavevectors defines a natural **Fourier transform pair** for functions on the finite lattice. For any lattice function $f(\vb R_n)$ we define the Fourier transform and its inverse by

$$
\begin{align}
f(\vb q) \;=\; \sum_{n=1}^{N} f(\vb R_n)\;e^{-i\vb q \cdot \vb R_n} ,
\qquad
f(\vb R_n) \;=\; \frac{1}{N}\sum_{\vb q} f(\vb q)\;e^{i\vb q \cdot \vb R_n} , \tag{3.28}
\end{align}
$$

where the sum over $\vb q$ runs over the $N$ allowed values in the first Brillouin zone and we abbreviate $\vb R_n \equiv \vb R_{n,0}$ for readability. The key identity underlying this pair is the **discrete orthogonality relation**

$$
\begin{align}
\frac{1}{N}\sum_{\vb q} e^{i\vb q \cdot (\vb R_n - \vb R_m)} \;=\; \delta_{nm} , \tag{3.29}
\end{align}
$$

which is readily verified from the explicit form (3.27) of the allowed wavevectors using the geometric-series identity $\sum_{k=0}^{M-1}e^{2\pi i k \ell/M} = M\,\delta_{\ell,0}$ for integer $\ell$.

In the **thermodynamic limit** $N \to \infty$ (crystal volume $V = N\,V_{\text{cell}} \to \infty$ at fixed lattice constant), the discrete set of allowed wavevectors fills the first Brillouin zone densely. The sum over $\vb q$ turns into an integral according to the replacement rule

$$
\begin{align}
\frac{1}{N}\sum_{\vb q} \;\longrightarrow\; \frac{V_{\text{cell}}}{(2\pi)^d}\int_{\text{1.BZ}} \mathrm{d}^d q \;=\; \frac{1}{V_{\text{BZ}}}\int_{\text{1.BZ}} \mathrm{d}^d q , \tag{3.30}
\end{align}
$$

where $V_{\text{BZ}} = (2\pi)^d / V_{\text{cell}}$ is the volume of the first Brillouin zone. Conversely, the Kronecker delta of two allowed wavevectors becomes a delta function: $\delta_{\vb q\vb q'} \to ((2\pi)^d / V)\;\delta(\vb q - \vb q')$. Eqs. (3.28) to (3.30) are the lattice analogues of the continuous Fourier transform and will be used throughout the remainder of these notes, both for phonons and for electrons.

## 3.3.4 The phonon Hamiltonian: a quantum field theory on the lattice

Let us take stock. In [Section 3.1](../01-harmonic-approximation/) we reduced the nuclear many-body problem to $dN_{\text{total}}$ decoupled harmonic oscillators and quantised them, introducing generic ladder operators $b_j$, $b_j^\dagger$. In [Section 3.2](../02-equations-of-motion-on-a-lattice/) we returned to the classical world and exploited translational invariance to block-diagonalise the dynamic matrix by Fourier transform, replacing the single mode index $j$ with the pair $(\vb q, j)$. Finally, in Section 3.3 we imposed Born-von Kármán boundary conditions, restricting $\vb q$ to a discrete set of $N$ allowed values and establishing the Fourier-transform machinery on the lattice. We now combine the quantisation of [Section 3.1.5](../01-harmonic-approximation/) with the wavevector labelling developed above. The generic mode index $j$ of Eq. (3.14) decomposes into a wavevector $\vb q$ (running over the $N$ allowed values in the first Brillouin zone) and a branch index $j$ (running over $d \cdot N_{\text{at}}$ branches). Relabelling the ladder operators accordingly, $b_j \to b_{j,\vb q}$, the harmonic Hamiltonian (3.14) becomes

$$
\begin{align}
\boxed{
H \;=\; \sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}} \hbar\omega_j(\vb q)\!\left(b_{j,\vb q}^{\dagger}\, b_{j,\vb q} \;+\; \tfrac{1}{2}\right)
} \tag{3.31}
\end{align}
$$

This is the Hamiltonian of a **free bosonic quantum field** on the lattice: each operator $b_{j,\vb q}^{\dagger}$ creates a phonon (a quantum of the displacement field) with crystal momentum $\hbar\vb q$, branch index $j$, and energy $\hbar\omega_j(\vb q)$. The bosonic commutation relations now carry both quantum numbers:

$$
\begin{align}
\boxed{
[b_{j,\vb q},\;b_{j',\vb q'}^{\dagger}] \;=\; \delta_{\vb q\vb q'}\,\delta_{jj'} ,
\qquad
[b_{j,\vb q},\;b_{j',\vb q'}] \;=\; [b_{j,\vb q}^{\dagger},\;b_{j',\vb q'}^{\dagger}] \;=\; 0 .
} \tag{3.32}
\end{align}
$$

Define the **occupation number operator** $\hat n_{j,\vb q} = b_{j,\vb q}^{\dagger}\,b_{j,\vb q}$, whose eigenvalues $n_{j,\vb q} = 0,1,2,\ldots$ count the number of phonons in mode $(j,\vb q)$. The eigenstates of $H$ are the occupation-number states $|\{n_{j,\vb q}\}\rangle$, with energy eigenvalues

$$
\begin{align}
\boxed{
E \;=\; \sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}} \hbar\omega_j(\vb q)\!\left(n_{j,\vb q} + \tfrac{1}{2}\right)
} \tag{3.33}
\end{align}
$$

The functions $\omega_j(\vb q)$ are the **phonon dispersion relations**: they tell us the energy of a phonon as a function of its crystal momentum and branch index. Computing these dispersions for a given material (either from a model force-constant matrix or from first-principles electronic-structure calculations) is one of the central tasks of solid-state theory. We will explore specific examples in the exercises.

Since the dynamical matrix $D_{\mu\alpha,\,\mu'\alpha'}(\vb q)$ is a Fourier sum over lattice vectors (Eq. (3.22)), its eigenvalues are **periodic** with respect to reciprocal lattice vectors:

$$
\begin{align}
\omega_j(\vb q) \;=\; \omega_j(\vb q + \vb G) , \tag{3.34}
\end{align}
$$

so it suffices to plot them within the first Brillouin zone.

### Acoustic and optical branches

We now show that $d$ of the $d \cdot N_{\text{at}}$ branches must satisfy $\omega_j(\vb q \to \vb 0) \to 0$ *linearly*. Consider a special displacement in which all atoms oscillate in the *same* Cartesian direction $\alpha$ with the *same* amplitude, irrespective of the basis index $\mu$. Equation (3.24) then reduces to $u_{n\mu\alpha}^{(j)} = u_\alpha\;e^{i(\vb q \cdot \vb R_{n,0} - \omega_j(\vb q)\,t)}$ (the eigenvector components are $\propto\sqrt{M_\mu}$ and cancel the prefactor $1/\sqrt{M_\mu}$). Substituting into the equation of motion (3.17) and using the translational invariance of $\Phi$, we obtain

$$
\begin{align}
M_\mu\,\omega_j^2(\vb q)\;u_\alpha\;e^{i\vb q \cdot \vb R_n}
\;=\; \sum_{n',\mu'} \Phi_{\mu\alpha,\,\mu'\alpha}\!\left(\vb R_n - \vb R_{n'}\right)\;u_\alpha\;e^{i\vb q \cdot \vb R_{n'}} . \tag{3.35}
\end{align}
$$

Dividing by $u_\alpha\,e^{i\vb q \cdot \vb R_n}$ and relabelling, the right-hand side becomes $\sum_{n,\mu'}\Phi_{\mu\alpha,\,\mu'\alpha}(\vb R_n)\;e^{-i\vb q \cdot \vb R_n}$. We now expand both sides in powers of $\vb q$ around $\vb q = \vb 0$:

- **Zeroth order** ($\vb q = \vb 0$): $M_\mu\,\omega_j^2(\vb 0) = \sum_{n,\mu'}\Phi_{\mu\alpha,\,\mu'\alpha}(\vb R_n) = 0$, by the equilibrium sum rule (a rigid translation produces no restoring force). Hence $\omega_j(\vb 0) = 0$.

- **First order**: both sides vanish identically: the left-hand side because $\omega_j(\vb 0) = 0$, and the right-hand side because of the additional symmetry $\Phi(\vb R) = \Phi(-\vb R)$.

- **Second order**: the left-hand side gives $M_\mu\,\bigl|\vb\nabla_{\vb q}\,\omega_j(\vb q)\bigr|_{\vb q = \vb 0}^2$, while the right-hand side is generically non-zero. We conclude $\omega_j^2(\vb q) \sim |\vb q|^2$, i.e.

$$
\begin{align}
\boxed{
\omega_j(\vb q) \;\propto\; |\vb q| \quad \text{as } \vb q \to \vb 0
\qquad (d \text{ branches})
} \tag{3.36}
\end{align}
$$

These $d$ branches are called **acoustic branches**; their slopes at the origin define the **sound velocities** $v_j = \lim_{q\to 0}\omega_j(\vb q)/q$. Physically, they correspond to long-wavelength oscillations in which all atoms within a unit cell move in phase, precisely the regime of classical sound waves. The remaining $d\,(N_{\text{at}} - 1)$ branches have finite frequencies $\omega_j(\vb 0) > 0$; they are called **optical branches** because different atoms within the unit cell oscillate *against* each other, producing oscillating electric dipole moments that can couple to electromagnetic radiation. In a crystal with one atom per unit cell ($N_{\text{at}} = 1$) there are no optical branches, only $d$ acoustic ones. The acoustic modes are further classified as **longitudinal** (LA, displacement $\parallel\,\vb q$) or **transverse** (TA, displacement $\perp\,\vb q$); in 3D there is one LA and two TA branches.

{{< fig src="fig3-3.svg" width="260" alt="Three acoustic branches rising linearly from zero with different slopes and flattening at larger q" caption=`**Figure 3.3:** Schematic acoustic phonon dispersion in three dimensions for a crystal with one atom per unit cell ($N_{\text{at}} = 1$). The three branches (1 longitudinal, 2 transverse) all vanish linearly as $\vb q \to \vb 0$; their slopes at the origin are the sound velocities.` >}}
