---
title: "The General Solid State Hamiltonian"
section: "2.1"
description: "Atomic units from the hydrogen atom, the full non-relativistic Hamiltonian of nuclei and electrons, and the small mass ratio m/M that separates their motion."
minutes: 15
weight: 10
---
## 2.1.1 Atomic units

Before we write down the Hamiltonian of a solid, we fix the scales on which its electrons live. In the hydrogen atom an electron confined to a region of size $a$ has a kinetic energy of order $\hbar^2/(ma^2)$ and a Coulomb energy of order $-e^2/a$. The sum is minimal for $a$ of the order of the **Bohr radius**

$$
\begin{align}
a_0 \;=\; \frac{\hbar^{2}}{m\,e^{2}} \;\approx\; 0.53\,\text{Å} , \tag{2.1}
\end{align}
$$

where both energies are of the order of the **Hartree energy**

$$
\begin{align}
E_h \;=\; \frac{e^{2}}{a_0} \;=\; \frac{m\,e^{4}}{\hbar^{2}} \;=\; 2\,\text{Ry} \;\approx\; 27.2\,\text{eV} . \tag{2.2}
\end{align}
$$

Interatomic distances in solids are a few $a_0$, and electronic energies (binding energies, band widths, Coulomb energies of the valence electrons) are fractions of $E_h$, i.e. electronvolts. Lengths in units of $a_0$ and energies in units of $E_h$ are the **atomic units** of the electronic problem.

## 2.1.2 The Hamiltonian

A solid consists of $N_n$ nuclei and $N_e$ electrons. Nucleus $I = 1,\ldots,N_n$ has mass $M_I$, charge $Z_I e$, position $\vb R_I$ and momentum $\vb P_I$. Electron $i = 1,\ldots,N_e$ has mass $m$, charge $-e$, position $\vb r_i$ and momentum $\vb p_i$. Charge neutrality requires $N_e = \sum_I Z_I$. Without relativistic effects, spin-orbit coupling and external fields the Hamiltonian is

$$
\begin{align}
H \;=\; T_e \;+\; V_{ee} \;+\; V_{en} \;+\; V_{nn} \;+\; T_n , \tag{2.3}
\end{align}
$$

with the kinetic energies

$$
\begin{align}
T_e \;=\; \sum_{i=1}^{N_e} \frac{\vb p_i^{\,2}}{2 m} ,
\qquad
T_n \;=\; \sum_{I=1}^{N_n} \frac{\vb P_I^{\,2}}{2 M_I} , \tag{2.4}
\end{align}
$$

and the Coulomb interactions between electrons, between electrons and nuclei, and between nuclei,

$$
\begin{align}
V_{ee} \;=\; \frac12\sum_{i\neq j}\frac{e^2}{|\vb r_i - \vb r_j|} ,
\qquad
V_{en} \;=\; -\sum_{i,I}\frac{Z_I\,e^2}{|\vb r_i - \vb R_I|} ,
\qquad
V_{nn} \;=\; \frac12\sum_{I\neq J}\frac{Z_I Z_J\,e^2}{|\vb R_I - \vb R_J|} . \tag{2.5}
\end{align}
$$

We have ordered the terms such that only the last one contains the nuclear momenta. In atomic units, $\vb r_i = a_0\tilde{\vb r}_i$, $\vb R_I = a_0\tilde{\vb R}_I$ and $H = E_h\tilde H$, all Coulomb terms and $T_e$ become dimensionless expressions without parameters, apart from the charge numbers $Z_I$. The nuclear kinetic energy keeps a prefactor,

$$
\begin{align}
\frac{T_n}{E_h} \;=\; -\,\frac12\sum_{I}\frac{m}{M_I}\,\nabla^{2}_{\tilde{\vb R}_I} , \tag{2.6}
\end{align}
$$

with mass ratios between $m/M \approx 5\times10^{-4}$ for the proton and $2\times10^{-6}$ for the heaviest nuclei. The Hamiltonian (2.3) acts on a Hilbert space whose dimension grows exponentially with $N_n + N_e \sim 10^{23}$, and it can be solved neither analytically nor numerically. The small parameter $m/M$ is what makes progress possible.

## 2.1.3 Physical picture: “dogs and fleas”

It is worth pausing on the physical content of the small parameter $m/M$. Electrons and nuclei carry charges of the same order of magnitude, $\mathcal{O}(e)$, and therefore experience Coulomb forces of similar magnitude. Newton's second law then implies that their accelerations differ by precisely the mass ratio,

$$
\begin{align}
M_I\,\ddot{\vb R}_I \;\sim\; m\,\ddot{\vb r}_i , \tag{2.7}
\end{align}
$$

i.e. *the nuclei accelerate roughly three to six orders of magnitude more slowly than the electrons*. On the time scale of nuclear motion the electrons have ample opportunity to relax to the instantaneous ground state of whatever potential the (slowly moving) nuclei generate. A useful mental image is that of *dogs and fleas*: the dogs (nuclei) lumber about, the fleas (electrons) instantaneously rearrange themselves to track the dogs, and from the fleas' point of view the dogs are essentially static at any given moment. This is the physical content of the **adiabatic decoupling** we are about to formalise.
