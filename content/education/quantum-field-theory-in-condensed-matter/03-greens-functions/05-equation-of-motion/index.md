---
title: "Equation of Motion and Self-Energy I: equations of motion"
section: "3.3"
description: "The Heisenberg equation of motion of the field operator in imaginary time and the equation of motion of the Green's function, which couples to the two-particle Green's function."
minutes: 25
weight: 50
---
So far we have computed Green's functions only for free particles, where the Heisenberg operators are known explicitly. A reasonable question is whether we can do the same for interacting particles in the way one solves a classical problem: write down the equation of motion of the field operators and integrate it. We will see that this does not close. The equation of motion of the single-particle Green's function contains the two-particle Green's function.

## 3.3.1 Equation of motion of the field operator

Recall the imaginary-time Heisenberg operators (3.22), $\hat\psi(\vb r,\tau) = e^{\hat H\tau}\hat\psi(\vb r)e^{-\hat H\tau}$. Differentiating gives the **Heisenberg equation of motion** on the $\tau$ axis,

$$
{-\partial_\tau}\hat\psi(\vb r,\tau) = \bigl[\hat\psi(\vb r,\tau),\hat H\bigr] = e^{\hat H\tau}\,\bigl[\hat\psi(\vb r),\hat H\bigr]\,e^{-\hat H\tau} . \tag{3.32}
$$

Careful: this is the commutator, also for fermions, since it comes from differentiating the exponentials. We take a generic Hamiltonian in real space, with a one-body and a two-body part in the field-operator form of [Chapter 1](../../01-second-quantization/) (cf. Eq. (1.54)),

$$
\hat H = \underbrace{\int\dd^3r\;\hat\psi^\dagger(\vb r)\,h_0(\vb r)\,\hat\psi(\vb r)}_{\hat H_{\mathrm{kin}}} +
\underbrace{\frac12\int\dd^3r\,\dd^3r'\;\hat\psi^\dagger(\vb r)\,\hat\psi^\dagger(\vb r')\,V(\vb r - \vb r')\,\hat\psi(\vb r')\,\hat\psi(\vb r)}_{\hat H_{\mathrm{int}}} , \tag{3.33}
$$

with the single-particle operator $h_0(\vb r) = -\nabla^2/2m + v(\vb r) - \mu$ (lattice potential $v$, chemical potential included as agreed in [Sec. 3.1.1](../01-causal-greens-function/)) and the symmetric interaction $V(\vb r - \vb r') = V(\vb r' - \vb r)$. As before, spin is part of $\vb r$, and $\int\dd^3r$ includes the spin sum.

We need the two commutators of $\hat\psi(\vb r')$ with $\hat H$, and use only $\zcomm{\hat\psi(\vb r)}{\hat\psi^\dagger(\vb r')} = \delta(\vb r - \vb r')$ and $\zcomm{\hat\psi(\vb r)}{\hat\psi(\vb r')} = 0$. For the one-body part, the identity $[\hat A,\hat B\hat C] = \zcomm{\hat A}{\hat B}\hat C + \zeta\hat B\zcomm{\hat A}{\hat C}$ with $\hat A = \hat\psi(\vb r')$, $\hat B = \hat\psi^\dagger(\vb r)$, $\hat C = h_0(\vb r)\hat\psi(\vb r)$ gives $\delta(\vb r - \vb r')\,h_0(\vb r)\hat\psi(\vb r)$ under the integral. For the two-body part we use $[\hat A,\hat B\hat C] = [\hat A,\hat B]\hat C + \hat B[\hat A,\hat C]$ with the pairs $\hat B = \hat\psi^\dagger(\vb r)\hat\psi^\dagger(\vb r')$ and $\hat C = \hat\psi(\vb r')\hat\psi(\vb r)$. Moving $\hat\psi(\vb r'')$ through a pair of field operators costs $\zeta^2 = 1$, so $[\hat\psi(\vb r''),\hat C] = 0$ and $[\hat\psi(\vb r''),\hat B] = \delta(\vb r'' - \vb r)\hat\psi^\dagger(\vb r') + \zeta\,\delta(\vb r'' - \vb r')\hat\psi^\dagger(\vb r)$. The two delta functions give equal contributions because $V$ is symmetric, which cancels the factor $\frac12$. After renaming the variables, the result is

$$
\bigl[\hat\psi(\vb r),\hat H_{\mathrm{kin}}\bigr] = h_0(\vb r)\,\hat\psi(\vb r),
\qquad
\bigl[\hat\psi(\vb r),\hat H_{\mathrm{int}}\bigr] = \int\dd^3r'\;V(\vb r - \vb r')\,\hat\psi^\dagger(\vb r')\,\hat\psi(\vb r')\,\hat\psi(\vb r) . \tag{3.34}
$$

The order of the three operators in the second commutator matters for fermions. A quick check is a constant interaction $V = V_0$, for which $\hat H_{\mathrm{int}} = \frac{V_0}{2}\hat N(\hat N - 1)$. Since $\hat\psi f(\hat N) = f(\hat N + 1)\hat\psi$, the commutator is $V_0\hat N\hat\psi(\vb r)$, which is Eq. (3.34). Inserted into Eq. (3.32),

{{< box type="key" >}}
$$
{-\partial_\tau}\hat\psi(\vb r,\tau) = h_0(\vb r)\,\hat\psi(\vb r,\tau) + \int\dd^3r'\;V(\vb r - \vb r')\,\hat\psi^\dagger(\vb r',\tau)\,\hat\psi(\vb r',\tau)\,\hat\psi(\vb r,\tau) . \tag{3.35}
$$
{{< /box >}}

For $V = 0$ this is a linear equation, the single-particle Schrödinger equation in imaginary time for an operator-valued wave function. Its solution in plane waves is $\ann{\vb p}(\tau) = e^{-\xi_{\vb p}\tau}\ann{\vb p}$, which we used in [Sec. 3.2.2](../04-thermal-greens-function/). The interaction makes it nonlinear: the field at $\vb r$ is driven by the density $\hat\psi^\dagger\hat\psi$ at all other points. In real time the left-hand side is $i\partial_t\hat\psi(\vb r,t)$ and the right-hand side is the same.

## 3.3.2 Equation of motion of the Green's function

We now differentiate the thermal Green's function (3.23),

$$
G(\vb r',\tau';\vb r,\tau) = -\theta(\tau'-\tau)\expval{\hat\psi(\vb r',\tau')\hat\psi^\dagger(\vb r,\tau)} - \zeta\,\theta(\tau-\tau')\expval{\hat\psi^\dagger(\vb r,\tau)\hat\psi(\vb r',\tau')} ,
$$

with respect to $\tau'$. The derivative acts on the step functions and on the operator. The step functions give $\delta(\tau'-\tau)$ times the equal-time $\zeta$-commutator, which is $\delta(\vb r' - \vb r)$:

$$
\partial_{\tau'}G(\vb r',\tau';\vb r,\tau) = -\delta(\vb r' - \vb r)\,\delta(\tau' - \tau) - \expval{\hat T_\tau\,\partial_{\tau'}\hat\psi(\vb r',\tau')\,\hat\psi^\dagger(\vb r,\tau)} . \tag{3.36}
$$

With Eq. (3.35) the last term becomes $-h_0(\vb r')G$ plus the interaction term, and we obtain

$$
\begin{split}
\bigl[\partial_{\tau'} + h_0(\vb r')\bigr]\,&G(\vb r',\tau';\vb r,\tau) = -\delta(\vb r' - \vb r)\,\delta(\tau' - \tau) \\
&+ \int\dd^3r''\;V(\vb r' - \vb r'')\,\expval{\hat T_\tau\,\hat\psi^\dagger(\vb r'',\tau'^+)\,\hat\psi(\vb r'',\tau')\,\hat\psi(\vb r',\tau')\,\hat\psi^\dagger(\vb r,\tau)} ,
\end{split} \tag{3.37}
$$

where $\tau'^+ = \tau' + 0^+$ keeps the three operators at equal time in the order of Eq. (3.35) under $\hat T_\tau$. This looks worse than our starting point! The expectation value of four field operators is the **two-particle Green's function**

{{< box type="key" >}}
$$
G_2(1,2;3,4) := \expval{\hat T_\tau\,\hat\psi(1)\,\hat\psi(2)\,\hat\psi^\dagger(3)\,\hat\psi^\dagger(4)} ,
\qquad
j \equiv (\vb r_j,\tau_j) . \tag{3.38}
$$
{{< /box >}}

Under $\hat T_\tau$ the operators may be reordered at the cost of a factor $\zeta$ per exchange. Moving $\hat\psi^\dagger(\vb r'',\tau'^+)$ in Eq. (3.37) to the third position passes two annihilators and costs $\zeta^2 = 1$, so the equation of motion reads

{{< box type="key" >}}
$$
\begin{split}
\bigl[\partial_{\tau'} + h_0(\vb r')\bigr]\,G(\vb r',\tau';\vb r,\tau) = &-\delta(\vb r' - \vb r)\,\delta(\tau' - \tau) \\
&+ \int\dd^3r''\;V(\vb r' - \vb r'')\;G_2(\vb r''\tau',\vb r'\tau';\vb r''\tau'^+,\vb r\tau) .
\end{split} \tag{3.39}
$$
{{< /box >}}

The equations of motion are **not closed**. Repeating the procedure for $G_2$ produces the three-particle Green's function, and so on. Only for $V = 0$ does Eq. (3.39) close.

{{< box type="insight" title="Question." >}}
Check that for $V = 0$ and $v = 0$ the equation of motion (3.39) reproduces the free thermal Green's function (3.31).

{{< reveal "Answer" >}}
The system is translation invariant, so we insert $G(\vb r',\tau';\vb r,\tau) = \frac{1}{\beta\Omega}\sum_{\vb p,n}e^{i\vb p\cdot(\vb r' - \vb r) - i\omega_n(\tau' - \tau)}\,G(\vb p,i\omega_n)$ and the same representation of $\delta(\vb r' - \vb r)\,\delta(\tau' - \tau)$ with coefficients $1$. Then $\partial_{\tau'}\to -i\omega_n$ and $h_0\to\varepsilon_{\vb p} - \mu$, and Eq. (3.39) becomes $(-i\omega_n + \varepsilon_{\vb p} - \mu)\,G^0(\vb p,i\omega_n) = -1$, i.e. $G^0 = 1/(i\omega_n + \mu - \varepsilon_{\vb p})$.
{{< /reveal >}}
{{< /box >}}

In a mathematically precise nomenclature only $G^0$ is a Green's function: it is the Green's function of the linear differential operator $-(\partial_{\tau'} + h_0)$, i.e. its inverse. The interacting $G$ does not obey a closed linear equation.
