---
title: "Solid State Theory"
short: "Solid State Theory"
semester: "Summer term 2026"
status: "Full course"
poster: "posters/tvb.svg"
description: "Crystal lattices, lattice vibrations, electrons in periodic potentials and the many-electron problem. The lecture notes in short study units, with interactive figures and a self-assessment for every chapter."
notesVersion: "1 December 2026"
layout: "course"
# Address printed in the lecture notes PDF
aliases: ["/teaching/solid-state-theory/"]
weight: 20
# Converted from the notes repository at the commit recorded in data/notes-sources.yaml (ssth).
# OFFLINE since 2026-12-02 (copyright check: parts follow Czycholl's textbook closely). The files stay in the
# repository, but nothing of the course is built or listed. To bring it back, delete the two build blocks.
build:
  render: never
  list: never
  publishResources: false
cascade:
  - build:
      render: never
      list: never
      publishResources: false
  - target: {kind: section}
    layout: "chapter"
  - target: {kind: page}
    layout: "lesson"
---
## Introduction

A solid is built from $\mathcal{O}(10^{23})$ atoms: electrons and nuclei interacting through Coulomb forces. A direct quantum-mechanical treatment of all degrees of freedom is utterly hopeless. Exploiting the fact that the constituent atoms in a **crystalline** solid are arranged in a strictly periodic pattern certainly helps: the Fourier transform to reciprocal space simplifies the equations and reveals the natural quantum numbers (crystal momentum, band index). But let us be clear from the start: *periodicity does not solve the many-body problem.* After Fourier-transforming, one still faces $\sim10^{23}$ coupled degrees of freedom. The lattice merely provides a cleaner stage on which the true difficulty, the correlated motion of the electrons, plays out.

Progress requires severe additional approximations. On the one hand, **mean-field** theories such as Hartree-Fock (for molecules) or Density Functional Theory (DFT, for solids) replace the interacting many-electron problem by an effective single-particle problem. On the other hand, one can distil the essential low-energy physics into radically minimalist lattice models (Hubbard, Heisenberg, $t$-$J$, and others) obtained via energy renormalisation, and attack these with the machinery of statistical mechanics and quantum field theory. Both routes are indispensable; neither is exact.

Fortunately, it turns out that mean-field theories work remarkably well for the calculation of *some* properties: equilibrium geometries, elastic constants, phonon spectra, band structures of weakly correlated materials. DFT in particular has become a true workhorse: it is used daily by engineers in companies and research labs for computational materials design. Unfortunately, however, the practical success of these effective single-particle methods leads to a **dangerous illusion**. It suggests to beginners that solid state theory essentially ends with the Bloch theorem and energy bands, and that everything beyond is merely engineering. *This is completely wrong.*

{{< fig src="h2_diss_curve.png" width="420" alt="Energy in hartree against the H-H distance in angstrom from 0.5 to 3.5. The solid experimental curve has its minimum near 0.74 and levels off at about 0.17 hartree. The dashed Hartree-Fock curve follows it near the minimum and then keeps rising far above it." caption=`**Figure 1:** Dissociation curve of the hydrogen molecule H$_2$: total energy as a function of inter-atomic distance. The black curve is the experimental result; the red dashed curve is Hartree-Fock. Near the equilibrium bond length ($\sim 0.74\,$Å) the agreement is reasonable, but Hartree-Fock fails qualitatively at large separations, predicting an energy far too high. DFT with standard functionals would not perform much better. If mean-field theory already fails for *two* electrons in H$_2$, one should not expect it to capture the physics of $10^{23}$ strongly interacting electrons in a solid.` >}}

To see why, consider the simplest possible molecule: H$_2$, two protons and two electrons. Figure 1 shows the dissociation curve: total energy versus inter-atomic distance. Near the equilibrium bond length Hartree-Fock does a reasonable job, but as the atoms are pulled apart it fails *qualitatively*: it cannot correctly describe the dissociation into two neutral hydrogen atoms. The reason is profound. The true quantum-mechanical ground state of H$_2$ at large separation is a superposition of configurations in which the two electrons are **correlated**: the wavefunction is *not* simply a product (Slater determinant) of two solutions to the single-particle problem.[^1] If mean-field theory already breaks down for *two* electrons in H$_2$, one should not expect it to faithfully capture the physics of $10^{23}$ strongly interacting electrons in a solid.

{{< sim name="hydrogen" caption=`Interactive companion to Figure 1. Drag the bond length $R$ or press Play. Left: the energy of H$_2$ in eV, measured from two separated hydrogen atoms, exact (solid, full configuration interaction) and in restricted Hartree-Fock (dashed), both in the correlation-consistent double-zeta basis set cc-pVDZ. The exact curve takes the role of the experiment in Figure 1, which shifts each curve so that its minimum lies at zero. Near the equilibrium bond length the two curves run nearly parallel. As the bond is stretched, the exact energy approaches zero, the energy of two neutral atoms, while Hartree-Fock rises several eV above it. Right: a lattice of hydrogen atoms at the same distance $R$, described by a Hubbard model whose hopping $t$ and on-site interaction $U$ are taken from H$_2$, solved with dynamical mean-field theory (iterated perturbation theory, six neighbours). In the solid the same stretching turns a metal into a Mott insulator, one of the correlated states named below.` >}}

Electron correlation is what makes condensed matter physics challenging, but it is also what makes it genuinely *interesting*. Correlations give rise to **emergent**[^2] behaviour that has no counterpart in the physics of individual atoms: collective magnetism, Mott insulating states, heavy-fermion behaviour, and perhaps most spectacularly, **high-temperature superconductivity**.[^3]

{{< fig src="Meissner_effect_p1390048.webp" width="420" alt="Photograph of a dark cylindrical magnet floating above a frosted dish that holds a superconducting pellet, with cold vapour around it." caption=`**Figure 2:** The Meissner effect: a permanent magnet is expelled from the interior of a superconductor and levitates above it. The sample is a cuprate ceramic of YBa$_2$Cu$_3$O$_7$ (YBCO) cooled below its critical temperature $T_c \approx 93\,$K with liquid nitrogen. This macroscopic quantum phenomenon is a direct consequence of strongly correlated electron physics that no single-particle theory can capture from first principles. Photo: Mai-Linh Doan, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Meissner_effect_p1390048.jpg), licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).` >}}

Figure 2 shows a magnet that levitates above a pellet of the cuprate ceramic YBa$_2$Cu$_3$O$_7$ cooled with liquid nitrogen. The complete expulsion of the magnetic field from the interior of the superconductor (the Meissner effect) is a macroscopic manifestation of a correlated quantum state of $\sim10^{23}$ electrons, and no single-particle theory can derive it from the microscopic Hamiltonian.

**Scope of this course.** We begin with the geometry of **crystals and periodic structures**: Bravais lattices, the reciprocal lattice, and the Fourier transform to $\vb k$-space. We will *not* go deep into group theory, a subject that is indispensable for professional solid-state work but only truly useful once the physical foundations are in place. After establishing the crystallographic language, we separate the dynamics of the heavy nuclei from that of the light electrons via the **Born-Oppenheimer approximation**. We then spend considerable time on **lattice vibrations**: classical normal modes, quantisation into phonons, and the thermodynamics of the harmonic crystal (specific heat, Debye model). Only then do we turn to the **electrons**: the Bloch theorem, energy bands in the nearly-free-electron and tight-binding pictures, Wannier functions, and the electronic classification of solids into metals, semiconductors, and insulators. In the final part of the course we confront the **electron-electron interaction** head-on: **second quantisation**, the Hubbard model on small clusters, the Hartree-Fock approximation, the jellium model, and screening phenomena via the dielectric function.

By the end of the semester you will *not* be able to calculate the critical temperature of the cuprate superconductor in Figure 2: it is one of the great challenges in solid state theory. But you will have built the conceptual and technical foundation for subsequent advanced courses on quantum many-body theory, in which you may come to appreciate that solid state physics at a deeper level is much more like **particle physics** than like materials engineering. Each piece of material can be thought of as a tiny universe, with its own emergent elementary particles and interactions that reveal themselves at low temperatures.

The first part of the course follows the logic of the textbook *Solid State Theory, Vol. 1* by G. Czycholl (Czycholl 2023).

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).

[^1]: Concretely, at large bond length the exact ground state is the covalent (Heitler-London) singlet with one electron on each atom, $|\!\uparrow,\downarrow\rangle - |\!\downarrow,\uparrow\rangle$ (the two entries refer to the two atoms), whereas a single Slater determinant forces equal weight on this covalent configuration and on the unphysical ionic configurations $|\!\uparrow\downarrow,0\rangle + |0,\uparrow\downarrow\rangle$ with both electrons on the same atom.
[^2]: A phenomenon is called *emergent* if it arises from the collective behaviour of many constituents and cannot be understood, even in principle, by studying the individual parts in isolation. Emergence is the hallmark of condensed matter physics: the “elementary particles” of a solid (phonons, magnons, Cooper pairs, anyons) are not present in the microscopic Hamiltonian but emerge from the many-body correlations at low temperatures.
[^3]: “High temperature” here means above the boiling point of liquid nitrogen ($T \approx 77\,$K). While still far below room temperature, this is high enough to make cryogenic applications practical and was long considered impossible before the discovery of the cuprate superconductors in 1986.

