(function () {
  'use strict';
  // Red River Road, traced in the pixels of elk-city.webp (kit/map/road.json).
  var ROAD = 'M357,1421 L368,1421 L379,1421 L390,1421 L401,1421.6 L412,1425 L423,1431.8 L434,1441.2 L445,1452 L456,1462.7 L467,1471.8 L478,1479.8 L489,1486.6 L500,1491.3 L511,1495.9 L522,1500.4 L533,1504.9 L544,1509.6 L555,1514.1 L566,1518.9 L577,1524.1 L588,1531.1 L599,1539 L610,1545.6 L621,1550.5 L632,1554.4 L643,1557 L654,1558.8 L665,1559.6 L676,1560 L687,1560.3 L698,1560.9 L709,1561.3 L720,1562.2 L731,1563.3 L742,1564.3 L753,1565.8 L764,1567.9 L775,1570.9 L786,1574.8 L797,1579.5 L808,1583.5 L819,1584.9 L830,1584.3 L841,1581.1 L852,1575.5 L863,1567.3 L874,1561.1 L885,1557 L896,1553 L907,1549.7 L918,1546.9 L929,1544.2 L940,1540.8 L951,1536.9 L962,1533.1 L973,1528.5 L984,1523.3 L995,1517.8 L1006,1511.3 L1017,1505 L1028,1499.1 L1039,1493.5 L1050,1488 L1061,1481.6 L1072,1473.9 L1082.6,1464 L1091.8,1453 L1099.4,1442 L1105.4,1431 L1111.3,1420 L1117.2,1409 L1123.1,1398 L1129.2,1387 L1137.4,1376 L1148,1365 L1159,1354.8 L1170,1345.5 L1181,1336.8 L1192,1328.9 L1203,1320.9 L1214,1313.2 L1225,1306.1 L1236,1299.7 L1247,1293.1 L1258,1285.7 L1269,1277.2 L1280,1267.9 L1291,1257.9 L1302,1248 L1313,1238.7 L1324,1229.3 L1335,1220.6 L1346,1212.7 L1357,1205.9 L1368,1201.2 L1379,1196.8 L1390,1192.4 L1401,1188 L1412,1185.2 L1423,1183.4 L1434,1181.8 L1445,1181 L1456,1181 L1467,1181 L1478,1181 L1489,1181 L1500,1181 L1511,1181 L1522,1181 L1533,1180.4 L1544,1179.2 L1555,1177.2 L1566,1172 L1577,1165.2 L1588,1157.9 L1599,1151.3 L1610,1146.4 L1621,1143.5 L1632,1142.8 L1643,1141.8 L1654,1141.1 L1665,1140.6 L1676,1139.5 L1687,1136.3 L1698,1130.8 L1709,1123.3 L1719.8,1113 L1728.3,1102 L1734,1091 L1740,1080 L1747.8,1069 L1758,1058 L1769,1047.2 L1780,1038.6 L1791,1033 L1802,1030.8 L1813,1029.2 L1824,1026.5 L1835,1023.8 L1846,1021.1 L1857,1018.7 L1868,1018.7 L1878.9,1023.9 L1887.6,1034 L1891.3,1045 L1892.9,1056 L1894.1,1067 L1894,1078 L1890.6,1089 L1885.9,1100 L1879.2,1111 L1871.1,1122 L1861,1133 L1850.2,1144 L1841.5,1155 L1836,1166 L1832.1,1177 L1831.3,1188 L1832.8,1199 L1834.3,1210 L1835.7,1221 L1836.6,1232 L1837.2,1243 L1837,1254 L1836.7,1265 L1835.9,1276 L1835,1287 L1834.1,1298 L1833.6,1309 L1832.2,1320 L1833.9,1331 L1837.9,1342 L1844.2,1353 L1853.2,1363.8 L1864,1373.2 L1875,1380.3 L1886,1384.9 L1897,1387.5 L1908,1388 L1919,1387.3 L1930,1384.7 L1941,1380.8 L1952,1376.7 L1963,1373.1 L1974,1369.2 L1984.7,1361.7 L1994,1351 L2004,1341.6 L2015,1335.3 L2026,1331.6 L2037,1331 L2048,1331.1 L2059,1332.6 L2070,1336.2 L2081,1340.2 L2092,1344.1 L2103,1348.7 L2113.8,1357.1 L2122.7,1368 L2128.4,1379 L2132.4,1390 L2135.6,1401 L2138,1412 L2140.1,1423 L2142,1434 L2143.5,1445 L2144,1456 L2143.9,1467 L2143.3,1478 L2142.1,1489 L2140.2,1500 L2138.2,1511 L2136.4,1522 L2134.4,1533 L2132.7,1544 L2131.1,1555 L2129.8,1566 L2129.1,1577 L2129.1,1588 L2130.9,1599 L2138.3,1609.7 L2149,1617.7 L2160,1621.6 L2171,1622.9 L2182,1622.2 L2192.8,1616.4 L2202.6,1606 L2213,1595.8 L2224,1587.5 L2235,1581.3 L2246,1579.1 L2257,1579.1 L2268,1580.3 L2279,1582.5 L2290,1584.8 L2301,1587.1 L2312,1589.5 L2323,1592.1 L2334,1594.4 L2345,1595.3 L2356,1596.1 L2367,1598.8 L2377.9,1605.8 L2385,1615';
  // The sheet's bounds. Latitude and longitude are linear in its pixels, and a pixel is square on the ground.
  var W = 2798, H = 2207, WEST = -115.452, NORTH = 45.818, LON = 0.06, LAT = 0.033;
  var REST = 1555; // map x of the still position in the HTML

  document.documentElement.classList.add('js');
  document.querySelectorAll('[data-js]').forEach(function (e) { e.removeAttribute('hidden'); });

  var hero = document.getElementById('demo'), slider = document.getElementById('road');
  var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', ROAD);
  function pt(l) { return path.getPointAtLength(Math.max(0, Math.min(len, l))); }
  var len = path.getTotalLength(), at = 0, dir = 1, turn = 0;
  // Asking the browser for a point on a long path is slow, so points for the drag search are kept once asked for.
  var STEP = 6, seen = [];
  function spot(i) { return seen[i] || (seen[i] = path.getPointAtLength(i * STEP)); }

  // Put the phone `l` map pixels along the road. The arrow faces the way it is being moved;
  // it takes 10 px of travel to turn it round, so a shaky hand does not flip it.
  function go(l) {
    l = Math.max(0, Math.min(len, l));
    if ((l - turn) * dir > 0) turn = l;
    else if (Math.abs(l - turn) > 10) { dir = -dir; turn = l; }
    at = l;
    var p = pt(l), a = pt(l - 15), b = pt(l + 15); // the trace is short straight pieces, so the heading is taken over 30 px
    var deg = Math.atan2(b.x - a.x, a.y - b.y) * 180 / Math.PI + (dir < 0 ? 180 : 0);
    deg = Math.round((deg + 360) % 360);
    hero.style.setProperty('--x', p.x.toFixed(1));
    hero.style.setProperty('--y', p.y.toFixed(1));
    hero.style.setProperty('--r', deg);
    var lat = (NORTH - p.y / H * LAT).toFixed(5), lon = (WEST + p.x / W * LON).toFixed(5);
    document.querySelectorAll('[data-coord]').forEach(function (c) {
      c.children[0].textContent = lat + ',';
      c.children[1].textContent = lon;
    });
    slider.value = Math.round(l / len * 1000);
    slider.style.setProperty('--p', l / len);
    slider.classList.toggle('back', dir < 0);
    slider.setAttribute('aria-valuetext', lat + ', ' + lon + ', heading ' + deg + ' degrees');
  }

  /* --- slider --- */
  slider.addEventListener('pointerdown', stop);
  slider.addEventListener('input', function () { stop(); go(slider.value / 1000 * len); });
  slider.addEventListener('keydown', function (e) {
    var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (d) { e.preventDefault(); stop(); go(at + d * 20); }
  });

  /* --- dragging on the maps --- */
  // The road point nearest a pointer on the tablet, whose view may itself pan a little with the position.
  // `near` keeps the search close to the current spot, so the arrow cannot jump across a bend.
  function nearest(screen, e, near) {
    var r = screen.getBoundingClientRect(), u = screen.firstElementChild.offsetWidth / W;
    var k = +getComputedStyle(screen).getPropertyValue('--k');
    var mx = (e.clientX - r.left - r.width / 2) / u, my = (e.clientY - r.top - r.height / 2) / u + 1270;
    var best = at, bd = Infinity;
    var i = near ? Math.max(0, Math.ceil((at - near) / STEP)) : 0;
    var end = near ? Math.min(len, at + near) : len;
    for (; i * STEP <= end; i++) {
      var p = spot(i), dx = (p.x - 1332) * (1 - k) - mx, dy = p.y - my, d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = i * STEP; }
    }
    return best;
  }
  document.querySelectorAll('[data-screen]').forEach(function (screen) {
    var onPhone = screen.dataset.screen === 'phone', held = false, x0 = 0, y0 = 0, x = 0, y = 0, way = 1, moved = false;
    screen.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      stop();
      var onArrow = e.target.classList.contains('me');
      moved = false;
      if (!onPhone && !onArrow && e.pointerType !== 'mouse') return; // let a finger scroll; a tap still lands as a click
      held = true; way = dir; x0 = x = e.clientX; y0 = y = e.clientY;
      screen.setPointerCapture(e.pointerId);
      screen.classList.add('held');
      if (!onPhone && !onArrow) go(nearest(screen, e));
    });
    screen.addEventListener('pointermove', function (e) {
      if (!held) return;
      if (Math.hypot(e.clientX - x0, e.clientY - y0) > 3) moved = true;
      if (onPhone) {
        // The map follows, so the arrow stays put; pulling along the road drives it that way, at three times the pull.
        // Where the road runs across the pull, it keeps going the way it was, or it would stick at every bend.
        var a = pt(at - 15), b = pt(at + 15), dx = b.x - a.x, dy = b.y - a.y;
        var mx = e.clientX - x, my = e.clientY - y, pull = Math.hypot(mx, my);
        var along = (mx * dx + my * dy) / Math.hypot(dx, dy);
        if (Math.abs(along) > pull * 0.6) way = along > 0 ? 1 : -1;
        x = e.clientX; y = e.clientY;
        go(at + way * pull * 3 * W / screen.firstElementChild.offsetWidth);
      } else go(nearest(screen, e, 260));
    });
    function drop() { held = false; screen.classList.remove('held'); }
    screen.addEventListener('pointerup', drop);
    screen.addEventListener('pointercancel', drop);
    screen.addEventListener('click', function (e) { if (!onPhone && !moved) go(nearest(screen, e)); });
  });

  /* --- cell service: the switch changes only its own bars and one line --- */
  var cell = document.getElementById('cell'), say = document.getElementById('cellsay');
  cell.addEventListener('click', function () {
    var on = cell.getAttribute('aria-checked') !== 'true';
    cell.setAttribute('aria-checked', on);
    say.textContent = on ? 'On. Rekon is not using it.' : 'Off. Nothing changed.';
  });

  /* --- day and night divider --- */
  var compare = document.getElementById('compare'), cut = compare.querySelector('input');
  cut.addEventListener('input', function () { compare.style.setProperty('--cut', cut.value); });
  compare.style.setProperty('--cut', cut.value); // a reload may restore an earlier value

  /* --- opening: one short drive up to the still position once the tablet is in view, then nothing moves by itself --- */
  var raf = 0, watch;
  function stop() { cancelAnimationFrame(raf); raf = 0; if (watch) watch.disconnect(); }
  // The road runs steadily east until well past here, so halving finds it.
  var lo = 0, rest = len / 2, hi = len;
  for (var n = 0; n < 16; n++) { if (path.getPointAtLength(rest).x < REST) lo = rest; else hi = rest; rest = (lo + hi) / 2; }
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    var t0 = 0, start = rest - 620;
    dir = 1; turn = start; // it starts by driving up-road, not by turning round
    go(start);
    // Six tenths of the tablet: by then both arrows are on the screen, not only the tablet's.
    watch = new IntersectionObserver(function (seen) {
      if (!seen.some(function (s) { return s.isIntersecting; })) return;
      watch.disconnect();
      raf = requestAnimationFrame(function tick(t) {
        t0 = t0 || t;
        var f = Math.min(1, (t - t0) / 1800);
        go(start + (rest - start) * (1 - Math.pow(1 - f, 3)));
        raf = f < 1 ? requestAnimationFrame(tick) : 0;
      });
    }, { threshold: 0.6 });
    watch.observe(document.querySelector('.tablet .screen'));
  } else go(rest);
})();
