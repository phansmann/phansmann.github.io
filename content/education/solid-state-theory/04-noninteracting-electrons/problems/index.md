---
title: "Problems for Chapter 4"
section: "P"
description: "Six problems on the Bloch theorem, nearly free electrons, effective masses, tight-binding bands, Wannier functions and electron counting."
minutes: 120
weight: 900
---

{{< box type="exercise" title="Problem 4.1: Bloch theorem in one dimension" >}}

Consider a 1D lattice with lattice constant $a$ and $N$ unit cells with periodic boundary conditions.

**(a)** Show that the translation operator $T_a\,f(x) = f(x+a)$ can be written as $T_a = e^{ipa/\hbar}$, where $p = -i\hbar\,\partial_x$.

**(b)** Derive the allowed $k$-values from the periodic boundary condition $\psi(x + Na) = \psi(x)$ and the Bloch condition.

**(c)** Let $V(x) = V_0\cos(2\pi x/a)$. Write down the Fourier-space Schrödinger equation (4.20) explicitly and verify that it couples only coefficients $c_q$ and $c_{q \pm 2\pi/a}$.

{{< /box >}}

{{< box type="exercise" title="Problem 4.2: Nearly-free electrons in 1D: band gap (after Czycholl, Problem 5.5)" >}}

Consider a 1D lattice with potential $V(x) = 2V_1\cos(2\pi x/a)$ (so $V_G = V_1$ for $G = \pm 2\pi/a$ and zero otherwise).

**(a)** Identify the free-electron bands in the reduced zone scheme and locate the points in $k$-space where degeneracies occur.

**(b)** At the zone boundary $k = \pi/a$, set up the $2 \times 2$ secular equation (4.27) and solve for the two eigenvalues. Verify that the gap equals $2|V_1|$.

**(c)** Compute the eigenvectors at $k = \pi/a$ and show that they correspond to the standing waves $\cos(\pi x/a)$ and $\sin(\pi x/a)$. Discuss which one has lower energy and why.

**(d)** Sketch the band structure in the reduced zone scheme, indicating the free-electron parabolas and the nearly-free-electron bands with the gap.

{{< /box >}}

{{< box type="exercise" title="Problem 4.3: Effective mass from a tight-binding band" >}}

Consider the 2D square-lattice tight-binding band with nearest-neighbour hopping $t$:

$$
\begin{align}
\varepsilon(\vb k) \;=\; -2t\bigl[\cos(k_x a) + \cos(k_y a)\bigr] . \tag{4.70}
\end{align}
$$

**(a)** Compute the effective mass tensor $m^*_{\alpha\beta}$ at the $\Gamma$-point $\vb k = (0,0)$ and at the $M$-point $\vb k = (\pi/a,\pi/a)$.

**(b)** Compute the group velocity $\vb v(\vb k)$. Along which direction in $k$-space is $|\vb v|$ maximal?

**(c)** Show that the density of states has a logarithmic (Van Hove) singularity at $E = 0$ (half filling). *Hint:* Use the surface integral formula (4.66) and note that $\nabla_{\vb k}\,\varepsilon = 0$ at the saddle points $\vb k = (\pi/a, 0)$ and $(0, \pi/a)$.

{{< /box >}}

{{< box type="exercise" title="Problem 4.4: Tight-binding model: 1D chain with two orbitals per site" >}}

Consider a 1D chain with lattice constant $a$. Each site hosts two orbitals (labelled $s$ and $p$) with on-site energies $\varepsilon_s$ and $\varepsilon_p$ ($\varepsilon_s < \varepsilon_p$). The hopping integrals between nearest neighbours are $t_{ss}$ (between $s$-orbitals), $t_{pp}$ (between $p$-orbitals), and $t_{sp}$ (between $s$ and $p$ on adjacent sites). Assume the direct overlap $I = 0$.

**(a)** Write down the $2 \times 2$ Hamiltonian matrix $h(k)$ in the basis $\{|s,k\rangle,\,|p,k\rangle\}$.

**(b)** Diagonalise $h(k)$ to obtain the two energy bands $\varepsilon_\pm(k)$.

**(c)** Under what condition on the hopping parameters does a band gap exist for all $k$? Give an expression for the gap at the zone boundary.

**(d)** Consider the special case $\varepsilon_s = -1\,\mathrm{eV}$, $\varepsilon_p = +1\,\mathrm{eV}$, $t_{ss} = t_{pp} = -0.3\,\mathrm{eV}$, $t_{sp} = 0.5\,\mathrm{eV}$. Sketch $\varepsilon_\pm(k)$.

{{< /box >}}

{{< box type="exercise" title="Problem 4.5: Wannier functions and localisation (after Czycholl, Sec. 5.4 and Problem 5.9)" >}}

For the 1D tight-binding model $\varepsilon(k) = -2t\cos(ka)$ with $N$ sites and periodic boundary conditions:

**(a)** Show that the Bloch states are $\psi_k(x) = \frac{1}{\sqrt{N}}\sum_R e^{ikR}\,w(x - R)$, where $w(x-R)$ is the Wannier function centred at site $R$.

**(b)** Compute the Wannier function explicitly by performing the $k$-sum in the definition (4.54), assuming a constant Bloch factor $u_k(x) = 1$ (the Bloch states are then plane waves, as for free electrons, which is the opposite of the tight-binding limit). Show that $w(x - R) \propto \mathrm{sinc}[\pi(x - R)/a]$ in the thermodynamic limit $N \to \infty$.

**(c)** Discuss how the localisation of $w(x)$ changes if the Bloch factor $u_k(x)$ varies strongly with $k$.

{{< /box >}}

{{< box type="exercise" title="Problem 4.6: Electron counting and band filling" >}}

**(a)** Copper has an fcc lattice with one atom per unit cell ($n_v = 11$ valence electrons from the $3d^{10}4s^1$ configuration). How many bands are completely filled? Is copper a metal or an insulator?

**(b)** Silicon crystallises in the diamond structure with 2 atoms per unit cell. Each Si atom has 4 valence electrons ($3s^2 3p^2$). How many electrons per unit cell? How many bands are filled? Explain why Si is a semiconductor.

**(c)** NaCl has the rock-salt structure with 2 atoms per unit cell. Na contributes 1 valence electron ($3s^1$), Cl contributes 7 ($3s^2 3p^5$). Determine the total number of valence electrons per unit cell and predict whether NaCl is a metal or insulator.

{{< /box >}}

## References

- G. Czycholl, *Solid State Theory, Volume 1: Basics: Phonons and Electrons in Crystals* (Springer, Berlin, Heidelberg, 2023).
