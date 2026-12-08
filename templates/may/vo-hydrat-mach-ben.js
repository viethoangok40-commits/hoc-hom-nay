/* Mô hình: MẠCH BÊN PHÂN CỰC ƯA NƯỚC – bài D017, Cảnh 2.2. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['vo-hydrat-mach-ben'] = function (T, ctx) {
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
  var gS = nhom(), gLy = nhom(), gNu = nhom(), gV = nhom(), tt = nhom(), W = [];
  gS.add(U.sphere(0.4, mC, [-3.4, 3.0, 0])); gS.add(U.tube([-3.4, 3.0, 0], [-3.4, 3.8, 0], 0.09, mLK)); gS.add(U.sphere(0.34, mO, [-3.4, 4.1, 0])); gS.add(U.sphere(0.17, mTr, [-3.1, 4.5, 0]));
  gLy.add(U.sphere(0.4, mC, [3.4, 1.4, 0])); var pk = [3.4, 1.4, 0]; for (k = 0; k < 3; k++) { var nx = [3.4 + (k % 2 ? 0.3 : -0.3), 2.1 + k * 0.6, 0]; gLy.add(U.tube(pk, nx, 0.09, mLK)); gLy.add(U.sphere(0.26, mC, nx)); pk = nx; } gLy.add(U.sphere(0.38, mN, [pk[0], pk[1] + 0.6, 0])); chu(gLy, '+', 0.8, '#FFFFFF', [pk[0] + 0.55, pk[1] + 0.9, 0]);
  var cs = [[-3.4, 4.1, 0], [3.4, 4.0, 0]]; for (k = 0; k < 10; k++) { var w = nuocPT(gNu); W.push(w); }
  var vo1 = new T.Mesh(new T.SphereGeometry(1.5, 24, 16), mo(0x4FC3F7, 0.12)); vo1.position.set(-3.4, 4.1, 0); gV.add(vo1); var vo2 = vo1.clone(); vo2.position.set(3.4, 4.0, 0); gV.add(vo2);
  chu(tt, 'serine (–OH)', 3.0, '#B2EBF2', [-3.4, 6.2, 0]); chu(tt, 'lysine (đầu +)', 3.0, '#B2EBF2', [3.4, 6.2, 0]); var s0 = chu(tt, '', 5.0, '#FFE082', [0, 0.6, 1.2]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg) {
    var u = (tg % 14) / 14, h = 1 - sm((u - 0.95) / 0.05), f = sm((u - 0.15) / 0.5) * h;
    W.forEach(function (w, k) { var s = k < 5 ? 0 : 1, c = s ? [3.4, 4.0, 0] : [-3.4, 4.1, 0], a = (k % 5) * 1.256 + 0.6, b = (k % 5) * 0.9, r = 1.15;
      var di = [c[0] + Math.cos(a) * r * Math.cos(b), c[1] + Math.sin(b) * r * 0.8 + 0.2, c[2] + Math.sin(a) * r * 0.9], xa = [c[0] + Math.cos(k * 2.7) * 3.2, c[1] + Math.sin(k * 1.9) * 2.0 - 0.5, c[2] + Math.sin(k * 3.3) * 1.6];
      w.position.set(xa[0] + (di[0] - xa[0]) * f + Math.sin(tg + k) * 0.05, xa[1] + (di[1] - xa[1]) * f, xa[2] + (di[2] - xa[2]) * f);
      var vx = c[0] - w.position.x, vy = c[1] - w.position.y; w.rotation.z = Math.atan2(vy, vx) + (s ? Math.PI / 2 : -Math.PI / 2) * 1; if (!s) w.rotation.z = Math.atan2(vy, vx) - Math.PI / 2 + Math.PI; else w.rotation.z = Math.atan2(vy, vx) - Math.PI / 2; });
    vo1.visible = vo2.visible = f > 0.9; s0.userData.viet(u < 0.15 ? 'nước tự do quanh mạch bên' : f < 0.9 ? 'điện trái dấu hút nhau' : 'vỏ hydrat hóa đã bao quanh');
  }
  capNhat(0);
  return {
    ten: 'Nước bao quanh mạch bên phân cực', camera: { pos: [0.8, 4.4, 14.2], target: [0, 3.2, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'serine', ten: 'Serine (nhóm –OH)', obj: gS, neo: [-3.4, 5.0, 0.6], tach: [-1.6, 1.0, 0], chucNang: 'Mạch bên có nhóm –OH, ưa nước.' },
      { so: 2, id: 'lysine', ten: 'Lysine (đầu mang điện dương)', obj: gLy, neo: [3.4, 3.2, 0.6], tach: [1.6, 0.6, 0], chucNang: 'Đầu mạch bên mang điện dương, cũng ưa nước.' },
      { so: 3, id: 'nuoc', ten: 'Phân tử nước', obj: gNu, neo: [0, 2.6, 1.0], tach: [0, -0.8, 2.0], chucNang: 'Cũng phân cực: phía oxy hơi âm, phía hydro hơi dương.' },
      { so: 4, id: 'vo', ten: 'Vỏ hydrat hóa', obj: gV, neo: [0, 5.6, 0.4], tach: [0, 1.4, 0], chucNang: 'Nhiều phân tử nước bám thành lớp bao quanh chỗ mang điện.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#E53935', 'Oxy (δ−)'], ['#FAFAFA', 'Hydro (δ+)']],
    buoc: [
      { ten: 'Mạch bên phân cực hoặc tích điện', pha: [], bp: 'serine' },
      { ten: 'Nước cũng phân cực: oxy hơi âm, hydro hơi dương', pha: [], bp: 'nuoc' },
      { ten: 'Điện trái dấu hút nhau nên nước xoay quanh mạch bên', pha: [], bp: 'lysine' },
      { ten: 'Nước bám thành vỏ hydrat hóa', pha: [], bp: 'vo' },
    ],
  };
};
