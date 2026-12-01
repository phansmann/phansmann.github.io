"""Artwork of the Research page: a bridge banner and one tile per theme (SVG, poster style).
Run from the website root: python3 tools/figures/research/art.py   (standard library only)
Writes assets/research/*.svg.
"""
import math, random

TEAL, AMBER, BLUE, RED, INK = "#4fd1c5", "#f4a261", "#7dd3fc", "#e76f51", "#e8eef3"

def svg(w, h, bg, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="system-ui, -apple-system, Segoe UI, sans-serif">'
            '<defs>'
            f'<linearGradient id="bg" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="{bg[0]}"/><stop offset="1" stop-color="{bg[1]}"/></linearGradient>'
            '<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
            f'<radialGradient id="halo"><stop offset="0" stop-color="{TEAL}" stop-opacity=".45"/><stop offset="1" stop-color="{TEAL}" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="cloud"><stop offset="0" stop-color="{BLUE}" stop-opacity=".55"/><stop offset="1" stop-color="{BLUE}" stop-opacity="0"/></radialGradient>'
            '</defs>'
            f'<rect width="{w}" height="{h}" fill="url(#bg)"/>{body}</svg>')

def wavy(x0, y0, x1, y1, amp=3.5, wl=9):
    L = math.hypot(x1 - x0, y1 - y0); n = max(2, int(L / 2)); ux, uy = (x1 - x0) / L, (y1 - y0) / L
    pts = []
    for i in range(n + 1):
        s = L * i / n; a = amp * math.sin(2 * math.pi * s / wl)
        pts.append(f"{x0 + ux * s - uy * a:.1f},{y0 + uy * s + ux * a:.1f}")
    return "M" + " L".join(pts)

def lattice(cx, cy, n, d, r=4.5, fade=True, skip=()):
    out = []
    for i in range(-n, n + 1):
        for j in range(-n, n + 1):
            if (i, j) in skip: continue
            dist = math.hypot(i, j) / (n + 0.5)
            op = max(0.15, 1 - dist) if fade else 0.8
            out.append(f'<circle cx="{cx + i * d:.1f}" cy="{cy + j * d:.1f}" r="{r}" fill="{INK}" opacity="{op:.2f}"/>')
    return "".join(out)

# ---------------- tiles 480 x 300 ----------------
def dmft():
    cx, cy, d = 240, 150, 34
    b = lattice(cx, cy, 6, d, skip={(0, 0)})
    b += f'<circle cx="{cx}" cy="{cy}" r="95" fill="url(#halo)"/>'
    for k in range(8):                       # hybridisation with the bath
        a = 2 * math.pi * k / 8 + 0.2
        b += f'<path d="{wavy(cx + 14 * math.cos(a), cy + 14 * math.sin(a), cx + 80 * math.cos(a), cy + 80 * math.sin(a))}" fill="none" stroke="{AMBER}" stroke-width="1.6" opacity=".85"/>'
    b += f'<circle cx="{cx}" cy="{cy}" r="11" fill="{TEAL}" filter="url(#glow)"/>'
    return svg(480, 300, ("#0f2f3a", "#07141a"), b)

def cdmft():
    cx, cy, d = 240, 150, 34
    random.seed(4)
    out = []
    for i in range(-7, 8):
        for j in range(-5, 6):
            x, y = cx + (i + 0.5) * d, cy + (j + 0.5) * d
            dist = math.hypot(i + 0.5, j + 0.5) / 6.5
            col = random.choice([INK, INK, INK, AMBER])      # substitutional disorder
            out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.5" fill="{col}" opacity="{max(.15, 1 - dist):.2f}"/>')
    b = "".join(out)
    b += f'<circle cx="{cx}" cy="{cy}" r="105" fill="url(#halo)"/>'
    b += f'<rect x="{cx - d - 12}" y="{cy - d - 12}" width="{2 * d + 24}" height="{2 * d + 24}" rx="10" fill="none" stroke="{TEAL}" stroke-width="2" filter="url(#glow)"/>'
    for (i, j) in [(-0.5, -0.5), (0.5, -0.5), (-0.5, 0.5), (0.5, 0.5)]:
        b += f'<circle cx="{cx + i * d}" cy="{cy + j * d}" r="8" fill="{TEAL}" filter="url(#glow)"/>'
    b += f'<path d="M{cx - d / 2} {cy - d / 2} H{cx + d / 2} V{cy + d / 2} H{cx - d / 2} Z" fill="none" stroke="{TEAL}" stroke-width="1.4" opacity=".8"/>'
    return svg(480, 300, ("#18233f", "#0a0f1d"), b)

def ci():
    # configuration interaction: valid occupation strings of 6 electrons in 5 orbitals (S_z = 0),
    # each orbital written as two characters: "u" or "." (spin up), "d" or "." (spin down).
    # Top: the Hartree-Fock configuration, then single and double excitations, with amplitude bars.
    rows = [(0.80, "ud ud ud .. .."), (0.42, "ud ud u. .d .."), (0.30, "ud ud .. ud .."),
            (0.18, "ud u. ud .d .."), (0.10, "ud ud .. .. ud")]
    up = lambda x, y: f'<path d="M{x} {y + 6} v-16 m-4 5 l4 -5 l4 5" fill="none" stroke="{BLUE}" stroke-width="2"/>'
    dn = lambda x, y: f'<path d="M{x} {y - 10} v16 m-4 -5 l4 5 l4 -5" fill="none" stroke="{TEAL}" stroke-width="2"/>'
    b, y0 = "", 52
    for k, (amp, conf) in enumerate(rows):
        y = y0 + k * 46
        b += f'<rect x="40" y="{y - 7}" width="{amp * 120:.0f}" height="14" rx="3" fill="{AMBER}" opacity=".9"/>'
        for m, orb in enumerate(conf.split()):
            x = 200 + m * 50
            b += f'<line x1="{x}" y1="{y + 9}" x2="{x + 36}" y2="{y + 9}" stroke="{INK}" stroke-width="2" opacity=".75"/>'
            if orb[0] == "u": b += up(x + 11, y)
            if orb[1] == "d": b += dn(x + 25, y)
    b += f'<text x="40" y="34" fill="{INK}" opacity=".6" font-size="13">|c|</text>'
    return svg(480, 300, ("#2a1636", "#110818"), b)

def nnci():
    random.seed(7)
    b = ""
    layers = [5, 7, 7, 3]; xs = [40, 105, 170, 235]
    nodes = []
    for L, (n, x) in enumerate(zip(layers, xs)):
        ys = [150 + (k - (n - 1) / 2) * 30 for k in range(n)]; nodes.append([(x, y) for y in ys])
    for a, c in zip(nodes, nodes[1:]):
        for (x0, y0) in a:
            for (x1, y1) in c:
                b += f'<line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y1}" stroke="{BLUE}" stroke-width=".7" opacity="{random.uniform(.15, .6):.2f}"/>'
    for layer in nodes:
        for (x, y) in layer: b += f'<circle cx="{x}" cy="{y}" r="6" fill="{BLUE}"/>'
    # determinant space: grid of many configurations, a few selected
    for i in range(9):
        for j in range(11):
            x, y = 285 + i * 19, 52 + j * 19
            sel = random.random() < 0.13
            b += (f'<rect x="{x}" y="{y}" width="13" height="13" rx="2" fill="{AMBER}" filter="url(#glow)"/>' if sel else
                  f'<rect x="{x}" y="{y}" width="13" height="13" rx="2" fill="none" stroke="{INK}" stroke-width="1" opacity=".3"/>')
    b += f'<path d="M248 150 C262 150 268 150 280 150" stroke="{AMBER}" stroke-width="2" fill="none" marker-end=""/>'
    return svg(480, 300, ("#0e2a22", "#06120e"), b)

# ---------------- banner 1200 x 260 ----------------
def bridge():
    b = ""
    # molecule: H2-like with diffuse Rydberg cloud
    b += f'<circle cx="170" cy="125" r="95" fill="url(#cloud)"/>'
    for x in (145, 195): b += f'<circle cx="{x}" cy="125" r="12" fill="{INK}"/>'
    b += f'<line x1="145" y1="125" x2="195" y2="125" stroke="{INK}" stroke-width="4"/>'
    # cluster: ion + ligands
    cx, cy = 600, 125
    for (dx, dy) in [(52, 0), (-52, 0), (0, 52), (0, -52), (32, 26), (-32, -26)]:
        b += f'<line x1="{cx}" y1="{cy}" x2="{cx + dx}" y2="{cy + dy}" stroke="{INK}" stroke-width="1.2" opacity=".5"/>'
        b += f'<circle cx="{cx + dx}" cy="{cy + dy}" r="10" fill="{AMBER}"/>'
    b += f'<circle cx="{cx}" cy="{cy}" r="16" fill="{TEAL}" filter="url(#glow)"/>'
    # solid: lattice with one embedded site
    b += lattice(1030, 125, 3, 30, r=5)
    b += f'<circle cx="1030" cy="125" r="60" fill="url(#halo)"/><circle cx="1030" cy="125" r="9" fill="{TEAL}" filter="url(#glow)"/>'
    # arrows and labels
    for x0, x1 in [(280, 500), (700, 920)]:
        b += f'<path d="M{x0} 125 H{x1}" stroke="{INK}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 6"/>'
    for x, t, s in [(170, "molecules", "configuration interaction, neural-network CI"), (600, "clusters", "multiplets, ligand fields, impurity models"), (1030, "solids", "DMFT and its extensions, adatom lattices")]:
        b += f'<text x="{x}" y="222" text-anchor="middle" fill="{INK}" font-size="20" font-weight="600">{t}</text>'
        b += f'<text x="{x}" y="246" text-anchor="middle" fill="{INK}" opacity=".65" font-size="14">{s}</text>'
    return svg(1200, 260, ("#122238", "#070d17"), b)

for name, f in [("dmft", dmft), ("cdmft", cdmft), ("ci", ci), ("nnci", nnci), ("bridge", bridge)]:
    open(f"assets/research/{name}.svg", "w").write(f())
    print("wrote", name)

# ---------------- positions banner 1200 x 300: a new atom finds its empty site ----------------
def positions():
    b, d = "", 38
    cx, cy = 760, 150
    hole = (1, 0)
    for i in range(-9, 12):
        for j in range(-4, 5):
            if (i, j) == hole: continue
            x, y = cx + i * d, cy + j * d
            dist = math.hypot((i - hole[0]) / 9, j / 4.5)
            b += f'<circle cx="{x}" cy="{y}" r="5" fill="{INK}" opacity="{max(.12, .85 - .6 * dist):.2f}"/>'
    hx, hy = cx + hole[0] * d, cy + hole[1] * d
    b += f'<circle cx="{hx}" cy="{hy}" r="70" fill="url(#halo)"/>'
    b += f'<circle cx="{hx}" cy="{hy}" r="9" fill="none" stroke="{TEAL}" stroke-width="2" stroke-dasharray="3 3"/>'
    # trajectory of the arriving atom
    b += f'<path d="M120 250 C 320 260, 520 60, {hx - 14} {hy - 6}" fill="none" stroke="{AMBER}" stroke-width="2" stroke-dasharray="2 7" opacity=".9"/>'
    # the atom sits on the curve, at Bezier parameter t = 0.86
    t, P = 0.86, [(120, 250), (320, 260), (520, 60), (hx - 14, hy - 6)]
    ax = sum(c * (1 - t) ** (3 - k) * t ** k * p[0] for k, (c, p) in enumerate(zip((1, 3, 3, 1), P)))
    ay = sum(c * (1 - t) ** (3 - k) * t ** k * p[1] for k, (c, p) in enumerate(zip((1, 3, 3, 1), P)))
    b += f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="10" fill="{AMBER}" filter="url(#glow)"/>'
    return svg(1200, 300, ("#14263f", "#070d17"), b)

open("assets/research/positions.svg", "w").write(positions())
print("wrote positions")

# ---------------- software banner 1200 x 300: sparse Hamiltonian -> Lanczos -> spectrum ----------------
def software():
    random.seed(11)
    b = ""
    # sparse Hamiltonian matrix with block structure (conserved quantum numbers)
    n, s, x0, y0 = 28, 7, 90, 52
    blocks = [(0, 6), (6, 15), (15, 24), (24, 28)]
    b += f'<rect x="{x0 - 6}" y="{y0 - 6}" width="{n * s + 12}" height="{n * s + 12}" rx="4" fill="none" stroke="{INK}" stroke-opacity=".25"/>'
    for (a, e) in blocks:
        b += f'<rect x="{x0 + a * s}" y="{y0 + a * s}" width="{(e - a) * s}" height="{(e - a) * s}" fill="{TEAL}" fill-opacity=".07"/>'
        for i in range(a, e):
            for j in range(a, e):
                if i == j or random.random() < 0.22:
                    b += f'<rect x="{x0 + j * s + 1}" y="{y0 + i * s + 1}" width="{s - 2}" height="{s - 2}" fill="{TEAL if i == j else BLUE}" opacity="{1 if i == j else .7}"/>'
    # arrow
    for xa in (330, 640):
        b += f'<path d="M{xa} 150 H{xa + 70}" stroke="{INK}" stroke-opacity=".4" stroke-width="2" stroke-dasharray="5 5"/><path d="M{xa + 70} 144 l9 6 l-9 6" fill="{INK}" fill-opacity=".4"/>'
    # tridiagonal Lanczos matrix
    m, t, x1, y1 = 10, 17, 450, 66
    for i in range(m):
        for j in range(m):
            if abs(i - j) <= 1:
                b += f'<rect x="{x1 + j * t + 1}" y="{y1 + i * t + 1}" width="{t - 3}" height="{t - 3}" rx="2" fill="{AMBER if i == j else BLUE}" opacity="{.95 if i == j else .7}"/>'
    # spectral function: sum of Lorentzians
    peaks = [(-2.2, .25, .5), (-0.9, .12, .9), (0.0, .08, 1.6), (1.1, .15, .8), (2.4, .3, .45)]
    pts = []
    for k in range(301):
        w = -3.5 + 7 * k / 300
        a = sum(h * g * g / ((w - e) ** 2 + g * g) for e, g, h in peaks)
        pts.append((760 + (w + 3.5) / 7 * 360, 235 - a * 95))
    b += f'<path d="M{pts[0][0]:.1f},235 ' + " ".join(f"L{px:.1f},{py:.1f}" for px, py in pts) + f' L{pts[-1][0]:.1f},235 Z" fill="{AMBER}" fill-opacity=".25"/>'
    b += '<path d="M' + " L".join(f"{px:.1f},{py:.1f}" for px, py in pts) + f'" fill="none" stroke="{AMBER}" stroke-width="2.4" filter="url(#glow)"/>'
    b += f'<line x1="760" y1="235" x2="1120" y2="235" stroke="{INK}" stroke-opacity=".3"/>'
    for x, tx in [(188, "sparse Hamiltonian"), (535, "Lanczos"), (940, "spectral function")]:
        b += f'<text x="{x}" y="285" text-anchor="middle" fill="{INK}" opacity=".7" font-size="16">{tx}</text>'
    return svg(1200, 300, ("#1b1530", "#0a0812"), b)

open("assets/research/software.svg", "w").write(software())
print("wrote software")

# ---------------- contact banner 1200 x 300: two fermion lines exchange a photon ----------------
def contact():
    b = ""
    def fermion(xa, ya, xb, yb):
        mx, my = (xa + xb) / 2, (ya + yb) / 2
        ang = math.degrees(math.atan2(yb - ya, xb - xa))
        return (f'<line x1="{xa}" y1="{ya}" x2="{xb}" y2="{yb}" stroke="{BLUE}" stroke-width="3"/>'
                f'<path d="M-7 -6 L7 0 L-7 6 Z" fill="{BLUE}" transform="translate({mx:.1f} {my:.1f}) rotate({ang:.1f})"/>')
    v1, v2 = (420, 150), (780, 150)
    b += fermion(250, 40, *v1) + fermion(*v1, 250, 260)
    b += fermion(950, 40, *v2) + fermion(*v2, 950, 260)
    b += f'<path d="{wavy(v1[0], v1[1], v2[0], v2[1], amp=9, wl=26)}" fill="none" stroke="{AMBER}" stroke-width="3" filter="url(#glow)"/>'
    for (x, y) in (v1, v2):
        b += f'<circle cx="{x}" cy="{y}" r="7" fill="{INK}"/>'
    return svg(1200, 300, ("#132b2a", "#071211"), b)

open("assets/research/contact.svg", "w").write(contact())
print("wrote contact")

# ---------------- adatom lattices tile 480 x 300: a triangular adatom superlattice on a surface ----------------
def adatoms():
    b = ""
    tilt = 0.55                                # vertical squeeze: a surface seen at an angle
    def P(x, y): return 240 + x, 170 + y * tilt
    a = 14                                     # substrate lattice constant
    for i in range(-26, 27):
        for j in range(-26, 27):
            x, y = i * a + (j % 2) * a / 2, j * a * math.sqrt(3) / 2
            X, Y = P(x, y)
            if -10 < X < 490 and 10 < Y < 295:
                b += f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="1.8" fill="{INK}" opacity="{0.12 + 0.3 * (Y - 10) / 285:.2f}"/>'
    L = 6 * a                                  # adatom superlattice constant
    sites = []
    for i in range(-8, 9):
        for j in range(-8, 9):
            x, y = i * L + (j % 2) * L / 2, j * L * math.sqrt(3) / 2
            X, Y = P(x, y)
            if -30 < X < 510 and 0 < Y < 310: sites.append((x, y))
    S = set((round(x, 3), round(y, 3)) for x, y in sites)
    for (x, y) in sites:                       # nearest-neighbour hopping
        for dx, dy in [(L, 0), (L / 2, L * math.sqrt(3) / 2), (-L / 2, L * math.sqrt(3) / 2)]:
            if (round(x + dx, 3), round(y + dy, 3)) in S:
                (X1, Y1), (X2, Y2) = P(x, y), P(x + dx, y + dy)
                b += f'<line x1="{X1:.1f}" y1="{Y1:.1f}" x2="{X2:.1f}" y2="{Y2:.1f}" stroke="{TEAL}" stroke-width="1.4" opacity="{max(.1, min(.5, Y1 / 500)):.2f}"/>'
    for (x, y) in sorted(sites, key=lambda t: t[1]):
        X, Y = P(x, y)
        r = 4.5 + 3 * (Y + 10) / 310
        op = max(0.25, min(1, 0.25 + Y / 260))
        b += f'<circle cx="{X:.1f}" cy="{Y - r * 0.7:.1f}" r="{r:.1f}" fill="{AMBER}" opacity="{op:.2f}" filter="url(#glow)"/>'
    return svg(480, 300, ("#2b1d10", "#0f0905"), b)

open("assets/research/adatoms.svg", "w").write(adatoms())
print("wrote adatoms")
