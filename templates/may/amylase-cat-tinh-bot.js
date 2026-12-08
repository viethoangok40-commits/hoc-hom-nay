/* Mô hình: TINH BỘT → DEXTRIN → MALTOSE → GLUCOSE – bài D013, Cảnh 4.2. NGUỒN BÀI (LibreTexts; OpenStax): amylase cắt tinh bột thành phân tử nhỏ hơn. Bài chưa mở nguồn nói amylase cắt chính xác loại liên kết nào, và hình không khẳng định enzyme nào làm bước cuối. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['amylase-cat-tinh-bot'] = function (T, ctx) {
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
  var gTB = new T.Group(), gDx = new T.Group(), gMa = new T.Group(), gGl = new T.Group(), gE = new T.Group(), tt = new T.Group();
  var Y = 3.0, N = 24, mat = [mP, mNh, mL, mSang];
  var hat = []; for (k = 0; k < N; k++) { var t = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 0.14, 6), mP); t.rotation.x = Math.PI / 2; hat.push(t); gTB.add(t); }
  var day = []; for (k = 0; k < N - 1; k++) { var d = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 1, 8), mLK); gTB.add(d); day.push(d); }
  var enz = new T.Group(); var than = new T.Mesh(new T.TorusGeometry(0.62, 0.3, 16, 32, Math.PI * 1.5), can(0xEC407A, { emissive: 0xAD1457, emissiveIntensity: 0.35 })); enz.add(than); gE.add(enz);
  var CHU = ['tinh bột', 'dextrin', 'maltose', 'glucose'], NH = [24, 6, 2, 1];
  [gTB, gDx, gMa, gGl].forEach(function (g, q) { var s = nhan(CHU[q], 2.8, '#FFE082'); s.position.set(-4.5 + q * 3.0, 5.4, 0); g.add(s); });
  var kim = U.box(2.4, 0.1, 0.4, mSang, [-4.5, 4.9, 0]); tt.add(kim);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.9, 0]));
  var UP = new T.Vector3(0, 1, 0), v = new T.Vector3();
  function viTri(k, c) { if (c === 0) return [-5.2 + k * 0.45, Y + Math.sin(k * 0.8) * 0.35, 0]; var n = NH[c], nhom = Math.floor(k / n), trong = k % n; var cot = c === 1 ? 2 : c === 2 ? 4 : 6; var gx = -4.2 + (nhom % cot) * (c === 1 ? 5.4 : c === 2 ? 2.6 : 1.7), gy = Y + 1.1 - Math.floor(nhom / cot) * (c === 1 ? 1.2 : 0.75); return [gx + trong * 0.45, gy, 0]; }
  function capNhat(tg) {
    var u = (tg % 18) / 18, s = Math.min(3, u * 4), c = Math.floor(s), f = sm((s - c - 0.55) / 0.45), c2 = Math.min(3, c + 1);
    var P = []; for (k = 0; k < N; k++) { var a = viTri(k, c), b = viTri(k, c2); var p = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + Math.sin(tg * 2 + k) * 0.03, 0]; P.push(p); hat[k].position.set(p[0], p[1], p[2]); hat[k].material = mat[f > 0.5 ? c2 : c]; }
    var hien = f > 0.2 ? c2 : c;
    day.forEach(function (d, k) { var lien = (k % NH[hien]) !== NH[hien] - 1; d.visible = lien; if (!lien) return; v.set(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1], 0); var L = v.length(); d.position.set((P[k][0] + P[k + 1][0]) / 2, (P[k][1] + P[k + 1][1]) / 2, 0); d.scale.set(1, L, 1); d.quaternion.setFromUnitVectors(UP, v.normalize()); });
    enz.position.set(-4.6 + ((tg * 2.2) % 9.6), Y + 0.2 + Math.sin(tg * 2) * 0.8, 0.7); enz.rotation.z = Math.sin(tg * 6) * 0.35; enz.visible = c < 3;
    kim.position.x = -4.5 + hien * 3.0;
  }
  capNhat(0);
  return {
    ten: 'Thủy phân tinh bột', camera: { pos: [1.0, 5.4, 15.2], target: [0, 3.1, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'tinhbot', ten: 'Tinh bột', obj: gTB, neo: [-5.2, 3.0, 0.3], tach: [-1.4, 0, 0], chucNang: 'Chuỗi dài glucose.' },
      { so: 2, id: 'dextrin', ten: 'Dextrin', obj: gDx, neo: [-1.5, 5.4, 0.2], tach: [0, 1.2, 0], chucNang: 'Mảnh cỡ trung bình.' },
      { so: 3, id: 'maltose', ten: 'Maltose', obj: gMa, neo: [1.5, 5.4, 0.2], tach: [0, 1.4, 0], chucNang: 'Đoạn hai glucose.' },
      { so: 4, id: 'glucose', ten: 'Glucose', obj: gGl, neo: [4.5, 5.4, 0.2], tach: [1.4, 1.0, 0], chucNang: 'Sản phẩm cuối, được tế bào hấp thu.' },
      { so: 5, id: 'amylase', ten: 'Amylase', obj: gE, neo: [-3.4, 1.9, 0.9], tach: [0, -0.8, 2.0], chucNang: 'Cắt tinh bột thành phân tử nhỏ hơn.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Tinh bột'], ['#EC407A', 'Amylase']],
    buoc: [
      { ten: 'Amylase cắt tinh bột thành dextrin', pha: [], bp: 'dextrin' },
      { ten: 'Tiếp tục thành maltose', pha: [], bp: 'maltose' },
      { ten: 'Cuối cùng thành glucose', pha: [], bp: 'glucose' },
    ],
  };
};
