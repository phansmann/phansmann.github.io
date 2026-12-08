---
title: "Quantum Field Theory in Condensed Matter"
short: "QFT in Condensed Matter"
semester: "Winter term 2026/27"
status: "Now running"
poster: "posters/qft.svg"
description: "Second quantization, models of correlated electrons, Green's functions, Fermi liquid theory, and perturbation theory with Feynman diagrams. The lecture notes in short study units, with interactive figures and a self-assessment for every chapter."
notesVersion: "8 December 2026"
# Converted from the notes repository at the commit recorded in data/notes-sources.yaml (qft).
layout: "course"
# Address printed in the lecture notes PDF
aliases: ["/teaching/quantum-field-theory-in-condensed-matter/"]
weight: 10
cascade:
  - target: {kind: section}
    layout: "chapter"
  - target: {kind: page}
    layout: "lesson"
---
## Introduction

**Goal of the course.** This course provides the foundation to understand, and to perform research on, **quantum many-body systems**. You may ask why we need field-theoretical machinery for this in condensed matter physics. Recall what the first course in quantum mechanics was about: essentially **one particle in a potential**. The free particle, the potential well, the harmonic oscillator, and the hydrogen atom are all problems of this type. A piece of condensed matter, by contrast, consists of $\mathcal O(10^{23})$ particles (electrons and nuclei) that **interact** with each other.

Sometimes, the interacting problem can be reduced to an **effective single-particle theory**: each particle moves in the **mean field** produced by all the others, and the interactions are replaced by an effective potential. Band theory, Hartree-Fock, and, in a less strict sense, density functional theory are of this type, and for many purposes they work remarkably well. The most interesting phenomena of condensed matter (which is of course a totally subjective opinion), however, are those that *cannot* be captured in this way: **emergent phenomena** such as collective excitations, magnetism, the Mott insulator, or superconductivity.

{{< box type="remark" >}}
Think of a single neuron in isolation: nothing too fancy about it. $\sim 10^{11}$ interacting neurons, on the other hand, make a brain, whose collective dynamics is not captured by *a single neuron in the mean field of all the others*. P. W. Anderson condensed this observation into the slogan *“More is different”* (Anderson 1972). At each level of complexity, new properties emerge that are not visible in the constituents.
{{< /box >}}

In condensed matter we encounter a huge zoo of emerging **quasi-particles and their interactions**, for example electrons dressed (renormalised) by their interaction with all other electrons (and holes) and with the lattice. The situation is remarkably similar to particle physics. Consider the absorption of light in a solid (Fig. 1): a photon is annihilated and creates a quasi-electron above and a quasi-hole below the Fermi level. Particles are created and destroyed, and the particle number of each species is *not* conserved. A suitable theory must be able to deal with such processes, i.e., with states of varying particle number, i.e., with the **grand-canonical ensemble**. This is precisely what the formalism of **second quantization** ([Chapter 1](01-second-quantization/)) provides, and it is the language we need to learn before proceeding.

{{< fig src="fig-intro.svg" caption="**Figure 1:** Light (wavy line) is absorbed and creates a pair of a quasi-electron and a quasi-hole. Both arrows mark outgoing quasi-particles. Such processes do not conserve the number of particles of each species." alt="A wavy photon line ends at a vertex from which a quasi-electron and a quasi-hole line leave." width="330" >}}

**Scope of this course.** The tentative outline is:

- (i) **Second quantization** and **effective many-body models** (local interactions in atoms and ions, lattice models),
- (ii) **Green's functions** and the tools from complex analysis needed to handle them,
- (iii) **Perturbation theory and Feynman diagrams** (Wick's theorem, linked-cluster theorem, Matsubara sums),
- (iv) **Linear response theory**.

**Literature.** The course does not follow a single textbook. Useful references (in no particular order) are Zagoskin (1998), Schwabl (2008), Mattuck (1992), Fetter and Walecka (2003), Coleman (2015), Altland and Simons (2010), and Abrikosov, Gorkov, and Dzyaloshinski (1975).

### References

- A. A. Abrikosov, L. P. Gorkov, and I. E. Dzyaloshinski, *Methods of Quantum Field Theory in Statistical Physics* (Dover Publications, New York, 1975).
- A. Altland and B. Simons, *Condensed Matter Field Theory*, 2nd edition (Cambridge University Press, Cambridge, 2010).
- P. W. Anderson, More Is Different, *Science* **177**, 393-396 (1972).
- P. Coleman, *Introduction to Many-Body Physics* (Cambridge University Press, Cambridge, 2015).
- A. L. Fetter and J. D. Walecka, *Quantum Theory of Many-Particle Systems* (Dover Publications, Mineola, NY, 2003).
- R. D. Mattuck, *A Guide to Feynman Diagrams in the Many-Body Problem*, 2nd edition (Dover Publications, New York, 1992).
- F. Schwabl, *Advanced Quantum Mechanics*, 4th edition (Springer, Berlin, Heidelberg, 2008).
- A. M. Zagoskin, *Quantum Theory of Many-Body Systems: Techniques and Applications*, Graduate Texts in Contemporary Physics (Springer, New York, 1998), [doi:10.1007/978-1-4612-0595-1](https://doi.org/10.1007/978-1-4612-0595-1). 2nd edition: Graduate Texts in Physics (Springer, Cham, 2014), [doi:10.1007/978-3-319-07049-0](https://doi.org/10.1007/978-3-319-07049-0).
