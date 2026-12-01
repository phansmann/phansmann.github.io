---
title: "The Formalism of Second Quantization III: one- and two-particle operators"
section: "5.2"
description: "The universal second-quantised form of one-particle operators (kinetic energy, external potential, spin) and of two-particle operators, with the Coulomb interaction in the momentum basis."
minutes: 30
weight: 40
---
## 5.2.7 One-particle operators

*From here on we set $\hbar = 1$; factors of $\hbar$ are restored on dimensional grounds.* A **one-particle operator** acts on one single-particle wave function in the Slater determinant at a time, and is therefore a sum over a single particle index:

$$
\hat O^{(1)} = \hat o^{(1)}_1 + \cdots + \hat o^{(1)}_{N_e} = \sum_{i=1}^{N_e} \hat o^{(1)}_i . \tag{5.26}
$$

In a given single-particle basis $\{\ket{\lambda_\alpha}\}$, each term $\hat o^{(1)}_i$ has the same matrix representation, because by indistinguishability the matrix elements depend on the quantum numbers but *not* on the particle index $i$:

$$
o^{(1)}(\alpha,\beta) := \mel{\lambda_\alpha}{\hat o^{(1)}}{\lambda_\beta} = \int \dd^3x'\,\dd^3x\; \varphi^*_{\lambda_\alpha}(\vb x')\,\hat o^{(1)}(\vb x',\vb x)\,\varphi_{\lambda_\beta}(\vb x) , \tag{5.27}
$$

where the last expression evaluates the matrix element in the real-space basis. We may therefore write

$$
\hat O^{(1)} = \sum_{\alpha,\beta} o^{(1)}(\alpha,\beta)\;\underbrace{\sum_{i=1}^{N_e}\dyad{\lambda_\alpha}{\lambda_\beta}^{(i)}}_{\text{operator}} . \tag{5.28}
$$

It remains to evaluate how the operator $\sum_i \dyad{\lambda_\alpha}{\lambda_\beta}^{(i)}$ acts on a Slater determinant. Writing out the determinant [Eq. (5.9)](../02-second-quantization-fock-space/) and acting term by term, the projector $\dyad{\lambda_\alpha}{\lambda_\beta}^{(i)}$ tests whether particle $i$ is in state $\lambda_\beta$ and, if so, switches it to $\lambda_\alpha$. Summing over all particles and over all permutations, the net effect is to remove one particle from $\lambda_\beta$ and add one to $\lambda_\alpha$, with exactly the occupation factors $n_{\lambda_\beta}(1 - n_{\lambda_\alpha})$ and signs that the operator $c^\dagger_{\lambda_\alpha} c_{\lambda_\beta}$ produces:

$$
\sum_{i=1}^{N_e}\dyad{\lambda_\alpha}{\lambda_\beta}^{(i)}\,\ket{\ldots n_{\lambda_\alpha} \ldots n_{\lambda_\beta}\ldots} = c^\dagger_{\lambda_\alpha} c_{\lambda_\beta}\,\ket{\ldots n_{\lambda_\alpha} \ldots n_{\lambda_\beta}\ldots} . \tag{5.29}
$$

Hence **every one-particle operator** takes the universal form

{{< box type="key" >}}
$$
\hat O^{(1)} = \sum_{\alpha,\beta} o^{(1)}(\alpha,\beta)\; c^\dagger_{\lambda_\alpha} c_{\lambda_\beta} . \tag{5.30}
$$
{{< /box >}}

The scalar $o^{(1)}(\alpha,\beta)$ (the matrix element) carries all the physics specific to the operator and the basis; the operator content is universally “annihilate $\beta$, create $\alpha$”.

**Example (a): kinetic energy.** For $\hat H_{\mathrm{kin}} = \sum_i \vb p_i^2/2m$, work in the plane-wave (momentum) basis $\ket{\vb p}$. Here and in the following we use **box normalisation**: the system occupies a finite volume $V$ with periodic boundary conditions, so that the momenta $\vb p$ are discrete (as in [Chapter 4](../../04-noninteracting-electrons/)), sums over $\vb p$ are ordinary sums, and

$$
\braket{\vb r}{\vb p} = \frac{1}{\sqrt V}\,e^{i\vb p\cdot\vb r},
\qquad
\braket{\vb p}{\vb p'} = \frac{1}{V}\int_V \dd^3r\; e^{-i(\vb p - \vb p')\cdot\vb r} = \delta_{\vb p,\vb p'} . \tag{5.31}
$$

The matrix element of the kinetic energy is diagonal,

$$
t(\vb p,\vb p') = \mel{\vb p}{\frac{\hat{\vb p}^2}{2m}}{\vb p'} = \frac{\vb p^2}{2m}\,\delta_{\vb p,\vb p'} , \tag{5.32}
$$

so the kinetic energy is simply the dispersion times the number operator,

$$
\boxed{\;\hat H_{\mathrm{kin}} = \sum_{\vb p}\frac{\vb p^2}{2m}\,c^\dagger_{\vb p} c_{\vb p} = \sum_{\vb p}\varepsilon_{\vb p}\,\hat n_{\vb p}\;},
\qquad \varepsilon_{\vb p} = \frac{\vb p^2}{2m} , \tag{5.33}
$$

diagonal in its own momentum eigenbasis.

**Example (b): external potential.** For $\hat V_{\mathrm{ext}} = \sum_i V(\vb r_i)$ we insert two real-space resolutions of the identity and use that the potential is diagonal in real space, $\mel{\vb r}{V(\hat{\vb r})}{\vb r'} = V(\vb r)\,\delta^3(\vb r - \vb r')$. The momentum-basis matrix element is then the Fourier coefficient of the potential,

$$
\begin{align}
V(\vb p,\vb p') = \mel{\vb p}{V(\hat{\vb r})}{\vb p'}
&= \int \dd^3r\,\dd^3r'\;\braket{\vb p}{\vb r}\mel{\vb r}{V(\hat{\vb r})}{\vb r'}\braket{\vb r'}{\vb p'} \notag \\
&= \frac{1}{V}\int_V \dd^3r\; e^{-i(\vb p - \vb p')\cdot\vb r}\,V(\vb r) =: \tilde V(\vb p - \vb p') , \tag{5.34}
\end{align}
$$

so that

$$
\hat V_{\mathrm{ext}} = \sum_{\vb p,\vb p'} \tilde V(\vb p - \vb p')\,c^\dagger_{\vb p} c_{\vb p'} . \tag{5.35}
$$

The interpretation is a **scattering event** (Fig. 5.6a): the potential annihilates a particle of momentum $\vb p'$ and creates one of momentum $\vb p$, with amplitude $\tilde V(\vb p - \vb p')$ depending only on the momentum transfer. Combining (a) and (b) gives the full one-body Hamiltonian in second quantization,

{{< box type="key" >}}
$$
H_0 = \sum_{\vb p}\varepsilon_{\vb p}\,\hat n_{\vb p} + \sum_{\vb p,\vb p'}\tilde V(\vb p - \vb p')\,c^\dagger_{\vb p} c_{\vb p'} . \tag{5.36}
$$
{{< /box >}}

**Example (c): spin operator.** Let $\lambda$ now denote all quantum numbers *other* than spin (orbital, $\vb k$, band), and $\alpha,\alpha' \in \{\uparrow,\downarrow\}$ the spin index. The total spin operator is

$$
\hat{\vb S} = \sum_\lambda \sum_{\alpha,\alpha'} c^\dagger_{\lambda\alpha}\,(\vb S)_{\alpha\alpha'}\,c_{\lambda\alpha'} ,
\qquad
(S_m)_{\alpha\alpha'} = \tfrac12\,(\sigma_m)_{\alpha\alpha'},
\quad m \in \{x,y,z\} , \tag{5.37}
$$

with the Pauli matrices

$$
\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix},
\qquad
\sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix},
\qquad
\sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} . \tag{5.38}
$$

Because $\sigma_z$ is diagonal, the $z$-component reduces to the imbalance of up- and down-occupations (a short [exercise](../problems/)),

$$
\hat S_z = \tfrac12 \sum_\lambda \bigl(\hat n_{\lambda\uparrow} - \hat n_{\lambda\downarrow}\bigr) , \tag{5.39}
$$

while the off-diagonal $\sigma_x,\sigma_y$ generate the spin-flip terms $c^\dagger_{\lambda\uparrow}c_{\lambda\downarrow}$ and $c^\dagger_{\lambda\downarrow}c_{\lambda\uparrow}$.

## 5.2.8 Two-particle operators

Interactions are **two-particle operators**: they describe pairwise interactions and are summed over all pairs,

$$
\hat O^{(2)} = \sum_{i,j} \hat o^{(2)}_{i,j} . \tag{5.40}
$$

As before, indistinguishability means the matrix elements depend only on the quantum numbers, not on the particle labels. Repeating the (more involved, but conceptually identical) calculation that led to Eq. (5.30), one finds that a two-particle operator is built from **two creation and two annihilation operators**:

{{< box type="key" >}}
$$
\hat O^{(2)} = \sum_{\alpha,\beta,\gamma,\delta} o^{(2)}(\alpha,\beta,\gamma,\delta)\;
c^\dagger_{\lambda_\alpha} c^\dagger_{\lambda_\beta} c_{\lambda_\gamma} c_{\lambda_\delta} . \tag{5.41}
$$
{{< /box >}}

The order of the operators (two creators, then two annihilators) and the index assignment in the two-particle matrix element are essential for the signs to come out right.

**Coulomb interaction in the momentum basis.** Specialising to $\hat o^{(2)}_{i,j} = \tfrac12 U(\abs{\vb r_i - \vb r_j})$ (the factor $\tfrac12$ because the unrestricted sum counts each pair twice) we evaluate the matrix element in the box-normalised plane waves Eq. (5.31). The interaction is diagonal in real space, so that

$$
\mel{\vb p_\alpha,\vb p_\beta}{U}{\vb p_\gamma,\vb p_\delta} = \frac{1}{V^2}\int \dd^3r_i\,\dd^3r_j\;
e^{-i(\vb p_\alpha - \vb p_\delta)\cdot\vb r_i}\,
e^{-i(\vb p_\beta - \vb p_\gamma)\cdot\vb r_j}\,
U(\abs{\vb r_i - \vb r_j}) , \tag{5.42}
$$

where particle $i$ is scattered from $\vb p_\delta$ to $\vb p_\alpha$ and particle $j$ from $\vb p_\gamma$ to $\vb p_\beta$. Introducing the relative coordinate $\vb r = \vb r_i - \vb r_j$ and the **momentum transfer** $\vb q := \vb p_\alpha - \vb p_\delta$, the integrand factorises into $e^{-i\vb q\cdot\vb r}\,U(r)$ and $e^{-i(\vb p_\beta - \vb p_\gamma + \vb q)\cdot\vb r_j}$. The remaining integral over $\vb r_j$ enforces overall momentum conservation, while the relative integral produces the Fourier transform of the interaction:

$$
\mel{\vb p_\alpha,\vb p_\beta}{U}{\vb p_\gamma,\vb p_\delta} = \frac{1}{V}\,\tilde U(\vb q)\;\delta_{\vb p_\beta,\,\vb p_\gamma - \vb q} ,
\qquad \vb q = \vb p_\alpha - \vb p_\delta , \tag{5.43}
$$

with

$$
\tilde U(\vb q) = \int \dd^3r\; e^{-i\vb q\cdot\vb r}\,U(\vb r) = \frac{4\pi e^2}{\vb q^2}
\qquad\text{for}\qquad U(\vb r) = \frac{e^2}{r} . \tag{5.44}
$$

Note the different conventions: $\tilde U(\vb q)$ is the Fourier *transform* of the interaction and carries no factor $1/V$, whereas $\tilde V(\vb q)$ in Eq. (5.34) is the Fourier *coefficient* of the external potential and does. With this choice the explicit factor $1/V$ of the two-particle term is displayed in the Hamiltonian. The result is the second-quantised Coulomb interaction

{{< box type="key" >}}
$$
\hat H_{\mathrm{Coulomb}} = \frac{1}{2V}\sum_{\vb p,\vb p',\vb q} \tilde U(\vb q)\;
c^\dagger_{\vb p + \vb q}\, c^\dagger_{\vb p' - \vb q}\, c_{\vb p'}\, c_{\vb p} . \tag{5.45}
$$
{{< /box >}}

The structure is transparent: two particles with momenta $\vb p$ and $\vb p'$ are scattered into $\vb p + \vb q$ and $\vb p' - \vb q$, exchanging momentum $\vb q$ with amplitude $\tilde U(\vb q)/V$, the elementary **Coulomb scattering vertex** (Fig. 5.6b). The factor $\tfrac12$ corrects for counting each pair twice in the unrestricted sum, exactly as in [Eq. (5.1)](../01-interacting-many-electron-problem/).

{{< fig src="fig5-6.svg" caption="**Figure 5.6:** Operators in second quantization as scattering events. (a) External potential Eq. (5.35): a particle is scattered from $\vb p'$ to $\vb p$. (b) Coulomb interaction Eq. (5.45): two particles exchange the momentum $\vb q$." alt="Panel a: an electron line scattered from p prime to p at a dashed line coming from a cross. Panel b: two electron lines exchanging a wavy interaction line with momentum transfer q." width="700" >}}
