/* Mô hình: GEL GIỮ ACID MẬT – bài D016, Cảnh 3.2 (thay hình 2D gel-giu-acid-mat). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['gel-giu-acid-mat-3d'] = function (T, ctx) {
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
  var gR = nhom(), gAM = nhom(), gGel = nhom(), gGan = nhom(), gLDL = nhom(), tt = nhom();
  var ong = new T.Mesh(new T.CylinderGeometry(1.2, 1.2, 8.4, 32, 1, true), mo(0xEF9A9A, 0.16)); ong.rotation.z = Math.PI / 2; ong.position.set(-1.6, 1.8, 0); gR.add(ong); var hoi = U.box(0.1, 2.6, 2.6, mSang, [2.4, 1.8, 0]); gR.add(hoi);
  var gl = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, 3.4, 28), can(0xFFF3E0, { transparent: true, opacity: 0.55 })); gl.rotation.z = Math.PI / 2; gl.position.set(0.2, 1.8, 0); gGel.add(gl);
  var gan = new T.Mesh(new T.SphereGeometry(1.3, 24, 16), can(0x8D3B2E)); gan.scale.set(1.6, 1, 1); gan.position.set(5.4, 4.8, 0); gGan.add(gan);
  var mach = new T.Mesh(new T.CylinderGeometry(0.18, 0.18, 7.4, 16), mo(0x1565C0, 0.5)); mach.rotation.z = Math.PI / 2; mach.position.set(-1.0, 5.4, 0); gLDL.add(mach);
  var AM = []; for (k = 0; k < 14; k++) { var a = U.sphere(0.13, mSang, [0, 0, 0]); gAM.add(a); AM.push(a); }
  var LD = []; for (k = 0; k < 14; k++) { var l = U.sphere(0.16, can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.4 }), [0, 0, 0]); gLDL.add(l); LD.push(l); }
  chu(tt, 'ruột non → hồi tràng', 4.4, '#EF9A9A', [-2.4, 0.2, 1.0]); chu(tt, 'gan', 1.8, '#FFAB91', [5.4, 6.4, 0]); chu(tt, 'máu', 1.8, '#90CAF9', [-3.6, 6.2, 0]); var s0 = chu(tt, '', 5.0, '#FFE082', [0.4, 7.3, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, -0.2, 0]));
  function capNhat(tg) {
    var u = (tg % 20) / 20, h = 1 - sm((u - 0.95) / 0.05), gelf = sm((u - 0.25) / 0.1) * h, giu = sm((u - 0.4) / 0.2) * h, ldl = sm((u - 0.7) / 0.2) * h;
    gl.visible = gelf > 0.05; gl.scale.set(1, 1, 1); gl.material.opacity = 0.55 * gelf;
    AM.forEach(function (a, k) { var f = ((tg * 0.12 + k / 14) % 1), x = -5.8 + f * 8.2, thu = x > 1.0 ? 1 : 0; var vao = x > -1.4 && x < 1.8 && gelf > 0.5; var keo = vao ? 1 : 0;
      var vx = x, vy = 1.8 + Math.sin(k * 2.3 + tg * 2) * 0.6, vz = Math.cos(k * 1.9) * 0.6;
      if (thu && !gelf) { var t2 = Math.min(1, (x - 1.0) / 1.4); vx = 2.4 + t2 * 3.0; vy = 1.8 + t2 * 3.0; }
      else if (thu && gelf > 0.5) { vx = 2.4 + (x - 1.0) * 0.3 + 3.0 * (k % 5 === 0 ? 0.4 : 0.0) * 0; vy = 1.8; }
      a.position.set(Math.min(vx, 5.3), vy, vz); });
    LD.forEach(function (l, k) { var f = ((tg * 0.2 + k / 14) % 1), a = Math.min(1, f * 1.0); l.visible = ldl > 0.05 || k < 4; var tr = ldl > 0.05 ? 1 : 0; l.position.set(-4.2 + f * 9.4, 5.4 - (f > 0.8 ? (f - 0.8) * 3 : 0) * tr, 0.3 * Math.sin(k)); });
    s0.userData.viet(u < 0.25 ? 'không gel: thu về gan' : u < 0.4 ? 'có chất xơ tạo gel' : u < 0.7 ? 'acid mật bị giữ lại' : 'gan lấy thêm LDL');
  }
  capNhat(0);
  return {
    ten: 'Gel giữ acid mật', camera: { pos: [0.6, 4.4, 21.0], target: [0.4, 3.4, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'ruot', ten: 'Ruột non và hồi tràng', obj: gR, neo: [-3.6, 2.6, 0.6], tach: [-1.6, -0.4, 0], chucNang: 'Phần lớn acid mật được thu hồi ở hồi tràng, đoạn cuối ruột non.' },
      { so: 2, id: 'acidmat', ten: 'Acid mật', obj: gAM, neo: [1.2, 3.0, 0.4], tach: [0, 1.0, 1.8], chucNang: 'Chất gan làm từ cholesterol, đổ vào ruột để giúp tiêu hóa chất béo.' },
      { so: 3, id: 'gel', ten: 'Gel chất xơ', obj: gGel, neo: [0.2, 0.4, 0.8], tach: [0, -1.0, 1.4], chucNang: 'Giữ lại nhiều acid mật, theo phân ra ngoài.' },
      { so: 4, id: 'gan', ten: 'Gan', obj: gGan, neo: [5.4, 6.2, 0.6], tach: [1.6, 0.8, 0], chucNang: 'Làm acid mật mới từ cholesterol.' },
      { so: 5, id: 'ldl', ten: 'Cholesterol LDL trong máu', obj: gLDL, neo: [-2.0, 5.9, 0.6], tach: [-1.2, 1.0, 0], chucNang: 'Gan lấy thêm LDL từ máu nên LDL máu giảm.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Acid mật'], ['#42A5F5', 'LDL']],
    buoc: [
      { ten: 'Không có gel: acid mật xuống ruột rồi phần lớn được thu về gan', pha: [], bp: 'acidmat' },
      { ten: 'Có chất xơ tạo gel: acid mật bị giữ trong khối đặc', pha: [], bp: 'gel' },
      { ten: 'Ở đoạn cuối ruột non, ít acid mật về gan, nhiều hơn theo phân ra ngoài', pha: [], bp: 'ruot' },
      { ten: 'Gan lấy thêm LDL từ máu để làm acid mật mới, LDL trong máu giảm', pha: [], bp: 'ldl' },
    ],
  };
};
