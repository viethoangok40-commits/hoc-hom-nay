/* Mô hình: ZWITTERION – bài D017, Cảnh 3.2 (thay hình 2D zwitterion-chuyen-proton). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['zwitterion-3d'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mL = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.25 }), mP = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.25 }), mNh = can(0xFFA726, { emissive: 0xE65100, emissiveIntensity: 0.35 }), mLK = can(0xB0BEC5), mSang = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.65 });
  var i, k;
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v, m2) { if (v + m2 === cu) return; cu = v + m2; c.clearRect(0, 0, 768, 128); c.fillStyle = m2 || mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; s.userData.viet(t); return s; }
  /* một gốc glucose vẽ thành đĩa sáu cạnh */
  function goc(g, p, mat, r) { var t = new T.Mesh(new T.CylinderGeometry(r || 0.27, r || 0.27, 0.16, 6), mat); t.rotation.x = Math.PI / 2; t.position.set(p[0], p[1], p[2]); g.add(t); return t; }
  function lk(g, a, b, mat, r) { var t = U.tube(a, b, r || 0.07, mat || mLK); g.add(t); return t; }
  function chuoi(g, ds, mat, r) { var ra = []; for (var q = 0; q < ds.length; q++) { ra.push(goc(g, ds[q], mat, r)); if (q) lk(g, ds[q - 1], ds[q]); } return ra; }
  /* điểm trên xoắn: 6 gốc mỗi vòng, trục ngang x */
  function xoan(q, x0, y, R, buoc) { var a = q * Math.PI / 3; return [x0 + q * buoc / 6, y + Math.sin(a) * R, Math.cos(a) * R]; }
  var mW = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), mDo = can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 }), mTim = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.35 }), mNau = can(0xC68E52), mKem = can(0xFFE0B2), mXam = can(0x607D8B);
  var UP = new T.Vector3(0, 1, 0), _v = new T.Vector3();
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  /* chuỗi hạt động: set(fn(q) -> [x,y,z]) đặt lại hạt và các đoạn nối */
  function day(g, n, mat, r) { var d = [], l = [], q; for (q = 0; q < n; q++) { var s = U.sphere(r || 0.13, mat, [0, 0, 0]); g.add(s); d.push(s); } for (q = 1; q < n; q++) { var t = new T.Mesh(new T.CylinderGeometry((r || 0.13) * 0.45, (r || 0.13) * 0.45, 1, 8), mat); g.add(t); l.push(t); } return { d: d, set: function (fn) { var q; for (q = 0; q < n; q++) { var p = fn(q); d[q].position.set(p[0], p[1], p[2]); } for (q = 0; q < l.length; q++) { var a = d[q].position, b = d[q + 1].position; _v.subVectors(b, a); var L = _v.length() || 0.001; l[q].position.copy(a).addScaledVector(_v, 0.5); l[q].scale.set(1, L, 1); l[q].quaternion.setFromUnitVectors(UP, _v.normalize()); } } }; }
  function tron(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
  function nhietKe(g, x, y) { var o = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 3.4, 20, 1, true), mo(0xFFFFFF, 0.22)); o.position.set(x, y + 1.9, 0); g.add(o); var c = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 1, 14), mDo); c.geometry.translate(0, 0.5, 0); c.position.set(x, y + 0.3, 0); g.add(c); g.add(U.sphere(0.32, mDo, [x, y + 0.2, 0])); return function (f) { c.scale.y = 0.2 + 3.0 * f; }; }
  function chu(g, t, w, mau, p) { var s = nhan(t, w, mau); s.position.set(p[0], p[1], p[2]); g.add(s); return s; }
  function nhom() { return new T.Group(); }
  var mTr = can(0xFAFAFA), mO = can(0xE53935), mN = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.3 }), mC = can(0x78909C), mR = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.3 });
  function nuocPT(g) { var w = nhom(); w.add(U.sphere(0.16, mO, [0, 0, 0])); w.add(U.sphere(0.09, mTr, [0.14, 0.11, 0])); w.add(U.sphere(0.09, mTr, [-0.14, 0.11, 0])); g.add(w); return w; }
  function dau(g, t, p, mau) { var s = chu(g, t, 0.9, mau, p); return s; }
  var gA = nhom(), gC = nhom(), gHp = nhom(), gT = nhom(), tt = nhom(), HP = [];
  gC.add(U.sphere(0.5, mC, [0, 3.2, 0])); gC.add(U.tube([0, 3.2, 0], [0, 4.5, 0], 0.09, mLK)); gC.add(U.sphere(0.34, mR, [0, 4.6, 0])); gC.add(U.tube([0, 3.2, 0], [0, 2.6, 0.6], 0.07, mLK)); gC.add(U.sphere(0.2, mTr, [0, 2.6, 0.6]));
  gA.add(U.tube([0, 3.2, 0], [-1.6, 2.7, 0], 0.09, mLK)); gA.add(U.sphere(0.4, mN, [-1.6, 2.7, 0])); var hn = []; for (k = 0; k < 3; k++) { var h = U.sphere(0.2, mTr, [0, 0, 0]); gA.add(h); hn.push(h); }
  gA.add(U.tube([0, 3.2, 0], [1.6, 2.7, 0], 0.09, mLK)); gA.add(U.sphere(0.38, mC, [1.6, 2.7, 0])); gA.add(U.sphere(0.32, mO, [2.2, 3.3, 0])); gA.add(U.sphere(0.32, mO, [2.2, 2.0, 0])); var hc = U.sphere(0.2, mTr, [2.7, 1.7, 0]); gA.add(hc);
  for (k = 0; k < 4; k++) { var s = U.sphere(0.13, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.55 }), [0, 0, 0]); gHp.add(s); HP.push(s); }
  var cot = new T.Mesh(new T.CylinderGeometry(0.4, 0.4, 1, 14), mDo); cot.geometry.translate(0, 0.5, 0); cot.position.set(-5.2, 0.5, 0); gT.add(cot); chu(gT, 'pH', 1.4, '#CFD8DC', [-5.2, 5.6, 0]);
  var d1 = chu(tt, '', 3.6, '#FFE082', [0, 6.0, 0]), d2 = chu(tt, '', 4.4, '#90CAF9', [0, 0.6, 1.0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg) {
    var u = (tg % 18) / 18, h = 1 - sm((u - 0.97) / 0.03), ca = sm((u - 0.28) / 0.1), nh = sm((u - 0.68) / 0.1); var pH = (u < 0.28 ? 1 : u < 0.68 ? 6 : 12) * h + 1 * (1 - h);
    hc.visible = ca < 0.5 && h > 0.5; hn.forEach(function (x, k) { x.visible = k < 2 || nh < 0.5; x.position.set(-1.6 - 0.55 + (k === 0 ? 0 : k === 1 ? 0.55 : 0.0) * 0.0 - (k === 2 ? 0.1 : 0), 2.7 + (k === 0 ? 0.35 : k === 1 ? -0.35 : 0.8), k === 2 ? 0.2 : 0); if (k === 1) x.position.set(-2.1, 2.3, 0); if (k === 2) x.position.set(-1.6, 3.4, 0.2); if (k === 0) x.position.set(-2.1, 3.1, 0); });
    HP.forEach(function (s, k) { var f = k === 0 ? ca : k === 1 ? nh : 0; s.visible = f > 0.05 && f < 0.999 || (k < 2 && f >= 0.999 && true); var from = k === 0 ? [2.7, 1.7, 0] : [-1.6, 3.4, 0.2]; var to = k === 0 ? [4.0, 0.9, 1.4] : [-3.6, 4.6, 1.6]; s.position.set(from[0] + (to[0] - from[0]) * f + Math.sin(tg * 3 + k) * 0.05 * f, from[1] + (to[1] - from[1]) * f, from[2] + (to[2] - from[2]) * f); s.visible = k < 2 && f > 0.02; });
    var tong = nh > 0.5 ? -1 : ca > 0.5 ? 0 : 1; cot.scale.y = 0.4 + 4.6 * (pH - 1) / 12;
    d1.userData.viet(u < 0.28 ? 'pH rất thấp: +1' : u < 0.68 ? 'pH giữa: tổng bằng 0' : 'pH cao: −1'); d2.userData.viet(u < 0.28 ? 'cả hai đầu giữ H⁺' : u < 0.68 ? 'carboxyl nhả H⁺ trước: –COO⁻ và –NH₃⁺' : 'ammonium cũng nhả H⁺', '#90CAF9');
  }
  capNhat(0);
  return {
    ten: 'Amino acid mất H⁺ theo pH', camera: { pos: [0.8, 4.4, 13.0], target: [-0.4, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'amino', ten: 'Nhóm amino / ammonium', obj: gA, neo: [-2.4, 3.8, 0.8], tach: [-1.6, 0.8, 0], chucNang: 'Giữ H⁺ chặt hơn: ở pH giữa nó ở dạng –NH₃⁺ (ammonium), pH cao thì nhả.' },
      { so: 2, id: 'calpha', ten: 'Carbon alpha và mạch bên R', obj: gC, neo: [0, 5.2, 0.6], tach: [0, 1.6, 0], chucNang: 'Mạch bên không nhận hay nhả H⁺ trong mô hình này.' },
      { so: 3, id: 'hplus', ten: 'H⁺ được nhả', obj: gHp, neo: [3.0, 1.8, 1.0], tach: [1.4, -0.4, 1.8], chucNang: 'Carboxyl dễ cho H⁺ đi ngay từ pH thấp.' },
      { so: 4, id: 'thang', ten: 'Thang pH', obj: gT, neo: [-5.2, 3.2, 0.4], tach: [-1.6, 0.4, 0], chucNang: 'pH tăng từ rất thấp qua giữa tới cao.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'H⁺'], ['#42A5F5', 'Nhóm amino'], ['#E53935', 'Carboxyl']],
    buoc: [
      { ten: 'pH rất thấp: cả hai đầu giữ H⁺, tổng điện là cộng một', pha: [], bp: 'amino' },
      { ten: 'pH ở khoảng giữa: đầu carboxyl đã nhả H⁺, tổng điện bằng không', pha: [], bp: 'hplus' },
      { ten: 'pH cao: đầu ammonium cũng nhả H⁺, tổng điện là trừ một', pha: [], bp: 'amino' },
    ],
  };
};
