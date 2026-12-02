---
title: "Phonon Spectra: Face-Centred Cubic Lattice"
section: "3.4"
description: "The fcc lattice with nearest-neighbour central springs: the harmonic bond potential, the bond rule for the force constants, the dynamical matrix in reciprocal space, and the longitudinal and transverse branches along the Γ-X direction."
minutes: 25
weight: 50
---
In [Section 3.1](../01-harmonic-lattice-dynamics/) we reduced the lattice dynamics to the eigenvalue problem of the $dN_{\text{at}} \times dN_{\text{at}}$ matrix $D(\vb q)$. We now set up $D(\vb q)$ for a concrete model and compute its eigenvalues. Our example is the face-centred cubic (fcc) lattice, the structure of many simple metals (e.g. Cu, Al, Ag, Ni, Pb), with one atom per unit cell.

## 3.4.1 Setup: fcc lattice with nearest-neighbour springs

Consider an fcc lattice ($N_{\text{at}} = 1$) with conventional cubic lattice constant $a$ and atomic mass $M$. Each atom has 12 **nearest neighbours** at the bond vectors

$$
\begin{align}
\vb\Delta \;\in\; \tfrac{a}{2}\bigl\{(\pm1,\pm1,0),\,(\pm1,0,\pm1),\,(0,\pm1,\pm1)\bigr\} ,
\qquad |\vb\Delta| = \frac{a}{\sqrt2} , \tag{3.29}
\end{align}
$$

and we connect every pair of nearest neighbours by a spring of stiffness $k$ (Fig. 3.4). This **central-force model** has a single parameter.

{{< fig src="fig3-4.webp" width="380" alt="Perspective drawing of a cube with grey atoms at the eight corners and red atoms at the six face centres. Two blue coil springs labelled k join the corner atom at the origin to the centre of the bottom face and to the centre of the front face. An arrow along the bottom front edge is labelled a, and small x, y, z axes are drawn beside the cube." caption=`**Figure 3.4:** Conventional cubic cell of the fcc lattice with corner atoms (grey) and face-centred atoms (red). Each site is coupled to its 12 nearest neighbours at distance $a/\sqrt2$ by springs of stiffness $k$. Two of the bonds of the corner site at the origin are shown in blue. All other bonds follow by the cubic point-group symmetries.` >}}

### Step 1: Harmonic potential

For a pair of atoms $l,m$ connected by a spring of stiffness $k$, the harmonic potential reads

$$
\begin{align}
V_{l,m} \;=\; \frac{k}{2}\Bigl(\bigl|\vb R_l + \vb u_l - (\vb R_m + \vb u_m)\bigr| - \bigl|\vb R_l - \vb R_m\bigr|\Bigr)^2 . \tag{3.30}
\end{align}
$$

Expanding to leading (harmonic) order in the displacements, only the component of $\vb u_l - \vb u_m$ along the bond direction $\hat{\vb\nu} = (\vb R_l - \vb R_m)/|\vb R_l - \vb R_m|$ survives:

$$
\begin{align}
V_{l,m} \;\approx\; \frac{k}{2}\Bigl(\hat{\vb\nu} \cdot (\vb u_l - \vb u_m)\Bigr)^2 . \tag{3.31}
\end{align}
$$

The total potential is the sum over all nearest-neighbour pairs,

$$
\begin{align}
V \;=\; \frac{k}{4}\sum_{\vb R}\sum_{\vb\Delta}\Bigl(\hat{\vb\nu}_{\vb\Delta} \cdot (\vb u_{\vb R + \vb\Delta} - \vb u_{\vb R})\Bigr)^2 ,
\qquad \hat{\vb\nu}_{\vb\Delta} = \frac{\vb\Delta}{|\vb\Delta|} , \tag{3.32}
\end{align}
$$

with the prefactor $k/4$ instead of $k/2$ because the double sum over $\vb R$ and $\vb\Delta$ counts every bond twice.

### Step 2: Force-constant matrix

With $N_{\text{at}}=1$ the basis indices $\mu,\mu'$ are trivial and suppressed throughout. We extract the entries of $\Phi_{\alpha\beta}(\vb R)$ from $V$ in four small steps.

**(a) Definition.**
By construction, the harmonic potential is the bilinear form

$$
\begin{align}
V_{\text{harm}} \;=\; \frac{1}{2}\sum_{\vb R,\vb R'}\sum_{\alpha\beta}
\Phi_{\alpha\beta}(\vb R - \vb R')\,u_{\vb R,\alpha}\,u_{\vb R',\beta},
\qquad
\Phi_{\alpha\beta}(\vb R - \vb R')
\;=\; \frac{\partial^2 V}{\partial u_{\vb R,\alpha}\,\partial u_{\vb R',\beta}}\bigg|_{\vb u=0}. \tag{3.33}
\end{align}
$$

We can determine $\Phi$ by identifying the coefficient of every bilinear $u_{\vb R,\alpha}\,u_{\vb R',\beta}$ in $V$.

**(b) Single-bond contributions.**
For one bond joining sites $\vb l$ and $\vb l + \vb\Delta$ with stiffness $k$ and unit direction $\hat{\vb\nu} \equiv \vb\Delta/|\vb\Delta|$ (with Cartesian components $\nu_\alpha$), expanding (3.30) produces four bilinears:

$$
\begin{align}
V_{\text{bond}}
\;=\;\frac{k}{2}\sum_{\alpha\beta}\nu_\alpha\nu_\beta
\Bigl[
u_{\vb l,\alpha}\,u_{\vb l,\beta} +u_{\vb l+\vb\Delta,\alpha}\,u_{\vb l+\vb\Delta,\beta} -u_{\vb l,\alpha}\,u_{\vb l+\vb\Delta,\beta} -u_{\vb l+\vb\Delta,\alpha}\,u_{\vb l,\beta}
\Bigr]. \tag{3.34}
\end{align}
$$

Comparing with (3.33) gives us:

$$
\begin{align}
\boxed{
\;\Phi^{\text{bond}}_{\alpha\beta}(\vb 0)\;=\;+\,k\,\nu_\alpha\nu_\beta\quad\text{and}
\qquad
\Phi^{\text{bond}}_{\alpha\beta}(\pm\vb\Delta)\;=\;-\,k\,\nu_\alpha\nu_\beta\;
} \tag{3.35}
\end{align}
$$

The full $\Phi_{\alpha\beta}(\vb R)$ is then obtained by summing (3.35) over every bond consistent with the displacement $\vb R$.

**(c) On-site element ($\vb R = \vb 0$).**
Every bond at the reference site contributes $+k\,\nu_\alpha\nu_\beta$, so $\Phi_{\alpha\beta}(\vb 0) = k\sum_{\vb\Delta}\nu_\alpha\nu_\beta$ with the 12 unit vectors $\hat{\vb\nu} = (\pm\hat e_i \pm \hat e_j)/\sqrt2$, $i \neq j$. For $\alpha=\beta=x$ the 8 bonds with $\nu_x \neq 0$ contribute $\nu_x^2 = \tfrac12$ each. For $\alpha=x$, $\beta=y$ only the 4 bonds in the $xy$-plane have $\nu_x\nu_y \neq 0$, and their contributions $\pm\tfrac12$ cancel pairwise. With cubic symmetry,

$$
\begin{align}
\Phi_{\alpha\beta}(\vb 0) \;=\; 4k\,\delta_{\alpha\beta} . \tag{3.36}
\end{align}
$$

**(d) Off-site elements ($\vb R \neq \vb 0$).**
Reading the bond rule (3.35) the other way around, a bond contributes to $\Phi_{\alpha\beta}(\vb R)$ only for $\vb R = \pm\vb\Delta$. The 12 bond vectors are all distinct, so for each nearest-neighbour vector $\vb R$ exactly one bond contributes, with $\hat{\vb\nu} = \vb R/|\vb R|$:

$$
\begin{align}
\Phi_{\alpha\beta}(\vb R) \;&=\; -\,k\,\frac{R_\alpha\,R_\beta}{|\vb R|^2} , \tag{3.37} \\
&\text{e.g.}\quad
\Phi_{xx}\bigl(\tfrac a2,\tfrac a2,0\bigr) = \Phi_{xy}\bigl(\tfrac a2,\tfrac a2,0\bigr) = -\tfrac{k}{2} ,
\quad
\Phi_{xy}\bigl(\tfrac a2,-\tfrac a2,0\bigr) = +\tfrac{k}{2} , \notag
\end{align}
$$

and $\Phi_{\alpha\beta}(\vb R) = 0$ for all other $\vb R \neq \vb 0$.

**Consistency: acoustic (equilibrium) sum rule.**
A useful end-check is $\sum_{\vb R}\Phi_{\alpha\beta}(\vb R) = 0$ (rigid translation costs no energy). For $\alpha=\beta=x$ the on-site term $4k$ is cancelled by the 8 neighbours with $\nu_x \neq 0$, which contribute $8\cdot(-k/2)$. The vanishing is non-trivial: it requires the $+k\,\nu_\alpha\nu_\beta$ self-term of every bond to be exactly cancelled by its $-k\,\nu_\alpha\nu_\beta$ coupling term, which is precisely the structure of (3.35).

### Step 3: Dynamical matrix in reciprocal space

Fourier-transforming (Eq. (3.8) with $N_{\text{at}} = 1$, hence $D_{\alpha\beta}(\vb q) = (1/M)\sum_{\vb R}\Phi_{\alpha\beta}(\vb R)\,e^{-i\vb q \cdot \vb R}$) and combining the bonds $\pm\vb\Delta$ in pairs, we obtain the $3 \times 3$ dynamical matrix

$$
\begin{align}
D_{xx}(\vb q) \;&=\; \frac{2k}{M}\Bigl(2 - \cos\tfrac{q_x a}{2}\,\cos\tfrac{q_y a}{2} - \cos\tfrac{q_x a}{2}\,\cos\tfrac{q_z a}{2}\Bigr) , \tag{3.38} \\[4pt]
D_{xy}(\vb q) \;&=\; \frac{2k}{M}\;\sin\tfrac{q_x a}{2}\;\sin\tfrac{q_y a}{2} , \tag{3.39}
\end{align}
$$

with the other elements following by cyclic permutation of $(x,y,z)$.

### Step 4: Diagonalisation along $\Gamma \to X$

Along $\vb q = (q,0,0)$, from $\Gamma$ to the zone-boundary point $X = (2\pi/a)(1,0,0)$, the off-diagonal elements vanish and the matrix is already diagonal:

$$
\begin{align}
\omega_L^2(q) \;&=\; D_{xx} \;=\; \frac{8k}{M}\,\sin^2\frac{qa}{4}
\qquad &&\text{(longitudinal, }1{\times}\text{)} , \tag{3.40} \\[4pt]
\omega_T^2(q) \;&=\; D_{yy} = D_{zz} \;=\; \frac{4k}{M}\,\sin^2\frac{qa}{4}
\qquad &&\text{(transverse, }2{\times}\text{ degenerate)} . \tag{3.41}
\end{align}
$$

Both branches have the monatomic-chain form $\omega \propto |\!\sin(qa/4)|$, linear near $\Gamma$, with maxima $\omega_L^{\max} = \sqrt{8k/M}$ and $\omega_T^{\max} = 2\sqrt{k/M}$ at $X$ and the fixed ratio $\omega_L/\omega_T = \sqrt2$. The transverse branches are finite because the fcc bonds are not parallel to the cubic axes. In a simple cubic lattice, nearest-neighbour springs along the axes give $\omega_T = 0$ along $\Gamma X$, and a central-force model there needs further neighbours for **shear rigidity**.

{{< fig src="fig3-5.svg" width="560" alt="Frequency against qa/2 from Gamma at 0 to X at pi. A blue longitudinal curve rises from zero to the dashed level square root of 8k/M at X, and a red curve for the two transverse branches rises to the lower dashed level 2 times the square root of k/M." caption=`**Figure 3.5:** Phonon dispersion of the fcc lattice with nearest-neighbour central springs $k$ along the $\Gamma$-$X$ direction. The longitudinal branch $\omega_L$ (blue) and the two degenerate transverse branches $\omega_T$ (red) both have the form $|\!\sin(qa/4)|$, with $\omega_L/\omega_T = \sqrt2$.` >}}

Along a general direction the three branches are non-degenerate and are obtained by diagonalising $D(\vb q)$ numerically.
