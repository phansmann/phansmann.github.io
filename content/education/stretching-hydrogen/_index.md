---
title: "Stretching Hydrogen: From the Chemical Bond to the Mott Insulator"
short: "Stretching Hydrogen"
kind: "Special"
status: "New"
posterMeta: "The home-page animation, computed with SOLAX"
poster: "posters/hydrogen.svg"
description: "The animation on the home page, computed step by step in one Python script: the H₂ molecule solved exactly, a Hubbard model with parameters taken from H₂, and its solution with dynamical mean-field theory and an exact-diagonalisation impurity solver."
layout: "topic"
weight: 50
script: "stretching_hydrogen.py"
cascade:
  - target: {kind: page}
    layout: "lesson"
---
The animation on the [home page](/) pulls hydrogen atoms apart. On the left the H₂ molecule, where Hartree-Fock fails as the bond breaks. On the right a lattice of hydrogen atoms at the same distance, which turns from a metal into a Mott insulator. This topic shows how to compute both with one Python script of about 360 lines. [SOLAX](/software/), the exact-diagonalisation library of our group, does the many-body part (configuration interaction), and [PySCF](https://pyscf.org) supplies the integrals of the molecule. Each episode explains one part of the script and shows its code.

The script runs in about a minute on a laptop:

```text
pip install quantumsolax==0.1.0 pyscf==2.15.0 matplotlib
python stretching_hydrogen.py
```

One difference to the home page: there the lattice is solved with iterated perturbation theory (IPT) as impurity solver, here with exact diagonalisation (ED). Episode 4 compares the two.
