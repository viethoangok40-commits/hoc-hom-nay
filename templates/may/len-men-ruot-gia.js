/* Mô hình: LÊN MEN ĐẠI TRÀNG THÀNH ACID BÉO CHUỖI NGẮN – bài D016, Cảnh 3.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['len-men-ruot-gia'] = function (T, ctx) {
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
  var gVk = nhom(), gXo = nhom(), gA = nhom(), gTB = nhom(), gM = nhom(), tt = nhom();
  var X = day(gXo, 22, mP, 0.14), vk = []; for (k = 0; k < 6; k++) { var v = new T.Mesh(new T.CapsuleGeometry(0.18, 0.4, 4, 10), mTim); gVk.add(v); vk.push(v); }
  function axit(n, mat) { var g = nhom(); for (var q = 0; q < n; q++) g.add(U.sphere(0.12, mat, [q * 0.22 - (n - 1) * 0.11, 0, 0])); gA.add(g); return g; }
  var mAc = can(0x4FC3F7), mPr = can(0xFFB74D), mBu = can(0xEF5350), P = []; for (k = 0; k < 9; k++) P.push({ g: axit(2 + k % 3, [mAc, mPr, mBu][k % 3]), t: k % 3 });
  var tb = new T.Mesh(new T.BoxGeometry(5.4, 0.9, 2.0), can(0xF48FB1)); tb.position.set(-1.6, 0.7, 0); gTB.add(tb); var mach = new T.Mesh(new T.CylinderGeometry(0.4, 0.4, 5.4, 18), mo(0xE53935, 0.6)); mach.rotation.z = Math.PI / 2; mach.position.set(-1.6, 6.2, 0); gM.add(mach);
  chu(tt, 'tế bào lót ruột già', 4.4, '#F8BBD0', [-1.6, -0.3, 0.6]); chu(tt, 'máu tĩnh mạch', 3.4, '#EF9A9A', [-1.6, 7.0, 0]); chu(tt, 'acetic (2C)', 2.4, '#81D4FA', [4.6, 4.8, 0]); chu(tt, 'propionic (3C)', 2.8, '#FFCC80', [4.6, 4.2, 0]); chu(tt, 'butyric (4C)', 2.6, '#EF9A9A', [4.6, 3.6, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, -0.1, 0]));
  function capNhat(tg) {
    var u = (tg % 14) / 14, h = 1 - sm((u - 0.94) / 0.06), cat = sm((u - 0.2) / 0.3) * h;
    X.set(function (q) { return [-5.2 + q * 0.55 + (cat * 0.35 * (q > 10 ? 1 : 0)) * Math.sin(tg), 2.8 + Math.sin(q * 0.5) * 0.3 - cat * 0.7 * (q > 10 ? q - 10 : 0) * 0.1, 0]; });
    vk.forEach(function (v, k) { v.position.set(-4.4 + k * 1.6, 3.3 + (k % 2) * 0.1, 0.3); v.rotation.z = Math.PI / 2 + Math.sin(tg * 3 + k) * 0.2; });
    P.forEach(function (o, k) { var f = ((tg * 0.18 + k / 9) % 1) * cat, tx = o.t === 2 ? -1.6 + (k % 4) * 0.5 : o.t === 0 ? -1.6 + (k % 3) * 0.4 : 0, ty = o.t === 2 ? 1.5 : 5.6;
      var ox = -4 + k * 0.9, oy = 3.4; o.g.visible = cat > 0.05; o.g.position.set(ox + (tx - ox) * f, oy + (ty - oy) * f + (o.t === 1 ? 1.2 * Math.sin(f * 3.1) : 0), 0.6 + 0.2 * (k % 3)); });
  }
  capNhat(0);
  return {
    ten: 'Lên men ở ruột già', camera: { pos: [0.8, 4.8, 14.4], target: [-0.6, 3.2, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'chatxo', ten: 'Sợi chất xơ', obj: gXo, neo: [-3.6, 3.8, 0.4], tach: [-1.4, 1.4, 0], chucNang: 'Vi khuẩn phân giải để lấy năng lượng khi thiếu oxy; vi khuẩn có enzyme mà người không có.' },
      { so: 2, id: 'vikhuan', ten: 'Vi khuẩn ruột già', obj: gVk, neo: [-1.0, 3.9, 0.6], tach: [0, 1.0, 1.8], chucNang: 'Thực hiện lên men đại tràng.' },
      { so: 3, id: 'acid', ten: 'Acid béo chuỗi ngắn', obj: gA, neo: [3.6, 4.4, 0.8], tach: [1.8, 0.6, 0], chucNang: 'Acid acetic, propionic và butyric lần lượt có 2, 3 và 4 carbon.' },
      { so: 4, id: 'tebao', ten: 'Tế bào lót ruột già', obj: gTB, neo: [-1.6, 1.6, 1.2], tach: [0, -0.8, 1.8], chucNang: 'Lấy khoảng 60–70% năng lượng từ acid butyric.' },
      { so: 5, id: 'mau', ten: 'Máu tĩnh mạch', obj: gM, neo: [-1.6, 6.8, 0.2], tach: [0, 1.6, 0], chucNang: 'Loại chính trong máu là acid acetic.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Acetic'], ['#FFB74D', 'Propionic'], ['#EF5350', 'Butyric']],
    buoc: [
      { ten: 'Vi khuẩn phân giải chất xơ khi thiếu oxy', pha: [], bp: 'vikhuan' },
      { ten: 'Tạo acid acetic, propionic, butyric', pha: [], bp: 'acid' },
      { ten: 'Tế bào ruột lấy năng lượng từ acid butyric', pha: [], bp: 'tebao' },
      { ten: 'Acid acetic là loại chính trong máu tĩnh mạch', pha: [], bp: 'mau' },
    ],
  };
};
