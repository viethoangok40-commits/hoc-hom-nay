/* Mô hình: BA NHÓM BIỆN PHÁP – bài CNTP-Ngay11, Cảnh 3.3 (thay hình 2D q11-ba-bien-phap-vsv). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ba-nhom-bien-phap-3d'] = function (T, ctx) {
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
  var gNg = nhom(), gVs = nhom(), gDi = nhom(), gTp = nhom(), tt = nhom(), V = [];
  var nguoi = new T.Mesh(new T.CapsuleGeometry(0.6, 1.6, 6, 14), can(0x78909C)); nguoi.position.set(-5.2, 2.4, 0); gNg.add(nguoi); gNg.add(U.sphere(0.5, can(0xFFCC80), [-5.2, 4.1, 0])); var mu = new T.Mesh(new T.SphereGeometry(0.58, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mTr); mu.position.set(-5.2, 4.2, 0); gNg.add(mu); gNg.add(U.box(0.8, 0.5, 0.5, can(0x80DEEA), [-4.4, 2.8, 0.2]));
  var tam = U.box(1.2, 0.08, 1.8, mo(0x80DEEA, 0.45), [-3.3, 3.0, 0]); gNg.add(tam);
  gVs.add(U.box(12, 0.2, 3.2, can(0xE0F2F1), [0, 0.45, 0])); var spk = []; for (k = 0; k < 8; k++) { var sp = U.sphere(0.12, mo(0xB2EBF2, 0.7), [0, 0, 0]); gVs.add(sp); spk.push(sp); }
  var sp = U.box(1.6, 1.0, 1.4, can(0xFFCC80), [0.3, 1.2, 0]); gTp.add(sp);
  var N = [[3.6, 'nhiệt nóng', 0xEF5350], [4.6, 'nhiệt lạnh', 0x4FC3F7], [5.6, 'chân không', 0xB0BEC5], [6.6, 'hóa chất', 0xAED581]]; var dk = []; N.forEach(function (d, i) { var ob = new T.Mesh(new T.SphereGeometry(0.4, 16, 12), can(d[2], { emissive: d[2], emissiveIntensity: 0.4 })); ob.position.set(d[0] - 1.0, 3.8 - (i % 2) * 0.0 + 0.0, 0); gDi.add(ob); dk.push(ob); chu(gDi, d[1], 1.9, '#CFD8DC', [d[0] - 1.0, 4.6 + (i % 2) * 0.5, 0]); });
  for (k = 0; k < 16; k++) { var v = new T.Mesh(new T.CapsuleGeometry(0.07, 0.17, 4, 8), mR); gNg.add(v); V.push(v); }
  chu(tt, 'người', 1.6, '#B0BEC5', [-5.2, 5.0, 0]); chu(tt, 'nhà xưởng, thiết bị, dụng cụ', 4.6, '#B2DFDB', [-0.2, -0.2, 1.6]); var s0 = chu(tt, '', 5.8, '#FFE082', [0, 6.4, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, -0.1, 0]));
  function capNhat(tg) {
    var u = (tg % 18) / 18, f1 = sm((u - 0.05) / 0.2), f2 = sm((u - 0.38) / 0.25), f3 = sm((u - 0.7) / 0.2), h = 1 - sm((u - 0.96) / 0.04);
    V.forEach(function (v, k) { var a = k * 2.399963, t = ((tg * 0.25 + k / 16) % 1), dich = t < 0.5 ? [-5.2 + t * 2 * 1.9, 2.8 + Math.sin(k) * 0.8, Math.cos(k * 1.4) * 0.6] : [-3.3, 2.8 - (t - 0.5) * 2 * 0.2 + Math.sin(k) * 0.3 + (t - 0.5) * 0, Math.cos(k * 1.4) * 0.6 + (t - 0.5) * 2 * (k % 2 ? 0.8 : -0.8)];
      var san = f2 > 0.5 ? [-1.4 + k * 0.45 - (k % 3) * 0.1, 0.8 + 0.1, (k % 4 - 1.5) * 0.5] : null; var dd = f3 > 0.3 ? 0 : 1; v.visible = f1 > 0.05 && (f3 < 0.8 + 0.2 * 0) && h > 0.5; var p = f2 > 0.5 ? [san[0], san[1] + 0.0 + (f2 > 0.9 ? 0 : 0.0), san[2]] : dich; v.position.set(p[0] + Math.sin(tg * 3 + k) * 0.04, p[1], p[2]); v.rotation.z = k + tg; v.scale.setScalar(f3 > 0.3 ? Math.max(0.05, 1 - (f3 - 0.3) / 0.7) : 1); });
    tam.material.opacity = 0.25 + 0.5 * f1; spk.forEach(function (s, k) { s.visible = f2 > 0.4; s.position.set(-4.4 + k * 1.25, 0.7 + 0.18 * Math.sin(tg * 2 + k), (k % 3 - 1) * 0.6); });
    dk.forEach(function (o, i) { o.scale.setScalar(0.3 + 0.9 * f3); o.position.y = 3.4 + 0.2 * Math.sin(tg * 2 + i); });
    s0.userData.viet(u < 0.35 ? '1. không để nhiễm (người)' : u < 0.68 ? '2. không để sinh sôi (vệ sinh)' : '3. diệt vi sinh vật');
  }
  capNhat(0);
  return {
    ten: 'Ba nhóm biện pháp với vi sinh vật', camera: { pos: [0.8, 4.8, 15.4], target: [0.2, 2.8, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'nguoi', ten: 'Người làm việc', obj: gNg, neo: [-5.2, 5.1, 0.6], tach: [-1.6, 0.8, 0], chucNang: 'Bảo hộ lao động đúng quy định, cắt ngắn móng tay, vệ sinh tay; không để vết thương hở trên tay; không làm việc khi bị bệnh truyền nhiễm.' },
      { so: 2, id: 'xuong', ten: 'Nhà xưởng, thiết bị, dụng cụ', obj: gVs, neo: [-1.2, 1.0, 1.6], tach: [-0.4, -0.6, 1.8], chucNang: 'Vệ sinh sạch sẽ để không cho vi sinh vật sinh sôi (chữ này đọc chưa chắc).' },
      { so: 3, id: 'diet', ten: 'Cách diệt vi sinh vật', obj: gDi, neo: [5.2, 4.0, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Nhiệt nóng, nhiệt lạnh, bao gói chân không, sử dụng hóa chất.' },
      { so: 4, id: 'thucpham', ten: 'Thực phẩm', obj: gTp, neo: [0.3, 2.4, 0.8], tach: [0, 1.0, 1.6], chucNang: 'Đối tượng cần bảo vệ.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Vi sinh vật'], ['#80DEEA', 'Rào chắn']],
    buoc: [
      { ten: 'Không để nhiễm từ con người: bảo hộ lao động, cắt móng tay, rửa tay, không vết thương hở, không làm việc khi bệnh truyền nhiễm', pha: [], bp: 'nguoi' },
      { ten: 'Không để vi sinh vật sinh sôi: vệ sinh nhà xưởng, thiết bị, dụng cụ sạch sẽ', pha: [], bp: 'xuong' },
      { ten: 'Diệt vi sinh vật: nhiệt nóng, nhiệt lạnh, bao gói chân không, hóa chất', pha: [], bp: 'diet' },
    ],
  };
};
