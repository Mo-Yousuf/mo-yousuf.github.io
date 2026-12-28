(function () {
  var box = document.getElementById("gw-map");
  if (!box || !window.L) return;
  var base = box.dataset.base;
  var bounds = [[7.96714, 42.65838], [11.53459, 49.04994]];
  var classes = [["Very low", "#d7191c"], ["Low", "#fdae61"], ["Moderate", "#ffffbf"], ["High", "#a6d96a"], ["Very high", "#1a9641"]];
  box.innerHTML = "";

  var map = L.map(box, { scrollWheelZoom: false, minZoom: 5, maxZoom: 12, maxBounds: L.latLngBounds(bounds).pad(0.6) });
  map.fitBounds(bounds);
  map.on("focus", function () { map.scrollWheelZoom.enable(); });
  map.on("blur", function () { map.scrollWheelZoom.disable(); });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  map.attributionControl.addAttribution("Groundwater: RUM Consulting Engineers");

  function layer(key) {
    var o = L.imageOverlay(base + "groundwater-" + key + ".png", bounds, { opacity: 0.8, className: "gw-raster" });
    var img = new Image();
    img.onload = function () {
      var c = document.createElement("canvas");
      c.width = img.width; c.height = img.height;
      o.ctx = c.getContext("2d", { willReadFrequently: true });
      o.ctx.drawImage(img, 0, 0);
    };
    img.src = base + "groundwater-" + key + ".png";
    return o;
  }
  var expert = layer("ahp").addTo(map), data = layer("fr");
  L.control.layers({ "Expert-weighted model": expert, "Data-driven model": data }, null, { collapsed: false }).addTo(map);
  L.control.scale({ imperial: false }).addTo(map);

  // Read the class from the image pixel under the click (the image is in Web Mercator)
  function classAt(latlng) {
    var o = map.hasLayer(expert) ? expert : data;
    if (!o.ctx) return null;
    var P = L.CRS.EPSG3857, sw = P.project(L.latLng(bounds[0])), ne = P.project(L.latLng(bounds[1])), p = P.project(latlng);
    var w = o.ctx.canvas.width, h = o.ctx.canvas.height;
    var x = Math.floor((p.x - sw.x) / (ne.x - sw.x) * w), y = Math.floor((ne.y - p.y) / (ne.y - sw.y) * h);
    if (x < 0 || y < 0 || x >= w || y >= h) return null;
    var d = o.ctx.getImageData(x, y, 1, 1).data;
    if (d[3] < 128) return null;
    var hex = "#" + [d[0], d[1], d[2]].map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join("");
    return classes.filter(function (c) { return c[1] === hex; })[0] || null;
  }

  fetch(base + "districts.geojson").then(function (r) { return r.json(); }).then(function (g) {
    L.geoJSON(g, {
      style: { color: "#111a21", weight: 1.2, fillOpacity: 0 },
      onEachFeature: function (f, l) {
        l.on("click", function (e) {
          var c = classAt(e.latlng);
          L.popup().setLatLng(e.latlng).setContent("<strong>" + f.properties.name + "</strong><br>Usable potential: " + (c ? c[0] : "no data")).openOn(map);
        });
      }
    }).addTo(map);
  });

  var legend = L.control({ position: "bottomright" });
  legend.onAdd = function () {
    var d = L.DomUtil.create("div", "gw-legend");
    d.innerHTML = "<strong>Usable potential</strong>" + classes.slice().reverse().map(function (c) {
      return '<span><i style="background:' + c[1] + '"></i>' + c[0] + "</span>";
    }).join("");
    return d;
  };
  legend.addTo(map);

  var slider = document.getElementById("gw-opacity");
  slider.addEventListener("input", function () {
    expert.setOpacity(slider.value / 100); data.setOpacity(slider.value / 100);
  });
})();
