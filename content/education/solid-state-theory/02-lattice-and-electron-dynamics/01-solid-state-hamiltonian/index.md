---
title: "The General Solid State Hamiltonian"
section: "2.1"
description: "The full non-relativistic Hamiltonian of nuclei and electrons, its form in atomic units, and the small mass ratio m/M that separates their motion."
minutes: 20
weight: 10
---
The presentation in this section follows Czycholl (2023, Sec. 3.1) closely.

Before we can separate anything, we need to write down what we want to separate. A solid consists of $N_K$ atomic nuclei and $N_e$ electrons. We use the following labels and elementary properties:

- nuclei are indexed by $k=1,\ldots,N_K$, have masses $M_k$, charges $Z_k\,e$ (with $Z_k\in\mathbb{Z}^+$, i.e. in units of the elementary charge $e$), positions $\vb R_k$ and momenta $\vb P_k$;
- electrons are indexed by $i=1,\ldots,N_e$, have mass $m$, charge $-e$, positions $\vb r_i$ and momenta $\vb p_i$.

Charge neutrality of the bulk solid relates the two species:

$$
\begin{align}
N_e \;=\; \sum_{k=1}^{N_K} Z_k . \tag{2.1}
\end{align}
$$

For the special case of a monatomic solid (only one species of nucleus, with charge $Z$) this collapses to $N_e = N_K\, Z$.

The full non-relativistic Hamiltonian of such a system contains the kinetic energies of nuclei and electrons together with all pairwise Coulomb interactions:

$$
\begin{align}
H \;=\; T_K \;+\; T_e \;+\; V_{K\text{-}K} \;+\; V_{e\text{-}e} \;+\; V_{e\text{-}K} , \tag{2.2}
\end{align}
$$

where the kinetic terms read

$$
\begin{align}
T_K \;=\; \sum_{k=1}^{N_K} \frac{\vb P_k^{\,2}}{2 M_k} ,
\qquad
T_e \;=\; \sum_{i=1}^{N_e} \frac{\vb p_i^{\,2}}{2 m} , \tag{2.3}
\end{align}
$$

and the Coulomb interactions are sums over distinct pairs:

$$
\begin{align}
V_{K\text{-}K} \;=\; \sum_{k<l} v_{K\text{-}K}\bigl(\vb R_k - \vb R_l\bigr),
\quad
V_{e\text{-}e} \;=\; \sum_{i<j} v_{e\text{-}e}\bigl(\vb r_i - \vb r_j\bigr),
\quad
V_{e\text{-}K} \;=\; \sum_{i,k} v_{e\text{-}K}\bigl(\vb r_i - \vb R_k\bigr) . \tag{2.4}
\end{align}
$$

Since we are dealing with bare nuclei and bare electrons (no screening, no pseudopotentials, no effective interactions) the elementary pair potentials carry the familiar $1/|\vb r|$ form,

$$
\begin{align}
v_{e\text{-}e}\bigl(\vb r_i - \vb r_j\bigr) &\;=\; \frac{e^2}{|\vb r_i - \vb r_j|} , \notag\\[7pt]
v_{K\text{-}K}\bigl(\vb R_k - \vb R_l\bigr) &\;=\; \frac{Z_k\,Z_l\,e^2}{|\vb R_k - \vb R_l|} , \tag{2.5}\\[7pt]
v_{e\text{-}K}\bigl(\vb r_i - \vb R_k\bigr) &\;=\; -\,\frac{Z_k\,e^2}{|\vb r_i - \vb R_k|} . \notag
\end{align}
$$

$V_{e\text{-}e}$ and $V_{K\text{-}K}$ are repulsive, $V_{e\text{-}K}$ is attractive. Note also what is *not* in this Hamiltonian: no spin-orbit coupling, no relativistic kinematics, no external electromagnetic field, no internal nuclear structure - at the moment there is no need to overcomplicate things.

The Hamiltonian (2.2) to (2.5) looks innocent but is in fact totally unmanageable: it acts on a Hilbert space whose dimension grows exponentially in $N_K + N_e \sim 10^{23}$. No analytic treatment, and no honest numerical one, of the full problem is conceivable. Progress requires identifying a small parameter and organising the calculation as an expansion around the limit in which that parameter vanishes.

## 2.1.1 Atomic units and the small parameter $m/M_k$

To make the relative magnitude of the various contributions to (2.2) apparent, we go to **atomic units**, the natural units of single-atom quantum mechanics. The natural length is the **Bohr radius**

$$
\begin{align}
a_0 \;=\; \frac{\hbar^{2}}{m\,e^{2}} \;\approx\; 0.53\,\text{Å} , \tag{2.6}
\end{align}
$$

and the natural energy is the **Hartree**

$$
\begin{align}
E_0 \;=\; \frac{m\,e^{4}}{\hbar^{2}} \;=\; \frac{e^{2}}{a_0} \;=\; 2\,\text{Ry} \;\approx\; 27.2\,\text{eV} . \tag{2.7}
\end{align}
$$

We now rescale all lengths according to $\vb r = a_0\,\tilde{\vb r}$, $\vb R_k = a_0\,\tilde{\vb R}_k$, so that the position-space derivatives transform as $\nabla_{\vb r} = a_0^{-1}\,\nabla_{\tilde{\vb r}}$ (and similarly for $\nabla_{\vb R_k}$). Using the position representation $\vb p_i = -\mathrm{i}\hbar\,\nabla_{\vb r_i}$, $\vb P_k = -\mathrm{i}\hbar\,\nabla_{\vb R_k}$ in (2.2) and dividing through by $E_0$ yields the dimensionless Hamiltonian

$$
\begin{align}
\frac{H}{E_0} \;=\; -\,\frac{1}{2}\sum_{i}\nabla^{2}_{\tilde{\vb r}_i}
\;-\; \frac{1}{2}\sum_{k} \frac{m}{M_k}\,\nabla^{2}_{\tilde{\vb R}_k}
\;+\; \sum_{i<j} \frac{1}{|\tilde{\vb r}_i - \tilde{\vb r}_j|}
\;+\; \sum_{k<l} \frac{Z_k\,Z_l}{|\tilde{\vb R}_k - \tilde{\vb R}_l|}
\;-\; \sum_{i,k} \frac{Z_k}{|\tilde{\vb r}_i - \tilde{\vb R}_k|} . \tag{2.8}
\end{align}
$$

This is the Hamiltonian (2.2) stripped of all dimensional clutter: the only physical inputs that survive are the nuclear charge numbers $\{Z_k\}$ and the mass ratios $\{m/M_k\}$. All Coulomb terms are now of order unity, the electronic kinetic term is of order unity, and the nuclear kinetic term carries an explicit prefactor

$$
\begin{align}
\frac{m}{M_k} \;\sim\; 10^{-4}\,\text{--}\,10^{-5} , \tag{2.9}
\end{align}
$$

since even for the lightest nucleus (a proton) $M_k/m \approx 1836$. The kinetic energy of the nuclei is therefore parametrically the smallest contribution to $H$, and an expansion in $m/M_k$ around the limit of *infinitely heavy, motionless nuclei* suggests itself.

## 2.1.2 Physical picture: “dogs and fleas”

It is worth pausing on the physical content of the small parameter $m/M_k$. Electrons and nuclei carry charges of the same order of magnitude, $\mathcal{O}(e)$, and therefore experience Coulomb forces of similar magnitude. Newton's second law then implies that their accelerations differ by precisely the mass ratio,

$$
\begin{align}
M_k\,\ddot{\vb R}_k \;\sim\; m\,\ddot{\vb r}_i , \tag{2.10}
\end{align}
$$

i.e. *the nuclei accelerate roughly four to five orders of magnitude more slowly than the electrons*. On the time scale of nuclear motion the electrons have ample opportunity to relax to the instantaneous ground state of whatever potential the (slowly moving) nuclei generate. A useful mental image is that of *dogs and fleas*: the dogs (nuclei) lumber about, the fleas (electrons) instantaneously rearrange themselves to track the dogs, and from the fleas' point of view the dogs are essentially static at any given moment. This is the physical content of the **adiabatic decoupling** we are about to formalise.

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
