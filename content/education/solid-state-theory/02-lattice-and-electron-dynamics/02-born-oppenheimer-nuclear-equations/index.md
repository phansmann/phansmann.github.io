---
title: "The Born-Oppenheimer Approximation I: the exact nuclear equations"
section: "2.2"
description: "The electronic problem at frozen nuclei, the exact expansion of the full wave function in electronic eigenstates, the coupled nuclear equations with their nonadiabatic couplings, and the Hellmann-Feynman relation."
minutes: 20
weight: 20
---
We now turn the qualitative argument into an approximation scheme. We split the Hamiltonian [(2.3)](../01-solid-state-hamiltonian/) into the nuclear kinetic energy and the rest,

$$
\begin{align}
H \;=\; H_e \;+\; T_n , \qquad
H_e \;=\; T_e \;+\; V_{ee}(\{\vb r\}) \;+\; V_{en}(\{\vb r\},\{\vb R\}) \;+\; V_{nn}(\{\vb R\}) , \tag{2.8}
\end{align}
$$

where $\{\vb r\} = \{\vb r_1,\ldots,\vb r_{N_e}\}$ and $\{\vb R\} = \{\vb R_1,\ldots,\vb R_{N_n}\}$ denote all electronic and nuclear coordinates. The nuclear positions enter $H_e$ only as multiplicative variables, never through derivatives. $H_e$ describes $N_e$ interacting electrons in the static potential of a **frozen** configuration of nuclei.

## 2.2.1 The electronic problem at fixed nuclei

For each configuration $\{\vb R\}$ we solve the electronic Schrödinger equation

$$
\begin{align}
H_e\, \phi_\alpha(\{\vb r\};\{\vb R\}) \;=\; \varepsilon_\alpha(\{\vb R\})\, \phi_\alpha(\{\vb r\};\{\vb R\}) , \tag{2.9}
\end{align}
$$

where $\alpha$ labels the electronic quantum numbers and $\{\vb R\}$ is a parameter. For each $\{\vb R\}$ the $\phi_\alpha$ form a complete orthonormal set on the electronic Hilbert space, $\braket{\phi_\alpha}{\phi_\beta} = \delta_{\alpha\beta}$, where the bracket denotes the integral over $\{\vb r\}$ at fixed $\{\vb R\}$. Equation (2.9) is still the full interacting many-electron problem, but the nuclei only provide a parametric dependence.

## 2.2.2 Exact expansion and nonadiabatic couplings

The full problem is

$$
\begin{align}
H\,\psi(\{\vb r\},\{\vb R\}) \;=\; E\,\psi(\{\vb r\},\{\vb R\}) , \tag{2.10}
\end{align}
$$

in which the $\{\vb R\}$ are dynamical variables. Since the $\phi_\alpha$ are complete for every $\{\vb R\}$, we can expand without approximation

$$
\begin{align}
\psi(\{\vb r\},\{\vb R\}) \;=\; \sum_{\alpha} \chi_\alpha(\{\vb R\})\,\phi_\alpha(\{\vb r\};\{\vb R\}) . \tag{2.11}
\end{align}
$$

The coefficients $\chi_\alpha(\{\vb R\})$ are **nuclear wave functions**, one for each electronic state $\alpha$. We insert (2.11) into (2.10), use (2.9) and project onto $\phi_\beta$. $H_e$ gives $\varepsilon_\beta\chi_\beta$. The nuclear kinetic energy $T_n = -\sum_I(\hbar^2/2M_I)\nabla_I^2$, with $\nabla_I = \nabla_{\vb R_I}$, acts on both factors of $\chi_\alpha\phi_\alpha$,

$$
\begin{align}
\bra{\phi_\beta}\nabla_I^2\ket{\chi_\alpha\phi_\alpha}
\;=\; \delta_{\beta\alpha}\,\nabla_I^2\chi_\alpha
\;+\; 2\,\vb d^I_{\beta\alpha}\cdot\nabla_I\chi_\alpha
\;+\; D^I_{\beta\alpha}\,\chi_\alpha , \tag{2.12}
\end{align}
$$

with the **nonadiabatic couplings**

$$
\begin{align}
\vb d^I_{\beta\alpha}(\{\vb R\}) \;=\; \braket{\phi_\beta}{\nabla_I\phi_\alpha} ,
\qquad
D^I_{\beta\alpha}(\{\vb R\}) \;=\; \braket{\phi_\beta}{\nabla_I^2\phi_\alpha} . \tag{2.13}
\end{align}
$$

The result is the **exact nuclear Schrödinger equation**

$$
\begin{align}
\boxed{
\bigl(T_n + \varepsilon_\beta(\{\vb R\})\bigr)\,\chi_\beta
\;-\; \sum_{\alpha}\sum_I \frac{\hbar^2}{2M_I}\Bigl(2\,\vb d^I_{\beta\alpha}\cdot\nabla_I + D^I_{\beta\alpha}\Bigr)\chi_\alpha
\;=\; E\,\chi_\beta ,
} \tag{2.14}
\end{align}
$$

a set of coupled equations for the $\chi_\beta$. The different electronic states are coupled only through $\vb d^I$ and $D^I$. Differentiating (2.9) with respect to $\vb R_I$ and projecting onto $\phi_\beta$ gives the off-diagonal **Hellmann-Feynman** relation

$$
\begin{align}
\vb d^I_{\beta\alpha} \;=\; \frac{\mel{\phi_\beta}{\nabla_I H_e}{\phi_\alpha}}{\varepsilon_\alpha(\{\vb R\}) - \varepsilon_\beta(\{\vb R\})} ,
\qquad \alpha\neq\beta . \tag{2.15}
\end{align}
$$

The coupling is large where electronic levels come close. For real wave functions the diagonal element vanishes, $\vb d^I_{\alpha\alpha} = \tfrac12\nabla_I\braket{\phi_\alpha}{\phi_\alpha} = 0$.
