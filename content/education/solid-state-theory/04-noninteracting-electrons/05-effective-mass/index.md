---
title: "Effective Mass Tensor"
section: "4.3"
description: "The k·p expansion around the Gamma point, the effective mass tensor and holes, the group velocity of Bloch wave packets, and the symmetries of the band structure."
minutes: 12
weight: 50
---
In the previous section we expanded around $V = 0$ (weak potential). We now take a complementary perspective and expand around a specific $\vb k$-point in the Brillouin zone, typically the $\Gamma$-point $\vb k = \vb 0$, to study the *local curvature* of the bands.

## 4.3.1 $\vb k \cdot \vb p$ perturbation theory

The Schrödinger equation for the Bloch factors (4.14) can be rewritten as

$$
\begin{align}
\left[\frac{p^2}{2m} \;+\; \frac{\hbar\,\vb k \cdot \vb p}{m} \;+\; \frac{\hbar^2 k^2}{2m} \;+\; V(\vb r)\right] u_{n\vb k}(\vb r)
\;=\; \varepsilon_n(\vb k)\;u_{n\vb k}(\vb r) . \tag{4.32}
\end{align}
$$

For $\vb k = \vb 0$, the term $\hbar\vb k \cdot \vb p/m$ vanishes, and we denote the resulting eigenvalues and eigenstates by $\varepsilon_n(\vb 0)$ and $u_{n\vb 0}(\vb r) \equiv |n\vb 0\rangle$. For small $\vb k$, the terms $\hbar\vb k \cdot \vb p/m$ and $\hbar^2 k^2/(2m)$ act as perturbations. Applying second-order Rayleigh-Schrödinger perturbation theory (noting that the first-order correction from $\vb k \cdot \vb p$ vanishes for a non-degenerate band at $\vb k = \vb 0$: by time-reversal symmetry $u_{n\vb 0}$ can be chosen real, so that $\langle n\vb 0|\,\vb p\,|n\vb 0\rangle = 0$, with or without inversion symmetry), one obtains

$$
\begin{align}
\varepsilon_n(\vb k) \;=\; \varepsilon_n(\vb 0) \;+\; \frac{\hbar^2 k^2}{2m}
\;+\; \frac{\hbar^2}{m^2}\sum_{n' \neq n}
\frac{|\langle n'\vb 0|\,\vb k \cdot \vb p\,|n\vb 0\rangle|^2}{\varepsilon_n(\vb 0) - \varepsilon_{n'}(\vb 0)} . \tag{4.33}
\end{align}
$$

This can be written more compactly as

$$
\begin{align}
\varepsilon_n(\vb k) \;\approx\; \varepsilon_n(\vb 0) \;+\; \sum_{\alpha,\beta} \frac{\hbar^2\,k_\alpha\,k_\beta}{2\,m^*_{n,\alpha\beta}} , \tag{4.34}
\end{align}
$$

where we have defined the **effective mass tensor** (or **inverse effective mass tensor**):

$$
\begin{align}
\boxed{
\frac{1}{m^*_{n,\alpha\beta}} \;=\; \frac{1}{m}\,\delta_{\alpha\beta}
\;+\; \frac{2}{m^2}\sum_{n' \neq n}
\frac{\langle n\vb 0|\,p_\alpha\,|n'\vb 0\rangle\langle n'\vb 0|\,p_\beta\,|n\vb 0\rangle}{\varepsilon_n(\vb 0) - \varepsilon_{n'}(\vb 0)} .
} \tag{4.35}
\end{align}
$$

If $m^*$ is diagonal and isotropic, $m^*_{n,\alpha\beta} = m^*_n\,\delta_{\alpha\beta}$, then (4.34) reduces to $\varepsilon_n(\vb k) \approx \varepsilon_n(\vb 0) + \hbar^2 k^2/(2m^*_n)$: a free-particle dispersion with renormalised mass. The effective mass can differ drastically from the free-electron mass: it can be much larger, much smaller, or even **negative**. A negative effective mass corresponds to a band with downward curvature and is the origin of the **hole** concept: an empty state near the top of an otherwise filled band behaves like a positively charged particle with positive effective mass $|m^*|$.

## 4.3.2 Group velocity

The physical interpretation of the dispersion relation becomes transparent through wave packets. Construct a wave packet as a superposition of Bloch states from band $n$ in a narrow range around $\vb k_0$:

$$
\begin{align}
\Psi(\vb r, t) \;=\; \sum_{\vb k \approx \vb k_0} g(\vb k)\;\psi_{n\vb k}(\vb r)\;e^{-i\varepsilon_n(\vb k)t/\hbar} . \tag{4.36}
\end{align}
$$

Standard stationary-phase analysis shows that the envelope moves with the **group velocity**

$$
\begin{align}
\boxed{
\vb v_n(\vb k) \;=\; \frac{1}{\hbar}\,\nabla_{\vb k}\,\varepsilon_n(\vb k) .
} \tag{4.37}
\end{align}
$$

This is the solid-state analogue of $\vb v = \vb p/m$ for free particles. Note that a Bloch electron is *not* an eigenstate of the momentum operator $\vb p$ (unlike a plane wave); rather, $\hbar\vb k$ plays the role of **crystal momentum**, and the group velocity encodes the actual transport velocity.

## 4.3.3 Generalisation to arbitrary $\vb k_0$

The $\vb k \cdot \vb p$ expansion can be performed around any $\vb k$-point $\vb k_0$, not just $\Gamma$. The generalised effective mass tensor at $\vb k_0$ is defined by

$$
\begin{align}
\frac{1}{m^*_{n,\alpha\beta}(\vb k_0)} \;=\; \frac{1}{\hbar^2}\,\frac{\partial^2 \varepsilon_n(\vb k)}{\partial k_\alpha\,\partial k_\beta}\Bigg|_{\vb k = \vb k_0} , \tag{4.38}
\end{align}
$$

and the dispersion locally reads $\varepsilon_n(\vb k) \approx \varepsilon_n(\vb k_0) + \hbar\,\vb v_n(\vb k_0)\cdot(\vb k - \vb k_0) + \frac{1}{2}\sum_{\alpha\beta}\frac{\hbar^2(k_\alpha - k_{0,\alpha})(k_\beta - k_{0,\beta})}{m^*_{n,\alpha\beta}(\vb k_0)}$. This is the Taylor expansion one would write for any smooth function; the effective mass tensor simply packages the curvature information.

## 4.3.4 Kramers' theorem

Two important symmetries constrain the band structure. First, from time-reversal invariance it follows that

$$
\begin{align}
\varepsilon_n(\vb k) \;=\; \varepsilon_n(-\vb k) \qquad \text{(Kramers' theorem)} . \tag{4.39}
\end{align}
$$

This holds even if the crystal potential does *not* have inversion symmetry; it is a consequence of the fundamental time-reversal symmetry of the Schrödinger equation. The proof is elementary: if $\psi_{n\vb k}(\vb r)$ is an eigenfunction with energy $\varepsilon_n(\vb k)$, then $\psi_{n\vb k}^*(\vb r)$ is also an eigenfunction (since $H$ is real) and satisfies the Bloch condition with wave vector $-\vb k$. Therefore $\varepsilon_n(-\vb k) = \varepsilon_n(\vb k)$.

Second, if $\mathcal D$ is a point-group symmetry operation of the lattice, then

$$
\begin{align}
\varepsilon_n(\mathcal D\,\vb k) \;=\; \varepsilon_n(\vb k) , \tag{4.40}
\end{align}
$$

so the band structure inherits the full point-group symmetry. Finally, we note the trivial periodicity

$$
\begin{align}
\varepsilon_n(\vb k + \vb G) \;=\; \varepsilon_n(\vb k) \tag{4.41}
\end{align}
$$

for any reciprocal lattice vector $\vb G$, which justifies restricting $\vb k$ to the first Brillouin zone.
