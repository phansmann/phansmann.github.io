---
title: "Phonon Spectra of the Simple Cubic Lattice I: setup and on-site force constants"
section: "3.5"
description: "The simple cubic lattice with nearest- and next-nearest-neighbour springs, the harmonic bond potential, the bond rule for the force constants and the on-site element."
minutes: 25
weight: 70
---
The Debye and Einstein models are useful for analytic estimates and as approximations in models involving electron-phonon coupling. However, it is not too difficult to improve upon their simplistic dispersion relations by working out a concrete lattice model. We illustrate the procedure for the simplest three-dimensional case.

## 3.5.1 Setup: simple cubic lattice with nearest- and next-nearest-neighbour coupling

Consider a simple cubic lattice ($N_{\text{at}} = 1$) with lattice constant $a$ and atomic mass $M$. We include harmonic interactions to **nearest neighbours** (spring constant $k_1$, 6 neighbours at distance $a$) and **next-nearest neighbours** (spring constant $k_2$, 12 neighbours at distance $\sqrt{2}\,a$). The geometry is sketched in Fig. 3.5.

{{< fig src="fig3-5.webp" width="380" alt="A cube of eight atoms with a blue spring along one edge, labelled k1, and a red spring along a face diagonal, labelled k2" caption=`**Figure 3.5:** Simple cubic lattice with one atom per unit cell. Each site couples to its 6 nearest neighbours along the cubic axes (one bond shown in blue, spring constant $k_1$, length $a$) and to its 12 next-nearest neighbours along the face diagonals (one bond shown in red, spring constant $k_2$, length $\sqrt{2}\,a$). All other bonds are obtained from these two by the cubic point-group symmetries.` >}}

### Step 1: Harmonic potential

For a pair of atoms $l,m$ connected by a spring of stiffness $k$, the harmonic potential reads

$$
\begin{align}
V_{l,m} \;=\; \frac{k}{2}\Bigl(\bigl|\vb R_l + \vb u_l - (\vb R_m + \vb u_m)\bigr| - \bigl|\vb R_l - \vb R_m\bigr|\Bigr)^2 . \tag{3.59}
\end{align}
$$

Expanding to leading (harmonic) order in the displacements, only the component of $\vb u_l - \vb u_m$ along the bond direction $\hat{\vb\Delta} = (\vb R_l - \vb R_m)/|\vb R_l - \vb R_m|$ survives:

$$
\begin{align}
V_{l,m} \;\approx\; \frac{k}{2}\Bigl(\hat{\vb\Delta} \cdot (\vb u_l - \vb u_m)\Bigr)^2 . \tag{3.60}
\end{align}
$$

The total potential is a sum over all pairs. For nearest neighbours the connecting vectors are $\vb\Delta \in \{(\pm a,0,0),\,(0,\pm a,0),\,(0,0,\pm a)\}$ (6 terms), and for next-nearest neighbours $\vb\Delta' \in \{(\pm a,\pm a,0),\,(0,\pm a,\pm a),\,(\pm a,0,\pm a)\}$ (12 terms). The nearest-neighbour potential at site $\vb R$ reads

$$
\begin{align}
V_{\text{nn}} \;=\; \sum_{\vb R}\;\frac{k_1}{4\,a^2}\sum_{\vb\Delta}\Bigl(\vb\Delta \cdot (\vb u_{\vb R + \vb\Delta} - \vb u_{\vb R})\Bigr)^2 , \tag{3.61}
\end{align}
$$

and analogously for $V_{\text{nnn}}$ with $k_1 \to k_2$, $a^2 \to 2a^2$, and $\vb\Delta \to \vb\Delta'$. The prefactor is $k_1/4$ instead of $k_1/2$ because the double sum over $\vb R$ and $\vb\Delta$ counts every bond twice.

### Step 2: Force-constant matrix

With $N_{\text{at}}=1$ the basis indices $\mu,\mu'$ are trivial and suppressed throughout. We extract the entries of $\Phi_{\alpha\beta}(\vb R)$ from $V = V_{\text{nn}} + V_{\text{nnn}}$ in four small steps.

**(a) Definition.**
By construction, the harmonic potential is the bilinear form

$$
\begin{align}
V_{\text{harm}} \;=\; \frac{1}{2}\sum_{\vb R,\vb R'}\sum_{\alpha\beta}
\Phi_{\alpha\beta}(\vb R - \vb R')\,u_{\vb R,\alpha}\,u_{\vb R',\beta},
\qquad
\Phi_{\alpha\beta}(\vb R - \vb R')
\;=\; \frac{\partial^2 V}{\partial u_{\vb R,\alpha}\,\partial u_{\vb R',\beta}}\bigg|_{\vb u=0}. \tag{3.62}
\end{align}
$$

We can determine $\Phi$ by identifying the coefficient of every bilinear $u_{\vb R,\alpha}\,u_{\vb R',\beta}$ in $V$.

**(b) Single-bond contributions.**
For one bond joining sites $\vb l$ and $\vb l + \vb\Delta$ with stiffness $k$ and unit direction $\hat{\vb\nu} \equiv \vb\Delta/|\vb\Delta|$ (with Cartesian components $\nu_\alpha$), expanding (3.59) produces four bilinears:

$$
\begin{align}
V_{\text{bond}}
\;=\;\frac{k}{2}\sum_{\alpha\beta}\nu_\alpha\nu_\beta
\Bigl[
u_{\vb l,\alpha}\,u_{\vb l,\beta} +u_{\vb l+\vb\Delta,\alpha}\,u_{\vb l+\vb\Delta,\beta} -u_{\vb l,\alpha}\,u_{\vb l+\vb\Delta,\beta} -u_{\vb l+\vb\Delta,\alpha}\,u_{\vb l,\beta}
\Bigr]. \tag{3.63}
\end{align}
$$

Comparing with (3.62) gives us:

$$
\begin{align}
\boxed{
\;\Phi^{\text{bond}}_{\alpha\beta}(\vb 0)\;=\;+\,k\,\nu_\alpha\nu_\beta\quad\text{and}
\qquad
\Phi^{\text{bond}}_{\alpha\beta}(\pm\vb\Delta)\;=\;-\,k\,\nu_\alpha\nu_\beta\;
} \tag{3.64}
\end{align}
$$

The full $\Phi_{\alpha\beta}(\vb R)$ is then obtained by summing (3.64) over every bond consistent with the displacement $\vb R$.

**(c) On-site element ($\vb R = \vb 0$).**
For our simple cubic lattice, at a fixed reference site, every bond at that site contributes $+k\,\nu_\alpha\nu_\beta$:

$$
\begin{align}
\Phi_{\alpha\beta}(\vb 0)
\;=\; k_1\!\sum_{\vb\Delta\,\in\,\text{nn}}\!\nu_\alpha\,\nu_\beta
\;+\; k_2\!\sum_{\vb\Delta'\in\,\text{nnn}}\!\nu_\alpha\,\nu_\beta. \tag{3.65}
\end{align}
$$

The geometry of the two coordination shells is shown in Fig. 3.6.

{{< fig src="fig3-6.webp" width="440" alt="Three stacked planes at z = -a, 0 and +a around a grey reference atom, with six blue nearest neighbours and twelve red next-nearest neighbours" caption=`**Figure 3.6:** Coordination environment of one site in the simple cubic lattice, decomposed into three constant-$z$ layers (translucent grey planes). The reference atom (grey, centre) couples harmonically to its 6 nearest neighbours (blue, distance $a$, along $\pm\hat e_i$) and to its 12 next-nearest neighbours (red, distance $\sqrt{2}\,a$, along the face diagonals). All $6+12=18$ bonds enter the on-site sum (3.65).` >}}

The bond unit vectors take a particularly simple form:

- **nn** (6 bonds, $|\vb\Delta|=a$): $\hat{\vb\nu} = \pm \hat e_i$ 

- **nnn** (12 bonds, $|\vb\Delta'|=\sqrt 2\,a$): $\hat{\vb\nu} = (\pm \hat e_i \pm \hat e_j)/\sqrt 2$, $i \neq j$ 

It suffices to evaluate the angular sums for $\alpha=\beta=x$ and for $\alpha=x,\beta=y$; cubic symmetry $(x\leftrightarrow y\leftrightarrow z)$ then fixes everything else.

*Diagonal* $(\alpha=\beta=x)$. Only bonds with $\nu_x \neq 0$ contribute, and each such bond brings the same value $\nu_x^2$:

$$
\begin{align*}
\sum_{\vb\Delta\in\text{nn}}\nu_x^2
&\;=\;\underbrace{2}_{\substack{\text{bonds}\\ \pm a\hat e_x}}\!\!\cdot\;\underbrace{1}_{=\,\nu_x^2}
\;=\; 2,
\qquad\qquad\quad
\sum_{\vb\Delta'\in\text{nnn}}\nu_x^2
\;=\;\underbrace{8}_{\substack{\text{bonds }(\pm a,\pm a,0)\\\text{and }(\pm a,0,\pm a)}}\!\!\cdot\;\underbrace{\tfrac{1}{2}}_{=\,\nu_x^2}
\;=\; 4.
\end{align*}
$$

The remaining $4$ nn bonds (along $\pm\hat e_y, \pm\hat e_z$) and the remaining $4$ nnn bonds (in the $yz$-plane) have $\nu_x = 0$ and contribute nothing.

*Off-diagonal* $(\alpha=x,\beta=y)$.
For nn, every bond has at most one non-zero component, so $\nu_x\nu_y = 0$ identically. For nnn, only the four bonds in the $xy$-plane, $(s_1 a, s_2 a, 0)$ with $s_1,s_2\in\{\pm 1\}$, have both $\nu_x\neq 0$ *and* $\nu_y\neq 0$, and their contributions cancel pairwise:

$$
\begin{align*}
\sum_{s_1,s_2 = \pm 1}\!\!\nu_x\nu_y
\;=\; \tfrac{1}{2}\!\!\sum_{s_1,s_2 = \pm 1}\!\! s_1 s_2
\;=\; \tfrac{1}{2}\bigl[(+1) + (-1) + (-1) + (+1)\bigr]
\;=\; 0.
\end{align*}
$$

Combining the two cases and invoking cubic symmetry,

$$
\begin{align}
\sum_{\vb\Delta\in\text{nn}}\nu_\alpha\nu_\beta \;=\; 2\,\delta_{\alpha\beta},
\qquad
\sum_{\vb\Delta'\in\text{nnn}}\nu_\alpha\nu_\beta \;=\; 4\,\delta_{\alpha\beta}, \tag{3.66}
\end{align}
$$

and substitution into (3.65) gives

$$
\begin{align}
\Phi_{\alpha\beta}(\vb 0) \;=\; (2k_1 + 4k_2)\,\delta_{\alpha\beta}. \tag{3.67}
\end{align}
$$
