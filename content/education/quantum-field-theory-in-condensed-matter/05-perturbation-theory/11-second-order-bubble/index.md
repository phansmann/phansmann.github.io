---
title: "Outlook: a diagram of second order"
section: "5.5"
description: "The second-order bubble diagram with the Feynman rules, the polarisation bubble, and how a loop with two interaction lines acts like a frequency-dependent, screened interaction."
minutes: 15
weight: 110
---
## 5.5.4 Outlook: a diagram of second order

Figure 5.9a shows a diagram of second order (just count the wavy lines). It has one closed loop, so $n = 2$ and $F = 1$, and two sets of free internal variables: the transfer $\vb q,i\nu_m$ and the labels $\vb k',i\omega_{n'}$ of the loop. The rules of [Sec. 5.4.2](../08-feynman-rules/) give

$$
\begin{split}
G^{(2)}_{\mathrm{bubble}}(\vb k,i\omega_n) = {}&-(2s+1)\;G^0(\vb k,i\omega_n)^2\;\frac{1}{(\beta\Omega)^2}\sum_{\vb q,m}\,\sum_{\vb k',n'}V(\vb q)^2
\\
&\times G^0(\vb k - \vb q,i\omega_n - i\nu_m)\;G^0(\vb k' + \vb q,i\omega_{n'} + i\nu_m)\;G^0(\vb k',i\omega_{n'}) .
\end{split} \tag{5.27}
$$

No line closes on itself, and no convergence factor is needed. The two frequency sums are a good exercise for (5.26) ([Exercise 5.7](../problems/)).

{{< fig src="fig5-9.svg" alt="(a) The labelled bubble diagram: the external line k, i omega_n meets two vertical wavy lines q, i nu_m, between them the line k minus q, i omega_n minus i nu_m, and on top a closed loop with the lines k prime plus q, i omega_n prime plus i nu_m and k prime, i omega_n prime. (b) The loop with its two wavy lines replaced by a double wavy line W, which turns the diagram into a Fock diagram with W and the line G^0." caption=`**Figure 5.9:** (a) A diagram of second order with its labels. (b) Replacing the loop and its two wavy lines by a double wavy line $W$ turns it into a Fock diagram with an interaction that depends on frequency.` >}}

The diagram also teaches us something without any calculation. The sum over $\vb k'$ and $n'$ involves only the two lines of the loop, and it depends only on $\vb q$ and $i\nu_m$. With

$$
\Pi^0(\vb q,i\nu_m) = (2s+1)\,\frac{1}{\beta\Omega}\sum_{\vb k',n'}G^0(\vb k' + \vb q,i\omega_{n'} + i\nu_m)\,G^0(\vb k',i\omega_{n'}) \tag{5.28}
$$

the diagram reads

$$
G^{(2)}_{\mathrm{bubble}}(\vb k,i\omega_n) = -\,G^0(\vb k,i\omega_n)^2\;\frac{1}{\beta\Omega}\sum_{\vb q,m}\Bigl[V(\vb q)\,\Pi^0(\vb q,i\nu_m)\,V(\vb q)\Bigr]\,G^0(\vb k - \vb q,i\omega_n - i\nu_m) .
$$

Compare this with the Fock diagram (5.20), where $i\omega_{n'} = i\omega_n - i\nu_m$: it is the same expression with $V(\vb q)$ replaced by $V\,\Pi^0\,V$. If we replace the loop and its two wavy lines by a double wavy line, the diagram starts to resemble the Fock diagram suspiciously (Fig. 5.9b). The double wavy line is an effective interaction $W(\vb q,i\nu_m)$ which depends on frequency. This answers the question of [Sec. 5.4.1](../08-feynman-rules/): an interaction depends on frequency when it is mediated by something that needs time to react. Here this is the other electrons, which rearrange around a charge and screen it. We will return to $\Pi^0$ and to screening in the context of linear response.
