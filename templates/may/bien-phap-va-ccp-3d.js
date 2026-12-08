/* Mô hình: BIỆN PHÁP KIỂM SOÁT VÀ CCP – bài CNTP-Ngay13, Cảnh 2.2. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bien-phap-va-ccp-3d'] = function (T, ctx) {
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
  var gBC = nhom(), gCong = nhom(), gMN = nhom(), gSP = nhom(), tt = nhom(), GX = [-5.4, -1.8, 1.8, 5.4], CG = [], HZ = [];
  gBC.add(U.box(15, 0.25, 2.4, can(0x546E7A), [0, 0.5, 0]));
  GX.forEach(function (x, q) { var c = q === 3 ? 0xEF5350 : 0x42A5F5, g = nhom(); g.add(U.box(0.2, 2.6, 0.3, can(c, { emissive: c, emissiveIntensity: 0.15 }), [x - 0.9, 1.9, 0])); g.add(U.box(0.2, 2.6, 0.3, can(c, { emissive: c, emissiveIntensity: 0.15 }), [x + 0.9, 1.9, 0])); g.add(U.box(2.0, 0.25, 0.3, can(c, { emissive: c, emissiveIntensity: 0.15 }), [x, 3.3, 0])); gCong.add(g); CG.push(g); chu(tt, ['rửa tay', 'lưới côn trùng', 'kiểm tra nguyên liệu', 'thanh trùng'][q], 2.6, q === 3 ? '#EF9A9A' : '#90CAF9', [x, 4.0, 0]); });
  for (k = 0; k < 10; k++) { var h = U.sphere(0.2, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.6 }), [0, 1.0, 0]); gMN.add(h); HZ.push(h); }
  gSP.add(U.box(1.0, 0.8, 1.0, can(0xFFCC80), [7.2, 1.1, 0]));
  var s0 = chu(tt, '', 4.6, '#FFE082', [0, 5.9, 0]), s1 = chu(tt, '', 5.2, '#A5D6A7', [0, 5.3, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 3, gx = GX[s];
    CG.forEach(function (g, q) { g.scale.setScalar(q === s ? 1.12 : 1); g.children.forEach(function (c) { c.material.emissiveIntensity = q === s ? 0.8 : 0.1; }); });
    HZ.forEach(function (h, q) { var f = (tg * 0.25 + q / 10) % 1, x = -7 + 14 * f, sau = x > gx; h.position.set(x, 1.0 + 0.1 * Math.sin(q + tg * 3), 0.5 * Math.sin(q * 2)); h.scale.setScalar(sau ? (s === 3 ? 0.001 : 0.45) : 1); });
    s0.userData.viet(['rửa tay', 'lưới chắn côn trùng', 'kiểm tra nguyên liệu', 'thanh trùng > 100 °C'][s]);
    s1.userData.viet(s === 3 ? 'CCP: bước có biện pháp thiết yếu' : 'biện pháp kiểm soát (thường là tiên quyết)');
  }
  capNhat(0, 0, { s: 3 });
  return {
    ten: 'Biện pháp kiểm soát và điểm kiểm soát tới hạn', camera: { pos: [0.6, 4.6, 16.0], target: [0.4, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Biện pháp', min: 0, max: 3, buoc: 1, mac: 3, don: '', chu: function (v) { return ['rửa tay', 'lưới chắn côn trùng', 'kiểm tra nguyên liệu', 'thanh trùng > 100 °C'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'bangchuyen', ten: 'Dây chuyền', obj: gBC, neo: [-6.4, 0.6, 1.4], tach: [-1.6, -0.6, 0], chucNang: 'Đường đi của sản phẩm và mối nguy qua các bước.' },
      { so: 2, id: 'cong', ten: 'Bốn cổng biện pháp', obj: gCong, neo: [0, 3.4, 1.0], tach: [0, 1.0, 1.6], chucNang: 'Biện pháp kiểm soát là hành động hay hoạt động ngăn ngừa, loại bỏ mối nguy hoặc giảm tới mức chấp nhận được; phần lớn thuộc chương trình tiên quyết.' },
      { so: 3, id: 'mongu', ten: 'Hạt mối nguy', obj: gMN, neo: [-3.5, 1.6, 0.8], tach: [-1.6, 0.6, 0], chucNang: 'Mối nguy đi theo dây chuyền cho tới khi gặp biện pháp kiểm soát.' },
      { so: 4, id: 'sp', ten: 'Sản phẩm', obj: gSP, neo: [7.2, 1.8, 0.6], tach: [1.6, 0.4, 0], chucNang: 'CCP là bước áp dụng biện pháp thiết yếu để kiểm soát một mối nguy đáng kể; ở đồ hộp pH trên 4,2 khâu thanh trùng trên 100 °C thường được coi là CCP (kiến thức thêm).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Biện pháp tiên quyết'], ['#EF5350', 'CCP / mối nguy']],
    buoc: [
      { ten: 'Dây chuyền có nhiều biện pháp kiểm soát: rửa tay, lưới chắn, kiểm tra nguyên liệu', pha: [], bp: 'cong' },
      { ten: 'Mỗi biện pháp ngăn, loại bỏ hoặc giảm mối nguy tới mức chấp nhận được', pha: [], bp: 'mongu' },
      { ten: 'Chỉ bước có biện pháp thiết yếu cho mối nguy đáng kể mới là CCP', pha: [], bp: 'sp' },
    ],
  };
};
