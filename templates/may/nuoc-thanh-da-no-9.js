/* Mô hình: NƯỚC THÀNH ĐÁ NỞ KHOẢNG 9% – bài CNTP-Ngay18, Cảnh 1.1. Nguồn: giáo trình tr.281. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['nuoc-thanh-da-no-9'] = function (T, ctx) {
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
  var gBinh = nhom(), gPT = nhom(), gMuc = nhom(), tt = nhom(), P = [], L = [], X0 = [];
  var binh = new T.Mesh(new T.CylinderGeometry(2.6, 2.6, 5.6, 36, 1, true), mo(0xCFD8DC, 0.25)); binh.position.set(-1.0, 3.2, 0); gBinh.add(binh); var dnb = new T.Mesh(new T.CylinderGeometry(2.6, 2.6, 0.14, 36), mo(0xCFD8DC, 0.5)); dnb.position.set(-1.0, 0.4, 0); gBinh.add(dnb);
  var nuoc = new T.Mesh(new T.CylinderGeometry(2.5, 2.5, 1, 36), mo(0x4FC3F7, 0.35)); nuoc.geometry.translate(0, 0.5, 0); nuoc.position.set(-1.0, 0.5, 0); gBinh.add(nuoc);
  var muc = U.box(6.0, 0.05, 0.1, can(0xFFEB3B, { emissive: 0xFFC107, emissiveIntensity: 0.8 }), [-1.0, 3.9, 0.0]); gMuc.add(muc); gMuc.add(U.box(0.4, 0.05, 0.1, can(0xFFEB3B), [-4.4, 3.9, 0]));
  for (k = 0; k < 27; k++) { var p = new T.Group(); p.add(U.sphere(0.2, can(0xEF5350), [0, 0, 0])); p.add(U.sphere(0.12, can(0xFFFFFF), [0.22, 0.14, 0])); p.add(U.sphere(0.12, can(0xFFFFFF), [-0.22, 0.14, 0])); gPT.add(p); P.push(p); X0.push([-1.0 + (rnd(k) - 0.5) * 3.4, 0.9 + rnd(k + 50) * 2.4, (rnd(k + 90) - 0.5) * 3.4]); }
  var s0 = chu(tt, '', 4.4, '#FFE082', [-1.0, 6.5, 0]), s1 = chu(tt, '', 4.6, '#A5D6A7', [-1.0, 5.9, 0]), s2 = chu(tt, '', 3.0, '#FFEE58', [3.6, 4.1, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var f = val ? val.f : 0, h = 3.0 * (1 + 0.09 * sm(f)); nuoc.scale.y = h; nuoc.material.color.setHex(f > 0.6 ? 0xE1F5FE : 0x4FC3F7); muc.position.y = 0.5 + h;
    P.forEach(function (p, q) { var i = q % 3, j = Math.floor(q / 3) % 3, l = Math.floor(q / 9), lat = [-1.0 + (i - 1) * 1.2, 0.9 + l * 1.15 * 1.09 + 0.1, (j - 1) * 1.2], x = X0[q], t = sm(f); var jit = (1 - t) * 0.12; p.position.set(x[0] + (lat[0] - x[0]) * t + jit * Math.sin(tg * 5 + q), x[1] * (1 - t) * (1 / 1) + lat[1] * t - (1 - t) * 0.0, x[2] + (lat[2] - x[2]) * t + jit * Math.cos(tg * 4 + q)); p.position.y = (0.9 + (x[1] - 0.9) * 0.9 * (1 - t) * 1.0 + 0.0) * (1 - t) + lat[1] * t; p.rotation.z = (1 - t) * (tg + q); });
    s0.userData.viet(f < 0.05 ? 'nước lỏng' : f > 0.95 ? 'đá' : 'đang đóng băng'); s1.userData.viet(f > 0.95 ? 'mạng thưa: thể tích tăng khoảng 9%' : f < 0.05 ? 'phân tử xô lệch, nằm sát nhau' : 'phân tử dần vào vị trí cố định'); s2.userData.viet('+' + (9 * sm(f)).toFixed(1).replace('.', ',') + ' %');
  }
  capNhat(0, 0, { f: 0 });
  return {
    ten: 'Nước thành đá nở khoảng 9%', camera: { pos: [1.0, 4.6, 14.4], target: [0.4, 3.2, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'f', nhan: 'Mức đóng băng', min: 0, max: 1, buoc: 0.05, mac: 0, don: '', chu: function (v) { return v < 0.05 ? 'nước lỏng' : v > 0.95 ? 'đá' : 'đang đóng băng ' + Math.round(v * 100) + '%'; } }],
    boPhan: [
      { so: 1, id: 'binh', ten: 'Bình chứa nước', obj: gBinh, neo: [-1.0, 5.4, 1.6], tach: [-1.6, 0.8, 0], chucNang: 'Cùng một khối lượng nước nhưng khi thành đá chiếm chỗ nhiều hơn khoảng 9% (nước tinh khiết).' },
      { so: 2, id: 'phantu', ten: 'Phân tử nước', obj: gPT, neo: [-1.0, 2.4, 1.8], tach: [0, -1.0, 1.6], chucNang: 'Nước lỏng: liên kết hydro liên tục nối rồi tách nên phân tử trượt qua nhau; thành đá: mỗi phân tử bị giữ cố định với bốn phân tử bên cạnh theo mạng có nhiều khoảng trống (giải thích của album).' },
      { so: 3, id: 'muc', ten: 'Vạch mực nước', obj: gMuc, neo: [3.6, 3.9, 0.6], tach: [1.6, 0.6, 0], chucNang: 'Mực dâng lên khi đóng băng, cho thấy thể tích tăng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Phân tử nước (O)'], ['#4FC3F7', 'Nước']],
    buoc: [
      { ten: 'Nước lỏng: phân tử nằm sát nhau và trượt qua nhau', pha: [], bp: 'phantu' },
      { ten: 'Khi đóng băng phân tử bị giữ cố định theo mạng có nhiều khoảng trống', pha: [], bp: 'phantu' },
      { ten: 'Thể tích tăng khoảng 9% nên mực nước dâng lên', pha: [], bp: 'muc' },
    ],
  };
};
