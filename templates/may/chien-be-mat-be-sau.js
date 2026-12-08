/* Mô hình: CHIÊN BỀ MẶT VÀ CHIÊN BỀ SÂU – bài CNTP-Ngay15, Cảnh 3.1. Nguồn: giáo trình tr.258–259. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['chien-be-mat-be-sau'] = function (T, ctx) {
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
  var gChao = nhom(), gDau = nhom(), gTP = nhom(), gNhiet = nhom(), tt = nhom(), DT = [], H = [];
  gChao.add(U.box(9.6, 0.3, 4.2, can(0x37474F, { metalness: 0.6 }), [0, 0.4, 0])); [-4.7, 4.7].forEach(function (x) { gChao.add(U.box(0.2, 3.2, 4.2, can(0x37474F, { metalness: 0.6 }), [x, 1.95, 0])); }); gChao.add(U.box(9.6, 3.2, 0.2, can(0x37474F, { metalness: 0.6 }), [0, 1.95, -2.1]));
  var dau = U.box(9.0, 1, 3.8, mo(0xFFC107, 0.5), [0, 0.55, 0]); dau.geometry.translate(0, 0.5, 0); gDau.add(dau);
  [-2.6, 0, 2.6].forEach(function (x) { gTP.add(U.box(1.6, 1.4, 1.6, can(0xFFCC80), [x, 1.25, 0])); });
  for (k = 0; k < 24; k++) { var d = U.sphere(0.07, can(0xFF8F00, { emissive: 0xFF6F00, emissiveIntensity: 0.6 }), [-2.6 + (k % 3) * 2.6 + 0.5 * Math.cos(k * 2.1), 1.25 + 0.5 * Math.sin(k * 1.7), 0.5 * Math.sin(k * 3.3)]); gTP.add(d); DT.push(d); }
  for (k = 0; k < 8; k++) { var h = U.sphere(0.12, can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.9 }), [0, 0, 0]); gNhiet.add(h); H.push(h); }
  var s0 = chu(tt, '', 4.0, '#FFE082', [0, 6.0, 0]), s1 = chu(tt, '', 4.6, '#A5D6A7', [0, 5.4, 0]), s2 = chu(tt, '', 4.6, '#FFCC80', [0, 4.8, 0]), s3 = chu(tt, '', 4.6, '#B0BEC5', [0, 4.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0; dau.scale.y = s ? 2.6 : 0.5;
    DT.forEach(function (d, q) { d.visible = q < (s ? 24 : 6); });
    H.forEach(function (h, q) { var f = (tg * (s ? 0.7 : 0.4) + q / 8) % 1; h.position.set(-4 + q * 1.15, 0.0 + f * 1.8, 1.5 * Math.sin(q * 2.2)); h.scale.setScalar(s ? 1.2 : 0.8); });
    s0.userData.viet(s ? 'chiên bề sâu' : 'chiên bề mặt'); s1.userData.viet(s ? 'ngập hoàn toàn' : 'lớp dầu mỏng, không ngập'); s2.userData.viet(s ? '800–1.000 W/m²·K' : '200–450 W/m²·K'); s3.userData.viet(s ? 'dầu nhiều hơn, dùng ở công nghiệp' : 'ít dầu, hợp gia đình');
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Chiên bề mặt và chiên bề sâu', camera: { pos: [0.6, 4.6, 14.6], target: [0, 2.6, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Kiểu chiên', min: 0, max: 1, buoc: 1, mac: 0, don: '', chu: function (v) { return Math.round(v) ? 'chiên bề sâu' : 'chiên bề mặt'; } }],
    boPhan: [
      { so: 1, id: 'chao', ten: 'Chảo chiên', obj: gChao, neo: [-4.7, 3.4, 1.0], tach: [-1.6, 0.8, 0], chucNang: 'Chiên bề mặt: bề mặt phẳng nằm ngang gia nhiệt từ bên dưới; chiên bề sâu: toàn bộ sản phẩm ngâm trong shortening nóng.' },
      { so: 2, id: 'dau', ten: 'Lớp dầu', obj: gDau, neo: [4.0, 0.9, 1.6], tach: [1.6, -0.6, 0], chucNang: 'Chiên bề mặt phủ lớp dầu mỏng thấp hơn chiều cao mẫu nên phải lật đảo; chiên bề sâu ngập hoàn toàn.' },
      { so: 3, id: 'thucpham', ten: 'Thực phẩm', obj: gTP, neo: [0, 2.4, 1.2], tach: [0, 1.0, 1.6], chucNang: 'Tiêu hao dầu và hàm lượng dầu trong sản phẩm của chiên bề sâu luôn cao hơn chiên bề mặt.' },
      { so: 4, id: 'nhiet', ten: 'Dòng nhiệt từ đáy', obj: gNhiet, neo: [-3.0, 1.0, 1.6], tach: [-1.6, -0.6, 0], chucNang: 'Hệ số truyền nhiệt bề mặt khoảng 200–450 W/m²·K, bề sâu có thể lên 800–1.000 W/m²·K.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFC107', 'Dầu'], ['#FF8F00', 'Dầu trong thực phẩm']],
    buoc: [
      { ten: 'Chiên bề mặt: lớp dầu mỏng, thực phẩm không ngập, ít dầu, 200–450 W/m²·K', pha: [], bp: 'dau' },
      { ten: 'Chiên bề sâu: ngập hoàn toàn, truyền nhiệt cao hơn (800–1.000 W/m²·K)', pha: [], bp: 'nhiet' },
      { ten: 'Chiên bề sâu thấm nhiều dầu hơn nhưng dùng phổ biến trong công nghiệp', pha: [], bp: 'thucpham' },
    ],
  };
};
