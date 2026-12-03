---
title: "From the molecule to a Hubbard model"
description: "Hopping and on-site repulsion of a hydrogen lattice taken from H₂ in a minimal basis, the Hubbard model they define, and the lattice it lives on."
minutes: 10
weight: 20
---
## Two numbers from H₂

The lattice of the home page has one hydrogen atom per site and the same distance $R$ between neighbours as the molecule. Its parameters are taken from H₂ in the minimal basis STO-3G, one 1s orbital per atom. The two 1s orbitals overlap, with overlap matrix $S$. The orthonormal orbitals that resemble the atomic ones most are those of Löwdin's symmetric orthogonalisation, $\tilde\phi_i = \sum_j \phi_j \,(S^{-1/2})_{ji}$. In this basis

$$
t = \bra{\tilde\phi_0} h \ket{\tilde\phi_1} , \qquad U = (00|00) = \iint \frac{\abs{\tilde\phi_0(\vb r)}^2\, \abs{\tilde\phi_0(\vb r')}^2}{\abs{\vb r - \vb r'}}\, d^3r\, d^3r' ,
$$

where $h$ is the one-electron Hamiltonian of the molecule (kinetic energy and attraction to both nuclei). $t$ is negative, $U$ is the repulsion of two electrons on the same atom.

{{< pycode has="def hubbard_parameters(" >}}

## The Hubbard model

With these two numbers the lattice is described by the Hubbard model

$$
H = t \sum_{\langle ij \rangle \sigma} \left( c^\dagger_{i\sigma} c_{j\sigma} + c^\dagger_{j\sigma} c_{i\sigma} \right) + U \sum_i n_{i\uparrow} n_{i\downarrow} ,
$$

with one electron per site on average (half filling). The hopping $t$ falls off exponentially with $R$, as the overlap of the orbitals does. The repulsion $U$ hardly changes: it is a property of one atom, between 24 eV at $R = 0.5$ Å and 21 eV at large $R$ (STO-3G overestimates it, the exact 1s orbital gives 17 eV). Their ratio grows by a factor of almost 40 over the range of $R$.

{{< fig src="hubbard_parameters.svg" alt="Left: hopping, half bandwidth and interaction against R. Right: U over D on a logarithmic scale, crossing the Mott transition near R = 2.1 angstrom" caption="**Figure 2:** Left: $\abs{t}$, the half bandwidth $D = 2\sqrt6\,\abs{t}$ and $U$ against the distance $R$. Right: the ratio $U/D$, which decides between metal and insulator. The shaded band marks the Mott transition found in [episode 4](../04-from-metal-to-mott-insulator/)." >}}

## The lattice

Dynamical mean-field theory (DMFT), the method of [episode 3](../03-dmft-with-exact-diagonalisation/), becomes exact for infinitely many neighbours. Its simplest lattice is the Bethe lattice in that limit, with a semicircular density of states of half bandwidth $D$,

$$
\rho(\varepsilon) = \frac{2}{\pi D^2} \sqrt{D^2 - \varepsilon^2} .
$$

We fix $D = 2\sqrt{z}\,\abs{t}$ with $z = 6$ neighbours, the coordination of the simple cubic lattice. Then the second moment of $\rho$, $D^2/4 = z t^2$, is that of a lattice with six neighbours.

{{< box type="side" title="What the model leaves out" >}}
The model keeps the competition between $t$ and $U$ and nothing else. $U$ is the bare repulsion: in a solid the other electrons screen it and reduce it considerably. Only one orbital per atom and only nearest neighbours are kept. A lattice of hydrogen atoms is not stable at ambient pressure either, it would pair up into molecules. The model is a thought experiment that isolates one question: when does a half-filled band stop conducting because the electrons repel each other?
{{< /box >}}
