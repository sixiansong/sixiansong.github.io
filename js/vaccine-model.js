// Calculator for the simulated vaccine market model.
// It reads data/vaccine-model-inputs.csv and uses the same formulas as the Excel file:
//   doses(year) = doses_2024 x (1 + growth + adjustment)^(year - 2024)
//   value(year) = doses(year) x price x (1 + price change of the class)^(year - 2024)
(function () {
  'use strict';

  var BASE_YEAR = 2024;
  var YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];
  var DEFAULTS = { adj: 0, p1: 0, p2: 0, fx: 7.8, cur: 'RMB' };
  var MINUS = '−';

  var app = document.getElementById('vm-app');
  if (!app) return;
  var csvUrl = app.getAttribute('data-csv');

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
    status: document.getElementById('vm-status'),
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
    tableBody: document.getElementById('vm-table-body'),
    tableHead: document.getElementById('vm-table-head')
  };

  var rows = [];
  var liveTimer = null;

  function showStatus(msg) {
    el.status.textContent = msg;
    el.status.hidden = !msg;
  }

  // ---- data ----
  function parseCsv(text) {
    var lines = text.replace(/\r/g, '').split('\n').filter(function (l) { return l.trim() !== ''; });
    var head = lines[0].split(',').map(function (h) { return h.trim(); });
    var idx = function (name) { return head.indexOf(name); };
    var iV = idx('vaccine'), iC = idx('class'), iD = idx('doses_2024_million'),
        iP = idx('price_rmb_per_dose'), iG = idx('annual_volume_growth_pct');
    if (iV < 0 || iC < 0 || iD < 0 || iP < 0 || iG < 0) throw new Error('Unexpected columns');
    return lines.slice(1).map(function (l) {
      var c = l.split(',');
      var r = {
        vaccine: c[iV].trim(),
        cls: c[iC].trim(),
        doses: parseFloat(c[iD]),
        price: parseFloat(c[iP]),
        growth: parseFloat(c[iG]) / 100
      };
      if (!isFinite(r.doses) || !isFinite(r.price) || !isFinite(r.growth)) throw new Error('Bad number');
      return r;
    });
  }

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
  function niceStep(max) {
    var raw = max / 5, pow = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var f = raw / pow;
    var m = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
    return m * pow;
  }

  function svgEl(name, attrs, text) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function drawChart(m, s) {
    var conv = function (x) { return s.cur === 'EUR' ? x / s.fx : x; };
    var W = 360, left = 46, plotW = 240, top = 8, rowH = 30, barH = 20;
    var H = top + YEARS.length * rowH + 44;
    var maxTot = Math.max.apply(null, m.tot.map(conv));
    var step = niceStep(maxTot);
    var axisMax = Math.ceil(maxTot / step) * step;
    var scale = plotW / axisMax;
    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', focusable: 'false' });

    for (var t = 0; t <= axisMax + step / 2; t += step) {
      var x = left + t * scale;
      svg.appendChild(svgEl('line', { x1: x, y1: top, x2: x, y2: top + YEARS.length * rowH, stroke: '#d9e2dc', 'stroke-width': 1 }));
      svg.appendChild(svgEl('text', { x: x, y: top + YEARS.length * rowH + 16, 'text-anchor': 'middle', 'font-size': 11 }, nf0.format(t)));
    }
    svg.appendChild(svgEl('text', { x: left + plotW / 2, y: H - 6, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 600 }, unitLabel(s)));
    svg.appendChild(svgEl('line', { x1: left, y1: top, x2: left, y2: top + YEARS.length * rowH, stroke: '#111', 'stroke-width': 1.5 }));

    YEARS.forEach(function (y, i) {
      var yy = top + i * rowH + (rowH - barH) / 2;
      var w1 = conv(m.v1[i]) * scale, w2 = conv(m.v2[i]) * scale;
      svg.appendChild(svgEl('text', { x: left - 6, y: yy + barH / 2 + 4, 'text-anchor': 'end', 'font-size': 12, 'font-weight': 600 }, String(y)));
      svg.appendChild(svgEl('rect', { x: left, y: yy, width: w1, height: barH, fill: '#bfe0cb', stroke: '#0a6b36', 'stroke-width': 1.5 }));
      svg.appendChild(svgEl('rect', { x: left + w1, y: yy, width: w2, height: barH, fill: '#0a6b36' }));
      svg.appendChild(svgEl('text', { x: left + w1 + w2 + 5, y: yy + barH / 2 + 4, 'font-size': 12, 'font-weight': 700 }, money(m.tot[i], s)));
    });
    el.chart.replaceChildren(svg);

    // Text alternative for screen readers: the same numbers as a table.
    var tb = '';
    YEARS.forEach(function (y, i) {
      tb += '<tr><th scope="row">' + y + '</th><td>' + money(m.v1[i], s) + '</td><td>' + money(m.v2[i], s) + '</td><td>' + money(m.tot[i], s) + '</td></tr>';
    });
    el.chartData.innerHTML =
      '<caption>Market value by class and year, ' + unitLabel(s) + '</caption>' +
      '<thead><tr><th scope="col">Year</th><th scope="col">Class I</th><th scope="col">Class II</th><th scope="col">Total</th></tr></thead><tbody>' + tb + '</tbody>';
    el.chartTitle.textContent = 'Market value by year, Class I and Class II (' + unitLabel(s) + ')';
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

    drawChart(m, s);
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

  function init(data) {
    rows = data;
    [el.adj, el.p1, el.p2, el.fx, el.curRmb, el.curEur].forEach(function (c) {
      c.addEventListener('input', render);
      c.addEventListener('change', render);
    });
    el.reset.addEventListener('click', reset);
    app.classList.add('vm-ready');
    el.results.hidden = false;
    showStatus('');
    render();
  }

  showStatus('Loading the data…');
  fetch(csvUrl)
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    })
    .then(function (t) { init(parseCsv(t)); })
    .catch(function () {
      showStatus('The calculator could not load its data file. Please reload the page, or use the Excel file below, which has the same model.');
    });
})();
