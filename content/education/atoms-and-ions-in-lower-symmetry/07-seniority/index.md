---
title: "The “forgotten” quantum number: seniority"
section: "4"
description: "Term doubling, the pair operator of Racah and the seniority quantum number, and why it does not commute with the Coulomb interaction in spherical symmetry."
minutes: 12
weight: 70
---
We now come back to the issue mentioned before: the issue of “term doubling” which hinders an exact translation of the Coulomb interaction to a linear combination of $\vb{L}^2$ and $\vb{S}^2$. The question is now whether we can find a mysterious quantum number which solves our problems.

This is actually a question posed by Racah, who noticed that when an electron pair in a joint $L = S = 0$ state is added to a term of a $nl^{n_e-2}$ configuration, the new configuration $nl^{n_e}$ will have a term of the same kind. In other words, such an $L = S = 0$ pair is a “zero-entity” and one can imagine that within a given configuration the same term can be created in different ways (by the complex addition of angular momenta) differing by such pairs. In fact this is true, and in the $d$-shell such pairs are the only object that distinguishes doubled terms. (This argumentation is very hand-waving and you are right if it is not satisfactory to you: be my guest to do the math for the $3d^3$ configuration where the ${}^2D$ term is doubled. One of them is easy by just adding an $L = S = 0$ pair to a single $d$-electron, and for the other ${}^2D$ term we have to couple the three electrons differently... for which I am too lazy right now.)

{{< fig src="l7-seniority.svg" width="700" caption="Terms of $d^0$ to $d^3$ sorted by seniority $v_s$. Adding an $L=S=0$ pair ($P_l^\dagger$, Eq. (31)) carries a term of $d^{n_e}$ into $d^{n_e+2}$. This is how $d^3$ gets its second ${}^2D$ term: one ${}^2D$ is a $d$ electron plus a pair (seniority 1), the other has seniority 3. The values of $Q$ are the eigenvalues of $\hat Q$, Eq. (32), within each term, from exact diagonalization on the full $d^{n_e}$ spaces. In $d^3$ the two eigenstates of $\hat Q$ in the ${}^2D$ subspace are not eigenstates of the Coulomb interaction, as Eq. (34) says." alt="A table with columns d0 to d3 and rows of seniority 0 to 3. Arrows labelled plus pair lead from 1S in d0 to 1S in d2 and from 2D in d1 to 2D in d3. The d3 column contains 2D twice, once in row 1 and once in row 3." >}}

So the number of such pairs could be the quantum number we are looking for!? Let us define an operator that creates such a pair:

$$
P_l^\dagger = \frac{1}{\sqrt{2l+1}}\sum_{m=-l}^{l}(-1)^m\,c^\dagger_{m,\uparrow}\,c^\dagger_{-m,\downarrow} , \tag{31}
$$

with which we can define the counting operator:

$$
\hat Q = (2l+1)\,P_l^\dagger P_l = \sum_{m,m'}(-1)^{m+m'}\,c^\dagger_{m,\uparrow}\,c^\dagger_{-m,\downarrow}\,c_{-m',\downarrow}\,c_{m',\uparrow} . \tag{32}
$$

The expectation value of this operator tells us something about the number of paired electrons in a given term. The connected quantum number, the so-called *seniority* $v_s$, is, however, not just the eigenvalue of $\hat Q$ but a more complex quantity (namely the number of unpaired electrons) which can be described in the following way:

We start with a term in the configuration $3d^{n_e}$ and calculate the expectation value of $\hat Q$ of this term.

i) If this expectation value is zero, there are no electron $L = S = 0$ pairs in the state and the seniority quantum number is $v_s = n_e$.

ii) If it is not zero, there exists an equivalent term for the configuration $3d^{n_e-2}$ which is connected to our starting state by applying $P_l$. Then we start over with this new term of the $3d^{n_e-2}$ configuration and again calculate the expectation value of $\hat Q$ – if it is zero the seniority of our initial state is $v_s = n_e - 2$, if not... well, you got it.

Long story short: as stated above, the seniority is just the number of unpaired electrons in a given eigenstate.

Problem solved? Unfortunately not. The operator $\hat Q$ commutes nicely with $\vb{S}^2$ and $\vb{L}^2$ just as the Coulomb operator:

$$
\left[V^C, \vb{L}^2\right] = \left[V^C, \vb{S}^2\right] = \left[\hat Q, \vb{L}^2\right] = \left[\hat Q, \vb{S}^2\right] = 0 , \tag{33}
$$

but it unfortunately does *not* in general commute with the Coulomb operator (!!!):

$$
\left[V^C, \hat Q\right] \neq 0 . \tag{34}
$$

This means that within an invariant subspace of $\vb{L}^2$, $V^C$ and $\hat Q$ simply diagonalize differently on that subspace (this is specifically unfortunate since we “invented” the seniority precisely to distinguish the equivalent $L, S$ terms!). This fact also means that the full Coulomb interaction cannot be written as a linear combination of the operators $\vb{L}^2$, $\vb{S}^2$, and $\hat Q$.

However, all is not lost. While not being exactly a good quantum number, the seniority is not as bad as it sounds, and the concept of electron $L = S = 0$ pairs is reasonable enough to distinguish equivalent terms by means of $\hat Q$.

Remember that we are still talking about a completely spherical problem – as we saw in [section 2](../02-point-groups/), the cubic crystal field will save us some trouble as it will make $v_s$ a good quantum number, so we can write the Coulomb interaction on the invariant $t_{2g}$ and also $e_g$ subspace as a linear combination of $\hat Q$ and $\vb{S}^2$.

As a final remark of this section, the (rather pathological) fact should be mentioned that, for the $d$-shell, when the Slater integrals $F^4$ and $F^2$ fulfill the (unphysical) relation $F^4/F^2 = 9/5$, we find $\left[V^C, \hat Q\right] = 0$. While this excited me at first, I think it is not really relevant...

What is much more important, as mentioned, is the value of $\hat Q$ in the cubic crystal-field limit.
