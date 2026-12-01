---
title: "The Born–Oppenheimer Approximation I: the exact nuclear equations"
section: "2.2"
description: "The electronic problem at frozen nuclei, the expansion of the full wavefunction in electronic eigenstates, and the exact coupled equations for the nuclear wavefunctions."
minutes: 25
weight: 20
---
The presentation in this section follows Czycholl (2023, Sec. 3.2) closely.

We now turn the qualitative argument into a controlled approximation scheme. The starting point is to split the full Hamiltonian [(2.2)](../01-solid-state-hamiltonian/) into a part $H_0$ that does not contain any nuclear momenta, and the small piece $T_K$ that does:

$$
\begin{align}
H \;=\; H_0 \;+\; T_K , \qquad
H_0 \;=\; T_e \;+\; V_{K\text{-}K}(\{\vb R\}) \;+\; V_{e\text{-}e}(\{\vb r\}) \;+\; V_{e\text{-}K}(\{\vb r\},\{\vb R\}) . \tag{2.11}
\end{align}
$$

Here we have introduced the compact notation

$$
\begin{align}
\{\vb R\} \;:=\; \{\vb R_1,\ldots,\vb R_{N_K}\} ,
\qquad
\{\vb r\} \;:=\; \{\vb r_1,\ldots,\vb r_{N_e}\} \tag{2.12}
\end{align}
$$

for the full collection of nuclear and electronic coordinates, respectively.

The defining feature of $H_0$ is that the nuclear positions $\{\vb R\}$ enter only through the potentials $V_{K\text{-}K}$ and $V_{e\text{-}K}$ — never through derivatives $\nabla_{\vb R_k}$. In other words, with respect to the nuclear coordinates $H_0$ is purely *multiplicative*. If we provisionally drop $T_K$ altogether (the leading order in our expansion in $m/M_k$), the Schrödinger equation associated with $H_0$ is a differential equation in the electronic coordinates $\{\vb r\}$ *alone*; the nuclear coordinates appear only as **parameters**. Physically, $H_0$ describes $N_e$ interacting electrons moving in the **static potential** of an arbitrary, but **frozen**, configuration of nuclei.

## 2.2.1 The electronic problem at fixed nuclei

For each fixed configuration $\{\vb R\}$ we therefore consider the stationary Schrödinger equation

$$
\begin{align}
H_0\, \phi_\alpha(\{\vb r\};\{\vb R\}) \;=\; \varepsilon_\alpha(\{\vb R\})\, \phi_\alpha(\{\vb r\};\{\vb R\}) , \tag{2.13}
\end{align}
$$

where the multi-index $\alpha$ collectively labels the complete set of **electronic quantum numbers**. The semicolon in $\phi_\alpha(\{\vb r\};\{\vb R\})$ is meant to remind us that $\{\vb R\}$ is a parameter, not a dynamical variable: we get a different electronic problem, with different eigenfunctions and eigenenergies, for each choice of nuclear configuration. For each such choice, however, the eigenfunctions $\{\phi_\alpha(\{\vb r\};\{\vb R\})\}_{\alpha}$ form a **complete orthonormal system** on the electronic Hilbert space:

$$
\begin{align}
\int\!\mathrm{d}\{\vb r\}\;\phi_\alpha^*(\{\vb r\};\{\vb R\})\,\phi_\beta(\{\vb r\};\{\vb R\}) &\;=\; \delta_{\alpha\beta} \notag\\[10pt]
\sum_{\alpha} \phi_\alpha(\{\vb r\};\{\vb R\})\,\phi_\alpha^*(\{\vb r'\};\{\vb R\}) &\;=\; \delta(\{\vb r\}-\{\vb r'\}) \tag{2.14}
\end{align}
$$

Equation (2.13) is still a horrendously hard interacting many-electron problem; the point is that it has been reduced to a problem on the electronic Hilbert space alone, with the nuclear positions providing only a parametric dependence.

## 2.2.2 Reinstating the nuclear kinetic energy

So far we have only solved an auxiliary problem. The actual quantity of interest is the eigenvalue problem for the *full* Hamiltonian,

$$
\begin{align}
H\,\psi(\{\vb r\},\{\vb R\}) \;=\; E\,\psi(\{\vb r\},\{\vb R\}) , \tag{2.15}
\end{align}
$$

where now $\{\vb R\}$ are genuine dynamical variables, on the same footing as $\{\vb r\}$. Because the $\phi_\alpha$ form, for each fixed $\{\vb R\}$, a complete orthonormal set on the electronic Hilbert space, we may use them as a $\{\vb R\}$-dependent basis to expand any state of the combined electron-nuclear system. The expansion coefficients then depend on the nuclear coordinates:

$$
\begin{align}
\psi(\{\vb r\},\{\vb R\}) \;=\; \sum_{\alpha} \chi_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\}) . \tag{2.16}
\end{align}
$$

The functions $\chi_\alpha(\{\vb R\})$ play the role of **nuclear wavefunctions**, one for each electronic channel $\alpha$. They are not just numbers: they carry all the information about the nuclear motion. The expansion (2.16) is, at this stage, exact — we have not yet made any approximation. Inserting it into (2.15) and using $H = H_0 + T_K$ together with (2.13) we obtain

$$
\begin{align}
(H - E)\,\psi(\{\vb r\},\{\vb R\})
\;&=\; \sum_{\alpha} \bigl(H_0 + T_K - E\bigr)\,\chi_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\}) \notag \\[2pt]
\;&=\; \sum_{\alpha} \bigl(\varepsilon_\alpha(\{\vb R\}) + T_K - E\bigr)\,\chi_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\}) \;=\; 0 , \tag{2.17}
\end{align}
$$

where in the second line we used (2.13) to replace $H_0\,\phi_\alpha$ by $\varepsilon_\alpha(\{\vb R\})\,\phi_\alpha$. It is essential to remember that

$$
\begin{align}
T_K \;=\; -\,\sum_{k} \frac{\hbar^{2}}{2 M_k}\,\nabla^{2}_{\vb R_k} \tag{2.18}
\end{align}
$$

is a *differential operator* acting on the nuclear coordinates and that — crucially — the electronic basis functions $\phi_\alpha(\{\vb r\};\{\vb R\})$ themselves depend parametrically on $\{\vb R\}$. The action of $T_K$ in (2.17) therefore generates derivatives of the $\phi_\alpha$ as well, by the product rule. The price we will have to pay for the convenient expansion (2.16) is precisely these “geometric” derivative terms, which couple different electronic channels $\alpha$ to one another through the nuclear motion.

## 2.2.3 Deriving the coupled nuclear equations

Our task is to derive a closed differential equation for the nuclear wavefunctions $\chi_\alpha(\{\vb R\})$. The strategy is to multiply (2.17) from the left by $\phi_\beta^*(\{\vb r\};\{\vb R\})$ and integrate over the electronic coordinates $\{\vb r\}$. Consider the left-hand side of (2.17) term by term. The scalar quantities $\varepsilon_\alpha(\{\vb R\})$, $E$, and $\chi_\alpha(\{\vb R\})$ pass through the electronic integral, and orthonormality collapses the sum:

$$
\begin{align}
\sum_\alpha \bigl(\varepsilon_\alpha(\{\vb R\}) - E\bigr)\,\chi_\alpha(\{\vb R\})
\underbrace{\int\!\mathrm{d}\{\vb r\}\;\phi_\beta^*(\{\vb r\};\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\})}_{=\;\delta_{\beta\alpha}}
\;=\; \bigl(\varepsilon_\beta(\{\vb R\}) - E\bigr)\,\chi_\beta(\{\vb R\}). \tag{2.19}
\end{align}
$$

The nuclear kinetic energy $T_K$ is more delicate. It is a differential operator $\nabla^2_{\vb R_k}$ that acts on the *product* $\chi_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\})$, and both factors depend on $\{\vb R\}$. The product rule gives

$$
\begin{align}
\nabla^2_{\vb R_k}\bigl[\chi_\alpha\,\phi_\alpha\bigr]
\;=\; \phi_\alpha\,\nabla^2_{\vb R_k}\chi_\alpha
\;+\; \chi_\alpha\,\nabla^2_{\vb R_k}\phi_\alpha
\;+\; 2\,(\nabla_{\vb R_k}\phi_\alpha)\cdot(\nabla_{\vb R_k}\chi_\alpha). \tag{2.20}
\end{align}
$$

After multiplying by $\phi_\beta^*$ and integrating over $\{\vb r\}$, the first term simply yields $\nabla^2_{\vb R_k}\chi_\beta$ (via orthonormality), while the remaining two terms couple different electronic channels. Assembling everything, one arrives at the **exact nuclear Schrödinger equation**:

$$
\begin{align}
\boxed{
\bigl(T_K + \varepsilon_\beta(\{\vb R\})\bigr)\,\chi_\beta(\{\vb R\})
\;+\; \sum_\alpha A_{\beta\alpha}(\{\vb R\})\,\chi_\alpha(\{\vb R\})
\;=\; E\,\chi_\beta(\{\vb R\})
} \tag{2.21}
\end{align}
$$

with the **non-adiabatic coupling operator**

$$
\begin{align}
A_{\beta\alpha}(\{\vb R\}) \;=\; -\sum_k \frac{\hbar^2}{2M_k}\!\int\!\mathrm{d}\{\vb r\}\;
\Bigl[\phi_\beta^*\,(\nabla^2_{\vb R_k}\phi_\alpha)
\;+\; 2\,\phi_\beta^*\,(\nabla_{\vb R_k}\phi_\alpha)\cdot\nabla_{\vb R_k}\Bigr]. \tag{2.22}
\end{align}
$$

Note the operator-valued character of the second term in (2.22): the trailing $\nabla_{\vb R_k}$ acts on whatever stands to the right, i.e. on $\chi_\alpha(\{\vb R\})$ when (2.21) is evaluated.

Equation (2.21) is still *exact* — no approximation has been made. It is a set of *coupled differential equations* for the nuclear wavefunctions $\{\chi_\beta(\{\vb R\})\}$, one for each electronic channel $\beta$. The coupling between different channels is mediated entirely by $A_{\beta\alpha}$.

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
