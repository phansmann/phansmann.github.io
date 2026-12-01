---
title: "Phonon Spectra of the Simple Cubic Lattice II: off-site force constants and dispersion"
section: "3.5"
description: "The off-site force constants, the acoustic sum rule, the dynamic matrix in reciprocal space, and the longitudinal and transverse branches along the Γ-X direction."
minutes: 20
weight: 80
---
## 3.5.1 Setup: simple cubic lattice with nearest- and next-nearest-neighbour coupling (continued)

### Step 2: Force-constant matrix (continued)

This part continues [Step 2 of part I](../07-simple-cubic-force-constants/), which derived the bond rule, Eq. (3.64), and the on-site element, Eq. (3.67).

**(d) Off-site elements ($\vb R \neq \vb 0$).**

Reading the bond rule (3.64) the other way around: a bond with bond vector $\vb\Delta$ contributes to $\Phi_{\alpha\beta}(\vb R)$ *only* when $\vb R = \pm\vb\Delta$, and contributes nothing for any other $\vb R$. Therefore $\Phi_{\alpha\beta}(\vb R)$ is non-zero only when $\vb R$ equals one of the 18 bond directions emanating from the reference site (6 nn + 12 nnn). In the simple cubic model these 18 directions are all distinct, so for any such non-zero $\vb R$ *exactly one* bond contributes: the bond whose $\vb\Delta$ equals $\vb R$.

*Reading off the value.*
For that one contributing bond, the unit direction is simply $\hat{\vb\nu} = \vb R/|\vb R|$ (since $\vb\Delta = \vb R$), and (3.64) gives

$$
\begin{align}
\Phi_{\alpha\beta}(\vb R) \;=\; -\,k\,\frac{R_\alpha\,R_\beta}{|\vb R|^2},
\qquad
k \;=\; \begin{cases} k_1 & \text{if }|\vb R| = a, \\[2pt] k_2 & \text{if }|\vb R| = \sqrt{2}\,a. \end{cases} \tag{3.68}
\end{align}
$$

The components $\nu_\alpha = R_\alpha/|\vb R|$ are now scalars derived from the specific $\vb R$ at hand, not a generic function of $\vb R$.

*Three representative shells.*

- **nn**, $\vb R = (a,0,0)$: $\hat{\vb\nu} = \hat e_x$, so $(\nu_x,\nu_y,\nu_z) = (1,0,0)$.\
  $\Rightarrow\;\Phi_{xx}(a,0,0) = -k_1$, all other components zero.

- **nnn**, $\vb R = (a,a,0)$: $\hat{\vb\nu} = (1,1,0)/\sqrt 2$, so $(\nu_x,\nu_y,\nu_z) = (1/\sqrt 2,1/\sqrt 2,0)$.\
  $\Rightarrow\;\Phi_{xx}(a,a,0) = \Phi_{yy}(a,a,0) = -\tfrac{k_2}{2}$, $\Phi_{xy}(a,a,0) = -\tfrac{k_2}{2}$, $\Phi_{zz}=0$.

- **nnn**, $\vb R = (a,-a,0)$: $\hat{\vb\nu} = (1,-1,0)/\sqrt 2$ (only the sign of $\nu_y$ changes).\
  $\Rightarrow\;\Phi_{xx} = \Phi_{yy} = -\tfrac{k_2}{2}$ unchanged, but $\Phi_{xy}(a,-a,0) = +\tfrac{k_2}{2}$ (sign flip).

Collecting these and using cubic symmetry ($x \leftrightarrow y \leftrightarrow z$ and $\Phi_{\alpha\beta}(\vb R) = \Phi_{\beta\alpha}(-\vb R)$), the complete list of non-zero force constants reads:

$$
\begin{alignat}{3}
&\text{diagonal:} &\quad \Phi_{xx}(\vb 0) &\;=\; 2k_1 + 4k_2 , &\qquad
\Phi_{xx}(a,0,0) &\;=\; -k_1 , \notag \\
& & & &\qquad
\Phi_{xx}(a,a,0) &\;=\; -\tfrac{k_2}{2} , \tag{3.69} \\[4pt]
&\text{off-diagonal:} &\quad \Phi_{xy}(\vb 0) &\;=\; 0 , &\qquad
\Phi_{xy}(a,0,0) &\;=\; 0 , \notag \\
& & & &\qquad
\Phi_{xy}(a,\pm a,0) &\;=\; \mp\,\tfrac{k_2}{2} . \tag{3.70}
\end{alignat}
$$

**Consistency: acoustic (equilibrium) sum rule.**
A useful end-check is $\sum_{\vb R}\Phi_{\alpha\beta}(\vb R) = 0$ (rigid translation costs no energy). Taking $\alpha=\beta=x$:

$$
\begin{align*}
\sum_{\vb R}\Phi_{xx}(\vb R)
\;=\;\underbrace{(2k_1 + 4k_2)}_{\vb R=\vb 0}
\;+\;\underbrace{2\,(-k_1)}_{\vb R=(\pm a,0,0)}
\;+\;\underbrace{8\cdot\bigl(-\tfrac{k_2}{2}\bigr)}_{\substack{\text{8 nnn vectors}\\\text{with }\nu_x\ne 0}}
\;=\; 0 \;\;\checkmark
\end{align*}
$$

The vanishing is non-trivial: it requires the $+k\,\nu_\alpha\nu_\beta$ self-term of every bond to be exactly cancelled by its $-k\,\nu_\alpha\nu_\beta$ coupling term, which is precisely the structure of (3.64).

### Step 3: Dynamic matrix in reciprocal space

Fourier-transforming (Eq. (3.22) with $N_{\text{at}} = 1$, hence $D_{\alpha\beta}(\vb q) = (1/M)\sum_{\vb R}\Phi_{\alpha\beta}(\vb R)\,e^{-i\vb q \cdot \vb R}$), we obtain the $3 \times 3$ dynamic matrix:

$$
\begin{align}
D_{xx}(\vb q) \;&=\; \frac{1}{M}\Bigl(2k_1\bigl(1 - \cos q_x a\bigr) + 2k_2\bigl(2 - \cos q_x a\,\cos q_y a - \cos q_x a\,\cos q_z a\bigr)\Bigr) , \tag{3.71} \\[4pt]
D_{xy}(\vb q) \;&=\; \frac{2k_2}{M}\;\sin q_x a\;\sin q_y a , \tag{3.72}
\end{align}
$$

with $D_{yy}$, $D_{zz}$, $D_{xz}$, $D_{yz}$ following by cyclic permutation of $(x,y,z)$.

### Step 4: Diagonalisation along $\Gamma \to X$

In general the diagonalisation of $D_{\alpha\beta}(\vb q)$ must be done numerically. However, along the high-symmetry direction $\vb q = (q_x,0,0)$ (from $\Gamma = (0,0,0)$ to $X = (\pi/a,0,0)$) the off-diagonal elements vanish and the matrix is already diagonal:

$$
\begin{align}
\omega_L^2(\vb q) \;&=\; D_{xx} \;=\; \frac{2k_1 + 4k_2}{M}\;\bigl(1 - \cos q_x a\bigr)
\qquad &&\text{(longitudinal, }1{\times}\text{)} , \tag{3.73} \\[4pt]
\omega_T^2(\vb q) \;&=\; D_{yy} = D_{zz} \;=\; \frac{2k_2}{M}\;\bigl(1 - \cos q_x a\bigr)
\qquad &&\text{(transverse, }2{\times}\text{ degenerate)} . \tag{3.74}
\end{align}
$$

Using $1 - \cos\theta = 2\sin^2(\theta/2)$, both branches take the familiar monatomic-chain form $\omega \propto |\!\sin(q_x a/2)|$, linear near $\Gamma$ and reaching maxima $\omega_L^{\max} = \sqrt{2(2k_1 + 4k_2)/M}$ and $\omega_T^{\max} = 2\sqrt{k_2/M}$ at the zone boundary $X$. Note that the transverse modes along this direction depend *only* on $k_2$: the nearest-neighbour springs along the cubic axes are purely longitudinal and cannot transmit shear. This is a general property of **central-force models** on cubic lattices: the off-axis (NNN) coupling is essential for shear rigidity.

{{< fig src="fig3-7.svg" width="560" alt="Longitudinal branch in blue above the doubly degenerate transverse branch in red, both rising from Gamma and flattening at X" caption=`**Figure 3.7:** Phonon dispersion of the simple cubic lattice with nearest-neighbour ($k_1$) and next-nearest-neighbour ($k_2$) coupling along the $\Gamma$-$X$ direction. The longitudinal branch $\omega_L$ (blue) involves both $k_1$ and $k_2$; the two transverse branches $\omega_T$ (red) are degenerate and depend only on $k_2$ (the NNN coupling provides the shear rigidity). Both are of the form $|\!\sin(q_x a/2)|$.` >}}

Along a general direction in the Brillouin zone, all three branches are non-degenerate and must be obtained numerically.
