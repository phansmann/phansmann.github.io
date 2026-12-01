---
title: "Fermi Liquid Theory"
weight: 4
description: "Landau's quasi-particles, the phase-space argument for their long lifetime, and the self-energy and spectral function of the Fermi liquid."
---
*Chapter 3 gave us the tools: the single-particle Green's function, the self-energy and the spectral function. We now use them for the most common state of interacting electrons in metals, the Fermi liquid. Its theory goes back to Lev Landau (1956).*

**The two faces of the Green's function.** Like the Roman god Janus, the Green's function of [Chapter 3](../03-greens-functions/) has two faces.

{{< fig src="fig_faces.svg" alt="The Green's function splits into two faces: quasi-particle propagation in the weak-coupling limit and many-body excitations in the strong-coupling limit." >}}

In the strong-coupling limit it is a record of the many-body excitations of the system. This face we have seen in the Lehmann representation of Sec. 3.4 and in the spectrum of the two-site Hubbard model (Exercise 3.5). In the weak-coupling limit it describes the propagation of a particle through the system, as in Sec. 3.1.2. For this second face we need to become more specific about what it is that propagates. This is the subject of this chapter. We start from weak coupling and treat fermions only.

{{< box type="key" >}}
**Warning.** Fermi liquid theory is a phenomenological theory. It starts from a hypothesis and derives predictions from it, and these predictions may or may not be confirmed by experiment.
{{< /box >}}
