---
title: "Born-von Kármán Boundary Conditions"
section: "3.2"
description: "Periodic boundary conditions that close the crystal onto itself, the discrete set of allowed wavevectors, and Fourier transforms on the lattice with their thermodynamic limit."
minutes: 15
weight: 30
---
The eigenvalue problem (3.9) depends on the wavevector $\vb q$, but so far $\vb q$ can be any vector in reciprocal space. To obtain a *discrete* set of allowed $\vb q$-values (as required for a finite crystal), we impose **periodic** (cyclic) **boundary conditions**, known as **Born-von Kármán boundary conditions**. They are important not only for lattice vibrations but also for the treatment of electrons in the [next chapter](../../04-noninteracting-electrons/).

## 3.2.1 The idea: closing the lattice onto itself

The physical idea is to eliminate surface effects by demanding that any physical quantity is periodic with the **system size** $L_\alpha = N_\alpha\,a_\alpha$ in each direction $\alpha \in \{x,y,z\}$:

$$
\begin{align}
f(\ldots,\;x_\alpha + L_\alpha,\;\ldots) \;=\; f(\ldots,\;x_\alpha,\;\ldots) . \tag{3.14}
\end{align}
$$

For a lattice with $N_\alpha$ unit cells along the $\alpha$-th primitive lattice vector $\vb a_\alpha$, this means $L_\alpha = N_\alpha\,a_\alpha$, so that the crystal is effectively “wrapped around” onto itself:

- in 1D: a chain of $N$ atoms becomes a *ring*;

- in 2D: the lattice becomes a *torus* (opposite edges identified);

- in 3D: a three-torus (impossible to visualise, but mathematically straightforward).

{{< fig src="fig3-3.svg" width="620" alt="A ring of eight atoms labelled 1D, a torus labelled 2D, and a question mark labelled 3-torus for 3D" caption=`**Figure 3.3:** Born-von Kármán boundary conditions in different dimensions. In 1D the chain wraps into a ring; in 2D the lattice closes onto a torus (opposite edges identified). In 3D the boundary condition defines a three-torus, which cannot be embedded in three-dimensional space.` >}}

## 3.2.2 Allowed wavevectors

Applying the periodicity condition (3.14) to the plane-wave ansatz $e^{i\vb q \cdot \vb R_n}$ requires

$$
\begin{align}
e^{i\vb q \cdot N_\alpha\,\vb a_\alpha} \;=\; 1
\qquad \Longrightarrow \qquad
\vb q \cdot \vb a_\alpha \;=\; \frac{2\pi\,n_\alpha}{N_\alpha} ,
\quad n_\alpha \in \mathbb{Z} . \tag{3.15}
\end{align}
$$

Expressing $\vb q$ in terms of the reciprocal lattice vectors $\vb b_\alpha$ (defined by $\vb a_i \cdot \vb b_j = 2\pi\,\delta_{ij}$), we obtain the **allowed wavevectors**:

$$
\begin{align}
\vb q \;=\; \sum_{\alpha=1}^{3} \frac{n_\alpha}{N_\alpha}\;\vb b_\alpha ,
\qquad n_\alpha = 0,1,\ldots,N_\alpha - 1 . \tag{3.16}
\end{align}
$$

There are exactly $N = N_1 \cdot N_2 \cdot N_3$ distinct $\vb q$-values, all lying within the first Brillouin zone. Combined with $d \cdot N_{\text{at}}$ branches from the eigenvalue problem (3.9), this gives a total of $d \cdot N_{\text{at}} \cdot N = d \cdot N_{\text{total}}$ normal modes, precisely the number of mechanical degrees of freedom in the system, as expected.

## 3.2.3 Discrete Fourier transforms on the lattice

The set of $N$ allowed wavevectors defines a natural **Fourier transform pair** for functions on the finite lattice. For any lattice function $f(\vb R_n)$ we define the Fourier transform and its inverse by

$$
\begin{align}
f(\vb q) \;=\; \sum_{n=1}^{N} f(\vb R_n)\;e^{-i\vb q \cdot \vb R_n} ,
\qquad
f(\vb R_n) \;=\; \frac{1}{N}\sum_{\vb q} f(\vb q)\;e^{i\vb q \cdot \vb R_n} , \tag{3.17}
\end{align}
$$

where the sum over $\vb q$ runs over the $N$ allowed values in the first Brillouin zone. The key identity underlying this pair is the **discrete orthogonality relation**

$$
\begin{align}
\frac{1}{N}\sum_{\vb q} e^{i\vb q \cdot (\vb R_n - \vb R_m)} \;=\; \delta_{nm} , \tag{3.18}
\end{align}
$$

which is readily verified from the explicit form (3.16) of the allowed wavevectors using the geometric-series identity $\sum_{k=0}^{M-1}e^{2\pi i k \ell/M} = M\,\delta_{\ell,0}$ for integer $\ell$.

In the **thermodynamic limit** $N \to \infty$ (crystal volume $V = N\,V_{\text{cell}} \to \infty$ at fixed lattice constant), the discrete set of allowed wavevectors fills the first Brillouin zone densely. The sum over $\vb q$ turns into an integral according to the replacement rule

$$
\begin{align}
\frac{1}{N}\sum_{\vb q} \;\longrightarrow\; \frac{V_{\text{cell}}}{(2\pi)^d}\int_{\text{1.BZ}} \mathrm{d}^d q \;=\; \frac{1}{V_{\text{BZ}}}\int_{\text{1.BZ}} \mathrm{d}^d q , \tag{3.19}
\end{align}
$$

where $V_{\text{BZ}} = (2\pi)^d / V_{\text{cell}}$ is the volume of the first Brillouin zone. Conversely, the Kronecker delta of two allowed wavevectors becomes a delta function: $\delta_{\vb q\vb q'} \to ((2\pi)^d / V)\;\delta(\vb q - \vb q')$. Eqs. (3.17) to (3.19) are the lattice analogues of the continuous Fourier transform and will be used throughout the remainder of these notes, both for phonons and for electrons.
