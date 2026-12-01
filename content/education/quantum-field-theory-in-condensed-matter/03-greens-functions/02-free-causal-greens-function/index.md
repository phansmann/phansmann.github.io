---
title: "The Single-Particle Green's Function II: free particles"
section: "3.1"
description: "The causal Green's function of free fermions in space and time and in momentum and frequency, the convergence factor, the lattice version and the phonon propagator."
minutes: 25
weight: 20
---
## 3.1.2 The non-interacting causal Green's function

Consider free fermions at $T = 0$, i.e. $\hat H = \sum_{\vb p}(\varepsilon_{\vb p} - \mu)\,\hat n_{\vb p}$ with $\varepsilon_{\vb p} = p^2/2m$ (the spin index is suppressed). The ground state is the Fermi sea, in which all $\vb p$ with $\varepsilon_{\vb p} < \mu$ are occupied. The system is translation invariant in space and time, so the Green's function depends only on $\vb r' - \vb r$ and $t' - t$, and we may set $\vb r = 0$, $t = 0$:

$$
G^0_c(\vb r,t) = -i\,\mel{\mathrm{GS}}{\hat T_t\,\hat\psi(\vb r,t)\,\hat\psi^\dagger(0,0)}{\mathrm{GS}} . \tag{3.9}
$$

We expand the field operators in plane waves, $\hat\psi(\vb r) = \Omega^{-1/2}\sum_{\vb k}e^{i\vb k\cdot\vb r}\,\ann{\vb k}$ and $\hat\psi^\dagger(\vb r) = \Omega^{-1/2}\sum_{\vb k}e^{-i\vb k\cdot\vb r}\,\cre{\vb k}$. For $t > 0$,

$$
\begin{align}
G^0_c(\vb r,t>0) &= -\frac{i}{\Omega}\sum_{\vb k\vb k'} e^{i\vb k\cdot\vb r}\,\mel{\mathrm{GS}}{e^{i\hat Ht}\,\ann{\vb k}\,e^{-i\hat Ht}\,\cre{\vb k'}}{\mathrm{GS}} \notag\\
&= -\frac{i}{\Omega}\sum_{\vb k\vb k'} e^{i\vb k\cdot\vb r - i(\varepsilon_{\vb k'} - \mu)t}\,\mel{\mathrm{GS}}{\ann{\vb k}\,\cre{\vb k'}}{\mathrm{GS}} = -\frac{i}{\Omega}\sum_{\vb k} e^{i\vb k\cdot\vb r - i(\varepsilon_{\vb k} - \mu)t}\,\theta(\varepsilon_{\vb k} - \mu) . \tag{3.10}
\end{align}
$$

Where we use:

1. $\bra{\mathrm{GS}}e^{i\hat Ht} = e^{iE_0t}\bra{\mathrm{GS}}$
2. $\cre{\vb k'}\ket{\mathrm{GS}}$ is either zero or an eigenstate of $\hat H$ with energy $E_0 + \varepsilon_{\vb k'} - \mu$.
3. Momentum conservation, $\mel{\mathrm{GS}}{\ann{\vb k}\cre{\vb k'}}{\mathrm{GS}} \propto \delta_{\vb k\vb k'}$, and $\mel{\mathrm{GS}}{\ann{\vb k}\cre{\vb k}}{\mathrm{GS}} = \mel{\mathrm{GS}}{1 - \hat n_{\vb k}}{\mathrm{GS}} = 1 - \theta(\mu - \varepsilon_{\vb k}) = \theta(\varepsilon_{\vb k} - \mu)$.

The case $t < 0$ is completely analogous ([Exercise 3.1](../problems/)), and together

$$
G^0_c(\vb r,t) = -\frac{i}{\Omega}\sum_{\vb k} e^{i\vb k\cdot\vb r - i(\varepsilon_{\vb k} - \mu)t}\,\Bigl(\theta(t)\,\theta(\varepsilon_{\vb k} - \mu) - \theta(-t)\,\theta(\mu - \varepsilon_{\vb k})\Bigr) . \tag{3.11}
$$

We can now Fourier transform to momentum *and* frequency domains,

$$
\begin{align}
G^0_c(\vb p,\omega) &:= \int\dd^3r\int_{-\infty}^{\infty}\dd t\;e^{-i\vb p\cdot\vb r + i\omega t}\,G^0_c(\vb r,t) \notag\\
&= -i\,\theta(\varepsilon_{\vb p} - \mu)\int_0^{\infty}\dd t\;e^{i(\omega + \mu - \varepsilon_{\vb p})t}
\;+\; i\,\theta(\mu - \varepsilon_{\vb p})\int_{-\infty}^{0}\dd t\;e^{i(\omega + \mu - \varepsilon_{\vb p})t} , \tag{3.12}
\end{align}
$$

where the spatial integral gave $\int\dd^3r\,e^{-i(\vb p - \vb k)\cdot\vb r} = \Omega\,\delta_{\vb k\vb p}$.

{{< box type="insight" title="Question." >}}
Stop and think how to evaluate the time integrals in Eq. (3.12). They do not converge.

{{< reveal "Answer" >}}
They are understood with a convergence factor,

$$
\begin{split}
\int_0^\infty\dd t\;e^{i\alpha t} &:= \lim_{\delta\to0^+}\int_0^\infty\dd t\;e^{i\alpha t - \delta t} = \lim_{\delta\to0^+}\frac{i}{\alpha + i\delta},
\\
\int_{-\infty}^0\dd t\;e^{i\alpha t} &:= \lim_{\delta\to0^+}\frac{-i}{\alpha - i\delta} .
\end{split} \tag{3.13}
$$

The infinitesimal $\delta$ (sometimes called the deltino) shifts the pole off the real axis. Its sign records whether the time integral runs to $+\infty$ or to $-\infty$. From now on the limit $\delta\to0^+$ is implied.
{{< /reveal >}}
{{< /box >}}

With Eq. (3.13),

$$
G^0_c(\vb p,\omega) = \underbrace{\frac{\theta(\varepsilon_{\vb p} - \mu)}{\omega + \mu - \varepsilon_{\vb p} + i\delta}}_{\text{particle addition}} \;+\; \underbrace{\frac{\theta(\mu - \varepsilon_{\vb p})}{\omega + \mu - \varepsilon_{\vb p} - i\delta}}_{\text{particle removal}} , \tag{3.14}
$$

or in one line,

{{< box type="key" >}}
$$
G^0_c(\vb p,\omega) = \frac{1}{\omega + \mu - \varepsilon_{\vb p} + i\delta\,\operatorname{sgn}(\varepsilon_{\vb p} - \mu)} . \tag{3.15}
$$
{{< /box >}}

The pole lies at $\omega = \varepsilon_{\vb p} - \mu$, the energy needed to add a particle with momentum $\vb p$ above the Fermi level, or to remove one below it. It lies below the real axis for addition and above it for removal.

**Lattice version.** Equation (3.15) is the continuum version. The lattice version looks identical: the Bravais vectors $\vb R$ replace $\vb r$, the lattice momentum $\vb k$ in the first Brillouin zone replaces $\vb p$, and the dispersion $\varepsilon_{\vb k}$ of the band, e.g. the tight-binding band (2.6) of the Hubbard model at $U = 0$, replaces $p^2/2m$.

**Propagation in space and time.** Figure 3.4 shows the lattice version of Eq. (3.11) for a chain at half filling, $\varepsilon_k = 2t_{\mathrm{hop}}\cos k$ (we write $t_{\mathrm{hop}}$ for the hopping to keep $t$ for the time). For $t > 0$ a particle added at $x = 0$ spreads over the chain, for $t < 0$ a hole does. The amplitude is concentrated inside a light cone whose front moves with the largest group velocity of the band, $2|t_{\mathrm{hop}}|$, which at half filling is the Fermi velocity $v_F$. Inside the cone the waves with different $k$ interfere. Outside it the amplitude decays only as a power law, visible as faint vertical stripes. The reason is the sharp Fermi surface: the particle can only be added to unoccupied states, so even at $t = 0^\pm$ it is not localised. $G^0_c(x,0^\pm)$ is the Fourier transform of a step function in $k$, it vanishes on even $x \ne 0$ and decays as $1/x$ on odd $x$, and this tail is carried along in time.

{{< fig src="fig3-4.svg" alt="Colour map of the free causal Green's function of a chain over site x and time t, with a light cone" caption=`**Figure 3.4:** Free causal Green's function $|G^0_c(x,t)|$ of a tight-binding chain at half filling, $\varepsilon_k = 2t_{\mathrm{hop}}\cos k$, $\mu = 0$, from the exact $k$-sum. Upper half: particle part ($t > 0$, unoccupied $k$), lower half: hole part ($t < 0$, occupied $k$). Dashed: front $|x| = v_F|t|$ with $v_F = 2|t_{\mathrm{hop}}|$, the largest group velocity. Colour scale $\propto\sqrt{|G^0_c|}$.` >}}

The same propagation with interactions, described by a self-energy, is animated in [the lesson on the self-energy](../06-self-energy/).

**Phonons.** It is also useful to know how the propagator of bosonic phonons looks. Without derivation we note that a phonon field operator is usually defined as

$$
\hat\phi(\vb r,t) := \frac{i}{\sqrt\Omega}\sum_{\vb k}\sqrt{\frac{\nu_{\vb k}}{2}}\,\Bigl(\hat b_{\vb k}\,e^{i(\vb k\cdot\vb r - \nu_{\vb k}t)} - \hat b^\dagger_{\vb k}\,e^{-i(\vb k\cdot\vb r - \nu_{\vb k}t)}\Bigr) , \tag{3.16}
$$

with the phonon frequencies $\nu_{\vb k}$ and the bosonic operators $\hat b_{\vb k}$, $\hat b^\dagger_{\vb k}$. The time dependence is the Heisenberg picture (3.4) with $\hat H = \sum_{\vb k}\nu_{\vb k}\hat b^\dagger_{\vb k}\hat b_{\vb k}$. The phonon Green's function $D(\vb r,t) := -i\expval{\hat T_t\,\hat\phi(\vb r,t)\hat\phi(0,0)}$, usually denoted by $D$, is then

{{< box type="key" >}}
$$
D^0(\vb k,\omega) = \frac{\nu_{\vb k}^2}{\omega^2 - \nu_{\vb k}^2 + i\delta} \tag{3.17}
$$
{{< /box >}}

([Exercise 3.2](../problems/) and Ref. (Abrikosov, Gorkov and Dzyaloshinski 1975)). It has poles at $\omega = \pm(\nu_{\vb k} - i\delta)$, one for the emission and one for the absorption of a phonon.

## References

- A. A. Abrikosov, L. P. Gorkov and I. E. Dzyaloshinski, *Methods of Quantum Field Theory in Statistical Physics* (Dover Publications, New York, 1975).
