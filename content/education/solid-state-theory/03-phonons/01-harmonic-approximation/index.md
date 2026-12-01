---
title: "Harmonic Approximation, Dynamic Matrix, and Normal Coordinates"
section: "3.1"
description: "The nuclear Hamiltonian, its expansion to second order in the displacements, the dynamic matrix, normal coordinates, and the canonical quantisation that turns the normal modes into phonons."
minutes: 20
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

## 3.1.3 Mass-rescaled coordinates and the dynamic matrix

It is convenient to absorb the masses into the coordinates. Define the **mass-rescaled displacements and momenta**:

$$
\begin{align}
\tilde u_{l,\alpha} \;=\; \sqrt{M_l}\; u_{l,\alpha} ,
\qquad
\tilde P_{l,\alpha} \;=\; \frac{1}{\sqrt{M_l}}\; P_{l,\alpha} . \tag{3.4}
\end{align}
$$

In these variables the Hamiltonian in the harmonic approximation takes the compact form

$$
\begin{align}
H_h \;=\; \frac{1}{2}\bigl(\tilde{\vb P}^{\mathsf{T}}\tilde{\vb P} \;+\; \tilde{\vb u}^{\mathsf{T}}\,\underline{D}\;\tilde{\vb u}\bigr) , \tag{3.5}
\end{align}
$$

where $\tilde{\vb u} = (\tilde u_{1,x},\ldots,\tilde u_{N,z})^{\mathsf{T}}$ and $\tilde{\vb P} = (\tilde P_{1,x},\ldots,\tilde P_{N,z})^{\mathsf{T}}$ are $dN$-dimensional column vectors, and

$$
\begin{align}
\boxed{
D_{l\alpha,\,m\beta} \;=\; \frac{1}{\sqrt{M_l\,M_m}}\;\Phi_{l\alpha,\,m\beta}
} \tag{3.6}
\end{align}
$$

is the **dynamic matrix**. It inherits the symmetry and positive semi-definiteness from $\Phi$, and can therefore be diagonalised.

## 3.1.4 Diagonalisation and normal coordinates

Since $\underline{D}$ is real, symmetric, and positive semi-definite, there exists a unitary (in fact orthogonal) matrix $\underline{C}$ such that

$$
\begin{align}
\underline{\Omega} \;:=\; \underline{C}\,\underline{D}\,\underline{C}^{\dagger}
\;=\; \operatorname{diag}\bigl(\omega_1^2,\;\omega_2^2,\;\ldots,\;\omega_{dN}^2\bigr) ,
\qquad \underline{C}^{\dagger}\underline{C} \;=\; \id . \tag{3.7}
\end{align}
$$

We introduce the **normal coordinates** and their conjugate momenta via the same rotation:

$$
\begin{align}
\bar{\vb P} \;:=\; \underline{C}\,\tilde{\vb P} ,
\qquad
\bar{\vb u} \;:=\; \underline{C}\,\tilde{\vb u} . \tag{3.8}
\end{align}
$$

Because $\underline{C}$ is unitary, the kinetic-energy term $\tilde{\vb P}^{\mathsf{T}}\tilde{\vb P}$ transforms into $\bar{\vb P}^{\mathsf{T}}\bar{\vb P}$, and the potential-energy term diagonalises. The result is

$$
\begin{align}
\boxed{
H_h \;=\; \frac{1}{2}\bigl(\bar{\vb P}^{\mathsf{T}}\bar{\vb P} \;+\; \bar{\vb u}^{\mathsf{T}}\,\underline{\Omega}\;\bar{\vb u}\bigr)
\;=\; \frac{1}{2}\sum_{j=1}^{dN}\bigl(\bar P_j^2 \;+\; \omega_j^2\,\bar u_j^2\bigr)
} \tag{3.9}
\end{align}
$$

This is a sum of $dN$ **decoupled harmonic oscillators**. This decoupling is purely algebraic and works identically in classical and quantum mechanics. The rows of $\underline{C}$ (the eigenvectors of $\underline{D}$) are the **normal modes**, the $\bar u_j$ are the **normal coordinates**, and the $\omega_j$ are the **normal-mode frequencies**.

## 3.1.5 Quantisation: from classical oscillators to phonons

Equation (3.9) is a classical Hamiltonian of the standard form $H = \tfrac{1}{2}(\vb P^2 + \vb u^{\mathsf{T}}\underline{\Omega}\,\vb u)$, with conjugate pairs $(\bar u_j,\,\bar P_j)$. Their status as canonically conjugate variables is expressed by the **Poisson bracket**

$$
\begin{align}
\{\bar u_i,\,\bar P_j\} \;=\; \delta_{ij} . \tag{3.10}
\end{align}
$$

The **canonical quantisation** prescription consists of promoting these phase-space variables to operators and replacing every Poisson bracket by $-\tfrac{i}{\hbar}$ times a commutator:

$$
\begin{align}
\{\bar u_i,\,\bar P_j\} = \delta_{ij}
\quad\longrightarrow\quad
[\hat{\bar u}_i,\,\hat{\bar P}_j] \;=\; i\hbar\,\delta_{ij} ,
\qquad (i,j = 1,\ldots,dN). \tag{3.11}
\end{align}
$$

This is the step that *determines* the quantum theory: the Poisson bracket identifies $\bar u_j$ and $\bar P_j$ as the correct canonical pair, and the replacement rule fixes their commutator. Any other algebraic structure built on top (in particular the ladder operators below) inherits its properties from this commutator alone.

As in any quantum harmonic oscillator, we define the **ladder operators**

$$
\begin{align}
b_j \;=\; \sqrt{\frac{\omega_j}{2\hbar}}\;\bar u_j \;+\; i\,\sqrt{\frac{1}{2\hbar\omega_j}}\;\bar P_j ,
\qquad
b_j^{\dagger} \;=\; \sqrt{\frac{\omega_j}{2\hbar}}\;\bar u_j \;-\; i\,\sqrt{\frac{1}{2\hbar\omega_j}}\;\bar P_j , \tag{3.12}
\end{align}
$$

which satisfy the bosonic commutation relations

$$
\begin{align}
[b_i,\,b_j^{\dagger}] \;=\; \delta_{ij} ,
\qquad [b_i,\,b_j] \;=\; [b_i^{\dagger},\,b_j^{\dagger}] \;=\; 0 . \tag{3.13}
\end{align}
$$

Substituting (3.12) into (3.9) yields the **second-quantised form** of the harmonic Hamiltonian:

$$
\begin{align}
\boxed{
H_h \;=\; \sum_{j=1}^{dN} \hbar\omega_j\!\left(b_j^{\dagger} b_j + \tfrac{1}{2}\right)
} \tag{3.14}
\end{align}
$$

The excitations created by $b_j^{\dagger}$ are called **phonons**. They are *quasiparticles*: quantised collective excitations of the lattice vibrations, each carrying energy $\hbar\omega_j$.

Up to this point, everything should be a review of what was covered in classical and quantum mechanics courses: we have not yet used any property specific to a crystal lattice. In particular, we have not exploited the **discrete translational invariance** of a periodic arrangement of atoms. We do so next.
