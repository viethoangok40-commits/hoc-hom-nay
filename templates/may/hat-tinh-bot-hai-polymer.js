/* Mô hình: TINH BỘT LÀ HỖN HỢP AMYLOSE VÀ AMYLOPECTIN – bài D013, Cảnh 1.3. NGUỒN BÀI (OpenStax; LibreTexts): khoảng 10–30% amylose, 70–90% amylopectin. Mẫu vẽ 20% và 80% (đếm theo gốc glucose trong hình), nằm trong khoảng của bài. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['hat-tinh-bot-hai-polymer'] = function (T, ctx) {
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
  var gH = new T.Group(), gA = new T.Group(), gP = new T.Group(), gTi = new T.Group(), tt = new T.Group();
  var vo = new T.Mesh(new T.SphereGeometry(2.7, 40, 24), mo(0xFFE0B2, 0.09)); vo.position.set(-2.4, 3.2, 0); gH.add(vo);
  var A = []; for (k = 0; k < 2; k++) { var g = new T.Group(); var ds = []; for (i = 0; i < 8; i++) ds.push([-1.4 + i * 0.4, Math.sin(i * 1.05) * 0.3, Math.cos(i * 1.05) * 0.3]); chuoi(g, ds, mL, 0.17); g.position.set(-2.4 + (k ? 0.5 : -0.4), 3.2 + (k ? -1.5 : 1.5), k ? 0.5 : -0.4); gA.add(g); A.push(g); }
  var P = []; for (k = 0; k < 4; k++) { var g2 = new T.Group(); var than = []; for (i = 0; i < 8; i++) than.push([-1.3 + i * 0.37, 0, 0]); chuoi(g2, than, mP, 0.16); [2, 5].forEach(function (c, n) { var nh = [than[c]]; for (i = 1; i <= 4; i++) nh.push([than[c][0] + i * 0.25, (n ? -1 : 1) * i * 0.27, 0]); chuoi(g2, nh, mP, 0.16); }); var a = k * 1.7; g2.position.set(-2.4 + Math.cos(a) * 0.7, 3.2 + Math.sin(a * 1.3) * 0.7, Math.sin(a) * 1.1); g2.rotation.set(a * 0.4, a, a * 0.7); gP.add(g2); P.push(g2); }
  function cot(x, h, mat, chu) { gTi.add(U.box(1.0, h, 1.0, mat, [x, 0.8 + h / 2, 0])); var s = nhan(chu, 3.0); s.position.set(x, 1.25 + h, 0.5); gTi.add(s); }
  cot(2.4, 3.6 * 0.2, mL, '10–30%'); cot(4.3, 3.6 * 0.8, mP, '70–90%');
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.7, 0]));
  function capNhat(tg) { A.concat(P).forEach(function (g, q) { g.rotation.y += 0; g.position.x += Math.sin(tg * 1.1 + q * 2) * 0.0025; }); gA.rotation.y = 0; vo.rotation.y = tg * 0.1; }
  capNhat(0);
  return {
    ten: 'Tinh bột: hai polymer', camera: { pos: [1.4, 5.6, 14.6], target: [0.2, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'hat', ten: 'Tinh bột (hỗn hợp)', obj: gH, neo: [-4.9, 3.9, 0.6], tach: [-1.6, 0, 0], chucNang: 'Không phải một chất duy nhất.' },
      { so: 2, id: 'amylose', ten: 'Amylose', obj: gA, neo: [-2.0, 4.9, 0.3], tach: [0, 2.0, 0], chucNang: 'Chuỗi không nhánh.' },
      { so: 3, id: 'amylopectin', ten: 'Amylopectin', obj: gP, neo: [-1.0, 2.2, 1.6], tach: [0, -0.6, 2.4], chucNang: 'Chuỗi có nhánh, thường chiếm phần lớn.' },
      { so: 4, id: 'tile', ten: 'Tỉ lệ', obj: gTi, neo: [4.9, 3.0, 0.5], tach: [1.6, 0, 0], chucNang: 'Amylose khoảng 10–30%, còn lại là amylopectin.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Amylose'], ['#66BB6A', 'Amylopectin']],
    buoc: [
      { ten: 'Tinh bột là hỗn hợp hai polymer glucose', pha: [], bp: 'hat' },
      { ten: 'Amylose không nhánh, amylopectin có nhánh', pha: [], bp: 'amylose' },
      { ten: 'Amylopectin thường nhiều hơn', pha: [], bp: 'tile' },
    ],
  };
};
