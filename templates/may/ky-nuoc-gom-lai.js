/* Mô hình: TƯƠNG TÁC KỴ NƯỚC – bài D017, Cảnh 2.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ky-nuoc-gom-lai'] = function (T, ctx) {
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
  var gR = nhom(), gT = nhom(), gF = nhom(), gE = nhom(), tt = nhom(), R = [], OD = [];
  for (k = 0; k < 4; k++) { var s = U.sphere(0.55, mR, [0, 0, 0]); gR.add(s); R.push(s); }
  var mCam = can(0xFFB74D, { emissive: 0xE65100, emissiveIntensity: 0.4 }); for (k = 0; k < 40; k++) { var d = U.sphere(0.07, mCam, [0, 0, 0]); gT.add(d); OD.push(d); }
  var F = []; for (k = 0; k < 30; k++) { var f = U.sphere(0.08, mW, [0, 0, 0]); gF.add(f); F.push(f); }
  var thanh = U.box(0.5, 1, 0.5, mSang, [5.5, 0.5, 0]); gE.add(thanh); gE.add(U.box(0.7, 0.06, 0.7, mXam, [5.5, 0.4, 0])); chu(gE, 'entropy', 2.0, '#FFF59D', [5.5, 5.2, 0]);
  var s0 = chu(tt, '', 5.6, '#FFE082', [-0.6, 6.0, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg) {
    var u = (tg % 14) / 14, h = 1 - sm((u - 0.95) / 0.05), g = sm((u - 0.3) / 0.35) * h;
    R.forEach(function (s, k) { var a = k * 1.571, xa = [Math.cos(a) * 3.6 - 0.6, 3.2 + Math.sin(a) * 1.8 + Math.sin(tg + k) * 0.1, Math.sin(a * 2) * 0.6], tr = [-0.6 + (k % 2 ? 0.6 : -0.6), 3.2 + (k < 2 ? 0.55 : -0.55), (k % 2) * 0.1]; var p = tron(xa, tr, g); s.position.set(p[0], p[1], p[2]); });
    OD.forEach(function (d, k) { var n = k % 4, c = R[n].position, i = Math.floor(k / 4), a = i * 0.9 + n, b = i * 0.7; var ex = c.y > 3.1 ? 1 : 1; var ngoai = (g > 0.6 && (k % 3 === 0)) ? 1 : 0; d.visible = !ngoai; var r = 0.95; d.position.set(c.x + Math.cos(a) * r * Math.cos(b), c.y + Math.sin(b) * r, c.z + Math.sin(a) * r * Math.cos(b)); d.visible = !(g > 0.6 && k % 3 === 0); });
    F.forEach(function (f, k) { var a = k * 2.399963 + tg * 0.5; f.visible = g > 0.6; var s = Math.min(1, (g - 0.6) / 0.4); f.position.set(-0.6 + Math.cos(a) * (1.5 + (k % 5) * 0.5), 3.2 + Math.sin(a * 1.3) * (1.2 + (k % 3) * 0.4), Math.sin(a) * 0.8); f.scale.setScalar(s); });
    thanh.scale.y = 0.5 + 2.7 * g; thanh.position.y = 0.4 + thanh.scale.y / 2;
    s0.userData.viet(g < 0.1 ? 'mỗi mạch có lớp nước trật tự' : g < 0.9 ? 'mạch gom lại' : 'nước được thả: entropy tăng');
  }
  capNhat(0);
  return {
    ten: 'Kỵ nước gom lại', camera: { pos: [1.0, 4.6, 14.0], target: [0.4, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'mach', ten: 'Mạch bên không phân cực', obj: gR, neo: [-0.6, 4.9, 0.8], tach: [0, 1.6, 0], chucNang: 'Như của valine hay leucine; gom lại một chỗ trong nước.' },
      { so: 2, id: 'nuoctt', ten: 'Nước xếp trật tự', obj: gT, neo: [-3.6, 2.0, 0.8], tach: [-1.6, -0.6, 0], chucNang: 'Phân tử nước sát mạch nối liên kết hydro với nhau thành lớp khá trật tự.' },
      { so: 3, id: 'nuoctd', ten: 'Nước được thả', obj: gF, neo: [2.8, 4.2, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Khi các mạch áp vào nhau, một số phân tử nước được thả khỏi lớp trật tự.' },
      { so: 4, id: 'entropy', ten: 'Entropy của nước', obj: gE, neo: [5.5, 3.2, 0.4], tach: [1.4, 0, 0], chucNang: 'Trật tự tăng thì entropy giảm; gom lại làm entropy tăng lại.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Mạch kỵ nước'], ['#FFA726', 'Nước trật tự'], ['#4FC3F7', 'Nước tự do']],
    buoc: [
      { ten: 'Mạch không phân cực không hút nước bằng điện', pha: [], bp: 'mach' },
      { ten: 'Nước sát chúng xếp thành lớp trật tự, entropy giảm', pha: [], bp: 'nuoctt' },
      { ten: 'Khi gom lại, nước được thả và entropy tăng', pha: [], bp: 'nuoctd' },
    ],
  };
};
