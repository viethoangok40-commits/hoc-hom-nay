/* Mô hình: BÀI KHÍ VÀ ÁP SUẤT TRONG HỘP – bài CNTP-Ngay12, Cảnh 2.1. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bai-khi-ap-suat'] = function (T, ctx) {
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
  var gHop = nhom(), gKhi = nhom(), gNap = nhom(), gAp = nhom(), tt = nhom(), G = [], N = 31;
  var hop = new T.Mesh(new T.CylinderGeometry(1.7, 1.7, 3.4, 40, 1, true), mo(0xCFD8DC, 0.35)); hop.position.set(-1.8, 2.0, 0); gHop.add(hop);
  var dh = new T.Mesh(new T.CylinderGeometry(1.7, 1.7, 0.12, 40), can(0x90A4AE, { metalness: 0.8 })); dh.position.set(-1.8, 0.36, 0); gHop.add(dh);
  var food = new T.Mesh(new T.CylinderGeometry(1.6, 1.6, 1.1, 32), can(0xFFB74D)); food.position.set(-1.8, 0.97, 0); gHop.add(food);
  var nap = new T.Mesh(new T.SphereGeometry(1.7, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), can(0xB0BEC5, { metalness: 0.85, roughness: 0.3 })); nap.position.set(-1.8, 3.7, 0); nap.scale.y = 0.06; gNap.add(nap);
  for (k = 0; k < N; k++) { var g = U.sphere(0.12, can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), [0, 0, 0]); gKhi.add(g); G.push(g); }
  gAp.add(U.box(0.5, 3.4, 0.5, mo(0xFFFFFF, 0.2), [4.6, 2.0, 0]));
  var bar = U.box(0.38, 1, 0.38, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.5 }), [4.6, 0.3, 0]); bar.geometry.translate(0, 0.5, 0); gAp.add(bar);
  chu(tt, 'áp suất trong hộp', 3.4, '#CFD8DC', [4.6, 4.2, 0]);
  var s0 = chu(tt, '', 5.0, '#FFE082', [-1.8, 5.9, 0]), s1 = chu(tt, '', 5.0, '#EF9A9A', [-1.8, 5.3, 0]), s2 = chu(tt, '', 3.0, '#FFAB91', [-1.8, 0.0, 1.8]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var k0 = val ? Math.round(val.k) : 4, n = 3 + Math.round(k0 * 7), u = (tg % 12) / 12, heat = sm((u - 0.1) / 0.35) * (1 - sm((u - 0.7) / 0.25));
    G.forEach(function (g, q) { g.visible = q < n; var w = tg * (1 + 2 * heat) * (0.7 + rnd(q)); g.position.set(-1.8 + 1.3 * Math.sin(w + q * 3), 2.6 + 0.8 * Math.sin(w * 0.9 + q * 5), 0.9 * Math.sin(w * 1.1 + q * 7)); });
    var bu = (n / N) * heat; nap.scale.y = 0.06 + 0.55 * bu; bar.scale.y = 0.2 + 3.0 * (n / N) * (0.55 + 0.45 * heat);
    food.material.emissive.setHex(0xE65100); food.material.emissiveIntensity = 0.5 * heat;
    s0.userData.viet('khí còn lại: ' + ['rất ít', 'ít', 'vừa', 'nhiều', 'rất nhiều'][k0]); s1.userData.viet(bu > 0.5 ? 'hộp dễ phồng, bật nắp' : heat > 0.2 ? 'áp suất nhỏ, hộp yên' : 'hộp chưa nóng');
    s2.userData.viet(heat > 0.2 ? 'đang thanh trùng' : 'chưa gia nhiệt');
  }
  capNhat(0, 0, { k: 4 });
  return {
    ten: 'Bài khí giảm áp suất khi thanh trùng', camera: { pos: [1.2, 4.0, 13.2], target: [0.6, 2.8, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'k', nhan: 'Khí còn lại trong hộp', min: 0, max: 4, buoc: 1, mac: 4, don: '', chu: function (v) { return ['rất ít', 'ít', 'vừa', 'nhiều', 'rất nhiều'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'hop', ten: 'Hộp đồ hộp', obj: gHop, neo: [-1.8, 3.2, 1.8], tach: [-1.6, 0.6, 0], chucNang: 'Hộp chứa thực phẩm; bài khí là loại bớt không khí có oxy còn trong hộp trước khi ghép kín.' },
      { so: 2, id: 'khi', ten: 'Không khí còn trong hộp', obj: gKhi, neo: [-1.8, 3.0, 1.0], tach: [1.6, 0.6, 0], chucNang: 'Khí chứa oxy; bớt khí thì áp suất trong hộp khi thanh trùng nhỏ hơn và hạn chế oxy hóa.' },
      { so: 3, id: 'nap', ten: 'Nắp hộp', obj: gNap, neo: [-1.8, 4.2, 1.6], tach: [0, 1.0, 1.6], chucNang: 'Để hộp tránh biến dạng, bật nắp và nứt các mối hàn khi áp suất trong hộp tăng.' },
      { so: 4, id: 'apsuat', ten: 'Cột áp suất trong hộp', obj: gAp, neo: [4.6, 2.0, 0.6], tach: [1.6, 0.4, 0], chucNang: 'Càng nhiều khí thì cột áp suất càng cao khi hộp nóng (chiều hướng vẽ, không có số đo).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Không khí còn trong hộp'], ['#EF5350', 'Áp suất']],
    buoc: [
      { ten: 'Còn nhiều khí trong hộp', pha: [], bp: 'khi' },
      { ten: 'Hộp nóng lên khi thanh trùng thì khí nở ra, áp suất tăng, nắp phồng', pha: [], bp: 'nap' },
      { ten: 'Bài khí trước khi ghép kín thì áp suất nhỏ, hộp ít bị biến dạng', pha: [], bp: 'apsuat' },
    ],
  };
};
