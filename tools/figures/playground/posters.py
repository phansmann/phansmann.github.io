"""Posters of the Playground sections (400 x 600 SVG, the style of assets/posters/).
Run from the website root: python3 tools/figures/playground/posters.py   (standard library only)
Writes assets/posters/playground-{atoms,molecules,lattices}.svg.

Atoms:     a d_xy orbital (lobes coloured by the sign of the wave function) above the hydrogen
           levels E_n = -Ry/n^2, n = 1..8, drawn to scale.
Molecules: H2 with the bonding charge cloud above the Morse potential of H2
           (D_e = 4.75 eV, r_e = 0.741 Angstrom, a = 1.94 / Angstrom).
Lattices:  a square lattice with nearest-neighbour bonds above its tight-binding band
           e(k) = -2t (cos kx + cos ky) along Gamma-X-M-Gamma.
"""
import math

TEAL, AMBER, BLUE, INK = "#4fd1c5", "#f4a261", "#7dd3fc", "#e8eef3"


def poster(bg, defs, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">\n'
            '<defs>'
            f'<linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="{bg[0]}"/>'
            f'<stop offset=".6" stop-color="{bg[1]}"/><stop offset="1" stop-color="{bg[2]}"/></linearGradient>'
            '<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/>'
            '<feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
            f'{defs}</defs>\n'
            '<rect width="400" height="600" fill="url(#bg)"/>\n'
            f'{body}\n</svg>\n')


def sphere_grad(gid, light, mid, dark):
    return (f'<radialGradient id="{gid}" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="{light}"/>'
            f'<stop offset=".5" stop-color="{mid}"/><stop offset="1" stop-color="{dark}"/></radialGradient>')


def cloud_grad(gid, color, op=0.55):
    return (f'<radialGradient id="{gid}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="{color}" stop-opacity="{op}"/>'
            f'<stop offset="1" stop-color="{color}" stop-opacity="0"/></radialGradient>')


def path(points):
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in points)


# ---------------- atoms ----------------
def atoms():
    cx, cy = 200, 190
    defs = cloud_grad("pos", BLUE, 0.7) + cloud_grad("neg", AMBER, 0.7) + sphere_grad("nuc", "#ffffff", "#c9d6ff", "#5b6aa8")
    body = []
    # d_xy: lobes along the diagonals, sign (+ - + -) going round
    for k, grad in enumerate(("pos", "neg", "pos", "neg")):
        ang = 45 + 90 * k
        r = 58
        x = cx + r * math.cos(math.radians(ang))
        y = cy - r * math.sin(math.radians(ang))
        body.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="58" ry="30" fill="url(#{grad})" '
                    f'transform="rotate({-ang} {x:.1f} {y:.1f})"/>')
    # nodal planes (x and y axes)
    body.append(f'<g stroke="{INK}" stroke-opacity=".18" stroke-width="1" stroke-dasharray="3 5">'
                f'<line x1="{cx - 125}" y1="{cy}" x2="{cx + 125}" y2="{cy}"/>'
                f'<line x1="{cx}" y1="{cy - 125}" x2="{cx}" y2="{cy + 125}"/></g>')
    body.append(f'<circle cx="{cx}" cy="{cy}" r="7" fill="url(#nuc)" filter="url(#glow)"/>')
    # hydrogen levels E_n = -1/n^2 (to scale): n = 1 at y0, continuum at y1
    y0, y1, xl, xr = 425, 335, 110, 290
    lev = []
    for n in range(1, 9):
        y = y1 + (y0 - y1) * (1.0 / n**2)
        op = 0.95 if n <= 3 else max(0.25, 0.95 - 0.12 * (n - 3))
        col = INK if n == 1 else BLUE
        lev.append(f'<line x1="{xl}" y1="{y:.1f}" x2="{xr}" y2="{y:.1f}" stroke="{col}" stroke-opacity="{op:.2f}" stroke-width="2"/>')
    lev.append(f'<line x1="{xl}" y1="{y1}" x2="{xr}" y2="{y1}" stroke="{INK}" stroke-opacity=".25" stroke-width="1" stroke-dasharray="4 4"/>')
    # Lyman alpha and Balmer alpha transitions
    for (na, nb, x) in ((2, 1, 150), (3, 2, 235)):
        ya = y1 + (y0 - y1) / na**2
        yb = y1 + (y0 - y1) / nb**2
        lev.append(f'<line x1="{x}" y1="{ya:.1f}" x2="{x}" y2="{yb - 5:.1f}" stroke="{AMBER}" stroke-width="1.6" stroke-opacity=".9"/>'
                   f'<path d="M{x - 4},{yb - 9:.1f} L{x},{yb - 2:.1f} L{x + 4},{yb - 9:.1f}" fill="none" stroke="{AMBER}" stroke-width="1.6"/>')
    body.append("".join(lev))
    return poster(("#24205a", "#110f2e", "#04030b"), defs, "\n".join(body))


# ---------------- molecules ----------------
def molecules():
    cx, cy, half = 200, 190, 52
    defs = (cloud_grad("bond", BLUE, 0.55) + cloud_grad("atom", BLUE, 0.45)
            + sphere_grad("h", "#ffffff", "#ffd2b0", AMBER))
    body = []
    # bonding orbital: two atomic clouds plus the bond charge between them
    body.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{half + 70}" ry="62" fill="url(#bond)"/>')
    for s in (-1, 1):
        body.append(f'<circle cx="{cx + s * half}" cy="{cy}" r="62" fill="url(#atom)"/>')
    body.append(f'<line x1="{cx - half}" y1="{cy}" x2="{cx + half}" y2="{cy}" stroke="{INK}" stroke-opacity=".35" stroke-width="1.4"/>')
    for s in (-1, 1):
        body.append(f'<circle cx="{cx + s * half}" cy="{cy}" r="17" fill="url(#h)"/>')
    # Morse potential of H2, r from 0.45 to 3.2 Angstrom, E from -4.75 to +1.5 eV
    De, re, a = 4.75, 0.741, 1.94
    x0, x1, ytop, ybot = 85, 330, 315, 430

    def X(r):
        return x0 + (r - 0.45) / (3.2 - 0.45) * (x1 - x0)

    def Y(E):
        return ytop + (1.5 - E) / (1.5 + De) * (ybot - ytop)

    pts = []
    r = 0.45
    while r <= 3.2:
        E = De * (1 - math.exp(-a * (r - re)))**2 - De
        if E <= 1.5:
            pts.append((X(r), Y(E)))
        r += 0.01
    body.append(f'<line x1="{x0}" y1="{Y(0):.1f}" x2="{x1}" y2="{Y(0):.1f}" stroke="{INK}" stroke-opacity=".25" stroke-width="1" stroke-dasharray="4 4"/>')
    body.append(f'<path d="{path(pts)}" fill="none" stroke="{INK}" stroke-width="2.2" stroke-opacity=".95" filter="url(#glow)"/>')
    # the equilibrium bond length, marked on the curve
    body.append(f'<circle cx="{X(re):.1f}" cy="{Y(-De):.1f}" r="4.5" fill="{AMBER}"/>')
    return poster(("#4a1030", "#230818", "#080206"), defs, "\n".join(body))


# ---------------- lattices ----------------
def lattices():
    cx, cy, d, n = 200, 185, 38, 3
    defs = sphere_grad("site", "#ffffff", BLUE, "#1d4f73")
    body = []
    bonds, sites = [], []
    for i in range(-n, n + 1):
        for j in range(-n, n + 1):
            dist = math.hypot(i, j) / (n + 0.6)
            op = max(0.08, 1 - dist**1.6)
            x, y = cx + i * d, cy + j * d
            if i < n:
                bonds.append(f'<line x1="{x}" y1="{y}" x2="{x + d}" y2="{y}" stroke="{TEAL}" stroke-width="2" stroke-opacity="{0.7 * op:.2f}"/>')
            if j < n:
                bonds.append(f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y + d}" stroke="{TEAL}" stroke-width="2" stroke-opacity="{0.7 * op:.2f}"/>')
            sites.append(f'<circle cx="{x}" cy="{y}" r="8" fill="url(#site)" opacity="{op:.2f}"/>')
    body += bonds + sites
    # tight-binding band along Gamma-X-M-Gamma, e = -2t(cos kx + cos ky), t = 1
    x0, x1, ytop, ybot = 85, 315, 320, 430
    seg = [(0, 0, math.pi, 0), (math.pi, 0, math.pi, math.pi), (math.pi, math.pi, 0, 0)]
    lens = [math.pi, math.pi, math.pi * math.sqrt(2)]
    total = sum(lens)
    pts, s0 = [], 0.0
    for (ax, ay, bx, by), L in zip(seg, lens):
        for k in range(101):
            u = k / 100
            kx, ky = ax + u * (bx - ax), ay + u * (by - ay)
            e = -2 * (math.cos(kx) + math.cos(ky))
            pts.append((x0 + (s0 + u * L) / total * (x1 - x0), ytop + (4 - e) / 8 * (ybot - ytop)))
        s0 += L
    ticks = []
    s0 = 0.0
    for L in [0] + lens:
        s0 += L
        x = x0 + s0 / total * (x1 - x0)
        ticks.append(f'<line x1="{x:.1f}" y1="{ytop}" x2="{x:.1f}" y2="{ybot}" stroke="{INK}" stroke-opacity=".18" stroke-width="1"/>')
    ef = ytop + 0.5 * (ybot - ytop)        # half filling: E_F = 0
    body += ticks
    body.append(f'<line x1="{x0}" y1="{ef}" x2="{x1}" y2="{ef}" stroke="{AMBER}" stroke-opacity=".7" stroke-width="1.2" stroke-dasharray="4 4"/>')
    body.append(f'<path d="{path(pts)}" fill="none" stroke="{INK}" stroke-width="2.2" filter="url(#glow)"/>')
    return poster(("#0f2f52", "#0a1a2e", "#03070d"), defs, "\n".join(body))


for name, f in (("atoms", atoms), ("molecules", molecules), ("lattices", lattices)):
    with open(f"assets/posters/playground-{name}.svg", "w") as fh:
        fh.write(f())
    print(f"assets/posters/playground-{name}.svg")
