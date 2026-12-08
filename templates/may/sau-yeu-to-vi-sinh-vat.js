/* Mô hình: SÁU YẾU TỐ SỐNG SÓT CỦA VI SINH VẬT – bài CNTP-Ngay11, Cảnh 3.2. Nguồn: slide; chữ FATTOM là kiến thức thêm. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['sau-yeu-to-vi-sinh-vat'] = function (T, ctx) {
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
  var gV = nhom(), gDen = nhom(), gT = nhom(), tt = nhom(), V = [];
  var ten = ['nhiệt độ', 'oxy', 'dinh dưỡng', 'độ ẩm', 'axit', 'chất bảo quản'], cm = [0xEF5350, 0x4FC3F7, 0xFFB74D, 0x26C6DA, 0xAED581, 0xBA68C8], den = [];
  ten.forEach(function (t, i) { var a = (i - 2.5) * 0.62, x = -4.4 + i * 1.76; var m2 = can(cm[i], { emissive: cm[i], emissiveIntensity: 0.05 }); var knob = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.3, 24), m2); knob.rotation.x = Math.PI / 2; knob.position.set(x, 0.9, 1.4); gDen.add(knob); den.push(knob); chu(gT, t, 1.9, '#CFD8DC', [x, 0.2, 1.6]); });
  var dia = new T.Mesh(new T.CylinderGeometry(4.6, 4.6, 0.2, 48), can(0xFFF8E1, { roughness: 0.8 })); dia.position.set(0, 1.9, 0); gT.add(dia); var nap = new T.Mesh(new T.SphereGeometry(4.6, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), mo(0xE1F5FE, 0.1)); nap.position.set(0, 2.0, 0); gT.add(nap);
  for (k = 0; k < 40; k++) { var v = new T.Mesh(new T.CapsuleGeometry(0.1, 0.24, 4, 8), mR); gV.add(v); V.push(v); }
  var s0 = chu(tt, '', 4.8, '#FFE082', [0, 5.6, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var n = val ? Math.round(val.n) : 3, so = Math.round(2 + 38 * Math.pow(n / 6, 1.6)); if (n === 0) so = 2;
    den.forEach(function (kb, i) { var on = i < n; kb.material.emissiveIntensity = on ? 0.9 : 0.02; kb.material.color.setHex(on ? cm[i] : 0x546E7A); kb.position.z = on ? 1.55 : 1.3; });
    V.forEach(function (c, k) { c.visible = k < so; var a = k * 2.399963, r = Math.sqrt((k + 0.5) / 40) * 3.8; c.position.set(Math.cos(a + tg * 0.1) * r, 2.2 + 0.1 + Math.sin(tg * 2 + k) * 0.02, Math.sin(a + tg * 0.1) * r * 0.9); c.rotation.set(Math.PI / 2, 0, a + tg * 0.4); });
    s0.userData.viet(n + ' / 6 yếu tố thuận lợi' + (n === 6 ? ': đàn đông' : n === 0 ? ': khó tồn tại' : ''));
  }
  capNhat(0, 0, { n: 3 });
  return {
    ten: 'Sáu yếu tố sống sót của vi sinh vật', camera: { pos: [0.6, 6.4, 12.6], target: [0, 1.8, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'n', nhan: 'Số yếu tố thuận lợi', min: 0, max: 6, buoc: 1, mac: 3, don: '', chu: function (v) { return Math.round(v) + ' / 6 yếu tố'; } }],
    boPhan: [
      { so: 1, id: 'nho', ten: 'Đàn vi sinh vật', obj: gV, neo: [0.6, 2.8, 0.6], tach: [0, 1.4, 0], chucNang: 'Sự sống sót và tồn tại của vi sinh vật phụ thuộc vào các yếu tố ở sáu núm bên dưới.' },
      { so: 2, id: 'nui', ten: 'Sáu núm điều kiện', obj: gDen, neo: [0, 0.9, 1.8], tach: [0, -0.8, 1.6], chucNang: 'Nhiệt độ, oxy, dinh dưỡng, độ ẩm, nồng độ axit, chất bảo quản (ghép chữ cái thành FATTOM là kiến thức thêm).' },
      { so: 3, id: 'dia', ten: 'Mặt cấy', obj: gT, neo: [-4.6, 2.4, 0.4], tach: [-1.6, 0.4, 0], chucNang: 'Chất bảo quản có trong danh sách nhưng không có chữ cái riêng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Vi sinh vật']],
    buoc: [
      { ten: 'Vi sinh vật ở trên một mặt có sáu điều kiện', pha: [], bp: 'dia' },
      { ten: 'Mỗi điều kiện thuận lợi bật thêm một núm', pha: [], bp: 'nui' },
      { ten: 'Càng nhiều điều kiện thuận lợi thì vi sinh vật càng dễ tồn tại', pha: [], bp: 'nho' },
    ],
  };
};
