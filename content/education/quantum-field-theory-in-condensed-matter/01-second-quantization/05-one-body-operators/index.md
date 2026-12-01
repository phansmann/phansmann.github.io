---
title: "One-Body Operators"
section: "1.4"
description: "Every one-body operator becomes a sum of matrix elements times creation-annihilation pairs: kinetic energy, external potential, spin and density as examples."
minutes: 35
weight: 50
---
A **one-body operator** acts on only one single-particle wave function of the $N$-particle product state at a time. All operators you know from the first course in quantum mechanics are one-body operators: spin, external potentials, momentum $\hat{\vb p}$, position $\hat{\vb r}$. Summing over the particles $\alpha = 1,\ldots,N$,

$$
\hat O^{(1)} := \hat o^{(1)}_1 + \hat o^{(1)}_2 + \cdots + \hat o^{(1)}_N = \sum_{\alpha=1}^N \hat o^{(1)}_\alpha . \tag{1.34}
$$

In a given single-particle basis $\{\ket{\lambda_i}\}$, each term $\hat o^{(1)}_\alpha$ has a **matrix representation** with elements

$$
o^{(1)}(i,j) := \mel{\lambda_i}{\hat o^{(1)}_\alpha}{\lambda_j} = \int\! \dd x'\,\dd x\; \varphi^*_{\lambda_i}(x')\,o^{(1)}(x',x)\,\varphi_{\lambda_j}(x) , \tag{1.35}
$$

where the last expression evaluates the matrix element in real space. Because of **indistinguishability**, the matrix element does *not* depend on the particle index $\alpha$. Therefore

$$
\begin{aligned}
\hat o^{(1)}_\alpha &= \sum_{i,j} o^{(1)}(i,j)\,\dyad{\lambda_i}{\lambda_j}_\alpha
\quad\Longrightarrow\\
\hat O^{(1)} & = \sum_{i,j} \underbrace{o^{(1)}(i,j)}_{\text{scalar prefactor}}\;\underbrace{\sum_{\alpha=1}^N\dyad{\lambda_i}{\lambda_j}_\alpha}_{\text{operator}} ,
\end{aligned} \tag{1.36}
$$

where the subscript $\alpha$ indicates that the projector acts on the $\alpha$-th factor of the product state.

How does $\sum_\alpha\dyad{\lambda_i}{\lambda_j}_\alpha$ act on our many-body states? We split the full product state [Eq. (1.10)](../01-symmetrised-states/) into its normalisation and the **unnormalised sum over permutations**, which we denote by a round ket:

$$
\begin{aligned}
\ket{\lambda_1,\ldots,\lambda_N} &= C\,\lvert\lambda_1,\ldots,\lambda_N) ,
\qquad
C := \Bigl(N!\,\prod_\lambda n_\lambda!\Bigr)^{-1/2} ,
\\
\lvert\lambda_1,\ldots,\lambda_N) &:= \sum_P \zeta^{(1-\operatorname{sgn}P)/2}\,\ket{\lambda_{P1}}\otimes\cdots\otimes\ket{\lambda_{PN}} .
\end{aligned} \tag{1.37}
$$

Then

$$
\sum_{\alpha=1}^N\dyad{\lambda_i}{\lambda_j}_\alpha\,\ket{\lambda_1,\ldots,\lambda_N} = C\sum_{\alpha=1}^N\dyad{\lambda_i}{\lambda_j}_\alpha\,\lvert\lambda_1,\ldots,\lambda_N) . \tag{1.38}
$$

For each $\alpha$, $\dyad{\lambda_i}{\lambda_j}_\alpha\ket{\lambda_m}_\alpha = \delta_{jm}\ket{\lambda_i}_\alpha$: if particle $\alpha$ was in state $j$, it is switched to $i$. Acting on each term of the sum and summing over all $\alpha$ is equivalent to summing over all permutations *after* the action. Counting how often each product state appears, one finds in the occupation-number representation (for $i\neq j$)

$$
\sum_{\alpha}\dyad{\lambda_i}{\lambda_j}_\alpha\,\ket{\ldots,n_i,\ldots,n_j,\ldots} = n_j\, C\; \lvert\ldots,n_i+1,\ldots,n_j-1,\ldots) . \tag{1.39}
$$

The unnormalised state on the right belongs to the configuration with occupations $n_i+1$ and $n_j-1$, whose normalisation constant according to Eq. (1.37) is

$$
C' = \Bigl(N!\,\cdots(n_i+1)!\cdots(n_j-1)!\cdots\Bigr)^{-1/2},
\qquad
\frac{C}{C'} = \sqrt{\frac{(n_i+1)!\,(n_j-1)!}{n_i!\,n_j!}} = \sqrt{\frac{n_i+1}{n_j}} . \tag{1.40}
$$

Writing $C = (C/C')\,C'$ in Eq. (1.39) and using $C'\lvert\ldots) = \ket{\ldots}$, we obtain

$$
\begin{aligned}
\sum_{\alpha}\dyad{\lambda_i}{\lambda_j}_\alpha\,\ket{\ldots,n_i,\ldots,n_j,\ldots}
&= \sqrt{n_j}\,\sqrt{n_i+1}\;\ket{\ldots,n_i+1,\ldots,n_j-1,\ldots}\\
&= \cre{\lambda_i}\ann{\lambda_j}\ket{\ldots,n_i,\ldots,n_j,\ldots} .
\end{aligned} \tag{1.41}
$$

The last equality follows from [Eq. (1.21) and Eq. (1.27)](../03-creation-annihilation/). For fermions one checks that the signs $\zeta^{s_i}$, $\zeta^{s_j}$ reproduce the sign of the permutation that restores the normal order. For $i=j$, the operator $\sum_\alpha \dyad{\lambda_i}{\lambda_i}_\alpha$ simply counts the particles in state $\lambda_i$, i.e., it is the occupation-number (or **density**) operator $\hat n_{\lambda_i} = \cre{\lambda_i}\ann{\lambda_i}$ of Eq. (1.30).

**Conclusion.** Every one-body operator takes the universal form

{{< box type="key" >}}
$$
\hat O^{(1)} = \sum_{i,j} \underbrace{o^{(1)}(i,j)}_{\text{scalar matrix element}}\; \underbrace{\cre{\lambda_i} \ann{\lambda_j}}_{\text{operator}} . \tag{1.42}
$$
{{< /box >}}

The scalar $o^{(1)}(i,j)$ carries all the physics specific to the operator and the basis. The operator content is universally “annihilate a particle in $j$, create one in $i$”.

## 1.4.1 Examples

*From here on we set $\hbar = 1$.* We consider particles in a box of volume $\Omega$ with periodic boundary conditions, so that the momenta $\vb p$ are discrete and the plane waves are normalised as $\braket{\vb r}{\vb p} = \Omega^{-1/2}e^{i\vb p\cdot\vb r}$.

**(a) Kinetic energy.** The operator from the first course in quantum mechanics is $\hat H_{\mathrm{kin}} = \sum_{\alpha=1}^N \hat{\vb p}_\alpha^2/2m$. In the momentum basis the matrix elements are diagonal,

$$
t(\vb p,\tilde{\vb p}) = \mel{\vb p}{\frac{\hat{\vb p}^2}{2m}}{\tilde{\vb p}} = \frac{\vb p^2}{2m}\,\delta_{\vb p\tilde{\vb p}} , \tag{1.43}
$$

so that

{{< box type="key" >}}
$$
\hat H_{\mathrm{kin}} = \sum_{\vb p}\frac{\vb p^2}{2m}\,\cre{\vb p}\ann{\vb p} = \sum_{\vb p}\frac{\vb p^2}{2m}\,\hat n_{\vb p} . \tag{1.44}
$$
{{< /box >}}

More generally, **every one-body operator can be brought to a diagonal form** $\sum_\lambda o_\lambda\,\hat n_\lambda$ by using its own eigenbasis as the single-particle basis.

**(b) External potential.** For $\hat V^{\mathrm{ext}} = \sum_{\alpha=1}^N V(\hat{\vb r}_\alpha)$ we need the matrix elements. Since we want to use them together with the kinetic energy, we also work in the momentum basis:

$$
\begin{aligned}
V(\vb p,\tilde{\vb p}) &= \mel{\vb p}{V(\hat{\vb r})}{\tilde{\vb p}} = \int\! \dd^3r\,\dd^3\tilde r\;\braket{\vb p}{\vb r}\,\underbrace{\mel{\vb r}{V(\hat{\vb r})}{\tilde{\vb r}}}_{V(\vb r)\,\delta(\vb r-\tilde{\vb r})}\,\braket{\tilde{\vb r}}{\tilde{\vb p}}\\
&= \frac{1}{\Omega}\int\! \dd^3r\; e^{-i(\vb p - \tilde{\vb p})\cdot\vb r}\,V(\vb r) =: \frac{1}{\Omega}\,\tilde V(\vb p - \tilde{\vb p}) ,
\end{aligned} \tag{1.45}
$$

with the Fourier transform $\tilde V(\vb q) := \int \dd^3r\, e^{-i\vb q\cdot\vb r}\,V(\vb r)$. Hence

{{< box type="key" >}}
$$
\hat V^{\mathrm{ext}} = \frac{1}{\Omega}\sum_{\vb p,\tilde{\vb p}} \tilde V(\vb p - \tilde{\vb p})\,\cre{\vb p}\ann{\tilde{\vb p}} . \tag{1.46}
$$
{{< /box >}}

The interpretation is a **scattering event** ([Fig. 1.4a](../06-two-body-operators/)): the potential annihilates a particle with momentum $\tilde{\vb p}$ and creates one with momentum $\vb p$, with an amplitude that depends only on the **momentum transfer** $\vb p - \tilde{\vb p}$. Combining (a) and (b), the Hamiltonian of **free particles in an external potential** reads

{{< box type="key" >}}
$$
\hat H = \sum_{\vb p}\frac{\vb p^2}{2m}\,\hat n_{\vb p} + \frac{1}{\Omega}\sum_{\vb p,\tilde{\vb p}}\tilde V(\vb p - \tilde{\vb p})\,\cre{\vb p}\ann{\tilde{\vb p}} . \tag{1.47}
$$
{{< /box >}}

**(c) Spin operator.** Let $\lambda$ now denote all quantum numbers *other* than spin, and $\sigma,\sigma' \in \{\uparrow,\downarrow\}$ the spin index. With the Pauli matrices

$$
\sigma_1 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix},
\qquad
\sigma_2 = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix},
\qquad
\sigma_3 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \tag{1.48}
$$

we can define the spin operator

{{< box type="key" >}}
$$
\hat{\vb S} = \sum_\lambda \sum_{\sigma,\sigma'} \cre{\lambda\sigma}\,\vb S_{\sigma\sigma'}\,\ann{\lambda\sigma'} ,
\qquad
(S_m)_{\sigma\sigma'} = \tfrac12\,(\sigma_m)_{\sigma\sigma'} . \tag{1.49}
$$
{{< /box >}}

{{< box type="insight" title="Spin components." >}}
$\hat S_z = \tfrac12 \sum_\lambda \bigl(\hat n_{\lambda\uparrow} - \hat n_{\lambda\downarrow}\bigr)$, while $\hat S_x$ and $\hat S_y$ contain the spin-flip terms $\cre{\lambda\uparrow}\ann{\lambda\downarrow}$ and $\cre{\lambda\downarrow}\ann{\lambda\uparrow}$.

{{< reveal "Proof" >}}
Insert the Pauli matrices Eq. (1.48) into Eq. (1.49). Since $\sigma_3$ is diagonal, only $\sigma=\sigma'$ contributes, with $(S_z)_{\uparrow\uparrow} = -(S_z)_{\downarrow\downarrow} = \tfrac12$. The off-diagonal $\sigma_1$ and $\sigma_2$ give $\hat S_x = \tfrac12\sum_\lambda(\cre{\lambda\uparrow}\ann{\lambda\downarrow} + \cre{\lambda\downarrow}\ann{\lambda\uparrow})$ and $\hat S_y = \tfrac{1}{2i}\sum_\lambda(\cre{\lambda\uparrow}\ann{\lambda\downarrow} - \cre{\lambda\downarrow}\ann{\lambda\uparrow})$.
{{< /reveal >}}
{{< /box >}}

**(d) Density operator in real space.** In the real-space basis, the occupation-number operator becomes the particle density

$$
\hat\rho(\vb r) = \hat\psi^\dagger(\vb r)\,\hat\psi(\vb r) ,
\qquad
\hat N = \int\! \dd^3r\; \hat\rho(\vb r) . \tag{1.50}
$$

Inserting $\hat\psi(\vb r) = \Omega^{-1/2}\sum_{\vb p} e^{i\vb p\cdot\vb r}\,\ann{\vb p}$, its Fourier components are $\hat\rho_{\vb q} := \int\dd^3r\, e^{-i\vb q\cdot\vb r}\,\hat\rho(\vb r) = \sum_{\vb p}\cre{\vb p}\ann{\vb p+\vb q}$, and $\hat N = \hat\rho_{\vb q=0} = \sum_{\vb p}\hat n_{\vb p}$.
