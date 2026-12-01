---
title: "The Thermal Green's Function"
section: "3.2"
description: "Wick rotation to imaginary time, the thermal (Matsubara) Green's function and its antiperiodicity, Matsubara frequencies and the free thermal Green's function."
minutes: 25
weight: 40
---
## 3.2.1 Definition: the thermal Green's function

At $T\neq0$ the causal Green's function $G_c(\vb r',t';\vb r,t) = -i\expval{\hat T_t\,\hat\psi(\vb r',t')\hat\psi^\dagger(\vb r,t)}$ is defined with the thermal average (3.5). **Problem:** time and temperature appear in two different exponentials. For $t > 0$,

$$
G_c(\vb r,t>0) = -\frac{i}{\mathcal Z}\,\Tr\Bigl(e^{-\beta\hat H}\,e^{i\hat Ht}\,\hat\psi(\vb r)\,e^{-i\hat Ht}\,\hat\psi^\dagger(0)\Bigr),
\qquad \mathcal Z = \Tr e^{-\beta\hat H} . \tag{3.21}
$$

The Boltzmann factor is a real exponential of $\hat H$, the time evolution an imaginary one, and the two do not combine.

**Solution: Wick rotation.** We continue the time to the imaginary axis, $t\to-i\tau$ with real $\tau$. Then $e^{i\hat Ht}\to e^{\hat H\tau}$ has the same form as $e^{-\beta\hat H}$. The field operators in **imaginary time** are

$$
\hat\psi(\vb r,\tau) := e^{\hat H\tau}\,\hat\psi(\vb r)\,e^{-\hat H\tau},
\qquad
\hat\psi^\dagger(\vb r,\tau) := e^{\hat H\tau}\,\hat\psi^\dagger(\vb r)\,e^{-\hat H\tau} . \tag{3.22}
$$

Note that $\hat\psi^\dagger(\vb r,\tau)$ is not the adjoint of $\hat\psi(\vb r,\tau)$ for $\tau\neq0$. The **thermal Green's function** (or Matsubara Green's function) is

{{< box type="key" >}}
$$
G(\vb r',\tau';\vb r,\tau) := -\expval{\hat T_\tau\,\hat\psi(\vb r',\tau')\,\hat\psi^\dagger(\vb r,\tau)} , \tag{3.23}
$$
{{< /box >}}

where $\hat T_\tau$ orders in $\tau$ as $\hat T_t$ does in $t$, with the factor $\zeta$ for an exchange. By the cyclic property of the trace it depends only on $\tau' - \tau$, and we write $G(\tau)$ for $G(\vb r',\tau;\vb r,0)$.

**Watch out: $G$ has only a finite domain**, namely $-\beta\le\tau'-\tau\le\beta$. For $0 < \tau < \tau' < \beta$ the trace in Eq. (3.23) can be written as

$$
\Tr\Bigl(e^{-\beta\hat H}\,e^{\hat H\tau'}\hat\psi(\vb r')e^{-\hat H\tau'}\,e^{\hat H\tau}\hat\psi^\dagger(\vb r)e^{-\hat H\tau}\Bigr) = \Tr\Bigl(e^{-\hat H(\beta-\tau')}\,\hat\psi(\vb r')\,e^{-\hat H(\tau'-\tau)}\,\hat\psi^\dagger(\vb r)\,e^{-\hat H\tau}\Bigr) , \tag{3.24}
$$

and all three exponentials decay (Fig. 3.5a). If $\tau' - \tau$ exceeded $\beta$, one of them would grow, and since the spectrum of $\hat H$ is usually unbounded from above, the trace would diverge.

An important property of $G(\tau)$ follows from the cyclic property of the trace. For $0 < \tau < \beta$,

$$
\begin{align}
G(\vb r',\tau-\beta;\vb r,0) &= -\zeta\,\frac{1}{\mathcal Z}\Tr\Bigl(e^{-\beta\hat H}\,\hat\psi^\dagger(\vb r)\,e^{(\tau-\beta)\hat H}\hat\psi(\vb r')e^{-(\tau-\beta)\hat H}\Bigr) \notag\\
&= -\zeta\,\frac{1}{\mathcal Z}\Tr\Bigl(e^{-\beta\hat H}\,e^{\tau\hat H}\hat\psi(\vb r')e^{-\tau\hat H}\,\hat\psi^\dagger(\vb r)\Bigr) \notag\\
&= \zeta\,G(\vb r',\tau;\vb r,0) . \tag{3.25}
\end{align}
$$

The thermal Green's function is **antiperiodic** with period $\beta$ for fermions and periodic for bosons. A typical fermionic $G(\tau)$ is shown in Fig. 3.5b. It jumps at $\tau = 0$, where the order of the two operators changes, and the values at $0^-$ and at $\beta^-$ give the occupation, $G(0^-) = -G(\beta^-) = \expval{\hat\psi^\dagger\hat\psi}$ for $\vb r = \vb r'$.

{{< fig src="fig3-5.svg" alt="(a) Imaginary-time axis with the two operators and the exponentials between them. (b) The thermal Green's function of free fermions on the interval from minus beta to beta" caption=`**Figure 3.5:** (a) Imaginary-time ordering in the trace (3.24). Between the operators the system evolves with $e^{-\hat H\Delta\tau}$, $\Delta\tau \ge 0$, which is bounded only as long as $\tau' - \tau \le \beta$. (b) Local thermal Green's function $G(\tau)$ of free fermions in a flat band of half-width $D$ at half filling, $\beta D = 10$. It is defined on $[-\beta,\beta]$ (hatched: outside the domain), jumps by $-1$ at $\tau = 0$ and is antiperiodic, $G(\tau - \beta) = -G(\tau)$.` >}}

**Fourier analysis.** Is a Fourier analysis of the $\tau$ dependence still possible? Yes. We continue $G(\tau)$ periodically outside $[-\beta,\beta]$, with period $2\beta$. Its Fourier series contains the frequencies $m\pi/\beta$, $m\in\mathbb Z$, with coefficients

$$
\begin{split}
\frac12\int_{-\beta}^{\beta}\dd\tau\;e^{i\frac{m\pi}{\beta}\tau}\,G(\tau)
&= \frac12\int_0^\beta\dd\tau\;e^{i\frac{m\pi}{\beta}\tau}\,G(\tau) + \frac12\int_0^\beta\dd\tau\;e^{i\frac{m\pi}{\beta}(\tau-\beta)}\,G(\tau-\beta) \\
&= \frac{1 + \zeta(-1)^m}{2}\int_0^\beta\dd\tau\;e^{i\frac{m\pi}{\beta}\tau}\,G(\tau) ,
\end{split} \tag{3.26}
$$

where we used Eq. (3.25) and $e^{-im\pi} = (-1)^m$. For fermions only odd $m$ survive, for bosons only even $m$. The result is a discrete set of frequencies, the **Matsubara frequencies**

{{< box type="key" >}}
$$
\omega_n = \begin{cases} (2n+1)\,\pi/\beta & \text{fermions}\\ 2n\,\pi/\beta & \text{bosons}\end{cases},
\qquad n\in\mathbb Z , \tag{3.27}
$$

$$
\begin{split}
G(\tau) &= \frac1\beta\sum_n G(i\omega_n)\,e^{-i\omega_n\tau},
\\
G(i\omega_n) &= \frac12\int_{-\beta}^{\beta}\dd\tau\;e^{i\omega_n\tau}\,G(\tau) = \int_0^\beta\dd\tau\;e^{i\omega_n\tau}\,G(\tau) .
\end{split} \tag{3.28}
$$
{{< /box >}}

## 3.2.2 The non-interacting thermal Green's function

The same considerations as in [Sec. 3.1.2](../02-free-causal-greens-function/) apply, and the thermal Green's function is analytically even more harmless than the causal one. For free fermions $\hat H = \sum_{\vb p}\xi_{\vb p}\hat n_{\vb p}$ with $\xi_{\vb p} = \varepsilon_{\vb p} - \mu$, the commutator $[\hat H,\ann{\vb p}] = -\xi_{\vb p}\ann{\vb p}$ gives $\ann{\vb p}(\tau) = e^{-\xi_{\vb p}\tau}\ann{\vb p}$ and

$$
G^0(\vb p,\tau) = -e^{-\xi_{\vb p}\tau}\Bigl(\theta(\tau)\bigl(1 - n_F(\xi_{\vb p})\bigr) - \theta(-\tau)\,n_F(\xi_{\vb p})\Bigr),
\qquad
n_F(\xi) = \frac{1}{e^{\beta\xi} + 1} . \tag{3.29}
$$

For $T\to0$, $n_F(\xi)\to\theta(-\xi)$ and Eq. (3.29) becomes the momentum component of Eq. (3.11) with $t = -i\tau$, up to the factor $i$ in the definitions. The transformation (3.28) needs no convergence factor, since the integrand is bounded on $[0,\beta]$:

$$
G^0(\vb p,i\omega_n) = -\bigl(1 - n_F(\xi_{\vb p})\bigr)\,\frac{e^{(i\omega_n - \xi_{\vb p})\beta} - 1}{i\omega_n - \xi_{\vb p}} , \tag{3.30}
$$

and with $e^{i\omega_n\beta} = -1$ and $(1 - n_F)(1 + e^{-\beta\xi}) = 1$,

{{< box type="key" >}}
$$
G^0(\vb p,i\omega_n) = \frac{1}{i\omega_n + \mu - \varepsilon_{\vb p}} . \tag{3.31}
$$
{{< /box >}}

This has the same form as Eq. (3.15), with $\omega + i\delta\operatorname{sgn}(\varepsilon_{\vb p} - \mu)$ replaced by $i\omega_n$. In the language of [Sec. 3.1.3](../03-greens-function-and-resolvent/), it is the single-particle resolvent evaluated at $z = i\omega_n$. The causal and the thermal Green's function are values of one function of a complex frequency at different points, which the spectral representation will make precise. As for Eq. (3.15), the continuum result translates directly to the lattice, with $\vb R$ and $\vb k$ replacing $\vb r$ and $\vb p$.
