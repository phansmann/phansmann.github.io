---
title: "Representations and character tables: the example of D4"
section: "2.3"
description: "Classes of the dihedral group D4, its five irreducible representations as matrices, the character table, and the formula that decomposes any representation into irreducible ones."
minutes: 15
weight: 30
---
A so-called *representation* connects the abstract concept of a group with linear transformations of vector spaces. Elements of groups are represented as matrices so that group operations can be performed as simple matrix multiplication. We take the example of the $D_4$ point group (we do not consider the element of inversion for simplicity) to illustrate. In fig. 2 we sketch the rotation axes that are present in this point group.

{{< fig src="l3-d4-axes.svg" width="420" caption="**Figure 2:** Rotation axes of the $D_4$ point group acting on a square. The principal $C_4$ axis (red circle) points out of the plane. Two pairs of $C_2$ axes are distinguished: $C_2'$ (green, dashed) through edge midpoints and $C_2''$ (orange, dash-dotted) through vertices. These two pairs belong to different conjugacy classes." alt="A square with corners numbered 1 to 4. A red circle at the centre marks the C4 axis. Green dashed arrows through the edge midpoints are the axes C2 prime 1 and 2, orange dash-dotted arrows along the diagonals are C2 double prime 1 and 2." >}}

We realize that certain rotations belong to the same class. Take $C_2'(1)$: by simple application one verifies

$$
(C^{-4})^{-1}\,C_2'(2)\,C^{-4} = C_2'(1) . \tag{2}
$$

The different classes are already grouped in fig. 2 and we find 5 classes (confirming the general statement for $D_n$ groups that there are $n/2+3$ classes for even $n$).

{{< fig src="l3-d4-classes.svg" width="560" caption="The eight operations of $D_4$ acting on the square of Fig. 2, grouped into the five classes. Each square shows which corner label sits at each position after the operation. Below it is the permutation of the corners in cycle notation: $(1\,2\,3\,4)$ means that corner 1 moves to the position of corner 2, corner 2 to that of corner 3, and so on. $C^4$ is drawn as the counterclockwise quarter turn seen from above, $C^{-4}$ as its inverse. The twofold rotations about axes in the plane turn the square over." alt="Eight small squares with permuted corner labels and the axis of each operation, in five boxes labelled E, 2C4, C2, 2C2 prime and 2C2 double prime." >}}

What we want to do next is write down the elements of the $D_4$ group as matrices such that the multiplication table is fulfilled, e.g. $(C^4)^2 = (C^{-4})^2 = C^2$, or $(C^2)^2 = e$, etc. The easiest way is to represent all operations by the scalar 1 – this representation is called $\Gamma_1$ or $a_1$. As it turns out, there are four more possibilities of representing the $D_4$ point group:

|  | $E$ | $C^4$ | $C^{-4}$ | $C^2$ | $C_2'(1)$, $C_2'(2)$ | $C_2''(1)$, $C_2''(2)$ |
|:--|:-:|:-:|:-:|:-:|:-:|:-:|
| $\Gamma_1/a_1$ | $\{1\}$ | $\{1\}$ | $\{1\}$ | $\{1\}$ | $\{1\}, \{1\}$ | $\{1\}, \{1\}$ |
| $\Gamma_2/a_2$ | $\{1\}$ | $\{1\}$ | $\{1\}$ | $\{1\}$ | $\{-1\}, \{-1\}$ | $\{-1\}, \{-1\}$ |
| $\Gamma_3/b_1$ | $\{1\}$ | $\{-1\}$ | $\{-1\}$ | $\{1\}$ | $\{1\}, \{1\}$ | $\{-1\}, \{-1\}$ |
| $\Gamma_4/b_2$ | $\{1\}$ | $\{-1\}$ | $\{-1\}$ | $\{1\}$ | $\{-1\}, \{-1\}$ | $\{1\}, \{1\}$ |
| $\Gamma_5/e$ | $\begin{pmatrix}1&0\\0&1\end{pmatrix}$ | $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ | $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ | $\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$ | $\begin{pmatrix}0&1\\1&0\end{pmatrix}, \begin{pmatrix}0&-1\\-1&0\end{pmatrix}$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}, \begin{pmatrix}-1&0\\0&1\end{pmatrix}$ |

**Table 1:** Matrix representations of $D_4$. Four are one-dimensional; $\Gamma_5$ is two-dimensional.

Some further remarks and relations (without proof):

- A representation is called *reducible* when all elements can simultaneously be block-diagonalized.
- For a given group there are as many irreducible representations (“ireps”) as there are classes.
- The sum of the squares of the dimensions of the irreducible representations equals the order of the group:
  $$
  \sum_{n=1}^{c} l_n^2 = h , \tag{3}
  $$
  where $c$ is the number of ireps/classes, $l_n$ is the dimension of irep $n$, and $h$ is the order of the group.

Let us pause and reflect: why are we so interested in the representations of the group?

The first reason is that the electronic wavefunctions can be viewed as representations of a given point group – what we can then deduce is that the CF can maximally lift the degeneracy by means of splitting ireps. In other words: if two wavefunctions belong to the same irep of a point group they cannot be split apart by the CF. This is completely analogous to the argument that the spherically symmetric Coulomb interaction cannot split electronic states within a given $L, S$ term – so even without having solved anything we can already say what the CF can split and what it cannot.

The second reason why representations are interesting is that the CF potential has to behave like the $\Gamma_1$ ($a_{1g}$) representation, i.e. it must map to itself under all symmetry operations of the point group. Hence, once we know $\Gamma_1$ in terms of our local basis (spherical harmonics) we know the precise form of the potential (e.g. [eq. (1)](../02-point-groups/)).

Turning back to our matrix representations we realize a flaw: every unitary transformation of a specific representation yields an equivalent representation. Is there an invariant quantity? Sure... obviously the trace of a matrix does not change under unitary transformations, but one might wonder whether the trace carries enough information to be useful. It turns out that it fortunately does (we will see this shortly)! The trace of a given element of a representation is called the *character* $\chi$ of the element. Thinking about unitary transformations it becomes evident that – by definition – the character of a representation is identical for all operations within the same class, and we can formulate the *character table* for our $D_4$:

|  | $E$ | $2C^4$ | $C^2$ | $2C_2'$ | $2C_2''$ |
|:--|:-:|:-:|:-:|:-:|:-:|
| $\Gamma_1/a_1$ | $1$ | $1$ | $1$ | $1$ | $1$ |
| $\Gamma_2/a_2$ | $1$ | $1$ | $1$ | $-1$ | $-1$ |
| $\Gamma_3/b_1$ | $1$ | $-1$ | $1$ | $1$ | $-1$ |
| $\Gamma_4/b_2$ | $1$ | $-1$ | $1$ | $-1$ | $1$ |
| $\Gamma_5/e$ | $2$ | $0$ | $-2$ | $0$ | $0$ |

**Table 2:** Character table for $D_4$. Note that while it is permissible to contract the different classes, it is important to remember how many elements each class contains – hence we write e.g. $2C^4$.

{{< fig src="l3-d4-irreps.svg" width="720" caption="Basis functions of the five irreducible representations of $D_4$ on the square of Fig. 2, with $C_2'$ along $x$ and $y$ and $C_2''$ along the diagonals. The functions are drawn as polar plots in the $xy$ plane (blue positive, amber negative). The $a_2$ function is a sense of rotation about $z$: $C^4$ keeps it, the twofold rotations about axes in the plane reverse it. The characters below each picture follow from applying one operation of each class to the functions, and they reproduce Table 2." alt="Five panels: a filled circle for a1, a circular arrow for a2, four lobes along the axes for b1, four lobes along the diagonals for b2, and two dumbbells along x and y for e, each with its column of characters." >}}

Now, as said earlier, the wavefunctions can be (in terms of spherical harmonics) viewed as a representation of the group, which will generally be reducible. Take for example the $d$-shell wavefunctions $\{Y_{2,-2}, Y_{2,-1}, Y_{2,0}, Y_{2,1}, Y_{2,2}\}$ – what we would really like to know is how this representation decomposes into point-group ireps (since they are the ones that will be split). And here comes the most important clue and the power of the character tables:

*How many times $n_i$ a certain irep is contained in a given reducible representation can be determined uniquely given the character table $\chi^{(i)}_R$ and the character of the reducible representation $\chi^{\mathrm{red.}}_R$:*

$$
n_i = \frac{1}{h}\sum_R \chi^{\mathrm{red.}}_R\cdot\chi^{(i)}_R , \tag{4}
$$

where $h$ is the order of the group (and in this sum one must not forget the weight of each class!). This decomposition is unique and we will now apply it to the wavefunctions.
