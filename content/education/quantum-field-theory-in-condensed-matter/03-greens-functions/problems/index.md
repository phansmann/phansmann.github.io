---
title: "Problems for Chapter 3"
section: "P"
description: "Eight problems on causal, thermal, retarded and advanced Green's functions, the Hartree-Fock self-energy, the Lehmann representation, Kramers-Kronig relations and conformal maps."
minutes: 240
weight: 900
---
{{< box type="exercise" title="Problem 3.1: The causal Green's function for negative times" >}}
Derive the $t<0$ part of Eq. (3.11). Which states $\ann{\vb k}\ket{\mathrm{GS}}$ contribute, and where does the relative sign between the two terms come from? Evaluate the Fourier transform of this part with Eq. (3.13) and confirm the second term of Eq. (3.14).
{{< /box >}}

{{< box type="exercise" title="Problem 3.2: The phonon propagator" >}}
Use Eq. (3.16) at $T = 0$ to show that $D^0(\vb k,t) = -i\,\frac{\nu_{\vb k}}{2}\,e^{-i\nu_{\vb k}\abs{t}}$ for the Fourier component with momentum $\vb k$ (use $\nu_{-\vb k} = \nu_{\vb k}$). Fourier transform in $t$ with Eq. (3.13) and obtain Eq. (3.17).
{{< /box >}}

{{< box type="exercise" title="Problem 3.3: Free bosons in imaginary time" >}}
Repeat [Sec. 3.2.2](../04-thermal-greens-function/) for free bosons with $\xi_{\vb p} > 0$. Show that $G^0(\vb p,\tau)$ is periodic with period $\beta$, express it with the Bose function $n_B(\xi) = 1/(e^{\beta\xi} - 1)$, and show that $G^0(\vb p,i\omega_n) = 1/(i\omega_n - \xi_{\vb p})$ with the bosonic Matsubara frequencies. Why is $\xi_{\vb p} > 0$, i.e. $\mu$ below the lowest single-particle energy, required?
{{< /box >}}

{{< box type="exercise" title="Problem 3.4: Hartree-Fock self-energy" >}}
For free particles the two-particle Green's function factorises into all pairings of an annihilator with a creator, $G_2(1,2;3,4) = G(1,4)\,G(2,3) + \zeta\,G(1,3)\,G(2,4)$. (We will prove this as Wick's theorem.) Use this factorisation with the interacting $G$ as an approximation in Eq. (3.40).

(a) Show that $G(\vb r,\tau;\vb r',\tau^+) = -\zeta\expval{\hat\psi^\dagger(\vb r')\hat\psi(\vb r)}$.

(b) Show that the self-energy is static, $\Sigma(\vb r',\tau';\vb r'',\tau'') = \delta(\tau' - \tau'')\,\Sigma_{\mathrm{HF}}(\vb r',\vb r'')$, with

$$
\Sigma_{\mathrm{HF}}(\vb r',\vb r'') = \delta(\vb r' - \vb r'')\int\dd^3r_1\,V(\vb r' - \vb r_1)\,n(\vb r_1) \;+\; \zeta\,V(\vb r' - \vb r'')\,\expval{\hat\psi^\dagger(\vb r'')\hat\psi(\vb r')} ,
$$

where $n(\vb r) = \expval{\hat\psi^\dagger(\vb r)\hat\psi(\vb r)}$. Identify the Hartree (direct) and the Fock (exchange) term. Which sign does the exchange term have for fermions?

(c) For the homogeneous system, show that $\Sigma_{\mathrm{HF}}(\vb p) = n\,\tilde V(0) + \frac{\zeta}{\Omega}\sum_{\vb k}\tilde V(\vb p - \vb k)\,n_{\vb k}$, with the Fourier transform $\tilde V$ of the interaction and the momentum distribution $n_{\vb k}$. Why does this self-energy not change the shape of the spectral function, only the positions of the poles?
{{< /box >}}

{{< box type="exercise" title="Problem 3.5: Spectral function of the two-site Hubbard model" >}}
Take the two-site Hubbard model of Exercise 2.3 ([Chapter 2](../../02-models/)) at half filling, $\mu = U/2$ and $T = 0$, and compute the local spectral function $A_{1\sigma}(\omega)$ from Eq. (3.48).

(a) List the eigenstates and energies of $\hat H - \mu\hat N$ with one and with three electrons. Which of them are reached from the singlet ground state (2.82) by $\cre{1\sigma}$ and $\ann{1\sigma}$?

(b) Show that $A_{1\sigma}(\omega)$ has four poles, at $\omega = \pm(c - \abs{t})$ with weight $\frac14(1 + 2\abs{t}/c)$ and at $\omega = \pm(c + \abs{t})$ with weight $\frac14(1 - 2\abs{t}/c)$, where $c = \sqrt{U^2/4 + 4t^2}$. Check the sum rule (3.50).

(c) Discuss the limits $U = 0$ (bonding and antibonding level) and $U\gg\abs{t}$ (two peaks at $\pm U/2$, the precursors of the lower and upper Hubbard band). Which peaks belong to $A^+$, which to $A^-$?
{{< /box >}}

{{< box type="exercise" title="Problem 3.6: Green's functions in the time domain" >}}
(a) Insert the eigenstates (3.44) into $G^R_{\alpha\alpha'}(t) = -i\,\theta(t)\expval{\{\ann{\alpha}(t),\cre{\alpha'}(0)\}}$ and use Eq. (3.13) to show that its Fourier transform is Eq. (3.59). Do the same for $G^A$.

(b) Repeat the calculation for the causal Green's function at finite temperature and obtain Eq. (3.60).

(c) Repeat [Sec. 3.4.1](../07-lehmann-representation/) for bosons. Show that the weight in Eq. (3.48) becomes $e^{-\beta E_i} - e^{-\beta E_j}$, that the sum rule contains the commutator, and that $A_{\alpha\alpha}(\omega)$ has the sign of $\omega$.
{{< /box >}}

{{< box type="exercise" title="Problem 3.7: Kramers-Kronig relations for a damped level" >}}
Consider the retarded Green's function $G^R(\omega) = 1/(\omega - \varepsilon + i\Gamma)$ of a single level with damping $\Gamma > 0$.

(a) Where is the pole of $G^R(z)$? Show that $G^R(t) = -i\,\theta(t)\,e^{-i\varepsilon t - \Gamma t}$ and that its Fourier transform is $G^R(\omega)$.

(b) Verify both Kramers-Kronig relations (3.62) explicitly. Evaluate the integrals with the residue theorem (3.54).

(c) Which spectral function belongs to $G^R$? Check the sum rule (3.50) and the limit $\Gamma\to0^+$.
{{< /box >}}

{{< box type="exercise" title="Problem 3.8: The single level as a conformal map" >}}
(a) Show that $G(z) = 1/(z - \varepsilon)$ maps the line $\operatorname{Im}z = y > 0$ to the circle with centre $-i/(2y)$ and radius $1/(2y)$. Which point of the line is mapped to the lowest point of the circle? What is the image of the vertical line $\operatorname{Re}z = \varepsilon + x$?

(b) Compute the Jacobian matrix of $(x,y)\mapsto(\operatorname{Re}G,\operatorname{Im}G)$ and confirm the form (3.64). By which angle does $G$ rotate small squares at $z = \varepsilon + iy$?

(c) Show with Eq. (3.66) that for a Lorentzian spectral function of half width $\gamma$ the loop at height $y$ belongs to a Lorentzian of half width $\gamma + y$. What does this mean for the information about $\gamma$ that the first Matsubara frequency carries when $\gamma\ll\pi/\beta$?

(d) Show that $\tilde G(z) = G(z) + c\,(e^{\beta z} + 1)$ with a real $c\neq0$ agrees with $G$ at all fermionic Matsubara frequencies. Find a point in the upper half-plane at which $\operatorname{Im}\tilde G > 0$. Which property of a Green's function does $\tilde G$ violate for $\abs{z}\to\infty$?
{{< /box >}}
