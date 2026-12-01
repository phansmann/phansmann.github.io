---
title: "The Single-Particle Green's Function III: Green's function vs. resolvent"
section: "3.1"
description: "The free Green's function as a resolvent, the interacting one as a matrix element of the many-body resolvent, and downfolding as a block of the resolvent."
minutes: 15
weight: 30
---
## 3.1.3 Green's function vs. resolvent

In Sec. 2.2.4 ([Chapter 2](../../02-models/)) we called the resolvent $\hat G_Q(E) = (E\hat Q - \hat H_{QQ})^{-1}$ the first Green's function of this course. We can now make the statement precise, in three steps.

**The free Green's function is a resolvent.** For free particles $\hat h\ket{\vb p} = (\varepsilon_{\vb p} - \mu)\ket{\vb p}$, and the eigenbasis form (2.18) of the single-particle resolvent gives $\mel{\vb p}{(z - \hat h)^{-1}}{\vb p} = 1/(z + \mu - \varepsilon_{\vb p})$. This is Eq. (3.15) at the complex energy $z = \omega + i\delta\operatorname{sgn}(\varepsilon_{\vb p} - \mu)$. One difference to Chapter 2 matters. There the energy $E$ stayed away from the spectrum of $\hat H_{QQ}$, which was separated by a gap of order $U$, so the denominators never vanished. Here $\omega$ scans the spectrum, the poles are the excitation energies, and the infinitesimal $i\delta$ decides on which side they are passed. Its sign is fixed by the time ordering.

**The interacting Green's function is a matrix element of the many-body resolvent.** Let $\hat H\ket{\mathrm{GS}} = E_0\ket{\mathrm{GS}}$ and $G_c(\vb p,t) = -i\expval{\hat T_t\,\ann{\vb p}(t)\,\cre{\vb p}(0)}$ at $T = 0$. For $t > 0$ the Heisenberg operators give $G_c(\vb p,t) = -i\mel{\mathrm{GS}}{\ann{\vb p}\,e^{-i(\hat H - E_0)t}\,\cre{\vb p}}{\mathrm{GS}}$. The time integral (3.13), applied to each eigenvalue of $\hat H$, turns $e^{-i(\hat H - E_0)t}$ into an operator inverse, and the same holds for $t<0$. The result is

{{< box type="key" >}}
$$
\begin{split}
G_c(\vb p,\omega) &= \mel{\mathrm{GS}}{\ann{\vb p}\,\bigl(\omega - (\hat H - E_0) + i\delta\bigr)^{-1}\,\cre{\vb p}}{\mathrm{GS}} \\
&\quad\;-\;\zeta\,\mel{\mathrm{GS}}{\cre{\vb p}\,\bigl(\omega + (\hat H - E_0) - i\delta\bigr)^{-1}\,\ann{\vb p}}{\mathrm{GS}} .
\end{split} \tag{3.18}
$$
{{< /box >}}

The Green's function is the resolvent of the full many-body Hamiltonian, evaluated in the state $\cre{\vb p}\ket{\mathrm{GS}}$ with one particle added and in the state $\ann{\vb p}\ket{\mathrm{GS}}$ with one particle removed. For free fermions $\cre{\vb p}\ket{\mathrm{GS}}$ and $\ann{\vb p}\ket{\mathrm{GS}}$ are eigenstates with $\hat H - E_0 = \pm(\varepsilon_{\vb p} - \mu)$, and Eq. (3.18) reduces to Eq. (3.14). Inserting the eigenbasis form (2.18) of the resolvent into Eq. (3.18) will lead to the spectral representation of the Green's function.

**Downfolding is the block of a resolvent.** Let $\hat P + \hat Q = \id$ be a partition of the Hilbert space as in Chapter 2 and $\hat R(z) = (z - \hat H)^{-1}$ the full resolvent. Its $\hat P$-$\hat P$ block is

{{< box type="key" >}}
$$
\hat P\hat R(z)\hat P = \bigl(z\hat P - \hat H_{\mathrm{eff}}(z)\bigr)^{-1},
\qquad
\hat H_{\mathrm{eff}}(z) = \hat H_{PP} + \hat H_{PQ}\,\hat G_Q(z)\,\hat H_{QP} , \tag{3.19}
$$
{{< /box >}}

where the inverse is taken on $\hat P\mathcal H$ and $\hat H_{\mathrm{eff}}$ is the energy-dependent effective Hamiltonian (2.19). *Proof:* Take the $\hat P$-$\hat P$ and $\hat Q$-$\hat P$ blocks of $(z - \hat H)\hat R = \id$: $(z\hat P - \hat H_{PP})\hat R_{PP} - \hat H_{PQ}\hat R_{QP} = \hat P$ and $-\hat H_{QP}\hat R_{PP} + (z\hat Q - \hat H_{QQ})\hat R_{QP} = 0$. The second gives $\hat R_{QP} = \hat G_Q(z)\hat H_{QP}\hat R_{PP}$, and inserted into the first, $(z\hat P - \hat H_{\mathrm{eff}}(z))\hat R_{PP} = \hat P$. The eigenvalue equation $\hat H_{\mathrm{eff}}(E)\ket{\psi_P} = E\ket{\psi_P}$ of Chapter 2 asks for the poles of this block. In Chapter 2 we kept the many-body states with one particle per site (Hubbard) or on the impurity (SIAM, the single-impurity Anderson model). Applied instead to the single-particle problem of an impurity level in a band ($U = 0$), with $\hat P$ the impurity orbital and $\hat Q$ the band states, Eq. (3.19) gives the impurity Green's function

$$
G_d(z) = \frac{1}{z - \varepsilon_d - \Delta(z)},
\qquad
\Delta(z) = \sum_{\vb k}\frac{V^2}{z - \varepsilon_{\vb k}} , \tag{3.20}
$$

with the hybridisation function $\Delta$ of Sec. 2.3.9. This is the opposite partition mentioned there. The band has been eliminated exactly, at the price of an energy-dependent term in the denominator. For interacting particles the self-energy of [Sec. 3.3.3](../06-self-energy/) takes over this role.
