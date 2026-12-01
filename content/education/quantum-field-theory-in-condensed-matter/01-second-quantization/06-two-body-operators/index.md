---
title: "Two-Body Operators"
section: "1.5"
description: "Pairwise interactions in second quantization, the nested index order of the two-particle matrix element, and the Coulomb scattering vertex in the momentum basis."
minutes: 25
weight: 60
---
Two-body operators $\hat O^{(2)}$ describe **pairwise interactions**. In analogy to $\hat O^{(1)}$, we now sum over all pairs of particles,

$$
\hat O^{(2)} = \frac12\sum_{\alpha\neq\beta} \hat o^{(2)}_{\alpha\beta} , \tag{1.51}
$$

where the factor $\tfrac12$ compensates for counting each pair twice. As before, due to the **indistinguishability** of the particles, the matrix elements only depend on the quantum numbers, not on the particle labels. Repeating the (more involved, but conceptually identical) calculation of [Sec. 1.4](../05-one-body-operators/) one finds

{{< box type="key" >}}
$$
\hat O^{(2)} = \frac12\sum_{i,j,k,l} o^{(2)}(i,j,k,l)\;
\cre{\lambda_i}\cre{\lambda_j}\ann{\lambda_k}\ann{\lambda_l} , \tag{1.52}
$$
{{< /box >}}

with the **two-particle matrix element**

$$
\begin{aligned}
o^{(2)}(i,j,k,l) &:= \bigl(\bra{\lambda_i}\otimes\bra{\lambda_j}\bigr)\,\hat o^{(2)}\,\bigl(\ket{\lambda_l}\otimes\ket{\lambda_k}\bigr)\\
&= \int\!\dd x_1\,\dd x_2\;\varphi^*_{\lambda_i}(x_1)\,\varphi^*_{\lambda_j}(x_2)\;o^{(2)}(x_1,x_2)\;\varphi_{\lambda_k}(x_2)\,\varphi_{\lambda_l}(x_1)
\end{aligned} \tag{1.53}
$$

for a local two-body operator $o^{(2)}(x_1,x_2)$. Note the *nested* order of the indices: particle 1 goes from $l$ to $i$, particle 2 from $k$ to $j$, and the operators in Eq. (1.52) are ordered $\hat a^\dagger_i\hat a^\dagger_j\hat a_k\hat a_l$. For fermions this order matters: exchanging $k\leftrightarrow l$ in the operator string changes the sign.

{{< box type="insight" title="Field-operator form." >}}
Equation (1.52) is equivalent to the compact field-operator form

$$
\hat O^{(2)} = \frac12\int\!\dd x_1\,\dd x_2\;\hat\psi^\dagger(x_1)\,\hat\psi^\dagger(x_2)\;o^{(2)}(x_1,x_2)\;\hat\psi(x_2)\,\hat\psi(x_1) . \tag{1.54}
$$

For a symmetric $o^{(2)}(x_1,x_2) = o^{(2)}(x_2,x_1)$ it multiplies a two-particle state by the interaction energy of the pair,

$$
\hat O^{(2)}\,\hat\psi^\dagger(y_1)\hat\psi^\dagger(y_2)\ket{0} = o^{(2)}(y_1,y_2)\,\hat\psi^\dagger(y_1)\hat\psi^\dagger(y_2)\ket{0} . \tag{1.55}
$$

{{< reveal "Proof" >}}
Inserting $\hat\psi(x) = \sum_\lambda\varphi_\lambda(x)\,\ann\lambda$ from [Eq. (1.33)](../04-basis-change/) into Eq. (1.54) gives the operator string $\cre{\lambda_i}\cre{\lambda_j}\ann{\lambda_k}\ann{\lambda_l}$, summed over $i,j,k,l$, times $\tfrac12$ and the integral Eq. (1.53), which is Eq. (1.52). For Eq. (1.55), apply $\zcomm{\hat\psi(x)}{\hat\psi^\dagger(y)} = \delta(x-y)$ and $\hat\psi(x)\ket0 = 0$ twice:

$$
\begin{align*}
&\hat\psi(x_2)\hat\psi(x_1)\,\hat\psi^\dagger(y_1)\hat\psi^\dagger(y_2)\ket{0} \\
&\quad= \bigl[\delta(x_1-y_1)\,\delta(x_2-y_2) + \zeta\,\delta(x_1-y_2)\,\delta(x_2-y_1)\bigr]\ket{0} .
\end{align*}
$$

The $x$-integrals in Eq. (1.54) then give

$$
\begin{align*}
&\hat O^{(2)}\,\hat\psi^\dagger(y_1)\hat\psi^\dagger(y_2)\ket{0} \\
&\quad= \tfrac12\bigl[o^{(2)}(y_1,y_2)\,\hat\psi^\dagger(y_1)\hat\psi^\dagger(y_2) + \zeta\,o^{(2)}(y_2,y_1)\,\hat\psi^\dagger(y_2)\hat\psi^\dagger(y_1)\bigr]\ket0 .
\end{align*}
$$

With $\hat\psi^\dagger(y_2)\hat\psi^\dagger(y_1) = \zeta\,\hat\psi^\dagger(y_1)\hat\psi^\dagger(y_2)$, $\zeta^2=1$, and the symmetry of $o^{(2)}$, both terms are equal, which proves Eq. (1.55).
{{< /reveal >}}
{{< /box >}}

**Coulomb interaction.** Consider the Coulomb interaction $V(\vb r_1 - \vb r_2)$ between electrons (fermions) in the momentum basis. With the plane waves of [Sec. 1.4.1](../05-one-body-operators/),

$$
\begin{align}
V(\vb p_i,\vb p_j,\vb p_k,\vb p_l)
&= \int\!\dd^3r_1\,\dd^3r_2\;\braket{\vb p_i}{\vb r_1}\braket{\vb p_j}{\vb r_2}\,V(\vb r_1-\vb r_2)\,\braket{\vb r_2}{\vb p_k}\braket{\vb r_1}{\vb p_l} \notag\\
&= \frac{1}{\Omega^2}\int\!\dd^3r_1\,\dd^3r_2\; e^{-i(\vb p_i - \vb p_l)\cdot\vb r_1}\,e^{-i(\vb p_j - \vb p_k)\cdot\vb r_2}\;V(\vb r_1-\vb r_2) . \tag{1.56}
\end{align}
$$

With the relative coordinate $\vb r := \vb r_1 - \vb r_2$ and the **momentum transfer** $\vb q := \vb p_i - \vb p_l$,

$$
\begin{aligned}
V(\vb p_i,\vb p_j,\vb p_k,\vb p_l)
&= \frac{1}{\Omega^2}\int\!\dd^3r_2\; e^{-i(\vb p_j - \vb p_k + \vb q)\cdot\vb r_2}\;\underbrace{\int\!\dd^3r\;e^{-i\vb q\cdot\vb r}\,V(\vb r)}_{=:\,\tilde V(\vb q)}\\
&= \frac{1}{\Omega}\,\underbrace{\delta_{\vb p_j - \vb p_k + \vb q,\,\vb 0}}_{\text{momentum conservation}}\;\tilde V(\vb q) .
\end{aligned} \tag{1.57}
$$

The integral over $\vb r_2$ enforces **momentum conservation**: $\vb p_l = \vb p_i - \vb q$ and $\vb p_k = \vb p_j + \vb q$. Renaming $\vb p_i \to \vb p + \vb q$ and $\vb p_j \to \vb p' - \vb q$, and adding the spin indices (the Coulomb interaction conserves the spin of each particle), we obtain the second-quantised Coulomb interaction

{{< box type="key" >}}
$$
\hat H_{\mathrm{Coulomb}} = \frac{1}{2\Omega}\sum_{\vb p,\vb p',\vb q}\sum_{\sigma,\sigma'} \tilde V(\vb q)\;
\cre{\vb p + \vb q,\sigma}\, \cre{\vb p' - \vb q,\sigma'}\, \ann{\vb p',\sigma'}\, \ann{\vb p,\sigma} ,
\qquad
\tilde V(\vb q) = \frac{4\pi e^2}{\vb q^2} . \tag{1.58}
$$
{{< /box >}}

The last expression is the Fourier transform of $V(\vb r) = e^2/r$ (Gaussian units). The structure is transparent (Fig. 1.4b): two particles with momenta $\vb p$ and $\vb p'$ are scattered into $\vb p + \vb q$ and $\vb p' - \vb q$, exchanging the momentum $\vb q$ with amplitude $\tilde V(\vb q)/\Omega$. This is the elementary **Coulomb scattering vertex**. The factor $\tfrac12$ appears because we sum over all $\alpha\neq\beta$ in Eq. (1.51) and thus count each pair twice.

{{< fig src="fig1-4.svg" caption="**Figure 1.4:** (a) Scattering of a particle at an external potential, [Eq. (1.46)](../05-one-body-operators/): the momentum $\vb p - \tilde{\vb p}$ is transferred to the particle. (b) Coulomb scattering vertex, Eq. (1.58): two particles exchange the momentum $\vb q$." alt="Two diagrams: a particle line scattered by a wavy potential line, and two particle lines exchanging momentum q through a wavy interaction line." width="660" >}}
