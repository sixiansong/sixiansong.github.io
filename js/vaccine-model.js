(function () {
        'use strict';

        /* ---------- decoration: diagonal wave pattern ---------- */
        (function waves() {
          var svg = document.getElementById('wave-svg');
          var NS = 'http://www.w3.org/2000/svg';
          var colors = ['#0000c8', '#0093d0', '#5ab0e6', '#0093d0', '#0000c8', '#5ab0e6'];
          var g = document.createElementNS(NS, 'g');
          g.setAttribute('transform', 'rotate(-16 600 280)');
          for (var i = 0; i < 22; i++) {
            var y0 = -120 + i * 34;
            var amp = 26 + (i % 5) * 7;
            var phase = i * 0.55;
            var d = '';
            for (var x = -260; x <= 1460; x += 20) {
              var y = y0 + Math.sin((x / 240) * Math.PI + phase) * amp;
              d += (x === -260 ? 'M' : 'L') + x.toFixed(0) + ' ' + y.toFixed(1) + ' ';
            }
            var p = document.createElementNS(NS, 'path');
            p.setAttribute('d', d);
            p.setAttribute('fill', 'none');
            p.setAttribute('stroke', colors[i % colors.length]);
            p.setAttribute('stroke-width', i % 4 === 0 ? 2.6 : 1.5);
            p.setAttribute('opacity', (0.34 - Math.abs(i - 9) * 0.016).toFixed(2));
            g.appendChild(p);
          }
          svg.appendChild(g);
        })();

        /* ---------- model: same formulas and simulated inputs as the Excel model ----------
           doses(year) = doses_2024 x (1 + growth + adjustment)^(year - 2024)
           value(year) = doses(year) x price x (1 + price change of the class)^(year - 2024) */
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
        var rows = INPUTS.map(function (r) {
          return { vaccine: r[0], cls: r[1], doses: r[2], price: r[3], growth: r[4] / 100 };
        });

        var el = {
          adj: document.getElementById('vm-adj'),
          p1: document.getElementById('vm-p1'),
          p2: document.getElementById('vm-p2'),
          fx: document.getElementById('vm-fx'),
          curRmb: document.getElementById('cur-rmb'),
          curEur: document.getElementById('cur-eur'),
          adjOut: document.getElementById('vm-adj-out'),
          p1Out: document.getElementById('vm-p1-out'),
          p2Out: document.getElementById('vm-p2-out'),
          reset: document.getElementById('vm-reset'),
          live: document.getElementById('vm-live'),
          kpiV24: document.getElementById('kpi-v24'),
          kpiV30: document.getElementById('kpi-v30'),
          kpiUnit24: document.getElementById('kpi-unit24'),
          kpiUnit30: document.getElementById('kpi-unit30'),
          kpiCagr: document.getElementById('kpi-cagr'),
          kpiShare: document.getElementById('kpi-share'),
          kpiDoses: document.getElementById('kpi-doses'),
          crV30: document.getElementById('cr-v30'),
          crUnit: document.getElementById('cr-unit'),
          crCagr: document.getElementById('cr-cagr'),
          tbCagr: document.getElementById('tb-cagr'),
          tbShare: document.getElementById('tb-share'),
          curveSub: document.getElementById('curve-chart-sub'),
          barsSub: document.getElementById('bars-sub'),
          tableSub: document.getElementById('table-sub'),
          curve: document.getElementById('curve-chart'),
          curveData: document.getElementById('curve-data'),
          bars: document.getElementById('bars-chart'),
          tableHead: document.getElementById('vm-table-head'),
          tableBody: document.getElementById('vm-table-body')
        };
        var currency = 'RMB';
        var current = null;
        var liveTimer = null;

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
            cur: currency
          };
        }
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
          return {
            val: val, v1: v1, v2: v2, tot: tot,
            cagr: cagr(tot), cagr1: cagr(v1), cagr2: cagr(v2),
            share2: v2[last] / tot[last],
            doses24: rows.reduce(function (t, r) { return t + r.doses; }, 0),
            vcagr: val.map(cagr)
          };
        }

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

        /* ---------- svg helpers ---------- */
        var NS = 'http://www.w3.org/2000/svg';
        function svgEl(name, attrs, text) {
          var n = document.createElementNS(NS, name);
          Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
          if (text !== undefined) n.textContent = text;
          return n;
        }
        function boxWidth(node) {
          var w = Math.floor(node.clientWidth);
          return w > 0 ? w : 320;
        }
        function smoothPath(pts) {
          if (pts.length < 3) return 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L');
          var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
          for (var i = 0; i < pts.length - 1; i++) {
            var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
            var c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
            var c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
            d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
          }
          return d;
        }

        /* ---------- curve chart: Class II thick blue, Class I grey ---------- */
        function drawCurve(m, s) {
          var conv = function (x) { return s.cur === 'EUR' ? x / s.fx : x; };
          var W = Math.max(280, boxWidth(el.curve));
          var H = W < 560 ? 320 : 380;
          var padL = 52, padR = 18, top = 46, bottom = 36;
          var base = H - bottom, plotH = base - top, plotW = W - padL - padR;
          var rawMax = Math.max.apply(null, m.v2.map(conv)) * 1.38;
          var axisStep = Math.pow(10, Math.floor(Math.log10(rawMax / 4)));
          var maxV = Math.ceil(rawMax / axisStep) * axisStep;
          var X = function (i) { return padL + plotW * (i / (YEARS.length - 1)); };
          var Y = function (v) { return base - (conv(v) / maxV) * plotH; };
          var svg = svgEl('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', focusable: 'false' });

          [0.25, 0.5, 0.75, 1].forEach(function (f) {
            var gy = base - plotH * f;
            svg.appendChild(svgEl('line', { x1: padL, y1: gy, x2: W - padR, y2: gy, stroke: '#e8eaf8', 'stroke-width': 1 }));
            svg.appendChild(svgEl('text', { x: padL - 8, y: gy + 4, 'text-anchor': 'end', 'font-size': 12, fill: '#000', 'font-weight': 500 }, nf0.format(maxV * f)));
          });

          var pts2 = YEARS.map(function (y, i) { return [X(i), Y(m.v2[i])]; });
          var pts1 = YEARS.map(function (y, i) { return [X(i), Y(m.v1[i])]; });
          var area = smoothPath(pts2) + ' L' + X(YEARS.length - 1).toFixed(1) + ' ' + base + ' L' + X(0).toFixed(1) + ' ' + base + ' Z';
          svg.appendChild(svgEl('path', { d: area, fill: 'rgba(0,147,208,0.13)' }));

          /* 2030 dashed marker */
          var x30 = X(YEARS.length - 1);
          svg.appendChild(svgEl('line', { x1: x30, y1: top - 22, x2: x30, y2: base, stroke: '#0093d0', 'stroke-width': 1.6, 'stroke-dasharray': '5 5' }));
          svg.appendChild(svgEl('text', { x: x30, y: top - 30, 'text-anchor': 'end', 'font-size': 14, 'font-weight': 800, fill: '#0000c8' }, '2030'));

          svg.appendChild(svgEl('path', { d: smoothPath(pts1), fill: 'none', stroke: '#9aa0b5', 'stroke-width': 2.6, 'stroke-linecap': 'round' }));
          svg.appendChild(svgEl('path', { d: smoothPath(pts2), fill: 'none', stroke: '#0000c8', 'stroke-width': 4.2, 'stroke-linecap': 'round' }));

          var last = YEARS.length - 1;
          [[0, m.v2[0], '#0000c8', 5], [last, m.v2[last], '#0000c8', 5.5], [0, m.v1[0], '#9aa0b5', 4], [last, m.v1[last], '#9aa0b5', 4]].forEach(function (d) {
            svg.appendChild(svgEl('circle', { cx: X(d[0]), cy: Y(d[1]), r: d[3], fill: '#fff', stroke: d[2], 'stroke-width': 3 }));
          });
          svg.appendChild(svgEl('text', { x: X(0) + 2, y: Y(m.v2[0]) - 14, 'font-size': 15, 'font-weight': 800, fill: '#0000c8' }, money(m.v2[0], s)));
          svg.appendChild(svgEl('text', { x: x30 - 10, y: Y(m.v2[last]) - 14, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 800, fill: '#0000c8' }, money(m.v2[last], s)));
          svg.appendChild(svgEl('text', { x: X(0) + 2, y: Y(m.v1[0]) - 12, 'font-size': 13.5, 'font-weight': 700, fill: '#000' }, money(m.v1[0], s)));
          svg.appendChild(svgEl('text', { x: x30 - 10, y: Y(m.v1[last]) - 12, 'text-anchor': 'end', 'font-size': 13.5, 'font-weight': 700, fill: '#000' }, money(m.v1[last], s)));

          YEARS.forEach(function (y, i) {
            svg.appendChild(svgEl('text', { x: X(i), y: base + 24, 'text-anchor': i === 0 ? 'start' : (i === last ? 'end' : 'middle'), 'font-size': 13, 'font-weight': 600, fill: '#000' }, String(y)));
          });
          svg.appendChild(svgEl('line', { x1: padL, y1: base, x2: W - padR, y2: base, stroke: '#c9cdea', 'stroke-width': 1.4 }));
          el.curve.replaceChildren(svg);

          var tb = '';
          YEARS.forEach(function (y, i) {
            tb += '<tr><th scope="row">' + y + '</th><td>' + money(m.v1[i], s) + '</td><td>' + money(m.v2[i], s) + '</td><td>' + money(m.tot[i], s) + '</td></tr>';
          });
          el.curveData.innerHTML =
            '<caption>Market value by class and year, ' + unitLabel(s) + '</caption>' +
            '<thead><tr><th scope="col">Year</th><th scope="col">Class I</th><th scope="col">Class II</th><th scope="col">Total</th></tr></thead><tbody>' + tb + '</tbody>';
        }

        /* ---------- solid bars: class totals 2024 vs 2030 ---------- */
        function drawBars(m, s) {
          var conv = function (x) { return s.cur === 'EUR' ? x / s.fx : x; };
          var last = YEARS.length - 1;
          var W = Math.max(260, boxWidth(el.bars)), H = 320;
          var padL = 10, padR = 10, top = 40, bottom = 52;
          var base = H - bottom, plotH = base - top;
          var groups = [
            { label: 'Class I', sub: 'government-funded', a: m.v1[0], b: m.v1[last] },
            { label: 'Class II', sub: 'self-paid', a: m.v2[0], b: m.v2[last] }
          ];
          var maxV = Math.max(groups[0].a, groups[0].b, groups[1].a, groups[1].b);
          var k = plotH / (conv(maxV) * 1.12);
          var slot = (W - padL - padR) / 2;
          var barW = Math.min(58, slot * 0.3);
          var svg = svgEl('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', focusable: 'false' });
          groups.forEach(function (g, gi) {
            var cx = padL + slot * (gi + 0.5);
            [[g.a, '#5ab0e6', cx - barW - 5], [g.b, '#0000c8', cx + 5]].forEach(function (bar) {
              var h = Math.max(conv(bar[0]) * k, 2);
              svg.appendChild(svgEl('rect', { x: bar[2], y: base - h, width: barW, height: h, rx: 7, fill: bar[1] }));
              svg.appendChild(svgEl('text', { x: bar[2] + barW / 2, y: base - h - 9, 'text-anchor': 'middle', 'font-size': 14.5, 'font-weight': 800, fill: '#0a1035' }, money(bar[0], s)));
            });
            svg.appendChild(svgEl('text', { x: cx, y: base + 24, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: '#0a1035' }, g.label));
            svg.appendChild(svgEl('text', { x: cx, y: base + 43, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 500, fill: '#000' }, g.sub));
          });
          svg.appendChild(svgEl('line', { x1: padL, y1: base, x2: W - padR, y2: base, stroke: '#c9cdea', 'stroke-width': 1.4 }));
          el.bars.replaceChildren(svg);
        }

        /* ---------- table ---------- */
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
          hr.appendChild(cell('th', '2024 (' + u + ')', '', { scope: 'col' }));
          hr.appendChild(cell('th', '2030 (' + u + ')', '', { scope: 'col' }));
          hr.appendChild(cell('th', 'CAGR', '', { scope: 'col' }));
          el.tableHead.appendChild(hr);

          var frag = document.createDocumentFragment();
          var last = YEARS.length - 1;
          rows.forEach(function (r, k) {
            var tr = document.createElement('tr');
            var th = cell('th', r.vaccine, '', { scope: 'row' });
            var tag = document.createElement('span');
            tag.className = 'cls-tag' + (r.cls === 'Class I' ? ' grey' : '');
            tag.textContent = r.cls === 'Class I' ? 'I' : 'II';
            th.appendChild(tag);
            tr.appendChild(th);
            tr.appendChild(cell('td', money(m.val[k][0], s)));
            tr.appendChild(cell('td', money(m.val[k][last], s)));
            tr.appendChild(cell('td', pct(m.vcagr[k], 2)));
            frag.appendChild(tr);
          });
          [['Class I', m.v1, m.cagr1], ['Class II', m.v2, m.cagr2], ['Total', m.tot, m.cagr]].forEach(function (g) {
            var tr = document.createElement('tr');
            tr.className = 'total';
            tr.appendChild(cell('th', g[0], '', { scope: 'row' }));
            tr.appendChild(cell('td', money(g[1][0], s)));
            tr.appendChild(cell('td', money(g[1][last], s)));
            tr.appendChild(cell('td', pct(g[2], 2)));
            frag.appendChild(tr);
          });
          el.tableBody.replaceChildren(frag);
        }

        /* ---------- render ---------- */
        function render() {
          var s = readState();
          var m = compute(s);
          var last = YEARS.length - 1;

          [el.adj, el.p1, el.p2].forEach(function (r) {
            r.style.setProperty('--fill', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
          });
          el.adjOut.textContent = signed(s.adj * 100, ' percentage points', 1);
          el.p1Out.textContent = signed(s.p1 * 100, '%', 1) + ' a year';
          el.p2Out.textContent = signed(s.p2 * 100, '%', 1) + ' a year';

          el.kpiV24.textContent = money(m.tot[0], s);
          el.kpiV30.textContent = money(m.tot[last], s);
          el.kpiUnit24.textContent = unitLabel(s);
          el.kpiUnit30.textContent = unitLabel(s);
          el.kpiCagr.textContent = pct(m.cagr, 2);
          el.kpiShare.textContent = pct(m.share2, 1);
          el.kpiDoses.textContent = nf1.format(m.doses24);

          el.crV30.textContent = money(m.tot[last], s);
          el.crUnit.textContent = unitLabel(s);
          el.crCagr.textContent = pct(m.cagr, 2);
          el.tbCagr.textContent = pct(m.cagr, 2);
          el.tbShare.textContent = pct(m.share2, 1);

          el.curveSub.textContent = unitLabel(s) + ' · simulated';
          el.barsSub.textContent = unitLabel(s) + ' · simulated';
          el.tableSub.textContent = 'Market value, ' + unitLabel(s) + ' · simulated';

          current = { m: m, s: s };
          drawCurve(m, s);
          drawBars(m, s);
          drawTable(m, s);

          var msg = 'Market value in 2030: ' + s.cur + ' ' + money(m.tot[last], s) + ' million. ' +
            'CAGR 2024 to 2030: ' + pct(m.cagr, 2) + '. Class II share in 2030: ' + pct(m.share2, 1) + '.';
          clearTimeout(liveTimer);
          liveTimer = setTimeout(function () { el.live.textContent = msg; }, 600);
        }

        function setCurrency(cur) {
          currency = cur;
          el.curRmb.setAttribute('aria-pressed', cur === 'RMB' ? 'true' : 'false');
          el.curEur.setAttribute('aria-pressed', cur === 'EUR' ? 'true' : 'false');
          render();
        }
        function reset() {
          el.adj.value = DEFAULTS.adj;
          el.p1.value = DEFAULTS.p1;
          el.p2.value = DEFAULTS.p2;
          el.fx.value = DEFAULTS.fx;
          setCurrency('RMB');
        }

        /* ---------- step highlighting: flow band + step blocks + control groups ---------- */
        var activeStep = 1;
        function setActiveStep(n) {
          activeStep = n;
          document.querySelectorAll('.flow-node').forEach(function (node) {
            node.classList.toggle('active', Number(node.getAttribute('data-step')) === n);
          });
          document.querySelectorAll('.step-block').forEach(function (block) {
            block.classList.toggle('active', Number(block.getAttribute('data-step')) === n);
          });
          document.querySelectorAll('.ctl-group').forEach(function (group) {
            group.classList.toggle('active', Number(group.getAttribute('data-step')) === n);
          });
        }
        document.querySelectorAll('.flow-node').forEach(function (node) {
          node.addEventListener('click', function () {
            var n = Number(node.getAttribute('data-step'));
            setActiveStep(n);
            var target = document.getElementById('step-' + n);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          });
        });
        if ('IntersectionObserver' in window) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) setActiveStep(Number(entry.target.getAttribute('data-step')));
            });
          }, { rootMargin: '-42% 0px -42% 0px' });
          document.querySelectorAll('.step-block').forEach(function (block) { io.observe(block); });
        }

        /* controls activate their step */
        [[el.adj, 2], [el.p1, 3], [el.p2, 3], [el.fx, 5]].forEach(function (pair) {
          pair[0].addEventListener('input', function () { setActiveStep(pair[1]); render(); });
          pair[0].addEventListener('focus', function () { setActiveStep(pair[1]); });
        });
        el.curRmb.addEventListener('click', function () { setActiveStep(5); setCurrency('RMB'); });
        el.curEur.addEventListener('click', function () { setActiveStep(5); setCurrency('EUR'); });
        el.reset.addEventListener('click', reset);

        setActiveStep(1);
        render();

        if (window.ResizeObserver) {
          var widths = [el.curve.clientWidth, el.bars.clientWidth], frame = null;
          var ro = new ResizeObserver(function () {
            var now = [el.curve.clientWidth, el.bars.clientWidth];
            if (now[0] === widths[0] && now[1] === widths[1]) return;
            widths = now;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(function () {
              if (current) { drawCurve(current.m, current.s); drawBars(current.m, current.s); }
            });
          });
          ro.observe(el.curve);
          ro.observe(el.bars);
        } else {
          window.addEventListener('resize', function () {
            if (current) { drawCurve(current.m, current.s); drawBars(current.m, current.s); }
          });
        }
      })();
