/* Mô hình: BỐN LOẠI BAO BÌ ĐỒ HỘP – bài CNTP-Ngay12, Cảnh 1.2. Nguồn: bảng slide. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bon-loai-bao-bi'] = function (T, ctx) {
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
  var gKL = nhom(), gTT = nhom(), gCT = nhom(), gGi = nhom(), gNh = nhom(), tt = nhom(), X = [-5.4, -1.8, 1.8, 5.4], S = [gKL, gTT, gCT, gGi], H = [];
  var kl = new T.Mesh(new T.CylinderGeometry(0.95, 0.95, 1.9, 32), can(0xB0BEC5, { metalness: 0.85, roughness: 0.3 })); kl.position.set(X[0], 1.35, 0); gKL.add(kl);
  [-0.95, 0.95].forEach(function (y) { var r = new T.Mesh(new T.TorusGeometry(0.95, 0.06, 8, 32), can(0x90A4AE, { metalness: 0.9 })); r.rotation.x = Math.PI / 2; r.position.set(X[0], 1.35 + y, 0); gKL.add(r); });
  var t1 = new T.Mesh(new T.CylinderGeometry(0.95, 0.95, 1.7, 32), mo(0xB3E5FC, 0.45)); t1.position.set(X[1], 1.25, 0); gTT.add(t1);
  var co = new T.Mesh(new T.CylinderGeometry(0.4, 0.5, 0.9, 20), mo(0xB3E5FC, 0.45)); co.position.set(X[1], 2.5, 0); gTT.add(co);
  var np = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 0.22, 20), can(0xFFD54F)); np.position.set(X[1], 3.05, 0); gTT.add(np);
  var ct = new T.Mesh(new T.CylinderGeometry(1.05, 0.8, 1.9, 32), mo(0xFFF59D, 0.75)); ct.position.set(X[2], 1.35, 0); gCT.add(ct);
  var nct = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, 0.1, 32), mo(0xFFF176, 0.9)); nct.position.set(X[2], 2.35, 0); gCT.add(nct);
  gGi.add(U.box(1.7, 2.3, 1.2, can(0xFFE0B2), [X[3], 1.5, 0])); gGi.add(U.box(1.72, 0.5, 1.22, can(0x4FC3F7), [X[3], 1.9, 0]));
  for (i = 0; i < 4; i++) S[i].add(U.sphere(0.45, can(0xFFCC80), [X[i], 1.2, 0]));
  for (k = 0; k < 8; k++) { var h = U.sphere(0.11, can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.8 }), [0, 0, 0]); gNh.add(h); H.push(h); }
  var L = [chu(tt, '', 3.6, '#FFE082', [0, 6.6, 0]), chu(tt, '', 4.8, '#A5D6A7', [0, 5.9, 0]), chu(tt, '', 4.8, '#A5D6A7', [0, 5.3, 0]), chu(tt, '', 4.8, '#EF9A9A', [0, 4.7, 0]), chu(tt, '', 4.8, '#EF9A9A', [0, 4.1, 0])];
  var TX = [['kim loại', '+ nhẹ, bền cơ học', '+ truyền nhiệt tốt', '− ăn mòn, han gỉ', ''], ['thủy tinh', '+ bền hóa học', '+ cảm quan tốt', '− dễ vỡ, nặng', '− truyền nhiệt kém'], ['chất trùng hợp', '+ nhẹ, giá rẻ', '', '− kém bền nhiệt', '− truyền nhiệt kém'], ['giấy nhiều lớp', '+ nhẹ, bền', '', '− cần máy vào hộp riêng', '− dễ móp méo']];
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0;
    S.forEach(function (g, q) { var on = q === s, sc = on ? 1.12 : 0.86; g.scale.setScalar(sc); g.position.set(X[q] * (1 - sc), 0.4 * (1 - sc), 0); });
    H.forEach(function (h, q) { var f = (tg * (s === 0 ? 0.5 : 0.3) + q / 8) % 1; h.visible = s !== 3; h.position.set(X[s] - 3.0 + f * (s === 0 ? 3.0 : 1.9), 1.3 + 0.5 * Math.sin(q * 2.3), 0.3 * Math.cos(q * 1.7)); });
    for (i = 0; i < 5; i++) L[i].userData.viet(TX[s][i]);
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Bốn loại bao bì đồ hộp', camera: { pos: [0.4, 4.2, 15.5], target: [0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Loại bao bì', min: 0, max: 3, buoc: 1, mac: 0, don: '', chu: function (v) { return ['kim loại', 'thủy tinh', 'chất trùng hợp', 'giấy nhiều lớp'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'kimloai', ten: 'Bao bì kim loại', obj: gKL, neo: [-5.4, 3.0, 0.6], tach: [-1.6, 0.8, 0], chucNang: 'Nhẹ, truyền nhiệt tốt, bền cơ học nhưng bị ăn mòn, han gỉ.' },
      { so: 2, id: 'thuytinh', ten: 'Bao bì thủy tinh', obj: gTT, neo: [-1.8, 3.4, 0.6], tach: [-1.6, 0.8, 0], chucNang: 'Bền vững hóa học, cảm quan tốt nhưng dễ vỡ, truyền nhiệt kém, nặng.' },
      { so: 3, id: 'chattrunghop', ten: 'Bao bì chất trùng hợp', obj: gCT, neo: [1.8, 3.0, 0.6], tach: [1.6, 0.8, 0], chucNang: 'Nhẹ, giá rẻ nhưng kém bền nhiệt, truyền nhiệt kém.' },
      { so: 4, id: 'giay', ten: 'Bao bì giấy nhiều lớp', obj: gGi, neo: [5.4, 3.0, 0.6], tach: [1.6, 0.8, 0], chucNang: 'Nhẹ, bền nhưng cần thiết bị vào hộp riêng và dễ móp méo.' },
      { so: 5, id: 'nhiet', ten: 'Dòng nhiệt', obj: gNh, neo: [-3.6, 2.4, 0.4], tach: [0, -1.0, 1.6], chucNang: 'Chạy nhanh qua kim loại, chậm qua thủy tinh và chất trùng hợp theo ý truyền nhiệt tốt hay kém.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFCC80', 'Thực phẩm bên trong'], ['#FF7043', 'Dòng nhiệt']],
    buoc: [
      { ten: 'Bốn loại bao bì: kim loại, thủy tinh, chất trùng hợp, giấy nhiều lớp', pha: [], bp: 'kimloai' },
      { ten: 'Kim loại truyền nhiệt tốt nhưng bị ăn mòn, han gỉ', pha: [], bp: 'nhiet' },
      { ten: 'Thủy tinh bền hóa học nhưng dễ vỡ, nặng và truyền nhiệt kém; không loại nào đạt hết yêu cầu', pha: [], bp: 'thuytinh' },
    ],
  };
};
