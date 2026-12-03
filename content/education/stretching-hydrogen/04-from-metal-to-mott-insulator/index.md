---
title: "From metal to Mott insulator"
description: "The spectral function and the quasi-particle weight as the hydrogen lattice is stretched, exact diagonalisation against the iterated perturbation theory of the home page, and what the model leaves open."
minutes: 10
weight: 40
---
## The spectra

The script runs the loop of [episode 3](../03-dmft-with-exact-diagonalisation/) for distances from $R = 0.5$ Å to $2.8$ Å, each time starting from the bath of the previous $R$. It thus follows the metallic solution as far as it exists. Figure 3 shows the spectral function of the lattice next to that of the home-page animation, which uses the same model with iterated perturbation theory (IPT) as impurity solver. IPT is second-order perturbation theory in $U$, evaluated with the bath Green's function, and interpolates correctly between weak coupling and the atomic limit.

{{< fig src="spectra.webp" alt="Two colour maps of the spectral function against R and energy: a broad band that narrows into a quasi-particle peak and two side bands, then splits into two Hubbard bands with a gap" caption="**Figure 3:** Spectral function $A(\omega)$ of the lattice against $R$, each $R$ scaled to its own maximum. Left: exact diagonalisation with SOLAX (five bath orbitals, broadening $0.03\,D$). Right: iterated perturbation theory (home page)." >}}

At small $R$ the band is about as wide as the bare one, $2D \approx 150$ eV at $R = 0.5$ Å, and the electrons are hardly correlated. As $R$ grows, $D$ shrinks while $U$ stays: weight moves from the band into two Hubbard bands at $\omega \approx \pm U/2 \approx \pm 10.6$ eV, and only a narrow quasi-particle peak remains at the Fermi level. Between $R = 2.05$ Å and $2.10$ Å the peak disappears and a gap opens. That is the Mott transition: the band is half filled, yet the lattice does not conduct, because hopping onto an occupied site costs $U$.

## The quasi-particle weight

{{< fig src="z.svg" alt="Quasi-particle weight against R for exact diagonalisation and iterated perturbation theory: both start near 1 and drop to zero near R = 2.1 angstrom" caption="**Figure 4:** Quasi-particle weight $Z$. The two solvers agree up to $R \approx 1.3$ Å, where $Z$ is still above 0.7. Closer to the transition exact diagonalisation gives a smaller $Z$." >}}

Both solvers lose the metal between $U/D = 3.18$ ($R = 2.05$ Å) and $U/D = 3.46$ ($R = 2.10$ Å). The most accurate solvers place this end point of the metallic solution, $U_{c2}$, at $2.94\,D$ (numerical renormalisation group, R. Bulla, Phys. Rev. Lett. 83, 136 (1999)). The same paper gives $3.3\,D$ for IPT, inside the interval found here. For exact diagonalisation the interval lies above $2.94\,D$ because the bath is small and fitted.

## Exact solver, approximate bath

The two columns of Figure 3 differ in a characteristic way. IPT gives smooth Hubbard bands, but its self-energy is an approximation. Exact diagonalisation solves its impurity exactly, but the impurity has only five bath orbitals: its Green's function consists of a few poles, and the Hubbard bands break up into stripes. Low energies, where the fit is best, come out reliably, as $Z$ shows. More bath orbitals make the stripes finer, at the price of a larger Hilbert space: seven bath orbitals already need 4900 determinants for the ground state.

{{< box type="side" title="What the calculation does not ask" >}}
The loop looks for a paramagnetic solution: spin up and spin down are treated alike. At half filling on a lattice like this one, the true ground state at large $U$ is an antiferromagnet, which a calculation with two sublattices would find. The loop also only follows the metal from small $R$. Coming from the insulator, the insulating solution survives down to a smaller $U_{c1} \approx 2.5\,D$ (same reference), and between $U_{c1}$ and $U_{c2}$ both solutions coexist.
{{< /box >}}

{{< box type="exercise" title="Things to try with the script" >}}
1. Set `N_BATH = 3` and `N_BATH = 7`. How do $Z$, the transition and the stripes in the Hubbard bands change, and how long does a run take?
2. Run the distances backwards, from $R = 2.8$ Å down, starting from the insulator. Where does the gap close? This locates $U_{c1}$.
3. Change the fictitious inverse temperature `BETA` to 50 and 200. Which results depend on it?
{{< /box >}}
