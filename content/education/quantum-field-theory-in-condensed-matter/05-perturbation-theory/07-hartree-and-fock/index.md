---
title: "The Linked-Cluster Theorem II: the first-order result, Hartree and Fock"
section: "5.3"
description: "The connected first-order contractions give the Hartree and the Fock term, the first Feynman diagrams, the first term of the Dyson series with a static self-energy, and the representations of a diagram."
minutes: 20
weight: 70
---
## 5.3.3 The first-order result: Hartree and Fock

We now evaluate the connected options 3 to 6 of Table 5.1 ([Sec. 5.3.1](../06-linked-cluster-theorem/)). Remember that in the interaction picture momenta are conserved under the time evolution with $\hat H_0$. Each line therefore carries Kronecker deltas, which kill most of the momentum sums. Reflecting further that $\vb k'$, $\vb k''$ and $\vb q$ are summed over, options 3 and 4 give identical terms, and so do options 5 and 6 (with $\vb q\to-\vb q$ and $V(\vb q) = V(-\vb q)$). The factor $2$ cancels the $\frac12$ of $\hat H_1$, and

{{< box type="key" >}}
$$
\begin{split}
G(\vb k,\tau) = G^0(\vb k,\tau)
&+ \int_0^\beta\dd\tau_1\;G^0(\vb k,\tau - \tau_1)\,\underbrace{\Bigl[\frac1\Omega\sum_{\vb k'}V(0)\,n_F(\xi_{\vb k'})\Bigr]}_{\text{Hartree}}\,G^0(\vb k,\tau_1)
\\
&- \int_0^\beta\dd\tau_1\;G^0(\vb k,\tau - \tau_1)\,\underbrace{\Bigl[\frac1\Omega\sum_{\vb q}V(\vb q)\,n_F(\xi_{\vb k - \vb q})\Bigr]}_{\text{Fock}}\,G^0(\vb k,\tau_1)
\\
&+ \mathcal O(V^2) .
\end{split} \tag{5.18}
$$
{{< /box >}}

The Hartree term is the interaction with the average density $n_0 = N_0/\Omega$ of all particles, the Fock term the exchange with particles of the same quantum numbers, which enters with the fermionic minus sign. For the Coulomb interaction $V(\vb q)\propto1/q^2$ diverges at $\vb q = 0$. This divergence is cancelled by the neutralising positive background of the ions, which we have not written, and in the homogeneous electron gas the Hartree term drops out.

After pages of calculations and sign mistakes (hopefully an even number of them), this is where Richard Feynman enters: the result (5.18), and much more, can be obtained from small cartoons and a few rules for drawing them. For our first-order calculation the cartoons are shown in Fig. 5.4. The external line enters at time $0$ with momentum $\vb k$, meets the interaction at $\tau_1$ and leaves at $\tau$. Each line is a free Green's function, momentum is conserved at the vertices, and a line that closes on itself at equal times is an occupation number, $G^0(\vb k',0^-) = n_F(\xi_{\vb k'})$. Summed over $\vb k'$, the loop of the Hartree diagram gives the density.

{{< fig src="fig5-4.svg" alt="Left, Hartree: a straight line from 0 to tau with momentum k, at time tau_1 a vertical wavy line V(q = 0) leads to a closed loop with momentum k prime. Right, Fock: the same straight line, with a wavy line V(q) arching from tau_1 back to tau_1 over a segment with momentum k minus q." caption=`**Figure 5.4:** The first-order Feynman diagrams of $G(\vb k,\tau)$, Eq. (5.18). Left: Hartree diagram (options 3 and 4 of Table 5.1). The interaction transfers no momentum, and the loop gives the occupation $n_F(\xi_{\vb k'})$, summed over $\vb k'$. Right: Fock (exchange) diagram (options 5 and 6). The particle travels with momentum $\vb k - \vb q$ between the two ends of the instantaneous interaction.` >}}

**The first term of the Dyson series.** Both brackets in (5.18) are independent of $\tau_1$, and the $\tau_1$ integral is a convolution. With the Fourier transformation of [Sec. 3.3.3](../../03-greens-functions/06-self-energy/) the convolution becomes a product,

$$
\begin{split}
G(\vb k,i\omega_n) &= G^0(\vb k,i\omega_n) + G^0(\vb k,i\omega_n)\,\Sigma^{(1)}(\vb k)\,G^0(\vb k,i\omega_n) + \mathcal O(V^2) ,
\\
\Sigma^{(1)}(\vb k) &= \frac1\Omega\sum_{\vb q}\bigl[V(0) - V(\vb q)\bigr]\,n_F(\xi_{\vb k-\vb q}) .
\end{split} \tag{5.19}
$$

This is the first term of the Dyson series of [Sec. 3.3.3](../../03-greens-functions/06-self-energy/) with a static self-energy. It is the Hartree-Fock self-energy of [Exercise 3.4](../../03-greens-functions/problems/), evaluated with the free occupations $n_F(\xi_{\vb k})$ instead of the interacting ones. With spin, the loop of the Hartree diagram is summed over the spin of the second particle, while the Fock term acts only between equal spins ([Exercise 5.4](../problems/)).

**Representations.** Feynman diagrams can be drawn in coordinate or momentum space and in imaginary time or frequency (Fig. 5.5). For systems with momentum and energy conservation, momentum and frequency is the usual choice. Attention: Feynman diagrams are not graphs of functions, and they are not plotted in a coordinate system. Instead, their labels carry all the necessary information.

{{< fig src="fig5-5.svg" alt="The Hartree diagram drawn three times: with space and time labels (r, tau), with momentum and time labels, and with momentum and Matsubara frequency labels." caption=`**Figure 5.5:** The Hartree diagram in three representations. In momentum and frequency space each line carries a momentum and a fermionic Matsubara frequency, both conserved at the vertices.` >}}
