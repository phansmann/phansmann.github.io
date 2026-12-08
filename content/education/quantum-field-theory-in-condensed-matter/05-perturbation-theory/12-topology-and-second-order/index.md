---
title: "Higher Orders I: topology and the ten diagrams of second order"
section: "5.6"
description: "When two diagrams are the same, why the order of insertions along a line matters, and the ten second-order diagrams of the Green's function sorted into repetitions, dressed lines and new diagrams."
minutes: 15
weight: 120
---
## 5.6.1 Topologically different diagrams

Remember rule (i) of [Sec. 5.4.2](../08-feynman-rules/): in order $n$ we take $n$ wavy lines and $2n+1$ propagator lines and draw all diagrams that are fully connected and topologically different. How can you tell whether two diagrams of a Green's function are topologically different? Fix each diagram at its **end points**, which correspond to the creator and the annihilator with the external momentum and frequency. If two diagrams can be transformed into one another by simple bending, stretching and rotating of the propagator lines and the wavy lines, without changing any vertex, they are **topologically equivalent**. They stand for the same contractions and are drawn only once. Figure 5.10 shows examples.

Two remarks help in practice. First, a point where two lines merely cross in the drawing is not a vertex. Second, the order of the pieces along a propagator line matters, because the end points are fixed: a Hartree insertion followed by a Fock insertion is a different diagram than the two in reverse order. Both have the same value, since all factors are numbers in momentum and frequency space, but they are different contractions and both count.

{{< fig src="fig5-10.svg" alt="Four rows of diagrams with fixed end points c-dagger and c (green crosses), each row showing two or three drawings joined by a hat-equals sign: the Hartree diagram bent in different ways, the Fock diagram, a diagram whose two wavy lines cross at a point that is not a vertex, and a Fock insertion inside a Fock diagram. A box on the right: a Hartree insertion followed by a Fock insertion is not equal to the reverse order." caption=`**Figure 5.10:** Topologically equivalent diagrams ($\widehat{=}$). The end points (crosses) are fixed, and all lines may be bent, stretched and rotated. Rows 1 and 2: the Hartree and the Fock diagram. Row 3: a point where two wavy lines cross is not a vertex. Row 4: a Fock insertion inside a Fock diagram. Box: the order of two insertions along the line cannot be changed, and these two diagrams are different.` >}}

## 5.6.2 The second order: three types of diagrams

In second order we have two wavy lines and five propagator lines, and we can draw ten topologically different diagrams for the Green's function (Fig. 5.11, [Exercise 5.5](../problems/)). The diagrams of this order, and of any higher order, fall into one of three categories:

- **Type A**: repetitions of previous orders. They lead to the definition of self-energy diagrams and to the Dyson equation ([Secs. 5.6.3 and 5.6.4](../13-dyson-equation-and-self-energy/)).
- **Type B**: dressed propagator lines, where an internal line of a diagram of lower order carries an insertion of lower order itself. They lead to the principle of self-consistency ([Sec. 5.7](../14-skeleton-diagrams/)).
- **Type C**: qualitatively new diagrams.

{{< fig src="fig5-11.svg" alt="Three framed groups of second-order diagrams. Type A, four diagrams: two Hartree insertions, two Fock insertions, Hartree then Fock, Fock then Hartree, one after the other along the line. Type B, four diagrams: a Hartree loop with a Hartree or a Fock insertion on it, a Fock line with a Hartree insertion, a Fock insertion inside a Fock diagram. Type C, two diagrams: the bubble with a loop between two wavy lines, and the exchange diagram with crossed wavy lines." caption=`**Figure 5.11:** The ten diagrams of the Green's function in second order. Type A: repetitions of the first-order diagrams. Type B: a first-order diagram inserted into the internal line of a first-order diagram. Type C: new diagrams.` >}}
