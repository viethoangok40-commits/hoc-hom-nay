/* Mô hình: LÃO HÓA BÁNH MÌ – bài D015, Cảnh 4.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['banh-mi-lao-hoa'] = function (T, ctx) {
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
  var gB = nhom(), gGl = nhom(), gTB = nhom(), gN = nhom(), gT = nhom(), tt = nhom();
  var hinh = new T.Shape(); hinh.moveTo(-1.4, 0); hinh.lineTo(-1.4, 2.3); hinh.bezierCurveTo(-2.1, 3.6, -0.7, 4.0, 0, 3.7); hinh.bezierCurveTo(0.7, 4.0, 2.1, 3.6, 1.4, 2.3); hinh.lineTo(1.4, 0); hinh.closePath();
  var vo = new T.Mesh(new T.ExtrudeGeometry(hinh, { depth: 0.7, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 }), mNau); vo.position.set(-4.9, 0.8, -0.35); gB.add(vo);
  var mr = can(0xFFF3E0, { roughness: 0.9 }); var ruot = new T.Mesh(new T.ShapeGeometry(hinh), mr); ruot.scale.set(0.88, 0.9, 1); ruot.position.set(-4.9, 0.98, 0.45); gB.add(ruot);
  for (k = 0; k < 26; k++) { var lo = U.sphere(0.07 + rnd(k) * 0.08, mKem, [-5.9 + rnd(k + 3) * 2.0, 1.2 + rnd(k + 8) * 2.6, 0.47]); lo.scale.z = 0.15; gB.add(lo); }
  var hat = [[0.0, 2.0], [2.4, 3.8], [4.6, 1.9]]; var K = [];
  hat.forEach(function (p) { var s = U.sphere(0.95, mo(0xFFE0B2, 0.4), [p[0], p[1], 0]); gTB.add(s); for (var q = 0; q < 5; q++) { var c = nhom(); for (var i = 0; i < 6; i++) { c.add(U.sphere(0.07, mP, [Math.cos(i) * 0.12, -0.3 + i * 0.12, Math.sin(i) * 0.12])); c.add(U.sphere(0.07, mP, [-Math.cos(i) * 0.12, -0.3 + i * 0.12, -Math.sin(i) * 0.12])); } var a = q * 1.256; c.position.set(p[0] + Math.cos(a) * 0.5, p[1] + Math.sin(a) * 0.5, 0.2); c.rotation.z = a; gT.add(c); K.push(c); } });
  var G = []; for (k = 0; k < 6; k++) G.push(day(gGl, 22, mSang, 0.08));
  var W = []; for (k = 0; k < 48; k++) { var d = U.sphere(0.1, mW, [0, 0, 0]); gN.add(d); W.push(d); }
  var s0 = chu(tt, '', 5.6, '#FFE082', [0.6, 5.9, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.5, 0]));
  function capNhat(tg) {
    var u = (tg % 16) / 16, cu = sm((u - 0.15) / 0.45), nuong = sm((u - 0.75) / 0.18), tinhThe = cu * (1 - nuong);
    G.forEach(function (c, n) { c.set(function (q) { return [-1.0 + q * 0.28, 1.0 + n * 0.72 + Math.sin(q * 0.55 + n * 1.7) * 0.35, -0.7 + Math.cos(q * 0.4 + n) * 0.3]; }); });
    W.forEach(function (d, k) { var n = k % 6, q = rnd(k) * 21, o = [-1.0 + q * 0.28, 1.0 + n * 0.72 + Math.sin(q * 0.55 + n * 1.7) * 0.35, -0.4]; var h = hat[k % 3], a = k * 2.4, dich = [h[0] + Math.cos(a) * 0.65 * rnd(k + 4), h[1] + Math.sin(a) * 0.65 * rnd(k + 4), 0.35]; var p = k % 4 ? tron(o, dich, cu * (1 - 0.6 * nuong)) : o; d.position.set(p[0], p[1] + Math.sin(tg * 2 + k) * 0.04, p[2]); });
    K.forEach(function (c, k) { c.scale.setScalar(Math.max(0.001, sm((tinhThe - rnd(k) * 0.4) / 0.5))); });
    mr.color.setRGB(1, 0.95 - 0.12 * tinhThe, 0.88 - 0.25 * tinhThe);
    s0.userData.viet(u < 0.15 ? 'bánh tươi: ruột mềm' : u < 0.75 ? 'cất giữ: ruột cứng dần' : 'nướng lại: mềm trở lại');
  }
  capNhat(0);
  return {
    ten: 'Bánh mì cứng khi cất', camera: { pos: [0.6, 5.0, 15.2], target: [-0.1, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'ruotbanh', ten: 'Ruột bánh', obj: gB, neo: [-4.9, 4.4, 0.6], tach: [-1.4, 0, 0], chucNang: 'Cứng lên khi cất; nhiều cơ chế cùng hoạt động.' },
      { so: 2, id: 'gluten', ten: 'Mạng gluten', obj: gGl, neo: [1.4, 5.2, -0.4], tach: [0, 1.2, -1.2], chucNang: 'Mất nước sang tinh bột và bị thay đổi.' },
      { so: 3, id: 'tinhbot', ten: 'Tinh bột', obj: gTB, neo: [5.2, 2.4, 0.6], tach: [1.6, 0, 0], chucNang: 'Nhận nước khi amylopectin thoái hóa.' },
      { so: 4, id: 'nuoc', ten: 'Nước', obj: gN, neo: [0.6, 3.0, 0.6], tach: [0, 0, 2.6], chucNang: 'Phân bố lại từ gluten sang tinh bột.' },
      { so: 5, id: 'tinhthe', ten: 'Tinh thể amylopectin thoái hóa', obj: gT, neo: [2.4, 4.4, 0.8], tach: [0, 1.2, 2.2], chucNang: 'Lần nướng cuối chỉ đảo ngược được phần này.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Gluten'], ['#4FC3F7', 'Nước'], ['#66BB6A', 'Tinh thể']],
    buoc: [
      { ten: 'Bánh tươi: ruột mềm', pha: [], bp: 'ruotbanh' },
      { ten: 'Amylopectin thoái hóa, nước đi vào tinh thể', pha: [], bp: 'tinhthe' },
      { ten: 'Nước chuyển từ gluten sang tinh bột, ruột cứng', pha: [], bp: 'nuoc' },
      { ten: 'Nướng lại đảo ngược phần thoái hóa amylopectin', pha: [], bp: 'tinhbot' },
    ],
  };
};
