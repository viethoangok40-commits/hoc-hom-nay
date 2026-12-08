/* Mô hình: ĐỐI LƯU BỀ MẶT VÀ HỆ SỐ h – bài CNTP-Ngay18, Cảnh 4.2. Nguồn: giáo trình tr.284. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['doi-luu-be-mat-h'] = function (T, ctx) {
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
  var gTP = nhom(), gLop = nhom(), gGio = nhom(), gNhiet = nhom(), tt = nhom(), A = [];
  gTP.add(U.box(2.6, 2.2, 2.2, can(0xFFCC80), [0, 1.8, 0])); var tam = U.sphere(0.35, can(0xFFEB3B, { emissive: 0xFFEB3B, emissiveIntensity: 0.8 }), [0, 1.8, 0]); gTP.add(tam);
  var lop = U.box(1, 2.6, 2.6, mo(0xFFAB91, 0.45), [1.3, 1.8, 0]); gLop.add(lop);
  for (k = 0; k < 20; k++) { var a = U.sphere(0.1, can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.7 }), [0, 0, 0]); gGio.add(a); A.push(a); }
  var setT = nhietKe(gNhiet, 5.6, 0.5); chu(tt, 'nhiệt độ tâm', 2.4, '#FFE082', [5.6, 0.2, 0]);
  var s0 = chu(tt, '', 4.2, '#FFE082', [0, 5.8, 0]), s1 = chu(tt, '', 4.8, '#A5D6A7', [0, 5.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.5, 0]));
  function capNhat(tg, e, val) {
    var g = val ? Math.round(val.g) : 0, v = 0.15 + 0.9 * g, u = (tg % 12) / 12, rate = 0.12 + 0.3 * g, tc = Math.max(0.05, 1 - Math.min(1, u * rate * 3));
    A.forEach(function (a, q) { var f = (tg * v * 0.4 + q / 20) % 1; a.position.set(6.0 - f * 12.0, 0.8 + (q % 6) * 0.55, 1.6 * Math.sin(q * 3)); a.visible = true; });
    lop.scale.x = 1.0 / (1 + 1.4 * g); lop.position.x = 1.3 + (lop.scale.x - 1) * 0.5; lop.material.opacity = 0.6 / (1 + 0.6 * g);
    setT(tc); tam.material.emissiveIntensity = 0.2 + 0.8 * tc;
    s0.userData.viet(['không gió', 'gió nhẹ', 'gió vừa', 'gió mạnh'][g]); s1.userData.viet(g === 0 ? 'lớp khí ấm sát bề mặt dày' : g === 3 ? 'lớp khí ấm bị cuốn đi: tâm đông nhanh' : 'lớp khí mỏng dần, đông nhanh hơn');
  }
  capNhat(0, 0, { g: 0 });
  return {
    ten: 'Đối lưu bề mặt: gió mạnh làm lạnh đông nhanh', camera: { pos: [0.4, 4.0, 14.0], target: [0.4, 2.8, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'g', nhan: 'Cường độ gió', min: 0, max: 3, buoc: 1, mac: 0, don: '', chu: function (v) { return ['không gió', 'gió nhẹ', 'gió vừa', 'gió mạnh'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'thucpham', ten: 'Miếng thực phẩm', obj: gTP, neo: [0, 3.2, 1.4], tach: [-1.6, 0.8, 0], chucNang: 'Bề mặt nguyên liệu trao đổi nhiệt với môi trường làm lạnh; tâm là nơi đông chậm nhất.' },
      { so: 2, id: 'lop', ten: 'Lớp khí ấm sát bề mặt', obj: gLop, neo: [1.3, 3.4, 1.4], tach: [1.6, 0.8, 0], chucNang: 'Lớp không khí mỏng gần như đứng yên đã ấm lên vì nhận nhiệt; gió mạnh cuốn nó đi (giải thích của album).' },
      { so: 3, id: 'gio', ten: 'Dòng khí lạnh', obj: gGio, neo: [3.6, 2.4, 1.6], tach: [0, -1.0, 1.6], chucNang: 'Truyền nhiệt đối lưu càng cao thì lạnh đông càng nhanh; mức này đo bằng hệ số truyền nhiệt đối lưu h, đơn vị W/(m²·K).' },
      { so: 4, id: 'nhiet', ten: 'Nhiệt kế tâm', obj: gNhiet, neo: [5.6, 2.4, 0.6], tach: [1.6, 0.4, 0], chucNang: 'Nhiệt độ tâm giảm nhanh hơn khi đối lưu mạnh hơn (chiều hướng vẽ).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#B3E5FC', 'Khí lạnh'], ['#FFAB91', 'Lớp khí ấm']],
    buoc: [
      { ten: 'Sát bề mặt thực phẩm có lớp không khí ấm, gần đứng yên', pha: [], bp: 'lop' },
      { ten: 'Gió mạnh cuốn lớp khí ấm đi nên đối lưu cao, hệ số h lớn', pha: [], bp: 'gio' },
      { ten: 'Đối lưu càng cao thì lạnh đông càng nhanh', pha: [], bp: 'nhiet' },
    ],
  };
};
