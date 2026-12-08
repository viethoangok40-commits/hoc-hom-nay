/* Mô hình: VI KHUẨN LACTIC HẠ pH VỀ GẦN pI CỦA CASEIN – bài D017, Cảnh 4.4 (pH sữa 6,6–6,8; gel quanh 4,8; pI casein ≈ 4,6). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['sua-chua-casein'] = function (T, ctx) {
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
  var gM = nhom(), gL = nhom(), gNu = nhom(), gV = nhom(), tt = nhom(), M = [], N = 16, K = [];
  var mat = [];
  for (k = 0; k < N; k++) { var g = nhom(); g.add(U.sphere(0.5, can(0xFFFDE7, { roughness: 0.7 }), [0, 0, 0])); var dau = []; for (var q = 0; q < 6; q++) { var a = q * 1.047, d = U.sphere(0.13, mN, [Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.18 * (q % 2 ? 1 : -1)]); g.add(d); dau.push(d); } gM.add(g); M.push({ g: g, d: dau, c: [(k % 4 - 1.5) * 2.4, 1.3 + Math.floor(k / 4) * 1.4, ((k * 7) % 3 - 1) * 0.6] }); }
  for (k = 0; k < 24; k++) { var t = U.box(1, 0.07, 0.07, mLK, [0, 0, 0]); gL.add(t); K.push(t); }
  var nuoc = new T.Mesh(new T.BoxGeometry(11.4, 5.8, 3.4), mo(0xE1F5FE, 0.1)); nuoc.position.set(0, 3.1, 0); gNu.add(nuoc);
  var VK = []; for (k = 0; k < 6; k++) { var v = new T.Mesh(new T.CapsuleGeometry(0.12, 0.3, 4, 8), mTim); gV.add(v); VK.push(v); }
  var s0 = chu(tt, '', 5.6, '#FFE082', [0, 6.6, 0]), lac = chu(tt, '', 4.6, '#CE93D8', [0, 0.4, 1.6]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg, e, val) {
    var p = val ? val.p : 6.7, g = sm((6.2 - p) / 1.5), lk = sm((5.0 - p) / 0.5), du = [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[8,9],[9,10],[10,11],[12,13],[13,14],[14,15],[0,4],[1,5],[2,6],[3,7],[4,8],[5,9],[6,10],[7,11],[8,12],[9,13],[10,14],[11,15]];
    M.forEach(function (o, k) { var tr = [o.c[0] * 1.35 - 0 + Math.sin(tg * 0.9 + k) * 0.18, o.c[1] * 1.0 + Math.cos(tg * 0.8 + k) * 0.18, o.c[2]]; var ca = [o.c[0] * 0.95, o.c[1] * 0.95 + 0.3, o.c[2]]; var f = lk; o.g.position.set(tr[0] + (ca[0] - tr[0]) * f, tr[1] + (ca[1] - tr[1]) * f, tr[2] + (ca[2] - tr[2]) * f); o.d.forEach(function (d, i) { d.visible = i < Math.max(1, Math.round(6 * (1 - g * 0.85))); }); });
    K.forEach(function (t, i) { var a = M[du[i][0]].g.position, b = M[du[i][1]].g.position; _v.subVectors(b, a); var L = _v.length(); t.visible = lk > 0.5; t.position.copy(a).addScaledVector(_v, 0.5); t.scale.set(L, 1, 1); t.rotation.set(0, 0, Math.atan2(_v.y, _v.x)); });
    VK.forEach(function (v, k) { v.position.set(-5.2 + rnd(k) * 10.4, 0.8 + rnd(k + 3) * 5.0, 1.5 + Math.sin(tg + k) * 0.1); v.rotation.z = tg + k; v.visible = p > 5.4 || k < 3; });
    nuoc.material.opacity = 0.1 + 0.08 * lk;
    s0.userData.viet(p > 5.4 ? 'sữa tươi: hạt âm, rời nhau' : p > 4.9 ? 'acid lactic làm bớt điện âm' : 'gel: lưới giữ nước'); lac.userData.viet('pH ' + p.toFixed(1).replace('.', ',') + ' · pI casein ≈ 4,6');
  }
  capNhat(0, 0, { p: 6.7 });
  return {
    ten: 'Sữa chua đông', camera: { pos: [0.6, 4.8, 14.6], target: [0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'p', nhan: 'pH của sữa', min: 4.4, max: 6.8, buoc: 0.1, mac: 6.7, don: '', chu: function (v) { return 'pH ' + v.toFixed(1).replace('.', ',') + (v > 5.2 ? ' (sữa tươi)' : v > 4.7 ? ' (gel bắt đầu)' : ' (gần pI)'); } }],
    boPhan: [
      { so: 1, id: 'micelle', ten: 'Hạt micelle casein', obj: gM, neo: [-3.6, 3.8, 0.8], tach: [-1.6, 0.6, 0], chucNang: 'Casein chiếm khoảng 80% protein sữa; sữa tươi pH 6,6–6,8, cao hơn pI nên hạt mang điện tổng âm và nằm rời.' },
      { so: 2, id: 'luoi', ten: 'Mạng nối các hạt', obj: gL, neo: [1.4, 3.4, 1.0], tach: [1.6, 0, 1.2], chucNang: 'Casein đông tụ thành mạng ba chiều giữ nước; nước nằm lại trong các lỗ của lưới.' },
      { so: 3, id: 'vk', ten: 'Vi khuẩn lactic', obj: gV, neo: [-4.4, 5.4, 1.6], tach: [-1.2, 1.4, 1.4], chucNang: 'Dùng đường sữa và thải acid lactic, làm pH hạ dần.' },
      { so: 4, id: 'nuoc', ten: 'Nước trong sữa', obj: gNu, neo: [4.8, 5.4, 0.4], tach: [1.6, 1.0, 0], chucNang: 'Bị giữ lại trong mạng nên sữa chua mềm chứ không khô.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Điện âm'], ['#AB47BC', 'Vi khuẩn']],
    buoc: [
      { ten: 'Sữa tươi: pH cao hơn pI, hạt casein âm nên rời nhau', pha: [], bp: 'micelle' },
      { ten: 'Vi khuẩn lactic hạ pH, điện âm của hạt giảm', pha: [], bp: 'vk' },
      { ten: 'Gel hình thành quanh pH 4,8, gần pI của casein', pha: [], bp: 'luoi' },
      { ten: 'Mạng giữ nước nên sữa đặc lại thành khối', pha: [], bp: 'nuoc' },
    ],
  };
};
