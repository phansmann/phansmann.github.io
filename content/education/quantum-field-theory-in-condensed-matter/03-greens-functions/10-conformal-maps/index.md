---
title: "Analytic Properties of Green's Functions III: analytic functions as conformal maps"
section: "3.5"
description: "Picturing a complex function by the image of a grid, the derivative as a local rotation and stretch, the Cauchy-Riemann equations, the map 1/z, and why analyticity makes a function rigid."
minutes: 20
weight: 100
---
## 3.5.4 Analytic functions as conformal maps

The Kramers-Kronig relations are one expression of how restrictive analyticity is. There is a geometric way to see where this rigidity comes from, and it also gives a picture of the analytic continuation between the Matsubara frequencies and the real axis. The aim of this and the next subsection is intuition, not proof. The theorems are in the textbooks, and Ref. (Needham 1997) develops complex analysis entirely in this geometric language.

**How to picture a complex function.** The graph of $f:\mathbb C\to\mathbb C$ would need four dimensions. Instead we draw where points go: a square grid in the $z$-plane and its image in the $f$-plane. Each grid line becomes a curve (Fig. 3.7).

**The derivative rotates and stretches.** A function is analytic (or **holomorphic**) at $z_0$ if the limit of $[f(z_0 + h) - f(z_0)]/h$ for $h\to0$ exists and is the same for every direction of the complex number $h$. Then

$$
f(z_0 + h) = f(z_0) + f'(z_0)\,h + \mathcal O(h^2) ,
\qquad
f'(z_0) = r\,e^{i\varphi} . \tag{3.63}
$$

Locally, $f$ multiplies every small displacement $h$ by one complex number: it rotates $h$ by the angle $\varphi$ and stretches it by the factor $r$, the same for all directions. Compare this with a general smooth map $(x,y)\mapsto(u,v)$ of the plane, with $z = x + iy$ and $f = u + iv$. Its Jacobian matrix has four independent entries and can shear, so that squares become parallelograms. Complex differentiability forces the Jacobian into the form

$$
\begin{pmatrix} \partial_x u & \partial_y u \\ \partial_x v & \partial_y v \end{pmatrix} = \begin{pmatrix} a & -b \\ b & a \end{pmatrix} = r\begin{pmatrix} \cos\varphi & -\sin\varphi \\ \sin\varphi & \cos\varphi \end{pmatrix} ,
\qquad
a + ib = f'(z_0) , \tag{3.64}
$$

a rotation times a uniform scale. The two conditions $\partial_x u = \partial_y v$ and $\partial_y u = -\partial_x v$ contained in the first equality are the **Cauchy-Riemann equations**.

{{< box type="key" >}}
An analytic function with $f'(z_0)\neq0$ is a **conformal map**: it preserves angles. Infinitesimal squares are mapped to infinitesimal squares, and grid lines that cross at right angles still cross at right angles in the image.
{{< /box >}}

Analytic and conformal are the same statement, one algebraic and one geometric. Three restrictions apply. First, at a point with $f'(z_0) = 0$ angles are not preserved but multiplied. Second, the statement is exact only for infinitesimal cells. Finite cells have curved edges and taper, because $f'$ varies from point to point. Third, it is a local statement. Globally the map can fold the plane or cover a region several times.

{{< fig src="fig3-7.svg" alt="Square grids in the z-plane and their images under z squared, e to the z, and 1 over z" caption=`**Figure 3.7:** Square grids in the $z$-plane (top) and their images (bottom) under three analytic functions. Lines of constant $\operatorname{Im}z$ are blue, lines of constant $\operatorname{Re}z$ amber. The red cell remains a (curved) square, and the two families of curves cross at right angles everywhere except at the image of $z = 0$ under $z^2$. For $1/z$ the horizontal lines continue beyond the window shown and close to circles. The line $\operatorname{Im}z = 1/2$ and its image are drawn in black, with three marked points.` >}}

**Three examples.** Each column of Fig. 3.7 carries one lesson. The function $z^2$ opens the quarter-plane to the upper half-plane, and the grid lines become parabolas. It also shows the exception: at $z = 0$ the derivative vanishes, and the right angle of the corner is doubled to a straight angle. The function $e^z = e^{x}e^{iy}$ maps the vertical lines to circles of radius $e^x$ and the horizontal lines to rays at the angle $y$. Globally the image looks completely different from the grid, locally it is perfectly regular. The function $1/z$ maps lines to circles through the origin and the upper half-plane to the lower half-plane. This is the Green's function $G(z) = 1/z$ of a single level at zero energy, and the lower half-plane is the negative sign of $\operatorname{Im}G^R$ that we know from Eq. (3.61).

**The map $1/z$ line by line.** Since every Green's function is built from this map ([Sec. 3.5.5](../11-analytic-continuation/)), we look at it more closely. On the horizontal line at height $y > 0$,

$$
\frac{1}{x + iy} = \frac{x - iy}{x^2 + y^2} .
$$

Follow the black line $y = 1/2$ in Fig. 3.7 from left to right. For $x\to-\infty$ the image point leaves the origin, at $x = 0$ it is at the lowest point $-i/y = -2i$, and for $x\to+\infty$ it returns to the origin. The image is a circle of diameter $1/y$ with centre $-i/(2y)$ ([Exercise 3.8](../problems/)). It closes at the origin because $1/z$ sends infinity to zero. Higher lines give smaller circles, nested inside each other. The line $\operatorname{Re}z = 0$ is mapped straight down the negative imaginary axis, the other vertical lines to arcs of circles centred on the real axis, again through the origin. The two families of circles cross at right angles, and everything lies in the lower half-plane.

{{< video src="grid_buildup_1overz.mp4" poster="grid_buildup_1overz_poster.png" caption=`**Animation: the map $1/z$ line by line.** Left: a square grid in the upper half of the $z$-plane, drawn line by line (lines of constant $\operatorname{Im}z$ blue, lines of constant $\operatorname{Re}z$ amber). Right: the image of each line under $f(z) = 1/z$ as it is drawn. The thick line $\operatorname{Im}z = 1/2$ comes first: its image leaves the origin, reaches $-2i$ at $\operatorname{Re}z = 0$ and returns to the origin, a circle of diameter $1/y = 2$. Higher lines give smaller nested circles. The line $\operatorname{Re}z = 0$ goes straight down the negative imaginary axis, the other vertical lines become circles centred on the real axis. The two families cross at right angles, and the whole image lies in the lower half-plane.` >}}

**From rigidity to uniqueness.** Each small square of the grid is mapped to a square, and the local factor $f'$ cannot change arbitrarily from cell to cell because it is itself an analytic function. Once a small patch of the image is fixed, the neighbouring cells must fit onto it seamlessly, square against square. The image grows outwards like a crystal, and there is **only one way to extend it**. The apparent **freedom of choosing two real functions $u$ and $v$ of two variables is an illusion**. The real and imaginary parts of $f$ are not independent, and the values of $f$ on an arbitrarily short piece of a curve, or all its derivatives at one point, fix it on its whole domain. This is the content of the identity theorem of [Sec. 3.5.1](../08-complex-analysis-tools/). An analytic function is essentially one-dimensional information, spread rigidly over the plane. One thing to be aware of: when a continuation exists it is unique, but it does not necessarily exist everywhere. Some functions have a natural boundary, for example $\sum_n z^{2^n}$, which cannot be continued beyond $\abs{z} = 1$, and others such as $\ln z$ become multivalued around a point.

## References

- T. Needham, *Visual Complex Analysis* (Oxford University Press, Oxford, 1997).

{{< box type="side" title="See also" only="course" >}}
This material is also available as a stand-alone spin-off, [Analytic Functions as Conformal Maps](../../../analytic-functions-as-conformal-maps/), and the same picture applied to the Riemann zeta function is the special topic [The Riemann Zeta Function and Its Zeros](../../../riemann-zeta-function/).
{{< /box >}}
