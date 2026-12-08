/* Mô hình: PHÂN LOẠI THEO DP – bài D011, Cảnh 1.2. NGUỒN BÀI (FAO): DP 1–2 là đường; DP 3–9 oligosaccharide; từ 10 là polysaccharide. Mỗi vòng sáu cạnh tượng trưng một đơn vị đường; hình dạng chuỗi và nhánh không biểu diễn. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['do-trung-hop-dp'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mC = can(0x546E7A), mO = can(0xE53935), mH = can(0xF5F5F5), mLK = can(0xB0BEC5), mSang = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.55 });
  var i, k;
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v, m2) { if (v + m2 === cu) return; cu = v + m2; c.clearRect(0, 0, 768, 128); c.fillStyle = m2 || mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; s.userData.viet(t); return s; }
  function cau(g, p, r, m) { var s = U.sphere(r, m, p); g.add(s); return s; }
  function noi(g, a, b, r) { g.add(U.tube(a, b, r || 0.07, mLK)); }
  /* nhóm OH treo bên trái (-1) hoặc phải (+1) */
  function oh(g, x, y, z, ben) { var n = new T.Group(); n.position.set(x, y, z); noi(n, [0, 0, 0], [ben * 0.75, 0, 0]); cau(n, [ben * 0.82, 0, 0], 0.23, mO); cau(n, [ben * 1.12, 0.13, 0], 0.13, mH); g.add(n); return n; }
  function hy(g, x, y, z, ben) { noi(g, [x, y, z], [x + ben * 0.55, y, z], 0.05); cau(g, [x + ben * 0.62, y, z], 0.13, mH); }
  /* mạch Fischer: ds = mảng từ C1 xuống: 'cho' | 'ch2oh' | 'ceto' | +1 | -1 */
  function fischer(g, x, yTop, ds, dy, goc) {
    var cs = [], ohs = [];
    for (var q = 0; q < ds.length; q++) {
      var y = yTop - q * dy, d = ds[q], nhomC = goc || g;
      cs.push(cau(g, [x, y, 0], 0.27, mC));
      if (q) noi(g, [x, y + dy, 0], [x, y, 0], 0.09);
      if (d === 'cho') { noi(g, [x, y, 0], [x, y + 0.7, 0]); noi(g, [x + 0.1, y, 0], [x + 0.1, y + 0.7, 0], 0.05); cau(g, [x + 0.05, y + 0.78, 0], 0.23, mO); hy(g, x, y, 0, -1); ohs.push(null); }
      else if (d === 'ch2oh') { hy(g, x, y, 0, -1); ohs.push(oh(g, x, y, 0, 1)); }
      else if (d === 'ceto') { noi(g, [x, y + 0.08, 0], [x + 0.75, y + 0.08, 0], 0.06); noi(g, [x, y - 0.08, 0], [x + 0.75, y - 0.08, 0], 0.06); cau(g, [x + 0.85, y, 0], 0.23, mO); ohs.push(null); }
      else { hy(g, x, y, 0, -d); ohs.push(oh(g, x, y, 0, d)); }
    }
    return { c: cs, oh: ohs };
  }
  var g1 = new T.Group(), g2 = new T.Group(), g3 = new T.Group(), g4 = new T.Group(), tt = new T.Group(), ds = [];
  function dv(g, p, mau) { var t = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 0.24, 6), can(mau, { emissive: mau, emissiveIntensity: 0.2 })); t.rotation.x = Math.PI / 2; t.position.set(p[0], p[1], p[2]); g.add(t); ds.push(t); return t; }
  function chuoi(g, n, y, mau, song) { var pr = null; for (var q = 0; q < n; q++) { var p = [-1.9 + q * 0.98, y + (song ? Math.sin(q * 0.8) * 0.3 : 0), 0]; dv(g, p, mau); if (pr) noi(g, pr, p, 0.08); pr = p; } }
  chuoi(g1, 1, 5.4, 0x42A5F5); chuoi(g2, 2, 4.1, 0x66BB6A); chuoi(g3, 6, 2.6, 0xFFA726, true); chuoi(g4, 13, 1.0, 0xAB47BC, true);
  [[g1, 5.4, 'DP 1: đường đơn'], [g2, 4.1, 'DP 2: đường đôi'], [g3, 2.6, 'DP 3–9: oligosaccharide'], [g4, 1.0, 'DP ≥ 10: polysaccharide']].forEach(function (a) { var s = nhan(a[2], 3.8); s.position.set(-4.2, a[1], 0.3); a[0].add(s); });
  tt.add(U.box(18, 0.08, 3, can(0x1E262E), [1.6, 0.1, 0]));
  function capNhat(tg) { ds.forEach(function (t, k) { t.rotation.z = Math.sin(tg * 1.2 + k * 0.5) * 0.2; }); }
  capNhat(0);
  return {
    ten: 'Phân loại theo DP', camera: { pos: [1.0, 5.6, 19.4], target: [0.4, 3.0, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'don', ten: 'Đường đơn (DP 1)', obj: g1, neo: [-1.9, 5.9, 0.3], tach: [0, 1.0, 0], chucNang: 'Glucose, galactose, fructose.' },
      { so: 2, id: 'doi', ten: 'Đường đôi (DP 2)', obj: g2, neo: [-0.9, 4.6, 0.3], tach: [1.4, 0.4, 0], chucNang: 'Sucrose, lactose, trehalose.' },
      { so: 3, id: 'oligo', ten: 'Oligosaccharide', obj: g3, neo: [3.0, 3.1, 0.3], tach: [1.8, 0, 0], chucNang: 'Từ 3 đến 9 đơn vị.' },
      { so: 4, id: 'poly', ten: 'Polysaccharide', obj: g4, neo: [9.9, 1.5, 0.3], tach: [1.8, -0.2, 0], chucNang: 'Từ 10 đơn vị trở lên, như tinh bột và cellulose.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'DP 1'], ['#AB47BC', 'DP lớn']],
    buoc: [
      { ten: 'DP 1–2 là nhóm đường', pha: [], bp: 'don' },
      { ten: 'DP 3–9 là oligosaccharide', pha: [], bp: 'oligo' },
      { ten: 'Từ 10 đơn vị là polysaccharide', pha: [], bp: 'poly' },
    ],
  };
};
