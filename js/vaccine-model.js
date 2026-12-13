// Calculator for the simulated vaccine market model.
// All inputs below are simulated (made-up numbers). It uses the same formulas as my Excel model:
//   doses(year) = doses_2024 x (1 + growth + adjustment)^(year - 2024)
//   value(year) = doses(year) x price x (1 + price change of the class)^(year - 2024)
(function () {
  'use strict';

  var BASE_YEAR = 2024;
  var YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];
  var DEFAULTS = { adj: 0, p1: 0, p2: 0, fx: 7.8, cur: 'RMB' };
  var MINUS = '−';

  // Simulated inputs: vaccine, class, doses in 2024 (million), price (RMB per dose), annual volume growth (%).
  var INPUTS = [
    ['Hepatitis B', 'Class I', 30, 10, -3],
    ['DTaP', 'Class I', 40, 15, -2],
    ['MMR', 'Class I', 35, 20, -1],
    ['Japanese encephalitis', 'Class I', 45, 12, -1],
    ['Polio (IPV)', 'Class I', 25, 30, -4],
    ['Meningococcal polysaccharide', 'Class I', 60, 8, -5],
    ['Rabies', 'Class II', 80, 60, -2],
    ['Influenza', 'Class II', 70, 80, 6],
    ['Pneumococcal conjugate (PCV13)', 'Class II', 12, 450, 4],
    ['HPV', 'Class II', 20, 350, 5],
    ['Varicella', 'Class II', 25, 120, 1],
    ['Herpes zoster', 'Class II', 2, 1300, 12],
    ['Rotavirus', 'Class II', 15, 150, 3],
    ['EV71', 'Class II', 14, 180, -2]
  ];

  var app = document.getElementById('vm-app');
  if (!app) return;

  var el = {
    adj: document.getElementById('vm-adj'),
    p1: document.getElementById('vm-p1'),
    p2: document.getElementById('vm-p2'),
    fx: document.getElementById('vm-fx'),
    curRmb: document.getElementById('vm-cur-rmb'),
    curEur: document.getElementById('vm-cur-eur'),
    adjOut: document.getElementById('vm-adj-out'),
    p1Out: document.getElementById('vm-p1-out'),
    p2Out: document.getElementById('vm-p2-out'),
    reset: document.getElementById('vm-reset'),
    live: document.getElementById('vm-live'),
    results: document.getElementById('vm-results'),
    v24: document.getElementById('vm-v24'),
    v30: document.getElementById('vm-v30'),
    cagr: document.getElementById('vm-cagr'),
    share: document.getElementById('vm-share'),
    unit24: document.getElementById('vm-unit24'),
    unit30: document.getElementById('vm-unit30'),
    doses: document.getElementById('vm-doses'),
    chartTitle: document.getElementById('vm-chart-title'),
    chart: document.getElementById('vm-chart'),
    chartData: document.getElementById('vm-chart-data'),
    chart2Title: document.getElementById('vm-chart2-title'),
    chart2: document.getElementById('vm-chart2'),
    chart2Data: document.getElementById('vm-chart2-data'),
    tableBody: document.getElementById('vm-table-body'),
    tableHead: document.getElementById('vm-table-head')
  };

  var rows = INPUTS.map(function (r) {
    return { vaccine: r[0], cls: r[1], doses: r[2], price: r[3], growth: r[4] / 100 };
  });
  var liveTimer = null;
  var current = null;

  // ---- state ----
  function num(input, fallback) {
    var v = parseFloat(input.value);
    return isFinite(v) ? v : fallback;
  }
  function readState() {
    var fx = num(el.fx, DEFAULTS.fx);
    if (fx <= 0) fx = DEFAULTS.fx;
    return {
      adj: num(el.adj, 0) / 100,
      p1: num(el.p1, 0) / 100,
      p2: num(el.p2, 0) / 100,
      fx: fx,
      cur: el.curEur.checked ? 'EUR' : 'RMB'
    };
  }

  // ---- model (same formulas as the Excel file) ----
  function compute(s) {
    var val = rows.map(function (r) {
      var pc = r.cls === 'Class I' ? s.p1 : s.p2;
      return YEARS.map(function (y) {
        var n = y - BASE_YEAR;
        var doses = r.doses * Math.pow(1 + r.growth + s.adj, n);
        return doses * r.price * Math.pow(1 + pc, n);
      });
    });
    var sumClass = function (cls) {
      return YEARS.map(function (y, i) {
        var t = 0;
        rows.forEach(function (r, k) { if (r.cls === cls) t += val[k][i]; });
        return t;
      });
    };
    var v1 = sumClass('Class I'), v2 = sumClass('Class II');
    var tot = v1.map(function (a, i) { return a + v2[i]; });
    var last = YEARS.length - 1, span = YEARS[last] - YEARS[0];
    var cagr = function (a) { return Math.pow(a[last] / a[0], 1 / span) - 1; };
    var totalDoses24 = rows.reduce(function (t, r) { return t + r.doses; }, 0);
    return {
      val: val, v1: v1, v2: v2, tot: tot,
      cagr: cagr(tot), cagr1: cagr(v1), cagr2: cagr(v2),
      share2: v2[last] / tot[last],
      doses24: totalDoses24,
      vcagr: val.map(cagr)
    };
  }

  // ---- formatting ----
  var nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  var nf1 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  function money(x, s) { return nf0.format(s.cur === 'EUR' ? x / s.fx : x); }
  function pct(x, d) {
    var t = (Math.abs(x) * 100).toFixed(d);
    if (parseFloat(t) === 0) return t + '%';
    return (x < 0 ? MINUS : '') + t + '%';
  }
  function signed(x, unit, d) {
    var t = Math.abs(x).toFixed(d);
    var sign = parseFloat(t) === 0 ? '' : (x > 0 ? '+' : MINUS);
    return sign + t + unit;
  }
  function unitLabel(s) { return s.cur + ' million'; }

  // ---- rendering ----
  function svgEl(name, attrs, text) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // Both charts are drawn at the size they are shown (1 SVG unit = 1 screen pixel),
  // so their text stays at 13 px and is never scaled up.
  var FONT = 13;
  function boxWidth(node) {
    var w = Math.floor(node.clientWidth);
    return w > 0 ? w : 320;
  }
  function textW(str, bold) { return str.length * (bold ? 7.9 : 7.3); }

  function drawYearChart(m, s) {
    var conv = function (x) { return s.cur === 'EUR' ? x / s.fx : x; };
    var W = Math.max(240, boxWidth(el.chart)), H = 300;
    var padL = 8, padR = 8, top = 44, bottom = 30;
    var base = H - bottom, plotH = base - top;
    var slot = (W - padL - padR) / YEARS.length;
    var colW = Math.min(46, slot * 0.64);
    var maxTot = Math.max.apply(null, m.tot.map(conv));
    var k = plotH / maxTot;
    var longest = textW(money(Math.max.apply(null, m.tot), s), true);
    var stagger = slot < longest + 6;
    var svg = svgEl('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', focusable: 'false' });

    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var gy = base - plotH * f;
      svg.appendChild(svgEl('line', { x1: padL, y1: gy, x2: W - padR, y2: gy, class: 'vm-grid' }));
    });
    var prevY = 0;
    YEARS.forEach(function (y, i) {
      var cx = padL + slot * (i + 0.5);
      var h1 = conv(m.v1[i]) * k, h2 = conv(m.v2[i]) * k;
      svg.appendChild(svgEl('rect', { x: cx - colW / 2, y: base - h1, width: colW, height: h1, class: 'vm-c1' }));
      svg.appendChild(svgEl('rect', { x: cx - colW / 2, y: base - h1 - h2, width: colW, height: h2, class: 'vm-c2' }));
      var ly = base - h1 - h2 - 7;
      if (stagger && i % 2 === 1) { ly = Math.min(ly, prevY) - 17; }
      prevY = ly;
      svg.appendChild(svgEl('text', { x: cx, y: ly, 'text-anchor': 'middle', 'font-size': FONT, 'font-weight': 700 }, money(m.tot[i], s)));
      svg.appendChild(svgEl('text', { x: cx, y: base + 20, 'text-anchor': 'middle', 'font-size': FONT, 'font-weight': 600 }, String(y)));
    });
    svg.appendChild(svgEl('line', { x1: padL, y1: base, x2: W - padR, y2: base, class: 'vm-axis' }));
    el.chart.replaceChildren(svg);

    var tb = '';
    YEARS.forEach(function (y, i) {
      tb += '<tr><th scope="row">' + y + '</th><td>' + money(m.v1[i], s) + '</td><td>' + money(m.v2[i], s) + '</td><td>' + money(m.tot[i], s) + '</td></tr>';
    });
    el.chartData.innerHTML =
      '<caption>Market value by class and year, ' + unitLabel(s) + '</caption>' +
      '<thead><tr><th scope="col">Year</th><th scope="col">Class I</th><th scope="col">Class II</th><th scope="col">Total</th></tr></thead><tbody>' + tb + '</tbody>';
    el.chartTitle.textContent = 'Market value by year, by class (' + unitLabel(s) + ')';
  }

  function wrapLabel(name, maxChars) {
    var words = name.split(' '), lines = [], cur = '';
    words.forEach(function (w) {
      if (cur && (cur + ' ' + w).length > maxChars) { lines.push(cur); cur = w; }
      else { cur = cur ? cur + ' ' + w : w; }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function drawVaccineChart(m, s) {
    var conv = function (x) { return s.cur === 'EUR' ? x / s.fx : x; };
    var last = YEARS.length - 1;
    var order = rows.map(function (r, k) { return k; })
      .sort(function (a, b) { return m.val[b][last] - m.val[a][last]; })
      .slice(0, 8);
    var W = Math.max(280, boxWidth(el.chart2));
    var labelW = W < 400 ? 122 : 176, tagW = 26, valueW = 52, pad = 4;
    var barX = labelW + tagW + 6, plotW = W - barX - valueW - pad;
    var rowH = 36, barH = 14, top = 4, H = top + order.length * rowH;
    var maxV = Math.max.apply(null, order.map(function (k) { return Math.max(m.val[k][0], m.val[k][last]); }).map(conv));
    var scale = plotW / maxV;
    var svg = svgEl('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', focusable: 'false' });
    var maxChars = Math.floor(labelW / 7.3);

    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      svg.appendChild(svgEl('line', { x1: barX + plotW * f, y1: top, x2: barX + plotW * f, y2: H - 4, class: 'vm-grid' }));
    });
    svg.appendChild(svgEl('line', { x1: barX, y1: top, x2: barX, y2: H - 4, class: 'vm-axis' }));
    order.forEach(function (k, i) {
      var r = rows[k], y0 = top + i * rowH + 3;
      var mid = y0 + barH + 0.5;
      var lines = wrapLabel(r.vaccine, maxChars);
      lines.forEach(function (line, li) {
        var ty = mid + 4.5 - (lines.length - 1) * 8 + li * 16;
        svg.appendChild(svgEl('text', { x: labelW, y: ty, 'text-anchor': 'end', 'font-size': FONT, 'font-weight': 600 }, line));
      });
      var tag = r.cls === 'Class I' ? 'I' : 'II';
      svg.appendChild(svgEl('rect', { x: labelW + 5, y: mid - 9, width: tagW - 4, height: 18, rx: 4, class: 'vm-tagbox' }));
      svg.appendChild(svgEl('text', { x: labelW + 5 + (tagW - 4) / 2, y: mid + 4.5, 'text-anchor': 'middle', 'font-size': FONT, 'font-weight': 700 }, tag));
      var w24 = conv(m.val[k][0]) * scale, w30 = conv(m.val[k][last]) * scale;
      svg.appendChild(svgEl('rect', { x: barX, y: y0, width: Math.max(w24, 1), height: barH, class: 'vm-c1' }));
      svg.appendChild(svgEl('text', { x: barX + w24 + 5, y: y0 + barH - 2, 'font-size': FONT, 'font-weight': 500 }, money(m.val[k][0], s)));
      svg.appendChild(svgEl('rect', { x: barX, y: y0 + barH + 1, width: Math.max(w30, 1), height: barH, class: 'vm-c2' }));
      svg.appendChild(svgEl('text', { x: barX + w30 + 5, y: y0 + 2 * barH - 1, 'font-size': FONT, 'font-weight': 700 }, money(m.val[k][last], s)));
    });
    el.chart2.replaceChildren(svg);

    var tb = '';
    order.forEach(function (k) {
      tb += '<tr><th scope="row">' + rows[k].vaccine + ' (' + rows[k].cls + ')</th><td>' + money(m.val[k][0], s) + '</td><td>' + money(m.val[k][last], s) + '</td></tr>';
    });
    el.chart2Data.innerHTML =
      '<caption>The 8 vaccines with the largest value in 2030, ' + unitLabel(s) + '</caption>' +
      '<thead><tr><th scope="col">Vaccine</th><th scope="col">2024</th><th scope="col">2030</th></tr></thead><tbody>' + tb + '</tbody>';
    el.chart2Title.textContent = 'Value by vaccine, 2024 vs 2030 (' + unitLabel(s) + ')';
  }

  function drawCharts() {
    if (!current) return;
    drawYearChart(current.m, current.s);
    drawVaccineChart(current.m, current.s);
  }

  function cell(tag, text, cls, attrs) {
    var c = document.createElement(tag);
    c.textContent = text;
    if (cls) c.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { c.setAttribute(k, attrs[k]); });
    return c;
  }

  function drawTable(m, s) {
    var u = unitLabel(s);
    el.tableHead.replaceChildren();
    var hr = document.createElement('tr');
    hr.appendChild(cell('th', 'Vaccine', '', { scope: 'col' }));
    hr.appendChild(cell('th', '2024 value (' + u + ')', 'num', { scope: 'col' }));
    hr.appendChild(cell('th', '2030 value (' + u + ')', 'num', { scope: 'col' }));
    hr.appendChild(cell('th', 'CAGR 2024 to 2030', 'num', { scope: 'col' }));
    el.tableHead.appendChild(hr);

    var frag = document.createDocumentFragment();
    var last = YEARS.length - 1;
    rows.forEach(function (r, k) {
      var tr = document.createElement('tr');
      var th = cell('th', r.vaccine, '', { scope: 'row' });
      var sub = document.createElement('span');
      sub.className = 'vm-class';
      sub.textContent = r.cls;
      th.appendChild(sub);
      tr.appendChild(th);
      tr.appendChild(cell('td', money(m.val[k][0], s), 'num'));
      tr.appendChild(cell('td', money(m.val[k][last], s), 'num'));
      tr.appendChild(cell('td', pct(m.vcagr[k], 2), 'num'));
      frag.appendChild(tr);
    });
    [['Class I', m.v1, m.cagr1], ['Class II', m.v2, m.cagr2], ['Total', m.tot, m.cagr]].forEach(function (g) {
      var tr = document.createElement('tr');
      tr.className = 'vm-total';
      tr.appendChild(cell('th', g[0], '', { scope: 'row' }));
      tr.appendChild(cell('td', money(g[1][0], s), 'num'));
      tr.appendChild(cell('td', money(g[1][last], s), 'num'));
      tr.appendChild(cell('td', pct(g[2], 2), 'num'));
      frag.appendChild(tr);
    });
    el.tableBody.replaceChildren(frag);
  }

  function render() {
    var s = readState();
    var m = compute(s);
    var last = YEARS.length - 1;

    Array.prototype.forEach.call(document.querySelectorAll('.vm-field input[type="range"]'), function (r) {
      r.style.setProperty('--fill', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
    });
    el.adjOut.textContent = signed(s.adj * 100, ' percentage points', 1);
    el.p1Out.textContent = signed(s.p1 * 100, '%', 1) + ' a year';
    el.p2Out.textContent = signed(s.p2 * 100, '%', 1) + ' a year';

    el.v24.textContent = money(m.tot[0], s);
    el.v30.textContent = money(m.tot[last], s);
    el.unit24.textContent = unitLabel(s);
    el.unit30.textContent = unitLabel(s);
    el.cagr.textContent = pct(m.cagr, 2);
    el.share.textContent = pct(m.share2, 1);
    el.doses.textContent = nf1.format(m.doses24);

    current = { m: m, s: s };
    drawCharts();
    drawTable(m, s);

    var msg = 'Market value in 2030: ' + s.cur + ' ' + money(m.tot[last], s) + ' million. ' +
      'CAGR 2024 to 2030: ' + pct(m.cagr, 2) + '. Class II share in 2030: ' + pct(m.share2, 1) + '.';
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () { el.live.textContent = msg; }, 600);
  }

  function reset() {
    el.adj.value = DEFAULTS.adj;
    el.p1.value = DEFAULTS.p1;
    el.p2.value = DEFAULTS.p2;
    el.fx.value = DEFAULTS.fx;
    el.curRmb.checked = true;
    render();
  }

  function init() {
    [el.adj, el.p1, el.p2, el.fx, el.curRmb, el.curEur].forEach(function (c) {
      c.addEventListener('input', render);
      c.addEventListener('change', render);
    });
    el.reset.addEventListener('click', reset);
    app.classList.add('vm-ready');
    el.results.hidden = false;
    render();

    // Redraw the charts at their new size when the layout changes.
    if (window.ResizeObserver) {
      var widths = [el.chart.clientWidth, el.chart2.clientWidth], frame = null;
      var ro = new ResizeObserver(function () {
        var now = [el.chart.clientWidth, el.chart2.clientWidth];
        if (now[0] === widths[0] && now[1] === widths[1]) return;
        widths = now;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(drawCharts);
      });
      ro.observe(el.chart);
      ro.observe(el.chart2);
    } else {
      window.addEventListener('resize', drawCharts);
    }
  }

  init();
})();
