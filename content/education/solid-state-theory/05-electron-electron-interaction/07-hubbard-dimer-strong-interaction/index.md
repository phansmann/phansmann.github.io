---
title: "The Hubbard Dimer II: atomic limit, general case and strong interaction"
section: "5.4"
description: "The atomic limit, the exact two-electron spectrum at finite hopping and interaction, and the singlet ground state for strong interaction that no single Slater determinant can describe."
minutes: 20
weight: 70
---
## 5.4.3 The atomic limit $t=0$

Without hopping the Hamiltonian contains only number operators,

$$
H^{\mathrm{Dimer}}_{t=0} = U\bigl(\hat n_{1\uparrow}\hat n_{1\downarrow} + \hat n_{2\uparrow}\hat n_{2\downarrow}\bigr) + \varepsilon\,\hat N_e . \tag{5.70}
$$

The interaction term **counts double occupancies**. All 16 Slater determinants of [Eq. (5.58)](../06-hubbard-dimer-noninteracting-limit/) are eigenstates, with eigenvalue

$$
E = (\#\,\text{double occupancies})\cdot U + N_e\,\varepsilon , \tag{5.71}
$$

for example

$$
\begin{align*}
H\ket{\uparrow,\downarrow} &= (0\cdot U + 2\varepsilon)\ket{\uparrow,\downarrow},
\qquad
H\ket{\uparrow\downarrow,\downarrow} = (U + 3\varepsilon)\ket{\uparrow\downarrow,\downarrow}, \\
H\ket{\uparrow\downarrow,\uparrow\downarrow} & = (2U + 4\varepsilon)\ket{\uparrow\downarrow,\uparrow\downarrow} .
\end{align*}
$$

## 5.4.4 The general case $t\neq0$, $U\neq0$

In all sectors except $N_e = 2$, $S_z = 0$ the number of double occupancies is the same for every basis state of the sector. A finite $U$ then only shifts the $U=0$ levels:

$$
\def\arraystretch{1.3}
\begin{array}{c|l|l}
N_e & \text{eigenstates} & \text{energy} \\\hline
0 & \ket{0} & 0 \\
1 & \tfrac{1}{\sqrt2}(\ket{\sigma,-} \pm \ket{-,\sigma}) & \varepsilon \mp t \\
2 & \ket{\uparrow,\uparrow},\ \ket{\downarrow,\downarrow} & 2\varepsilon \\
3 & \tfrac{1}{\sqrt2}(\ket{\uparrow\downarrow,\sigma} \pm \ket{\sigma,\uparrow\downarrow}) & 3\varepsilon \pm t + U \\
4 & \ket{\uparrow\downarrow,\uparrow\downarrow} & 4\varepsilon + 2U
\end{array} \tag{5.72}
$$

In the remaining sector the two doubly occupied basis states acquire the energy $U$. Since the rotation $R$ of [Eq. (5.66)](../06-hubbard-dimer-noninteracting-limit/) does not mix singly and doubly occupied states, it still does its job:

$$
R^\dagger H R =
\begin{pmatrix}
2\varepsilon & 0 & 0 & 0 \\
0 & 2\varepsilon & -2t & 0 \\
0 & -2t & 2\varepsilon + U & 0 \\
0 & 0 & 0 & 2\varepsilon + U
\end{pmatrix} . \tag{5.73}
$$

Two eigenstates can be read off, $\tfrac{1}{\sqrt2}(\ket{\uparrow,\downarrow} + \ket{\downarrow,\uparrow})$ with energy $2\varepsilon$ and $\tfrac{1}{\sqrt2}(\ket{\uparrow\downarrow,-} - \ket{-,\uparrow\downarrow})$ with energy $2\varepsilon + U$. The remaining $2\times2$ block has the eigenvalues

{{< box type="key" >}}
$$
\begin{pmatrix} 2\varepsilon & -2t \\ -2t & 2\varepsilon + U \end{pmatrix}
\quad\Longrightarrow\quad
E_\mp = 2\varepsilon + \frac{U}{2} \mp \sqrt{4t^2 + \frac{U^2}{4}} . \tag{5.74}
$$
{{< /box >}}

The eigenvectors are a bit more involved. They are superpositions of the form

$$
\ket{\psi_{\mp}} = \frac{\alpha_{\mp}}{\sqrt2}\bigl(\ket{\uparrow,\downarrow} - \ket{\downarrow,\uparrow}\bigr) + \frac{\beta_{\mp}}{\sqrt2}\bigl(\ket{\uparrow\downarrow,-} + \ket{-,\uparrow\downarrow}\bigr),
\qquad \alpha_\mp^2 + \beta_\mp^2 = 1 , \tag{5.75}
$$

whose coefficients depend on $U/t$. For $U = 0$ we recover [Eq. (5.68)](../06-hubbard-dimer-noninteracting-limit/) with $\abs{\alpha} = \abs{\beta} = 1/\sqrt2$.

## 5.4.5 The interesting case $U \gg t$

For strong interaction we expand the square root in Eq. (5.74), using $\sqrt{1+x^2} = 1 + x^2/2 + \ldots$:

$$
E_\mp = 2\varepsilon + \frac U2 \mp \frac U2\sqrt{1 + \frac{16t^2}{U^2}} = 2\varepsilon + \frac U2 \mp \frac U2\Bigl(1 + \frac{8t^2}{U^2} + \mathcal O\bigl(t^4/U^4\bigr)\Bigr) , \tag{5.76}
$$

so that

{{< box type="key" >}}
$$
\begin{align}
E_- \approx 2\varepsilon - \frac{4t^2}{U}
\quad\leftrightarrow\quad
\ket{\psi_-} \approx \frac{1}{\sqrt2}\bigl(\ket{\uparrow,\downarrow} - \ket{\downarrow,\uparrow}\bigr)
\quad(\text{\textbf{singlet}}), \tag{5.77} \\[4pt]
E_+ \approx 2\varepsilon + U + \frac{4t^2}{U}
\quad\leftrightarrow\quad
\ket{\psi_+} \approx \frac{1}{\sqrt2}\bigl(\ket{\uparrow\downarrow,-} + \ket{-,\uparrow\downarrow}\bigr) . \notag
\end{align}
$$
{{< /box >}}

The two-electron spectrum for $U \gg t$ is shown in Fig. 5.9. The ground state is the spin singlet with one electron per site. It lies below the threefold degenerate spin triplet, $\tfrac{1}{\sqrt2}(\ket{\uparrow,\downarrow} + \ket{\downarrow,\uparrow})$, $\ket{\uparrow,\uparrow}$, $\ket{\downarrow,\downarrow}$ with $S = 1$ and $S_z = 0, \pm1$, by the energy $4t^2/U$. The reason is that the singlet can lower its energy by virtual hopping into the doubly occupied states, whereas for the triplet this is forbidden by the Pauli principle. The two states with a doubly occupied site are separated from this low-energy quartet by the large energy $U$.

{{< fig src="fig5-9.svg" caption="**Figure 5.9:** Spectrum of the Hubbard dimer with $N_e = 2$ electrons for $U \gg t$ and $\varepsilon = 0$ (not to scale). The singlet ground state is separated from the triplet by $4t^2/U$, and the states with a doubly occupied site lie higher by the interaction $U$." alt="Four horizontal energy levels: the singlet at minus 4t squared over U, the triplet at zero, and the two states with a doubly occupied site at U and at U plus 4t squared over U." width="740" >}}

{{< box type="key" >}}
**Important:** the sector $N_e = 2$, $S_z = 0$ is the only one in which the eigenfunctions **cannot be expressed as a single Slater determinant**. Any approximation that maps the problem onto an effective single-particle model has only single Slater determinants as eigenstates. It will therefore fail for such states.
{{< /box >}}

For the dimer this failure is easy to diagnose, because we have the exact solution. For $10^{23}$ electrons we do not. The question of the next section is therefore: if we insist on a single-particle description, what is the best one we can get?
