/* Mô hình: ĐIỆN TỔNG VỀ KHÔNG THÌ BỚT ĐẨY NHAU, DỄ TỤ – bài D017, Cảnh 4.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['protein-gan-pi-tu-lai'] = function (T, ctx) {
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
  var gPr = nhom(), gW = nhom(), gT = nhom(), tt = nhom(), PR = [], N = 12;
  for (k = 0; k < N; k++) { var g = nhom(); g.add(U.sphere(0.55, mo(0xFFCC80, 0.9), [0, 0, 0])); var dp = [], am = []; for (var q = 0; q < 4; q++) { var a = q * 1.57; var d = U.sphere(0.17, mDo, [Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.2]); g.add(d); dp.push(d); } for (q = 0; q < 4; q++) { var b = q * 1.57 + 0.78; var e = U.sphere(0.17, mN, [Math.cos(b) * 0.55, Math.sin(b) * 0.55, -0.2]); g.add(e); am.push(e); } gPr.add(g); PR.push({ g: g, dp: dp, am: am }); }
  var nuoc = new T.Mesh(new T.BoxGeometry(11, 5.2, 3.6), mo(0x4FC3F7, 0.07)); nuoc.position.set(0, 2.8, 0); gW.add(nuoc);
  gT.add(U.box(0.12, 0.6, 0.3, mSang, [0, 0.4, 1.9])); chu(gT, 'pI', 1.2, '#FFF59D', [0, 0.0, 1.9]); var kim = new T.Mesh(new T.ConeGeometry(0.2, 0.5, 10), mDo); kim.rotation.z = Math.PI; gT.add(kim); gT.add(U.box(8.0, 0.06, 0.2, mXam, [0, 0.8, 1.9]));
  var s0 = chu(tt, '', 5.0, '#FFE082', [0, 6.0, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg, e, val) {
    var p = val ? val.p : -3, d = Math.abs(p), q = Math.min(1, d / 2.2), tu = 1 - q, kc = 1.5 + 0.9 * q;
    PR.forEach(function (o, k) { var c = k % 4, r = Math.floor(k / 4); var thua = [-4 + c * 2.6 + (r % 2) * 0.6, 1.5 + r * 1.7, (c % 2 - 0.5) * 1.0]; var khoi = [(c - 1.5) * 0.85 * (r === 1 ? 1 : 1.0), 2.9 + (r - 1) * 0.85, ((c + r) % 2 - 0.5) * 0.7]; var x = thua[0] * (1 - tu) + khoi[0] * tu + Math.sin(tg * 1.5 + k) * 0.08 * q, y = thua[1] * (1 - tu) + khoi[1] * tu + Math.cos(tg * 1.3 + k) * 0.08 * q, z = thua[2] * (1 - tu) + khoi[2] * tu; o.g.position.set(x, y, z);
      var dau = p < 0 ? 1 : -1, ca = Math.min(1, q * 1.3); o.dp.forEach(function (s, i) { s.scale.setScalar(p < 0 ? 0.6 + 0.0 : 1.0); s.visible = true; }); o.am.forEach(function (s) { s.visible = true; });
      var th = (p < 0) ? 1 : 0; o.dp.forEach(function (s, i) { s.visible = (p >= 0 ? true : i < 4 - Math.round(3 * ca)); s.scale.setScalar(1 + (p >= 0 ? ca * 0.6 : 0)); }); o.am.forEach(function (s, i) { s.visible = (p < 0 ? true : i < 4 - Math.round(3 * ca)); s.scale.setScalar(1 + (p < 0 ? ca * 0.6 : 0)); }); });
    kim.position.set(p * 1.3, 1.5, 1.9); s0.userData.viet(d < 0.15 ? 'pH = pI: điện tổng bằng không, dễ tụ' : (p < 0 ? 'dưới pI: nhiều H⁺, phân tử dương, đẩy nhau' : 'trên pI: phân tử âm, đẩy nhau'));
  }
  capNhat(0, 0, { p: -3 });
  return {
    ten: 'Gần pI các protein tụ lại', camera: { pos: [0.6, 4.6, 13.4], target: [0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'p', nhan: 'pH so với pI', min: -3, max: 3, buoc: 0.1, mac: -3, don: '', chu: function (v) { return Math.abs(v) < 0.15 ? 'pH = pI' : v < 0 ? 'dưới pI' : 'trên pI'; } }],
    boPhan: [
      { so: 1, id: 'pt', ten: 'Phân tử protein', obj: gPr, neo: [-3.4, 4.0, 0.8], tach: [-1.6, 0.8, 0], chucNang: 'Có pI chung vì nhiều mạch bên cho hoặc nhận H⁺; chỗ dương đỏ, chỗ âm xanh.' },
      { so: 2, id: 'nuoc', ten: 'Nước', obj: gW, neo: [4.6, 4.8, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Xa pI các phân tử giữ khoảng cách và ở rời trong nước.' },
      { so: 3, id: 'thang', ten: 'Thang pH quanh pI', obj: gT, neo: [0, 0.8, 1.2], tach: [0, -0.8, 1.6], chucNang: 'Độ tan thường thấp nhất ở pI; quanh pI dễ tụ protein.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#E53935', 'Chỗ dương'], ['#42A5F5', 'Chỗ âm']],
    buoc: [
      { ten: 'Xa pI: các phân tử cùng dấu điện nên đẩy nhau, ở rời', pha: [], bp: 'pt' },
      { ten: 'Gần pI: điện tổng giảm dần, lực đẩy yếu đi', pha: [], bp: 'thang' },
      { ten: 'Tại pI: điện tổng bằng không, dễ tụ và kém tan', pha: [], bp: 'nuoc' },
    ],
  };
};
