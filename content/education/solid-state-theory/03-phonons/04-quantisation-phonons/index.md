---
title: "Quantisation: Phonons"
section: "3.3"
description: "The normal-mode expansion of the displacements, canonical quantisation of the mode amplitudes in q-space, the phonon Hamiltonian as a free bosonic field, the displacement field operator, and the ultraviolet and infrared cutoffs of the lattice field theory."
minutes: 25
weight: 40
---
The eigenvectors and the plane-wave structure of the normal modes are classical results. Quantisation affects *only* the mode amplitudes.

## 3.3.1 Normal-mode expansion

The eigenvectors $\vb e_\mu^{(j)}(\vb q)$ of $D(\vb q)$ are orthonormal, $\sum_\mu \vb e_\mu^{(j)*}(\vb q)\cdot\vb e_\mu^{(j')}(\vb q) = \delta_{jj'}$, and since $D(-\vb q) = D^*(\vb q)$ they can be chosen such that $\vb e_\mu^{(j)}(-\vb q) = \vb e_\mu^{(j)*}(\vb q)$ and $\omega_j(-\vb q) = \omega_j(\vb q)$. By completeness of the eigenvectors and of the plane waves of [Section 3.2.3](../03-born-von-karman-boundary-conditions/), any displacement of the crystal is a superposition of normal modes:

$$
\begin{align}
\vb u_{n\mu}(t) \;=\; \frac{1}{\sqrt{N\,M_\mu}}\sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}}
\vb e_\mu^{(j)}(\vb q)\;Q_j(\vb q,t)\;e^{i\vb q \cdot \vb R_n} . \tag{3.20}
\end{align}
$$

The factor $1/\sqrt{N}$ comes from the Fourier normalisation (3.17), and $1/\sqrt{M_\mu}$ from the mass scaling in the dynamical matrix. Since $\vb u_{n\mu}$ is real, the complex amplitudes satisfy the **reality condition** $Q_j(-\vb q,t) = Q_j^*(\vb q,t)$, which links each mode $\vb q$ to its partner at $-\vb q$. Inserting (3.20) into the harmonic Hamiltonian and using the orthogonality relation (3.18), the eigenvalue equation (3.9) and the orthonormality of the eigenvectors, all terms that couple different modes drop out:

$$
\begin{align}
H \;=\; \frac12\sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}}\Bigl(\dot Q_j^*(\vb q)\,\dot Q_j(\vb q) \;+\; \omega_j^2(\vb q)\,Q_j^*(\vb q)\,Q_j(\vb q)\Bigr) . \tag{3.21}
\end{align}
$$

The harmonic crystal is a set of $d \cdot N_{\text{at}} \cdot N$ **decoupled harmonic oscillators**, one for each mode $(\vb q, j)$.

## 3.3.2 Canonical quantisation

The momentum conjugate to $Q_j(\vb q)$ follows from the Lagrangian that belongs to (3.21), $P_j(\vb q) = \dot Q_j(-\vb q)$. Their status as canonically conjugate variables is expressed by the **Poisson bracket**. The **canonical quantisation** prescription consists of promoting these phase-space variables to operators and replacing every Poisson bracket by $-\tfrac{i}{\hbar}$ times a commutator:

$$
\begin{align}
\{Q_j(\vb q),\,P_{j'}(\vb q')\} = \delta_{jj'}\,\delta_{\vb q\vb q'}
\quad\longrightarrow\quad
[\hat Q_j(\vb q),\,\hat P_{j'}(\vb q')] \;=\; i\hbar\,\delta_{jj'}\,\delta_{\vb q\vb q'} . \tag{3.22}
\end{align}
$$

This is the step that *determines* the quantum theory: the Poisson bracket identifies $Q_j(\vb q)$ and $P_j(\vb q)$ as the correct canonical pair, and the replacement rule fixes their commutator. Any other algebraic structure built on top (in particular the ladder operators below) inherits its properties from this commutator alone.

As for any harmonic oscillator we define the **ladder operators**

$$
\begin{align}
b_{j,\vb q} \;=\; \sqrt{\frac{\omega_j(\vb q)}{2\hbar}}\;\hat Q_j(\vb q) \;+\; \frac{i}{\sqrt{2\hbar\,\omega_j(\vb q)}}\;\hat P_j(-\vb q) ,
\qquad
b_{j,\vb q}^{\dagger} \;=\; \sqrt{\frac{\omega_j(\vb q)}{2\hbar}}\;\hat Q_j(-\vb q) \;-\; \frac{i}{\sqrt{2\hbar\,\omega_j(\vb q)}}\;\hat P_j(\vb q) , \tag{3.23}
\end{align}
$$

where we used $\hat Q_j^\dagger(\vb q) = \hat Q_j(-\vb q)$ and $\hat P_j^\dagger(\vb q) = \hat P_j(-\vb q)$. The commutator (3.22) gives the bosonic commutation relations

$$
\begin{align}
\boxed{
[b_{j,\vb q},\;b_{j',\vb q'}^{\dagger}] \;=\; \delta_{\vb q\vb q'}\,\delta_{jj'} ,
\qquad
[b_{j,\vb q},\;b_{j',\vb q'}] \;=\; [b_{j,\vb q}^{\dagger},\;b_{j',\vb q'}^{\dagger}] \;=\; 0 ,
} \tag{3.24}
\end{align}
$$

and the Hamiltonian (3.21) becomes

$$
\begin{align}
\boxed{
H \;=\; \sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}} \hbar\omega_j(\vb q)\!\left(b_{j,\vb q}^{\dagger}\, b_{j,\vb q} \;+\; \tfrac{1}{2}\right)
} \tag{3.25}
\end{align}
$$

This is the Hamiltonian of a **free bosonic quantum field** on the lattice: each operator $b_{j,\vb q}^{\dagger}$ creates a **phonon**, a quantum of the displacement field with crystal momentum $\hbar\vb q$, branch index $j$ and energy $\hbar\omega_j(\vb q)$. Define the **occupation number operator** $\hat n_{j,\vb q} = b_{j,\vb q}^{\dagger}\,b_{j,\vb q}$, whose eigenvalues $n_{j,\vb q} = 0,1,2,\ldots$ count the number of phonons in mode $(j,\vb q)$. The eigenstates of $H$ are the occupation-number states $|\{n_{j,\vb q}\}\rangle$, with energy eigenvalues

$$
\begin{align}
\boxed{
E \;=\; \sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}} \hbar\omega_j(\vb q)\!\left(n_{j,\vb q} + \tfrac{1}{2}\right)
} \tag{3.26}
\end{align}
$$

Computing the dispersions $\omega_j(\vb q)$ for a given material, either from a model force-constant matrix or from first-principles electronic-structure calculations, is one of the central tasks of solid-state theory.

## 3.3.3 The displacement field operator

Inverting (3.23) gives the amplitude operators

$$
\begin{align}
\hat Q_j(\vb q) \;=\; \sqrt{\frac{\hbar}{2\,\omega_j(\vb q)}}\;\bigl(b_{j,\vb q} \;+\; b_{j,-\vb q}^\dagger\bigr) . \tag{3.27}
\end{align}
$$

Substituting them into (3.20) and relabelling $\vb q \to -\vb q$ in the $b^\dagger$ term, with $\vb e_\mu^{(j)}(-\vb q) = \vb e_\mu^{(j)*}(\vb q)$, we obtain the **displacement field operator**:

$$
\begin{align}
\boxed{
\hat{\vb u}_{n\mu} \;=\; \sum_{\vb q}\sum_{j=1}^{d \cdot N_{\text{at}}}
\sqrt{\frac{\hbar}{2\,N\,M_\mu\,\omega_j(\vb q)}}\;
\bigl(\vb e_\mu^{(j)}(\vb q)\,b_{j,\vb q}\;e^{i\vb q \cdot \vb R_n} \;+\; \vb e_\mu^{(j)*}(\vb q)\,b_{j,\vb q}^{\dagger}\;e^{-i\vb q \cdot \vb R_n}\bigr)
} \tag{3.28}
\end{align}
$$

This is a **quantum field**: an operator-valued quantity defined at every lattice site, expanded in creation and annihilation operators. The structure is formally identical to the mode expansion of the electromagnetic vector potential in terms of photon operators, or of the Klein-Gordon field in terms of particle creation and annihilation operators. In this precise sense, phonon theory is our first example of a **quantum field theory: the classical displacement field on the lattice has been promoted to an operator-valued field, and its elementary excitations (the phonons) are the quanta of that field**.

### Built-in regularisation

This lattice field theory possesses two natural cutoffs that are worth highlighting, because they make it better behaved than most quantum field theories encountered in high-energy physics:

- **Ultraviolet cutoff.** The wavevector $\vb q$ is restricted to the first Brillouin zone, so $|\vb q| \lesssim \pi/a$. This sets a shortest meaningful wavelength $\lambda_{\min} \sim 2a$ (the lattice spacing), which eliminates the ultraviolet divergences that plague continuum field theories. There is no need for renormalisation: the lattice *is* the regulator, and it is physical.
- **Infrared regime.** For the acoustic branches, $\omega_j(\vb q) \propto |\vb q|$ as $\vb q \to \vb 0$, so the prefactor $1/\sqrt{\omega_j(\vb q)}$ in Eq. (3.28) diverges. This is not a pathology but reflects real physics: acoustic phonons describe long-wavelength sound waves whose displacement amplitude grows as the wavelength increases. In a finite crystal the smallest nonzero wavevector is $|\vb q_{\min}| \sim 2\pi/L$, which provides a natural infrared cutoff. In the thermodynamic limit $L \to \infty$, the divergent zero-point fluctuations of the displacement manifest themselves physically as the **Debye-Waller factor** (the thermal smearing of Bragg peaks) and, in low dimensions ($d \leq 2$), as the **Mermin-Wagner theorem**: long-range crystalline order is destroyed by the infrared divergence of phonon fluctuations.

{{< box type="insight" >}}

A common refrain in high-energy physics is that *every* quantum field theory is really an effective theory, valid only below some UV cutoff whose nature is unknown. In condensed matter, the situation is reversed: the UV cutoff (the lattice) is known, physical, and unambiguous, while the IR sector carries the interesting physics: phase transitions, broken symmetries, and the stability of long-range order. This is unambiguous proof that **condensed matter quantum field theory is the best quantum field theory**.

{{< /box >}}
