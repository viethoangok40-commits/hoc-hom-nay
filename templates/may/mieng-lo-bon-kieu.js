/* Mô hình: BỐN KIỂU MIỆNG LỌ THỦY TINH – bài CNTP-Ngay12, Cảnh 3.1. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['mieng-lo-bon-kieu'] = function (T, ctx) {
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
  var gLo = nhom(), gRen = nhom(), gNp = nhom(), tt = nhom(), F = [nhom(), nhom(), nhom(), nhom()];
  var lo = new T.Mesh(new T.CylinderGeometry(1.6, 1.6, 2.4, 36), mo(0xB3E5FC, 0.4)); lo.position.set(0, 1.5, 0); gLo.add(lo);
  var vai = new T.Mesh(new T.CylinderGeometry(0.75, 1.6, 0.6, 36), mo(0xB3E5FC, 0.4)); vai.position.set(0, 3.0, 0); gLo.add(vai);
  var co = new T.Mesh(new T.CylinderGeometry(0.75, 0.75, 0.8, 28), mo(0xB3E5FC, 0.55)); co.position.set(0, 3.7, 0); gLo.add(co);
  gLo.add(U.sphere(0.8, can(0xFFB74D), [0, 1.0, 0]));
  function vau(g, a, y) { var b = U.box(0.34, 0.12, 0.2, can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.3 }), [Math.cos(a) * 0.8, y, Math.sin(a) * 0.8]); b.rotation.y = -(a + Math.PI / 2); g.add(b); }
  for (k = 0; k < 4; k++) { vau(F[0], k * Math.PI / 2, 3.9); vau(F[2], k * Math.PI / 2, 3.9); vau(F[2], k * Math.PI / 2 + Math.PI / 4, 3.62); }
  for (k = 0; k < 24; k++) { var a = k * 0.55; F[1].add(U.sphere(0.07, can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.3 }), [Math.cos(a) * 0.78, 3.45 + k * 0.022, Math.sin(a) * 0.78])); }
  var rg = new T.Mesh(new T.TorusGeometry(0.78, 0.06, 8, 28), can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.3 })); rg.rotation.x = Math.PI / 2; rg.position.y = 3.4; F[2].add(rg);
  var rg3 = new T.Mesh(new T.TorusGeometry(0.78, 0.07, 8, 28), can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.3 })); rg3.rotation.x = Math.PI / 2; rg3.position.y = 4.05; F[3].add(rg3);
  F.forEach(function (g) { gRen.add(g); });
  var cap = new T.Mesh(new T.CylinderGeometry(0.95, 0.95, 0.5, 32), can(0xFFD54F, { metalness: 0.5 })); gNp.add(cap);
  var skirt = new T.Mesh(new T.TorusGeometry(0.93, 0.07, 8, 32), can(0x90A4AE, { metalness: 0.8 })); skirt.rotation.x = Math.PI / 2; skirt.position.y = -0.22; gNp.add(skirt);
  var s0 = chu(tt, '', 4.6, '#FFE082', [0, 7.0, 0]), s1 = chu(tt, '', 4.6, '#A5D6A7', [0, 6.4, 0]);
  var CM = [0xFFD54F, 0x66BB6A, 0xEF5350, 0x90A4AE], TXT = [['miệng ren gián đoạn', 'nắp Twist-off'], ['miệng ren liên tục', 'nắp vặn'], ['miệng ren gián đoạn', 'nắp PT'], ['miệng lọ không ren', 'nắp cặp']];
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0;
    F.forEach(function (g, q) { g.visible = q === s; });
    cap.material.color.setHex(CM[s]); cap.position.set(0, 0, 0); gNp.position.set(0, 4.4 + 0.8 * (0.5 + 0.5 * Math.sin(tg * 1.4)), 0); gNp.rotation.y = s === 3 ? 0 : tg * 1.6; skirt.visible = s === 3;
    s0.userData.viet(TXT[s][0]); s1.userData.viet(TXT[s][1]);
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Bốn kiểu miệng chai lọ thủy tinh', camera: { pos: [0.4, 4.4, 11.8], target: [0, 3.4, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Kiểu miệng lọ', min: 0, max: 3, buoc: 1, mac: 0, don: '', chu: function (v) { return ['Twist-off', 'nắp vặn', 'PT', 'nắp cặp'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'lo', ten: 'Lọ thủy tinh', obj: gLo, neo: [0, 1.6, 1.8], tach: [-1.6, 0.4, 0], chucNang: 'Bao bì thủy tinh; miệng chai lọ có bốn kiểu theo slide.' },
      { so: 2, id: 'ren', ten: 'Ren hoặc gờ ở miệng lọ', obj: gRen, neo: [0.9, 3.8, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Ren gián đoạn cho nắp Twist-off và nắp PT, ren liên tục cho nắp vặn, miệng lọ không ren cho nắp cặp.' },
      { so: 3, id: 'nap', ten: 'Nắp', obj: gNp, neo: [0, 5.0, 1.2], tach: [0, 1.0, 1.6], chucNang: 'Nắp ghép kín miệng lọ để thực phẩm cách li hoàn toàn với không khí và vi sinh vật bên ngoài.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#B3E5FC', 'Thủy tinh'], ['#FFD54F', 'Nắp']],
    buoc: [
      { ten: 'Ghép kín là cách li hoàn toàn thực phẩm với không khí và vi sinh vật bên ngoài', pha: [], bp: 'lo' },
      { ten: 'Miệng lọ có bốn kiểu: ren gián đoạn Twist-off, ren liên tục nắp vặn, ren gián đoạn PT, không ren nắp cặp', pha: [], bp: 'ren' },
      { ten: 'Mỗi kiểu miệng đi với một kiểu nắp', pha: [], bp: 'nap' },
    ],
  };
};
