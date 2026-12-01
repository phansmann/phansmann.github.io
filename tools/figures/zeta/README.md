Figure of the topic "The Riemann Zeta Function and Its Zeros" (content/education/riemann-zeta-function/).

- `primes_explicit.py`: the prime staircase psi(x) and the explicit formula with 0, 10 and 100 pairs of zeros,
  written as `03-primes-from-zeros/primes_explicit.svg` in the site palette (`../figstyle.tex`). Same logic as
  `anim/primes_explicit.py` of the recap slides of 23 Nov 2026 (teaching/WS2627/slides/chapter4_recap_phase_space).
  It also prints numerical checks: the pair-to-wave identity, the trivial-zero sum, the convergence of the formula
  to psi(x), and the zeros embedded in `assets/sims/prime-staircase.js` against `zeta_zeros.npy`.
- `zeta_zeros.npy`: imaginary parts of the first 100 non-trivial zeros (copied from the slides, computed with
  mpmath.zetazero).

Build from the website root: `uv run --with numpy --with matplotlib python tools/figures/zeta/primes_explicit.py`

The two videos of the topic (zeta_continuation.mp4, zeta_zero.mp4 with posters) are copies of the slides' media,
made by anim/zeta_continuation.py and anim/zeta_zero.py in the slides folder.
