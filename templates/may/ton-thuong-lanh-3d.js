/* Mô hình: TỔN THƯƠNG LẠNH – bài CNTP-Ngay17, Cảnh 1.4. Nguồn: giáo trình tr.274. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ton-thuong-lanh-3d'] = function (T, ctx) {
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
  var gQua = nhom(), gVet = nhom(), gNK = nhom(), tt = nhom(), SP = [];
  var qua = new T.Mesh(new T.CapsuleGeometry(0.9, 1.6, 8, 20), can(0xFDD835)); qua.rotation.z = Math.PI / 2.6; qua.position.set(-2.2, 2.3, 0); gQua.add(qua);
  for (k = 0; k < 8; k++) { var v = U.sphere(0.2 + 0.08 * (k % 3), can(0x4E342E), [-2.2 + 1.2 * Math.cos(k * 2.3), 2.3 + 0.7 * Math.sin(k * 1.9), 0.85]); gVet.add(v); SP.push(v); }
  var setT = nhietKe(gNK, 4.4, 0.5); gNK.add(U.box(0.34, 3 * 7 / 14 + 0.0, 0.34, can(0xFFEB3B, { transparent: true, opacity: 0.55, emissive: 0xFFC107, emissiveIntensity: 0.6 }), [4.9, 0.5 + 0.5 + 3 * (3 + 10) / 2 / 14, 0]));
  chu(tt, 'vùng 3–10 °C trên điểm đông', 4.2, '#FFEE58', [6.6, 2.6, 0]);
  var s0 = chu(tt, '', 4.6, '#FFE082', [-0.4, 5.8, 0]), s1 = chu(tt, '', 4.6, '#EF9A9A', [-0.4, 5.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var d = val ? val.d : 6, bad = d >= 3 && d <= 10, n = bad ? 8 : 0;
    setT(d / 14); SP.forEach(function (v, q) { v.visible = q < n; }); qua.material.color.setHex(bad ? 0xE6C233 : 0xFDD835);
    s0.userData.viet('cao hơn điểm lạnh đông ' + Math.round(d) + ' °C'); s1.userData.viet(bad ? 'tổn thương lạnh: giảm cảm quan' : 'ngoài vùng 3–10 °C', bad ? '#EF9A9A' : '#A5D6A7');
  }
  capNhat(0, 0, { d: 6 });
  return {
    ten: 'Tổn thương lạnh khi làm lạnh cao hơn điểm lạnh đông 3–10 °C', camera: { pos: [1.0, 4.2, 13.6], target: [1.0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'd', nhan: 'Cao hơn điểm lạnh đông', min: 0, max: 14, buoc: 1, mac: 6, don: '', chu: function (v) { return '+' + Math.round(v) + ' °C'; } }],
    boPhan: [
      { so: 1, id: 'qua', ten: 'Quả (ví dụ)', obj: gQua, neo: [-2.2, 3.8, 1.0], tach: [-1.6, 0.8, 0], chucNang: 'Một số trái cây nhiệt đới, cận nhiệt đới và ôn đới không kéo dài được thời gian bảo quản bằng làm lạnh.' },
      { so: 2, id: 'vet', ten: 'Vết thâm tổn thương lạnh', obj: gVet, neo: [-2.2, 2.3, 1.2], tach: [0, -0.8, 1.6], chucNang: 'Làm lạnh cao hơn điểm lạnh đông của quả từ 3 °C đến 10 °C tạo ra tổn thương lạnh, làm giảm chất lượng cảm quan.' },
      { so: 3, id: 'nhiet', ten: 'Nhiệt kế so với điểm lạnh đông', obj: gNK, neo: [4.4, 2.6, 0.8], tach: [1.6, 0.4, 0], chucNang: 'Dải vàng là vùng cao hơn điểm lạnh đông 3 đến 10 °C, vẫn trên 0 °C chứ không đông đá (cách đọc của album).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4E342E', 'Vết thâm'], ['#FFEB3B', 'Vùng 3–10 °C']],
    buoc: [
      { ten: 'Không phải quả nào cũng để lâu hơn khi cho vào tủ lạnh', pha: [], bp: 'qua' },
      { ten: 'Vùng cao hơn điểm lạnh đông 3 đến 10 °C gây tổn thương lạnh', pha: [], bp: 'nhiet' },
      { ten: 'Tổn thương lạnh làm giảm chất lượng cảm quan', pha: [], bp: 'vet' },
    ],
  };
};
