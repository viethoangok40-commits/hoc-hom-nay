/* Mô hình: KHÔNG NHÁNH KHÔNG CÓ NGHĨA LÀ DUỖI THẲNG – bài D013, Cảnh 2.3. NGUỒN BÀI (Smith): amylose cuộn như lò xo; cellulose cũng không nhánh nhưng nối β-1,4 nên duỗi dài, không xoắn. Gốc β vẽ lật luân phiên (kiến thức nền) để gợi mạch thẳng. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['amylose-khac-cellulose'] = function (T, ctx) {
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
  var gA = new T.Group(), gC = new T.Group(), gQ = new T.Group(), tt = new T.Group();
  var PA = []; for (k = 0; k < 18; k++) PA.push(xoan(k, -4.2, 4.4, 0.95, 2.4));
  chuoi(gA, PA, mL, 0.3);
  var PC = []; for (k = 0; k < 12; k++) PC.push([-4.6 + k * 0.84, 1.6 + (k % 2 ? 0.16 : -0.16), 0]);
  PC.forEach(function (p, q) { var t = goc(gC, p, mNh, 0.36); t.rotation.z = q % 2 ? Math.PI : 0; if (q) lk(gC, PC[q - 1], p); });
  var s1 = nhan('amylose α-1,4: xoắn', 4.4, '#90CAF9'); s1.position.set(-0.6, 5.9, 0); gA.add(s1);
  var s2 = nhan('cellulose β-1,4: duỗi dài', 5.0, '#FFCC80'); s2.position.set(-0.6, 0.7, 0.6); gC.add(s2);
  var qm = nhan('đều không nhánh', 3.8, '#FFE082'); qm.position.set(4.6, 3.0, 0); gQ.add(qm);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.15, 0]));
  function capNhat(tg) { gA.position.y = Math.sin(tg * 1.4) * 0.07; gC.position.y = Math.sin(tg * 1.4 + 2) * 0.04; }
  capNhat(0);
  return {
    ten: 'Mạch thẳng khác duỗi thẳng', camera: { pos: [2.4, 5.4, 14.2], target: [0.2, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'amylose', ten: 'Amylose (xoắn)', obj: gA, neo: [-4.4, 5.0, 0.6], tach: [-1.4, 0.6, 0], chucNang: 'Mạch thẳng nhưng cuộn như lò xo.' },
      { so: 2, id: 'cellulose', ten: 'Cellulose (duỗi)', obj: gC, neo: [4.4, 1.7, 0.4], tach: [1.4, -0.4, 0], chucNang: 'Nối β-1,4 nên không xoắn như amylose.' },
      { so: 3, id: 'chung', ten: 'Điểm chung', obj: gQ, neo: [4.6, 3.6, 0.2], tach: [1.2, 0.6, 0], chucNang: 'Thẳng ở đây nghĩa là không phân nhánh.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Amylose'], ['#FFA726', 'Cellulose']],
    buoc: [
      { ten: 'Amylose không phải que duỗi thẳng', pha: [], bp: 'amylose' },
      { ten: 'Cellulose không nhánh, nối β-1,4 nên duỗi dài', pha: [], bp: 'cellulose' },
      { ten: 'Mạch thẳng nghĩa là không nhánh', pha: [], bp: 'chung' },
    ],
  };
};
