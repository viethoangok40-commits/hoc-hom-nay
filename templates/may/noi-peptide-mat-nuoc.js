/* Mô hình: PROTEIN LÀ CHUỖI AMINO ACID – bài D017, Cảnh 1.1. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['noi-peptide-mat-nuoc'] = function (T, ctx) {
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
  var mTr = can(0xFAFAFA), mO = can(0xE53935), mN = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.3 }), mC = can(0x78909C), mR = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.3 });
  function nuocPT(g) { var w = nhom(); w.add(U.sphere(0.16, mO, [0, 0, 0])); w.add(U.sphere(0.09, mTr, [0.14, 0.11, 0])); w.add(U.sphere(0.09, mTr, [-0.14, 0.11, 0])); g.add(w); return w; }
  function dau(g, t, p, mau) { var s = chu(g, t, 0.9, mau, p); return s; }
  var gAA = nhom(), gLK = nhom(), gW = nhom(), gC = nhom(), tt = nhom(), A = [], W = [], N = 7, mau = [0x66BB6A, 0xFFB74D, 0xAB47BC, 0x4DD0E1, 0xF06292, 0xFFEE58, 0x9CCC65];
  for (k = 0; k < N; k++) { var g = nhom(); g.add(U.sphere(0.2, mN, [-0.42, 0, 0])); g.add(U.sphere(0.24, mC, [0, 0, 0])); g.add(U.sphere(0.2, mO, [0.42, 0, 0])); g.add(U.sphere(0.2, can(mau[k]), [0, 0.5, 0])); g.add(U.tube([-0.42, 0, 0], [0, 0, 0], 0.05, mLK)); g.add(U.tube([0, 0, 0], [0.42, 0, 0], 0.05, mLK)); g.add(U.tube([0, 0, 0], [0, 0.5, 0], 0.05, mLK)); gAA.add(g); A.push(g); W.push(nuocPT(gW)); }
  var LKS = []; for (k = 1; k < N; k++) { var lk2 = U.sphere(0.13, mSang, [0, 0, 0]); gC.add(lk2); LKS.push(lk2); }
  var s0 = chu(tt, '', 5.6, '#FFE082', [0, 5.9, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.5, 0]));
  function capNhat(tg) {
    var u = (tg % 16) / 16, h = 1 - sm((u - 0.95) / 0.05);
    A.forEach(function (g, k) { var t0 = 0.06 + k * 0.11, f = sm((u - t0) / 0.09) * h; var xs = -3.8 + k * 1.28, xa = -3.8 + k * 1.28 + (k % 2 ? 0.0 : 0.0), y0 = 3.4 + (k % 2 ? 1.6 : 2.0) * (1 - f) * (k ? 1 : 0), z0 = 0;
      g.position.set(xs + (k ? -0.0 : 0), 2.9 + (k ? 1.6 * (1 - f) : 0), (k % 3 - 1) * 0.5 * (1 - f)); g.visible = u > t0 - 0.12 || k === 0; g.rotation.z = (1 - f) * 0.4 * (k % 2 ? 1 : -1); });
    W.forEach(function (w, k) { if (!k) { w.visible = false; return; } var t0 = 0.06 + k * 0.11 + 0.05, f = sm((u - t0) / 0.08), v = u > t0 && h > 0.5; w.visible = v; w.position.set(-3.8 + k * 1.28 - 0.64, 3.0 + f * 2.2, 0.4 + f * 0.6); });
    LKS.forEach(function (l, k) { var t0 = 0.06 + (k + 1) * 0.11 + 0.05; l.visible = u > t0 + 0.08 && h > 0.5; l.position.set(-3.8 + (k + 1) * 1.28 - 0.64, 2.9, 0); });
    s0.userData.viet(u < 0.1 ? 'amino acid riêng lẻ' : u < 0.8 ? 'nối: tách ra một phân tử nước' : 'chuỗi dài: khung protein');
  }
  capNhat(0);
  return {
    ten: 'Nối amino acid thành chuỗi', camera: { pos: [0.8, 4.8, 14.0], target: [0, 3.2, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'aa', ten: 'Amino acid', obj: gAA, neo: [-3.4, 3.4, 0.6], tach: [-1.4, 0.6, 0], chucNang: 'Mỗi mắt của chuỗi protein; có 20 loại thường gặp.' },
      { so: 2, id: 'nuoc', ten: 'Phân tử nước tách ra', obj: gW, neo: [1.0, 5.0, 0.8], tach: [0, 1.6, 1.4], chucNang: 'Hai amino acid nối lại bằng cách tách ra một phân tử nước.' },
      { so: 3, id: 'chuoi', ten: 'Chuỗi protein', obj: gC, neo: [3.6, 3.4, 0.4], tach: [1.6, -0.4, 0], chucNang: 'Lặp phản ứng nhiều lần thì được chuỗi dài, khung của protein.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Mạch bên'], ['#E53935', 'Nước']],
    buoc: [
      { ten: 'Có nhiều amino acid riêng lẻ', pha: [], bp: 'aa' },
      { ten: 'Hai amino acid nối nhau, tách ra một phân tử nước', pha: [], bp: 'nuoc' },
      { ten: 'Lặp lại thành chuỗi dài, khung của protein', pha: [], bp: 'chuoi' },
    ],
  };
};
