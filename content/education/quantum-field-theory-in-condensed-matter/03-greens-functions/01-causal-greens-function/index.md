---
title: "The Single-Particle Green's Function I: the causal Green's function"
section: "3.1"
description: "Adding and removing a particle in the many-body ground state, the Heisenberg picture, the grand-canonical average and the time-ordered definition of the causal Green's function."
minutes: 20
weight: 10
---
Basic physical properties in condensed matter are connected to $N$-particle Green's functions. Fortunately, the interpretation and classification of condensed matter, i.e. the determination of the observables of practical interest, requires only the **one- and two-particle Green's functions**. The one-particle Green's function gives the densities (3.1), the two-particle Green's function the density correlations (3.2) (see the [chapter introduction](../)).

Figure 3.1 pictures the many-body system as a sea of particles in its ground state. At time $t$ we insert a particle at $\vb r$ into the many-body system. What is the probability amplitude to extract a particle at $\vb r'$ at the later time $t'$? Or, in the hole version: we extract a particle at $\vb r'$ at time $t'$. What is the amplitude to fill the hole again at $\vb r$ at the later time $t$?

{{< fig src="fig3-1.svg" alt="Two panels: a particle added to and removed from a sea of particles, and the hole version" caption=`**Figure 3.1:** The one-particle Green's function as addition and removal of a particle. The many-body system is a sea of particles in its ground state. (a) A particle is added at $(\vb r,t)$ and one is removed at $(\vb r',t')$ with $t'>t$. (b) The hole version: a particle is removed at $(\vb r',t')$, and the hole it leaves is filled at $(\vb r,t)$ with $t>t'$. The dashed lines indicate the propagation through the system. The picture follows an idea of Zagoskin (1998).` >}}

## 3.1.1 Definition: the causal Green's function

The **causal Green's function** is defined as

{{< box type="key" >}}
$$
G_c(\vb r',t';\vb r,t) := -i\,\expval{\hat\psi(\vb r',t')\,\hat\psi^\dagger(\vb r,t)}\,\theta(t'-t) \;-\; i\zeta\,\expval{\hat\psi^\dagger(\vb r,t)\,\hat\psi(\vb r',t')}\,\theta(t-t') , \tag{3.3}
$$
{{< /box >}}

with $\zeta = -1$ for fermions and $\zeta = +1$ for bosons, as in [Chapter 1](../../01-second-quantization/). Spin and orbital indices are suppressed, they can be read as part of $\vb r$. The field operators $\hat\psi(\vb r)$, $\hat\psi^\dagger(\vb r)$ of Eq. (1.33) are fine, but what is the meaning of their time argument? Time-dependent creation and annihilation operators are the operators of the **Heisenberg picture**,

{{< box type="key" >}}
$$
\hat\psi(\vb r,t) := e^{i\hat Ht}\,\hat\psi(\vb r)\,e^{-i\hat Ht},
\qquad
\hat\psi^\dagger(\vb r,t) := e^{i\hat Ht}\,\hat\psi^\dagger(\vb r)\,e^{-i\hat Ht} . \tag{3.4}
$$
{{< /box >}}

The brackets denote the ground-state expectation value at zero temperature, $\expval{\ldots} = \mel{\mathrm{GS}}{\ldots}{\mathrm{GS}}$. At finite temperature they denote the grand-canonical average

$$
\expval{\ldots} = \frac{\Tr\bigl(\ldots\, e^{-\beta(\hat H - \mu\hat N)}\bigr)}{\mathcal Z},
\qquad
\mathcal Z = \Tr\bigl(e^{-\beta(\hat H - \mu\hat N)}\bigr) , \tag{3.5}
$$

with the chemical potential $\mu$, the inverse temperature $\beta = 1/(k_BT)$ (in units of an inverse energy, e.g. eV$^{-1}$) and the partition function $\mathcal Z$. The grand-canonical ensemble is the natural one here (Fig. 3.2), since the Green's function connects states with $N$ and $N\pm1$ particles.

{{< fig src="fig3-2.svg" alt="A system in a heat bath with a closed wall, and a system in a reservoir with an open wall" caption=`**Figure 3.2:** Canonical and grand-canonical ensemble. (a) The closed wall lets heat pass between system and bath, but the number of particles is fixed. (b) The open wall lets heat and particles pass between system and reservoir, the chemical potential $\mu$ fixes their average number.` >}}

**From now on we always assume $-\mu\hat N$ to be included in $\hat H$.**

In the Schrödinger picture the first term of Eq. (3.3) reads

$$
G_c(\vb r',t';\vb r,t) = -i\,\Bigl\langle\,
\underbrace{e^{i\hat Ht'}\,\hat\psi(\vb r')}_{\text{final}}\;
\underbrace{e^{-i\hat H(t'-t)}}_{\text{propagation}}\;
\underbrace{\hat\psi^\dagger(\vb r)\,e^{-i\hat Ht}}_{\text{initial}}
\,\Bigr\rangle\,\theta(t'-t) \;+\;\ldots \tag{3.6}
$$

Read from right to left: the initial state evolves up to the time $t$, a particle is added at $\vb r$, the state with one extra particle propagates for the time $t'-t$, a particle is removed at $\vb r'$, and the result is projected onto the initial state evolved up to $t'$. The second term describes the propagation of a hole in the same way.

Experiments that measure these processes are photoemission spectroscopy (PES), which removes an electron from the solid, and inverse photoemission spectroscopy (IPES), which adds one (Fig. 3.3). The precise relation between the Green's function and the measured intensities follows from the spectral representation later in this chapter.

{{< fig src="fig3-3.svg" alt="Two space-time diagrams: hole propagation measured by photoemission and electron propagation measured by inverse photoemission" caption=`**Figure 3.3:** The two time orderings of the causal Green's function (3.3). Left: an electron is removed at $(\vb r,t)$ and the hole propagates to $(\vb r',t')$, the process of photoemission spectroscopy (PES). Right: an electron is added at $(\vb r,t)$ and propagates to $(\vb r',t')$, the process of inverse photoemission.` >}}

**A more compact notation.** With the **time-ordering operator** $\hat T_t$, which puts the operator with the later time argument to the left and gives a factor $\zeta$ when it exchanges the two operators,

$$
\hat T_t\,\hat A(t')\hat B(t) \equiv \theta(t'-t)\,\hat A(t')\hat B(t) + \zeta\,\theta(t-t')\,\hat B(t)\hat A(t') , \tag{3.7}
$$

the definition (3.3) becomes

{{< box type="key" >}}
$$
G_c(\vb r',t';\vb r,t) = -i\,\expval{\hat T_t\,\hat\psi(\vb r',t')\,\hat\psi^\dagger(\vb r,t)} . \tag{3.8}
$$
{{< /box >}}

The density (3.1) is the equal-time limit with the creation operator taken later, $\expval{\hat n(\vb r)} = i\zeta\,G_c(\vb r,t;\vb r,t+0^+)$, since then only the second term of Eq. (3.3) survives.

## References

- A. M. Zagoskin, *Quantum Theory of Many-Body Systems: Techniques and Applications*, Graduate Texts in Contemporary Physics (Springer, New York, 1998), [doi:10.1007/978-1-4612-0595-1](https://doi.org/10.1007/978-1-4612-0595-1). 2nd edition: Graduate Texts in Physics (Springer, Cham, 2014), [doi:10.1007/978-3-319-07049-0](https://doi.org/10.1007/978-3-319-07049-0).
