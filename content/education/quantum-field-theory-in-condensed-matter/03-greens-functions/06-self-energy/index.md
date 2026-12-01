---
title: "Equation of Motion and Self-Energy II: the self-energy"
section: "3.3"
description: "The self-energy as the effective potential of all other particles, the interacting thermal Green's function, the Dyson equation, and the hybridisation function as a self-energy from downfolding."
minutes: 30
weight: 60
---
## 3.3.3 The self-energy

**Definition of the self-energy.** The term with $G_2$ in Eq. (3.39) prevents a closed equation for $G$. We disguise our ignorance with a pretentious symbol and define the **self-energy** $\Sigma$ by writing the interaction term of Eq. (3.39) as a convolution with $G$,

$$
\begin{split}
&\int\dd^3r''\;V(\vb r' - \vb r'')\;G_2(\vb r''\tau',\vb r'\tau';\vb r''\tau'^+,\vb r\tau) \\
&\qquad=: -\int\dd^3r''\int_0^\beta\dd\tau''\;\Sigma(\vb r',\tau';\vb r'',\tau'')\,G(\vb r'',\tau'';\vb r,\tau) .
\end{split} \tag{3.40}
$$

This defines $\Sigma$ as long as $G$, read as a matrix in $(\vb r,\tau)$, can be inverted. It is not an approximation, and nothing is gained yet, since $\Sigma$ is as unknown as $G_2$. The convolution is chosen because it is the general linear one-body kernel acting on the particle, an effective potential that may be nonlocal in space and in time. A one-body potential is the special case of a kernel local in space and time, $v(\vb r')\,\delta(\vb r' - \vb r'')\,\delta(\tau' - \tau'')$. The Hartree-Fock factorisation of $G_2$ gives a kernel that is instantaneous but nonlocal in space ([Exercise 3.4](../problems/)), and the elimination of a band in the side remark at the end of this section gives one that is nonlocal in time. The self-energy is the effective potential that all other particles exert on the one we follow. It is complex in general, and its imaginary part describes damping. The equation of motion now has the closed form

$$
\begin{split}
\bigl[\partial_{\tau'} + h_0(\vb r')\bigr]\,G(\vb r',\tau';\vb r,\tau) &+ \int\dd^3r''\int_0^\beta\dd\tau''\;\Sigma(\vb r',\tau';\vb r'',\tau'')\,G(\vb r'',\tau'';\vb r,\tau) \\
&= -\delta(\vb r' - \vb r)\,\delta(\tau' - \tau) .
\end{split} \tag{3.41}
$$

**Fourier transformation.** In a translation invariant system ($v = 0$) all functions depend only on the differences of their arguments, $G(\vb r',\tau';\vb r,\tau) = G(\vb r' - \vb r,\tau' - \tau)$, and the same holds for $\Sigma$. We insert the representation of the insight above (the Question at the end of [Sec. 3.3.2](../05-equation-of-motion/)),

$$
G(\vb r,\tau) = \frac{1}{\beta\Omega}\sum_{\vb p,n}e^{i\vb p\cdot\vb r - i\omega_n\tau}\,G(\vb p,i\omega_n) ,
$$

and the same for $\Sigma$. It has the same (anti)periodicity in $\tau$ as $G$: shifting the three operators at $\tau'$ on the left-hand side of Eq. (3.40) by $\beta$ costs $\zeta^3 = \zeta$, and $\Sigma$ is this left-hand side times the inverse of $G$. In the convolution, the integrals over the intermediate point give Kronecker deltas,

$$
\begin{gather*}
\int\dd^3r''\;e^{i\vb p\cdot(\vb r' - \vb r'')}\,e^{i\vb q\cdot(\vb r'' - \vb r)} = \Omega\,\delta_{\vb p\vb q}\,e^{i\vb p\cdot(\vb r' - \vb r)} ,
\\
\int_0^\beta\dd\tau''\;e^{-i\omega_n(\tau' - \tau'')}\,e^{-i\omega_m(\tau'' - \tau)} = \beta\,\delta_{nm}\,e^{-i\omega_n(\tau' - \tau)} ,
\end{gather*}
$$

where the second uses that $\omega_n - \omega_m$ is a bosonic Matsubara frequency, $e^{i(\omega_n - \omega_m)\beta} = 1$. One of the two momentum and frequency sums collapses, and the convolution becomes a product,

$$
\begin{align*}
&\int\dd^3r''\int_0^\beta\dd\tau''\;\Sigma(\vb r' - \vb r'',\tau' - \tau'')\,G(\vb r'' - \vb r,\tau'' - \tau) \\
&\qquad= \frac{1}{\beta\Omega}\sum_{\vb p,n}e^{i\vb p\cdot(\vb r' - \vb r) - i\omega_n(\tau' - \tau)}\;\Sigma(\vb p,i\omega_n)\,G(\vb p,i\omega_n) .
\end{align*}
$$

The other terms of Eq. (3.41) transform as in the insight, $\partial_{\tau'}\to -i\omega_n$, $h_0\to\varepsilon_{\vb p} - \mu$ and $\delta(\vb r' - \vb r)\,\delta(\tau' - \tau)\to 1$. Comparing coefficients,

$$
\bigl(-i\omega_n + \varepsilon_{\vb p} - \mu + \Sigma(\vb p,i\omega_n)\bigr)\,G(\vb p,i\omega_n) = -1 ,
$$

so the interacting thermal Green's function is

{{< box type="key" >}}
$$
G(\vb p,i\omega_n) = \frac{1}{i\omega_n + \mu - \varepsilon_{\vb p} - \Sigma(\vb p,i\omega_n)} . \tag{3.42}
$$
{{< /box >}}

**Dyson equation.** Compared with Eq. (3.31), $G^{-1} = (G^0)^{-1} - \Sigma$. Multiplying by $G^0$ from the left and by $G$ from the right gives

$$
G = G^0 + G^0\,\Sigma\,G , \tag{3.43}
$$

the **Dyson equation**. In $(\vb p,i\omega_n)$ it is an equation between numbers (matrices, if spin or orbital indices are kept). Transformed back, each product becomes a convolution again,

$$
G(1,2) = G^0(1,2) + \int\dd3\,\dd4\;G^0(1,3)\,\Sigma(3,4)\,G(4,2) ,
\qquad
\int\dd j \equiv \int\dd^3r_j\int_0^\beta\dd\tau_j ,
$$

and in this form it holds without translation invariance. It is Eq. (3.41) with $G^0$ applied from the left, since $G^0$ is the inverse of $-(\partial_{\tau'} + h_0)$. For $v \ne 0$ this $G^0$ is the Green's function of $h_0$ including the lattice potential. Iterating it gives the geometric series

$$
G = G^0 + G^0\,\Sigma\,G^0 + G^0\,\Sigma\,G^0\,\Sigma\,G^0 + \dots ,
$$

which reads from right to left: the particle propagates freely, is scattered by the effective potential $\Sigma$, propagates freely again, and so on.

Up to now the self-energy is a black box. It contains all effects of the interaction on the propagation of a single particle, and every approximation for $G$ in the following chapters is an approximation for $\Sigma$. The simplest one replaces $G_2$ in Eq. (3.40) by products of single-particle Green's functions and gives the Hartree-Fock self-energy ([Exercise 3.4](../problems/)). Perturbation theory will produce $\Sigma$ order by order in the interaction $V$. On a lattice, $\vb k$ replaces $\vb p$ as before.

The two animations below show what a self-energy does to the propagation of an electron in real space and real time, the interacting counterpart of Fig. 3.4 in [Sec. 3.1.2](../02-free-causal-greens-function/).

{{< video src="ladder_greater.mp4" poster="ladder_greater_poster.png" caption=`**Animation: model self-energies on a chain.** An electron is injected at site 0 of a half-filled tight-binding chain at $T = 0$. Shown is $|G^>(x,t)|^2$, with the greater Green's function $G^>(x,t) = -i\expval{\ann{x}(t)\,\cre{0}}$ (the particle part of the causal Green's function, $t > 0$). Columns from left to right: free ($\Sigma = 0$, the upper half of Fig. 3.4), constant damping $\Sigma = -i\Gamma$ with $\Gamma = 0.08$, the Hubbard-I self-energy $\Sigma = U/2 + (U^2/4)/(\omega + i0)$ at $U = 4$, and the same with the pole broadened, $\omega + i\gamma$ with $\gamma = 0.3$. Top row: the amplitude along the chain at the current time (square-root scale). Middle row: the space-time picture up to the current time, dashed: the front $|x| = 2|t_{\mathrm{hop}}|\,t$ of the free band. Bottom: the weight $W(t)$ still in the state “ground state plus one bare electron”. A self-energy with real poles reshapes the band (Hubbard-I: the front is slower) but keeps $W = 1$. An imaginary part makes the coherent amplitude decay, and the weight goes into many-particle states. Energies in units of $|t_{\mathrm{hop}}|$, times in units of $1/|t_{\mathrm{hop}}|$.` >}}

{{< video src="square_greater.mp4" poster="square_greater_poster.png" caption=`**Animation: DMFT self-energies on the square lattice.** An electron is injected at site 0 of the half-filled Hubbard model on the square lattice, $|G^>(\vb x,t)|^2$ as in the previous animation, at temperature $T = 0.05$. The local self-energies come from DMFT with the iterated perturbation theory solver. Columns: free ($\Sigma = 0$), a Fermi liquid at $U = 4$ (quasiparticle weight $Z = 0.65$), a correlated metal at $U = 10$ ($Z = 0.16$) and a Mott insulator at $U = 14$ (half bandwidth $4$). Top row: the amplitude in the plane, dashed: the front $|x|, |y| = 2|t_{\mathrm{hop}}|\,t$ of the free band. Middle row: space-time picture along the cut $y = 0$. Bottom: the weight $W(t)$ still in the state “ground state plus one bare electron”. With increasing $U$ only a coherent part of weight $Z$ propagates, with the velocity reduced by $Z$, and the incoherent rest stays behind. In the Mott insulator the amplitude stays near site 0 and decays, nothing propagates. Energies in units of $|t_{\mathrm{hop}}|$, times in units of $1/|t_{\mathrm{hop}}|$.` >}}

{{< box type="side" title="Optional: downfolding also gives a self-energy." >}}
This remark is not needed for what follows. An object with the same structure as $\Sigma$, but with a different origin, appears already without interaction. Take the impurity level coupled to a band of [Sec. 3.1.3](../03-greens-function-and-resolvent/), for fermions without spin,

$$
\hat H = \varepsilon_d\,\dcre{}\dann{} + \sum_{\vb k}\varepsilon_{\vb k}\,\ccre{\vb k}\cann{\vb k} + V\sum_{\vb k}\bigl(\dcre{}\cann{\vb k} + \ccre{\vb k}\dann{}\bigr) ,
$$

with all energies measured from $\mu$. Here $V$ is the hybridisation, not the interaction of Eq. (3.33). The equation of motion of $G_d(\tau) = -\expval{\hat T_\tau\,\dann{}(\tau)\,\dcre{}}$ follows as in [Sec. 3.3.2](../05-equation-of-motion/), now with $-\partial_\tau\dann{}(\tau) = [\dann{}(\tau),\hat H] = \varepsilon_d\dann{}(\tau) + V\sum_{\vb k}\cann{\vb k}(\tau)$. It contains the mixed function $G_{\vb kd}(\tau) = -\expval{\hat T_\tau\,\cann{\vb k}(\tau)\,\dcre{}}$, whose own equation of motion contains $G_d$ again,

$$
\begin{align*}
(\partial_\tau + \varepsilon_d)\,G_d(\tau) + V\sum_{\vb k}G_{\vb kd}(\tau) &= -\delta(\tau) ,
\\
(\partial_\tau + \varepsilon_{\vb k})\,G_{\vb kd}(\tau) + V\,G_d(\tau) &= 0 .
\end{align*}
$$

The second equation has no $\delta(\tau)$, since $\zcomm{\cann{\vb k}}{\dcre{}} = 0$. Its differential operator is that of the free band Green's function, $(\partial_\tau + \varepsilon_{\vb k})\,g_{\vb k}(\tau) = -\delta(\tau)$, so it is solved by $G_{\vb kd}(\tau) = V\int_0^\beta\dd\tau''\,g_{\vb k}(\tau - \tau'')\,G_d(\tau'')$. Inserted into the first equation,

$$
\begin{align*}
(\partial_\tau + \varepsilon_d)\,G_d(\tau) + \int_0^\beta\dd\tau''\;\Delta(\tau - \tau'')\,G_d(\tau'') &= -\delta(\tau) ,
\\
\Delta(\tau) &= V^2\sum_{\vb k}g_{\vb k}(\tau) .
\end{align*}
$$

Eliminating the band has turned the coupling into a convolution in time, of the same form as the self-energy term in Eq. (3.41). The particle leaves the impurity at $\tau''$, travels through the band and returns at $\tau$, and the kernel $\Delta$ is the amplitude of this excursion: a potential with memory. With $g_{\vb k}(i\omega_n) = 1/(i\omega_n - \varepsilon_{\vb k})$, the Fourier transformation above gives $G_d(i\omega_n) = 1/(i\omega_n - \varepsilon_d - \Delta(i\omega_n))$, which is Eq. (3.20) at $z = i\omega_n$ and has the form (3.42) with $\Sigma$ replaced by $\Delta$. The origin is different, however. The hybridisation function comes from downfolding the non-interacting band onto the impurity, as in [Chapter 2](../../02-models/), and is known exactly. The self-energy comes from the interaction, and since $G_2$ cannot be eliminated in this way, it has to be approximated.
{{< /box >}}
