/* Mô hình: pI = TRUNG BÌNH HAI pKa HAI BÊN DẠNG TRUNG HÒA – bài D017, Cảnh 4.1 (alanine: pKa 2,34 và 9,69). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['diem-dang-dien-pi'] = function (T, ctx) {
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
  var gB = nhom(), gT = nhom(), gM = nhom(), gP = nhom(), tt = nhom(), K1 = 2.34, K2 = 9.69, bars = [], mats = [mDo, mTr, mN];
  [['+1', 0xEF5350], ['0', 0xFAFAFA], ['−1', 0x42A5F5]].forEach(function (d, n) { var b = new T.Mesh(new T.BoxGeometry(1.4, 1, 1.2), can(d[1], { emissive: d[1], emissiveIntensity: 0.15 })); b.geometry.translate(0, 0.5, 0); b.position.set(-4.4 + n * 2.0, 0.4, 0); gB.add(b); bars.push(b); chu(gB, 'dạng ' + d[0], 1.8, '#CFD8DC', [-4.4 + n * 2.0, 0.0, 0.9]); });
  var X = function (p) { return -4.0 + p * 0.55; }; gT.add(U.box(7.0, 0.08, 0.3, mXam, [X(6.5), 5.2, 0])); [[K1, 'pKa 2,34'], [K2, 'pKa 9,69'], [(K1 + K2) / 2, 'pI ≈ 6,0']].forEach(function (d, n) { gT.add(U.box(0.1, 0.9, 0.3, n === 2 ? mSang : mXam, [X(d[0]), 5.2, 0])); chu(gT, d[1], 1.8, n === 2 ? '#FFF59D' : '#B0BEC5', [X(d[0]), 6.0 - (n === 2 ? 0 : 0.0), 0]); });
  var kim = new T.Mesh(new T.ConeGeometry(0.22, 0.5, 10), mDo); kim.rotation.z = Math.PI; kim.position.set(X(1), 4.6, 0); gP.add(kim);
  var tb = U.box(0.7, 0.2, 0.7, mSang, [4.2, 3.0, 0]); gM.add(tb); gM.add(U.box(0.12, 4.6, 0.12, mXam, [4.2, 3.0, 0])); gM.add(U.box(1.0, 0.06, 0.12, mXam, [4.2, 3.0, 0])); chu(gM, 'điện tổng', 2.2, '#CFD8DC', [4.2, 5.6, 0]);
  var s0 = chu(tt, '', 4.2, '#FFE082', [-1.0, 3.2, 0.6]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg, e, val) {
    var p = val ? val.p : 1, f1 = 1 / (1 + Math.pow(10, p - K1)), f3 = 1 / (1 + Math.pow(10, K2 - p)), f2 = Math.max(0, 1 - f1 - f3), q = [f1, f2, f3];
    bars.forEach(function (b, n) { b.scale.y = Math.max(0.02, 3.4 * q[n]); });
    var tong = f3 * -1 + f1 * 1 + 0; kim.position.x = X(p); tb.position.y = 3.0 + tong * 1.8;
    s0.userData.viet('điện tổng ' + (tong > 0.005 ? '+' : tong < -0.005 ? '−' : '') + Math.abs(tong).toFixed(2).replace('.', ','));
  }
  capNhat(0, 0, { p: 1 });
  return {
    ten: 'Điểm đẳng điện nằm giữa hai pKa', camera: { pos: [0.2, 4.6, 14.0], target: [-0.2, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'p', nhan: 'pH', min: 0, max: 12, buoc: 0.1, mac: 1, don: '', chu: function (v) { return 'pH ' + v.toFixed(1).replace('.', ','); } }],
    boPhan: [
      { so: 1, id: 'dang', ten: 'Ba dạng điện tích', obj: gB, neo: [-2.4, 2.0, 1.0], tach: [0, -0.8, 1.6], chucNang: 'Dạng +1, 0 và −1; pI là pH tại đó điện tích tổng trung bình bằng không.' },
      { so: 2, id: 'thang', ten: 'Hai pKa và pI', obj: gT, neo: [0.6, 5.8, 0.6], tach: [0, 1.6, 0], chucNang: 'Nếu mạch bên không nhận hay nhả H⁺, pI bằng trung bình cộng pKa của carboxyl và ammonium.' },
      { so: 3, id: 'kim', ten: 'Con trỏ pH', obj: gP, neo: [-2.0, 4.6, 0.6], tach: [-1.6, 1.0, 0], chucNang: 'pH đang xét.' },
      { so: 4, id: 'dien', ten: 'Điện tích tổng', obj: gM, neo: [4.8, 3.0, 0.6], tach: [1.6, 0.4, 0], chucNang: 'Kết quả cộng mọi chỗ dương và chỗ âm trên phân tử.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Dạng +1'], ['#FAFAFA', 'Dạng 0'], ['#42A5F5', 'Dạng −1']],
    buoc: [
      { ten: 'Dạng +1 chiếm đa số ở pH thấp', pha: [], bp: 'dang' },
      { ten: 'Giữa hai pKa dạng trung hòa chiếm đa số', pha: [], bp: 'thang' },
      { ten: 'pI nằm giữa hai pKa hai bên dạng trung hòa', pha: [], bp: 'kim' },
    ],
  };
};
