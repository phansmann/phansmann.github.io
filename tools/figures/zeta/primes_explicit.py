"""Figure for the topic "The Riemann Zeta Function and Its Zeros", episode 3: the prime staircase
psi(x) = sum_{p^k <= x} ln p and the explicit formula

    psi_0(x) = x - sum_rho x^rho / rho - ln(2 pi) - (1/2) ln(1 - x^-2)

with the first 0, 10 and 100 pairs of non-trivial zeros rho = 1/2 +- i gamma_n. Same logic as
anim/primes_explicit.py of Philipp's recap slides (23 Nov 2026), redrawn as an SVG in the site palette
(tools/figures/figstyle.tex). The zeros are in zeta_zeros.npy (copied from the slides, computed with
mpmath.zetazero). The script also checks the formula numerically and checks the zeros embedded in
assets/sims/prime-staircase.js against the .npy file.

Run from the website root:
    uv run --with numpy --with matplotlib python tools/figures/zeta/primes_explicit.py
Output: content/education/riemann-zeta-function/03-primes-from-zeros/primes_explicit.svg
"""
import os
import re
import numpy as np
import matplotlib as mpl
mpl.use("Agg")
import matplotlib.pyplot as plt

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
OUT = os.path.join(ROOT, "content/education/riemann-zeta-function/03-primes-from-zeros/primes_explicit.svg")
JS = os.path.join(ROOT, "assets/sims/prime-staircase.js")

# site palette (figstyle.tex)
TEAL, AMBER, BLUE, RED, GREY = "#2A9D8F", "#E07A1F", "#2463C9", "#B23A48", "#6B7280"
mpl.rcParams.update({"font.size": 13, "mathtext.fontset": "cm", "font.family": "serif", "axes.linewidth": 0.9,
                     "svg.fonttype": "path", "svg.hashsalt": "zeta"})

gam = np.load(os.path.join(HERE, "zeta_zeros.npy"))
assert gam.shape == (100,)


def prime_power_base(n):
    """p if n = p^k with p prime and k >= 1, else 0."""
    for p in range(2, n + 1):
        if n % p == 0:
            while n % p == 0:
                n //= p
            return p if n == 1 else 0
    return 0


def psi(x):
    """Chebyshev function sum_{p^k <= x} ln p (right-continuous)."""
    x = np.atleast_1d(x)
    out = np.zeros_like(x, dtype=float)
    for n in range(2, int(x.max()) + 1):
        p = prime_power_base(n)
        if p:
            out[x >= n] += np.log(p)
    return out


def explicit(x, nz):
    x = np.atleast_1d(np.asarray(x, dtype=float))
    rho = 0.5 + 1j * gam[:nz]
    osc = 2 * np.real(x[:, None] ** rho[None, :] / rho[None, :]).sum(axis=1) if nz else 0.0
    return x - osc - np.log(2 * np.pi) - 0.5 * np.log(1 - x**-2.0)


# ------------------------------------------------------------------ checks
# 1. each pair is the wave 2 x^beta / |rho| cos(gamma ln x - arg rho)
xt = np.linspace(2, 100, 977)
rho = 0.5 + 1j * gam
pair = (xt[:, None] ** rho / rho + xt[:, None] ** rho.conj() / rho.conj()).real
wave = 2 * np.sqrt(xt)[:, None] / np.abs(rho) * np.cos(gam * np.log(xt)[:, None] - np.angle(rho))
print("pair = wave, max deviation:", np.abs(pair - wave).max())
# 2. trivial zeros: -sum_n x^(-2n)/(-2n) = -(1/2) ln(1 - x^-2)
triv = sum(xt ** (-2.0 * n) / (2 * n) for n in range(1, 200))
print("trivial-zero sum vs -(1/2)ln(1-x^-2), max deviation:", np.abs(triv + 0.5 * np.log(1 - xt**-2.0)).max())
# 3. the formula approaches psi: midpoints between prime powers, and the midpoint value at prime powers
pp = [n for n in range(2, 51) if prime_power_base(n)]
mids = np.array([(a + b) / 2 for a, b in zip(pp[:-1], pp[1:])])
for nz in (0, 10, 100):
    err = np.abs(explicit(mids, nz) - psi(mids))
    print(f"{nz:3d} pairs: |explicit - psi| at midpoints between prime powers up to 50: mean {err.mean():.3f}, max {err.max():.3f}")
ppa = np.array(pp, dtype=float)
half = psi(ppa) - 0.5 * np.log([prime_power_base(n) for n in pp])
print("100 pairs at the prime powers vs psi_0 = psi - jump/2: mean |dev|", np.abs(explicit(ppa, 100) - half).mean().round(3))
# 4. zeros embedded in the widget
if os.path.exists(JS):
    src = open(JS).read()
    block = src[src.index("const GAMMA = ["):src.index("];", src.index("const GAMMA = ["))]
    gjs = np.array([float(v) for v in re.findall(r"\d+\.\d+", block)])
    print("widget zeros:", len(gjs), " max relative deviation from .npy:", np.abs(gjs / gam - 1).max())

# ------------------------------------------------------------------ figure
x = np.linspace(2.0, 32.0, 6001)
fig, ax = plt.subplots(figsize=(6.6, 5.0))
ax.plot(x, explicit(x, 0), color=GREY, lw=1.3, ls=(0, (5, 3)), label="no zeros")
ax.plot(x, explicit(x, 10), color=AMBER, lw=1.4, label="10 pairs of zeros")
ax.plot(x, explicit(x, 100), color=BLUE, lw=1.1, label="100 pairs of zeros")
ax.plot(x, psi(x), color="k", lw=1.6, label=r"primes: $\psi(x)$", zorder=5)
ax.set_xlim(2, 32); ax.set_ylim(-0.5, 30)
ax.set_xlabel(r"$x$"); ax.set_ylabel(r"$\psi(x)$")
ax.set_xticks([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31])
ax.tick_params(axis="x", labelsize=10)
h, l = ax.get_legend_handles_labels()
ax.legend([h[3], h[0], h[1], h[2]], [l[3], l[0], l[1], l[2]], frameon=False, loc="upper left", fontsize=12)
fig.tight_layout(pad=0.4)
fig.savefig(OUT, metadata={"Date": None})
print("wrote", os.path.relpath(OUT, ROOT))
