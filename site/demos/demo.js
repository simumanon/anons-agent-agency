/* Small demo engine: one config per demo page (window.DEMO). Data lives only in this browser. */
(function () {
  'use strict';
  var C = window.DEMO, KEY = 'aa-demo:' + C.id + ':v1', S;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s._v === C.version) return s; } catch (e) {} var d = clone(C.seed); d._v = C.version; d.ui = d.ui || {}; return d; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  S = load();

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function tk(n) {
    n = Math.round(+n || 0); var neg = n < 0, s = String(Math.abs(n)), last = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last = ',' + last; rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    return (neg ? '−' : '') + '৳' + rest + last;
  }
  function num(n) { return tk(n).replace('৳', ''); }
  function today() { var d = new Date(); return (d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')); }
  function addDays(iso, n) { var d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return (d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')); }
  function addMonths(iso, n) { var d = new Date(iso + 'T00:00:00'); d.setMonth(d.getMonth() + n); return (d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')); }
  function fdate(iso) { if (!iso) return ''; var d = new Date(iso + 'T00:00:00'); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function nextNo(prefix, list) { return prefix + '-' + String((list.length || 0) + 1001); }
  function sum(arr, f) { return arr.reduce(function (a, x) { return a + (+(typeof f === 'function' ? f(x) : x[f]) || 0); }, 0); }
  function by(arr, k, v) { for (var i = 0; i < arr.length; i++) if (arr[i][k] == v) return arr[i]; return null; }

  var U = {
    esc: esc, tk: tk, num: num, today: today, addDays: addDays, addMonths: addMonths, fdate: fdate, nextNo: nextNo, sum: sum, by: by,
    attrs: function (d) { var o = ''; for (var k in d) o += ' data-' + k + '="' + esc(d[k]) + '"'; return o; },
    btn: function (label, act, data, cls, disabled) { return '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '"' + U.attrs(data || {}) + (disabled ? ' disabled' : '') + '>' + label + '</button>'; },
    badge: function (t, tone) { return '<span class="b ' + (tone || '') + '">' + esc(t) + '</span>'; },
    kpis: function (a) { return '<div class="kpis">' + a.map(function (k) { return '<div class="kpi"><span>' + esc(k[0]) + '</span><b>' + k[1] + '</b>' + (k[2] ? '<small>' + k[2] + '</small>' : '') + '</div>'; }).join('') + '</div>'; },
    card: function (title, body, extra) { return '<div class="card">' + (title ? '<h3><span>' + title + '</span>' + (extra || '') + '</h3>' : '') + body + '</div>'; },
    table: function (cols, rows, opt) {
      opt = opt || {};
      if (!rows.length) return '<p class="muted">' + (opt.empty || 'Nothing here yet.') + '</p>';
      var h = '<div class="tw"><table><thead><tr>' + cols.map(function (c) { return '<th class="' + (c.n ? 'n' : '') + '">' + esc(c.l) + '</th>'; }).join('') + '</tr></thead><tbody>';
      rows.forEach(function (r) {
        h += '<tr' + (r._tot ? ' class="tot"' : '') + '>' + cols.map(function (c) { var v = c.f ? c.f(r) : esc(r[c.k]); return '<td class="' + (c.n ? 'n' : '') + '">' + (v == null ? '' : v) + '</td>'; }).join('') + '</tr>';
      });
      return h + '</tbody></table></div>';
    },
    bars: function (items, fmt, cls) {
      var max = Math.max.apply(null, items.map(function (i) { return Math.abs(i[1]); }).concat([1]));
      return '<div class="bars">' + items.map(function (i) { return '<div><span>' + esc(i[0]) + '</span><i class="' + (i[2] || cls || '') + '" style="width:' + Math.max(2, Math.abs(i[1]) / max * 100) + '%"></i><b>' + (fmt ? fmt(i[1]) : i[1]) + '</b></div>'; }).join('') + '</div>';
    },
    form: function (name, fields, submit, data) {
      return '<form class="f" data-form="' + name + '"' + U.attrs(data || {}) + '>' + fields.map(function (f) {
        var v = f.v == null ? '' : f.v, inp;
        if (f.t === 'select') inp = '<select name="' + f.n + '"' + (f.req === false ? '' : ' required') + '>' + f.o.map(function (o) { var val = Array.isArray(o) ? o[0] : o, lab = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(val) + '"' + (String(val) === String(v) ? ' selected' : '') + '>' + esc(lab) + '</option>'; }).join('') + '</select>';
        else inp = '<input name="' + f.n + '" type="' + (f.t || 'text') + '" value="' + esc(v) + '"' + (f.min != null ? ' min="' + f.min + '"' : '') + (f.step ? ' step="' + f.step + '"' : '') + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + (f.req === false ? '' : ' required') + '>';
        return '<label>' + esc(f.l) + inp + '</label>';
      }).join('') + '<div><button class="btn" type="submit">' + esc(submit || 'Save') + '</button></div></form>';
    }
  };
  window.U = U;

  var toastT;
  function toast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2200); }
  var ctx = { toast: toast, go: function (v) { location.hash = v; }, render: render };

  function current() { var h = location.hash.slice(1); return by(C.views, 'id', h) || C.views[0]; }
  function render() {
    var v = current();
    document.getElementById('nav').innerHTML = C.views.map(function (x) { return '<a href="#' + x.id + '" class="' + (x === v ? 'on' : '') + '"' + (x === v ? ' aria-current="page"' : '') + '>' + esc(x.label) + '</a>'; }).join('');
    var m = document.getElementById('main');
    m.innerHTML = '<h1>' + esc(v.title || v.label) + '</h1>' + (v.sub ? '<p class="sub">' + v.sub + '</p>' : '') + v.render(S, U, ctx);
    document.title = (v.title || v.label) + ' · ' + C.name + ' demo';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === '_reset') { try { localStorage.removeItem(KEY); } catch (er) {} S = load(); render(); toast('Sample data loaded again'); return; }
    var fn = C.actions && C.actions[a]; if (!fn) return;
    var msg = fn(S, b.dataset, ctx); save(); render(); if (msg) toast(msg);
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault();
    var fn = C.forms && C.forms[f.getAttribute('data-form')]; if (!fn) return;
    var d = {}; new FormData(f).forEach(function (v, k) { d[k] = typeof v === 'string' ? v.trim() : v; });
    var msg = fn(S, d, ctx, f.dataset); save(); render(); if (msg) toast(msg);
  });
  document.addEventListener('change', function (e) {
    var f = e.target.closest('[data-change]'); if (!f) return;
    var fn = C.changes && C.changes[f.getAttribute('data-change')]; if (!fn) return;
    fn(S, e.target.value, ctx); save(); render();
  });
  window.addEventListener('hashchange', function () { render(); try { window.scrollTo(0, 0); } catch (er) {} });

  document.body.insertAdjacentHTML('afterbegin',
    '<div class="bar"><b>' + esc(C.name) + '<small>Demo with made-up sample data</small></b>' +
    '<a href="../#solutions">← Back to Agency by Anon’s Agent</a>' +
    '<button type="button" class="btn o s" data-act="_reset">Reset sample data</button></div>' +
    '<div class="shell"><nav class="side" id="nav" aria-label="Modules"></nav><main class="main" id="main"></main></div><div class="toast" id="toast" role="status" aria-live="polite"></div>');
  render();
})();
