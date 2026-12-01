// Single-particle levels of a d shell (10 spin orbitals) in a crystal field plus spin-orbit coupling,
// exact diagonalisation. Conventions of "Atoms and Ions in Spherical or Lower Symmetry":
//   crystal field  H_CF = sum_k sum_q A_kq <2 m|C_k^q|2 m'>, Eqs. (54), (55), cubic part with the
//                  angular form of Eq. (18), normalised so that E(e_g) - E(t_2g) = 10 Dq:
//                  21 Dq [C_4^0 + sqrt(5/14) (C_4^4 + C_4^-4)],
//   tetragonal     -7 Ds C_2^0 - 21 Dt C_4^0 (Ballhausen),
//   trigonal       (7/3) Dtrig P_2(n.r), n = [111]/sqrt3, P_2(n.r) = sum_q C_2^q(n)* C_2^q(r) (addition theorem,
//                  an exact rotation of C_2^0 onto the body diagonal; Eq. (19) of the notes is not used),
//   spin-orbit     zeta l.s, Eq. (52), with sigma = +-1/2 in the diagonal term.
// Basis index 2 (m + 2) + s, m = -2..2, s = 0 (up), 1 (down). Condon-Shortley phases.
// Hermitian 10 x 10 problem solved as the real symmetric 20 x 20 problem [[A, -B], [B, A]] (Jacobi).
// Levels are labelled by the irreducible representations of O_h, D_4h or D_3d (zeta = 0), or of the
// double groups (zeta != 0), from the characters of the eigenspaces under exp(-i alpha n.L) or exp(-i alpha n.J).
window.Sims = window.Sims || {};
(function () {
  'use strict';
  const NAME = 'crystal-field-levels';
  const N = 10, M = 20;

  /* ---------------- angular momentum algebra ---------------- */
  const fact = n => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return f; };
  // Wigner 3j symbol (Racah formula)
  function w3j(j1, j2, j3, m1, m2, m3) {
    if (m1 + m2 + m3 !== 0 || j3 < Math.abs(j1 - j2) || j3 > j1 + j2) return 0;
    if (Math.abs(m1) > j1 || Math.abs(m2) > j2 || Math.abs(m3) > j3) return 0;
    const tri = fact(j1 + j2 - j3) * fact(j1 - j2 + j3) * fact(-j1 + j2 + j3) / fact(j1 + j2 + j3 + 1);
    const pre = Math.sqrt(tri * fact(j1 + m1) * fact(j1 - m1) * fact(j2 + m2) * fact(j2 - m2) * fact(j3 + m3) * fact(j3 - m3));
    let s = 0;
    for (let t = 0; t <= 40; t++) {
      const a = [t, j3 - j2 + t + m1, j3 - j1 + t - m2, j1 + j2 - j3 - t, j1 - t - m1, j2 - t + m2];
      if (a.some(x => x < 0)) continue;
      s += (t % 2 ? -1 : 1) / a.reduce((p, x) => p * fact(x), 1);
    }
    return ((j1 - j2 - m3) % 2 ? -1 : 1) * pre * s;
  }
  // <2 m|C_k^q|2 m'>, Eq. (55)
  function gaunt(k, q, m, mp) {
    return (m % 2 ? -1 : 1) * 5 * w3j(2, k, 2, 0, 0, 0) * w3j(2, k, 2, -m, q, mp);
  }
  // complex matrices: {re, im} Float64Array(n*n)
  const cm = (n = N) => ({ re: new Float64Array(n * n), im: new Float64Array(n * n) });
  function orb(f) {             // orbital 5 x 5 operator f(m, m') -> [re, im], times the spin identity
    const A = cm();
    for (let m = -2; m <= 2; m++) for (let mp = -2; mp <= 2; mp++) {
      const v = f(m, mp); if (!v[0] && !v[1]) continue;
      for (let s = 0; s < 2; s++) { const i = 2 * (m + 2) + s, j = 2 * (mp + 2) + s; A.re[i * N + j] = v[0]; A.im[i * N + j] = v[1]; }
    }
    return A;
  }
  const Ck = (k, q) => orb((m, mp) => [gaunt(k, q, m, mp), 0]);
  function add(...terms) {      // sum of [coefficient (real or [re, im]), matrix]
    const A = cm();
    for (const [c, B] of terms) {
      const cr = Array.isArray(c) ? c[0] : c, ci = Array.isArray(c) ? c[1] : 0;
      for (let k = 0; k < N * N; k++) { A.re[k] += cr * B.re[k] - ci * B.im[k]; A.im[k] += cr * B.im[k] + ci * B.re[k]; }
    }
    return A;
  }
  // renormalised spherical harmonic C_2^q at the direction (theta, phi), as [re, im]
  function C2(q, th, ph) {
    const s = Math.sin(th), c = Math.cos(th);
    const r = [0.5 * (3 * c * c - 1), -Math.sqrt(1.5) * s * c, Math.sqrt(3 / 8) * s * s][Math.abs(q)];
    const v = q < 0 && Math.abs(q) % 2 ? -r : r;   // C_k^-q = (-1)^q C_k^q*
    return [v * Math.cos(q * ph), v * Math.sin(q * ph)];
  }

  const OP = {};
  OP.cub = add([1, Ck(4, 0)], [Math.sqrt(5 / 14), Ck(4, 4)], [Math.sqrt(5 / 14), Ck(4, -4)]);
  OP.C20 = Ck(2, 0); OP.C40 = Ck(4, 0);
  {
    const th = Math.acos(1 / Math.sqrt(3)), ph = Math.PI / 4;
    OP.trig = add(...[-2, -1, 0, 1, 2].map(q => { const c = C2(q, th, ph); return [[c[0], -c[1]], Ck(2, q)]; }));
  }
  // spin-orbit coupling, Eq. (52): zeta [ sum m sigma n_{m sigma} + 1/2 sum sqrt((l+m+1)(l-m)) (c+_{m+1 dn} c_{m up} + h.c.) ]
  OP.soc = cm();
  for (let m = -2; m <= 2; m++) {
    const i = 2 * (m + 2);
    OP.soc.re[i * N + i] = 0.5 * m; OP.soc.re[(i + 1) * N + i + 1] = -0.5 * m;
    if (m < 2) { const v = 0.5 * Math.sqrt((2 + m + 1) * (2 - m)), j = 2 * (m + 3) + 1; OP.soc.re[j * N + i] = v; OP.soc.re[i * N + j] = v; }
  }
  // L and S components
  function angOps() {
    const Lp = (m, mp) => (m === mp + 1 ? Math.sqrt(6 - mp * (mp + 1)) : 0);
    const L = [orb((m, mp) => [(Lp(m, mp) + Lp(mp, m)) / 2, 0]), orb((m, mp) => [0, -(Lp(m, mp) - Lp(mp, m)) / 2]), orb((m, mp) => [m === mp ? m : 0, 0])];
    const S = [cm(), cm(), cm()];
    for (let m = -2; m <= 2; m++) {
      const u = 2 * (m + 2), d = u + 1;
      S[0].re[u * N + d] = S[0].re[d * N + u] = 0.5;
      S[1].im[u * N + d] = -0.5; S[1].im[d * N + u] = 0.5;
      S[2].re[u * N + u] = 0.5; S[2].re[d * N + d] = -0.5;
    }
    return { L, J: L.map((x, k) => add([1, x], [1, S[k]])) };
  }

  /* ---------------- Hermitian eigenproblem ---------------- */
  function jacobi(A, n) {       // real symmetric, A overwritten; returns {w, V} with V columns sorted
    const V = new Float64Array(n * n); for (let i = 0; i < n; i++) V[i * n + i] = 1;
    for (let sweep = 0; sweep < 60; sweep++) {
      let off = 0, tot = 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = A[i * n + j] * A[i * n + j]; tot += x; if (i !== j) off += x; }
      if (off <= 1e-30 * tot || off < 1e-300) break;
      for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) {
        const apq = A[p * n + q]; if (Math.abs(apq) < 1e-300) continue;
        const th = 0.5 * Math.atan2(2 * apq, A[q * n + q] - A[p * n + p]), c = Math.cos(th), s = Math.sin(th);
        for (let k = 0; k < n; k++) {
          const akp = A[k * n + p], akq = A[k * n + q];
          A[k * n + p] = c * akp - s * akq; A[k * n + q] = s * akp + c * akq;
        }
        for (let k = 0; k < n; k++) {
          const apk = A[p * n + k], aqk = A[q * n + k];
          A[p * n + k] = c * apk - s * aqk; A[q * n + k] = s * apk + c * aqk;
        }
        for (let k = 0; k < n; k++) {
          const vkp = V[k * n + p], vkq = V[k * n + q];
          V[k * n + p] = c * vkp - s * vkq; V[k * n + q] = s * vkp + c * vkq;
        }
      }
    }
    const idx = [...Array(n).keys()].sort((a, b) => A[a * n + a] - A[b * n + b]);
    const w = idx.map(i => A[i * n + i]);
    const vecs = idx.map(i => { const v = new Float64Array(n); for (let k = 0; k < n; k++) v[k] = V[k * n + i]; return v; });
    return { w, vecs };
  }
  // eigen-decomposition of a Hermitian 10 x 10 matrix: complex eigenvalues (10, sorted), real 20-vectors (2 per value),
  // degenerate groups with their complex projectors
  function eig(H, tol = 1e-7) {
    const A = new Float64Array(M * M);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const r = H.re[i * N + j], c = H.im[i * N + j];
      A[i * M + j] = r; A[(i + N) * M + j + N] = r; A[i * M + j + N] = -c; A[(i + N) * M + j] = c;
    }
    const { w, vecs } = jacobi(A, M);
    const E = []; for (let k = 0; k < N; k++) E.push(0.5 * (w[2 * k] + w[2 * k + 1]));
    const scale = Math.max(1, ...E.map(Math.abs));
    const groups = []; let start = 0;
    for (let k = 1; k <= N; k++) if (k === N || E[k] - E[k - 1] > tol * scale) {
      const P = cm();
      for (let r = 2 * start; r < 2 * k; r++) {
        const v = vecs[r];
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
          P.re[i * N + j] += v[i] * v[j]; P.im[i * N + j] += v[i + N] * v[j];
        }
      }
      let e = 0; for (let t = start; t < k; t++) e += E[t];
      groups.push({ E: e / (k - start), from: start, to: k, d: k - start, P });
      start = k;
    }
    return { E, vecs, groups };
  }
  function trProd(P, R) {       // Tr(P R), [re, im]
    let re = 0, im = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const a = P.re[i * N + j], b = P.im[i * N + j], c = R.re[j * N + i], d = R.im[j * N + i];
      re += a * c - b * d; im += a * d + b * c;
    }
    return [re, im];
  }
  function expRot(Hn, alpha) {  // exp(-i alpha Hn) for Hermitian Hn
    const { groups } = eig(Hn, 1e-9), R = cm();
    for (const g of groups) {
      const c = Math.cos(alpha * g.E), s = -Math.sin(alpha * g.E);
      for (let k = 0; k < N * N; k++) { R.re[k] += c * g.P.re[k] - s * g.P.im[k]; R.im[k] += c * g.P.im[k] + s * g.P.re[k]; }
    }
    return R;
  }

  /* ---------------- symmetry labels ---------------- */
  const s2 = Math.SQRT2, D2R = Math.PI / 180;
  const ax = { z: [0, 0, 1], x: [1, 0, 0], d110: [1, 1, 0], d1m10: [1, -1, 0], d111: [1, 1, 1] };
  // proper subgroup (O, D4, D3) of O_h, D_4h, D_3d; d orbitals are even, so inversion only adds the label g / +
  const GROUPS = {
    Oh: { name: 'O_h', ops: [[1, 'z', 0], [8, 'd111', 120], [3, 'z', 180], [6, 'z', 90], [6, 'd110', 180]],
      single: [['a_{1g}', 1, 1, 1, 1, 1], ['a_{2g}', 1, 1, 1, -1, -1], ['e_g', 2, -1, 2, 0, 0], ['t_{1g}', 3, 0, -1, 1, -1], ['t_{2g}', 3, 0, -1, -1, 1]],
      double: [['Γ_6^+', 2, 1, 0, s2, 0], ['Γ_7^+', 2, 1, 0, -s2, 0], ['Γ_8^+', 4, -1, 0, 0, 0]] },
    D4h: { name: 'D_{4h}', ops: [[1, 'z', 0], [2, 'z', 90], [1, 'z', 180], [2, 'x', 180], [2, 'd110', 180]],
      single: [['a_{1g}', 1, 1, 1, 1, 1], ['a_{2g}', 1, 1, 1, -1, -1], ['b_{1g}', 1, -1, 1, 1, -1], ['b_{2g}', 1, -1, 1, -1, 1], ['e_g', 2, 0, -2, 0, 0]],
      double: [['Γ_6^+', 2, s2, 0, 0, 0], ['Γ_7^+', 2, -s2, 0, 0, 0]] },
    D3d: { name: 'D_{3d}', ops: [[1, 'z', 0], [2, 'd111', 120], [3, 'd1m10', 180]],
      single: [['a_{1g}', 1, 1, 1], ['a_{2g}', 1, 1, -1], ['e_g', 2, -1, 0]],
      // Gamma_5 and Gamma_6 (one-dimensional, complex conjugate) form a Kramers pair; treated together
      double: [['Γ_4^+', 2, 1, 0], ['Γ_{5,6}^+', 2, -2, 0]] },
  };
  let ROT = null;
  function rotations() {
    if (ROT) return ROT;
    const { L, J } = angOps(); ROT = {};
    for (const G of Object.values(GROUPS)) for (const [, a, deg] of G.ops) {
      const key = a + deg; if (ROT[key]) continue;
      const v = ax[a], nn = Math.hypot(...v), n = v.map(x => x / nn);
      ROT[key] = { orb: expRot(add(...L.map((x, k) => [n[k], x])), deg * D2R), full: expRot(add(...J.map((x, k) => [n[k], x])), deg * D2R) };
    }
    return ROT;
  }
  // label of a degenerate group: list of [irrep index, multiplicity], or null if not a set of whole irreps
  function classify(P, d, gKey, dbl) {
    const G = GROUPS[gKey], R = rotations(), tab = dbl ? G.double : G.single;
    const chi = G.ops.map(([, a, deg]) => { const t = trProd(P, R[a + deg][dbl ? 'full' : 'orb'])[0]; return dbl ? t : t / 2; });
    const out = [];
    let dim = 0;
    tab.forEach((ir, i) => {
      let s = 0, nrm = 0;
      G.ops.forEach((o, c) => { s += o[0] * chi[c] * ir[c + 1]; nrm += o[0] * ir[c + 1] * ir[c + 1]; });
      const n = s / nrm;
      if (Math.abs(n - Math.round(n)) > 1e-4 || n < -1e-4) dim = NaN;
      if (Math.round(n) > 0) { out.push([i, Math.round(n)]); dim += Math.round(n) * ir[1]; }
    });
    return dim === (dbl ? d : d / 2) ? out : null;
  }

  /* ---------------- the model ---------------- */
  function hamiltonian(p) {
    const t = [[21 * p.Dq, OP.cub], [p.zeta, OP.soc]];
    if (p.mode === 'tet') t.push([-7 * p.Ds, OP.C20], [-21 * p.Dt, OP.C40]);
    if (p.mode === 'tri') t.push([7 / 3 * p.Dtri, OP.trig]);
    return add(...t);
  }
  function groupOf(p, sweepKey) {
    if (p.mode === 'tet' && (p.Ds || p.Dt || sweepKey === 'Ds' || sweepKey === 'Dt')) return 'D4h';
    if (p.mode === 'tri' && (p.Dtri || sweepKey === 'Dtri')) return 'D3d';
    return 'Oh';
  }
  function levels(p, gKey, dbl) {
    const H = hamiltonian(p), R = eig(H);
    for (const g of R.groups) g.lab = classify(g.P, g.d, gKey, dbl);
    return R;
  }

  /* ---------------- widget ---------------- */
  window.Sims[NAME] = function (fig, kit) {
    const root = fig.querySelector('.widget');
    if (!root) return;
    const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
    function el(tag, cls, parent, h) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (h !== undefined) e.innerHTML = h;
      if (parent) parent.append(e);
      return e;
    }
    const html = s => s.replace(/\^\{([^}]*)\}|\^(.)/g, (m, a, b) => '<sup>' + (a || b) + '</sup>').replace(/_\{([^}]*)\}|_(.)/g, (m, a, b) => '<sub>' + (a || b) + '</sub>');
    const fmt = v => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(3).replace('-', '−');

    const P = { mode: 'cub', Dq: 0.2, Ds: 0.1, Dt: 0.02, Dtri: 0.3, zeta: 0.3 };
    let sweep = 'Dq';
    const SL = {
      Dq: { label: '10 Dq', min: 0, max: 4, step: 0.01, get: () => 10 * P.Dq, set: v => { P.Dq = v / 10; } },
      Ds: { label: 'Ds', min: -0.5, max: 0.5, step: 0.005, get: () => P.Ds, set: v => { P.Ds = v; }, mode: 'tet' },
      Dt: { label: 'Dt', min: -0.2, max: 0.2, step: 0.002, get: () => P.Dt, set: v => { P.Dt = v; }, mode: 'tet' },
      Dtri: { label: 'Δ<sub>trig</sub>', min: -1, max: 1, step: 0.01, get: () => P.Dtri, set: v => { P.Dtri = v; }, mode: 'tri' },
      zeta: { label: 'ζ', min: 0, max: 1, step: 0.005, get: () => P.zeta, set: v => { P.zeta = v; } },
    };

    /* controls */
    const top = el('div', 'cfl-top', root);
    const rowM = el('div', 'cfl-row', top); el('span', 'cfl-key', rowM, 'Symmetry');
    const segM = el('div', 'cfl-seg', rowM);
    const modeBtn = [['cub', 'cubic O<sub>h</sub>'], ['tet', 'tetragonal D<sub>4h</sub>'], ['tri', 'trigonal D<sub>3d</sub> (along [111])']].map(([k, t]) => {
      const b = el('button', 'pill', segM, t); b.type = 'button'; b.dataset.k = k;
      b.addEventListener('click', () => { P.mode = k; if (SL[sweep].mode && SL[sweep].mode !== k) sweep = 'Dq'; refresh(); });
      return b;
    });
    const ctl = el('div', 'cfl-controls', root);
    for (const [k, c] of Object.entries(SL)) {
      const wrap = el('label', 'cfl-ctl', ctl);
      const head = el('span', 'cfl-lab', wrap);
      el('span', '', head, c.label);
      c.out = el('output', '', head);
      c.inp = el('input', '', wrap);
      Object.assign(c.inp, { type: 'range', min: c.min, max: c.max, step: c.step, value: c.get() });
      c.inp.setAttribute('aria-label', c.label.replace(/<[^>]+>/g, '') + ' in eV');
      c.inp.addEventListener('input', () => { c.set(+c.inp.value); schedule(k === sweep ? 'marker' : 'all'); });
      c.wrap = wrap; c.key = k;
    }
    const rowS = el('div', 'cfl-row', root); el('span', 'cfl-key', rowS, 'Sweep');
    const segS = el('div', 'cfl-seg', rowS);
    for (const [k, c] of Object.entries(SL)) {
      const b = el('button', 'pill', segS, c.label); b.type = 'button';
      b.addEventListener('click', () => { sweep = k; refresh(); });
      c.btn = b;
    }

    const grid = el('div', 'cfl-grid', root);
    const pA = el('section', 'cfl-panel', grid);
    const hA = el('h4', '', pA);
    const cvS = el('canvas', 'cfl-sweep', pA); cvS.setAttribute('role', 'img');
    cvS.setAttribute('aria-label', 'Energy levels against the swept parameter; use the sliders to change it.');
    el('p', 'cfl-hint', pA, 'Drag in the plot to move the swept parameter. Colours mark the irreducible representation: levels of different colour may cross, levels of the same colour repel (anticrossing).');
    const pB = el('section', 'cfl-panel', grid);
    const hB = el('h4', '', pB, 'Levels at the current parameters');
    const cvL = el('canvas', 'cfl-levels', pB); cvL.setAttribute('role', 'img');
    const legend = el('p', 'cfl-hint', pB);
    el('p', 'cfl-hint cfl-wide', root, 'Energies in eV, single-particle (electron) levels, centre of gravity at zero (the trace of H is zero). ' +
      'Degeneracy counts spin orbitals. Δ<sub>trig</sub> &gt; 0 puts a<sub>1g</sub> above e<sub>g</sub><sup>π</sup> within t<sub>2g</sub> (first order). ' +
      'Labels: Mulliken for ζ = 0, double-group labels (Koster) for ζ ≠ 0.');

    let COL = {};
    function colours() {
      const v = n => kit.cssVar(n);
      COL = { panel: v('--panel'), ink: v('--ink'), body: v('--body'), muted: v('--muted'), rule: v('--rule'), acc: v('--accent'), pal: [v('--spin'), v('--charge'), v('--accent'), v('--ink')] };
    }
    // colour per irrep index of the active table (d-shell irreps only get distinct colours)
    const COLIDX = { Oh: { single: [3, 3, 1, 3, 0], double: [3, 0, 1] }, D4h: { single: [0, 3, 1, 3, 2], double: [0, 1] }, D3d: { single: [0, 3, 1], double: [0, 1] } };
    const colOf = (gKey, dbl, lab) => !lab || lab.length !== 1 ? COL.muted : COL.pal[COLIDX[gKey][dbl ? 'double' : 'single'][lab[0][0]]];
    const labText = (gKey, dbl, lab) => lab ? lab.map(([i, n]) => (n > 1 ? n : '') + GROUPS[gKey][dbl ? 'double' : 'single'][i][0]).join(' + ') : '?';

    /* sweep computation with eigenvector following */
    const PERMS = []; (function perm(a, rest) { if (!rest.length) PERMS.push(a); rest.forEach((x, i) => perm(a.concat(x), rest.filter((_, j) => j !== i))); })([], [0, 1, 2, 3, 4]);
    let S = null;
    function computeSweep() {
      const c = SL[sweep], NP = 161, xs = [], keep = c.get();
      const gKey = groupOf(P, sweep), dbl = P.zeta !== 0 || sweep === 'zeta';
      const curves = [0, 1, 2, 3, 4].map(() => ({ E: [], lab: [] }));
      let prev = null;
      for (let s = 0; s < NP; s++) {
        const x = c.min + (c.max - c.min) * s / (NP - 1); xs.push(x); c.set(x);
        const R = levels(P, gKey, dbl);
        // Kramers pairs: complex eigenvalues 2k, 2k+1 = real vectors 4k..4k+3
        const pairLab = [0, 1, 2, 3, 4].map(k => { const g = R.groups.find(g => 2 * k >= g.from && 2 * k < g.to); return g.lab && g.lab.length === 1 ? g.lab : null; });
        let perm = [0, 1, 2, 3, 4];
        if (prev) {
          const O = [];
          for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) {
            let o = 0;
            for (let i = 4 * a; i < 4 * a + 4; i++) for (let j = 4 * b; j < 4 * b + 4; j++) { let d = 0; const u = prev[i], v = R.vecs[j]; for (let k = 0; k < M; k++) d += u[k] * v[k]; o += d * d; }
            O.push(o);
          }
          let best = -1;
          for (const p of PERMS) { let t = 0; for (let a = 0; a < 5; a++) t += O[a * 5 + p[a]]; if (t > best + 1e-9) { best = t; perm = p; } }
        }
        const nv = [];
        for (let a = 0; a < 5; a++) {
          const b = perm[a];
          curves[a].E.push(R.E[2 * b]); curves[a].lab.push(pairLab[b]);
          for (let i = 0; i < 4; i++) nv.push(R.vecs[4 * b + i]);
        }
        prev = nv;
      }
      c.set(keep);
      for (const cu of curves) {   // fill labels at accidental degeneracies from the neighbours
        for (let s = 1; s < NP; s++) if (!cu.lab[s]) cu.lab[s] = cu.lab[s - 1];
        for (let s = NP - 2; s >= 0; s--) if (!cu.lab[s]) cu.lab[s] = cu.lab[s + 1];
      }
      let lo = Infinity, hi = -Infinity;
      for (const cu of curves) for (const e of cu.E) { lo = Math.min(lo, e); hi = Math.max(hi, e); }
      const pad = Math.max(0.1, 0.06 * (hi - lo));
      S = { xs, curves, gKey, dbl, yr: [lo - pad, hi + pad], key: sweep };
    }

    /* drawing */
    function rich(ctx, s, x, y, size, align) {
      const segs = [], re = /([_^])(\{[^}]*\}|.)/g; let last = 0, m;
      while ((m = re.exec(s))) { if (m.index > last) segs.push([s.slice(last, m.index), 0]); segs.push([m[2][0] === '{' ? m[2].slice(1, -1) : m[2], m[1] === '_' ? 1 : -1]); last = re.lastIndex; }
      if (last < s.length) segs.push([s.slice(last), 0]);
      const f = k => (k ? Math.round(size * 0.72) : size) + 'px ' + FONT;
      let w = 0; for (const [t, k] of segs) { ctx.font = f(k); w += ctx.measureText(t).width; }
      let X = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
      ctx.textAlign = 'left';
      for (const [t, k] of segs) { ctx.font = f(k); ctx.fillText(t, X, y + (k === 1 ? 0.3 * size : k === -1 ? -0.42 * size : 0)); X += ctx.measureText(t).width; }
      return w;
    }
    function prep(cv) {
      const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = COL.panel; ctx.fillRect(0, 0, W, H);
      return { ctx, W, H };
    }
    function ticks(lo, hi, n) {
      const st0 = (hi - lo) / n, mag = Math.pow(10, Math.floor(Math.log10(st0))), r = st0 / mag;
      const st = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, out = [];
      for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) out.push(Math.abs(v) < 1e-9 * st ? 0 : v);
      return out;
    }
    const tl = v => String(+v.toPrecision(4)).replace('-', '−');
    let AX = null;
    function drawSweep() {
      const { ctx, W, H } = prep(cvS), c = SL[S.key];
      const L = 46, Rm = 10, T = 10, B = 34, pw = W - L - Rm, ph = H - T - B;
      const X = x => L + (x - c.min) / (c.max - c.min) * pw, Y = y => T + (1 - (y - S.yr[0]) / (S.yr[1] - S.yr[0])) * ph;
      AX = { X, L, pw, c };
      ctx.lineWidth = 1; ctx.strokeStyle = COL.rule; ctx.beginPath();
      for (const v of ticks(S.yr[0], S.yr[1], 6)) { ctx.moveTo(L, Math.round(Y(v)) + .5); ctx.lineTo(L + pw, Math.round(Y(v)) + .5); }
      ctx.stroke();
      ctx.strokeStyle = COL.muted; ctx.strokeRect(L + .5, T + .5, pw, ph);
      ctx.fillStyle = COL.body; ctx.font = '11px ' + FONT; ctx.textBaseline = 'middle'; ctx.textAlign = 'right';
      for (const v of ticks(S.yr[0], S.yr[1], 6)) ctx.fillText(tl(v), L - 5, Y(v));
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (const v of ticks(c.min, c.max, Math.max(3, Math.floor(pw / 70)))) { ctx.fillText(tl(v), X(v), T + ph + 5); }
      ctx.textBaseline = 'alphabetic'; ctx.fillStyle = COL.ink;
      rich(ctx, c.label.replace(/<sub>(.*?)<\/sub>/g, '_{$1}') + ' (eV)', L + pw / 2, H - 8, 12, 'center');
      ctx.save(); ctx.translate(12, T + ph / 2); ctx.rotate(-Math.PI / 2); rich(ctx, 'E (eV)', 0, 0, 12, 'center'); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(L, T, pw, ph); ctx.clip();
      ctx.lineWidth = 2; ctx.lineCap = 'round';
      for (const cu of S.curves) for (let s = 1; s < S.xs.length; s++) {
        ctx.strokeStyle = colOf(S.gKey, S.dbl, cu.lab[s]);
        ctx.beginPath(); ctx.moveTo(X(S.xs[s - 1]), Y(cu.E[s - 1])); ctx.lineTo(X(S.xs[s]), Y(cu.E[s])); ctx.stroke();
      }
      const xm = X(c.get());
      ctx.strokeStyle = COL.ink; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(xm, T); ctx.lineTo(xm, T + ph); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      hA.innerHTML = 'Levels against ' + c.label + ' (others held), group ' + html(GROUPS[S.gKey].name) + (S.dbl ? ' with spin-orbit coupling' : '');
    }
    function drawLevels() {
      const { ctx, W, H } = prep(cvL);
      const gKey = groupOf(P, null), dbl = P.zeta !== 0, R = levels(P, gKey, dbl);
      const T = 10, B = 34, ph = H - T - B, yr = S.yr;
      const Y = y => T + (1 - (y - yr[0]) / (yr[1] - yr[0])) * ph;
      ctx.lineWidth = 1; ctx.strokeStyle = COL.rule; ctx.beginPath();
      for (const v of ticks(yr[0], yr[1], 6)) { ctx.moveTo(8, Math.round(Y(v)) + .5); ctx.lineTo(W, Math.round(Y(v)) + .5); }
      ctx.stroke();
      ctx.strokeStyle = COL.muted; ctx.beginPath(); ctx.moveTo(8.5, T); ctx.lineTo(8.5, T + ph); ctx.stroke();
      const box = 7, gap = 2, x0 = 16, barW = 10 * (box + gap);
      // labels pushed apart
      const lv = R.groups.map(g => ({ y: Y(g.E), g, ly: Y(g.E) }));
      const minD = 16;
      for (let k = 1; k < lv.length; k++) if (lv[k - 1].ly - lv[k].ly < minD) lv[k].ly = lv[k - 1].ly - minD;
      for (let k = lv.length - 1; k >= 0; k--) { if (lv[k].ly < T + 8) lv[k].ly = T + 8; if (k > 0 && lv[k - 1].ly - lv[k].ly < minD) lv[k - 1].ly = lv[k].ly + minD; }
      const lx = x0 + barW + 22;
      for (const { y, g, ly } of lv) {
        const col = colOf(gKey, dbl, g.lab);
        ctx.fillStyle = col;
        for (let k = 0; k < g.d; k++) ctx.fillRect(x0 + k * (box + gap), y - 1.5, box, 3);
        ctx.strokeStyle = COL.rule; ctx.beginPath(); ctx.moveTo(x0 + g.d * (box + gap) + 2, y); ctx.lineTo(lx - 4, ly); ctx.stroke();
        ctx.fillStyle = col; ctx.textBaseline = 'middle';
        const w = rich(ctx, labText(gKey, dbl, g.lab), lx, ly, 13, 'left');
        ctx.fillStyle = COL.muted; ctx.font = '11px ' + FONT;
        ctx.fillText('×' + g.d + '   ' + fmt(g.E), lx + w + 8, ly);
      }
      ctx.textBaseline = 'alphabetic'; ctx.fillStyle = COL.muted; ctx.font = '11px ' + FONT; ctx.textAlign = 'left';
      ctx.fillText('group ' + GROUPS[gKey].name.replace(/[_{}]/g, '') + (dbl ? ', double group' : ''), 8, H - 6);
      legend.innerHTML = 'Spectrum: ' + R.groups.map(g => fmt(g.E) + ' (×' + g.d + ')').join(', ');
      cvL.setAttribute('aria-label', 'Level diagram. ' + R.groups.map(g => labText(gKey, dbl, g.lab).replace(/[_{}^]/g, '') + ', ' + g.d + '-fold, at ' + fmt(g.E) + ' eV').join('. '));
    }

    let pending = null;
    function schedule(what) {
      if (pending === 'all') return;
      const first = pending === null; pending = what;
      if (first) requestAnimationFrame(() => { const w = pending; pending = null; render(w); });
    }
    function render(what) {
      for (const c of Object.values(SL)) c.out.textContent = c.get().toFixed(c.step < 0.01 ? 3 : 2).replace('-', '−') + ' eV';
      if (what === 'all' || !S) computeSweep();
      drawSweep(); drawLevels();
    }
    function refresh() {
      modeBtn.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === P.mode)));
      for (const c of Object.values(SL)) {
        c.wrap.hidden = !!c.mode && c.mode !== P.mode; c.btn.hidden = c.wrap.hidden;
        c.btn.setAttribute('aria-pressed', String(c.key === sweep));
        c.inp.value = c.get();
      }
      schedule('all');
    }

    // drag on the sweep plot sets the swept parameter
    let drag = false;
    const pick = e => {
      if (!AX) return;
      const c = AX.c, x = e.clientX - cvS.getBoundingClientRect().left;
      let v = c.min + (x - AX.L) / AX.pw * (c.max - c.min);
      v = Math.min(c.max, Math.max(c.min, Math.round(v / c.step) * c.step));
      c.set(v); c.inp.value = v; schedule('marker');
    };
    cvS.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button) return; drag = true; try { cvS.setPointerCapture(e.pointerId); } catch (_) {} pick(e); });
    cvS.addEventListener('pointermove', e => { if (drag) pick(e); });
    const stop = () => { drag = false; };
    cvS.addEventListener('pointerup', stop); cvS.addEventListener('pointercancel', stop);

    colours();
    refresh();
    document.addEventListener('themechange', () => { colours(); schedule('marker'); });
    let rw = 0;
    new ResizeObserver(() => { if (cvS.clientWidth !== rw) { rw = cvS.clientWidth; schedule('marker'); } }).observe(cvS);
  };

  window.Sims[NAME]._test = { OP, hamiltonian, eig, levels, classify, GROUPS, groupOf, gaunt, w3j };
})();
