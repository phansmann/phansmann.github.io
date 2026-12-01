---
title: "Generalized Models III: lattices of local moments and further models"
section: "2.4"
description: "Periodic Anderson and Kondo lattice models, double exchange, Bose-Hubbard and Falicov-Kimball models, the family tree of the chapter, and electron-boson coupling."
minutes: 20
weight: 110
---
## 2.4.3 Lattices of local moments

### 2.4.3.1 Periodic Anderson model

Placing an Anderson impurity on every site of a lattice gives the **periodic Anderson model**. Its correlated orbitals are usually the $4f$ orbitals of Ce or Yb, or the $5f$ orbitals of U, hybridised with a conduction band,

{{< box type="key" >}}

$$
\begin{align}
\hat H = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\ccre{\vb k\sigma}\cann{\vb k\sigma} + \varepsilon_f\sum_{i\sigma}\hat n^f_{i\sigma} + U\sum_i\hat n^f_{i\uparrow}\hat n^f_{i\downarrow} + V\sum_{i\sigma}\bigl(\ccre{i\sigma}\fann{i\sigma} + \fcre{i\sigma}\cann{i\sigma}\bigr) , \tag{2.78}
\end{align}
$$

{{< /box >}}

with $\fcre{i\sigma}$ creating an electron in the $f$ orbital of site $i$, $\hat n^f_{i\sigma} = \fcre{i\sigma}\fann{i\sigma}$, and the conduction electron at site $i$ given by $\cann{i\sigma} = N^{-1/2}\sum_{\vb k}e^{i\vb k\cdot\vb R_i}\cann{\vb k\sigma}$ as in (2.1). Note the normalisation: in (2.38) the impurity couples to $\sum_{\vb k}\cann{\vb k\sigma} = \sqrt N\,\cann{0\sigma}$, so the $V$ of the impurity model corresponds to $V/\sqrt N$ here. The hybridisation width is $\Gamma = \pi\rho_0V^2$, with $\rho_0 = \rho/N$ the density of states per site and spin. Three regimes are distinguished. In the **Kondo regime**, $\Gamma\ll\abs{\varepsilon_f},\,U + \varepsilon_f$ (Approximation A of [Sec. 2.3.5](../../02-models/06-anderson-kondo-resolvent/) on every site), the $f$ occupation is close to one and every site carries a moment. In the **mixed-valence regime**, $\abs{\varepsilon_f}\sim\Gamma$, the $f$ charge fluctuates (Varma 1976). With two electrons per site in total, $n_c + n_f = 2$, the hybridisation can open a gap, and the system is a **Kondo insulator**. In the Kondo regime the model describes the **heavy-fermion** compounds: at low temperature they are Fermi liquids whose quasiparticles have effective masses up to several hundred times the free electron mass. This is a property of the solution, which we will discuss with Green's functions, not of the Hamiltonian. Many heavy-fermion compounds are close to magnetic order and can be tuned through a quantum critical point (Gegenwart et al. 2008).

### 2.4.3.2 Kondo lattice model

In the Kondo regime the downfolding of [Sec. 2.3](../../02-models/05-anderson-kondo-model/), applied on every site, gives the **Kondo lattice model**

{{< box type="key" >}}

$$
\begin{align}
\begin{gathered}
\hat H = \sum_{\vb k\sigma}\varepsilon_{\vb k}\,\ccre{\vb k\sigma}\cann{\vb k\sigma} + J_K\sum_i\hat{\vb S}_i\cdot\hat{\vb s}_i ,\\[1ex]
\hat{\vb s}_i = \frac12\sum_{\alpha\beta}\ccre{i\alpha}\boldsymbol\sigma_{\alpha\beta}\cann{i\beta} ,
\qquad
J_K = \frac{2V^2\,U}{\abs{\varepsilon_f}\,(U + \varepsilon_f)} > 0 ,
\end{gathered} \tag{2.79}
\end{align}
$$

{{< /box >}}

with $\hat{\vb S}_i$ the spin $\tfrac12$ of the $f$ orbital of site $i$ and a potential-scattering term as in (2.68) away from the symmetric point. $J_K$ is (2.67) with the lattice normalisation of $V$, and $\rho_0J_K$ is the dimensionless coupling. The mapping requires the same two approximations as for the single impurity and integer valence, $n_f = 1$. In the mixed-valence regime the Kondo lattice model does not exist as a limit of (2.78).

The Kondo lattice is not a collection of independent Kondo impurities. The coupling $J_K$ has two competing effects. On every site it screens the local moment below the Kondo scale $T_K\sim D\,e^{-1/\rho_0J_K}$ of [Sec. 2.3.9](../../02-models/08-anderson-kondo-scale/). At second order in $J_K$, however, the conduction electrons also mediate an interaction between the moments on different sites, the **Ruderman-Kittel-Kasuya-Yosida** (RKKY) interaction (Ruderman and Kittel 1954, Kasuya 1956, Yosida 1957). Its magnitude is of order $\rho_0J_K^2$, and its sign oscillates with the distance $R$ as $\cos(2k_FR)$, with an envelope $\propto R^{-3}$ in three dimensions. Doniach compared the two energy scales (Doniach 1977): for small $\rho_0J_K$ the RKKY scale $\rho_0J_K^2$ exceeds $T_K$ and the moments order magnetically, for large $\rho_0J_K$ they are screened and the ground state is a heavy Fermi liquid. This is a heuristic argument, not a phase diagram. The scale at which the lattice becomes a coherent Fermi liquid is in general not the single-impurity $T_K$. For a review see Ref. (Tsunetsugu et al. 1997).

### 2.4.3.3 Double exchange

The same Hamiltonian with the opposite sign of the coupling, $-J_{\mathrm H}\sum_i\hat{\vb S}_i\cdot\hat{\vb s}_i$, describes the manganites such as La$_{1-x}$Sr$_x$MnO$_3$. The three $t_{2g}$ electrons of Mn form a local spin $S = \tfrac32$, and the $e_g$ electrons move through the lattice. The coupling is now the ferromagnetic Hund's coupling of (1.78) and not the result of a downfolding. For $J_{\mathrm H}\gg\abs{t}$ and classical spins the spin of an $e_g$ electron follows the local spin, and the hopping between two sites whose spins enclose the angle $\theta_{ij}$ is reduced to $t\cos(\theta_{ij}/2)$ (Anderson and Hasegawa 1955). The kinetic energy is therefore lowest for parallel spins, and the mobile electrons make the system ferromagnetic. This mechanism is called **double exchange** (Zener 1951, de Gennes 1960).

## 2.4.4 Further models

Two more models are worth knowing already at this point.

### 2.4.4.1 Bose-Hubbard model

The **Bose-Hubbard model**

$$
\begin{align}
\hat H = t\sum_{\langle ij\rangle}\bigl(\cre{i}\ann{j} + \cre{j}\ann{i}\bigr) + \frac U2\sum_i\hat n_i(\hat n_i - 1) - \mu\sum_i\hat n_i ,
\qquad\zeta = +1 , \tag{2.80}
\end{align}
$$

is the Hubbard model for spinless bosons. The interaction follows from the two-body operator of [Sec. 1.6.4](../../01-second-quantization/) with $\zeta = +1$. At integer filling and large $U/\abs{t}$ the bosons form a Mott insulator, otherwise a superfluid (Fisher et al. 1989). The model is realised with ultracold atoms in optical lattices, where $U/\abs{t}$ is tuned by the depth of the lattice potential (Jaksch et al. 1998, Greiner et al. 2002).

### 2.4.4.2 Falicov-Kimball model

The **Falicov-Kimball model** (Falicov and Kimball 1969) is the Hubbard model in which only one of the two species can hop,

$$
\begin{align}
\hat H = t\sum_{\langle ij\rangle}\bigl(\ccre{i}\cann{j} + \ccre{j}\cann{i}\bigr) + \varepsilon_f\sum_i\hat n^f_i + U\sum_i\hat n^c_i\hat n^f_i , \tag{2.81}
\end{align}
$$

or equivalently a periodic Anderson model with $V = 0$ and an interaction between $c$ and $f$ electrons. Since every $\hat n^f_i$ is conserved, the mobile electrons move in a potential of static charges. The model is therefore exactly solvable in dynamical mean-field theory (Freericks and Zlatić 2003). Electron-phonon models such as the Holstein model follow in Sec. 2.4.6. We do not cover continuum models.

## 2.4.5 Family tree of the electronic models

We will return to several of these models. The multi-orbital Hubbard model and the periodic Anderson model are the targets of dynamical mean-field theory, the non-local $V_1$ of (2.71) reappears with screening in linear response, and the RKKY interaction is an application of the static susceptibility of the free electron gas. Figure 2.10 summarises the models of this chapter and their relations.

{{< fig src="fig2-10.svg" alt="Family tree of the models of the chapter, from the general lattice Hamiltonian through the Hubbard and Anderson models to spin and local-moment models" caption=`**Figure 2.10:** Family tree of the models of this chapter. Blue boxes are models with charge fluctuations, brown boxes spin and local-moment models. Thin grey lines connect a model with its truncations and special cases, thick red arrows are downfoldings at strong coupling (labelled by the filling, or by the section in which they are derived), dashed lines connect a lattice model with its impurity counterpart, and the dotted arrow is the RKKY interaction at second order in $J_K$. The graph is not a tree in the strict sense: different paths lead to the same model, e.g. to the $t$-$J$ model from the Hubbard and from the charge-transfer model. Dynamical mean-field theory, which we will meet later, adds a further type of connection: it maps every lattice model of the left part onto a self-consistent impurity model of the right part.` >}}

## 2.4.6 Electron-boson coupling

All models so far contain fermions only. Coupling them to bosons, phonons of the lattice or photons of a cavity, gives a second large family. The simplest member is the **Holstein model** (Holstein 1959): one dispersionless (Einstein) phonon of frequency $\omega_0$ per site, coupled with strength $g$ to the local electron density. Adding the Hubbard interaction gives the **Hubbard-Holstein model**,

$$
\begin{align*}
\hat H = t\sum_{\langle ij\rangle\sigma}\bigl(\cre{i\sigma}\ann{j\sigma} + \text{h.c.}\bigr) + U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow} + \omega_0\sum_i\hat b^\dagger_i\hat b_i + g\sum_i\hat n_i\,\bigl(\hat b_i + \hat b^\dagger_i\bigr) .
\end{align*}
$$

Completing the square in $\hat b_i$ shows the competition: for fast phonons, $\omega_0\gg\abs{t}$, the phonons can be eliminated and leave an on-site attraction, $U\to U_{\mathrm{eff}} = U - 2g^2/\omega_0$, plus a shift $-g^2/\omega_0$ of the on-site energy that can be absorbed in $\mu$. For slow phonons the electron drags a lattice distortion with it and becomes a heavy **polaron**. The **Fröhlich model** (Fröhlich 1954) couples the electrons instead to long-wavelength optical phonons with a long-range coupling $M_{\vb q}\propto1/q$, as in polar crystals. If the fermionic side is reduced to $N$ two-level systems (spins $\tfrac12$) and the bosons to a single cavity mode $\hat a$, one obtains the **Dicke model** (Dicke 1954),

$$
\begin{align*}
\hat H = \omega_c\,\hat a^\dagger\hat a + \omega_0\sum_{j=1}^N\hat S^z_j + \frac{2g}{\sqrt N}\,\bigl(\hat a + \hat a^\dagger\bigr)\sum_{j=1}^N\hat S^x_j ,
\end{align*}
$$

the paradigm of light-matter coupling, with a transition to a superradiant phase at strong coupling. For $N = 1$ it reduces to the Rabi model, and without the counter-rotating terms to the Jaynes-Cummings model. Integrating out the bosons generates retarded, i.e. frequency-dependent, interactions between the fermions, a theme to which we return with Green's functions.



## References

- C. M. Varma, *Mixed-valence compounds*, Reviews of Modern Physics **48**, 219-238 (1976), [doi:10.1103/RevModPhys.48.219](https://doi.org/10.1103/RevModPhys.48.219).
- Philipp Gegenwart, Qimiao Si, Frank Steglich, *Quantum criticality in heavy-fermion metals*, Nature Physics **4**, 186-197 (2008), [doi:10.1038/nphys892](https://doi.org/10.1038/nphys892).
- M. A. Ruderman, C. Kittel, *Indirect Exchange Coupling of Nuclear Magnetic Moments by Conduction Electrons*, Physical Review **96**, 99-102 (1954), [doi:10.1103/PhysRev.96.99](https://doi.org/10.1103/PhysRev.96.99).
- Tadao Kasuya, *A Theory of Metallic Ferro- and Antiferromagnetism on Zener's Model*, Progress of Theoretical Physics **16**, 45-57 (1956).
- Kei Yosida, *Magnetic Properties of Cu-Mn Alloys*, Physical Review **106**, 893-898 (1957).
- S. Doniach, *The Kondo lattice and weak antiferromagnetism*, Physica B+C **91**, 231-234 (1977), [doi:10.1016/0378-4363(77)90190-5](https://doi.org/10.1016/0378-4363(77)90190-5).
- Hirokazu Tsunetsugu, Manfred Sigrist, Kazuo Ueda, *The ground-state phase diagram of the one-dimensional Kondo lattice model*, Reviews of Modern Physics **69**, 809-864 (1997), [doi:10.1103/RevModPhys.69.809](https://doi.org/10.1103/RevModPhys.69.809).
- P. W. Anderson, H. Hasegawa, *Considerations on Double Exchange*, Physical Review **100**, 675-681 (1955), [doi:10.1103/PhysRev.100.675](https://doi.org/10.1103/PhysRev.100.675).
- Clarence Zener, *Interaction between the $d$-Shells in the Transition Metals. II. Ferromagnetic Compounds of Manganese with Perovskite Structure*, Physical Review **82**, 403-405 (1951), [doi:10.1103/PhysRev.82.403](https://doi.org/10.1103/PhysRev.82.403).
- P.-G. de Gennes, *Effects of Double Exchange in Magnetic Crystals*, Physical Review **118**, 141-154 (1960), [doi:10.1103/PhysRev.118.141](https://doi.org/10.1103/PhysRev.118.141).
- Matthew P. A. Fisher, Peter B. Weichman, G. Grinstein, Daniel S. Fisher, *Boson localization and the superfluid-insulator transition*, Physical Review B **40**, 546-570 (1989), [doi:10.1103/PhysRevB.40.546](https://doi.org/10.1103/PhysRevB.40.546).
- D. Jaksch, C. Bruder, J. I. Cirac, C. W. Gardiner, P. Zoller, *Cold Bosonic Atoms in Optical Lattices*, Physical Review Letters **81**, 3108-3111 (1998), [doi:10.1103/PhysRevLett.81.3108](https://doi.org/10.1103/PhysRevLett.81.3108).
- Markus Greiner, Olaf Mandel, Tilman Esslinger, Theodor W. Hänsch, Immanuel Bloch, *Quantum phase transition from a superfluid to a Mott insulator in a gas of ultracold atoms*, Nature **415**, 39-44 (2002), [doi:10.1038/415039a](https://doi.org/10.1038/415039a).
- L. M. Falicov, J. C. Kimball, *Simple Model for Semiconductor-Metal Transitions: SmB$_6$ and Transition-Metal Oxides*, Physical Review Letters **22**, 997-999 (1969), [doi:10.1103/PhysRevLett.22.997](https://doi.org/10.1103/PhysRevLett.22.997).
- J. K. Freericks, V. Zlatić, *Exact dynamical mean-field theory of the Falicov-Kimball model*, Reviews of Modern Physics **75**, 1333-1382 (2003), [doi:10.1103/RevModPhys.75.1333](https://doi.org/10.1103/RevModPhys.75.1333).
- T. Holstein, *Studies of polaron motion: Part I. The molecular-crystal model*, Annals of Physics **8**, 325-342 (1959), [doi:10.1016/0003-4916(59)90002-8](https://doi.org/10.1016/0003-4916(59)90002-8).
- H. Fröhlich, *Electrons in lattice fields*, Advances in Physics **3**, 325-361 (1954), [doi:10.1080/00018735400101213](https://doi.org/10.1080/00018735400101213).
- R. H. Dicke, *Coherence in spontaneous radiation processes*, Physical Review **93**, 99-110 (1954), [doi:10.1103/PhysRev.93.99](https://doi.org/10.1103/PhysRev.93.99).
