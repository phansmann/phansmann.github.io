---
title: "Born-von Kármán Boundary Conditions II: the displacement field operator"
section: "3.3"
description: "From the classical normal-mode expansion to the quantised displacement field, and the ultraviolet and infrared cutoffs of the lattice field theory."
minutes: 15
weight: 40
---
## 3.3.5 The displacement field operator

We now derive the operator expression for the lattice displacement by combining the classical normal-mode expansion with the quantisation of [Section 3.1.5](../01-harmonic-approximation/). The key point is that the eigenvectors and the plane-wave spatial structure are purely classical results; quantisation affects *only* the mode amplitudes.

### Classical starting point

By completeness of the eigenvectors $\vb e_\mu^{(j)}(\vb q)$, the most general displacement compatible with the lattice symmetry is a superposition of all normal-mode solutions (3.24):

$$
\begin{align}
\vb u_{n\mu}(t) \;=\; \frac{1}{\sqrt{N\,M_\mu}}\sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}}
\vb e_\mu^{(j)}(\vb q)\;c_j(\vb q)\;e^{i\bigl(\vb q \cdot \vb R_{n,0}\;-\;\omega_j(\vb q)\,t\bigr)} , \tag{3.37}
\end{align}
$$

where $c_j(\vb q)$ is a constant complex coefficient fixed by initial conditions, $1/\sqrt{N}$ comes from the Fourier normalisation (3.28), and $1/\sqrt{M_\mu}$ from the mass-rescaling used to define the dynamical matrix. At this stage the frequencies $\omega_j(\vb q)$ appear explicitly in the time-dependent phase of each mode.

It is convenient to absorb the time dependence into a single complex amplitude by defining

$$
\begin{align}
Q_j(\vb q,t) \;:=\; c_j(\vb q)\;e^{-i\omega_j(\vb q)\,t} , \tag{3.38}
\end{align}
$$

which satisfies the harmonic oscillator equation $\ddot Q_j(\vb q,t) = -\omega_j^2(\vb q)\,Q_j(\vb q,t)$. The displacement then takes the compact form

$$
\begin{align}
\vb u_{n\mu}(t) \;=\; \frac{1}{\sqrt{N\,M_\mu}}\sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}}
\vb e_\mu^{(j)}(\vb q)\;Q_j(\vb q,t)\;e^{i\vb q \cdot \vb R_{n,0}} . \tag{3.39}
\end{align}
$$

Note that the frequencies $\omega_j(\vb q)$ have not disappeared: they are packaged inside $Q_j(\vb q,t)$, whose dynamics they govern. Since $\vb u_{n\mu}$ must be real, the amplitudes satisfy the **reality condition** $Q_j(-\vb q,t) = Q_j^*(\vb q,t)$, linking each mode $\vb q$ to its partner at $-\vb q$. Each $Q_j(\vb q,t)$ thus evolves as the amplitude of an independent classical harmonic oscillator, precisely the type of degree of freedom we quantised in [Section 3.1.5](../01-harmonic-approximation/).

### Quantisation of the mode amplitudes

We now switch to the Schrödinger picture and promote the classical amplitudes, evaluated at a fixed time (say $t=0$), to time-independent operators. Writing $Q_j(\vb q) \equiv Q_j(\vb q, t{=}0)$ from here on, the amplitudes are *complex*, with the real degrees of freedom residing in the pairs $(Q_j(\vb q),\, Q_j(-\vb q))$ linked by the reality condition. To quantise them correctly, we note that $Q_j(\vb q)$ and $Q_j^*(\vb q) = Q_j(-\vb q)$ play the roles of independent canonical variables for the mode pair $(\vb q, -\vb q)$.[^1]
The result of this procedure is

$$
\begin{align}
\hat Q_j(\vb q) \;=\; \sqrt{\frac{\hbar}{2\,\omega_j(\vb q)}}\;b_{j,\vb q} ,
\qquad
\hat Q_j^\dagger(\vb q) \;=\; \sqrt{\frac{\hbar}{2\,\omega_j(\vb q)}}\;b_{j,\vb q}^\dagger , \tag{3.40}
\end{align}
$$

where $[b_{j,\vb q},\,b_{j',\vb q'}^\dagger] = \delta_{jj'}\delta_{\vb q\vb q'}$. In the sum (3.39), the $+\vb q$ term contributes $b_{j,\vb q}\,e^{i\vb q \cdot \vb R_{n,0}}$ while the $-\vb q$ term contributes its Hermitian conjugate $b_{j,\vb q}^\dagger\,e^{-i\vb q \cdot \vb R_{n,0}}$, ensuring that the displacement operator is Hermitian as required.

### Result: the phonon field

Substituting (3.40) into (3.39) and collecting the $\vb q$ and $-\vb q$ contributions, we obtain the **displacement field operator**:

$$
\begin{align}
\boxed{
\hat{\vb u}_{n\mu} \;=\; \sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}}
\sqrt{\frac{\hbar}{2\,N\,M_\mu\,\omega_j(\vb q)}}\;
\vb e_\mu^{(j)}(\vb q)\;
\bigl(b_{j,\vb q}\;e^{i\vb q \cdot \vb R_{n,0}} \;+\; b_{j,\vb q}^{\dagger}\;e^{-i\vb q \cdot \vb R_{n,0}}\bigr)
} \tag{3.41}
\end{align}
$$

This is a **quantum field**: an operator-valued quantity defined at every lattice site, expanded in creation and annihilation operators. The structure is formally identical to the mode expansion of the electromagnetic vector potential in terms of photon operators, or of the Klein-Gordon field in terms of particle creation and annihilation operators. In this precise sense, phonon theory is our first example of a **quantum field theory: the classical displacement field on the lattice has been promoted to an operator-valued field, and its elementary excitations (the phonons) are the quanta of that field**.

### Built-in regularisation

This lattice field theory possesses two natural cutoffs that are worth highlighting, because they make it better behaved than most quantum field theories encountered in high-energy physics:

- **Ultraviolet cutoff.** The wavevector $\vb q$ is restricted to the first Brillouin zone, so $|\vb q| \lesssim \pi/a$. This sets a shortest meaningful wavelength $\lambda_{\min} \sim 2a$ (the lattice spacing), which eliminates the ultraviolet divergences that plague continuum field theories. There is no need for renormalisation: the lattice *is* the regulator, and it is physical.
- **Infrared regime.** For the acoustic branches, $\omega_j(\vb q) \propto |\vb q|$ as $\vb q \to \vb 0$, so the prefactor $1/\sqrt{\omega_j(\vb q)}$ in Eq. (3.41) diverges. This is not a pathology but reflects real physics: acoustic phonons describe long-wavelength sound waves whose displacement amplitude grows as the wavelength increases. In a finite crystal the smallest nonzero wavevector is $|\vb q_{\min}| \sim 2\pi/L$, which provides a natural infrared cutoff. In the thermodynamic limit $L \to \infty$, the divergent zero-point fluctuations of the displacement manifest themselves physically as the **Debye-Waller factor** (the thermal smearing of Bragg peaks) and, in low dimensions ($d \leq 2$), as the **Mermin-Wagner theorem**: long-range crystalline order is destroyed by the infrared divergence of phonon fluctuations.

{{< box type="insight" >}}

A common refrain in high-energy physics is that *every* quantum field theory is really an effective theory, valid only below some UV cutoff whose nature is unknown. In condensed matter, the situation is reversed: the UV cutoff (the lattice) is known, physical, and unambiguous, while the IR sector carries the interesting physics: phase transitions, broken symmetries, and the stability of long-range order. This is unambiguous proof that **condensed matter quantum field theory is the best quantum field theory**.

{{< /box >}}

[^1]: For a single *real* oscillator with coordinate $Q$ and frequency $\omega$, the standard quantisation gives $\hat Q = \sqrt{\hbar/(2\omega)}\,(b + b^\dagger)$ with $[b,b^\dagger] = 1$ (cf. Eqs. (3.11) to (3.12)), where both $b$ and $b^\dagger$ appear because $Q$ is Hermitian. The complex amplitudes $Q_j(\vb q)$ are *not* Hermitian: decomposing into real and imaginary parts, quantising each as a real oscillator, and reassembling shows that $\hat Q_j(\vb q)$ picks up only the annihilation operator, while $b^\dagger$ is carried by $\hat Q_j^\dagger(\vb q) = \hat Q_j(-\vb q)$. In the full sum over $\vb q$, both terms recombine to restore the Hermitian structure of the displacement field, so no information is lost.
