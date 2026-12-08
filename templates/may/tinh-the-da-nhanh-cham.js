/* Mô hình: LẠNH ĐÔNG NHANH VÀ CHẬM – bài CNTP-Ngay17, Cảnh 4.4. Nguồn: giáo trình tr.279–280. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['tinh-the-da-nhanh-cham'] = function (T, ctx) {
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
  var gTB = nhom(), gDa = nhom(), gMam = nhom(), gNK = nhom(), tt = nhom(), IC = [], SD = [];
  var tb = new T.Mesh(new T.SphereGeometry(2.8, 40, 28), mo(0xA5D6A7, 0.28)); tb.position.set(0, 3.0, 0); gTB.add(tb);
  gTB.add(U.sphere(0.6, can(0x66BB6A), [-0.6, 3.0, 0.2]));
  for (k = 0; k < 60; k++) { var a = k * 2.399963, r = 2.2 * Math.sqrt((k + 0.5) / 60), c = new T.Mesh(new T.OctahedronGeometry(1, 0), can(0xE1F5FE, { emissive: 0x81D4FA, emissiveIntensity: 0.5 })); c.position.set(Math.cos(a) * r, 3.0 + Math.sin(a * 1.3) * r * 0.7, Math.sin(a * 2.1) * r * 0.5); gDa.add(c); IC.push(c); }
  for (k = 0; k < 12; k++) { var s = U.sphere(0.08, can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.9 }), [0, 0, 0]); gMam.add(s); SD.push(s); }
  var s0 = chu(tt, '', 4.4, '#FFE082', [0, 6.6, 0]), s1 = chu(tt, '', 4.6, '#A5D6A7', [0, 6.0, 0]), s2 = chu(tt, '', 4.6, '#B0BEC5', [0, 5.4, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var v = val ? Math.round(val.v) : 0, n = [4, 18, 56][v], sz = [0.62, 0.3, 0.14][v];
    IC.forEach(function (c, q) { c.visible = q < n; c.scale.setScalar(sz * (0.85 + 0.3 * rnd(q + 3))); c.rotation.y = q + tg * 0.1; });
    SD.forEach(function (s, q) { s.visible = q < [3, 7, 12][v]; var a = tg * 0.6 + q * 1.9; s.position.set(1.2 * Math.cos(a) * (0.5 + rnd(q)), 3.0 + 1.2 * Math.sin(a * 1.2), 0.9 * Math.sin(a)); });
    tb.scale.setScalar(v === 0 ? 1.0 + 0.04 * Math.sin(tg * 2) : 1.0);
    s0.userData.viet('lạnh đông ' + ['chậm', 'vừa', 'nhanh'][v]); s1.userData.viet(['ít mầm: ít tinh thể, to', 'nhiều mầm hơn', 'rất nhiều mầm: tinh thể nhỏ'][v]); s2.userData.viet(['tinh thể to đẩy thành tế bào', 'tinh thể nhỏ dần', 'tinh thể nhỏ, tế bào nguyên vẹn hơn'][v]);
  }
  capNhat(0, 0, { v: 0 });
  return {
    ten: 'Lạnh đông nhanh hay chậm: số và kích thước tinh thể đá', camera: { pos: [0.6, 4.2, 13.0], target: [0.4, 3.2, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'v', nhan: 'Tốc độ lạnh đông', min: 0, max: 2, buoc: 1, mac: 0, don: '', chu: function (v) { return ['chậm', 'vừa', 'nhanh'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'tebao', ten: 'Tế bào thực phẩm', obj: gTB, neo: [-2.4, 4.8, 1.2], tach: [-1.6, 0.8, 0], chucNang: 'Lạnh đông chậm tạo tinh thể đá lớn phá vỡ cấu trúc tế bào (lời cô buổi 03/11).' },
      { so: 2, id: 'da', ten: 'Tinh thể đá', obj: gDa, neo: [0, 3.0, 1.6], tach: [0, -1.0, 1.6], chucNang: 'Tốc độ lạnh đông càng nhanh thì số tinh thể càng nhiều và kích thước càng nhỏ.' },
      { so: 3, id: 'mam', ten: 'Mầm tinh thể', obj: gMam, neo: [1.4, 4.4, 1.0], tach: [1.6, 0.8, 0], chucNang: 'Tinh thể đá cần mầm; trong thực phẩm đa số là mầm dị thể, hình thành chủ yếu trong giai đoạn quá lạnh; lạnh đông càng nhanh thì lượng mầm càng nhiều.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#81D4FA', 'Tinh thể đá'], ['#66BB6A', 'Nhân tế bào']],
    buoc: [
      { ten: 'Tinh thể đá cần mầm, hình thành chủ yếu lúc quá lạnh', pha: [], bp: 'mam' },
      { ten: 'Lạnh đông càng nhanh thì mầm càng nhiều nên tinh thể càng nhiều', pha: [], bp: 'da' },
      { ten: 'Tinh thể càng nhiều thì càng nhỏ, ít phá cấu trúc tế bào', pha: [], bp: 'tebao' },
    ],
  };
};
