---
title: "The Perturbative Series I: the perturbation and the interaction picture"
section: "5.1"
description: "Splitting the Hamiltonian into a solvable part and a perturbation, the two-body interaction in momentum space, and the evolution operator of the interaction picture in imaginary time."
minutes: 20
weight: 10
---
## 5.1.1 What is the perturbation?

We write

$$
\hat H = \hat H_0 + \hat H_1 , \tag{5.1}
$$

where $\hat H_0$ can be solved exactly and $\hat H_1$ is the **perturbation**. Perturbation theory works if $\hat H_1$ acts on much smaller energy scales than $\hat H_0$, $\Delta E_1/\Delta E_0\ll1$.

Which $\hat H_1$ do we have in mind? The equation of motion (3.39) ([Sec. 3.3.2](../../03-greens-functions/05-equation-of-motion/)) showed where the difficulty lies: the interaction $V$ couples the single-particle Green's function to the two-particle Green's function. From [Chapter 4](../../04-fermi-liquid/) we know that the bare Coulomb interaction between electrons is never small, but the renormalised (screened) interaction between quasi-particles can be small, even negligible. This interaction is our prime candidate for $\hat H_1$, while $\hat H_0$ describes the free quasi-particles with a dispersion $\varepsilon_{\vb k}$,

$$
\hat H_0 = \sum_{\vb k}\xi_{\vb k}\,\ccre{\vb k}\cann{\vb k} ,
\qquad
\xi_{\vb k} = \varepsilon_{\vb k} - \mu ,
\qquad
G^0(\vb k,i\omega_n) = \frac{1}{i\omega_n - \xi_{\vb k}} . \tag{5.2}
$$

As agreed in [Chapter 3](../../03-greens-functions/), $-\mu\hat N$ is included in $\hat H$, and $G^0$ is the free thermal Green's function (3.31). For the interaction we take the two-body operator (3.33) in the plane-wave basis $\braket{\vb r}{\vb k} = \Omega^{-1/2}e^{i\vb k\cdot\vb r}$,

$$
\hat H_1 = \frac{1}{2\Omega}\sum_{\vb k',\vb k'',\vb q}V(\vb q)\;\ccre{\vb k''+\vb q}\,\ccre{\vb k'-\vb q}\,\cann{\vb k'}\,\cann{\vb k''} ,
\qquad
V(\vb q) = \int\dd^3r\;e^{-i\vb q\cdot\vb r}\,V(\vb r) , \tag{5.3}
$$

with $V(\vb q) = V(-\vb q)$ for a symmetric interaction. The operator order is the nested order of [Chapter 1](../../01-second-quantization/06-two-body-operators/): the outer pair $\ccre{\vb k''+\vb q}\ldots\cann{\vb k''}$ belongs to one particle, the inner pair to the other. Each term scatters two particles from $\vb k''$ and $\vb k'$ to $\vb k''+\vb q$ and $\vb k'-\vb q$, and the total momentum is conserved (Fig. 5.1). In the continuum limit $\frac1\Omega\sum_{\vb k}\to\int\frac{\dd^3k}{(2\pi)^3}$.

{{< fig src="fig5-1.svg" alt="Two incoming fermion lines with momenta k double prime and k prime meet two vertices connected by a wavy interaction line V(q). The outgoing lines carry k double prime plus q and k prime minus q." caption=`**Figure 5.1:** The two-particle interaction (5.3). The particles with momenta $\vb k''$ and $\vb k'$ exchange the momentum $\vb q$ through the interaction $V(\vb q)$ (wavy line).` >}}

## 5.1.2 The interaction picture

Since we will use it for the thermal Green's function, we work in imaginary time from the start. Recall the three pictures of quantum mechanics, now with $e^{-i\hat Ht}\to e^{-\hat H\tau}$:

| | operators | states |
|:--|:--|:--|
| Schrödinger | $\partial_\tau\hat c_S = 0$ | $\ket{\psi_S(\tau)} = e^{-\hat H\tau}\ket{\psi_S(0)}$ |
| **Interaction** | $\hat c_I(\tau) = e^{\hat H_0\tau}\,\hat c\,e^{-\hat H_0\tau}$ | $\ket{\psi_I(\tau)} = e^{\hat H_0\tau}\ket{\psi_S(\tau)}$ |
| Heisenberg | $\hat c_H(\tau) = e^{\hat H\tau}\,\hat c\,e^{-\hat H\tau}$ | $\ket{\psi_H} = \ket{\psi_S(0)}$ |

In the Schrödinger picture the states carry the full time dependence, in the Heisenberg picture the operators. In the **interaction picture** the operators evolve with $\hat H_0$, $\partial_\tau\hat c_I = [\hat H_0,\hat c_I]$, and the states with the rest. The great advantage is that the operators are trivial. For (5.2), as in [Sec. 3.2.2](../../03-greens-functions/04-thermal-greens-function/),

$$
\hat c_{\vb k,I}(\tau) = e^{-\xi_{\vb k}\tau}\,\cann{\vb k} ,
\qquad
\hat c^\dagger_{\vb k,I}(\tau) = e^{\xi_{\vb k}\tau}\,\ccre{\vb k} , \tag{5.4}
$$

and all the work goes into the time evolution of the states. In imaginary time the evolution is not unitary: $e^{-\hat H\tau}$ is Hermitian, and its inverse $e^{\hat H\tau}$ is not its adjoint. The evolution operator of the interaction picture, $\ket{\psi_I(\tau_2)} = \hat S(\tau_2,\tau_1)\ket{\psi_I(\tau_1)}$, is

{{< box type="key" >}}
$$
\hat S(\tau_2,\tau_1) = e^{\hat H_0\tau_2}\,e^{-\hat H(\tau_2-\tau_1)}\,e^{-\hat H_0\tau_1} . \tag{5.5}
$$
{{< /box >}}

For comparison, the Schrödinger picture has $\hat S_S(\tau_2,\tau_1) = \hat U(\tau_2)\,\hat U^{-1}(\tau_1) = e^{-\hat H(\tau_2-\tau_1)}$ with $\hat U(\tau) = e^{-\hat H\tau}$, and the Heisenberg picture $\hat S_H = 1$. The interaction picture seems more complicated at this point. We will shortly see its great advantage. From now on, an operator with an argument $\tau$ and without subscript is in the interaction picture, and $\hat S$ without further specification is the operator (5.5). Note that this differs from [Chapter 3](../../03-greens-functions/), where $\hat\psi(\tau)$ denoted the Heisenberg picture.

{{< box type="insight" title="Convince yourself." >}}
The operator (5.5) has the group properties

$$
\hat S(\tau_3,\tau_2)\,\hat S(\tau_2,\tau_1) = \hat S(\tau_3,\tau_1) ,
\qquad
\hat S(\tau,\tau) = 1 ,
\qquad
\hat S(\tau_2,\tau_1) = \hat S^{-1}(\tau_1,\tau_2) . \tag{5.6}
$$

{{< reveal "Proof" >}}
In the product the inner factors $e^{-\hat H_0\tau_2}e^{\hat H_0\tau_2}$ cancel, and the exponents of $e^{-\hat H(\tau_3-\tau_2)}e^{-\hat H(\tau_2-\tau_1)}$ add. The other two properties follow with $\tau_3 = \tau_1$.
{{< /reveal >}}
{{< /box >}}

For a time-independent $\hat H$ we abbreviate $\hat S(\tau) := \hat S(\tau,0) = e^{\hat H_0\tau}e^{-\hat H\tau}$. It connects the two pictures of an operator. Inserting $e^{\hat H\tau} = \hat S^{-1}(\tau)\,e^{\hat H_0\tau}$ and $e^{-\hat H\tau} = e^{-\hat H_0\tau}\,\hat S(\tau)$,

$$
\hat c_H(\tau) = e^{\hat H\tau}\,\hat c\,e^{-\hat H\tau} = \hat S^{-1}(\tau)\;\hat c_I(\tau)\;\hat S(\tau) . \tag{5.7}
$$
