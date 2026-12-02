---
title: "Tight-Binding Picture and Wannier States"
section: "4.4"
description: "Bands from atomic orbitals: the overlap matrix and the generalised eigenvalue problem, the cosine band of an s orbital on a chain, Wannier functions and the hopping integrals of the tight-binding Hamiltonian."
minutes: 25
weight: 60
---
The nearly-free-electron approach starts from delocalised plane waves and treats the periodic potential as a perturbation. We now take the **opposite perspective**: we start from isolated atoms with well-localised wave functions and ask what happens when these atoms are brought together to form a crystal. This is the **tight-binding** (or LCAO, linear combination of atomic orbitals) approach. It is particularly natural for systems with narrow bands derived from $d$- or $f$-orbitals, and it provides the conceptual foundation for the Hubbard model and other lattice Hamiltonians in condensed matter theory.

## 4.4.1 Isolated atoms and the lattice Hamiltonian

Consider an isolated atom at lattice site $\vb R$. Its Hamiltonian is

$$
\begin{align}
H_{\mathrm{at},\vb R} \;=\; \frac{\vb p^2}{2m} \;+\; v(\vb r - \vb R) , \tag{4.42}
\end{align}
$$

where $v(\vb r - \vb R)$ is the (attractive) potential of the ion at $\vb R$. We assume the atomic problem to be solved, with eigenvalues $E_n$ and eigenstates $\varphi_n(\vb r - \vb R)$:

$$
\begin{align}
H_{\mathrm{at},\vb R}\;\varphi_n(\vb r - \vb R) \;=\; E_n\;\varphi_n(\vb r - \vb R) . \tag{4.43}
\end{align}
$$

Here $n$ stands for the full set of atomic quantum numbers (e.g. $n = (\tilde n, l, m_l, \sigma)$ for hydrogen-like atoms).

The full lattice Hamiltonian can be written as

$$
\begin{align}
H \;=\; H_{\mathrm{at},\vb R} \;+\; \Delta V_{\vb R}(\vb r) ,
\qquad
\Delta V_{\vb R}(\vb r) \;=\; \sum_{\vb R' \neq \vb R} v(\vb r - \vb R') , \tag{4.44}
\end{align}
$$

where $\Delta V_{\vb R}$ is the potential due to all *other* atoms. In the limit of large inter-atomic distances, $\Delta V_{\vb R}$ vanishes in the region where $\varphi_n(\vb r - \vb R)$ is appreciable, and the atomic states remain exact eigenstates of $H$ with dispersionless (flat) bands $\varepsilon_n(\vb k) = E_n$. For the inner (core) shells of an atom, this remains an excellent approximation even in the solid.

## 4.4.2 Bloch-like ansatz from atomic orbitals

For the outer shells, the atomic wave functions overlap with their neighbours and $\Delta V_{\vb R}$ can no longer be neglected. Nevertheless, we can use the atomic functions to *construct* an ansatz that satisfies the Bloch condition:

$$
\begin{align}
\psi_{n\vb k}(\vb r) \;=\; \frac{1}{\sqrt{N}}\sum_{\vb R} e^{i\vb k \cdot \vb R}\;\varphi_n(\vb r - \vb R) . \tag{4.45}
\end{align}
$$

One easily verifies that $\psi_{n\vb k}(\vb r + \vb R') = e^{i\vb k \cdot \vb R'}\,\psi_{n\vb k}(\vb r)$ by shifting the summation index $\vb R \to \vb R - \vb R'$, so this ansatz has the correct Bloch periodicity. However, it is in general *not* an exact eigenstate of $H$, and the atomic functions centred at different sites are *not* orthogonal.

## 4.4.3 Overlap matrix and generalised eigenvalue problem

The overlap of atomic orbitals at different sites defines the **overlap matrix**:

$$
\begin{align}
S_{nn'}(\vb k) \;=\; \langle \psi_{n\vb k}|\psi_{n'\vb k}\rangle
\;=\; \sum_{\vb R} e^{i\vb k \cdot \vb R}\;\underbrace{\int \mathrm{d}^3r\;\varphi_n^*(\vb r)\;\varphi_{n'}(\vb r - \vb R)}_{=:\;I_{nn'}(\vb R)} . \tag{4.46}
\end{align}
$$

For $\vb R = \vb 0$, $I_{nn'}(\vb 0) = \delta_{nn'}$ (atomic orthonormality). For $\vb R \neq \vb 0$, the *direct overlap integrals* $I_{nn'}(\vb R)$ are in general nonzero but decrease rapidly with $|\vb R|$.

The matrix elements of the Hamiltonian in the atomic-orbital basis are

$$
\begin{align}
h_{nn'}(\vb k) \;=\; \langle \psi_{n\vb k}|H|\psi_{n'\vb k}\rangle
\;=\; \sum_{\vb R} e^{i\vb k \cdot \vb R}\;A_{nn'}(\vb R) , \tag{4.47}
\end{align}
$$

where we have introduced the matrix elements

$$
\begin{align}
A_{nn'}(\vb R) \;=\; \int \mathrm{d}^3r\;\varphi_n^*(\vb r)\;H\;\varphi_{n'}(\vb r - \vb R) . \tag{4.48}
\end{align}
$$

For the on-site element ($\vb R = \vb 0$): $A_{nn}(\vb 0) = E_n + \langle\varphi_n|\Delta V_{\vb 0}|\varphi_n\rangle$, i.e. the atomic energy level shifted by the average potential of all other atoms. For nearest neighbours ($\vb R \neq \vb 0$), $A_{nn'}(\vb R)$ encodes the coupling between atomic orbitals at different sites.

The energy eigenvalues are found by solving the **generalised eigenvalue problem**:

$$
\begin{align}
\boxed{
\sum_{n'} h_{nn'}(\vb k)\;c_{n'}(\vb k) \;=\; \varepsilon(\vb k)\;\sum_{n'} S_{nn'}(\vb k)\;c_{n'}(\vb k) .
} \tag{4.49}
\end{align}
$$

This differs from a standard eigenvalue problem by the presence of the overlap matrix $S$ on the right-hand side. Since $S$ is Hermitian and positive-definite, one can transform to a standard problem by working with the matrix $\tilde h = S^{-1/2}\,h\,S^{-1/2}$.

## 4.4.4 Expansion for small overlap

Under the assumption that the overlap integrals $I_{nn'}(\vb R \neq \vb 0)$ are small (but not zero), one can expand $S^{-1/2} \approx \id - \frac{1}{2}I + \cdots$ to first order, yielding an *effective* Hamiltonian matrix:

$$
\begin{align}
\tilde h_{nn'}(\vb k) \;\approx\; A_{nn'}(\vb 0)\,\delta_{nn'}
\;+\; \sum_{\vb R \neq \vb 0} e^{i\vb k \cdot \vb R}\Bigl[A_{nn'}(\vb R) - \tfrac{1}{2}\bigl(I_{nn'}(\vb R)\,A_{nn}(\vb 0) + A_{n'n'}(\vb 0)\,I_{nn'}(\vb R)\bigr)\Bigr] , \tag{4.50}
\end{align}
$$

where three-centre integrals (involving functions at three different lattice sites simultaneously) have been neglected. This is the standard tight-binding approximation.

## 4.4.5 Example: single $s$-orbital on a 1D chain

The simplest illustration involves a single orbital per site ($n$ takes only one value) on a one-dimensional chain with lattice constant $a$. Then $h(\vb k)$ and $S(\vb k)$ are scalars. Retaining only nearest-neighbour terms and defining

$$
\begin{align}
A(0) &\;=\; \varepsilon_s + \alpha , &
A(\pm a) &\;=\; \beta , &
I(\pm a) &\;=\; \gamma , \tag{4.51}
\end{align}
$$

where $\varepsilon_s$ is the atomic level, $\alpha = \langle\varphi|\Delta V|\varphi\rangle$ the crystal-field shift, $\beta = \int\varphi^*(\vb r)\,H\,\varphi(\vb r \mp a)\,\mathrm{d}r$ the transfer integral, and $\gamma = \int\varphi^*(\vb r)\,\varphi(\vb r \mp a)\,\mathrm{d}r$ the direct overlap, the generalised eigenvalue problem gives

$$
\begin{align}
\varepsilon(k) \;=\; \frac{\varepsilon_s + \alpha + 2\beta\cos(ka)}{1 + 2\gamma\cos(ka)} . \tag{4.52}
\end{align}
$$

For $s$-orbitals, $\gamma$ is small and positive. Neglecting the overlap ($\gamma \approx 0$) gives the simple **tight-binding dispersion**

$$
\begin{align}
\boxed{
\varepsilon(k) \;\approx\; \varepsilon_s + \alpha + 2\beta\cos(ka) .
} \tag{4.53}
\end{align}
$$

This is a cosine band of width $W = 4|\beta|$, centred at $\varepsilon_s + \alpha$. Expanding around $k = 0$ for $\beta < 0$ (the case of $s$-orbitals): $\varepsilon(k) \approx \mathrm{const} + |\beta|\,k^2 a^2$, which defines an effective mass $m^* = \hbar^2/(2|\beta|a^2)$.

{{< fig src="fig4-4.svg" width="420" alt="Energy against k between minus pi over a and pi over a: a cosine-shaped band over the full Brillouin zone with its minimum at k = 0 and its maxima at the zone boundaries, the centre level epsilon_s plus alpha dashed, and an arrow marking the bandwidth W = 4|beta|." caption=`**Figure 4.4:** Tight-binding dispersion $\varepsilon(k) = \varepsilon_s + \alpha + 2\beta\cos(ka)$ for a single $s$-orbital on a 1D chain (with $\beta < 0$). The bandwidth is $W = 4|\beta|$.` >}}

## 4.4.6 Wannier functions

The atomic orbitals $\varphi_n(\vb r - \vb R)$ provide a localised but *non-orthogonal* basis. There exists, however, an **orthonormal** set of localised functions, the **Wannier functions**, defined as the Fourier transform of the Bloch states:

$$
\begin{align}
\boxed{
w_n(\vb r - \vb R) \;=\; \frac{1}{\sqrt{N}}\sum_{\vb k \in \mathrm{BZ}} e^{-i\vb k \cdot \vb R}\;\psi_{n\vb k}(\vb r) .
} \tag{4.54}
\end{align}
$$

One verifies orthonormality immediately:

$$
\begin{align}
\int \mathrm{d}^3r\;w_n^*(\vb r - \vb R)\;w_{n'}(\vb r - \vb R')
\;=\; \frac{1}{N}\sum_{\vb k,\vb k'} e^{i\vb k \cdot \vb R - i\vb k' \cdot \vb R'}\;\delta_{nn'}\delta_{\vb k\vb k'}
\;=\; \delta_{nn'}\,\delta_{\vb R\vb R'} . \tag{4.55}
\end{align}
$$

The Wannier functions are localised around the lattice site $\vb R$, and their spatial extent depends on the smoothness of $u_{n\vb k}$ as a function of $\vb k$. There is a gauge freedom in the definition: the Bloch states $\psi_{n\vb k}$ can be multiplied by a $\vb k$-dependent phase $e^{i\theta_n(\vb k)}$ without changing any observable. This freedom can be exploited to construct **maximally localised Wannier functions** (the Marzari-Vanderbilt procedure), which have become a standard tool in modern electronic structure calculations.

## 4.4.7 Hopping integrals and the tight-binding Hamiltonian

The Wannier basis provides an *exact* rewriting of the Hamiltonian. Inverting (4.54), $\psi_{n\vb k}(\vb r) = \frac{1}{\sqrt{N}}\sum_{\vb R} e^{i\vb k \cdot \vb R}\,w_n(\vb r - \vb R)$, and the dispersion relation becomes

$$
\begin{align}
\varepsilon_n(\vb k) \;=\; \sum_{\vb R} e^{i\vb k \cdot \vb R}\;t_n(\vb R) ,
\qquad
t_n(\vb R) \;=\; \int \mathrm{d}^3r\;w_n^*(\vb r)\;H\;w_n(\vb r - \vb R) . \tag{4.56}
\end{align}
$$

The quantities $t_n(\vb R)$ are the **hopping integrals** (or **hopping matrix elements**). For $\vb R = \vb 0$, $t_n(\vb 0) = \bar\varepsilon_n$ is the on-site energy; for $\vb R \neq \vb 0$, $t_n(\vb R)$ describes the amplitude for an electron to “hop” from one site to a neighbour at distance $\vb R$. If the Wannier functions are well localised, $t_n(\vb R)$ decreases rapidly with $|\vb R|$, and only nearest-neighbour hopping $t \equiv t_n(\vb\delta)$ (where $\vb\delta$ denotes nearest-neighbour vectors) needs to be retained:

$$
\begin{align}
\varepsilon_n(\vb k) \;\approx\; \bar\varepsilon_n \;+\; t\sum_{\vb\delta} e^{i\vb k \cdot \vb\delta} . \tag{4.57}
\end{align}
$$

For the 1D chain this gives $\varepsilon(k) = \bar\varepsilon + 2t\cos(ka)$, with $t = \beta < 0$ for $s$-orbitals, matching (4.53). A widespread alternative convention pulls this sign out of the hopping and writes $\varepsilon(k) = \bar\varepsilon - 2t\cos(ka)$ with $t > 0$. We use it in Eq. (4.67), in the [problems of this chapter](../problems/) and for the Hubbard model in [Chapter 5](../../05-electron-electron-interaction/). The hopping integrals can be either computed *ab initio* from explicit Wannier functions, or treated as free parameters of an effective lattice model to be fitted to experiment or density-functional theory calculations.

{{< box type="insight" >}}

The passage from atomic orbitals to Wannier functions to a tight-binding Hamiltonian is the conceptual bridge between quantum chemistry and lattice models. In quantum chemistry, one speaks of molecular orbitals formed from linear combinations of atomic orbitals; in solid-state physics, the same construction on a periodic lattice gives Bloch bands built from Wannier functions. The hopping integral $t$ is the solid-state analogue of the resonance integral in molecular orbital theory. The single-band Hubbard model, arguably the most important model in strongly correlated electron physics, is nothing but the tight-binding Hamiltonian (4.57) supplemented by an on-site Coulomb repulsion $U$. We will construct this model explicitly in [Chapter 5](../../05-electron-electron-interaction/).

{{< /box >}}
