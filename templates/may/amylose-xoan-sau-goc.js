/* Mô hình: AMYLOSE CUỘN XOẮN SÁU GLUCOSE MỖI VÒNG, LÕI RỖNG – bài D013, Cảnh 2.2. NGUỒN BÀI (OpenStax; Smith; Roosevelt Univ.): xoắn như lò xo, khoảng 6 glucose mỗi vòng nhờ liên kết hydro; V-amylose xoắn TRÁI, bước khoảng 8 Å, lõi rỗng chứa được phân tử nhỏ như iot. Kích thước phóng đại, tỉ lệ bước so đường kính không chính xác. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['amylose-xoan-sau-goc'] = function (T, ctx) {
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
  var gC = new T.Group(), gH = new T.Group(), gL = new T.Group(), gV = new T.Group(), tt = new T.Group();
  var R = 1.35, B = 2.2, X0 = -4.4, Y = 3.1, N = 24, P = [];
  for (k = 0; k < N; k++) { var a = -k * Math.PI / 3; P.push([X0 + k * B / 6, Y + Math.sin(a) * R, Math.cos(a) * R]); }
  chuoi(gC, P, mL, 0.34);
  for (k = 0; k < N - 6; k++) { for (i = 1; i < 5; i++) { var f = i / 5; var s = U.sphere(0.055, mSang, [P[k][0] + (P[k + 6][0] - P[k][0]) * f, P[k][1], P[k][2]]); gH.add(s); } }
  var loi = new T.Mesh(new T.CylinderGeometry(R * 0.55, R * 0.55, N * B / 6, 32, 1, true), mo(0xCE93D8, 0.22)); loi.rotation.z = Math.PI / 2; loi.position.set(X0 + (N - 1) * B / 12, Y, 0); gL.add(loi);
  var v = new T.Mesh(new T.TorusGeometry(R + 0.35, 0.05, 8, 56), mo(0xFFFFFF, 0.75)); v.rotation.y = Math.PI / 2; v.position.set(X0 + 2.5 * B / 6, Y, 0); gV.add(v); var sv = nhan('1 vòng ≈ 6 gốc', 3.4); sv.position.set(X0 + 2.2, Y + 2.3, 0); gV.add(sv);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 1, 0]));
  function capNhat(tg) { gC.rotation.x = 0; gH.visible = true; loi.material.opacity = 0.16 + 0.12 * Math.abs(Math.sin(tg * 1.5)); v.scale.setScalar(1 + 0.05 * Math.sin(tg * 3)); }
  capNhat(0);
  return {
    ten: 'Amylose cuộn xoắn', camera: { pos: [5.6, 6.0, 12.4], target: [0, 3.1, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'chuoi', ten: 'Chuỗi amylose xoắn', obj: gC, neo: [1.2, 4.6, 0.6], tach: [0, 1.6, 0], chucNang: 'Cuộn như lò xo.' },
      { so: 2, id: 'hydro', ten: 'Liên kết hydro giữa các vòng', obj: gH, neo: [-1.2, 3.1, 1.6], tach: [0, 0, 2.0], chucNang: 'Giữ cho xoắn ổn định.' },
      { so: 3, id: 'loi', ten: 'Lõi rỗng', obj: gL, neo: [4.2, 3.1, 0.4], tach: [2.4, 0, 0], chucNang: 'Có thể chứa phân tử nhỏ như iot.' },
      { so: 4, id: 'vong', ten: 'Một vòng xoắn', obj: gV, neo: [-4.0, 4.7, 0.2], tach: [-1.8, 0.4, 0], chucNang: 'Khoảng sáu glucose mỗi vòng, bước khoảng 8 Å.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Glucose'], ['#FFEB3B', 'Liên kết hydro']],
    buoc: [
      { ten: 'Amylose cuộn khoảng 6 glucose mỗi vòng', pha: [], bp: 'vong' },
      { ten: 'Liên kết hydro giữ cấu trúc xoắn', pha: [], bp: 'hydro' },
      { ten: 'Lõi xoắn rỗng chứa được phân tử nhỏ', pha: [], bp: 'loi' },
    ],
  };
};
