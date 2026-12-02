---
title: "The Homogeneous Electron Gas in Hartree-Fock"
section: "5.6"
description: "Jellium in Hartree-Fock: the cancellation of the Hartree term against the positive background, the exchange potential, the Hartree-Fock dispersion with its logarithmic singularity, and the exchange energy."
minutes: 30
weight: 90
---
We now apply the Hartree-Fock approximation to the homogeneous electron gas of [Section 5.3.1](../05-models-in-second-quantization/). In this and the following sections we write $\hbar$ explicitly again.

## 5.6.1 Jellium Hamiltonian and decoupling

In first quantization the Hamiltonian of $N_e$ electrons in the presence of a positive charge distribution reads

$$
H = \sum_{i=1}^{N_e}\left(\frac{\vb p_i^2}{2m} - \int_V\dd^3r'\,\frac{e^2\,\rho^+(\vb r')}{\abs{\vb r_i - \vb r'}}\right) + \frac12\sum_{i\neq j}\frac{e^2}{\abs{\vb r_i - \vb r_j}} , \tag{5.99}
$$

where $\rho^+(\vb r')$ is the number density of the positive charges. For the electrons the positive charges act as an external potential, compare [Eq. (5.35)](../04-one-and-two-particle-operators/). In second quantization, in the plane-wave basis with spin,

$$
H = \sum_{\vb k,\sigma}\frac{\hbar^2\vb k^2}{2m}\,\hat n_{\vb k\sigma} - \sum_{\vb k,\vb q,\sigma}\frac{4\pi e^2}{\vb q^2}\,\rho^+(\vb q)\,c^\dagger_{\vb k+\vb q,\sigma}c_{\vb k\sigma} + \frac{1}{2V}\sum_{\substack{\vb k,\vb k',\vb q\\ \sigma,\sigma'}}\frac{4\pi e^2}{\vb q^2}\,
c^\dagger_{\vb k+\vb q,\sigma}c^\dagger_{\vb k'-\vb q,\sigma'}c_{\vb k'\sigma'}c_{\vb k\sigma} , \tag{5.100}
$$

with the Fourier coefficient $\rho^+(\vb q) = \frac1V\int_V\dd^3r\,e^{-i\vb q\cdot\vb r}\rho^+(\vb r)$. The interaction term has the form of [Eq. (5.46)](../05-models-in-second-quantization/). We decouple it following the recipe [Eq. (5.80)](../08-hartree-fock-approximation/). The two Hartree terms are equal and so are the two Fock terms, which cancels the factor $\tfrac12$:

$$
\begin{align}
H_{\mathrm{eff}} = &\sum_{\vb k,\sigma}\frac{\hbar^2\vb k^2}{2m}\,\hat n_{\vb k\sigma} - \sum_{\vb k,\vb q,\sigma}\frac{4\pi e^2}{\vb q^2}\,\rho^+(\vb q)\,c^\dagger_{\vb k+\vb q,\sigma}c_{\vb k\sigma} \notag \\
&+ \frac1V\sum_{\substack{\vb k,\vb k',\vb q\\ \sigma,\sigma'}}\frac{4\pi e^2}{\vb q^2}
\Bigl(\bigl\langle c^\dagger_{\vb k'-\vb q,\sigma'}c_{\vb k'\sigma'}\bigr\rangle\,c^\dagger_{\vb k+\vb q,\sigma}c_{\vb k\sigma} - \bigl\langle c^\dagger_{\vb k+\vb q,\sigma}c_{\vb k'\sigma'}\bigr\rangle\,c^\dagger_{\vb k'-\vb q,\sigma'}c_{\vb k\sigma}\Bigr) . \tag{5.101}
\end{align}
$$

In the Hartree term we recognise the Fourier coefficient of the electron density,

$$
\rho^-(\vb q) = \frac1V\sum_{\vb k',\sigma'}\bigl\langle c^\dagger_{\vb k'-\vb q,\sigma'}c_{\vb k'\sigma'}\bigr\rangle , \tag{5.102}
$$

so that the Hartree term is nothing but the electrostatic potential of the average electron charge distribution, and it has exactly the form of the background term:

$$
\begin{align}
H_{\mathrm{eff}} = \sum_{\vb k,\sigma}\frac{\hbar^2\vb k^2}{2m}\,\hat n_{\vb k\sigma}
&+ \sum_{\vb k,\vb q,\sigma}\frac{4\pi e^2}{\vb q^2}\,\underbrace{\bigl(\rho^-(\vb q) - \rho^+(\vb q)\bigr)}_{(*)}\,c^\dagger_{\vb k+\vb q,\sigma}c_{\vb k\sigma} \notag \\
&- \frac1V\sum_{\substack{\vb k,\vb k',\vb q\\ \sigma,\sigma'}}\frac{4\pi e^2}{\vb q^2}\,
\underbrace{\bigl\langle c^\dagger_{\vb k+\vb q,\sigma}c_{\vb k'\sigma'}\bigr\rangle}_{=\,\delta_{\sigma\sigma'}\,\delta_{\vb k',\vb k+\vb q}\,\langle\hat n_{\vb k'\sigma}\rangle}\,c^\dagger_{\vb k'-\vb q,\sigma'}c_{\vb k\sigma} . \tag{5.103}
\end{align}
$$

$(*)$ If we assume that the positive charge is completely smeared out in real space, and that the system is charge neutral, the electron density is homogeneous as well and the bracket vanishes: the Hartree potential of the electrons cancels the potential of the positive background. This is the **jellium model**. We will have to come back to this cancellation in [Section 5.7](../10-screening-thomas-fermi/).

## 5.6.2 Exchange potential and Hartree-Fock dispersion

Only the kinetic energy and the Fock term survive. Evaluating the Kronecker deltas in Eq. (5.103) and renaming $\vb k + \vb q \to \vb k'$,

{{< box type="key" >}}
$$
H_{\mathrm{eff}} = \sum_{\vb k,\sigma}\Bigl(\underbrace{\frac{\hbar^2\vb k^2}{2m}
\underbrace{-\,\frac1V\sum_{\vb k'}\frac{4\pi e^2}{\abs{\vb k - \vb k'}^2}\,\langle\hat n_{\vb k'\sigma}\rangle}_{V_{\mathrm{ex}}(\vb k)\ \text{“exchange potential”}}}_{\varepsilon_{\mathrm{HF}}(\vb k)}\Bigr)\,\hat n_{\vb k\sigma} . \tag{5.104}
$$
{{< /box >}}

$H_{\mathrm{eff}}$ is a single-particle Hamiltonian with the $\vb k$-dependent potential $V_{\mathrm{ex}}$, the **exchange potential**, which originates from the antisymmetry of the wave function under particle exchange. It is attractive, and only electrons of the same spin contribute. The effective single-particle energy $\varepsilon_{\mathrm{HF}}(\vb k)$ is the quantity $\tilde\varepsilon_k$ of [Eq. (5.88)](../08-hartree-fock-approximation/).

We can evaluate $\varepsilon_{\mathrm{HF}}(\vb k)$ in closed form at $T = 0$. The eigenstates of $H_{\mathrm{eff}}$ are plane waves, so the ground state is the filled Fermi sphere, $\langle\hat n_{\vb k'\sigma}\rangle = \Theta(k_F - \abs{\vb k'})$, and the self-consistency is trivially fulfilled. Replacing the sum by an integral, $\frac1V\sum_{\vb k'} \to \int\frac{\dd^3k'}{(2\pi)^3}$,

$$
\frac1V\sum_{\abs{\vb k'}\leq k_F}\frac{4\pi e^2}{\abs{\vb k - \vb k'}^2} = \frac{4\pi e^2}{(2\pi)^3}\int_{\abs{\vb k'}<k_F}\frac{\dd^3k'}{\abs{\vb k - \vb k'}^2} = \frac{2e^2k_F}{\pi}\,F\!\left(\frac{k}{k_F}\right), \tag{5.105}
$$

with the function

$$
F(x) = \frac12 + \frac{1 - x^2}{4x}\,\ln\abs{\frac{1+x}{1-x}} , \tag{5.106}
$$

which we will meet again in [Section 5.7.4](../11-screening-lindhard-friedel/). The result is

{{< box type="key" >}}
$$
\varepsilon_{\mathrm{HF}}(k) = \frac{\hbar^2k^2}{2m} - \frac{e^2k_F}{2\pi}\left(2 + \frac{k_F^2 - k^2}{k\,k_F}\,\ln\abs{\frac{k + k_F}{k - k_F}}\right) . \tag{5.107}
$$
{{< /box >}}

Figure 5.11 compares it with the free dispersion. The exchange term lowers all single-particle energies, most strongly at the bottom of the band, where $V_{\mathrm{ex}}(0) = -2e^2k_F/\pi$.

{{< fig src="fig5-11.svg" caption="**Figure 5.11:** Hartree-Fock dispersion Eq. (5.107) of the homogeneous electron gas compared with the free-electron parabola $\varepsilon^0(k) = \hbar^2k^2/2m$ for a representative density. Inset: the slope $\dd\varepsilon_{\mathrm{HF}}/\dd k$ diverges logarithmically at the Fermi momentum." alt="Energy against k over k_F: the free parabola and the lower Hartree-Fock dispersion, with an inset in which the group velocity diverges at k_F." width="520" >}}

{{< box type="remark" >}}
The logarithm in Eq. (5.107) makes the slope of $\varepsilon_{\mathrm{HF}}(k)$, and hence the group velocity, diverge at $k = k_F$. This is not observed in real metals. It is a consequence of the long range of the bare Coulomb interaction, that is of the singularity of $4\pi e^2/q^2$ at small $q$, and it disappears as soon as the interaction is screened ([Section 5.7](../10-screening-thomas-fermi/)).
{{< /box >}}

## 5.6.3 Total energy

We can also compute the total energy from Eq. (5.107). According to [Section 5.5.5](../08-hartree-fock-approximation/) we have to sum the single-particle energies of the occupied states, but with half of the interaction contribution in order to avoid the double counting:

$$
\begin{align}
E^{\mathrm{HF}} &= \sum_{\abs{\vb k}<k_F,\,\sigma}\left(\frac{\hbar^2k^2}{2m} - \underbrace{\frac12}_{\substack{\text{double counting}\\ \text{correction}}}\frac{e^2k_F}{2\pi}\left(2 + \frac{k_F^2 - k^2}{k\,k_F}\,\ln\abs{\frac{k + k_F}{k - k_F}}\right)\right) \notag \\
&= \sum_{\abs{\vb k}<k_F}\left(\frac{\hbar^2k^2}{m} - \frac{e^2k_F}{2\pi}\left(2 + \frac{k_F^2 - k^2}{k\,k_F}\,\ln\abs{\frac{k + k_F}{k - k_F}}\right)\right) . \tag{5.108}
\end{align}
$$

Converting the sum into an integral, using $\int_0^1\dd x\,x^2F(x) = \tfrac14$ and the electron number $N_e = V k_F^3/(3\pi^2)$, one obtains

{{< box type="key" >}}
$$
E^{\mathrm{HF}} = N_e\left(\frac{3}{10}\,\frac{\hbar^2k_F^2}{m} - \frac{3e^2}{4\pi}\,k_F\right) = E_{\mathrm{kin}} + E_{\mathrm{exchange}} . \tag{5.109}
$$
{{< /box >}}

The first term is the kinetic energy of the free Fermi gas, $\tfrac35$ of the Fermi energy per electron. The second term is the **exchange energy**. It is negative: the Pauli principle keeps electrons of equal spin apart and thereby reduces their Coulomb repulsion. We will need Eq. (5.109) again in [Section 5.8](../12-density-functional-theory/).

## 5.6.4 A second look at the $\vb q = 0$ cancellation

The cancellation $(*)$ in Eq. (5.103) should have left you with a slight doubt. A homogeneous charge distribution $\rho^+(\vb r) = n_0 = \text{const}$ has a single non-vanishing Fourier coefficient,

$$
\rho^+(\vb q) = n_0\,\delta_{\vb q,0},
\qquad
\rho^-(\vb q) = n_0\,\delta_{\vb q,0} , \tag{5.110}
$$

and this is obviously awkward: both the background term and the Hartree term in Eq. (5.103) carry the prefactor $4\pi e^2/\vb q^2$, which diverges precisely at $\vb q = 0$. We have subtracted two infinite quantities.

The origin of the problem is that Hartree-Fock does not change the long-range nature of the Coulomb interaction, $1/r \leftrightarrow 1/q^2$. In reality the Coulomb interaction in a metal is **screened**. This is the second shortcoming of the Hartree-Fock approximation, next to the restriction to single Slater determinants, and the subject of the next section.
