---
title: "The Hartree-Fock Approximation"
section: "5.5"
description: "Hartree-Fock as a mean-field decoupling with its self-consistency cycle, and as the best non-interacting Hamiltonian from the minimum of the grand canonical potential, with the Wick theorem and the double counting of the interaction energy."
minutes: 45
weight: 80
---
The Hartree-Fock approximation is the systematic answer to this question. We first derive it as a **mean-field decoupling** of the interaction. A variational principle for the grand canonical potential then shows in which sense it is the best single-particle approximation. In the language of Feynman diagrams it consists of the two first-order diagrams of Fig. 5.10 (the subject of a course on [quantum field theory for condensed matter](../../../quantum-field-theory-in-condensed-matter/)).

{{< fig src="fig5-10.svg" caption="**Figure 5.10:** The two first-order diagrams that make up the Hartree-Fock approximation. Straight lines are electrons, wavy lines the interaction." alt="Two diagrams: an electron line with a closed loop attached by a wavy line (Hartree), and an electron line with a wavy arc between two of its points (Fock)." width="440" >}}

## 5.5.1 Mean-field decoupling

Our target is a Hamiltonian of the general form $H = H_0 + H_{\mathrm{int}}$, written in the single-particle basis in which $H_0$ is diagonal. We collect all single-particle quantum numbers (momentum, band, spin, ...) in one index $k$:

{{< box type="key" >}}
$$
H = \sum_k \varepsilon_k\,\hat n_k + \frac12\sum_{k_1,k_2,k_3,k_4} u_{k_1k_2k_3k_4}\; c^\dagger_{k_1}c^\dagger_{k_2}c_{k_3}c_{k_4} . \tag{5.78}
$$
{{< /box >}}

The idea of mean-field theory is to split every operator into its mean value and a fluctuation, $\hat A = \langle\hat A\rangle + \delta\hat A$, and to neglect products of fluctuations. For a product of two operators this gives

$$
\hat A\hat B \;=\; \langle\hat A\rangle\hat B + \hat A\langle\hat B\rangle - \langle\hat A\rangle\langle\hat B\rangle + \delta\hat A\,\delta\hat B \;\approx\; \langle\hat A\rangle\hat B + \hat A\langle\hat B\rangle - \langle\hat A\rangle\langle\hat B\rangle . \tag{5.79}
$$

The expectation values are taken in the (thermal) state that the approximation itself produces, and we write them as $\langle\ldots\rangle_{\mathrm{eff}}$ from now on. In the interaction term of Eq. (5.78) the four operators can be grouped in two ways into two pairs of one creation and one annihilation operator. Keeping the operators in place and counting a minus sign for each transposition needed to bring a pair together, the decoupling (5.79) of both groupings reads

{{< box type="key" >}}
$$
\begin{align}
c^\dagger_{k_1}c^\dagger_{k_2}c_{k_3}c_{k_4}
\;\longrightarrow\;
\mathrm{MF}\bigl[(c^\dagger_{k_1}c_{k_4})(c^\dagger_{k_2}c_{k_3})\bigr]
- \mathrm{MF}\bigl[(c^\dagger_{k_1}c_{k_3})(c^\dagger_{k_2}c_{k_4})\bigr] , \tag{5.80}
\end{align}
$$
{{< /box >}}

where $\mathrm{MF}[\hat A\hat B] := \langle\hat A\rangle\hat B + \hat A\langle\hat B\rangle - \langle\hat A\rangle\langle\hat B\rangle$ is the right-hand side of (5.79).

The first grouping generates the **Hartree** (direct) term, the second the **Fock** (exchange) term. If the mean-field Hamiltonian conserves the quantum number $k$, like $H_0$, only averages with equal indices survive, $\langle c^\dagger_kc_{k'}\rangle_{\mathrm{eff}} = \delta_{kk'}\langle\hat n_k\rangle_{\mathrm{eff}}$. Because of the symmetry $u_{k_1k_2k_3k_4} = u_{k_2k_1k_4k_3}$ (relabelling the two particles), the two operator terms of each grouping then give the same contribution, which cancels the factor $\tfrac12$ in (5.78). Up to a constant, $H$ is replaced by

{{< box type="key" >}}
$$
\begin{align}
\hat H_{\mathrm{eff}} = \sum_k \tilde\varepsilon_k\,\hat n_k ,
\qquad
\tilde\varepsilon_k = \varepsilon_{k} + \sum_{k'}\bigl(\underbrace{u_{k k'k'k}}_{\text{Hartree}} - \underbrace{u_{k k'k k'}}_{\text{Fock}}\bigr)\,\langle\hat n_{k'}\rangle_{\mathrm{eff}} . \tag{5.81}
\end{align}
$$
{{< /box >}}

Equation (5.81) is the **Hartree-Fock Hamiltonian**. Physically, the electron no longer interacts with every other electron individually but moves in the effective potential created by the average distribution of all the others, as anticipated in [Section 5.1.1](../01-interacting-many-electron-problem/) and [Fig. 5.1](../01-interacting-many-electron-problem/). The dropped constant collects the products $-\langle\hat A\rangle\langle\hat B\rangle$ of both groupings. It equals $-E_{\mathrm{dc}}$ with

$$
\begin{align}
E_{\mathrm{dc}} = \frac12\sum_{k,k'}\bigl(u_{kk'k'k} - u_{kk'kk'}\bigr)\,\langle\hat n_k\rangle_{\mathrm{eff}}\langle\hat n_{k'}\rangle_{\mathrm{eff}} . \tag{5.82}
\end{align}
$$

It does not change the eigenstates, but it matters for the energy (Section 5.5.5). Two properties of $H_{\mathrm{eff}}$ are essential:

- As a single-particle operator, $H_{\mathrm{eff}}$ has only **single Slater determinants** as eigenfunctions. States like the singlet ground state of the Hubbard dimer, [Section 5.4.5](../07-hubbard-dimer-strong-interaction/), are out of reach.
- The occupations $\langle\hat n_{k'}\rangle_{\mathrm{eff}}$ appear *inside* the Hamiltonian. $H_{\mathrm{eff}}$ depends on a density that has to be computed with its own eigenstates. The solution must be **self-consistent**.

{{< sim name="hydrogen" caption="**Interactive:** the hydrogen molecule H$_2$ as a function of the bond length $R$. Left: the energy of the molecule, exact (full configuration interaction) and in restricted Hartree-Fock, which puts both electrons into the same bonding orbital, a single Slater determinant. Near the equilibrium distance the two curves are close. On stretching the bond the Hartree-Fock energy rises far above the exact one: as for the Hubbard dimer at $U \gg t$ ([Section 5.4.5](../07-hubbard-dimer-strong-interaction/)), two separated atoms need a ground state that is not a single Slater determinant. Right: the spectral function of a hydrogen lattice with the same $R$, computed with DMFT, a metal that turns into a Mott insulator. Drag the slider or let it play." >}}

## 5.5.2 The self-consistency cycle

Because $H_{\mathrm{eff}}$ depends on $\langle\ldots\rangle_{\mathrm{eff}}$, the solution is found by an iterative scheme:

1. Initialise the occupations, for example $\langle\hat n_k\rangle^{(0)}_{\mathrm{eff}} = 0$ or the non-interacting values.
2. Solve the single-particle problem $\hat H_{\mathrm{eff}}\bigl[\langle\hat n\rangle^{(\alpha)}_{\mathrm{eff}}\bigr]\ket{\psi^{(\alpha+1)}_i} = E^{(\alpha+1)}_i\ket{\psi^{(\alpha+1)}_i}$.
3. Compute the new occupations $\langle\hat n_k\rangle^{(\alpha+1)}_{\mathrm{eff}} = \frac{1}{Z^{(\alpha+1)}_{\mathrm{eff}}}\sum_i e^{-\beta E^{(\alpha+1)}_i}\mel{\psi^{(\alpha+1)}_i}{\hat n_k}{\psi^{(\alpha+1)}_i}$.
4. If $\langle\hat n_k\rangle^{(\alpha+1)}_{\mathrm{eff}} = \langle\hat n_k\rangle^{(\alpha)}_{\mathrm{eff}}$ within the desired accuracy, the solution is converged. Otherwise return to step 2.

## 5.5.3 Grand canonical potential as a variational functional

The presentation in this and the next subsection follows Czycholl (2023), Sec. 6.3.2, closely.

In thermal equilibrium at temperature $T$ and chemical potential $\mu$ the system is described by the grand canonical potential

$$
\Phi^{H}_{\mathrm{GC}} = E - TS - \mu N = -k_BT\ln Z_{\mathrm{GC}},
\qquad
Z_{\mathrm{GC}} = \Tr e^{-\beta(H - \mu \hat N)},
\qquad \beta = \frac{1}{k_BT} , \tag{5.83}
$$

where the trace runs over the whole Fock space. In the eigenbasis of $H - \mu\hat N$ with eigenvalues $E_i$ it reduces to $Z_{\mathrm{GC}} = \sum_i e^{-\beta E_i}$. The corresponding statistical operator (density matrix) is

$$
\rho_{\mathrm{GC}} = \sum_j p_j\,\dyad{\psi_j}{\psi_j} = \frac{1}{Z_{\mathrm{GC}}}\,e^{-\beta(H - \mu\hat N)},
\qquad
\langle\hat O\rangle_{\mathrm{GC}} = \Tr\bigl(\rho_{\mathrm{GC}}\,\hat O\bigr) , \tag{5.84}
$$

with $p_j = e^{-\beta E_j}/Z_{\mathrm{GC}}$ the probability to find the system in the eigenstate $\ket{\psi_j}$. Now define, for an *arbitrary* statistical operator $\rho$ (Hermitian, positive, $\Tr\rho = 1$), the functional

{{< box type="key" >}}
$$
\Phi[\rho] := \Tr\Bigl(\rho\,\bigl(H - \mu\hat N + k_BT\ln\rho\bigr)\Bigr) . \tag{5.85}
$$
{{< /box >}}

Inserting the equilibrium operator, $\ln\rho_{\mathrm{GC}} = -\beta(H - \mu\hat N) - \ln Z_{\mathrm{GC}}$, gives

$$
\Phi[\rho_{\mathrm{GC}}] = \Tr\Bigl(\rho_{\mathrm{GC}}\bigl(H - \mu\hat N - (H - \mu\hat N) - k_BT\ln Z_{\mathrm{GC}}\bigr)\Bigr) = -k_BT\ln Z_{\mathrm{GC}} = \Phi^H_{\mathrm{GC}} . \tag{5.86}
$$

So what? The point is that the equilibrium operator is the **minimum** of this functional (Mermin 1965, for a proof see Czycholl 2023):

{{< box type="key" >}}
$$
\Phi[\rho_{\mathrm{GC}}] = \Phi^H_{\mathrm{GC}} \;\leq\; \Phi[\rho] \qquad\text{for all } \rho . \tag{5.87}
$$
{{< /box >}}

This is the finite-temperature analogue of the Ritz variational principle. It turns the search for an approximation into a minimisation problem: choose a tractable family of trial operators $\rho$ and pick the member with the smallest $\Phi[\rho]$.

## 5.5.4 The best non-interacting Hamiltonian

The statistical operator of the interacting many-body problem Eq. (5.78) is extremely hard (in practice impossible) to compute. *Idea:* take as trial operators the statistical operators of **non-interacting** Hamiltonians, which are trivial to solve,

{{< box type="key" >}}
$$
H_{\mathrm{eff}} = \sum_k \tilde\varepsilon_k\,\hat n_k,
\qquad
\rho_{\mathrm{eff}} = \frac{1}{Z_{\mathrm{eff}}}\,e^{-\beta(H_{\mathrm{eff}} - \mu\hat N)}, \tag{5.88}
$$
{{< /box >}}

and determine the unknown effective single-particle energies $\tilde\varepsilon_k$ such that $\Phi[\rho_{\mathrm{eff}}]$ is as close as possible to $\Phi[\rho_{\mathrm{GC}}]$. Inserting $\ln\rho_{\mathrm{eff}} = -\beta(H_{\mathrm{eff}} - \mu\hat N) - \ln Z_{\mathrm{eff}}$ into Eq. (5.85), the terms with $\mu\hat N$ cancel and

$$
\Phi[\rho_{\mathrm{eff}}] = \Tr\bigl(\rho_{\mathrm{eff}}\,(H - H_{\mathrm{eff}})\bigr) - k_BT\ln Z_{\mathrm{eff}} = \bigl\langle H - H_{\mathrm{eff}}\bigr\rangle_{\mathrm{eff}} + \Phi^{\mathrm{eff}}_{\mathrm{GC}}
\;\geq\; \Phi^H_{\mathrm{GC}} . \tag{5.89}
$$

Here $\Phi^{\mathrm{eff}}_{\mathrm{GC}} = -k_BT\ln Z_{\mathrm{eff}}$ is the grand canonical potential of the non-interacting system, and

$$
\langle\hat O\rangle_{\mathrm{eff}} = \Tr\bigl(\rho_{\mathrm{eff}}\,\hat O\bigr) = \frac{1}{Z_{\mathrm{eff}}}\Tr\bigl(\hat O\,e^{-\beta(H_{\mathrm{eff}} - \mu\hat N)}\bigr) \tag{5.90}
$$

is the expectation value with respect to the non-interacting $H_{\mathrm{eff}}$. Careful: $\Phi[\rho_{\mathrm{eff}}] \neq \Phi^{\mathrm{eff}}_{\mathrm{GC}}$, because the functional Eq. (5.85) contains the full $H$.

{{< box type="remark" >}}
The meaning of $\langle\ldots\rangle_{\mathrm{eff}}$ depends on temperature. At $T = 0$ it is the expectation value in the ground state of $H_{\mathrm{eff}}$, $\mel{\psi^{\mathrm{eff}}_{\mathrm{gs}}}{\ldots}{\psi^{\mathrm{eff}}_{\mathrm{gs}}}$. At $T \neq 0$ it is the thermal average $\frac{1}{Z_{\mathrm{eff}}}\sum_i e^{-\beta E^{\mathrm{eff}}_i}\mel{\psi^{\mathrm{eff}}_i}{\ldots}{\psi^{\mathrm{eff}}_i}$ over all eigenstates of $H_{\mathrm{eff}} - \mu\hat N$.
{{< /box >}}

Inserting $H$ and $H_{\mathrm{eff}}$ into Eq. (5.89) yields

$$
\Phi[\rho_{\mathrm{eff}}] = \Phi^{\mathrm{eff}}_{\mathrm{GC}} + \sum_k(\varepsilon_k - \tilde\varepsilon_k)\,\langle\hat n_k\rangle_{\mathrm{eff}} + \frac12\sum_{k_1,k_2,k_3,k_4} u_{k_1k_2k_3k_4}\,\bigl\langle c^\dagger_{k_1}c^\dagger_{k_2}c_{k_3}c_{k_4}\bigr\rangle_{\mathrm{eff}} . \tag{5.91}
$$

Before we minimise this with respect to the $\tilde\varepsilon_k$ we need one more tool. Expectation values of products of creation and annihilation operators with respect to a *non-interacting* Hamiltonian decompose into products of expectation values of pairs. This is the **Wick theorem**, which we use here without proof:

{{< box type="key" >}}
$$
\begin{align}
\bigl\langle c^\dagger_{k_1}c^\dagger_{k_2}c_{k_3}c_{k_4}\bigr\rangle_{\mathrm{eff}}
&= \bigl\langle c^\dagger_{k_1}c_{k_4}\bigr\rangle_{\mathrm{eff}}\bigl\langle c^\dagger_{k_2}c_{k_3}\bigr\rangle_{\mathrm{eff}} - \bigl\langle c^\dagger_{k_1}c_{k_3}\bigr\rangle_{\mathrm{eff}}\bigl\langle c^\dagger_{k_2}c_{k_4}\bigr\rangle_{\mathrm{eff}} \notag \\
&= \langle\hat n_{k_1}\rangle_{\mathrm{eff}}\langle\hat n_{k_2}\rangle_{\mathrm{eff}}\,\bigl(\delta_{k_1k_4}\delta_{k_2k_3} - \delta_{k_1k_3}\delta_{k_2k_4}\bigr) . \tag{5.92}
\end{align}
$$
{{< /box >}}

The second line uses that $H_{\mathrm{eff}}$ is diagonal in the quantum number $k$, like $H_0$, so that $\langle c^\dagger_kc_{k'}\rangle_{\mathrm{eff}} = \delta_{kk'}\langle\hat n_k\rangle_{\mathrm{eff}}$. The functional becomes

$$
\Phi[\rho_{\mathrm{eff}}] = \Phi^{\mathrm{eff}}_{\mathrm{GC}} + \sum_k(\varepsilon_k - \tilde\varepsilon_k)\,\langle\hat n_k\rangle_{\mathrm{eff}} + \frac12\sum_{k_1,k_2}\bigl(u_{k_1k_2k_2k_1} - u_{k_1k_2k_1k_2}\bigr)\,\langle\hat n_{k_1}\rangle_{\mathrm{eff}}\langle\hat n_{k_2}\rangle_{\mathrm{eff}} . \tag{5.93}
$$

Now we look for the minimum with respect to $\tilde\varepsilon_k$. The derivative of the first term is

$$
\frac{\partial \Phi^{\mathrm{eff}}_{\mathrm{GC}}}{\partial \tilde\varepsilon_k} = -k_BT\,\frac{1}{Z_{\mathrm{eff}}}\Tr\Bigl(-\beta\,\hat n_k\,e^{-\beta(\sum_{k'}\tilde\varepsilon_{k'}\hat n_{k'} - \mu\hat N)}\Bigr) = \langle\hat n_k\rangle_{\mathrm{eff}} , \tag{5.94}
$$

and it cancels against the explicit derivative of the second term. What remains is

$$
\begin{align}
0 \overset{!}{=} \frac{\partial \Phi[\rho_{\mathrm{eff}}]}{\partial \tilde\varepsilon_k}
&= \sum_{k'}(\varepsilon_{k'} - \tilde\varepsilon_{k'})\,\frac{\partial \langle\hat n_{k'}\rangle_{\mathrm{eff}}}{\partial \tilde\varepsilon_k} \notag \\
&\quad + \frac12\sum_{k_1,k_2}\bigl(u_{k_1k_2k_2k_1} - u_{k_1k_2k_1k_2}\bigr)
\left(\frac{\partial \langle\hat n_{k_1}\rangle_{\mathrm{eff}}}{\partial \tilde\varepsilon_k}\,\langle\hat n_{k_2}\rangle_{\mathrm{eff}} + \langle\hat n_{k_1}\rangle_{\mathrm{eff}}\,\frac{\partial \langle\hat n_{k_2}\rangle_{\mathrm{eff}}}{\partial \tilde\varepsilon_k}\right) . \tag{5.95}
\end{align}
$$

The interaction matrix elements have the symmetry $u_{k_1k_2k_3k_4} = u_{k_2k_1k_4k_3}$ (relabelling the two particles). The bracket $(u_{k_1k_2k_2k_1} - u_{k_1k_2k_1k_2})$ is therefore symmetric under $k_1 \leftrightarrow k_2$, the two terms of the product rule give the same contribution after renaming the summation indices, and we arrive at

$$
0 \overset{!}{=} \sum_{k_1}\frac{\partial \langle\hat n_{k_1}\rangle_{\mathrm{eff}}}{\partial \tilde\varepsilon_k}\,
\underbrace{\Bigl(\varepsilon_{k_1} - \tilde\varepsilon_{k_1} + \sum_{k_2}\bigl(u_{k_1k_2k_2k_1} - u_{k_1k_2k_1k_2}\bigr)\langle\hat n_{k_2}\rangle_{\mathrm{eff}}\Bigr)}_{\text{easy solution if this is zero}} . \tag{5.96}
$$

The condition is fulfilled if the bracket vanishes for every $k_1$, i.e. for $\tilde\varepsilon_k = \varepsilon_k + \sum_{k_2}\bigl(u_{kk_2k_2k} - u_{kk_2kk_2}\bigr)\langle\hat n_{k_2}\rangle_{\mathrm{eff}}$. This is exactly the Hartree-Fock Hamiltonian Eq. (5.81) obtained by the decoupling. Among all single-particle Hamiltonians it therefore gives the best approximation to $\Phi[\rho_{\mathrm{GC}}]$.

## 5.5.5 The Hartree-Fock energy and double counting

The eigenstates of $H_{\mathrm{eff}}$, in particular its ground state, are the best single-Slater-determinant approximations to the eigenstates of the full Hamiltonian. The approximate energy is therefore the expectation value of the *full* Hamiltonian in this state. The decoupling gives it directly: $H$ and $H_{\mathrm{eff}} - E_{\mathrm{dc}}$ differ only by the neglected products of fluctuations, and by the Wick theorem (5.92) the two sides of (5.80) have the same expectation value in the Hartree-Fock state. Hence

{{< box type="key" >}}
$$
\begin{align}
E^{\mathrm{HF}} = \langle H\rangle_{\mathrm{eff}}
= \sum_k\tilde\varepsilon_k\,\langle\hat n_k\rangle_{\mathrm{eff}} - E_{\mathrm{dc}}
= \sum_k\varepsilon_k\,\langle\hat n_k\rangle_{\mathrm{eff}} + E_{\mathrm{dc}} . \tag{5.97}
\end{align}
$$
{{< /box >}}

The sum of the effective single-particle energies of the occupied states,

$$
\begin{align}
\sum_k \tilde\varepsilon_k\,\langle\hat n_k\rangle_{\mathrm{eff}}
= \sum_k\varepsilon_k\,\langle\hat n_k\rangle_{\mathrm{eff}} + 2E_{\mathrm{dc}} , \tag{5.98}
\end{align}
$$

**double counts** the interaction energy: the interaction of electron 1 with electron 2 is contained in $\tilde\varepsilon_{k_1}$ and again in $\tilde\varepsilon_{k_2}$. The constant $-E_{\mathrm{dc}}$ of the decoupling removes one of the two. Whenever single-particle energies are summed to compute the energy, this double counting has to be subtracted.

## References

- N. D. Mermin, Thermal Properties of the Inhomogeneous Electron Gas, *Physical Review* **137**, A1441-A1443 (1965), [doi:10.1103/PhysRev.137.A1441](https://doi.org/10.1103/PhysRev.137.A1441).
- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
