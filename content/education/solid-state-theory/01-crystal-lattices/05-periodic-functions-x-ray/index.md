---
title: "Periodic Functions and X-ray Scattering"
section: "1.3"
description: "Fourier series of lattice-periodic functions over reciprocal lattice vectors, and elastic X-ray scattering in Born approximation: the Laue condition and Bragg's law."
minutes: 25
weight: 50
---
Many physical quantities in a crystal – the effective single-particle potential $V(\vb r)$ seen by an electron, the electron density $\rho(\vb r)$, the local magnetization, etc. – inherit the symmetry of the underlying lattice. They satisfy

$$
f(\vb r) \;=\; f(\vb r + \vb R)\qquad\text{for all } \vb R \in\text{Bravais lattice}. \tag{1.16}
$$

A function with this property is fully determined by its values inside a single primitive cell. The natural representation of such a function is a Fourier series over reciprocal lattice vectors:

$$
f(\vb r) \;=\; \sum_{\vb G}\, f_{\vb G}\, e^{i\vb G \cdot \vb r}, \tag{1.17}
$$

with discrete Fourier coefficients

$$
f_{\vb G} \;=\; \frac{1}{V_\text{p}} \int_{\text{p.c.}}\!\! d^3r\, f(\vb r)\, e^{-i\vb G\cdot \vb r}, \tag{1.18}
$$

where the integral runs over a primitive (or Wigner-Seitz) unit cell of volume $V_\text{p}$.

**Why must $\vb G$ be a reciprocal lattice vector?** Plugging Eq. (1.17) into the periodicity condition Eq. (1.16) gives $f_{\vb G}\,e^{i\vb G\cdot\vb r}\,(e^{i\vb G\cdot\vb R}-1) = 0$ for every $\vb R$, which forces $e^{i\vb G\cdot\vb R} = 1$, i.e. $\vb G\cdot \vb R \in 2\pi\mathbb{Z}$. By [Eq. (1.10)](../04-reciprocal-lattice/) this is exactly the defining property of a reciprocal lattice vector. So Eq. (1.17) is the expansion of $f(\vb r)$ in the basis of plane waves $\{e^{i\vb G\cdot \vb r}\}_{\vb G\,\in\,\text{recip.\ lattice}}$.

For these basis functions one has the useful orthonormality and completeness relations

$$
\frac{1}{V_\text{p}} \int_{\text{p.c.}}\!\! d^3 r\, e^{i(\vb G - \vb G')\cdot\vb r} \;=\; \delta_{\vb G,\vb G'},
\qquad
\sum_{\vb G} e^{i\vb G\cdot \vb r} \;=\; V_\text{p} \sum_{\vb R} \delta(\vb r - \vb R). \tag{1.19}
$$

The proofs are given in Czycholl, Vol. 1 (Czycholl 2023). Note that Eq. (1.19) also encodes the dual fact that the real-space lattice is the reciprocal of its own reciprocal lattice:

$$
\frac{V_\text{p}}{(2\pi)^3} \int_{\text{BZ}}\!\! d^3 k\, e^{i\vb k\cdot(\vb R - \vb R')} \;=\; \delta_{\vb R,\vb R'},
\qquad
\frac{V_\text{p}}{(2\pi)^3} \sum_{\vb k} e^{i\vb k\cdot \vb R} \;=\; \sum_{\vb G}\delta(\vb k - \vb G). \tag{1.20}
$$

## 1.3.1 Application: X-ray diffraction and Bragg's law

As a first physical application, consider the elastic scattering of an X-ray photon (or, equivalently, of a neutron, electron, $\ldots$) from the periodic potential of a crystal. We model the incoming and outgoing photon as plane waves $e^{i\vb k\cdot\vb r}\to\ket{\vb k}$ and $\ket{\vb k'}$, and treat the scattering in first-order **Born approximation**. The scattering amplitude is then proportional to the matrix element of the lattice-periodic potential $V(\vb r)$:

$$
\bra{\vb k'} V(\vb r) \ket{\vb k}
\;=\; \frac{1}{V_\text{p}}\int d^3r\, e^{-i\vb k'\cdot\vb r}\,V(\vb r)\,e^{i\vb k\cdot\vb r}. \tag{1.21}
$$

Inserting the Fourier expansion Eq. (1.17) of $V(\vb r)$ and carrying out the spatial integral yields

$$
\begin{aligned}
\bra{\vb k'} V(\vb r) \ket{\vb k}
&= \frac{1}{V_\text{p}}\int d^3r \sum_{\vb G} V_{\vb G}\, e^{i(\vb k + \vb G - \vb k')\cdot\vb r}\\
&= \sum_{\vb G} V_{\vb G}\, \delta_{\vb k'-\vb k,\,\vb G}.
\end{aligned} \tag{1.22}
$$

The Kronecker delta enforces the **selection rule**

$$
\boxed{\;\vb k' \;=\; \vb k + \vb G\;} \tag{1.23}
$$

which is the celebrated **Laue condition**: a scattered wave appears only in those directions in which the momentum transfer $\vb k'-\vb k$ matches a vector of the reciprocal lattice. The crystal acts as a discrete momentum reservoir.

**From the Laue condition to Bragg's law.** For *elastic* scattering, $|\vb k'|=|\vb k|$. Squaring the Laue condition $\vb k' = \vb k + \vb G$ and using $|\vb k'|^2 = |\vb k|^2$ gives

$$
2\,\vb k\cdot\vb G + |\vb G|^2 \;=\; 0. \tag{1.24}
$$

For a family of lattice planes with spacing $d$, the relevant reciprocal vector has magnitude $|\vb G|=2\pi n/d$ (where $n$ counts the order of the diffraction). Together with $|\vb k| = 2\pi/\lambda$, this becomes

$$
2\,\frac{2\pi}{\lambda}\,\frac{2\pi n}{d}\,\cos\bigl(\angle(\vb k,\vb G)\bigr) + \Bigl(\frac{2\pi n}{d}\Bigr)^2 \;=\; 0
\quad\Longrightarrow\quad
2 d \cos\bigl(\angle(\vb k,\vb G)\bigr) \;=\; -\,n\lambda. \tag{1.25}
$$

Since $\vb G$ is the *normal* to the diffracting planes, the angle between $\vb k$ and $\vb G$ is related to the Bragg angle $\theta$ between $\vb k$ and the plane itself by $\angle(\vb k,\vb G) = \pi/2 + \theta$, so $\cos(\angle(\vb k,\vb G)) = -\sin\theta$ and we recover the familiar form of **Bragg's law**,

$$
\boxed{\;2\,d\,\sin\theta \;=\; n\,\lambda\;} \tag{1.26}
$$

This is the basis of essentially all diffraction-based structure determination: by sweeping over scattering angles and looking for constructive interference, one maps out the reciprocal lattice and from it reconstructs the crystal structure in real space.

**Outlook.** In the [next lecture](../../02-lattice-and-electron-dynamics/) we begin to populate this geometric stage with physics. The first step will be to disentangle the dynamics of the heavy ions from that of the light electrons via the **Born-Oppenheimer approximation**, which underlies essentially every concrete calculation in solid state theory.

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
