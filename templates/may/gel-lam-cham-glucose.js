/* Mô hình: ĐỈNH ĐƯỜNG HUYẾT THẤP HƠN – bài D016, Cảnh 3.1. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['gel-lam-cham-glucose'] = function (T, ctx) {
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
  var gR = nhom(), gGl = nhom(), gCh = nhom(), gD = nhom(), tt = nhom();
  var ong = new T.Mesh(new T.CylinderGeometry(1.6, 1.6, 7, 36, 1, true), mo(0xEF9A9A, 0.14)); ong.rotation.z = Math.PI / 2; ong.position.set(-3.6, 3.0, 0); gR.add(ong);
  var chy = new T.Mesh(new T.CylinderGeometry(1.45, 1.45, 6.6, 36), mo(0xFFE0B2, 0.3)); chy.rotation.z = Math.PI / 2; chy.position.set(-3.6, 3.0, 0); gCh.add(chy);
  var G = []; for (k = 0; k < 36; k++) { var s = U.sphere(0.12, mSang, [0, 0, 0]); gGl.add(s); G.push(s); }
  var CT = []; for (k = 0; k < 21; k++) { var b = U.box(0.28, 1, 0.5, mDo, [2.4 + k * 0.28, 1, 0]); gD.add(b); CT.push(b); } gD.add(U.box(6.4, 0.07, 0.07, mXam, [5.2, 0.95, 0]));
  chu(tt, 'đường huyết sau ăn', 4.0, '#EF9A9A', [5.2, 5.0, 0]); var s0 = chu(tt, '', 3.6, '#FFE082', [-3.6, 5.3, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var g = (val ? val.g : 0) / 100, v = 1 - 0.75 * g;
    chy.material.opacity = 0.18 + 0.5 * g; chy.material.color.setRGB(1, 0.88 - 0.1 * g, 0.7 - 0.2 * g);
    G.forEach(function (s, k) { var f = ((tg * 0.22 * v + k / 36) % 1), thanhR = f > 0.85; var y = thanhR ? 1.45 + 0.1 : 3.0 + Math.sin(k * 2.1 + tg * (1 + 2 * v)) * 0.9 * (1.0 - f * 0.3); s.position.set(-6.6 + f * 6.2 + Math.sin(k + tg * v * 2) * 0.1, thanhR ? 1.5 : y, Math.cos(k * 1.7) * 0.8); });
    CT.forEach(function (b, k) { var x = (k - 5) / 4, h = Math.max(0.05, 3.0 * (0.42 + 0.58 * v) * Math.exp(-x * x / (1 + 1.4 * g)) * (0.9 + 0.1 * v)) * (k < 0 ? 0 : 1); var t = (k - 2) / 8; h = 3.0 * Math.max(0.05, Math.exp(-Math.pow((k - 5 - 4 * g) / (3 + 4 * g), 2)) * (1 - 0.45 * g)); b.scale.y = h; b.position.y = 0.95 + h / 2; });
    s0.userData.viet(g < 0.1 ? 'dưỡng trấp loãng' : g < 0.55 ? 'dưỡng trấp đặc hơn' : 'dưỡng trấp rất đặc');
  }
  capNhat(0, 0, { g: 0 });
  return {
    ten: 'Gel làm chậm đường vào máu', camera: { pos: [0.8, 5.0, 15.0], target: [0.2, 2.9, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'g', nhan: 'Lượng chất xơ tạo gel', min: 0, max: 100, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 10 ? 'không có' : v < 55 ? 'vừa' : 'nhiều'; } }],
    boPhan: [
      { so: 1, id: 'chytrap', ten: 'Dưỡng trấp', obj: gCh, neo: [-3.6, 4.6, 0.6], tach: [-1.4, 1.4, 0], chucNang: 'Gel làm khối thức ăn lỏng đặc hơn, khó khuấy trộn.' },
      { so: 2, id: 'glucose', ten: 'Glucose', obj: gGl, neo: [-1.8, 2.2, 0.8], tach: [0, -0.6, 1.8], chucNang: 'Cắt ra chậm hơn và mất nhiều thời gian hơn mới tới thành ruột (kiến thức thêm).' },
      { so: 3, id: 'ruot', ten: 'Thành ruột', obj: gR, neo: [-6.8, 2.2, 0.6], tach: [-1.6, 0, 0], chucNang: 'Nơi glucose vào máu.' },
      { so: 4, id: 'dinh', ten: 'Đỉnh đường huyết', obj: gD, neo: [5.2, 4.2, 0.4], tach: [1.6, 0.8, 0], chucNang: 'Đỉnh thấp xuống nhưng tổng lượng chất dinh dưỡng hấp thụ không giảm.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Glucose'], ['#E53935', 'Đường huyết']],
    buoc: [
      { ten: 'Chất xơ tạo gel làm dưỡng trấp đặc hơn', pha: [], bp: 'chytrap' },
      { ten: 'Glucose tới thành ruột chậm hơn', pha: [], bp: 'glucose' },
      { ten: 'Đỉnh đường huyết sau ăn thấp hơn', pha: [], bp: 'dinh' },
    ],
  };
};
