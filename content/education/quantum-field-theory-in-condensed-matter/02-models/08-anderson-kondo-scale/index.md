---
title: "From the Anderson Impurity to the Kondo Model IV: the Kondo model and the Kondo scale"
section: "2.3"
description: "Restriction to the Fermi surface (Approximation B), the Kondo model, the regimes of the Anderson model and the Kondo temperature."
minutes: 20
weight: 80
---
## 2.3.8 Approximation B: the Kondo model

The result (2.62) is an effective model for the whole band. The Kondo model is its restriction to band states near the Fermi surface. This is **Approximation B**:

$$
\begin{align}
\abs{\varepsilon_{\vb k}},\;\abs{\varepsilon_{\vb k'}}\ll\abs{\varepsilon_d},\;U + \varepsilon_d
\qquad\Longrightarrow\qquad
J_{\vb k\vb k'}\to J,\quad K_{\vb k\vb k'}\to K, \tag{2.66}
\end{align}
$$

with

$$
\begin{align}
J = 2V^2\biggl[\frac{1}{\abs{\varepsilon_d}} + \frac{1}{U + \varepsilon_d}\biggr] = \frac{2V^2\,U}{\abs{\varepsilon_d}\,(U + \varepsilon_d)},
\qquad
K = \frac{V^2}{2}\biggl[\frac{1}{\abs{\varepsilon_d}} - \frac{1}{U + \varepsilon_d}\biggr] . \tag{2.67}
\end{align}
$$

It is a statement about the range of validity of the effective model, not a step in the downfolding: the model is used only at energies and temperatures small compared with the charge-fluctuation scales. In practice the band is cut off at $\pm D$ around $E_F$, with $D$ now understood as a cutoff small compared with $\abs{\varepsilon_d}$ and $U + \varepsilon_d$. With constant couplings the sums over $\vb k$ and $\vb k'$ collapse onto the local band operators (2.56),

{{< box type="key" >}}

$$
\begin{align}
\hat H_K = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\ccre{\vb k\sigma}\cann{\vb k\sigma} + J\,\hat{\vb S}_d\cdot\hat{\vb s}_0 + K\,\hat\psi^\dagger_0\hat\psi_0 ,
\qquad
\rho J = \frac{2\Gamma}{\pi}\,\frac{U}{\abs{\varepsilon_d}\,(U + \varepsilon_d)}\ll1 . \tag{2.68}
\end{align}
$$

{{< /box >}}

The dimensionless coupling $\rho J$ is small precisely because of Approximation A: it is $\Gamma$ divided by the charge-fluctuation scales. This is where the “small $J$” of the Kondo model comes from.

- **Kinetic exchange, antiferromagnetic.** As in the Hubbard model, $J$ arises from virtual charge fluctuations and is positive for the same Pauli reason: a band electron with the same spin as the impurity cannot join it, so only antiparallel configurations gain energy. Here two paths contribute, with costs $\abs{\varepsilon_d}$ and $U + \varepsilon_d$.
- **Symmetric point.** At $\varepsilon_d = -U/2$ both costs equal $U/2$, $J = 8V^2/U$ and $K = 0$. Compare $J = 4t^2/U$: the factor $2$ is the two paths, which in the Hubbard case were the two orderings on one bond.
- **Potential scattering** is the one genuinely new term. It is present away from the symmetric point and should not be dropped silently. It does not affect the spin physics at this order but shifts the phase of the band states ([Exercise 2.10](../../02-models/problems/)).
- **Sign of $V$.** Only $V^2$ enters, as only $t^2$ did.

{{< box type="remark" title="Names and signs." >}}

The Kondo model is also called the $s$-$d$ model, the two names denote the same Hamiltonian. The exchange $J\,\hat{\vb S}_d\cdot\hat{\vb s}_0$ between a localised $d$ spin and the conduction $s$ electrons was introduced by Zener (1951) and used by Kasuya (1956) and Yosida (1957). Kondo (1964) found the logarithmic third-order scattering in it, after which his name attached to the model. Much of the literature writes $-J\,\hat{\vb S}_d\cdot\hat{\vb s}_0$, so that the antiferromagnetic case is $J<0$. This convention stems from Zener's ferromagnetic $s$-$d$ coupling in rare earths. The downfolding produces the antiferromagnetic sign automatically, and we keep $J>0$.

{{< /box >}}

The counterpart of the two-site check is an impurity coupled to a single band level ([Exercise 2.9](../../02-models/problems/)). It reproduces the singlet-triplet splitting $J$ exactly, including the role of the constants $E_0$ and $K$, and shows Approximation A in its simplest form.

## 2.3.9 Regimes of the Anderson impurity model and the Kondo scale

The same formula $\hat H_{\mathrm{eff}}(E) = \hat H_{PP} + \hat H_{PQ}\hat G_Q(E)\hat H_{QP}$ produced the Heisenberg and the Kondo model. What differs is what it hands over.

- *Two approximations, kept apart.* Approximation A ($\Gamma\ll\abs{\varepsilon_d}$, $U + \varepsilon_d$) is the downfolding and has the Hubbard counterpart $z\abs{t}\ll U$. Approximation B (band energies $\ll\abs{\varepsilon_d}$, $U + \varepsilon_d$) restricts the effective model to the Fermi-surface region and has no counterpart. The Kondo model with constant $J$ exists only under B. Keeping $J_{\vb k\vb k'}$ is legitimate and sometimes necessary, for instance for the band-edge behaviour.
- *Mixed valence.* When $\abs{\varepsilon_d}$ or $U + \varepsilon_d$ is comparable to $\Gamma$, Approximation A fails: the impurity charge fluctuates, $\hat P_1\mathcal H$ is not separated from its neighbours, and the Kondo model does not exist as a limit. The Anderson model is more general than the Kondo model, not equivalent to it.
- *What the Kondo model then does.* Second-order processes in $J$ involve band particle-hole pairs of arbitrarily small energy. The sum over them gives $\rho J\ln(D/T)$, which grows without bound as $T\to0$ and signals the **Kondo scale** $T_K\sim D\,e^{-1/\rho J}$. In the Hubbard to Heisenberg case every intermediate state cost at least $U - 2z\abs{t}$, so no such logarithm appeared. The retained block had a gap there and has none here. Same technique, opposite outcome, and the reason is the spectrum of the kept block. Figure 2.9 shows what $T_K$ does to an observable.
- *Opposite partition.* Keeping the impurity and eliminating the band instead gives the **hybridisation function** $\Delta(E) = \sum_{\vb k}V^2/(E - \varepsilon_{\vb k})$, the object at the heart of the single-particle Green's function of the Anderson model and of dynamical mean-field theory. One Hamiltonian, two choices of $\hat P$, two different effective descriptions.
- *Generalisations.* A $\vb k$-dependent $V_{\vb k}$ replaces $V^2$ by $V_{\vb k}V^*_{\vb k'}$ in $J_{\vb k\vb k'}$ and $K_{\vb k\vb k'}$ and changes nothing else. An $N$-fold degenerate level gives the **Coqblin-Schrieffer model** (Coqblin and Schrieffer 1969), with SU($N$) exchange in place of $\hat{\vb S}_d\cdot\hat{\vb s}_0$ ([Exercise 2.12](../../02-models/problems/)).

{{< fig src="fig2-9.svg" alt="Two panels of T times the impurity susceptibility: against T over D for four couplings, and the collapse onto one universal curve against T over T_K with experimental data" caption=`**Figure 2.9:** Impurity susceptibility of the spin-$\tfrac12$ Kondo model, computed with Wilson's numerical renormalisation group (NRG) for a flat band of half-width $D$ (discretisation $\Lambda = 2$, 1000 kept states, averaged over four discretisation offsets). Plotted is $T\chi_{\mathrm{imp}}$, which is $\tfrac14$ for a free spin $\tfrac12$ (dashed). (a) Against $T/D$ for four couplings. The dots mark $T_K$, defined as in Wilson's work by $\chi_{\mathrm{imp}}(T\to0) = w/(4T_K)$ with the Wilson number $w = 0.4128$. $T_K$ drops from $2\times10^{-2}D$ at $\rho J = 0.3$ to $10^{-5}D$ at $\rho J = 0.1$. (b) The same curves against $T/T_K$ (only $T < 10^{-2}D$) fall onto one universal curve, which below $T_K$ follows the Fermi-liquid line $wT/(4T_K)$. Circles: measurements of Piquard et al. on a charge pseudospin $\tfrac12$ of a metallic island, a circuit realisation of the Kondo model rather than a magnetic impurity (data from Zenodo, doi 10.5281/zenodo.10033055, CC BY 4.0, shown unchanged except that two of their twenty data sets, incomplete in the export, are omitted). Their $T_K$ is fitted separately for each coupling, so each data set meets the curve at its lowest temperature by construction. The collapse over the remaining decades is not imposed.` >}}

What the figure shows is the content of the statement that $T_K$ is the only low-energy scale. For $T\gg T_K$ the impurity behaves as a free moment, with logarithmic corrections in $\rho J\ln(D/T)$. The same logarithm in the scattering rate of the conduction electrons gives the rise of the resistivity on cooling that Kondo explained (Kondo 1964). Around $T_K$ the impurity spin and the conduction electrons bind into a singlet, and for $T\ll T_K$ the moment is gone: $\chi_{\mathrm{imp}}$ is finite, as for a Fermi liquid, and the impurity scatters at the unitary limit. No finite order of perturbation theory in $\rho J$ produces this crossover. The full curves were first computed by Wilson with the numerical renormalisation group (Wilson 1975), the method behind Fig. 2.9, and later exactly with the Bethe ansatz. Both methods are beyond these notes.



## References

- Clarence Zener, *Interaction Between the $d$ Shells in the Transition Metals*, Physical Review **81**, 440-444 (1951).
- Tadao Kasuya, *A Theory of Metallic Ferro- and Antiferromagnetism on Zener's Model*, Progress of Theoretical Physics **16**, 45-57 (1956).
- Kei Yosida, *Magnetic Properties of Cu-Mn Alloys*, Physical Review **106**, 893-898 (1957).
- Jun Kondo, *Resistance Minimum in Dilute Magnetic Alloys*, Progress of Theoretical Physics **32**, 37-49 (1964).
- B. Coqblin, J. R. Schrieffer, *Exchange Interaction in Alloys with Cerium Impurities*, Physical Review **185**, 847-853 (1969).
- C. Piquard, P. Glidic, C. Han, A. Aassime, A. Cavanna, U. Gennser, Y. Meir, E. Sela, A. Anthore, F. Pierre, *Observing the universal screening of a Kondo impurity*, Nature Communications **14**, 7263 (2023), [doi:10.1038/s41467-023-42857-4](https://doi.org/10.1038/s41467-023-42857-4).
- Kenneth G. Wilson, *The renormalization group: Critical phenomena and the Kondo problem*, Reviews of Modern Physics **47**, 773-840 (1975).
