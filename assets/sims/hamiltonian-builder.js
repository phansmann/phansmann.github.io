// Hamiltonian builder (Playground): tight-binding models on simple lattices with live band structure,
// density of states and Fermi surface.
//
// Convention: H = sum_{ij sigma} t_ij c+_{i sigma} c_{j sigma}, so t < 0 puts the bottom of an s band at Gamma.
//
// A model is a plain data object (makeModel builds it, every solver and view only reads it):
//   { lattice, dim,
//     a: [a1, a2, a3]            Cartesian lattice vectors (for dim < 3 the extra vectors are placeholders),
//     b: [b1, b2, b3]            reciprocal vectors, a_i . b_j = 2 pi delta_ij,
//     sites: [{ name, pos, orbitals: [{ name, l, onsite }] }],
//     norb,                      number of orbitals per cell (orbital index runs over sites, then orbitals),
//     hoppings: [{ i, j, R: [n1, n2, n3], t, shell, d }],
//     interactions: [] }         reserved for density-density, Kanamori and Coulomb operators.
// A hopping multiplies c+_{i,0} c_{j,R}. The list holds both directions of every bond, so H(k) is
// Hermitian by construction: H_ij(k) = eps_i delta_ij + sum_R t_ij(R) exp(i k.R) (periodic gauge).
// Multi-orbital Slater-Koster tables plug into skElement, interactions into model.interactions.
window.Sims = window.Sims || {};
(function () {
  'use strict';
  const NAME = 'hamiltonian-builder';
  const PI = Math.PI, TAU = 2 * PI, S3 = Math.sqrt(3);

  /* ---------------- vectors ---------------- */
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const scl = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const norm = a => Math.sqrt(dot(a, a));
  const latVec = (a, n) => [0, 1, 2].map(c => n[0] * a[0][c] + n[1] * a[1][c] + n[2] * a[2][c]);
  function reciprocal(a) {
    const v = dot(a[0], cross(a[1], a[2]));
    return [scl(cross(a[1], a[2]), TAU / v), scl(cross(a[2], a[0]), TAU / v), scl(cross(a[0], a[1]), TAU / v)];
  }

  /* ---------------- lattice catalogue ---------------- */
  // Cubic lattices use the conventional constant a = 1, so the points are in the usual units of 2 pi / a.
  // path: high-symmetry points separated by spaces, '|' marks a jump.
  const LAT = {
    chain: { label: 'Chain', dim: 1, a: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], sites: [['A', [0, 0, 0]]],
      pts: { 'Γ': [0, 0, 0], X: [PI, 0, 0] }, path: 'Γ X' },
    square: { label: 'Square', dim: 2, a: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], sites: [['A', [0, 0, 0]]],
      pts: { 'Γ': [0, 0, 0], X: [PI, 0, 0], M: [PI, PI, 0] }, path: 'Γ X M Γ' },
    triangular: { label: 'Triangular', dim: 2, a: [[1, 0, 0], [0.5, S3 / 2, 0], [0, 0, 1]], sites: [['A', [0, 0, 0]]],
      pts: { 'Γ': [0, 0, 0], M: [PI, PI / S3, 0], K: [4 * PI / 3, 0, 0] }, path: 'Γ M K Γ' },
    honeycomb: { label: 'Honeycomb', dim: 2, a: [[1.5, S3 / 2, 0], [1.5, -S3 / 2, 0], [0, 0, 1]],
      sites: [['A', [0, 0, 0]], ['B', [1, 0, 0]]],
      pts: { 'Γ': [0, 0, 0], M: [PI / 3, PI / S3, 0], K: [2 * PI / 3, 2 * PI / (3 * S3), 0] }, path: 'Γ M K Γ' },
    kagome: { label: 'Kagome', dim: 2, a: [[2, 0, 0], [1, S3, 0], [0, 0, 1]],
      sites: [['A', [0, 0, 0]], ['B', [1, 0, 0]], ['C', [0.5, S3 / 2, 0]]],
      pts: { 'Γ': [0, 0, 0], M: [PI / 2, PI / (2 * S3), 0], K: [2 * PI / 3, 0, 0] }, path: 'Γ M K Γ' },
    sc: { label: 'Simple cubic', dim: 3, a: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], sites: [['A', [0, 0, 0]]],
      pts: { 'Γ': [0, 0, 0], X: [PI, 0, 0], M: [PI, PI, 0], R: [PI, PI, PI] }, path: 'Γ X M Γ R X | M R', kzMax: 0.5 },
    bcc: { label: 'BCC', dim: 3, a: [[-0.5, 0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, -0.5]], sites: [['A', [0, 0, 0]]],
      pts: { 'Γ': [0, 0, 0], H: [TAU, 0, 0], N: [PI, PI, 0], P: [PI, PI, PI] }, path: 'Γ H N Γ P H | P N', kzMax: 0.95 },
    fcc: { label: 'FCC', dim: 3, a: [[0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]], sites: [['A', [0, 0, 0]]],
      pts: { 'Γ': [0, 0, 0], X: [TAU, 0, 0], W: [TAU, PI, 0], K: [1.5 * PI, 1.5 * PI, 0], L: [PI, PI, PI], U: [TAU, PI / 2, PI / 2] },
      path: 'Γ X W K Γ L U W L K | U X', kzMax: 1 },
  };
  const RSEARCH = 3.05;   // neighbour search radius in units of the nearest-neighbour distance

  // All bonds (si, sj, R) with 0 < |R.a + r_j - r_i| <= RSEARCH d1, grouped into shells of equal length.
  function geometry(name) {
    const L = LAT[name];
    if (L.geo) return L.geo;
    const a = L.a, b = reciprocal(a), sites = L.sites.map(s => s[1]);
    // nearest-neighbour distance first (small search), then the full search
    const scan = rmax => {
      const out = [];
      const n = [0, 1, 2].map(c => (c < L.dim ? Math.ceil(rmax * norm(b[c]) / TAU) + 1 : 0));
      for (let n1 = -n[0]; n1 <= n[0]; n1++) for (let n2 = -n[1]; n2 <= n[1]; n2++) for (let n3 = -n[2]; n3 <= n[2]; n3++) {
        const R = [n1, n2, n3], T = latVec(a, R);
        sites.forEach((ri, si) => sites.forEach((rj, sj) => {
          const v = sub(add(T, rj), ri), d = norm(v);
          if (d > 1e-9 && d <= rmax + 1e-9) out.push({ si, sj, R, v, d });
        }));
      }
      return out;
    };
    const d1 = Math.min(...scan(3).map(x => x.d));
    const bonds = scan(RSEARCH * d1).sort((x, y) => x.d - y.d);
    const shellD = [];
    for (const x of bonds) {
      if (!shellD.length || x.d - shellD[shellD.length - 1] > 1e-6 * d1) shellD.push(x.d);
      x.shell = shellD.length;
    }
    // high-symmetry path
    const tokens = L.path.split(' ');
    const path = [];
    for (let k = 0; k < tokens.length; k++) {
      if (tokens[k] === '|') { path[path.length - 1].brk = true; continue; }
      path.push({ label: tokens[k], k: L.pts[tokens[k]] });
    }
    L.geo = { name, dim: L.dim, a, b, sites, names: L.sites.map(s => s[0]), bonds, shellD, d1, path, pts: L.pts, kzMax: L.kzMax || 0 };
    return L.geo;
  }

  /* ---------------- Slater-Koster two-centre integrals ---------------- */
  // Matrix element between orbitals o1 (at the origin) and o2 (at distance d along the direction cosines lmn).
  // V holds the two-centre integrals at that distance. Only ss is needed now; sp, pp, sd, pd, dd go here.
  const SK = { 'ss': (lmn, V) => V.sss };
  function skElement(o1, o2, lmn, V) {
    const f = SK[o1.name + o2.name];
    if (!f) throw new Error('Slater-Koster entry ' + o1.name + o2.name + ' not implemented');
    return f(lmn, V);
  }

  // P: { mode: 'shell' | 'sk', t: [t1, t2, t3], V1, rc, eta, delta }
  function makeModel(name, P) {
    const g = geometry(name), ns = g.sites.length;
    const sites = g.sites.map((pos, s) => ({ name: g.names[s], pos,
      orbitals: [{ name: 's', l: 0, onsite: ns > 1 ? (s === 0 ? P.delta / 2 : -P.delta / 2) : 0 }] }));
    const first = [];   // index of the first orbital of each site
    let norb = 0;
    for (const s of sites) { first.push(norb); norb += s.orbitals.length; }
    const hoppings = [];
    for (const x of g.bonds) {
      const S1 = sites[x.si], S2 = sites[x.sj];
      for (let p = 0; p < S1.orbitals.length; p++) for (let q = 0; q < S2.orbitals.length; q++) {
        let t = 0;
        if (P.mode === 'shell') { if (x.shell <= 3) t = P.t[x.shell - 1]; }
        else if (x.d <= P.rc * g.d1 + 1e-9) {
          const V = { sss: P.V1 * Math.pow(g.d1 / x.d, P.eta) };
          t = skElement(S1.orbitals[p], S2.orbitals[q], scl(x.v, 1 / x.d), V);
        }
        if (t !== 0) hoppings.push({ i: first[x.si] + p, j: first[x.sj] + q, R: x.R, t, shell: x.shell, d: x.d });
      }
    }
    return { lattice: name, dim: g.dim, a: g.a, b: g.b, sites, norb, hoppings, interactions: [] };
  }

  /* ---------------- the Hamiltonian as LaTeX ---------------- */
  // Real-space form and Bloch form of the current model, generated from its hopping list.
  // The Bloch form uses the bond vectors delta = R + r_j - r_i, i.e. the basis exp(ik.(R + r_alpha)). Its
  // matrix is unitarily equivalent to the periodic-gauge matrix of blochKernel, with the same eigenvalues.
  // Lattice coordinates are multiples of 1/2 and sqrt(3)/2, so the coefficients print exactly.
  function sqrtTeX(r2) {         // sqrt of a positive rational, such as (d_s / d_1)^2
    const rt = n => {            // sqrt(n) as k sqrt(m) with m square-free
      let k = 1, m = n;
      for (let f = 2; f * f <= m; f++) while (m % (f * f) === 0) { m /= f * f; k *= f; }
      return m === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${m}}`;
    };
    for (let q = 1; q <= 12; q++) {
      const p = Math.round(r2 * q);
      if (Math.abs(r2 * q - p) < 1e-6) return q === 1 ? rt(p) : `\\tfrac{${rt(p)}}{${rt(q)}}`;
    }
    return Math.sqrt(r2).toFixed(3);
  }
  const KS = ['k_x', 'k_y', 'k_z'];
  // k.v as { num, half, n, bare }: the product is num/2 if half, else num. num has integer or
  // integer-times-sqrt3 coefficients, n terms. bare: a single term without a coefficient.
  function kdotTeX(v, dim) {
    const comps = [];
    for (let c = 0; c < dim; c++) if (Math.abs(v[c]) > 1e-9) comps.push([c, v[c]]);
    const form = x => {          // x = p/2 or q sqrt3/2 with integer p or q
      const p = Math.round(2 * x), q = Math.round(2 * x / S3);
      return Math.abs(2 * x - p) < 1e-9 ? { k: p, r: '' } : Math.abs(2 * x / S3 - q) < 1e-9 ? { k: q, r: '\\sqrt3' } : null;
    };
    const fs = comps.map(([, x]) => form(x));
    const ok = fs.every(f => f), half = ok && fs.some(f => f.k % 2);
    let num = '';
    comps.forEach(([c, x], m) => {
      let co;
      if (!ok) co = Math.abs(x).toFixed(3);
      else { const k = Math.abs(half ? fs[m].k : fs[m].k / 2); co = (k === 1 && fs[m].r ? '' : k === 1 ? '' : String(k)) + fs[m].r; }
      num += (x < 0 ? '-' : m ? '+' : '') + co + KS[c];
    });
    return { num, half, n: comps.length, single: comps.length === 1 && !half };
  }
  const flipPos = v => (v.find(x => Math.abs(x) > 1e-9) < 0 ? scl(v, -1) : v);
  function cosTeX(v, dim) {       // cos is even: flip v so that the first coefficient is positive
    const k = kdotTeX(flipPos(v), dim);
    return k.half ? `\\cos\\frac{${k.num}}{2}` : k.single ? `\\cos ${k.num}` : `\\cos(${k.num})`;
  }
  function expTeX(v, dim) {
    const f = flipPos(v), sg = f === v ? '' : '-', k = kdotTeX(f, dim);
    if (k.half) return `e^{${sg}i${k.n > 1 ? '(' + k.num + ')' : k.num}/2}`;
    if (k.single) { const [, co, kc] = k.num.match(/^(.*)(k_.)$/); return `e^{${sg}${co}i${kc}}`; }
    return `e^{${sg}i(${k.num})}`;
  }
  // Canonical order of the bond vectors in a sum: fewer components first, then by axes, then + before -.
  function bondKey(v, dim) {
    const f = flipPos(v), axes = [], neg = [];
    for (let c = 0; c < dim; c++) if (Math.abs(f[c]) > 1e-9) { axes.push(c); if (f[c] < 0) neg.push(c); }
    return [axes.length, ...axes, 9, neg.length, ...neg, 9, ...f.map(x => -Math.abs(x))];
  }
  const cmpKey = (a, b) => { for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a[i] - b[i]; return a.length - b.length; };

  // One matrix element as a list of groups { head, atoms, close }, one group per shell.
  function entryGroups(list, dim, sym) {
    const byShell = new Map();
    for (const x of list) { if (!byShell.has(x.shell)) byShell.set(x.shell, []); byShell.get(x.shell).push(x.v); }
    const groups = [];
    for (const s of [...byShell.keys()].sort((a, b) => a - b)) {
      const vs = byShell.get(s).sort((a, b) => cmpKey(bondKey(a, dim), bondKey(b, dim))), used = new Array(vs.length).fill(false), cos = [], exps = [];
      vs.forEach((v, a) => {
        if (used[a]) return;
        used[a] = true;
        const b = vs.findIndex((w, c) => !used[c] && norm(add(v, w)) < 1e-9);
        if (b >= 0) { used[b] = true; cos.push(cosTeX(v, dim)); } else exps.push(expTeX(v, dim));
      });
      const c = sym(s), [L, Rb] = cos.some(x => x.includes('\\frac')) ? ['\\Bigl[', '\\Bigr]'] : ['\\bigl[', '\\bigr]'];
      if (!exps.length) groups.push(cos.length === 1 ? { head: `2${c}`, atoms: cos, close: '' } : { head: `2${c}${L}`, atoms: cos, close: Rb });
      else {
        const atoms = [...exps, ...cos.map(x => '2' + x)];
        groups.push(atoms.length === 1 ? { head: c + '\\,', atoms, close: '' } : { head: `${c}${L}`, atoms, close: Rb });
      }
    }
    return groups;
  }
  // Join groups with a line break after every `per` terms. Continuation lines start with the operator.
  function joinGroups(groups, per) {
    let out = '', cnt = 0;
    groups.forEach((g, gi) => {
      if (gi) { if (cnt && cnt + g.atoms.length > per) { out += ' \\\\ &\\quad '; cnt = 0; } out += ' + '; }
      out += g.head;
      g.atoms.forEach((a, ai) => {
        if (ai) { if (cnt >= per) { out += ' \\\\ &\\qquad '; cnt = 0; } out += ' + '; }
        out += a; cnt++;
      });
      out += g.close;
    });
    return out;
  }
  // P as for makeModel. Returns { real, bloch, defs } (defs may be '') and a plain-text note.
  function hamiltonianTeX(M, P) {
    const g = geometry(M.lattice), ns = M.sites.length, dim = M.dim, names = M.sites.map(s => s.name);
    const shells = [...new Set(M.hoppings.map(h => h.shell))].sort((a, b) => a - b);
    const onsite = ns > 1 && P.delta !== 0;
    const hop = '\\bigl(c^\\dagger_{i\\sigma} c^{\\vphantom\\dagger}_{j\\sigma} + \\text{h.c.}\\bigr)';
    // real space
    const terms = !shells.length ? [] : P.mode === 'shell'
      ? [shells.length === 1 ? `t_{${shells[0]}} \\sum_{\\langle ij\\rangle_{${shells[0]}},\\,\\sigma} ${hop}`
        : `\\sum_{s ${shells.every((x, n) => x === n + 1) ? '= 1}^{' + shells.length : '\\in \\{' + shells.join(', ') + '\\}}'}} t_s \\sum_{\\langle ij\\rangle_s,\\,\\sigma} ${hop}`]
      : [`\\sum_{\\langle ij\\rangle,\\, d_{ij} \\le r_c} \\, \\sum_\\sigma t(d_{ij})\\, ${hop}`];
    if (onsite) terms.push('\\sum_{i\\sigma} \\varepsilon_i\\, n_{i\\sigma}');
    const real = 'H = ' + (terms.join(' + ') || '0');
    // Bloch form: one entry per pair alpha <= beta
    const per = dim === 3 ? 3 : 4, sym = s => `t_{${s}}`;
    const lists = {};
    for (const h of M.hoppings) {
      if (h.i > h.j) continue;
      const v = sub(add(latVec(M.a, h.R), M.sites[h.j].pos), M.sites[h.i].pos);
      (lists[h.i + ',' + h.j] = lists[h.i + ',' + h.j] || []).push({ shell: h.shell, v });
    }
    const defs = [];
    let bloch;
    if (ns === 1) {
      const gr = entryGroups(lists['0,0'] || [], dim, sym);
      bloch = '\\begin{aligned} \\varepsilon(\\mathbf k) &= ' + (gr.length ? joinGroups(gr, per) : '0') + ' \\end{aligned}';
    } else {
      const hname = (a, b) => `h_{${names[a]}${names[b]}}`, cell = [], diag = [];
      for (let a = 0; a < ns; a++) {
        const row = [];
        for (let b = 0; b < ns; b++) {
          const lo = Math.min(a, b), hi = Math.max(a, b), gr = entryGroups(lists[lo + ',' + hi] || [], dim, sym);
          if (a === b) {
            const parts = [];
            if (onsite) parts.push(`\\varepsilon_${names[a]}`);
            if (gr.length) parts.push(hname(a, a));
            row.push(parts.join(' + ') || '0');
            if (gr.length) {
              const rhs = joinGroups(gr, per), same = diag.find(d => d.rhs === rhs);
              if (same) same.lhs.push(hname(a, a)); else diag.push({ lhs: [hname(a, a)], rhs });
            }
          } else {
            row.push(gr.length ? hname(lo, hi) + (a > b ? '^*' : '') : '0');
            if (gr.length && a < b) defs.push(`${hname(a, b)}(\\mathbf k) &= ${joinGroups(gr, per)}`);
          }
        }
        cell.push(row.join(' & '));
      }
      bloch = 'H(\\mathbf k) = \\begin{pmatrix} ' + cell.join(' \\\\ ') + ' \\end{pmatrix}';
      // diagonal entries first (equal ones on one line), then the rest in the order of the matrix
      defs.unshift(...diag.map(d => `${d.lhs.map(x => x + '(\\mathbf k)').join(' = ')} &= ${d.rhs}`));
      if (onsite) defs.push(ns === 2 ? '\\varepsilon_A &= -\\varepsilon_B = \\Delta/2' : '\\varepsilon_A &= \\Delta/2, \\quad \\varepsilon_B = \\varepsilon_C = -\\Delta/2');
    }
    if (P.mode === 'sk' && shells.length) {
      const ds = shells.map(s => sqrtTeX((g.shellD[s - 1] / g.d1) ** 2));
      defs.push(`t_s &= V_{ss\\sigma}(d_1)\\,(d_1/d_s)^2, \\quad d_s/d_1 = ${ds.join(',\\ ')} \\quad (s = ${shells.length > 2 ? '1, \\dots, ' + shells.length : shells.join(', ')})`);
    }
    const nn = ['honeycomb', 'kagome'].includes(M.lattice);
    const note = (P.mode === 'shell' ? '⟨ij⟩<sub>s</sub> runs over the pairs of s-th neighbours, ' : '⟨ij⟩ runs over the pairs of sites, ') +
      'each pair once. ' + (nn ? 'Lengths in units of the nearest-neighbour distance d<sub>1</sub>.' : 'Lengths in units of the lattice constant a.') +
      (ns > 1 ? ' Bloch basis with the phases exp(ik·(R + r<sub>α</sub>)) of the site positions, so the entries depend on the bond vectors.' +
        (onsite ? ' Δ = ε<sub>A</sub> - ε<sub>B</sub> is set by the on-site slider.' : '') : '');
    return { real, bloch, defs: defs.length ? '\\begin{aligned} ' + defs.join(' \\\\ ') + ' \\end{aligned}' : '', note };
  }

  /* ---------------- eigenvalues of small Hermitian matrices ---------------- */
  function eig2(Hr, Hi, ev) {
    const m = 0.5 * (Hr[0] + Hr[3]), h = 0.5 * (Hr[0] - Hr[3]);
    const r = Math.sqrt(h * h + Hr[1] * Hr[1] + Hi[1] * Hi[1]);
    ev[0] = m - r; ev[1] = m + r;
  }
  function eig3(Hr, Hi, ev) {           // trigonometric solution of the characteristic cubic
    const br = Hr[1], bi = Hi[1], cr = Hr[2], ci = Hi[2], er = Hr[5], ei = Hi[5];
    const b2 = br * br + bi * bi, c2 = cr * cr + ci * ci, e2 = er * er + ei * ei;
    const q = (Hr[0] + Hr[4] + Hr[8]) / 3, A = Hr[0] - q, D = Hr[4] - q, F = Hr[8] - q;
    const p2 = A * A + D * D + F * F + 2 * (b2 + c2 + e2);
    if (p2 < 1e-28) { ev[0] = ev[1] = ev[2] = q; return; }
    const p = Math.sqrt(p2 / 6);
    const det = A * D * F + 2 * ((br * er - bi * ei) * cr + (br * ei + bi * er) * ci) - A * e2 - D * c2 - F * b2;
    let r = det / (2 * p * p * p);
    r = r < -1 ? -1 : r > 1 ? 1 : r;
    const phi = Math.acos(r) / 3;
    const e1 = q + 2 * p * Math.cos(phi), e3 = q + 2 * p * Math.cos(phi + TAU / 3);
    ev[0] = e3; ev[1] = 3 * q - e1 - e3; ev[2] = e1;
  }
  function eigN(n) {                    // general case: real symmetric 2n embedding, cyclic Jacobi
    const M = 2 * n, A = new Float64Array(M * M), w = new Float64Array(M);
    return function (Hr, Hi, ev) {
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const r = Hr[i * n + j], c = Hi[i * n + j];
        A[i * M + j] = r; A[(i + n) * M + j + n] = r; A[i * M + j + n] = -c; A[(i + n) * M + j] = c;
      }
      for (let sweep = 0; sweep < 50; sweep++) {
        let off = 0, tot = 0;
        for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) { const x = A[i * M + j] * A[i * M + j]; tot += x; if (i !== j) off += x; }
        if (off <= 1e-28 * tot || off < 1e-300) break;
        for (let p = 0; p < M - 1; p++) for (let q = p + 1; q < M; q++) {
          const apq = A[p * M + q]; if (Math.abs(apq) < 1e-300) continue;
          const th = 0.5 * Math.atan2(2 * apq, A[q * M + q] - A[p * M + p]), c = Math.cos(th), s = Math.sin(th);
          for (let k = 0; k < M; k++) { const x = A[k * M + p], y = A[k * M + q]; A[k * M + p] = c * x - s * y; A[k * M + q] = s * x + c * y; }
          for (let k = 0; k < M; k++) { const x = A[p * M + k], y = A[q * M + k]; A[p * M + k] = c * x - s * y; A[q * M + k] = s * x + c * y; }
        }
      }
      for (let i = 0; i < M; i++) w[i] = A[i * M + i];
      w.sort();
      for (let k = 0; k < n; k++) ev[k] = 0.5 * (w[2 * k] + w[2 * k + 1]);
    };
  }

  /* ---------------- Bloch Hamiltonian along straight k lines ---------------- */
  // line(k0, dk, n, out, off) writes the sorted eigenvalues at k0 + m dk, m = 0..n-1, to out[(off + m) norb + band].
  // Phases advance by one complex multiplication per hopping and step, reseeded every 32 steps.
  function blochKernel(M) {
    const norb = M.norb, nh = M.hoppings.length;
    const hi = new Int32Array(nh), hj = new Int32Array(nh), tt = new Float64Array(nh);
    const Rx = new Float64Array(nh), Ry = new Float64Array(nh), Rz = new Float64Array(nh);
    M.hoppings.forEach((h, n) => {
      const r = latVec(M.a, h.R);
      hi[n] = h.i * norb + h.j; tt[n] = h.t; Rx[n] = r[0]; Ry[n] = r[1]; Rz[n] = r[2];
    });
    const eps = new Float64Array(norb);
    { let o = 0; for (const s of M.sites) for (const orb of s.orbitals) eps[o++] = orb.onsite; }
    const c = new Float64Array(nh), s = new Float64Array(nh), cs = new Float64Array(nh), ss = new Float64Array(nh);
    const Hr = new Float64Array(norb * norb), Hi = new Float64Array(norb * norb), ev = new Float64Array(norb);
    const solve = norb === 2 ? eig2 : norb === 3 ? eig3 : norb > 3 ? eigN(norb) : null;
    function line(k0, dk, n, out, off) {
      for (let h = 0; h < nh; h++) { const p = dk[0] * Rx[h] + dk[1] * Ry[h] + dk[2] * Rz[h]; cs[h] = Math.cos(p); ss[h] = Math.sin(p); }
      for (let m = 0; m < n; m++) {
        if ((m & 31) === 0) {
          const kx = k0[0] + m * dk[0], ky = k0[1] + m * dk[1], kz = k0[2] + m * dk[2];
          for (let h = 0; h < nh; h++) { const p = kx * Rx[h] + ky * Ry[h] + kz * Rz[h]; c[h] = Math.cos(p); s[h] = Math.sin(p); }
        }
        if (norb === 1) {
          let e = eps[0];
          for (let h = 0; h < nh; h++) {
            const x = c[h], y = s[h];
            e += tt[h] * x;
            c[h] = x * cs[h] - y * ss[h]; s[h] = y * cs[h] + x * ss[h];
          }
          out[off + m] = e;
        } else {
          Hr.fill(0); Hi.fill(0);
          for (let o = 0; o < norb; o++) Hr[o * norb + o] = eps[o];
          for (let h = 0; h < nh; h++) {
            const x = c[h], y = s[h], idx = hi[h];
            Hr[idx] += tt[h] * x; Hi[idx] += tt[h] * y;
            c[h] = x * cs[h] - y * ss[h]; s[h] = y * cs[h] + x * ss[h];
          }
          solve(Hr, Hi, ev);
          const base = (off + m) * norb;
          for (let o = 0; o < norb; o++) out[base + o] = ev[o];
        }
      }
    }
    return { norb, nh, line };
  }

  /* ---------------- solvers ---------------- */
  function pathBands(M, K, path, npts = 420) {
    const seg = [];
    let total = 0;
    for (let p = 0; p + 1 < path.length; p++) {
      if (path[p].brk) continue;
      const len = norm(sub(path[p + 1].k, path[p].k));
      seg.push({ p, len }); total += len;
    }
    const xs = [], parts = [], ticks = [];
    let x = 0, cnt = 0;
    const Ebuf = [];
    for (const sg of seg) {
      const A = path[sg.p].k, B = path[sg.p + 1].k, n = Math.max(12, Math.round(npts * sg.len / total));
      const dk = scl(sub(B, A), 1 / (n - 1)), out = new Float64Array(n * M.norb);
      K.line(A, dk, n, out, 0);
      parts.push({ from: cnt, n });
      for (let m = 0; m < n; m++) { xs.push(x + sg.len * m / (n - 1)); for (let o = 0; o < M.norb; o++) Ebuf.push(out[m * M.norb + o]); }
      cnt += n;
      const prev = ticks.length && Math.abs(ticks[ticks.length - 1].x - x) < 1e-12 ? ticks[ticks.length - 1] : null;
      if (prev) { if (prev.label !== path[sg.p].label) prev.label += '|' + path[sg.p].label; }
      else ticks.push({ x, label: path[sg.p].label });
      x += sg.len;
      ticks.push({ x, label: path[sg.p + 1].label });
    }
    const E = Float64Array.from(Ebuf), bmin = new Float64Array(M.norb).fill(Infinity), bmax = new Float64Array(M.norb).fill(-Infinity);
    for (let m = 0; m < cnt; m++) for (let o = 0; o < M.norb; o++) { const e = E[m * M.norb + o]; if (e < bmin[o]) bmin[o] = e; if (e > bmax[o]) bmax[o] = e; }
    return { xs: Float64Array.from(xs), E, parts, ticks, len: x, bmin, bmax };
  }

  // Eigenvalues on the N^dim Monkhorst-Pack grid of the reciprocal cell (shifted by half a step), sorted.
  function spectrum(M, K, N) {
    const b = M.b, dim = M.dim, norb = M.norb;
    const n2 = dim >= 2 ? N : 1, n3 = dim >= 3 ? N : 1, Nk = N * n2 * n3;
    const E = new Float64Array(Nk * norb), dk = scl(b[0], 1 / N);
    let row = 0;
    for (let i3 = 0; i3 < n3; i3++) for (let i2 = 0; i2 < n2; i2++) {
      let k0 = scl(b[0], 0.5 / N);
      if (dim >= 2) k0 = add(k0, scl(b[1], (i2 + 0.5) / N));
      if (dim >= 3) k0 = add(k0, scl(b[2], (i3 + 0.5) / N));
      K.line(k0, dk, N, E, row * N); row++;
    }
    const bmin = new Float64Array(norb).fill(Infinity), bmax = new Float64Array(norb).fill(-Infinity);
    for (let k = 0; k < Nk; k++) for (let o = 0; o < norb; o++) { const e = E[k * norb + o]; if (e < bmin[o]) bmin[o] = e; if (e > bmax[o]) bmax[o] = e; }
    E.sort();
    return { N, Nk, norb, E, bmin, bmax };
  }

  // Histogram plus Gaussian broadening. Density per spin and unit cell, integrates to the number of bands.
  function dos(spec, sigma) {
    const E = spec.E, n = E.length, lo = E[0] - 5 * sigma, hi = E[n - 1] + 5 * sigma;
    const nb = Math.min(6000, Math.max(800, Math.ceil(5 * (hi - lo) / sigma))), de = (hi - lo) / nb;
    const h = new Float64Array(nb);
    for (let k = 0; k < n; k++) { let i = Math.floor((E[k] - lo) / de); if (i >= nb) i = nb - 1; h[i] += 1; }
    const w = 1 / (spec.Nk * de), half = Math.ceil(5 * sigma / de), ker = new Float64Array(2 * half + 1);
    let ks = 0;
    for (let j = -half; j <= half; j++) { ker[j + half] = Math.exp(-0.5 * (j * de / sigma) ** 2); ks += ker[j + half]; }
    for (let j = 0; j < ker.length; j++) ker[j] /= ks;   // discrete normalisation keeps the weight exact
    const y = new Float64Array(nb);
    for (let i = 0; i < nb; i++) {
      if (!h[i]) continue;
      const v = h[i] * w;
      for (let j = -half; j <= half; j++) { const q = i + j; if (q >= 0 && q < nb) y[q] += v * ker[j + half]; }
    }
    let total = 0;
    for (let i = 0; i < nb; i++) total += y[i] * de;
    return { lo, de, nb, y, total, sigma };
  }
  const dosAt = (D, e) => { const x = (e - D.lo) / D.de - 0.5, i = Math.floor(x); if (i < 0 || i + 1 >= D.nb) return 0; return D.y[i] + (x - i) * (D.y[i + 1] - D.y[i]); };

  // Chemical potential for a fraction f of all states (per spin) occupied: midway between the last occupied
  // and the first empty level of the k grid.
  function chemicalPotential(spec, f) {
    const E = spec.E, n = E.length, c = f * n;
    if (c <= 0) return E[0];
    if (c >= n) return E[n - 1];
    const i = Math.max(0, Math.ceil(c - 1e-9) - 1), j = Math.min(n - 1, Math.floor(c + 1e-9));
    return 0.5 * (E[i] + E[j]);
  }
  function fractionBelow(spec, e) {   // fraction of grid states below e
    const E = spec.E;
    let lo = 0, hi = E.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (E[m] < e) lo = m + 1; else hi = m; }
    return lo / E.length;
  }

  /* ---------------- Brillouin zone ---------------- */
  // Cross-section of the first Brillouin zone with the plane k_z = kz (the zone itself in 2D), as a polygon.
  function bzCut(M, kz) {
    const b = M.b, dim = M.dim, Lb = 3 * Math.max(...b.slice(0, Math.max(dim, 1)).map(norm));
    let poly = [[-Lb, -Lb], [Lb, -Lb], [Lb, Lb], [-Lb, Lb]];
    const r = [2, dim >= 2 ? 2 : 0, dim >= 3 ? 2 : 0];
    for (let n1 = -r[0]; n1 <= r[0]; n1++) for (let n2 = -r[1]; n2 <= r[1]; n2++) for (let n3 = -r[2]; n3 <= r[2]; n3++) {
      if (!n1 && !n2 && !n3) continue;
      const G = add(add(scl(b[0], n1), scl(b[1], n2)), scl(b[2], n3));
      const cst = 0.5 * dot(G, G) - kz * G[2];
      if (Math.abs(G[0]) + Math.abs(G[1]) < 1e-12) { if (cst < 0) return []; continue; }
      const out = [];
      for (let k = 0; k < poly.length; k++) {
        const P = poly[k], Q = poly[(k + 1) % poly.length];
        const fp = G[0] * P[0] + G[1] * P[1] - cst, fq = G[0] * Q[0] + G[1] * Q[1] - cst;
        if (fp <= 0) out.push(P);
        if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)) { const s = fp / (fp - fq); out.push([P[0] + s * (Q[0] - P[0]), P[1] + s * (Q[1] - P[1])]); }
      }
      poly = out;
      if (poly.length < 3) return [];
    }
    return poly;
  }

  // Eigenvalues on a Cartesian grid covering the cut of the zone, for contours.
  function fsGrid(M, K, kz, n) {
    const poly = bzCut(M, kz);
    if (poly.length < 3) return { poly, empty: true };
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const [x, y] of poly) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const span = Math.max(x1 - x0, y1 - y0, 1e-9), pad = 0.01 * span;
    x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
    const h = Math.max(x1 - x0, y1 - y0) / n, nx = Math.max(2, Math.ceil((x1 - x0) / h)), ny = Math.max(2, Math.ceil((y1 - y0) / h));
    const F = new Float64Array((nx + 1) * (ny + 1) * M.norb);
    for (let iy = 0; iy <= ny; iy++) K.line([x0, y0 + iy * h, kz], [h, 0, 0], nx + 1, F, iy * (nx + 1));
    const bmin = new Float64Array(M.norb).fill(Infinity), bmax = new Float64Array(M.norb).fill(-Infinity);
    for (let k = 0; k < F.length; k++) { const o = k % M.norb; if (F[k] < bmin[o]) bmin[o] = F[k]; if (F[k] > bmax[o]) bmax[o] = F[k]; }
    return { poly, x0, y0, h, nx, ny, F, norb: M.norb, bmin, bmax, kz };
  }

  // Marching squares for band o at level mu. Calls seg(xa, ya, xb, yb) in k coordinates.
  const MS = [[], [[3, 0]], [[0, 1]], [[3, 1]], [[1, 2]], null, [[0, 2]], [[2, 3]], [[2, 3]], [[0, 2]], null, [[1, 2]], [[1, 3]], [[0, 1]], [[3, 0]], []];
  function contour(G, o, mu, seg) {
    const { nx, ny, F, norb, x0, y0, h } = G, W = nx + 1;
    const v = [0, 0, 0, 0], px = [0, 0, 0, 0], py = [0, 0, 0, 0];
    for (let iy = 0; iy < ny; iy++) for (let ix = 0; ix < nx; ix++) {
      const i0 = iy * W + ix;
      v[0] = F[i0 * norb + o] - mu; v[1] = F[(i0 + 1) * norb + o] - mu; v[2] = F[(i0 + W + 1) * norb + o] - mu; v[3] = F[(i0 + W) * norb + o] - mu;
      const code = (v[0] > 0) | ((v[1] > 0) << 1) | ((v[2] > 0) << 2) | ((v[3] > 0) << 3);
      if (code === 0 || code === 15) continue;
      const X = x0 + ix * h, Y = y0 + iy * h;
      const cut = (e, a, b) => { const s = v[a] / (v[a] - v[b]); const C = [[0, 0], [1, 0], [1, 1], [0, 1]]; px[e] = X + h * (C[a][0] + s * (C[b][0] - C[a][0])); py[e] = Y + h * (C[a][1] + s * (C[b][1] - C[a][1])); };
      cut(0, 0, 1); cut(1, 1, 2); cut(2, 2, 3); cut(3, 3, 0);
      let list = MS[code];
      if (!list) {
        const centre = 0.25 * (v[0] + v[1] + v[2] + v[3]) > 0;
        list = code === 5 ? (centre ? [[0, 1], [2, 3]] : [[3, 0], [1, 2]]) : (centre ? [[3, 0], [1, 2]] : [[0, 1], [2, 3]]);
      }
      for (const [a, b] of list) seg(px[a], py[a], px[b], py[b]);
    }
  }

  const Core = { LAT, geometry, makeModel, hamiltonianTeX, blochKernel, pathBands, spectrum, dos, dosAt, chemicalPotential, fractionBelow, bzCut, fsGrid, contour, reciprocal };

  /* ======================================================================================== */
  /* ---------------- the widget ---------------- */
  window.Sims[NAME] = function (fig, kit) {
    const root = fig.querySelector('.widget');
    if (!root) return;

    function el(tag, cls, parent, html) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (html !== undefined) e.innerHTML = html;
      if (parent) parent.append(e);
      return e;
    }
    let COL = {}, FONT = 'system-ui, sans-serif';
    function colours() {
      const v = n => kit.cssVar(n);
      COL = { bg: v('--bg'), panel: v('--panel'), ink: v('--ink'), body: v('--body'), muted: v('--muted'), rule: v('--rule'),
              acc: v('--accent'), charge: v('--charge'), spin: v('--spin') };
      COL.shell = [COL.acc, COL.charge, COL.spin, COL.ink, COL.muted];
      FONT = v('--sans') || FONT;
    }
    const shellCol = s => COL.shell[(s - 1) % COL.shell.length];
    const shellDash = s => (s > COL.shell.length ? [5, 3] : []);
    function rgba(c, a) {
      c = c.trim();
      if (c[0] === '#') {
        if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
        const v = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
        return `rgba(${v[0]},${v[1]},${v[2]},${a})`;
      }
      const m = c.match(/[\d.]+/g);
      return m ? `rgba(${m[0]},${m[1]},${m[2]},${a})` : c;
    }
    const fmt = (x, d = 2) => { const s = (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d); return s; };
    function prep(cv) {
      const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
      const w = Math.max(1, Math.round(W * dpr)), h = Math.max(1, Math.round(H * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      return { ctx, W, H };
    }
    // canvas text with _x or _{..} subscripts
    function rich(ctx, s, x, y, size, align = 'left', weight = '') {
      const segs = [], re = /_(\{[^}]*\}|.)/g;
      let last = 0, m;
      while ((m = re.exec(s))) {
        if (m.index > last) segs.push([s.slice(last, m.index), 0]);
        segs.push([m[1][0] === '{' ? m[1].slice(1, -1) : m[1], 1]); last = re.lastIndex;
      }
      if (last < s.length) segs.push([s.slice(last), 0]);
      const f = k => `${weight}${k ? Math.round(size * 0.75) : size}px ${FONT}`;
      let w = 0;
      for (const [t, k] of segs) { ctx.font = f(k); w += ctx.measureText(t).width; }
      let X = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
      const ta = ctx.textAlign; ctx.textAlign = 'left';
      for (const [t, k] of segs) { ctx.font = f(k); ctx.fillText(t, X, y + (k ? 0.3 * size : 0)); X += ctx.measureText(t).width; }
      ctx.textAlign = ta;
      return w;
    }
    function ticks(lo, hi, n) {
      const raw = (hi - lo) / Math.max(1, n), p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
      const st = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p, out = [];
      for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9 * st; v += st) out.push(Math.abs(v) < 1e-9 * st ? 0 : v);
      return out;
    }

    /* ---------------- state ---------------- */
    // default broadening: the 3D grid is coarser, so it needs a wider Gaussian
    const SIGMA0 = [0, 0.03, 0.05, 0.15];
    const S = { lat: 'square', mode: 'shell', t: [-1, 0, 0], V1: -1, rc: 1.5, eta: 2, delta: 0, fill: 1, kz: 0, sigma: 0.05, az: 0.55, el: 0.42 };
    const R = {};   // results: model, kernel, path, spec, dos, mu, fs

    /* ---------------- DOM ---------------- */
    root.classList.add('hb');
    const top = el('div', 'hb-top', root);
    const rowL = el('div', 'hb-row', top);
    el('span', 'hb-key', rowL, 'Lattice');
    const segL = el('div', 'hb-seg', rowL);
    const latBtn = Object.keys(LAT).map(k => {
      const b = el('button', 'pill', segL, LAT[k].label); b.type = 'button'; b.dataset.k = k;
      b.addEventListener('click', () => { S.lat = k; S.kz = 0; S.sigma = SIGMA0[LAT[k].dim]; refresh(); });
      return b;
    });
    const rowH = el('div', 'hb-row', top);
    el('span', 'hb-key', rowH, 'Hoppings');
    const segH = el('div', 'hb-seg', rowH);
    const modeBtn = [['shell', 'Neighbour shells'], ['sk', 'Slater-Koster distance law']].map(([k, txt]) => {
      const b = el('button', 'pill', segH, txt); b.type = 'button'; b.dataset.k = k;
      b.addEventListener('click', () => { S.mode = k; refresh(); });
      return b;
    });
    // explanation of Slater-Koster tables and the distance law, next to the mode buttons
    const skInfo = el('a', 'hb-info', segH); skInfo.href = '/playground/lattices/slater-koster/';
    skInfo.textContent = 'What is the Slater-Koster table?';
    const resetBtn = el('button', 'pill hb-reset', segH, 'Reset'); resetBtn.type = 'button';
    resetBtn.addEventListener('click', () => { Object.assign(S, { t: [-1, 0, 0], V1: -1, rc: 1.5, delta: 0, fill: 1, kz: 0, sigma: SIGMA0[LAT[S.lat].dim] }); refresh(); });

    const ctl = el('div', 'hb-controls', root);
    const SL = {};
    function slider(key, html, min, max, step, digits, get, set, opt = {}) {
      const wrap = el('label', 'hb-ctl', ctl);
      const lab = el('span', 'hb-lab', wrap);
      const name = el('span', 'hb-name', lab);
      if (opt.shell) { const sw = el('span', 'hb-sw', name); sw.dataset.shell = opt.shell; }
      el('span', '', name, html);
      const out = el('output', '', lab);
      const inp = el('input', '', wrap);
      Object.assign(inp, { type: 'range', min, max, step });
      inp.addEventListener('input', () => {
        let v = +inp.value;
        if (opt.snap) v = opt.snap(v);
        set(v); show(); request(opt.what || MODEL);
      });
      inp.addEventListener('change', () => request(opt.what || MODEL, true));
      const show = () => { out.textContent = (opt.text ? opt.text(get()) : fmt(get(), digits)); };
      SL[key] = { wrap, inp, out, get, show, opt };
      return SL[key];
    }
    const MODEL = 1, MU = 2, FS = 4, DOSF = 8;
    slider('t1', 't<sub>1</sub> first shell', -2, 2, 0.01, 2, () => S.t[0], v => { S.t[0] = v; }, { mode: 'shell', shell: 1 });
    slider('t2', 't<sub>2</sub> second shell', -2, 2, 0.01, 2, () => S.t[1], v => { S.t[1] = v; }, { mode: 'shell', shell: 2 });
    slider('t3', 't<sub>3</sub> third shell', -2, 2, 0.01, 2, () => S.t[2], v => { S.t[2] = v; }, { mode: 'shell', shell: 3 });
    slider('V1', 'V<sub>ssσ</sub>(d<sub>1</sub>), scaled as (d<sub>1</sub>/d)<sup>2</sup>', -2, 2, 0.01, 2, () => S.V1, v => { S.V1 = v; }, { mode: 'sk', shell: 1 });
    slider('rc', 'cutoff distance r<sub>c</sub>/d<sub>1</sub>', 1, 2.5, 0.01, 2, () => S.rc, v => { S.rc = v; }, { mode: 'sk' });
    slider('delta', 'on-site ε<sub>A</sub> - ε<sub>B</sub>', 0, 4, 0.01, 2, () => S.delta, v => { S.delta = v; }, { multi: true });
    slider('fill', 'filling n (electrons per site)', 0, 2, 0.005, 3, () => S.fill, v => { S.fill = v; }, { what: MU, snap: v => snapFill(v) });
    slider('kz', 'Fermi cut k<sub>z</sub> (2π/a)', 0, 1, 0.005, 3, () => S.kz, v => { S.kz = v; }, { what: FS, three: true });
    slider('sigma', 'DOS broadening σ', 0.01, 0.3, 0.005, 3, () => S.sigma, v => { S.sigma = v; }, { what: DOSF });

    // the Hamiltonian of the current model, typeset with KaTeX (assets/js/katex.min.js)
    const pH = el('div', 'hb-panel hb-ham', root);
    const hHead = el('div', 'hb-hhead', pH);
    el('h4', '', hHead, 'Hamiltonian');
    const copyBtn = el('button', 'pill hb-small', hHead, 'Copy LaTeX'); copyBtn.type = 'button';
    const dlBtn = el('button', 'pill hb-small', hHead, 'Download .tex'); dlBtn.type = 'button';
    const texR = el('div', 'hb-tex', pH), texK = el('div', 'hb-tex', pH), texD = el('div', 'hb-tex', pH);
    const hNote = el('p', 'hb-hnote', pH);

    const grid = el('div', 'hb-grid', root);
    const pB = el('div', 'hb-panel hb-bands', grid);
    el('h4', '', pB, 'Band structure');
    const cvB = el('canvas', '', pB);
    const pD = el('div', 'hb-panel hb-dos', grid);
    el('h4', '', pD, '<span class="hb-wide">Density of states</span><span class="hb-narrow">N(E)</span>');
    const cvD = el('canvas', 'hb-pick', pD);
    const pL = el('div', 'hb-panel hb-lat', grid);
    const hL = el('h4', '', pL, 'Lattice and hoppings');
    const cvL = el('canvas', '', pL);
    const legend = el('div', 'hb-legend', pL);
    const pF = el('div', 'hb-panel hb-fs', grid);
    const hF = el('h4', '', pF, 'Fermi surface');
    const cvF = el('canvas', '', pF);
    const read = el('p', 'hb-read', root);
    el('p', 'hb-note', root, 'Convention: H = Σ<sub>ij,σ</sub> t<sub>ij</sub> c<sup>†</sup><sub>iσ</sub> c<sub>jσ</sub>, so t &lt; 0 puts the band bottom at Γ. ' +
      'Energies in units of |t<sub>1</sub>|. The density of states is per spin and unit cell and integrates to the number of bands. ' +
      'Drag or tap in the density of states to set μ.');
    cvB.setAttribute('role', 'img'); cvD.setAttribute('role', 'img'); cvL.setAttribute('role', 'img'); cvF.setAttribute('role', 'img');

    /* ---------------- computation ---------------- */
    const geo = () => geometry(S.lat);
    const nsites = () => geo().sites.length;
    function snapFill(v) {   // snap to fillings with an integer number of full bands
      const ns = nsites(), norb = R.model ? R.model.norb : ns;
      for (let m = 0; m <= norb; m++) { const n = 2 * m / ns; if (Math.abs(v - n) < 0.012) return n; }
      return v;
    }
    const fraction = () => S.fill * nsites() / (2 * R.model.norb);
    // Grid sizes from a time budget. Measured cost per k point: about 50 ns + 2.5 ns per hopping,
    // plus about 60 ns per band for the diagonalisation.
    const costK = M => 50 + 2.5 * M.hoppings.length + (M.norb > 1 ? 60 * M.norb : 0);
    function gridN(M, fine) {
      const nk = (fine ? 35e6 : 9e6) / costK(M);
      if (M.dim === 1) return 2 * Math.round(Math.min(20000, Math.max(2000, nk / 4)) / 2);
      if (M.dim === 2) return 2 * Math.round(Math.min(360, Math.max(80, Math.sqrt(nk))) / 2);
      return 2 * Math.round(Math.min(64, Math.max(20, Math.cbrt(nk))) / 2);
    }
    const fsN = (M, fine) => Math.round(Math.min(260, Math.max(80, Math.sqrt((fine ? 12e6 : 4e6) / costK(M)))));
    function computeModel(fine) {
      R.model = makeModel(S.lat, S);
      R.kernel = blochKernel(R.model);
      R.path = pathBands(R.model, R.kernel, geo().path);
      R.spec = spectrum(R.model, R.kernel, gridN(R.model, fine));
      R.fine = fine;
      const lo = Math.min(R.spec.E[0], ...R.path.bmin), hi = Math.max(R.spec.E[R.spec.E.length - 1], ...R.path.bmax);
      const w = hi - lo, m = w > 1e-9 ? 0.06 * w : 1;
      R.yr = [lo - m, hi + m]; R.W = w;
      computeDOS();
    }
    // On the coarse 3D grids a Gaussian narrower than the level spacing W/N leaves sampling ripples,
    // so sigma is raised to 0.6 W/N there (and the readout says so).
    function computeDOS() {
      R.sigma = R.model.dim === 3 ? Math.max(S.sigma, 0.6 * R.W / R.spec.N) : S.sigma;
      R.dos = dos(R.spec, R.sigma);
    }
    function computeMu() {
      const f = fraction();
      R.mu = chemicalPotential(R.spec, f);
      // band insulator: an integer number of bands is full and the next band starts above the last one
      R.gap = null;
      const m = f * R.model.norb, mi = Math.round(m);
      if (Math.abs(m - mi) < 1e-9 && mi > 0 && mi < R.model.norb) {
        const top = Math.max(R.spec.bmax[mi - 1], R.path.bmax[mi - 1]), bot = Math.min(R.spec.bmin[mi], R.path.bmin[mi]);
        if (bot - top > 1e-6 * Math.max(1, R.W)) { R.gap = bot - top; R.mu = 0.5 * (top + bot); }
      }
    }
    function computeFS(fine) {
      if (R.model.dim === 1) { R.fs = null; return; }
      R.fs = fsGrid(R.model, R.kernel, R.model.dim === 3 ? S.kz * TAU : 0, fsN(R.model, fine));
      R.fsFine = fine;
    }

    let raf = 0, need = 0, fineTimer = 0;
    function request(what, now) {
      need |= what;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; run(false); });
      if (what & (MODEL | FS)) { clearTimeout(fineTimer); fineTimer = setTimeout(() => { need |= MODEL | FS; run(true); }, now ? 0 : 220); }
    }
    // A preview grid while a slider moves, the fine grid 220 ms after it stops (or at once when that is cheap).
    function run(fine) {
      const w = need; need = 0;
      const q = fine || cheap(), ms = stamp(), fk = ms + '|' + S.kz;
      if ((w & MODEL) && !(R.model && R.mstamp === ms && R.fine >= q)) { computeModel(q); computeFS(q); R.mstamp = ms; R.fkey = fk; }
      else if ((w & (MODEL | FS)) && !(R.fkey === fk && R.fsFine >= q)) { computeFS(q); R.fkey = fk; }
      if (w & DOSF) computeDOS();
      computeMu();
      drawAll();
    }
    const stamp = () => JSON.stringify([S.lat, S.mode, S.t, S.V1, S.rc, S.delta]);
    function cheap() {     // the fine grids are fast enough to use while dragging
      const M = makeModel(S.lat, S);
      return gridN(M, true) === gridN(M, false) && fsN(M, true) === fsN(M, false);
    }

    /* ---------------- drawing ---------------- */
    const PAD = { l: 38, r: 8, t: 10, b: 26 };
    function yMap(H) { const [a, b] = R.yr; return e => PAD.t + (b - e) / (b - a) * (H - PAD.t - PAD.b); }
    function drawBands() {
      const { ctx, W, H } = prep(cvB), P = R.path, Y = yMap(H), norb = R.model.norb;
      const pw = W - PAD.l - PAD.r, X = x => PAD.l + x / P.len * pw;
      ctx.lineWidth = 1; ctx.strokeStyle = COL.rule; ctx.beginPath();
      const yt = ticks(R.yr[0], R.yr[1], Math.max(3, Math.floor((H - 40) / 45)));
      for (const v of yt) { const y = Math.round(Y(v)) + 0.5; ctx.moveTo(PAD.l, y); ctx.lineTo(W - PAD.r, y); }
      for (const t of P.ticks) { const x = Math.round(X(t.x)) + 0.5; ctx.moveTo(x, PAD.t); ctx.lineTo(x, H - PAD.b); }
      ctx.stroke();
      ctx.fillStyle = COL.body; ctx.font = '11px ' + FONT; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (const v of yt) ctx.fillText(fmt(v, Math.abs(v) < 1e-9 || Number.isInteger(+v.toFixed(6)) ? 0 : 1), PAD.l - 5, Y(v));
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = COL.ink; ctx.font = '13px ' + FONT;
      for (const t of P.ticks) ctx.fillText(t.label, X(t.x), H - PAD.b + 6);
      ctx.save(); ctx.translate(11, PAD.t + (H - PAD.t - PAD.b) / 2); ctx.rotate(-PI / 2); ctx.textBaseline = 'middle';
      ctx.fillStyle = COL.muted; ctx.font = '11px ' + FONT; ctx.fillText('E / |t₁|', 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(PAD.l, PAD.t, pw, H - PAD.t - PAD.b); ctx.clip();
      ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.strokeStyle = COL.acc;
      for (let o = 0; o < norb; o++) {
        ctx.beginPath();
        for (const pt of P.parts) for (let m = 0; m < pt.n; m++) {
          const q = pt.from + m, x = X(P.xs[q]), y = Y(P.E[q * norb + o]);
          if (m === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      muLine(ctx, Y(R.mu), PAD.l, W - PAD.r, true);
      ctx.restore();
      ctx.strokeStyle = COL.muted; ctx.lineWidth = 1; ctx.strokeRect(PAD.l + 0.5, PAD.t + 0.5, pw - 1, H - PAD.t - PAD.b - 1);
      cvB.setAttribute('aria-label', `Band structure along ${P.ticks.map(t => t.label).join(', ')}, energies from ${fmt(R.yr[0])} to ${fmt(R.yr[1])}, chemical potential ${fmt(R.mu, 3)}.`);
    }
    function muLine(ctx, y, x0, x1, label) {
      ctx.save(); ctx.strokeStyle = COL.charge; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
      if (label) { ctx.fillStyle = COL.charge; ctx.font = 'italic 13px ' + FONT; ctx.textAlign = label === 'left' ? 'left' : 'right'; ctx.textBaseline = 'bottom'; ctx.fillText('μ', label === 'left' ? x0 + 4 : x1 - 4, y - 2); }
      ctx.restore();
    }
    function drawDOS() {
      const { ctx, W, H } = prep(cvD), D = R.dos, Y = yMap(H), x0 = 6, x1 = W - 8;
      // scale: cap very narrow peaks (flat bands) so the rest stays readable
      const nz = []; for (let i = 0; i < D.nb; i += 2) if (D.y[i] > 1e-6) nz.push(D.y[i]);
      nz.sort((a, b) => a - b);
      let ymax = 0; for (let i = 0; i < D.nb; i++) ymax = Math.max(ymax, D.y[i]);
      const med = nz.length ? nz[nz.length >> 1] : 1, cap = Math.max(1e-9, Math.min(ymax, 6 * med)) * 1.08, clipped = ymax > 6 * med;
      const X = v => x0 + Math.min(v, cap) / cap * (x1 - x0);
      ctx.lineWidth = 1; ctx.strokeStyle = COL.rule; ctx.beginPath();
      for (const v of ticks(R.yr[0], R.yr[1], Math.max(3, Math.floor((H - 40) / 45)))) { const y = Math.round(Y(v)) + 0.5; ctx.moveTo(x0, y); ctx.lineTo(x1, y); }
      ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(x0, PAD.t, x1 - x0, H - PAD.t - PAD.b); ctx.clip();
      // occupied part
      const yMu = Y(R.mu);
      ctx.fillStyle = rgba(COL.acc, 0.22); ctx.beginPath(); ctx.moveTo(x0, Y(D.lo));
      for (let i = 0; i < D.nb; i++) { const e = D.lo + (i + 0.5) * D.de; if (e > R.mu) break; ctx.lineTo(X(D.y[i]), Y(e)); }
      ctx.lineTo(X(dosAt(D, R.mu)), yMu); ctx.lineTo(x0, yMu); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = COL.acc; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let i = 0; i < D.nb; i++) { const e = D.lo + (i + 0.5) * D.de, x = X(D.y[i]), y = Y(e); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke();
      muLine(ctx, yMu, x0, x1, 'left');
      ctx.restore();
      ctx.strokeStyle = COL.muted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0 + 0.5, PAD.t); ctx.lineTo(x0 + 0.5, H - PAD.b); ctx.lineTo(x1, H - PAD.b + 0.5); ctx.stroke();
      ctx.fillStyle = COL.muted; ctx.font = '11px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('N(E)', (x0 + x1) / 2, H - PAD.b + 7);
      if (clipped) {
        // mark the peaks that run off the scale
        ctx.fillStyle = COL.charge; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        let lastY = -99;
        for (let i = 1; i + 1 < D.nb; i++) if (D.y[i] > cap && D.y[i] >= D.y[i - 1] && D.y[i] >= D.y[i + 1]) {
          const y = Y(D.lo + (i + 0.5) * D.de); if (Math.abs(y - lastY) < 14) continue; lastY = y;
          ctx.fillText('▸ ' + fmt(D.y[i], 1), x1, y - 8);
        }
      }
      cvD.setAttribute('aria-label', `Density of states, integrated weight ${fmt(D.total, 3)}, value at the chemical potential ${fmt(dosAt(D, R.mu), 3)}.`);
    }

    // real-space view
    function activeBonds() {     // hoppings out of the sites of the cell at the origin, with Cartesian ends
      const M = R.model;
      return M.hoppings.map(h => ({ h, from: M.sites[h.i].pos, to: add(latVec(M.a, h.R), M.sites[h.j].pos) }));
    }
    function siteStyle(ctx, s, r, x, y, alpha = 1) {
      ctx.globalAlpha = alpha;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
      if (s === 0) { ctx.fillStyle = COL.ink; ctx.fill(); }
      else if (s === 1) { ctx.fillStyle = COL.panel; ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 1.6; ctx.stroke(); }
      else { ctx.fillStyle = COL.muted; ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    function drawLattice() {
      const { ctx, W, H } = prep(cvL), M = R.model, g = geo(), bonds = activeBonds();
      const tmax = Math.max(1e-9, ...M.hoppings.map(h => Math.abs(h.t)));
      const maxD = Math.max(g.d1, ...M.hoppings.map(h => h.d));
      const bondStyle = h => { ctx.strokeStyle = shellCol(h.shell); ctx.setLineDash(shellDash(h.shell)); ctx.lineWidth = 1 + 2.4 * Math.abs(h.t) / tmax; ctx.globalAlpha = 0.35 + 0.65 * Math.abs(h.t) / tmax; };
      if (M.dim === 1) {
        const n = Math.ceil(maxD / g.d1) + 2, sc = (W - 30) / (2 * n), cy = H * 0.5;
        const X = x => W / 2 + x * sc;
        ctx.strokeStyle = COL.rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(-n), cy); ctx.lineTo(X(n), cy); ctx.stroke();
        for (const b of bonds) {
          const x0 = X(b.from[0]), x1 = X(b.to[0]), up = b.to[0] > b.from[0] ? -1 : 1, hgt = Math.min(H * 0.42, 14 + 0.22 * Math.abs(x1 - x0));
          bondStyle(b.h); ctx.beginPath(); ctx.moveTo(x0, cy); ctx.quadraticCurveTo((x0 + x1) / 2, cy + up * hgt * 2, x1, cy); ctx.stroke();
        }
        ctx.setLineDash([]); ctx.globalAlpha = 1;
        for (let k = -n; k <= n; k++) siteStyle(ctx, 0, k === 0 ? 6 : 4.5, X(k), cy, k === 0 ? 1 : 0.8);
        return;
      }
      if (M.dim === 2) {
        const ctr = scl(g.sites.reduce((s, p) => add(s, p), [0, 0, 0]), 1 / g.sites.length);
        const Rp = maxD + 1.25 * g.d1, sc = Math.min(W, H) / (2 * Rp + 0.3 * g.d1);
        const P = p => [W / 2 + (p[0] - ctr[0]) * sc, H / 2 - (p[1] - ctr[1]) * sc];
        const pts = [];
        const nn = Math.ceil(Rp * Math.max(norm(g.b[0]), norm(g.b[1])) / TAU) + 2;
        for (let n1 = -nn; n1 <= nn; n1++) for (let n2 = -nn; n2 <= nn; n2++) g.sites.forEach((r, s) => {
          const p = add(latVec(g.a, [n1, n2, 0]), r), d = norm(sub(p, ctr));
          const q = P(p);
          if (q[0] > -8 && q[0] < W + 8 && q[1] > -8 && q[1] < H + 8) pts.push({ p, s, home: !n1 && !n2, far: d > Rp });
        });
        // nearest-neighbour skeleton
        ctx.strokeStyle = COL.rule; ctx.lineWidth = 1; ctx.beginPath();
        for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
          if (Math.abs(norm(sub(pts[i].p, pts[j].p)) - g.d1) < 1e-6) { const a = P(pts[i].p), b = P(pts[j].p); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
        }
        ctx.stroke();
        // unit cell
        const c0 = P([0, 0, 0]), c1 = P(g.a[0]), c2 = P(add(g.a[0], g.a[1])), c3 = P(g.a[1]);
        ctx.strokeStyle = COL.muted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(...c0); ctx.lineTo(...c1); ctx.lineTo(...c2); ctx.lineTo(...c3); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
        // hoppings out of the home cell, longest first
        ctx.lineCap = 'round';
        for (const b of bonds.slice().sort((x, y) => y.h.d - x.h.d)) {
          bondStyle(b.h); const a = P(b.from), e = P(b.to);
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
        }
        ctx.setLineDash([]); ctx.globalAlpha = 1;
        for (const q of pts) { const [x, y] = P(q.p); siteStyle(ctx, q.s, q.home ? 6 : 4, x, y, q.home ? 1 : q.far ? 0.35 : 0.75); }
        if (g.sites.length > 1) {
          ctx.fillStyle = COL.ink; ctx.font = '600 12px ' + FONT; ctx.textBaseline = 'bottom'; ctx.textAlign = 'left';
          g.sites.forEach((r, s) => { const [x, y] = P(r); ctx.fillText(g.names[s], x + 6, y - 4); });
        }
        return;
      }
      // 3D: orthographic view, drag to rotate
      // sites in the cube [-1, 1]^3 (eight conventional cells) plus every site reached by a hopping
      const B = 1, pts = [], ext = Math.max(B, maxD);
      const nn = Math.ceil(ext * 2) + 1;
      for (let n1 = -nn; n1 <= nn; n1++) for (let n2 = -nn; n2 <= nn; n2++) for (let n3 = -nn; n3 <= nn; n3++) {
        const p = latVec(g.a, [n1, n2, n3]);
        if (Math.max(Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2])) <= B + 1e-9 || (M.hoppings.length && norm(p) <= maxD + 1e-9)) pts.push(p);
      }
      const ca = Math.cos(S.az), sa = Math.sin(S.az), ce = Math.cos(S.el), se = Math.sin(S.el);
      const proj = p => { const x = ca * p[0] - sa * p[1], y = sa * p[0] + ca * p[1]; return [x, ce * p[2] - se * y, ce * y + se * p[2]]; };
      const sc = Math.min(W, H) / (2 * Math.max(B * 1.85, ext * 1.15)), Q = p => { const v = proj(p); return [W / 2 + v[0] * sc, H / 2 - v[1] * sc, v[2]]; };
      // box edges
      ctx.strokeStyle = COL.rule; ctx.lineWidth = 1; ctx.beginPath();
      for (const s1 of [-B, B]) for (const s2 of [-B, B]) for (let ax = 0; ax < 3; ax++) {
        const a = [0, 0, 0], e = [0, 0, 0]; a[ax] = -B; e[ax] = B; a[(ax + 1) % 3] = e[(ax + 1) % 3] = s1; a[(ax + 2) % 3] = e[(ax + 2) % 3] = s2;
        const u = Q(a), v = Q(e); ctx.moveTo(u[0], u[1]); ctx.lineTo(v[0], v[1]);
      }
      ctx.stroke();
      // axes labels
      ctx.fillStyle = COL.muted; ctx.font = '11px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      [['x', [B * 1.18, -B, -B]], ['y', [-B, B * 1.18, -B]], ['z', [-B, -B, B * 1.18]]].forEach(([t, p]) => { const q = Q(p); ctx.fillText(t, q[0], q[1]); });
      const items = pts.map(p => ({ kind: 0, z: proj(p)[2], p }));
      for (const b of bonds) items.push({ kind: 1, z: proj(scl(b.to, 0.5))[2], b });
      items.sort((x, y) => x.z - y.z);
      const zr = ext * 1.2;
      ctx.lineCap = 'round';
      for (const it of items) {
        const fog = 0.35 + 0.65 * (0.5 + 0.5 * Math.max(-1, Math.min(1, it.z / zr)));
        if (it.kind === 1) {
          bondStyle(it.b.h); ctx.globalAlpha *= fog;
          const a = Q(it.b.from), e = Q(it.b.to); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
          ctx.setLineDash([]); ctx.globalAlpha = 1;
        } else {
          const q = Q(it.p), home = norm(it.p) < 1e-9;
          siteStyle(ctx, 0, home ? 6.5 : 4, q[0], q[1], home ? 1 : fog * 0.85);
        }
      }
      ctx.fillStyle = COL.muted; ctx.font = '11px ' + FONT; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText('drag to rotate', 6, H - 4);
    }
    function updateLegend() {
      const M = R.model, g = geo(), rows = new Map();
      for (const h of M.hoppings) {
        if (h.i !== 0) continue;
        const r = rows.get(h.shell) || { shell: h.shell, d: h.d, z: 0, t: h.t }; r.z++; rows.set(h.shell, r);
      }
      legend.textContent = '';
      if (!rows.size) { legend.textContent = 'No hoppings: all levels are flat.'; return; }
      for (const r of [...rows.values()].sort((a, b) => a.shell - b.shell)) {
        const it = el('span', 'hb-chip', legend);
        const sw = el('span', 'hb-sw', it); sw.style.background = shellCol(r.shell);
        it.append(`${ord(r.shell)}: ${r.z}× d = ${fmt(r.d / g.d1, 3)} d₁, t = ${fmt(r.t, 3)}`);
      }
    }
    const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');

    // Fermi surface
    function drawFS() {
      const { ctx, W, H } = prep(cvF), M = R.model, g = geo(), mu = R.mu;
      R.points = false;
      if (M.dim === 1) {
        // 1D: the zone is [-pi, pi], the Fermi surface is a set of points
        const x0 = 24, x1 = W - 24, X = k => x0 + (k + PI) / TAU * (x1 - x0), cy = H * 0.5, n = 600;
        const out = new Float64Array(n * M.norb);
        R.kernel.line([-PI, 0, 0], [TAU / (n - 1), 0, 0], n, out, 0);
        ctx.strokeStyle = COL.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x1, cy); ctx.stroke();
        ctx.strokeStyle = COL.acc; ctx.lineWidth = 7; ctx.lineCap = 'butt';
        const kf = [];
        for (let o = 0; o < M.norb; o++) {
          let on = -1;
          for (let m = 0; m <= n; m++) {
            const occ = m < n && out[m * M.norb + o] < mu;
            if (occ && on < 0) on = m;
            if (!occ && on >= 0) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(X(-PI + on * TAU / (n - 1)), cy); ctx.lineTo(X(-PI + (m - 1) * TAU / (n - 1)), cy); ctx.stroke(); on = -1; }
            if (m > 0 && m < n) { const a = out[(m - 1) * M.norb + o] - mu, b = out[m * M.norb + o] - mu; if (a * b < 0) kf.push(-PI + (m - 1 + a / (a - b)) * TAU / (n - 1)); }
          }
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = COL.ink; ctx.font = '13px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        [['-π', -PI], ['Γ', 0], ['π', PI]].forEach(([t, k]) => { ctx.fillText(t, X(k), cy + 12); ctx.fillRect(X(k) - 0.5, cy - 5, 1, 10); });
        ctx.fillStyle = COL.charge;
        for (const k of kf) { ctx.beginPath(); ctx.arc(X(k), cy, 5, 0, TAU); ctx.fill(); }
        ctx.fillStyle = COL.body; ctx.font = '12px ' + FONT; ctx.textBaseline = 'bottom';
        const ks = [...new Set(kf.map(k => fmt(Math.abs(k) / PI, 3)))].sort();
        rich(ctx, ks.length ? `k_F = ±${ks.join(', ±')} π` : 'no Fermi points', W / 2, cy - 22, 13, 'center');
        hF.textContent = 'Fermi points (1D zone)';
        return;
      }
      const G = R.fs;
      hF.textContent = M.dim === 3 ? `Fermi surface, cut at kz = ${fmt(S.kz, 3)} (2π/a)` : 'Fermi surface';
      if (!G || G.empty) { ctx.fillStyle = COL.muted; ctx.font = '12px ' + FONT; ctx.fillText('The plane misses the zone.', 10, 20); return; }
      const mg = 22, sx = (W - 2 * mg) / (G.nx * G.h), sy = (H - 2 * mg) / (G.ny * G.h), sc = Math.min(sx, sy);
      const ox = W / 2 - (G.x0 + G.nx * G.h / 2) * sc, oy = H / 2 + (G.y0 + G.ny * G.h / 2) * sc;
      const P = (x, y) => [ox + x * sc, oy - y * sc];
      const scale = Math.max(1, R.W);
      const flat = []; for (let o = 0; o < G.norb; o++) flat.push(G.bmax[o] - G.bmin[o] < 1e-7 * scale);
      // shading: number of occupied bands at each grid node
      const off = R.off || (R.off = document.createElement('canvas'));
      off.width = G.nx + 1; off.height = G.ny + 1;
      const octx = off.getContext('2d'), img = octx.createImageData(G.nx + 1, G.ny + 1);
      const col = (kit.cssVar('--accent').match(/[0-9a-f]{2}/gi) || ['80', '80', '80']).map(h => parseInt(h, 16));
      for (let iy = 0; iy <= G.ny; iy++) for (let ix = 0; ix <= G.nx; ix++) {
        let n = 0;
        for (let o = 0; o < G.norb; o++) {
          const e = G.F[(iy * (G.nx + 1) + ix) * G.norb + o];
          if (flat[o] && Math.abs(e - mu) < 1e-6 * scale) n += 0.5; else if (e < mu) n++;
        }
        const p = ((G.ny - iy) * (G.nx + 1) + ix) * 4;
        img.data[p] = col[0]; img.data[p + 1] = col[1]; img.data[p + 2] = col[2]; img.data[p + 3] = Math.round(255 * 0.32 * n / G.norb);
      }
      octx.putImageData(img, 0, 0);
      ctx.save();
      ctx.beginPath(); G.poly.forEach(([x, y], k) => { const q = P(x, y); if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
      ctx.clip();
      ctx.imageSmoothingEnabled = true;
      const a = P(G.x0 - G.h / 2, G.y0 + (G.ny + 0.5) * G.h);
      ctx.drawImage(off, a[0], a[1], (G.nx + 1) * G.h * sc, (G.ny + 1) * G.h * sc);
      ctx.strokeStyle = COL.acc; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath();
      let nseg = 0;
      for (let o = 0; o < G.norb; o++) {
        if (flat[o] || mu < G.bmin[o] || mu > G.bmax[o]) continue;
        contour(G, o, mu, (xa, ya, xb, yb) => { nseg++; const u = P(xa, ya), v = P(xb, yb); ctx.moveTo(u[0], u[1]); ctx.lineTo(v[0], v[1]); });
      }
      ctx.stroke();
      ctx.restore();
      // points where a band touches mu exactly (Dirac points), checked at the labelled points and the zone corners
      const touch = [];
      for (const k of [...Object.values(g.pts), ...G.poly.map(([x, y]) => [x, y, G.kz])]) {
        if (Math.abs(k[2] - G.kz) > 1e-6) continue;
        const e = new Float64Array(M.norb); R.kernel.line(k, [0, 0, 0], 1, e, 0);
        if (e.some((x, o) => !flat[o] && Math.abs(x - mu) < 1e-6 * scale)) touch.push(k);
      }
      ctx.strokeStyle = COL.ink; ctx.lineWidth = 1.2; ctx.beginPath();
      G.poly.forEach(([x, y], k) => { const q = P(x, y); if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.stroke();
      // high-symmetry points in the plane
      ctx.font = '13px ' + FONT; ctx.textBaseline = 'middle';
      const seen = new Set();
      for (const [lab, k] of Object.entries(g.pts)) {
        if (Math.abs(k[2] - G.kz) > 1e-6 || seen.has(lab)) continue;
        seen.add(lab);
        const q = P(k[0], k[1]);
        ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.arc(q[0], q[1], 2.5, 0, TAU); ctx.fill();
        const out = norm([k[0], k[1], 0]) > 1e-9;
        ctx.textAlign = out ? 'left' : 'right';
        const dx = out ? 6 : -6, dy = out ? (k[1] > 1e-9 ? -9 : 9) : 9;
        ctx.fillText(lab, q[0] + dx, q[1] + dy);
      }
      ctx.fillStyle = COL.charge;
      R.points = !nseg && touch.length > 0;
      if (!nseg) for (const k of touch) { const q = P(k[0], k[1]); ctx.beginPath(); ctx.arc(q[0], q[1], 5, 0, TAU); ctx.fill(); }
      ctx.font = '12px ' + FONT; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      if (flat.some((f, o) => f && Math.abs(G.bmin[o] - mu) < 1e-6 * scale)) ctx.fillText('μ lies in a flat band: partly filled everywhere', 8, H - 4);
      else if (!nseg && touch.length) ctx.fillText('The Fermi surface shrinks to points where bands touch', 8, H - 4);
      cvF.setAttribute('aria-label', `Fermi surface at energy ${fmt(mu, 3)} inside the ${M.dim === 3 ? 'cut of the ' : ''}first Brillouin zone.`);
    }

    // KaTeX output with the class names of assets/css/katex.min.css, which prefixes these with katex-
    // to match the server-side formulas of Hugo (transform.ToMath)
    const KX = ['accent', 'base', 'fix', 'hdashline', 'hline', 'inner', 'sizing', 'stretchy', 'strut', 'tag', 'thinbox'];
    function typeset(node, tex) {
      node.textContent = '';
      node.hidden = !tex;
      if (!tex) return;
      // katex.render builds DOM nodes and sets styles through the style object, which the page's
      // Content Security Policy allows (renderToString with innerHTML would need inline style attributes)
      window.katex.render(tex, node, { displayMode: true, throwOnError: false });
      for (const c of KX) node.querySelectorAll('.' + c).forEach(e => e.classList.replace(c, 'katex-' + c));
    }
    let hamKey = '', hamT = null;
    // LaTeX source of the panel (needs amsmath), with the settings as comments. full: a complete document.
    function texSource(full) {
      const T = hamT, g = geo(), L = LAT[S.lat], f = x => fmt(x, 2);
      const par = S.mode === 'shell'
        ? `neighbour shells, t_1 = ${f(S.t[0])}, t_2 = ${f(S.t[1])}, t_3 = ${f(S.t[2])}`
        : `Slater-Koster distance law, V_sss(d_1) = ${f(S.V1)}, r_c/d_1 = ${f(S.rc)}`;
      const note = T.note.replace(/<sub>(.*?)<\/sub>/g, '_$1').replace(/<[^>]+>/g, '');
      const head = [
        `% Tight-binding Hamiltonian from the Hamiltonian builder, ${location.origin}${location.pathname}`,
        `% Lattice: ${L.label}. Hoppings: ${par}${g.sites.length > 1 ? `, Delta = ${f(S.delta)}` : ''}.`,
        `% ${note}`,
        '% Convention: H = sum_ij t_ij c^dagger_i c_j, energies in units of |t_1|.',
      ];
      const blocks = [T.real, T.bloch, T.defs].filter(Boolean).map(b => '\\[\n  ' + b.replace(/ \\\\ /g, ' \\\\\n  ') + '\n\\]');
      const body = head.join('\n') + '\n' + blocks.join('\n') + '\n';
      return full ? '\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\n' + body + '\\end{document}\n' : '% Needs \\usepackage{amsmath}.\n' + body;
    }
    function flash(btn, text) {
      const old = btn.dataset.label || (btn.dataset.label = btn.textContent);
      btn.textContent = text; clearTimeout(btn.timer); btn.timer = setTimeout(() => { btn.textContent = old; }, 1500);
    }
    function download() {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([texSource(true)], { type: 'application/x-tex' }));
      a.download = `hamiltonian-${S.lat}.tex`;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
    copyBtn.addEventListener('click', () => {
      if (!hamT) return;
      if (!navigator.clipboard) { download(); return; }      // no clipboard outside secure contexts
      navigator.clipboard.writeText(texSource(false)).then(() => flash(copyBtn, 'Copied'), () => flash(copyBtn, 'Copy failed'));
    });
    dlBtn.addEventListener('click', () => { if (hamT) download(); });
    function drawHam() {
      if (!window.katex) { pH.hidden = true; return; }
      const T = hamiltonianTeX(R.model, S), key = [T.real, T.bloch, T.defs, T.note].join('\n');
      hamT = T;
      if (key === hamKey) return;
      hamKey = key;
      typeset(texR, T.real); typeset(texK, T.bloch); typeset(texD, T.defs);
      hNote.innerHTML = T.note;
    }

    function drawAll() {
      for (const c of Object.values(SL)) c.show();
      drawHam(); drawBands(); drawDOS(); drawLattice(); drawFS(); updateLegend();
      const D = R.dos, M = R.model, fr = fraction();
      const state = fr <= 0 ? 'empty bands' : fr >= 1 ? 'full bands' : R.gap ? `band insulator, gap ${fmt(R.gap, 3)}` : R.points ? 'semimetal, bands touch at μ' : `metal, N(μ) = ${fmt(dosAt(D, R.mu), 3)} per spin and cell`;
      read.textContent = `μ = ${fmt(R.mu, 3)}  ·  ${state}  ·  ∫N(E)dE = ${fmt(D.total, 3)} for ${M.norb} band${M.norb > 1 ? 's' : ''}  ·  k grid ${R.spec.N}${['', '', '²', '³'][M.dim]}${R.fine ? '' : ' (preview)'}` +
        (R.sigma > S.sigma + 1e-9 ? `  ·  σ raised to ${fmt(R.sigma, 3)} for this grid` : '');
    }

    function refresh() {
      latBtn.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === S.lat)));
      modeBtn.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === S.mode)));
      const g = geo();
      for (const c of Object.values(SL)) {
        const o = c.opt;
        c.wrap.hidden = (o.mode && o.mode !== S.mode) || (o.multi && g.sites.length < 2) || (o.three && g.dim < 3);
        c.inp.value = c.get();
      }
      SL.kz.inp.max = g.kzMax || 1;
      hL.textContent = ['Chain and hoppings out of one site', 'Lattice and hoppings out of the dashed cell', 'Lattice and hoppings out of one site'][g.dim - 1];
      request(MODEL | FS | DOSF, true);
    }

    // set mu by pointing in the DOS panel
    let picking = false;
    function pick(e) {
      if (!R.spec) return;
      const r = cvD.getBoundingClientRect(), H = r.height, [a, b] = R.yr;
      const en = b - (e.clientY - r.top - PAD.t) / (H - PAD.t - PAD.b) * (b - a);
      const f = fractionBelow(R.spec, en);
      S.fill = snapFill(Math.round(f * 2 * R.model.norb / nsites() / 0.005) * 0.005);
      SL.fill.inp.value = S.fill;
      request(MU);
    }
    cvD.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button) return; picking = true; if (e.pointerType !== 'touch') { try { cvD.setPointerCapture(e.pointerId); } catch (_) {} } pick(e); });
    cvD.addEventListener('pointermove', e => { if (picking && e.pointerType !== 'touch') pick(e); });
    const stopPick = () => { picking = false; };
    cvD.addEventListener('pointerup', stopPick); cvD.addEventListener('pointercancel', stopPick);
    // rotate the 3D lattice
    let rot = null;
    cvL.addEventListener('pointerdown', e => { if (geo().dim < 3 || (e.pointerType === 'mouse' && e.button)) return; rot = { x: e.clientX, y: e.clientY, az: S.az, el: S.el, touch: e.pointerType === 'touch' }; try { cvL.setPointerCapture(e.pointerId); } catch (_) {} });
    cvL.addEventListener('pointermove', e => {
      if (!rot) return;
      S.az = rot.az + (e.clientX - rot.x) * 0.01;
      if (!rot.touch) S.el = Math.max(-1.2, Math.min(1.2, rot.el + (e.clientY - rot.y) * 0.01));
      if (!lraf) lraf = requestAnimationFrame(() => { lraf = 0; drawLattice(); });
    });
    let lraf = 0;
    const stopRot = () => { rot = null; };
    cvL.addEventListener('pointerup', stopRot); cvL.addEventListener('pointercancel', stopRot);

    colours();
    refresh();
    document.addEventListener('themechange', () => { colours(); if (R.model) drawAll(); });
    let rw = 0;
    new ResizeObserver(() => { if (root.clientWidth !== rw) { rw = root.clientWidth; if (R.model) drawAll(); } }).observe(root);
  };
  window.Sims[NAME].core = Core;
})();
