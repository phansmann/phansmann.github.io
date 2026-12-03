"""Figures and poster of the special topic "Stretching Hydrogen".

Runs the student script content/education/stretching-hydrogen/stretching_hydrogen.py in a
temporary folder (about a minute), then draws from its results and from the data of the
home-page animation (assets/sims/hydrogen-data.js, impurity solver: iterated perturbation theory):

  01-the-molecule/h2_curves.svg              RHF and FCI curves of H2
  02-from-molecule-to-hubbard-model/hubbard_parameters.svg
  04-from-metal-to-mott-insulator/spectra.webp   A(omega) against R, ED and IPT side by side
  04-from-metal-to-mott-insulator/z.svg          quasi-particle weight, ED and IPT
  assets/posters/hydrogen.svg                    poster of the topic

Run from the repository root:
  uv run -p 3.12 --with 'quantumsolax==0.1.0' --with 'pyscf==2.15.0' --with matplotlib python tools/figures/stretching-hydrogen/figures.py
Pass a saved stretching_hydrogen.npz as argument to skip the calculation.
"""
import base64, json, os, pathlib, subprocess, sys, tempfile

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[3]
TOPIC = ROOT / "content/education/stretching-hydrogen"
HARTREE = 27.211386245988
ED_COL, IPT_COL, HF_COL = "#1f5fa8", "#d4730b", "#8a1c1c"

plt.rcParams.update({"font.size": 10.5, "axes.spines.top": False, "axes.spines.right": False,
                     "svg.fonttype": "path", "svg.hashsalt": "stretching-hydrogen",
                     "figure.dpi": 100})


def results():
    if len(sys.argv) > 1:
        return dict(np.load(sys.argv[1]))
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run([sys.executable, "-I", str(TOPIC / "stretching_hydrogen.py")], cwd=tmp,
                       check=True, env={**os.environ, "MPLBACKEND": "Agg"})
        return dict(np.load(pathlib.Path(tmp) / "stretching_hydrogen.npz"))


def ipt_data():
    s = (ROOT / "assets/sims/hydrogen-data.js").read_text()
    d = json.loads(s.split("window.SimData.hydrogen = ")[1].strip().rstrip(";"))
    q = np.frombuffer(base64.b64decode(d["A"]), dtype=np.uint8).reshape(len(d["Rl"]), d["nw"])
    A = q / 255.0 * np.array(d["amax"])[:, None]
    E = d["w0"] + d["dw"] * np.arange(d["nw"])
    return np.array(d["Rl"]), E, A, np.array(d["Z"])


def save(fig, path):
    fig.savefig(path, metadata={"Date": None} if path.suffix == ".svg" else None,
                **({"pil_kwargs": {"quality": 86}} if path.suffix == ".webp" else {}))
    plt.close(fig)
    print("wrote", path.relative_to(ROOT))


def main():
    r = results()
    R_ipt, E_ipt, A_ipt, Z_ipt = ipt_data()

    # Figure: the molecule
    fig, ax = plt.subplots(figsize=(6.4, 3.8), constrained_layout=True)
    ax.plot(r["R_mol"], r["E_rhf"] * HARTREE, "--", color=HF_COL, lw=2, label="Hartree-Fock (RHF)")
    ax.plot(r["R_mol"], r["E_fci"] * HARTREE, color=ED_COL, lw=2, label="exact (FCI with SOLAX)")
    ax.axhline(0, color="0.6", lw=0.8)
    ax.text(2.95, 0.25, "two H atoms", ha="right", va="bottom", color="0.4", fontsize=9.5)
    ax.set(xlabel="bond length R (Å)", ylabel="E(R) - 2 E(H) (eV)", ylim=(-5, 5.5), xlim=(0.4, 3.0))
    ax.legend(frameon=False, loc="upper left")
    save(fig, TOPIC / "01-the-molecule/h2_curves.svg")

    # Figure: Hubbard parameters
    D = 2 * np.sqrt(6) * np.abs(r["t"])
    fig, (a, b) = plt.subplots(1, 2, figsize=(7.6, 3.4), constrained_layout=True)
    a.plot(r["R_lat"], np.abs(r["t"]), color=ED_COL, lw=2, label="hopping |t|")
    a.plot(r["R_lat"], D, ":", color=ED_COL, lw=2, label="half bandwidth D")
    a.plot(r["R_lat"], r["U"], color=IPT_COL, lw=2, label="interaction U")
    a.set(xlabel="R (Å)", ylabel="eV", ylim=(0, 80))
    a.legend(frameon=False)
    b.semilogy(r["R_lat"], r["U"] / D, color="k", lw=2)
    metal = r["Z"] > 0.005                          # last metal and first insulator bracket U_c2
    k = int(np.argmin(metal))
    b.axhspan(r["U"][k - 1] / D[k - 1], r["U"][k] / D[k], color=ED_COL, alpha=0.15, lw=0)
    b.text(0.55, 3.9, "Mott transition (ED)", color=ED_COL, fontsize=9.5)
    b.set(xlabel="R (Å)", ylabel="U / D")
    save(fig, TOPIC / "02-from-molecule-to-hubbard-model/hubbard_parameters.svg")

    # Figure: spectra, ED and IPT, each R scaled to its own maximum
    fig, axs = plt.subplots(1, 2, figsize=(8.4, 3.9), sharey=True, constrained_layout=True)
    for a, (R, E, A, title) in zip(axs, [(r["R_lat"], r["E"], r["A"], "exact diagonalisation (SOLAX)"),
                                         (R_ipt, E_ipt, A_ipt, "iterated perturbation theory")]):
        a.pcolormesh(R, E, (A / A.max(axis=1, keepdims=True)).T, shading="nearest", cmap="magma",
                     rasterized=True)
        a.set(xlabel="R (Å)", title=title, ylim=(-16, 16))
        a.title.set_fontsize(10.5)
    axs[0].set_ylabel("ω (eV)")
    fig.savefig(TOPIC / "04-from-metal-to-mott-insulator/spectra.webp", dpi=170,
                pil_kwargs={"quality": 86})
    plt.close(fig)
    print("wrote spectra.webp")

    # Figure: quasi-particle weight
    fig, ax = plt.subplots(figsize=(6.0, 3.6), constrained_layout=True)
    ax.plot(r["R_lat"], r["Z"], "o-", color=ED_COL, ms=3.5, lw=1.6, label="exact diagonalisation (SOLAX)")
    ax.plot(R_ipt, Z_ipt, "s--", color=IPT_COL, ms=3, lw=1.4, label="iterated perturbation theory")
    ax.set(xlabel="R (Å)", ylabel="quasi-particle weight Z", ylim=(0, 1.02), xlim=(0.45, 2.85))
    ax.legend(frameon=False, loc="lower left")
    save(fig, TOPIC / "04-from-metal-to-mott-insulator/z.svg")

    poster(r)


def poster(r):
    """A stack of spectral functions, small R at the top, opening into two Hubbard bands."""
    pick = [0.6, 1.2, 1.5, 1.7, 1.85, 1.95, 2.05, 2.15, 2.4]
    E, A = r["E"], r["A"]
    sel = np.abs(E) <= 16
    x = 40 + (E[sel] + 16) / 32 * 320
    out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">',
           '<defs><linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#0e3a3c"/>'
           '<stop offset=".6" stop-color="#071d20"/><stop offset="1" stop-color="#020809"/></linearGradient></defs>',
           '<rect width="400" height="600" fill="url(#bg)"/>']
    # the atoms: a row of H whose spacing grows to the right, below the badge
    xs, gap = [70.0], 8.0
    while xs[-1] + gap < 350:
        xs.append(xs[-1] + gap)
        gap *= 1.3
    out += [f'<circle cx="{xx:.1f}" cy="86" r="4.5" fill="#ffe8d1" fill-opacity=".9"/>' for xx in xs]
    # ridge plot, small R at the back: each curve is filled with the background colour,
    # so it hides the curves behind it
    for k, R in enumerate(pick):
        i = int(np.argmin(np.abs(r["R_lat"] - R)))
        a = A[i, sel] / A[i, sel].max()
        y0 = 150 + k * 24
        y = y0 - 40 * a
        pts = " ".join(f"{xx:.1f},{yy:.1f}" for xx, yy in zip(x[::3], y[::3]))
        out.append(f'<polygon points="40,{y0} {pts} 360,{y0}" fill="#082426" stroke="none"/>')
        out.append(f'<polyline points="{pts}" fill="none" stroke="#ffd166" stroke-opacity="{0.55 + 0.05 * k:.2f}" stroke-width="1.5"/>')
    out.append("</svg>")
    p = ROOT / "assets/posters/hydrogen.svg"
    p.write_text("\n".join(out) + "\n")
    print("wrote", p.relative_to(ROOT))


if __name__ == "__main__":
    main()
