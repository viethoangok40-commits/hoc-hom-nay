/* Mô hình: THÙNG QUAY CRYOGENIC – bài CNTP-Ngay17, Cảnh 3.3. Nguồn: giáo trình tr.277. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thung-quay-cryogenic'] = function (T, ctx) {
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
  var gTh = nhom(), gTay = nhom(), gMieng = nhom(), gKhi = nhom(), tt = nhom(), G = nhom(), PD = [], MI = [], KH = [];
  gTh.add(G); G.rotation.z = -0.22; G.position.set(0, 3.2, 0);
  var vo = new T.Mesh(new T.CylinderGeometry(1.7, 1.7, 9.0, 36, 1, true), mo(0xCFD8DC, 0.28)); vo.rotation.z = Math.PI / 2; G.add(vo);
  var bo = new T.Mesh(new T.CylinderGeometry(1.95, 1.95, 9.0, 36, 1, true), mo(0x90A4AE, 0.18)); bo.rotation.z = Math.PI / 2; G.add(bo);
  var tr = new T.Group(); G.add(tr); gTay.add(tr);
  for (k = 0; k < 5; k++) { var a = k * Math.PI * 2 / 5; var td = U.box(8.6, 0.12, 0.5, can(0x78909C, { metalness: 0.6 }), [0, 0, 0]); td.position.set(0, Math.cos(a) * 1.35, Math.sin(a) * 1.35); td.rotation.x = a; tr.add(td); PD.push(td); }
  for (k = 0; k < 14; k++) { var m = U.box(0.5, 0.35, 0.45, can(0xEF9A9A), [0, 0, 0]); G.add(m); gMieng.add(m); MI.push(m); }
  for (k = 0; k < 14; k++) { var h = U.sphere(0.1, can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.6 }), [0, 0, 0]); G.add(h); gKhi.add(h); KH.push(h); }
  gTh.add(U.box(0.5, 2.6, 0.5, can(0x546E7A), [-3.8, 1.3, 0])); gTh.add(U.box(0.5, 2.0, 0.5, can(0x546E7A), [3.8, 1.0, 0]));
  var s0 = chu(tt, '', 4.6, '#FFE082', [0, 6.4, 0]), s1 = chu(tt, '', 4.8, '#A5D6A7', [0, 5.8, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var q = val ? Math.round(val.q) : 1, w = q * 0.9, th = tg * w;
    tr.rotation.x = th;
    MI.forEach(function (m, i) { var f = (tg * (0.1 + 0.08 * q) + i / 14) % 1, x = -3.8 + f * 7.6, a = th * 0.8 + i * 1.7, r = 1.1, up = 0.5 + 0.5 * Math.sin(a); m.position.set(x, (up > 0.5 ? 1 : -1) * (-1.2 + 2.0 * Math.abs(Math.sin(a * 0.5)) * (q ? 1 : 0)) + (q ? 0 : -1.2), r * 0.8 * Math.cos(a)); m.rotation.set(a, a * 0.5, 0); });
    KH.forEach(function (h, i) { var f = (tg * 0.3 + i / 14) % 1; h.position.set(-4.2 + f * 8.4, 0.9 * Math.sin(i * 3 + tg), 1.0 * Math.sin(i * 5)); });
    s0.userData.viet('thùng nằm nghiêng, quay quanh trục'); s1.userData.viet('tay gạt đảo trộn trong khí nitơ lạnh');
  }
  capNhat(0, 0, { q: 1 });
  return {
    ten: 'Thùng quay cryogenic làm lạnh thịt và rau', camera: { pos: [0.6, 4.8, 15.4], target: [0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'q', nhan: 'Tốc độ quay', min: 0, max: 2, buoc: 1, mac: 1, don: '', chu: function (v) { return ['dừng', 'quay chậm', 'quay nhanh'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'thung', ten: 'Thùng quay', obj: gTh, neo: [0, 5.4, 1.4], tach: [-1.6, 0.8, 0], chucNang: 'Thùng hình trụ nằm ngang đặt nghiêng một góc, đường kính 80–120 cm, dài 4–10 m, có lớp bảo ôn cách nhiệt bên ngoài.' },
      { so: 2, id: 'tay', ten: 'Tay gạt', obj: gTay, neo: [-3.0, 3.2, 1.4], tach: [0, -1.0, 1.6], chucNang: 'Tay gạt bên trong đảo trộn: đưa nguyên liệu lên cao rồi để rơi xuống, lặp lại.' },
      { so: 3, id: 'mieng', ten: 'Miếng thực phẩm', obj: gMieng, neo: [0, 2.4, 1.6], tach: [1.6, 0.4, 0], chucNang: 'Dùng làm lạnh thịt đã cắt miếng và một số loại rau, năng suất tới 3 t/h.' },
      { so: 4, id: 'khi', ten: 'Khí nitơ lạnh', obj: gKhi, neo: [3.0, 3.8, 1.2], tach: [1.6, 0.8, 0], chucNang: 'Khí nitơ lạnh và nguyên liệu nạp vào trong thùng; môi chất cryogenic hấp thu nhiệt và chuyển pha để làm lạnh thực phẩm.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF9A9A', 'Thịt, rau miếng'], ['#B3E5FC', 'Khí nitơ lạnh']],
    buoc: [
      { ten: 'Thùng quay nằm nghiêng có lớp bảo ôn bên ngoài', pha: [], bp: 'thung' },
      { ten: 'Khí nitơ lạnh và nguyên liệu nạp vào trong thùng', pha: [], bp: 'khi' },
      { ten: 'Tay gạt đưa nguyên liệu lên cao rồi để rơi xuống, lặp lại', pha: [], bp: 'tay' },
    ],
  };
};
