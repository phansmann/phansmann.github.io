---
title: "Electronic Classification of Solids"
section: "4.5"
description: "The many-electron ground state of non-interacting electrons, the Fermi energy, and how electron counting separates metals from semiconductors and insulators."
minutes: 12
weight: 70
---
So far we have studied the single-particle eigenstates of $H$. We now return to the full $N_e$-electron problem — still *non-interacting* — and ask how the electrons fill the available bands.

## 4.5.1 The many-electron ground state

For non-interacting electrons the full Hamiltonian is a sum of identical single-particle terms:

$$
\begin{align}
\mathcal{H} \;=\; \sum_{i=1}^{N_e} H_i \;=\; \sum_{i=1}^{N_e}\left[\frac{\vb p_i^2}{2m} + V(\vb r_i)\right] . \tag{4.58}
\end{align}
$$

Since $H_i$ is the same for every electron, the eigenvalues and eigenstates of each $H_i$ are the Bloch states $\psi_{n\vb k}$ with energies $\varepsilon_n(\vb k)$ derived above. Including spin ($\sigma = \uparrow,\downarrow$), each single-particle level is labelled by $(n, \vb k, \sigma)$.

Electrons are **fermions** with half-integer spin, and by the Pauli exclusion principle each single-particle state can be occupied by at most one electron:

$$
\begin{align}
n_{n\vb k\sigma} \;\in\; \{0,\, 1\} . \tag{4.59}
\end{align}
$$

The many-body eigenstates of $\mathcal H$ are uniquely specified by the set of occupation numbers $\{n_{n\vb k\sigma}\}$ (Slater determinants — see [Chapter 5](../../05-electron-electron-interaction/) for a systematic treatment). The total energy is simply

$$
\begin{align}
E_{\mathrm{tot}} \;=\; \sum_{n,\vb k,\sigma} n_{n\vb k\sigma}\;\varepsilon_n(\vb k) ,
\qquad
\sum_{n,\vb k,\sigma} n_{n\vb k\sigma} \;=\; N_e . \tag{4.60}
\end{align}
$$

## 4.5.2 Fermi energy

In the ground state ($T = 0$), the $N_e$ electrons fill the single-particle levels with the lowest energies. The energy of the highest occupied level defines the **Fermi energy** $E_F$:

$$
\begin{align}
\sum_{n,\sigma}\sum_{\vb k:\;\varepsilon_n(\vb k) \leq E_F} 1 \;=\; N_e . \tag{4.61}
\end{align}
$$

Because of the spin degeneracy (and assuming no spin–orbit coupling), each band and $\vb k$-point accommodates two electrons. In each band there are exactly $N$ allowed $\vb k$-values, so a single non-degenerate band holds $2N$ electrons. If the unit cell contains $N_{\mathrm{at}}$ atoms and each atom contributes $Z_e'$ valence electrons, then $N_e = Z_e' N_{\mathrm{at}} N$, and one fills $Z_e' N_{\mathrm{at}}/2$ bands per spin direction.

## 4.5.3 Metals, semiconductors, and insulators

There are two qualitatively different scenarios:

1. **$E_F$ lies inside a band gap.** All bands below the gap are completely filled; all bands above are completely empty. An infinitesimal electric field cannot excite electrons across the gap, so the system is insulating at $T = 0$. If the gap $\Delta$ is small ($\Delta \lesssim 2$ eV), thermal excitation at room temperature promotes a small but relevant number of carriers into the conduction band — this is a **semiconductor**. If $\Delta \gtrsim 4$ eV, the material is an **insulator**.

2. **$E_F$ lies inside a band (or bands overlap at $E_F$).** The highest occupied band is only partially filled. There are empty states at energies infinitesimally above the occupied states, so an arbitrarily weak electric field can accelerate electrons and create a current. The system is a **metal**.

## 4.5.4 Electron-counting rules

The electronic classification can often be predicted from simple electron counting. Let $Z_e'$ be the number of valence electrons per unit cell:

- **Odd $Z_e'$:** The topmost occupied band is necessarily only half-filled $\Rightarrow$ **metal**. Examples: alkali metals (Li, Na, K with $Z_e' = 1$), noble metals (Cu, Ag, Au with $Z_e' = 1$ in the $s$-band), trivalent metals (Al, Ga with $Z_e' = 3$).

- **Even $Z_e'$:** The topmost occupied band could be completely filled, leading to a semiconductor or insulator. However, this is only the case if there is a gap between the filled and empty bands. If bands overlap, the material remains metallic despite having an even number of electrons. Examples of the first case: Si, Ge (diamond structure, $Z_e' = 8$ per 2-atom cell, semiconductor), NaCl ($Z_e' = 8$, insulator). Example of the second case: alkaline-earth metals (Be, Mg, Ca with $Z_e' = 2$, metallic because $s$- and $p$-bands overlap).

{{< fig src="fig4-5.svg" width="520" alt="Three band schemes: a metal with one band filled up to the dashed Fermi energy, a semiconductor with a filled valence band and an empty conduction band separated by a small gap Delta, and an insulator with a large gap." caption=`**Figure 4.5:** Schematic band filling for a metal (partially filled band, Fermi energy inside a band), a semiconductor (small gap), and an insulator (large gap). The shaded regions indicate filled states.` >}}
