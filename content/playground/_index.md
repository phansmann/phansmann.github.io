---
title: "Playground"
description: "Interactive physics in the browser: build a tight-binding Hamiltonian on a lattice and watch its bands, density of states and Fermi surface change as you go."
---
Small models that run in your browser, for playing rather than reading. Pick a lattice, set the hoppings, and every view follows while you drag.

{{< sim name="hamiltonian-builder" widget="true" caption="Tight-binding builder with one s orbital per site. Hoppings by neighbour shell, or from the Slater-Koster integral $V_{ss\sigma}(d) = V_{ss\sigma}(d_1)\,(d_1/d)^2$ (Harrison scaling) up to a cutoff. Band structure along the standard high-symmetry path, density of states from a fine k grid with Gaussian broadening, and the Fermi surface in the first Brillouin zone (for 3D lattices its cut with a plane of constant $k_z$)." >}}

## Coming next

- More orbitals per site (p, d) with the full Slater-Koster tables
- Interaction operators: density-density, Kanamori, full spherical Coulomb
- Exact solution of a finite cluster of the same lattice
- Hartree-Fock bands, with pointers to quantum Monte Carlo and dynamical mean-field theory where the browser stops
