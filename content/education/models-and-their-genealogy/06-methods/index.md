---
title: "Which method for which model"
description: "A short orientation: exact diagonalisation, Hartree-Fock, DMFT and its cluster extensions, lattice quantum Monte Carlo, and the impurity solvers, with their main strength and their main limit."
minutes: 5
weight: 60
---
Writing down a model is not solving it. The Heisenberg, $t$-$J$ and Hubbard models are not solved in two dimensions, and even the Kondo model needed non-perturbative methods. This episode is an orientation only. Its statements are standard knowledge and go beyond the lecture notes, which treat these methods in later chapters or not at all.

| Method | Typical targets | Strength | Limit |
|:--|:--|:--|:--|
| exact diagonalisation (Lanczos) | small clusters of any model, impurity models with a few bath sites | exact eigenstates and spectra, no bias | the Hilbert space grows exponentially ($2^N$ for spins $\tfrac12$, $4^N$ for the Hubbard model), so only small clusters, with finite-size effects |
| Hartree-Fock (static mean field) | weak coupling, ordered phases of any model | cheap, gives symmetry-broken states and a first phase diagram | replaces the interaction by a static one-body potential: no paramagnetic Mott insulator, no Kondo screening, tends to overestimate order |
| dynamical mean-field theory (DMFT) | multi-orbital Hubbard (2.69), periodic Anderson (2.78), with DFT input | maps the lattice onto a self-consistent Anderson impurity model, keeps local quantum fluctuations, describes the Mott transition, exact in the limit of infinite coordination number | the self-energy is local: spatial correlations are lost. Cluster extensions restore short-range correlations at a cost that grows quickly with the cluster size |
| lattice quantum Monte Carlo | Hubbard model at half filling on bipartite lattices, unfrustrated spin models | numerically exact up to statistical errors, large lattices | the fermion sign problem: away from half filling, or with frustration, the statistical error grows exponentially with system size and inverse temperature |
| impurity solvers (numerical renormalisation group, quantum Monte Carlo, exact diagonalisation) | Anderson and Kondo impurity models, DMFT | the full crossover through the Kondo scale ([Fig. 2.9](../../quantum-field-theory-in-condensed-matter/02-models/08-anderson-kondo-scale/)) | cost grows quickly with the number of orbitals and with the complexity of the interaction |

Two connections to the earlier episodes:

- **The interaction operator affects the solver.** The density-density form is popular in quantum Monte Carlo calculations, at the price of the broken spin-rotation invariance discussed in the [interaction episode](../05-interaction-operators/).
- **Exact solutions are special.** The Heisenberg chain (Bethe 1931), the two-dimensional Ising model (Onsager 1944), the Kitaev model and the Falicov-Kimball model in DMFT are exactly solvable. The Hubbard model in two dimensions is not.
