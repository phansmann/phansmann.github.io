---
title: "Change of Single-Particle Basis"
section: "1.3"
description: "How creation and annihilation operators transform under a change of the single-particle basis, and the field operators of the real-space basis."
minutes: 15
weight: 40
---
{{< box type="key" >}}
The operators $\cre i$ and $\ann i$ always refer to an **underlying single-particle basis** and its quantum numbers $i$ (spin, orbital, real- or momentum-space coordinate, ...).
{{< /box >}}

How can we change the basis? Assume we have solved $\hat h\ket{\lambda} = \varepsilon_\lambda\ket{\lambda}$, so that $\id = \sum_\lambda \dyad{\lambda}{\lambda}$, and let $\{\ket{\tilde\lambda}\}$ be a second orthonormal basis. Then

$$
\ket{\tilde\lambda} = \sum_\lambda \ket{\lambda}\braket{\lambda}{\tilde\lambda} . \tag{1.31}
$$

Since single-particle states are created from the vacuum, $\ket{\lambda} = \cre\lambda\ket{0}$ and $\ket{\tilde\lambda} = \cre{\tilde\lambda}\ket{0}$, we can read off the transformation of the operators:

{{< box type="key" >}}
$$
\cre{\tilde\lambda} = \sum_\lambda \braket{\lambda}{\tilde\lambda}\,\cre\lambda ,
\qquad
\ann{\tilde\lambda} = \sum_\lambda \braket{\tilde\lambda}{\lambda}\,\ann\lambda . \tag{1.32}
$$
{{< /box >}}

The creation operators transform with the same coefficients as the kets, the annihilation operators with the complex-conjugate coefficients. For a unitary transformation between two orthonormal bases, the relations [Eq. (1.29)](../03-creation-annihilation/) are preserved.

{{< box type="insight" title="Questions." >}}
(i) What happens for continuous sets of quantum numbers (e.g., real or momentum space)?

(ii) Can you think of an example of a basis transformation between a discrete and a continuous set of quantum numbers?

{{< reveal "Answer" >}}
(i) Sums over continuous quantum numbers become integrals. For the real-space basis $\{\ket{x}\}$ one obtains the **field operators**

$$
\begin{aligned}
&\hat\psi(x) \equiv \ann{}(x) = \sum_\lambda \braket{x}{\lambda}\,\ann\lambda = \sum_\lambda \varphi_\lambda(x)\,\ann\lambda ,
\\
&\ann\lambda = \int\! \dd x\,\braket{\lambda}{x}\,\hat\psi(x) = \int\! \dd x\,\varphi_\lambda^*(x)\,\hat\psi(x) ,
\end{aligned} \tag{1.33}
$$

with the single-particle wave functions $\varphi_\lambda(x) = \braket{x}{\lambda}$. The Kronecker delta in Eq. (1.29) becomes a delta function, $\zcomm{\hat\psi(x)}{\hat\psi^\dagger(x')} = \delta(x-x')$. The field operator $\hat\psi(x)$ annihilates a particle at the point $x$, and $\hat\psi^\dagger(x)$ creates one there.

(ii) The eigenfunctions of the harmonic oscillator or of the hydrogen atom: $\varphi_\lambda(x)$ connects the discrete quantum numbers $\lambda$ with the continuous coordinate $x$.
{{< /reveal >}}
{{< /box >}}
