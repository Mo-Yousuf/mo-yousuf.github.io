(function () {
  var box = document.getElementById("fw");
  if (!box) return;
  var base = box.dataset.base, NS = "http://www.w3.org/2000/svg";
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var LEN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], START = [];
  LEN.reduce(function (a, n) { START.push(a); return a + n; }, 0);
  var data, cur = 2, day = null, markers = [];

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function html(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function label(i) {
    var m = 11;
    while (START[m] > i) m--;
    return (i - START[m] + 1) + " " + MONTHS[m];
  }
  function fmt(v) { return v == null ? "no reading" : v.toFixed(2) + " m"; }

  box.innerHTML = "";
  var btns = html("div", "fw-buttons", box);
  btns.setAttribute("role", "group");
  btns.setAttribute("aria-label", "Choose a gauge");
  var mapBox = html("div", "fw-map", box);
  var title = html("p", "fw-title", box);
  title.setAttribute("aria-live", "polite");
  var legend = html("div", "fw-legend", box);
  [["line k2026", "2026"], ["line k2025", "2025"], ["line kmean", "Long-term mean"], ["band kp", "10th–90th percentile"], ["band kr", "Lowest to highest"]].forEach(function (r) {
    var s = html("span", "", legend);
    html("i", r[0], s);
    s.appendChild(document.createTextNode(r[1]));
  });
  var plot = html("div", "fw-plot", box);
  var tip = html("div", "fw-tip", plot);
  tip.hidden = true;
  var det = html("details", "fw-table", box);
  html("summary", "", det, "Monthly values as a table");
  var tableBox = html("div", "md-typeset__table", det);
  var svg, X, Y, W, H = 340, P = { l: 34, r: 12, t: 14, b: 24 };

  function path(a) {
    // Join across gaps of up to 7 missing days, and break the line at longer ones
    var s = "", last = -99;
    a.forEach(function (v, i) {
      if (v == null) return;
      s += (i - last <= 8 ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1);
      last = i;
    });
    return s;
  }
  function band(lo, hi) {
    return path(hi) + lo.map(function (v, i) { return [i, v]; }).reverse().map(function (q) {
      return "L" + X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1);
    }).join("") + "Z";
  }

  function draw() {
    var g = data[cur];
    if (svg) svg.remove();
    W = plot.clientWidth;
    if (!W) return;
    var tight = g.bank - g.moderate < 1;
    var top = Math.ceil(Math.max(g.bank + (tight ? 1 : 0.4), Math.max.apply(null, g.max), Math.max.apply(null, g.y2026)));
    X = function (i) { return P.l + i / 365 * (W - P.l - P.r); };
    Y = function (v) { return H - P.b - v / top * (H - P.t - P.b); };
    svg = el("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, tabindex: 0, role: "img",
      "aria-label": "Daily water level of the " + g.river + " at " + g.name + " in 2025 and 2026 against the long-term record. Use the arrow keys to read values." });
    plot.insertBefore(svg, tip);
    for (var v = 0; v <= top; v += top > 6 ? 2 : 1) {
      el("line", { x1: P.l, x2: W - P.r, y1: Y(v), y2: Y(v), class: "grid" }, svg);
      el("text", { x: P.l - 6, y: Y(v) + 4, "text-anchor": "end" }, svg, v);
    }
    MONTHS.forEach(function (m, i) {
      el("text", { x: X(START[i] + 15), y: H - 6, "text-anchor": "middle" }, svg, W < 480 ? m[0] : m);
    });
    el("path", { d: band(g.min, g.max), class: "range" }, svg);
    el("path", { d: band(g.p10, g.p90), class: "pband" }, svg);
    [["Moderate flood risk", g.moderate, "mod"], ["High flood risk", g.high, "high"], ["Bank-full", g.bank, "bank"]].forEach(function (t) {
      el("line", { x1: P.l, x2: W - P.r, y1: Y(t[1]), y2: Y(t[1]), class: "level " + t[2] }, svg);
    });
    // Labels sit at the left, where levels are low; stacked above the top line when the three levels are close together
    [["Moderate flood risk", g.moderate], ["High flood risk", g.high], ["Bank-full", g.bank]].forEach(function (t, i) {
      el("text", { x: P.l + 4, y: tight ? Y(g.bank) - 5 - 14 * i : Y(t[1]) - 4, class: "lab" }, svg, t[0] + " " + t[1] + " m");
    });
    el("path", { d: path(g.mean), class: "ln kmean" }, svg);
    el("path", { d: path(g.y2025), class: "ln k2025" }, svg);
    el("path", { d: path(g.y2026), class: "ln k2026" }, svg);
    var n = 365;
    while (n > 0 && g.y2026[n] == null) n--;
    el("circle", { cx: X(n), cy: Y(g.y2026[n]), r: 4.5, class: "last" }, svg);
    svg.cross = el("line", { y1: P.t, y2: H - P.b, class: "cross", visibility: "hidden" }, svg);
    g.lastDay = n;
    var diff = g.y2026[n] - g.mean[n];
    title.textContent = "";
    html("strong", "", title, g.river + " at " + g.name);
    title.appendChild(document.createTextNode(" · latest reading " + fmt(g.y2026[n]) + " on " + label(n) + " 2026, " +
      Math.abs(diff).toFixed(2) + " m " + (diff < 0 ? "below" : "above") + " the mean for that day · record from " + g.first));

    svg.addEventListener("pointermove", function (e) {
      var r = svg.getBoundingClientRect();
      show(Math.round((e.clientX - r.left - P.l) / (W - P.l - P.r) * 365));
    });
    svg.addEventListener("pointerdown", function (e) {
      var r = svg.getBoundingClientRect();
      show(Math.round((e.clientX - r.left - P.l) / (W - P.l - P.r) * 365));
    });
    svg.addEventListener("pointerleave", hide);
    svg.addEventListener("blur", hide);
    svg.addEventListener("focus", function () { if (day == null) show(g.lastDay); });
    svg.addEventListener("keydown", function (e) {
      var step = { ArrowLeft: -1, ArrowRight: 1, PageUp: -30, PageDown: 30 }[e.key];
      if (!step) return;
      e.preventDefault();
      show((day == null ? g.lastDay : day) + step);
    });
  }
  function hide() { day = null; tip.hidden = true; if (svg) svg.cross.setAttribute("visibility", "hidden"); }
  function show(i) {
    var g = data[cur];
    day = i = Math.max(0, Math.min(365, i));
    svg.cross.setAttribute("x1", X(i));
    svg.cross.setAttribute("x2", X(i));
    svg.cross.setAttribute("visibility", "visible");
    tip.textContent = "";
    html("div", "fw-date", tip, label(i));
    [["k2026", "2026", fmt(g.y2026[i])], ["k2025", "2025", fmt(g.y2025[i])], ["kmean", "Mean", fmt(g.mean[i])],
     ["", "10th–90th", g.p10[i].toFixed(2) + "–" + g.p90[i].toFixed(2) + " m"]].forEach(function (r) {
      var d = html("div", "", tip);
      html("i", r[0] ? "line " + r[0] : "band kp", d);
      html("strong", "", d, r[2]);
      d.appendChild(document.createTextNode(" " + r[1]));
    });
    tip.hidden = false;
    var x = X(i), w = tip.offsetWidth;
    tip.style.left = Math.max(0, x + 12 + w > W ? x - w - 12 : x + 12) + "px";
  }
  function table() {
    var g = data[cur], t = html("table"), h = html("tr", "", html("thead", "", t)), b = html("tbody", "", t);
    ["Month", "Long-term mean (m)", "2025 mean (m)", "2026 mean (m)", "2026 highest (m)"].forEach(function (c) { html("th", "", h, c); });
    function part(a, m) { return a.slice(START[m], START[m] + LEN[m]).filter(function (v) { return v != null; }); }
    // A monthly mean needs at least 20 days of readings
    function mean(a) { return a.length < 20 ? "–" : (a.reduce(function (x, y) { return x + y; }, 0) / a.length).toFixed(2); }
    MONTHS.forEach(function (m, i) {
      var r = html("tr", "", b), z = part(g.y2026, i);
      [m, mean(part(g.mean, i)), mean(part(g.y2025, i)), mean(z), z.length ? Math.max.apply(null, z).toFixed(2) : "–"].forEach(function (c) { html("td", "", r, c); });
    });
    tableBox.textContent = "";
    tableBox.appendChild(t);
  }
  function pick(i) {
    cur = i;
    hide();
    [].forEach.call(btns.children, function (b, k) { b.setAttribute("aria-pressed", k === i); });
    markers.forEach(function (m, k) { m.setStyle({ fillColor: k === i ? "#b3936b" : "#fff", radius: k === i ? 10 : 7 }); });
    draw();
    table();
  }

  fetch(base + "gauges.json").then(function (r) { return r.json(); }).then(function (d) {
    data = d;
    d.forEach(function (g, i) {
      var b = html("button", "", btns, g.name);
      b.type = "button";
      html("small", "", b, g.river);
      b.addEventListener("click", function () { pick(i); });
    });
    if (window.L) {
      var map = L.map(mapBox, { scrollWheelZoom: false, maxZoom: 13 });
      map.fitBounds(d.map(function (g) { return [g.lat, g.lon]; }), { padding: [35, 35] });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
      map.attributionControl.addAttribution("Gauge data: FAO SWALIM");
      markers = d.map(function (g, i) {
        return L.circleMarker([g.lat, g.lon], { color: "#212e37", weight: 2, fillColor: "#fff", fillOpacity: 1, radius: 7 })
          .bindTooltip(g.name, { permanent: true, direction: i === 0 ? "left" : "right", offset: [i === 0 ? -8 : 8, 0] })
          .on("click", function () { pick(i); }).addTo(map);
      });
    } else mapBox.remove();
    var want = d.map(function (g) { return "#" + g.name.toLowerCase().replace(" ", "-"); }).indexOf(location.hash);
    pick(want < 0 ? 2 : want);
    var w0 = plot.clientWidth;
    window.addEventListener("resize", function () { if (plot.clientWidth !== w0) { w0 = plot.clientWidth; hide(); draw(); } });
  }).catch(function () { title.textContent = "The gauge data could not be loaded. The figures below show the main results."; });
})();
