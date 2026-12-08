/* Mô hình: THOÁI HÓA NGẮN HẠN – bài D015, Cảnh 2.1. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['amylose-dung-khung'] = function (T, ctx) {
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
  var gA = nhom(), gK = nhom(), gP = nhom(), gN = nhom(), tt = nhom(), C = [];
  var doan = [[[-4, 1.2, 0], [0, 1.2, 0]], [[0, 1.2, 0], [4, 1.2, 0]], [[-4, 4.6, 0], [0, 4.6, 0]], [[0, 4.6, 0], [4, 4.6, 0]], [[-4, 1.2, 0], [-4, 4.6, 0]], [[0, 1.2, 0], [0, 4.6, 0]], [[4, 1.2, 0], [4, 4.6, 0]]];
  doan.forEach(function (d, n) { for (var s = 0; s < 2; s++) C.push({ c: day(gA, 18, mL, 0.11), d: d, s: s, n: n }); });
  var noi = [];
  [[-4, 1.2], [0, 1.2], [4, 1.2], [-4, 4.6], [0, 4.6], [4, 4.6]].forEach(function (p) { var s = U.sphere(0.34, mNh, [p[0], p[1], 0]); gK.add(s); noi.push(s); });
  function cay(x, y) { var g = nhom(), ds = []; for (var q = 0; q < 7; q++) ds.push([0, -0.9 + q * 0.28, 0]); chuoi(g, ds, mP, 0.11); [[1, 1], [2, -1], [4, 1], [5, -1]].forEach(function (b) { var n = [ds[b[0]]]; for (var q = 1; q < 4; q++) n.push([b[1] * q * 0.24, ds[b[0]][1] + q * 0.2, 0]); chuoi(g, n, mP, 0.11); }); g.position.set(x, y, 0.1); gP.add(g); return g; }
  var P = [cay(-2, 2.9), cay(2, 2.9)];
  var W = []; for (k = 0; k < 60; k++) { var d = U.sphere(0.075, mW, [0, 0, 0]); gN.add(d); W.push(d); }
  var s0 = chu(tt, '', 5.6, '#FFE082', [0, 6.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.25, 0]));
  function capNhat(tg) {
    var u = (tg % 12) / 12, f = sm((u - 0.08) / 0.45) * (1 - sm((u - 0.93) / 0.07));
    C.forEach(function (o) { o.c.set(function (q) { var t = q / 17, a = o.d[0], b = o.d[1], doc = a[0] === b[0], xo = Math.sin(t * 15 + o.s * Math.PI) * 0.22, zo = Math.cos(t * 15 + o.s * Math.PI) * 0.22;
      var tr = [a[0] + (b[0] - a[0]) * t + (doc ? xo : 0), a[1] + (b[1] - a[1]) * t + (doc ? 0 : xo), zo];
      var i2 = o.n * 2 + o.s, lon = [(rnd(i2) - 0.5) * 7 + Math.sin(q * 0.5 + i2) * 0.9 + (q - 9) * 0.08, 1.4 + rnd(i2 + 40) * 3.2 + Math.cos(q * 0.6 + i2) * 0.6 + Math.sin(tg * 3 + q + i2) * 0.07, (rnd(i2 + 80) - 0.5) * 2 + Math.sin(q * 0.8) * 0.3];
      return tron(lon, tr, f); }); });
    noi.forEach(function (s) { s.scale.setScalar(Math.max(0.001, sm((f - 0.8) / 0.2))); });
    P.forEach(function (g, q) { g.rotation.z = Math.sin(tg * 0.8 + q) * 0.06; });
    W.forEach(function (d, k) { d.position.set(-3.7 + rnd(k) * 7.4 + Math.sin(tg + k) * 0.08, 1.5 + rnd(k + 9) * 2.8 + Math.cos(tg * 1.3 + k) * 0.08, (rnd(k + 20) - 0.5) * 1.2); });
    s0.userData.viet(u < 0.1 ? 'mới nguội' : f < 0.95 ? 'amylose bắt cặp nhanh' : 'khung gel đã dựng');
  }
  capNhat(0);
  return {
    ten: 'Amylose dựng khung gel', camera: { pos: [1.0, 4.8, 13.4], target: [0, 3.1, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'amylose', ten: 'Amylose', obj: gA, neo: [-3.0, 4.8, 0.4], tach: [0, 1.4, 0], chucNang: 'Linh động cao nên thoái hóa nhanh, tạo xoắn kép dài.' },
      { so: 2, id: 'khung', ten: 'Chỗ nối của mạng gel', obj: gK, neo: [0, 4.9, 0.4], tach: [0, 0, 2.6], chucNang: 'Mạng do amylose tụ lại.' },
      { so: 3, id: 'amylopectin', ten: 'Amylopectin', obj: gP, neo: [2.4, 3.6, 0.4], tach: [0, 0, -2.4], chucNang: 'Thoái hóa chậm hơn, ở giai đoạn sau.' },
      { so: 4, id: 'nuoc', ten: 'Nước', obj: gN, neo: [-1.6, 2.0, 0.8], tach: [0, -1.0, 1.4], chucNang: 'Mạng gel chứa nước.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Amylose'], ['#66BB6A', 'Amylopectin']],
    buoc: [
      { ten: 'Mới nguội: amylose còn linh động', pha: [], bp: 'amylose' },
      { ten: 'Amylose tạo xoắn kép dài', pha: [], bp: 'amylose' },
      { ten: 'Dựng khung mạng gel chứa nước', pha: [], bp: 'khung' },
    ],
  };
};
