---
title: "Harmonic Lattice Dynamics II: plane waves and phonon branches"
section: "3.1"
description: "Normal modes as plane waves, the dynamical matrix, the dispersion relation, and the acoustic and optical branches from the small-q expansion."
minutes: 20
weight: 20
---
## 3.1.5 Normal modes as plane waves

A convolution is diagonalised by plane waves. Put differently, the translations by lattice vectors commute with the right-hand side of [Eq. (3.6)](../01-harmonic-lattice-dynamics/), so the normal modes can be chosen such that a shift by $\vb R$ only multiplies them by a phase $e^{i\vb q\cdot\vb R}$ (the same argument gives the Bloch theorem in [Chapter 4](../../04-noninteracting-electrons/)). We therefore insert, in one step, a mode that oscillates harmonically in time and as a plane wave from cell to cell, with an amplitude scaled by the mass:

$$
\begin{align}
\vb u_{n\mu}(t) \;=\; \frac{1}{\sqrt{M_\mu}}\;\vb e_\mu\;e^{i(\vb q \cdot \vb R_n - \omega t)} . \tag{3.7}
\end{align}
$$

On the right-hand side of (3.6) we write $e^{i\vb q\cdot\vb R_{n'}} = e^{i\vb q\cdot\vb R_n}\,e^{-i\vb q\cdot(\vb R_n - \vb R_{n'})}$, and $\vb R_n - \vb R_{n'}$ runs over all lattice vectors when $n'$ does. After division by $\sqrt{M_\mu}\,e^{i(\vb q\cdot\vb R_n - \omega t)}$ the cell index has disappeared:

$$
\begin{align}
\omega^2\,e_{\mu\alpha} \;=\; \sum_{\mu'\alpha'} D_{\mu\alpha,\,\mu'\alpha'}(\vb q)\; e_{\mu'\alpha'} ,
\qquad
D_{\mu\alpha,\,\mu'\alpha'}(\vb q) \;:=\; \frac{1}{\sqrt{M_\mu M_{\mu'}}}\sum_{n} \Phi_{\mu\alpha,\,\mu'\alpha'}(\vb R_n)\;e^{-i\vb q \cdot \vb R_n} . \tag{3.8}
\end{align}
$$

The $d N_{\text{at}} \times d N_{\text{at}}$ matrix $D(\vb q)$ is the **dynamical matrix**. By the symmetry of the force constants it is Hermitian, and at a stable equilibrium it is positive semi-definite. For every $\vb q$ we are left with the eigenvalue problem

$$
\begin{align}
\boxed{
\omega^2\,\vb e \;=\; D(\vb q)\,\vb e
} \tag{3.9}
\end{align}
$$

## 3.1.6 Eigenvalues and eigenvectors: the dispersion relation

For each $\vb q$, Eq. (3.9) has $d \cdot N_{\text{at}}$ real eigenvalues $\omega_j^2(\vb q) \geq 0$, $j \in \{1,\ldots,d\cdot N_{\text{at}}\}$. As functions of $\vb q$ they form the branches of the **dispersion relation**. The eigenvector $\vb e^{(j)}(\vb q)$, normalised to $\sum_\mu \abs{\vb e^{(j)}_\mu(\vb q)}^2 = 1$, consists of $d$-dimensional vectors $\vb e_\mu^{(j)}(\vb q)$ that give the direction in which atom $\mu$ moves (the **polarisation**). Each pair $(\vb q, j)$ is a **normal mode**:

$$
\begin{align}
\boxed{
\vb u_{n\mu}^{(j)}(\vb q,t) \;=\; \frac{1}{\sqrt{M_\mu}}\;\vb e_\mu^{(j)}(\vb q)\;e^{i(\vb q \cdot \vb R_n\;-\;\omega_j(\vb q)\,t)}
} \tag{3.10}
\end{align}
$$

Since (3.6) is linear, every motion of the harmonic crystal is a superposition of normal modes. [Section 3.3.1](../04-quantisation-phonons/) makes this explicit.

## 3.1.7 Acoustic and optical branches

Since $D(\vb q)$ is a Fourier sum over lattice vectors (Eq. (3.8)), it is periodic in reciprocal space, and so are its eigenvalues:

$$
\begin{align}
\omega_j(\vb q) \;=\; \omega_j(\vb q + \vb G) . \tag{3.11}
\end{align}
$$

It therefore suffices to plot the dispersion in the first Brillouin zone. The behaviour at small $\vb q$ follows from the equilibrium sum rule. At $\vb q = \vb 0$ the $d$ vectors $w^{(\beta)}_{\mu\alpha} = \sqrt{M_\mu}\,\delta_{\alpha\beta}$ ($\beta = 1,\ldots,d$) are eigenvectors of $D(\vb 0)$ with eigenvalue zero,

$$
\begin{align}
\sum_{\mu'\alpha'} D_{\mu\alpha,\,\mu'\alpha'}(\vb 0)\,\sqrt{M_{\mu'}}\,\delta_{\alpha'\beta}
\;=\; \frac{1}{\sqrt{M_\mu}}\sum_{n\mu'}\Phi_{\mu\alpha,\,\mu'\beta}(\vb R_n) \;=\; 0 . \tag{3.12}
\end{align}
$$

They describe rigid translations of the whole crystal along $\beta$, which cost no energy. For small $\vb q$ we expand $D(\vb q)$ around $\vb q = \vb 0$ and treat the terms linear and quadratic in $\vb q$ in degenerate perturbation theory for these $d$ zero modes. The linear term changes sign under $\vb q \to -\vb q$, and so do the first-order shifts of $\omega_j^2$ that it produces. At a stable equilibrium, however, $\omega_j^2(\vb q) \geq 0$ for all $\vb q$, so these shifts vanish and the $d$ branches start at second order, $\omega_j^2(\vb q) \propto q^2$:

$$
\begin{align}
\boxed{
\omega_j(\vb q) \;\propto\; |\vb q| \quad \text{as } \vb q \to \vb 0
\qquad (d \text{ branches})
} \tag{3.13}
\end{align}
$$

These $d$ branches are called **acoustic branches**. Their slopes at the origin define the **sound velocities** $v_j = \lim_{q\to 0}\omega_j(\vb q)/q$. Physically, they correspond to long-wavelength oscillations in which all atoms within a unit cell move in phase, which is the regime of classical sound waves. The remaining $d\,(N_{\text{at}} - 1)$ branches have finite frequencies $\omega_j(\vb 0) > 0$. They are called **optical branches** because different atoms within the unit cell oscillate *against* each other, producing oscillating electric dipole moments that can couple to electromagnetic radiation. In a crystal with one atom per unit cell ($N_{\text{at}} = 1$) there are no optical branches, only $d$ acoustic ones. The acoustic modes are further classified as **longitudinal** (LA, displacement $\parallel\,\vb q$) or **transverse** (TA, displacement $\perp\,\vb q$). In 3D there is one LA and two TA branches.

{{< fig src="fig3-2.svg" width="260" alt="Three acoustic branches rising linearly from zero with different slopes and flattening at larger q" caption=`**Figure 3.2:** Schematic acoustic phonon dispersion in three dimensions for a crystal with one atom per unit cell ($N_{\text{at}} = 1$). The three branches (1 longitudinal, 2 transverse) all vanish linearly as $\vb q \to \vb 0$; their slopes at the origin are the sound velocities.` >}}
