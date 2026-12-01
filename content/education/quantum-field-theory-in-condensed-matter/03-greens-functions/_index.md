---
title: "Green's Functions"
weight: 3
description: "Causal and thermal Green's functions, equation of motion and self-energy, the Lehmann representation and the analytic structure of Green's functions in the complex frequency plane."
---
*The [previous chapter 2](../02-models/) was focused on simplifying the description of a quantum many-body problem by downfolding Hamiltonians to low energy subspaces. This is reasonable as we are usually interested in (near) ground-state properties or low energy excitations.[^1] Often times, however, even the downfolded effective Hamiltonian is impossible to be solved (e.g. the Heisenberg model) through the eigenstates (i.e. the many-body wavefunction) of the Hamiltonian.[^2] But if the wave-function is out of reach, what could we possibly hope to calculate? Experimentally measurable observables of course!*

{{< box type="key" >}}
If you know the exact eigenstates of your Hamiltonian, you can compute any observable and spectrum for a given Hamiltonian.

**BUT:** not all observables require the full knowledge of the many-body eigenstates!
{{< /box >}}

*The central objects to go forward are the $N$-particle Green's functions. We define them at zero and at finite temperature, compute the single-particle one for non-interacting particles, and identify it with the resolvent that we used for the downfolding in [Chapter 2](../02-models/).*

We want to make predictions for an **infinitely large correlated system** (i.e. in the thermodynamic limit). The many-body wave functions are not a reasonable target. The Hilbert space grows exponentially with the number of particles, and for a macroscopic system we can neither compute nor store them. But **we can turn the “bug” (too many particles) into a feature** and exploit statistical physics by computing expectation values and correlation functions:

- What is the average (spin, orbital) density at the point $\vb r$,
  $$
  \expval{\hat n^\lambda_\sigma(\vb r)} = \,?
  \qquad
  \expval{\hat{\vb S}^\lambda(\vb r)} = \,? \tag{3.1}
  $$
- How are the densities at different positions and different times correlated,
  $$
  \expval{\hat n^{\lambda'}_{\sigma'}(\vb r',t')\,\hat n^\lambda_\sigma(\vb r,t)} = \,?
  \qquad
  \expval{\hat{\vb S}^{\lambda'}(\vb r',t')\cdot\hat{\vb S}^\lambda(\vb r,t)} = \,? \tag{3.2}
  $$

Here $\hat n^\lambda_\sigma(\vb r) = \hat\psi^\dagger_{\lambda\sigma}(\vb r)\hat\psi_{\lambda\sigma}(\vb r)$ is the density of electrons with spin $\sigma$ in orbital $\lambda$, and $\hat{\vb S}^\lambda(\vb r) = \frac12\sum_{\sigma\sigma'}\hat\psi^\dagger_{\lambda\sigma}(\vb r)\,\boldsymbol\sigma_{\sigma\sigma'}\,\hat\psi_{\lambda\sigma'}(\vb r)$ the spin density, with the vector $\boldsymbol\sigma$ of Pauli matrices.

As you know second quantization now, you will not be surprised that we name the observables (3.1) single-particle and (3.2) two-particle observables. Computing an $N$-particle observable requires (only) the knowledge of the $N$-particle Green's function.

[^1]: this is true for phenomena of interest to fundamental physics as well as to technological applications: Magnetism, Superconductivity, etc.
[^2]: here one might insert comments on perturbation and mean-field theories on the Hamiltonian level. I won't.
