/* Mô hình: BỐN NGUYÊN NHÂN HƯ HỎNG DO VI SINH VẬT – bài CNTP-Ngay14, Cảnh 3.2. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bon-nguyen-nhan-hu-hong'] = function (T, ctx) {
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
  var gHop = nhom(), gVS = nhom(), gMoi = nhom(), gNuoc = nhom(), tt = nhom(), V = [];
  var hop = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 3.6, 40, 1, true), mo(0xCFD8DC, 0.3)); hop.position.set(-2.2, 2.4, 0); gHop.add(hop);
  var dn = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 0.14, 40), can(0x90A4AE, { metalness: 0.8 })); dn.position.set(-2.2, 0.6, 0); gHop.add(dn);
  var np = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 0.14, 40), can(0x90A4AE, { metalness: 0.8 })); np.position.set(-2.2, 4.2, 0); gHop.add(np);
  gMoi.add(U.box(0.5, 0.35, 0.5, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.6 }), [-0.0, 4.2, 0]));
  var nuoc = new T.Mesh(new T.BoxGeometry(5.2, 1.2, 3.0), mo(0x4FC3F7, 0.45)); nuoc.position.set(3.6, 1.0, 0); gNuoc.add(nuoc); var nhi = U.sphere(0.2, can(0xEF5350), [3.6, 1.0, 0]); gNuoc.add(nhi);
  for (k = 0; k < 12; k++) { var v = new T.Mesh(new T.CapsuleGeometry(0.09, 0.2, 4, 8), can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.4 })); gVS.add(v); V.push(v); }
  var tk = U.sphere(0.0001, can(0x000000), [0, 0, 0]); var s0 = chu(tt, '', 4.8, '#FFE082', [-1.0, 5.9, 0]), s1 = chu(tt, '', 5.4, '#EF9A9A', [-1.0, 5.3, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0;
    V.forEach(function (v, q) { var a = q * 2.399963, r = 0.4 + 1.5 * Math.sqrt((q + 1) / 12), n = s === 0 ? 5 : s === 1 ? 12 : s === 2 ? 8 : 10, hi = q < n, x = -2.2 + r * Math.cos(a + tg * 0.2), y = 2.4 + 0.9 * Math.sin(a * 1.7 + tg * 0.4);
      if (s === 2 && q >= 4) { var f = ((tg * 0.4 + q / 8) % 1); x = 3.6 - f * 5.2; y = 1.0 + f * 3.2 - 0.0; } v.visible = hi; v.position.set(x, y, 0.8 * Math.sin(a * 3)); v.rotation.z = a + tg; });
    nuoc.visible = nhi.visible = s === 2; gMoi.visible = s === 2;
    s0.userData.viet(['thanh trùng thiếu chế độ', 'làm nguội không thích hợp', 'mối ghép bị hở', 'nhiễm trước thanh trùng'][s]);
    s1.userData.viet(['vi sinh vật còn sống', 'ưa nhiệt lớn ở 49–71 °C', 'nước làm nguội gây nhiễm', 'vệ sinh kém, để quá lâu'][s]);
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Bốn nguyên nhân hư hỏng do vi sinh vật', camera: { pos: [0.4, 4.0, 14.4], target: [0.2, 2.8, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Nguyên nhân', min: 0, max: 3, buoc: 1, mac: 0, don: '', chu: function (v) { return ['thanh trùng thiếu', 'làm nguội chậm', 'mối ghép hở', 'nhiễm trước'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'hop', ten: 'Hộp cắt ngang', obj: gHop, neo: [-2.2, 4.6, 1.4], tach: [-1.6, 0.8, 0], chucNang: 'Hư hỏng do vi sinh vật phổ biến nhất; hộp hỏng có thể phồng hoặc không phồng, khó phát hiện.' },
      { so: 2, id: 'vs', ten: 'Vi sinh vật', obj: gVS, neo: [-2.2, 2.4, 1.2], tach: [0, -0.8, 1.6], chucNang: 'Phân hủy chất hữu cơ tạo CO₂, H₂S, NH₃ hay tiết độc tố; có loài không sinh khí.' },
      { so: 3, id: 'moi', ten: 'Mối ghép', obj: gMoi, neo: [0, 4.2, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Mối ghép bị hở khi áp suất trong hộp tăng lúc thanh trùng.' },
      { so: 4, id: 'nuoc', ten: 'Nước làm nguội', obj: gNuoc, neo: [3.6, 1.0, 1.6], tach: [1.6, -0.6, 0], chucNang: 'Nguồn nhiễm chủ yếu khi mối ghép hở là nước làm nguội.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Vi sinh vật']],
    buoc: [
      { ten: 'Thanh trùng không đủ chế độ: vi sinh vật còn sống', pha: [], bp: 'vs' },
      { ten: 'Làm nguội chậm: vi sinh vật ưa nhiệt lớn ở 49–71 °C', pha: [], bp: 'hop' },
      { ten: 'Mối ghép hở: nước làm nguội đưa vi sinh vật vào; hoặc hộp nhiễm sẵn từ trước thanh trùng', pha: [], bp: 'nuoc' },
    ],
  };
};
