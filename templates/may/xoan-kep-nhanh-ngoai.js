/* Mô hình: TINH THỂ DO NHÁNH NGOÀI AMYLOPECTIN XẾP THÀNH XOẮN KÉP – bài D014, Cảnh 1.2. NGUỒN BÀI (Ratnayake và Jackson; Teng 2025): nhánh ngoài nối bằng liên kết hydro; xoắn kép của chuỗi nhánh A; amylose và điểm nhánh ở vùng vô định hình. Số nhánh, độ dài chỉ tượng trưng. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['xoan-kep-nhanh-ngoai'] = function (T, ctx) {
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
  var gX = new T.Group(), gH = new T.Group(), gDN = new T.Group(), gAm = new T.Group(), tt = new T.Group();
  var Y0 = 1.8, XS = [-3.2, -1.0, 1.2, 3.4];
  XS.forEach(function (x) { for (var s = 0; s < 2; s++) { var pr = null; for (k = 0; k < 17; k++) { var a = k * 0.62 + s * Math.PI, p = [x + Math.cos(a) * 0.42, Y0 + 0.9 + k * 0.19, Math.sin(a) * 0.42]; U.sphere(0.001, mP, p); gX.add(U.sphere(0.14, s ? mL : mP, p)); if (pr) gX.add(U.tube(pr, p, 0.06, s ? mL : mP)); pr = p; } gDN.add(U.tube([x + Math.cos(s * Math.PI) * 0.42, Y0 + 0.9, 0], [x, Y0, 0], 0.07, mNh)); } gDN.add(U.sphere(0.22, mNh, [x, Y0, 0])); });
  for (i = 0; i < XS.length - 1; i++) { gDN.add(U.tube([XS[i], Y0, 0], [XS[i + 1], Y0, 0], 0.08, mNh)); for (k = 0; k < 5; k++) for (var q = 1; q < 6; q++) gH.add(U.sphere(0.05, mSang, [XS[i] + 0.45 + q * 0.22, Y0 + 1.2 + k * 0.6, 0.15])); }
  var mA = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.3 }); var pr2 = null; for (k = 0; k < 34; k++) { var p2 = [-4.2 + k * 0.25, 0.95 + Math.sin(k * 0.7) * 0.45, Math.cos(k * 0.9) * 0.5]; gAm.add(U.sphere(0.12, mA, p2)); if (pr2) gAm.add(U.tube(pr2, p2, 0.05, mA)); pr2 = p2; }
  var s1 = nhan('vùng tinh thể', 3.2, '#A5D6A7'); s1.position.set(-5.0, 4.0, 0); gX.add(s1); var s2 = nhan('vô định hình', 3.0, '#E1BEE7'); s2.position.set(-5.2, 1.2, 0.3); gAm.add(s2);
  tt.add(U.box(14, 0.08, 4.8, can(0x1E262E), [0, 0.15, 0]));
  function capNhat(tg) { gAm.position.y = Math.sin(tg * 2) * 0.05; gH.visible = true; gH.position.y = Math.sin(tg * 5) * 0.015; }
  capNhat(0);
  return {
    ten: 'Xoắn kép trong tinh thể', camera: { pos: [1.4, 5.4, 13.6], target: [-0.4, 2.9, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'xoankep', ten: 'Xoắn kép của nhánh ngoài', obj: gX, neo: [3.4, 4.9, 0.5], tach: [0, 1.6, 0], chucNang: 'Hai chuỗi nhánh quấn nhau.' },
      { so: 2, id: 'hydro', ten: 'Liên kết hydro', obj: gH, neo: [0.1, 3.6, 0.5], tach: [0, 0, 2.2], chucNang: 'Nối các xoắn thành tinh thể.' },
      { so: 3, id: 'diemnhanh', ten: 'Điểm nhánh', obj: gDN, neo: [3.4, 1.8, 0.3], tach: [1.8, 0, 0], chucNang: 'Nằm ở vùng vô định hình.' },
      { so: 4, id: 'amylose', ten: 'Amylose', obj: gAm, neo: [2.2, 0.9, 0.7], tach: [0, -0.8, 1.8], chucNang: 'Chủ yếu ở vùng vô định hình.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Xoắn kép'], ['#AB47BC', 'Amylose']],
    buoc: [
      { ten: 'Nhánh ngoài amylopectin xếp thành xoắn kép', pha: [], bp: 'xoankep' },
      { ten: 'Liên kết hydro giữ thành tinh thể', pha: [], bp: 'hydro' },
      { ten: 'Amylose và điểm nhánh tạo vùng vô định hình', pha: [], bp: 'amylose' },
    ],
  };
};
