/* Mô hình: BA NHÓM NHIỆT ĐỘ LÀM LẠNH – bài CNTP-Ngay17, Cảnh 1.2. Nguồn: giáo trình tr.272. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ba-nhom-nhiet-do-lam-lanh'] = function (T, ctx) {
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
  var gNK = nhom(), gDai = nhom(), gKe = nhom(), tt = nhom(), SP = [], RG = [[-1, 1], [0, 5], [0, 8]];
  var setT = nhietKe(gNK, -6.0, 0.5); function yT(t) { return 0.5 + 0.5 + 3 * (t + 5) / 15; }
  var dai = U.box(0.3, 1, 0.5, can(0xFFEB3B, { emissive: 0xFFC107, emissiveIntensity: 0.7 }), [-5.6, 0, 0]); dai.geometry.translate(0, 0.5, 0); gDai.add(dai);
  [0.6, 2.2, 3.8].forEach(function (y) { gKe.add(U.box(9.0, 0.12, 2.2, can(0x90A4AE, { metalness: 0.6 }), [0.6, y, 0])); });
  gKe.add(U.box(0.14, 3.4, 2.2, can(0x90A4AE, { metalness: 0.6 }), [-3.9, 2.2, 0])); gKe.add(U.box(0.14, 3.4, 2.2, can(0x90A4AE, { metalness: 0.6 }), [5.1, 2.2, 0]));
  var CS = [[0x80DEEA, 'cá tươi'], [0xEF9A9A, 'thịt'], [0xF48FB1, 'thịt xay'], [0xFFFFFF, 'sữa'], [0xFFF59D, 'kem, yoghurt'], [0xFFB74D, 'pizza'], [0xFFE082, 'bơ'], [0xFFF8E1, 'phô mai cứng'], [0xFFA726, 'nước quả']];
  CS.forEach(function (c, q) { var g = nhom(), r = q % 3, y = 0.7 + (2 - Math.floor(q / 3)) * 0 ; var b = U.box(1.5, 0.9, 1.4, can(c[0]), [-2.4 + r * 3.0, 1.2 + Math.floor(q / 3) * 1.6, 0]); b.userData.g = Math.floor(q / 3); gKe.add(b); SP.push(b); var l = chu(tt, c[1], 2.2, '#CFD8DC', [-2.4 + r * 3.0, 2.0 + Math.floor(q / 3) * 1.6, 0.9]); l.userData.g = Math.floor(q / 3); SP.push(l); });
  var s0 = chu(tt, '', 4.4, '#FFE082', [0.6, 6.4, 0]), s1 = chu(tt, '', 4.8, '#A5D6A7', [0.6, 5.8, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0, r = RG[s]; setT(1.0 - 0.15 * s + (s === 0 ? 0.0 : 0) > 0 ? (r[0] + r[1]) / 2 / 15 + 5 / 15 : 0.4);
    dai.position.set(-5.6, yT(r[0]), 0); dai.scale.y = Math.max(0.1, (r[1] - r[0]) / 15 * 3);
    SP.forEach(function (o) { o.visible = o.userData.g === s; });
    s0.userData.viet('nhóm ' + ['−1 đến +1 °C', '0 đến +5 °C', '0 đến +8 °C'][s]); s1.userData.viet(['cá tươi, thịt, thịt xay', 'sữa, kem, yoghurt, pizza', 'bơ, phô mai cứng, nước quả'][s]);
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Ba nhóm nhiệt độ làm lạnh và sản phẩm hợp từng nhóm', camera: { pos: [-0.4, 4.6, 15.4], target: [-0.2, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Nhóm', min: 0, max: 2, buoc: 1, mac: 0, don: '', chu: function (v) { return ['−1 đến +1 °C', '0 đến +5 °C', '0 đến +8 °C'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'nhietke', ten: 'Nhiệt kế', obj: gNK, neo: [-6.0, 2.4, 0.8], tach: [-1.6, 0.4, 0], chucNang: 'Chia ba nhóm theo nhiệt độ bảo quản yêu cầu.' },
      { so: 2, id: 'dai', ten: 'Dải nhiệt độ của nhóm', obj: gDai, neo: [-5.0, 2.8, 0.6], tach: [0, 1.0, 1.6], chucNang: 'Nhóm 1: −1 đến +1 °C; nhóm 2: 0 đến +5 °C; nhóm 3: 0 đến +8 °C.' },
      { so: 3, id: 'ke', ten: 'Kệ sản phẩm', obj: gKe, neo: [0.6, 4.4, 1.2], tach: [1.6, 0.8, 0], chucNang: 'Nhóm 1 cho cá tươi, thịt, thịt xay, thịt xông khói; nhóm 2 cho thịt thanh trùng đã bao gói, sữa, kem, yoghurt, sandwich, pizza, bột nhào bán thành phẩm; nhóm 3 cho margarine, bơ, phô mai cứng, sản phẩm từ gạo đã nấu, thịt cá đã chế biến, nước quả.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Dải nhiệt độ']],
    buoc: [
      { ten: 'Giáo trình chia làm lạnh thành ba nhóm theo nhiệt độ bảo quản yêu cầu', pha: [], bp: 'nhietke' },
      { ten: 'Mỗi nhóm có một dải nhiệt độ riêng trên nhiệt kế', pha: [], bp: 'dai' },
      { ten: 'Mỗi nhóm hợp với một loại sản phẩm', pha: [], bp: 'ke' },
    ],
  };
};
