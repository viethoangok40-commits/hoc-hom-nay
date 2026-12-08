/* Mô hình: MÔI CHẤT LẠNH VÀ CHẤT LÀM LẠNH – bài CNTP-Ngay17, Cảnh 3.2. Nguồn: giáo trình tr.276. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['hai-vong-moi-chat-chat-lanh'] = function (T, ctx) {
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
  var gMC = nhom(), gEV = nhom(), gCL = nhom(), gTP = nhom(), tt = nhom(), A = [], B = [];
  var mt = can(0x78909C);
  gMC.add(U.box(2.0, 1.4, 1.6, can(0x546E7A), [-5.2, 1.5, 0])); chu(tt, 'máy nén', 1.8, '#CFD8DC', [-5.2, 2.6, 0]);
  gEV.add(U.box(2.0, 2.6, 1.4, mo(0x80DEEA, 0.45), [1.0, 2.3, 0])); chu(tt, 'bộ phận bốc hơi', 2.8, '#80DEEA', [1.0, 4.0, 0]);
  [[-5.2, 2.2, 0], [-5.2, 5.2, 0]].forEach(function () {}); gMC.add(U.tube([-5.2, 2.2, 0], [-5.2, 5.2, 0], 0.09, mt)); gMC.add(U.tube([-5.2, 5.2, 0], [1.0, 5.2, 0], 0.09, mt)); gMC.add(U.tube([1.0, 5.2, 0], [1.0, 3.6, 0], 0.09, mt)); gMC.add(U.tube([1.0, 1.0, 0], [1.0, 0.5, 0], 0.09, mt)); gMC.add(U.tube([1.0, 0.5, 0], [-5.2, 0.5, 0], 0.09, mt)); gMC.add(U.tube([-5.2, 0.5, 0], [-5.2, 0.8, 0], 0.09, mt));
  gTP.add(U.box(2.2, 1.6, 2.0, can(0xFFCC80), [6.0, 2.0, 0])); chu(tt, 'thực phẩm', 2.0, '#FFE0B2', [6.0, 3.3, 0]);
  gCL.add(U.tube([2.4, 4.4, 0], [6.0, 4.4, 0], 0.07, can(0x4FC3F7))); gCL.add(U.tube([2.4, 1.0, 0], [6.0, 1.0, 0], 0.07, can(0x4FC3F7)));
  for (k = 0; k < 16; k++) { var a = U.sphere(0.12, can(0x00BCD4, { emissive: 0x00838F, emissiveIntensity: 0.7 }), [0, 0, 0]); gMC.add(a); A.push(a); }
  for (k = 0; k < 12; k++) { var b = U.sphere(0.12, can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.6 }), [0, 0, 0]); gCL.add(b); B.push(b); }
  var s0 = chu(tt, '', 4.8, '#80DEEA', [-1.6, 6.4, 0]), s1 = chu(tt, '', 4.8, '#B3E5FC', [-1.6, 5.8, 0]);
  chu(tt, 'chất làm lạnh: không khí', 3.4, '#B3E5FC', [4.2, 5.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg) {
    A.forEach(function (a, q) { var f = (tg * 0.12 + q / 16) % 1, L = f * 24, p; if (L < 3) p = [-5.2, 2.2 + L, 0]; else if (L < 3 + 6.2) p = [-5.2 + (L - 3), 5.2, 0]; else if (L < 3 + 6.2 + 1.6) p = [1.0, 5.2 - (L - 9.2), 0]; else if (L < 14) p = [1.0, 3.6 - (L - 10.8) * 0.0, 0]; else if (L < 14.5) p = [1.0, 1.0 - (L - 14) , 0]; else if (L < 21) p = [1.0 - (L - 14.5), 0.5, 0]; else p = [-5.2, 0.5 + (L - 21) * 0.1, 0]; a.position.set(p[0], p[1], p[2]); a.material.color.setHex(p[0] > 0 && p[1] > 2 ? 0x00BCD4 : p[1] > 4 ? 0xFF7043 : 0x00BCD4); });
    B.forEach(function (b, q) { var f = (tg * 0.2 + q / 12) % 1, onTP = f > 0.5; b.position.set(2.4 + f * 3.6, 1.0 + (f < 0.5 ? 0 : (f - 0.5) * 2) * 3.4 * (f < 0.5 ? 0 : 1) + (f < 0.5 ? 0 : 0), 0.4 * Math.sin(q)); b.material.color.setHex(f < 0.5 ? 0x4FC3F7 : 0xB3E5FC); });
    s0.userData.viet('môi chất lạnh: vòng kín trong máy'); s1.userData.viet('chất làm lạnh: lấy nhiệt thực phẩm');
  }
  capNhat(0);
  return {
    ten: 'Môi chất lạnh và chất làm lạnh là hai vòng khác nhau', camera: { pos: [0.4, 4.0, 15.6], target: [0.4, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'moichat', ten: 'Vòng môi chất lạnh', obj: gMC, neo: [-5.2, 5.4, 1.0], tach: [-1.6, 0.8, 0], chucNang: 'Môi chất lạnh thường dùng trong công nghiệp thực phẩm là các freon, NH₃, CO₂; chuyển động tuần hoàn trong máy.' },
      { so: 2, id: 'bochoi', ten: 'Bộ phận bốc hơi', obj: gEV, neo: [1.0, 3.8, 1.2], tach: [0, 1.0, 1.6], chucNang: 'Môi chất lạnh làm lạnh chất làm lạnh ở bộ phận bốc hơi.' },
      { so: 3, id: 'chatlam', ten: 'Vòng chất làm lạnh', obj: gCL, neo: [4.0, 4.6, 1.0], tach: [1.6, 0.8, 0], chucNang: 'Chất làm lạnh có thể là không khí, nước hoặc bề mặt kim loại; nó mới lấy nhiệt của thực phẩm.' },
      { so: 4, id: 'thucpham', ten: 'Thực phẩm', obj: gTP, neo: [6.0, 2.0, 1.4], tach: [1.6, -0.6, 0], chucNang: 'Được làm lạnh bởi chất làm lạnh, không tiếp xúc trực tiếp với môi chất lạnh.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#00BCD4', 'Môi chất lạnh'], ['#4FC3F7', 'Chất làm lạnh']],
    buoc: [
      { ten: 'Môi chất lạnh tuần hoàn kín trong máy (freon, NH₃, CO₂)', pha: [], bp: 'moichat' },
      { ten: 'Ở bộ phận bốc hơi môi chất lạnh làm lạnh chất làm lạnh', pha: [], bp: 'bochoi' },
      { ten: 'Chất làm lạnh (không khí, nước, kim loại) mới lấy nhiệt của thực phẩm', pha: [], bp: 'chatlam' },
    ],
  };
};
