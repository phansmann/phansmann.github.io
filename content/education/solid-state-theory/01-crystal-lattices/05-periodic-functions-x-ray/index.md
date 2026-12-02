---
title: "Periodic Functions and X-ray Scattering"
section: "1.3"
description: "Fourier series of lattice-periodic functions over reciprocal lattice vectors, and elastic X-ray scattering in Born approximation: the Laue condition and Bragg's law."
minutes: 25
weight: 50
---
Many physical quantities in a crystal (the effective single-particle potential $V(\vb r)$ seen by an electron, the electron density $\rho(\vb r)$, the local magnetization, etc.) inherit the symmetry of the underlying lattice. They satisfy

$$
f(\vb r) \;=\; f(\vb r + \vb R)\qquad\text{for all } \vb R \in\text{Bravais lattice}. \tag{1.14}
$$

A function with this property is fully determined by its values inside a single primitive cell. The natural representation of such a function is a Fourier series over reciprocal lattice vectors:

$$
f(\vb r) \;=\; \sum_{\vb G}\, f_{\vb G}\, e^{i\vb G \cdot \vb r}, \tag{1.15}
$$

with discrete Fourier coefficients

$$
f_{\vb G} \;=\; \frac{1}{V_\text{p}} \int_{\text{p.c.}}\!\! d^3r\, f(\vb r)\, e^{-i\vb G\cdot \vb r}, \tag{1.16}
$$

where the integral runs over a primitive (or Wigner-Seitz) unit cell of volume $V_\text{p}$.

**Why must $\vb G$ be a reciprocal lattice vector?** Plugging Eq. (1.15) into the periodicity condition Eq. (1.14) gives $f_{\vb G}\,e^{i\vb G\cdot\vb r}\,(e^{i\vb G\cdot\vb R}-1) = 0$ for every $\vb R$, which forces $e^{i\vb G\cdot\vb R} = 1$, i.e. $\vb G\cdot \vb R \in 2\pi\mathbb{Z}$. By [Eq. (1.10)](../04-reciprocal-lattice/) this is exactly the defining property of a reciprocal lattice vector. So Eq. (1.15) is the expansion of $f(\vb r)$ in the basis of plane waves $\{e^{i\vb G\cdot \vb r}\}_{\vb G\,\in\,\text{recip.\ lattice}}$.

The coefficients (1.16) follow from the orthonormality of these plane waves on the primitive cell,

$$
\frac{1}{V_\text{p}} \int_{\text{p.c.}}\!\! d^3 r\, e^{i(\vb G - \vb G')\cdot\vb r} \;=\; \delta_{\vb G,\vb G'} . \tag{1.17}
$$

To see this, write $\vb G - \vb G' = \sum_j m_j\vb b_j$ with integers $m_j$ and $\vb r = \sum_i x_i\vb a_i$ with $0 \leq x_i < 1$. Then $(\vb G - \vb G')\cdot\vb r = 2\pi\sum_j m_jx_j$, and the integral factorises into $\prod_j\int_0^1 dx_j\,e^{2\pi i m_jx_j} = \prod_j\delta_{m_j,0}$.

## 1.3.1 Application: X-ray diffraction and Bragg's law

As a first physical application, consider the elastic scattering of an X-ray photon (or, equivalently, of a neutron, electron, $\ldots$) from the periodic potential of a crystal. We model the incoming and outgoing photon as plane waves $e^{i\vb k\cdot\vb r}\to\ket{\vb k}$ and $\ket{\vb k'}$, normalised to the volume $N V_\text{p}$ of a crystal of $N$ primitive cells (with periodic boundary conditions), and treat the scattering in first-order **Born approximation**. The scattering amplitude is then proportional to the matrix element of the lattice-periodic potential $V(\vb r)$:

$$
\bra{\vb k'} V(\vb r) \ket{\vb k}
\;=\; \frac{1}{N V_\text{p}}\int_{N V_\text{p}}\!\! d^3r\, e^{-i\vb k'\cdot\vb r}\,V(\vb r)\,e^{i\vb k\cdot\vb r}. \tag{1.18}
$$

Inserting the Fourier expansion Eq. (1.15) of $V(\vb r)$ and carrying out the spatial integral yields

$$
\begin{aligned}
\bra{\vb k'} V(\vb r) \ket{\vb k}
&= \frac{1}{N V_\text{p}}\int_{N V_\text{p}}\!\! d^3r \sum_{\vb G} V_{\vb G}\, e^{i(\vb k + \vb G - \vb k')\cdot\vb r}\\
&= \sum_{\vb G} V_{\vb G}\, \delta_{\vb k'-\vb k,\,\vb G}.
\end{aligned} \tag{1.19}
$$

The Kronecker delta enforces the **selection rule**

$$
\boxed{\;\vb k' \;=\; \vb k + \vb G\;} \tag{1.20}
$$

which is the celebrated **Laue condition**: a scattered wave appears only in those directions in which the momentum transfer $\vb k'-\vb k$ matches a vector of the reciprocal lattice. The crystal acts as a discrete momentum reservoir.

**From the Laue condition to Bragg's law.** For *elastic* scattering, $|\vb k'|=|\vb k|$, and squaring the Laue condition gives $2\,\vb k\cdot\vb G + |\vb G|^2 = 0$. The component of $\vb k$ along $-\vb G$ is therefore $|\vb G|/2$. With $|\vb k| = 2\pi/\lambda$, the glancing angle $\theta$ between $\vb k$ and the lattice planes perpendicular to $\vb G$, and $|\vb G| = 2\pi n/d$ from the [previous section](../04-reciprocal-lattice/), this is **Bragg's law**,

$$
\boxed{\;2\,d\,\sin\theta \;=\; n\,\lambda\;} \tag{1.21}
$$

This is the basis of essentially all diffraction-based structure determination: by sweeping over scattering angles and looking for constructive interference, one maps out the reciprocal lattice and from it reconstructs the crystal structure in real space.

**Outlook.** In the [next lecture](../../02-lattice-and-electron-dynamics/) we begin to populate this geometric stage with physics. The first step will be to disentangle the dynamics of the heavy ions from that of the light electrons via the **Born-Oppenheimer approximation**, which underlies essentially every concrete calculation in solid state theory.
