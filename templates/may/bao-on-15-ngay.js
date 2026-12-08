/* Mô hình: BẢO ÔN ĐỒ HỘP – bài CNTP-Ngay14, Cảnh 3.1. Nguồn: giáo trình Lê Mỹ Hồng, chương 5. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bao-on-15-ngay'] = function (T, ctx) {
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
  var gKe = nhom(), gHop = nhom(), gBien = nhom(), tt = nhom(), HP = [], BAD = [2, 7, 12];
  [1.2, 2.8, 4.4].forEach(function (y) { gKe.add(U.box(13, 0.14, 2.0, can(0x8D6E63), [0, y, 0])); });
  [-6.5, 6.5].forEach(function (x) { gKe.add(U.box(0.18, 3.5, 2.0, can(0x8D6E63), [x, 2.8, 0])); });
  for (k = 0; k < 15; k++) { var r = Math.floor(k / 5), c = k % 5, h = new T.Mesh(new T.CylinderGeometry(0.6, 0.6, 1.0, 24), can(0xB0BEC5, { metalness: 0.85, roughness: 0.3 })); h.position.set(-5.2 + c * 2.0, 1.85 + r * 1.6, 0); gHop.add(h); HP.push(h); }
  var bm = U.box(2.6, 1.0, 0.15, can(0xEF5350), [0, 6.0, 0]); gBien.add(bm); var s0 = chu(tt, '', 5.0, '#FFE082', [0, 7.0, 0]), s1 = chu(tt, '', 4.4, '#FFFFFF', [0, 6.0, 0.2]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var n = val ? Math.round(val.n) : 5, du = n >= 15;
    HP.forEach(function (h, q) { var i = BAD.indexOf(q), ph = i >= 0 ? Math.min(1, Math.max(0, (n - 3 - i * 2) / 6)) : 0; h.scale.set(1 + 0.18 * ph, 1 + 0.32 * ph, 1 + 0.18 * ph); h.material.color.setHex(ph > 0.5 ? 0xFFAB91 : 0xB0BEC5); });
    bm.material.color.setHex(du ? 0x43A047 : 0xE53935); bm.material.emissive.setHex(du ? 0x1B5E20 : 0x7F0000); bm.material.emissiveIntensity = 0.5;
    s0.userData.viet('bảo ôn ' + n + ' ngày'); s1.userData.viet(du ? 'đủ 15 ngày: xuất xưởng được' : 'chưa đủ 15 ngày', '#FFFFFF');
  }
  capNhat(0, 0, { n: 5 });
  return {
    ten: 'Bảo ôn tối thiểu 15 ngày', camera: { pos: [0.4, 4.6, 15.0], target: [0, 3.4, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'n', nhan: 'Số ngày bảo ôn', min: 0, max: 20, buoc: 1, mac: 5, don: '', chu: function (v) { return Math.round(v) + ' ngày'; } }],
    boPhan: [
      { so: 1, id: 'ke', ten: 'Kệ kho thành phẩm', obj: gKe, neo: [-6.5, 4.4, 1.2], tach: [-1.6, 0.8, 0], chucNang: 'Đồ hộp sau thanh trùng và làm nguội được chuyển tới kho thành phẩm để bảo ôn.' },
      { so: 2, id: 'hop', ten: 'Đồ hộp đang bảo ôn', obj: gHop, neo: [0, 1.8, 1.4], tach: [0, -1.0, 1.6], chucNang: 'Các thành phần ổn định về phẩm chất và có thể phát hiện được hộp hỏng (hộp phồng vẽ bằng hộp to ra).' },
      { so: 3, id: 'bien', ten: 'Biển xuất xưởng', obj: gBien, neo: [0, 6.0, 0.6], tach: [0, 1.0, 1.6], chucNang: 'Thời gian ổn định tối thiểu 15 ngày; đồ hộp không được xuất xưởng trước thời gian này. Sau bảo ôn mới dán nhãn và đóng thùng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#B0BEC5', 'Hộp tốt'], ['#FFAB91', 'Hộp hỏng lộ ra']],
    buoc: [
      { ten: 'Hộp sau thanh trùng và làm nguội vào kho để bảo ôn', pha: [], bp: 'ke' },
      { ten: 'Trong lúc bảo ôn có thể phát hiện được hộp hỏng', pha: [], bp: 'hop' },
      { ten: 'Đủ tối thiểu 15 ngày mới được xuất xưởng, dán nhãn và đóng thùng', pha: [], bp: 'bien' },
    ],
  };
};
