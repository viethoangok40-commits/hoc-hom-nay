/* Mô hình: GLUCOSE, GALACTOSE, FRUCTOSE CÙNG C6H12O6 – bài D011, Cảnh 2.3 (thay "dong-phan-hexose"). NGUỒN BÀI (Osborne, LibreTexts): D-glucose OH ở C2, C4, C5 bên phải, C3 bên trái; galactose khác ở C4; fructose ketone ở C2, C3–C6 như glucose. Giới hạn như bài: vị trí OH của galactose, fructose vẽ theo phát biểu của nguồn, cần đối chiếu hình Fischer trong giáo trình. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ba-hexose-dong-phan'] = function (T, ctx) {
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
  var gG = new T.Group(), gA = new T.Group(), gF = new T.Group(), gC4 = new T.Group(), tt = new T.Group();
  fischer(gG, -4.4, 6.4, ['cho', 1, -1, 1, 1, 'ch2oh'], 0.95); fischer(gA, 0, 6.4, ['cho', 1, -1, -1, 1, 'ch2oh'], 0.95); fischer(gF, 4.4, 6.4, ['ch2oh', 'ceto', -1, 1, 1, 'ch2oh'], 0.95);
  [[gG, -4.4, 'glucose'], [gA, 0, 'galactose'], [gF, 4.4, 'fructose']].forEach(function (a) { var s = nhan(a[2], 3.4, '#FFE082'); s.position.set(a[1], 0.75, 0.4); a[0].add(s); });
  [-4.4, 0].forEach(function (x, q) { var v = new T.Mesh(new T.TorusGeometry(0.62, 0.055, 8, 40), mSang); v.position.set(x + (q ? -0.8 : 0.8), 6.4 - 3 * 0.95, 0.1); gC4.add(v); });
  var ct = nhan('cả ba: C6H12O6', 4.6, '#B3E5FC'); ct.position.set(0, 8.2, 0); tt.add(ct);
  tt.add(U.box(13.5, 0.08, 3.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg) { gC4.children.forEach(function (v) { v.scale.setScalar(1 + 0.14 * Math.sin(tg * 3)); }); }
  capNhat(0);
  return {
    ten: 'Ba hexose đồng phân', camera: { pos: [0.8, 5.2, 17.4], target: [0, 4.1, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'glucose', ten: 'Glucose', obj: gG, neo: [-5.5, 4.5, 0.3], tach: [-1.6, 0, 0], chucNang: 'Aldose; OH ở C2, C4, C5 bên phải, C3 bên trái.' },
      { so: 2, id: 'galactose', ten: 'Galactose', obj: gA, neo: [1.1, 5.0, 0.3], tach: [0, 1.0, 1.0], chucNang: 'Chỉ khác glucose ở C4.' },
      { so: 3, id: 'fructose', ten: 'Fructose', obj: gF, neo: [5.6, 4.5, 0.3], tach: [1.6, 0, 0], chucNang: 'Ketose; C3 đến C6 như glucose.' },
      { so: 4, id: 'c4', ten: 'Vị trí C4', obj: gC4, neo: [-3.0, 3.5, 0.3], tach: [0, 0, 1.8], chucNang: 'Nơi glucose và galactose khác nhau.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'C4'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Glucose: CHO ở C1, OH ở C3 bên trái', pha: [], bp: 'glucose' },
      { ten: 'Galactose: OH ở C4 quay sang trái', pha: [], bp: 'galactose' },
      { ten: 'Fructose: C=O ở C2', pha: [], bp: 'fructose' },
    ],
  };
};
