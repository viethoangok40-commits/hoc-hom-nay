/* Mô hình: ALDOSE VÀ KETOSE – bài D011, Cảnh 2.2. NGUỒN BÀI (OpenStax Biology 2e; LibreTexts): aldose mang CHO ở carbon đầu mạch, ketose mang C=O giữa mạch; glucose, galactose là aldose, fructose là ketose. Vị trí OH theo glucose và fructose dạng D. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['aldose-hay-ketose'] = function (T, ctx) {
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
  var gA = new T.Group(), gK = new T.Group(), gCHO = new T.Group(), gCO = new T.Group(), tt = new T.Group();
  var a = fischer(gA, -2.8, 6.4, ['cho', 1, -1, 1, 1, 'ch2oh'], 0.95), b = fischer(gK, 2.8, 6.4, ['ch2oh', 'ceto', -1, 1, 1, 'ch2oh'], 0.95);
  var v1 = new T.Mesh(new T.TorusGeometry(0.85, 0.07, 10, 48), mSang); v1.position.set(-2.75, 6.75, 0); gCHO.add(v1); var v2 = new T.Mesh(new T.TorusGeometry(0.85, 0.07, 10, 48), mSang); v2.position.set(3.15, 5.45, 0); gCO.add(v2);
  var s1 = nhan('aldose: glucose', 3.8); s1.position.set(-2.8, 0.75, 0.4); gA.add(s1); var s2 = nhan('ketose: fructose', 3.8); s2.position.set(2.8, 0.75, 0.4); gK.add(s2);
  tt.add(U.box(11, 0.08, 3.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg) { v1.scale.setScalar(1 + 0.1 * Math.sin(tg * 3)); v2.scale.setScalar(1 + 0.1 * Math.sin(tg * 3 + 1.5)); }
  capNhat(0);
  return {
    ten: 'Aldose và ketose', camera: { pos: [0.8, 4.8, 15.0], target: [0, 3.9, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'aldose', ten: 'Aldose (glucose)', obj: gA, neo: [-3.9, 3.6, 0.3], tach: [-1.4, 0, 0], chucNang: 'Ghép với số carbon: aldohexose.' },
      { so: 2, id: 'cho', ten: 'Nhóm aldehyde ở đầu mạch', obj: gCHO, neo: [-3.5, 7.4, 0.3], tach: [-1.0, 0.8, 0], chucNang: 'CHO ở carbon số 1.' },
      { so: 3, id: 'ketose', ten: 'Ketose (fructose)', obj: gK, neo: [4.0, 3.6, 0.3], tach: [1.4, 0, 0], chucNang: 'Fructose là ketohexose.' },
      { so: 4, id: 'ceto', ten: 'Nhóm ketone giữa mạch', obj: gCO, neo: [3.9, 6.0, 0.3], tach: [1.2, 0.8, 0], chucNang: 'C=O không nằm ở đầu mạch.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Nhóm carbonyl'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Aldose: nhóm CHO ở đầu mạch', pha: [], bp: 'cho' },
      { ten: 'Ketose: nhóm C=O ở giữa mạch', pha: [], bp: 'ceto' },
      { ten: 'Glucose, galactose là aldose; fructose là ketose', pha: [], bp: 'aldose' },
    ],
  };
};
