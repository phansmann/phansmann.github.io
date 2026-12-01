// Point-group decomposition of the (2l+1)-dimensional representation of the spherical harmonics Y_lm.
// Method of Secs. 2.3 and 2.4 of "Atoms and Ions in Spherical or Lower Symmetry":
// character of a rotation by alpha, chi_l(alpha) = sin((l + 1/2) alpha) / sin(alpha / 2), Eq. (9),
// an improper operation is inversion times a proper rotation and carries the parity (-1)^l,
// and the reduction formula n_i = (1/h) sum over classes |C| chi_l(C) chi_i(C), Eq. (4).
// Character tables: standard tables (Cotton, Atkins-Child-Phillips), checked by the tests in _test.
window.Sims = window.Sims || {};
(function () {
  'use strict';
  const NAME = 'point-group-decomposition';

  /* ---------------- character tables ----------------
     A class: [size, label, rotation angle in degrees of the proper part, improper (inversion times rotation)].
     Labels use _x or _{xy} for subscripts. */
  const R = (n, lab, a) => ({ n, lab, a, imp: false });
  const I = (n, lab, a, as) => ({ n, lab, a, imp: true, as });   // as: how it is written as i times a rotation

  const proper = {
    O: { classes: [R(1, 'E', 0), R(8, 'C_3', 120), R(3, 'C_2 = C_4^2', 180), R(6, 'C_4', 90), R(6, "C_2'", 180)],
      inv: ['i', 'S_6', 'σ_h', 'S_4', 'σ_d'],
      irreps: [['a_1', 1, 1, 1, 1, 1], ['a_2', 1, 1, 1, -1, -1], ['e', 2, -1, 2, 0, 0], ['t_1', 3, 0, -1, 1, -1], ['t_2', 3, 0, -1, -1, 1]] },
    D4: { classes: [R(1, 'E', 0), R(2, 'C_4', 90), R(1, 'C_2 = C_4^2', 180), R(2, "C_2'", 180), R(2, "C_2''", 180)],
      inv: ['i', 'S_4', 'σ_h', 'σ_v', 'σ_d'],
      irreps: [['a_1', 1, 1, 1, 1, 1], ['a_2', 1, 1, 1, -1, -1], ['b_1', 1, -1, 1, 1, -1], ['b_2', 1, -1, 1, -1, 1], ['e', 2, 0, -2, 0, 0]] },
    D3: { classes: [R(1, 'E', 0), R(2, 'C_3', 120), R(3, "C_2'", 180)],
      inv: ['i', 'S_6', 'σ_d'],
      irreps: [['a_1', 1, 1, 1], ['a_2', 1, 1, -1], ['e', 2, -1, 0]] },
    D2: { classes: [R(1, 'E', 0), R(1, 'C_2(z)', 180), R(1, 'C_2(y)', 180), R(1, 'C_2(x)', 180)],
      inv: ['i', 'σ(xy)', 'σ(xz)', 'σ(yz)'],
      irreps: [['a', 1, 1, 1, 1], ['b_1', 1, 1, -1, -1], ['b_2', 1, -1, 1, -1], ['b_3', 1, -1, -1, 1]] },
  };
  // Proper rotations of the inversion partners (i C_3 = S_6^5, i C_2 = sigma, i C_4 = S_4^3, written as i times a rotation)
  const invAs = { 0: 'i · E', 90: 'i · C_4^{-1}', 120: 'i · C_3^{-1}', 180: 'i · C_2' };

  function withInversion(p, title, note) {
    const classes = p.classes.map(c => ({ ...c, imp: false }))
      .concat(p.classes.map((c, k) => I(c.n, p.inv[k], c.a, invAs[c.a])));
    const g = lab => lab.includes('_') ? lab.replace(/_(.)$/, '_{$1g}') : lab + '_g';
    const u = lab => lab.includes('_') ? lab.replace(/_(.)$/, '_{$1u}') : lab + '_u';
    const irreps = p.irreps.map(r => ({ lab: g(r[0]), chi: r.slice(1).concat(r.slice(1)) }))
      .concat(p.irreps.map(r => ({ lab: u(r[0]), chi: r.slice(1).concat(r.slice(1).map(x => -x)) })));
    return { title, classes, irreps, inv: true, note };
  }
  function plain(p, title, note) {
    return { title, classes: p.classes, irreps: p.irreps.map(r => ({ lab: r[0], chi: r.slice(1) })), inv: false, note };
  }

  const GROUPS = {
    O: plain(proper.O, 'O', 'rotations of the cube'),
    Oh: withInversion(proper.O, 'O_h', 'octahedron or cube, O × C_i'),
    Td: { title: 'T_d', note: 'tetrahedron', inv: false,
      classes: [R(1, 'E', 0), R(8, 'C_3', 120), R(3, 'C_2', 180), I(6, 'S_4', 90, 'i · C_4'), I(6, 'σ_d', 180, 'i · C_2')],
      irreps: proper.O.irreps.map(r => ({ lab: r[0], chi: r.slice(1) })) },
    D4: plain(proper.D4, 'D_4', 'square, rotations only'),
    D4h: withInversion(proper.D4, 'D_{4h}', 'tetragonally distorted octahedron, D_4 × C_i'),
    D2d: { title: 'D_{2d}', note: 'tetragonally distorted tetrahedron', inv: false,
      classes: [R(1, 'E', 0), I(2, 'S_4', 90, 'i · C_4'), R(1, 'C_2', 180), R(2, "C_2'", 180), I(2, 'σ_d', 180, 'i · C_2')],
      irreps: [['a_1', 1, 1, 1, 1, 1], ['a_2', 1, 1, 1, -1, -1], ['b_1', 1, -1, 1, 1, -1], ['b_2', 1, -1, 1, -1, 1], ['e', 2, 0, -2, 0, 0]]
        .map(r => ({ lab: r[0], chi: r.slice(1) })) },
    C4v: { title: 'C_{4v}', note: 'square pyramid', inv: false,
      classes: [R(1, 'E', 0), R(2, 'C_4', 90), R(1, 'C_2', 180), I(2, 'σ_v', 180, 'i · C_2'), I(2, 'σ_d', 180, 'i · C_2')],
      irreps: proper.D4.irreps.map(r => ({ lab: r[0], chi: r.slice(1) })) },
    D3: plain(proper.D3, 'D_3', 'trigonal, rotations only'),
    D3d: withInversion(proper.D3, 'D_{3d}', 'trigonally distorted octahedron, D_3 × C_i'),
    C3v: { title: 'C_{3v}', note: 'trigonal pyramid', inv: false,
      classes: [R(1, 'E', 0), R(2, 'C_3', 120), I(3, 'σ_v', 180, 'i · C_2')],
      irreps: proper.D3.irreps.map(r => ({ lab: r[0], chi: r.slice(1) })) },
    D2h: withInversion(proper.D2, 'D_{2h}', 'orthorhombic, D_2 × C_i'),
    C2v: { title: 'C_{2v}', note: 'orthorhombic pyramid', inv: false,
      classes: [R(1, 'E', 0), R(1, 'C_2', 180), I(1, 'σ_v(xz)', 180, 'i · C_2(y)'), I(1, "σ_v'(yz)", 180, 'i · C_2(x)')],
      irreps: [['a_1', 1, 1, 1, 1], ['a_2', 1, 1, -1, -1], ['b_1', 1, -1, 1, -1], ['b_2', 1, -1, -1, 1]].map(r => ({ lab: r[0], chi: r.slice(1) })) },
  };
  for (const g of Object.values(GROUPS)) g.h = g.classes.reduce((s, c) => s + c.n, 0);

  /* ---------------- the method of the notes ---------------- */
  // Eq. (9): character of the l representation for a rotation by alpha (degrees)
  function chiRot(l, a) {
    if (a % 360 === 0) return 2 * l + 1;
    const r = a * Math.PI / 180;
    return Math.sin((l + 0.5) * r) / Math.sin(r / 2);
  }
  // character of class c, rounded (integer for all crystallographic angles)
  function chiL(l, c) {
    const x = (c.imp && l % 2 ? -1 : 1) * chiRot(l, c.a), k = Math.round(x);
    if (Math.abs(x - k) > 1e-9) throw new Error('non-integer character');
    return k;
  }
  // Eq. (4): multiplicities, with the terms of the sum
  function decompose(G, l) {
    const red = G.classes.map(c => chiL(l, c));
    return { red, n: G.irreps.map(ir => {
      const terms = G.classes.map((c, k) => c.n * red[k] * ir.chi[k]);
      const sum = terms.reduce((s, t) => s + t, 0);
      return { terms, sum, n: sum / G.h };
    }) };
  }

  const SHELL = ['s', 'p', 'd', 'f', 'g', 'h', 'i'];

  /* ---------------- widget ---------------- */
  window.Sims[NAME] = function (fig, kit) {
    const root = fig.querySelector('.widget');
    if (!root) return;
    const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
    const html = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/\^\{([^}]*)\}|\^(.)/g, (m, a, b) => '<sup>' + (a || b) + '</sup>')
      .replace(/_\{([^}]*)\}|_(.)/g, (m, a, b) => '<sub>' + (a || b) + '</sub>')
      .replace(/-1/g, '−1');
    function el(tag, cls, parent, h) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (h !== undefined) e.innerHTML = h;
      if (parent) parent.append(e);
      return e;
    }
    const minus = v => String(v).replace('-', '−');

    let gKey = 'Oh', l = 2, sel = null;   // sel: index of the irrep whose sum is shown

    /* controls */
    const top = el('div', 'pgd-top', root);
    const rowG = el('div', 'pgd-row', top); el('span', 'pgd-key', rowG, 'Point group');
    const segG = el('div', 'pgd-seg', rowG);
    const gBtn = {};
    for (const k of Object.keys(GROUPS)) {
      const b = el('button', 'pill', segG, html(GROUPS[k].title)); b.type = 'button';
      b.addEventListener('click', () => { gKey = k; sel = null; update(); });
      gBtn[k] = b;
    }
    const rowL = el('div', 'pgd-row', top); el('span', 'pgd-key', rowL, 'Shell');
    const segL = el('div', 'pgd-seg', rowL);
    const lBtn = SHELL.map((s, k) => {
      const b = el('button', 'pill', segL, s + ' <span class="pgd-sm">(l = ' + k + ')</span>'); b.type = 'button';
      b.addEventListener('click', () => { l = k; sel = null; update(); });
      return b;
    });

    const grid = el('div', 'pgd-grid', root);
    const pT = el('section', 'pgd-panel pgd-tab', grid);
    const hT = el('h4', '', pT);
    const tWrap = el('div', 'pgd-scroll', pT);
    el('p', 'pgd-hint', pT, 'Click a row (an irreducible representation) to see its reduction sum.');
    const pD = el('section', 'pgd-panel', grid);
    el('h4', '', pD, 'Splitting of the 2l + 1 states (degeneracies only)');
    const result = el('p', 'pgd-result', pD);
    const cv = el('canvas', '', pD);
    const note = el('p', 'pgd-hint', pD);
    const pS = el('section', 'pgd-panel pgd-wide', grid);
    el('h4', '', pS, 'Reduction formula, Eq. (4): n<sub>i</sub> = (1/h) Σ<sub>classes</sub> |C| χ<sub>l</sub>(C) χ<sub>i</sub>(C)');
    const sumBox = el('div', 'pgd-sum', pS);
    const pC = el('section', 'pgd-panel pgd-wide', grid);
    el('h4', '', pC, 'Character of the l representation per class: rotation by α, Eq. (9), times the parity (−1)<sup>l</sup> for improper operations');
    const cWrap = el('div', 'pgd-scroll', pC);

    let COL = {};
    function colours() {
      const v = n => kit.cssVar(n);
      COL = { panel: v('--panel'), ink: v('--ink'), body: v('--body'), muted: v('--muted'), rule: v('--rule'), acc: v('--accent'), spin: v('--spin'), charge: v('--charge') };
    }

    function cell(tr, tag, h, cls) { const c = el(tag, cls || '', tr, h); return c; }

    function update() {
      const G = GROUPS[gKey], D = decompose(G, l);
      for (const k in gBtn) gBtn[k].setAttribute('aria-pressed', String(k === gKey));
      lBtn.forEach((b, k) => b.setAttribute('aria-pressed', String(k === l)));
      if (sel === null || sel >= G.irreps.length) sel = Math.max(0, D.n.findIndex(x => x.n > 0));

      hT.innerHTML = 'Character table of ' + html(G.title) + ' (' + html(G.note) +
        '), order h = ' + G.h + ', ' + G.classes.length + ' classes';

      /* character table with the reducible representation and the multiplicities */
      tWrap.textContent = '';
      const tb = el('table', 'pgd-table', tWrap);
      const th = el('thead', '', tb), hr = el('tr', '', th);
      cell(hr, 'th', html(G.title), 'pgd-corner');
      G.classes.forEach(c => cell(hr, 'th', (c.n > 1 ? c.n : '') + html(c.lab.replace(' = C_4^2', ''))));
      cell(hr, 'th', 'n<sub>i</sub>', 'pgd-n');
      const body = el('tbody', '', tb);
      G.irreps.forEach((ir, i) => {
        const tr = el('tr', 'pgd-irrep' + (i === sel ? ' pgd-sel' : '') + (D.n[i].n ? ' pgd-in' : ''), body);
        tr.tabIndex = 0; tr.setAttribute('role', 'button');
        tr.setAttribute('aria-label', 'show the reduction sum for ' + ir.lab.replace(/[_{}]/g, ''));
        cell(tr, 'th', html(ir.lab));
        ir.chi.forEach(x => cell(tr, 'td', minus(x)));
        cell(tr, 'td', String(D.n[i].n), 'pgd-n');
        const pick = () => { sel = i; update(); };
        tr.addEventListener('click', pick);
        tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      });
      const foot = el('tfoot', '', tb), fr = el('tr', 'pgd-red', foot);
      cell(fr, 'th', 'χ<sub>l</sub> (' + SHELL[l] + ')');
      D.red.forEach(x => cell(fr, 'td', minus(x)));
      cell(fr, 'td', '', 'pgd-n');

      /* worked sum for the selected irrep */
      const ir = G.irreps[sel], S = D.n[sel];
      sumBox.textContent = '';
      const line1 = el('p', 'pgd-eq', sumBox);
      const parts = G.classes.map((c, k) => {
        const t = c.n + '·(' + minus(D.red[k]) + ')·(' + minus(ir.chi[k]) + ')';
        return '<span class="pgd-term' + (S.terms[k] ? '' : ' pgd-zero') + '" title="' + c.lab.replace(/[_{}^]/g, '') + '">' + t + '</span>';
      });
      line1.innerHTML = 'n(' + html(ir.lab) + ') = (1/' + G.h + ') [ ' + parts.join(' + ') + ' ]';
      el('p', 'pgd-eq', sumBox, '= (1/' + G.h + ') [ ' + S.terms.map(minus).join(' + ').replace(/\+ −/g, '− ') + ' ] = ' +
        minus(S.sum) + '/' + G.h + ' = <b>' + S.n + '</b>');
      el('p', 'pgd-hint', sumBox, 'Each term: class size |C| · χ<sub>l</sub>(C) · χ<sub>i</sub>(C), classes in the order of the table. ' +
        'The characters of these groups are real, so no complex conjugation is needed.');

      /* how chi_l is obtained per class */
      cWrap.textContent = '';
      const ct = el('table', 'pgd-table pgd-chi', cWrap);
      const ch = el('tr', '', el('thead', '', ct));
      ['class', 'as rotation', 'α', 'χ(α), Eq. (9)', 'parity', 'χ<sub>l</sub>'].forEach(h => cell(ch, 'th', h));
      const cb = el('tbody', '', ct);
      G.classes.forEach((c, k) => {
        const tr = el('tr', '', cb);
        cell(tr, 'th', (c.n > 1 ? c.n : '') + html(c.lab));
        cell(tr, 'td', c.imp ? html(c.as) : 'proper');
        cell(tr, 'td', c.a + '°');
        const x = Math.round(chiRot(l, c.a));
        cell(tr, 'td', c.a === 0 ? '2l + 1 = ' + (2 * l + 1) : 'sin(' + (2 * l + 1) * c.a / 2 + '°)/sin(' + c.a / 2 + '°) = ' + minus(x), 'pgd-f');
        cell(tr, 'td', c.imp ? '(−1)<sup>' + l + '</sup> = ' + (l % 2 ? '−1' : '+1') : '', 'pgd-p');
        cell(tr, 'td', minus(D.red[k]), 'pgd-v');
      });

      /* result line */
      const terms = [];
      G.irreps.forEach((ir, i) => { const n = D.n[i].n; if (n) terms.push((n > 1 ? n + ' ' : '') + html(ir.lab)); });
      result.innerHTML = 'Γ<sub>l=' + l + '</sub> = ' + terms.join(' ⊕ ') + ' <span class="pgd-sm">(' + (2 * l + 1) + ' = ' +
        G.irreps.flatMap((ir, i) => D.n[i].n ? [(D.n[i].n > 1 ? D.n[i].n + '·' : '') + ir.chi[0]] : []).join(' + ') + ')</span>';
      note.innerHTML = 'Symmetry fixes the degeneracies, not the order or the size of the splittings: the vertical order here is the order of the table. ' +
        (G.inv ? 'With inversion, Y<sub>lm</sub> has parity (−1)<sup>l</sup>: every irreducible representation in an even-l shell is g, in an odd-l shell u.' : '');
      levels = [];
      G.irreps.forEach((ir, i) => { for (let k = 0; k < D.n[i].n; k++) levels.push({ lab: ir.lab, d: ir.chi[0], i }); });
      draw();
    }

    /* level-count diagram */
    let levels = [];
    function rich(ctx, s, x, y, size) {   // left aligned text with _x / _{..} subscripts, y = baseline
      const re = /_\{([^}]*)\}|_(.)/g; let last = 0, m, X = x;
      const put = (t, sub) => { ctx.font = (sub ? Math.round(size * 0.75) : size) + 'px ' + FONT; ctx.fillText(t, X, y + (sub ? size * 0.28 : 0)); X += ctx.measureText(t).width; };
      while ((m = re.exec(s))) { if (m.index > last) put(s.slice(last, m.index), false); put(m[1] || m[2], true); last = re.lastIndex; }
      if (last < s.length) put(s.slice(last), false);
      return X - x;
    }
    function draw() {
      const N = 2 * l + 1, rowH = 26, H = Math.max(120, 24 + levels.length * rowH + 10);
      cv.style.height = H + 'px';
      const dpr = window.devicePixelRatio || 1, W = cv.clientWidth;
      if (!W) return;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = COL.panel; ctx.fillRect(0, 0, W, H);
      ctx.textBaseline = 'alphabetic';
      const box = Math.min(12, Math.max(6, (W * 0.36 - 8) / N - 3)), gap = 3;
      const leftW = N * (box + gap) - gap, x0 = 6;
      const yMid = H / 2, rx = Math.max(x0 + leftW + 40, W * 0.5);
      // spherical level
      ctx.fillStyle = COL.muted; ctx.font = '12px ' + FONT;
      ctx.fillText('spherical, ' + N + ' states', x0, yMid - 12);
      const st = (x, y, d, col, hl) => {
        for (let k = 0; k < d; k++) {
          ctx.fillStyle = col; ctx.globalAlpha = hl ? 1 : 0.75;
          ctx.fillRect(x + k * (box + gap), y - 2, box, 4);
        }
        ctx.globalAlpha = 1;
      };
      st(x0, yMid, N, COL.ink, true);
      const y0 = (H - levels.length * rowH) / 2 + rowH / 2;
      levels.forEach((lv, k) => {
        const y = y0 + k * rowH, hl = lv.i === sel;
        ctx.strokeStyle = hl ? COL.acc : COL.muted; ctx.lineWidth = hl ? 1.5 : 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(x0 + leftW + 4, yMid); ctx.lineTo(rx - 6, y); ctx.stroke(); ctx.setLineDash([]);
        st(rx, y, lv.d, hl ? COL.acc : COL.spin, hl);
        ctx.fillStyle = hl ? COL.acc : COL.ink;
        rich(ctx, lv.lab, rx + lv.d * (box + gap) + 6, y + 5, 14);
        ctx.fillStyle = COL.muted; ctx.font = '11px ' + FONT;
        ctx.textAlign = 'right'; ctx.fillText('×' + lv.d, W - 4, y + 4); ctx.textAlign = 'left';
      });
    }

    colours();
    update();
    document.addEventListener('themechange', () => { colours(); draw(); });
    let rw = 0;
    new ResizeObserver(() => { if (cv.clientWidth !== rw) { rw = cv.clientWidth; draw(); } }).observe(cv);
  };

  // pure data and functions, for the verification script (not used by the page)
  window.Sims[NAME]._test = { GROUPS, chiRot, chiL, decompose };
})();
