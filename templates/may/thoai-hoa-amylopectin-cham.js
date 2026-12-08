/* Mô hình: AMYLOSE NHANH, AMYLOPECTIN CHẬM – bài D015, Cảnh 2.2 (thay hình 2D thoai-hoa-hai-toc-do). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thoai-hoa-amylopectin-cham'] = function (T, ctx) {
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
  var gA = nhom(), gP = nhom(), gN = nhom(), gT = nhom(), tt = nhom(), A = [], B = [];
  [4.9, 0.9].forEach(function (y, h) { for (var s = 0; s < 2; s++) A.push({ c: day(gA, 30, mL, 0.11), y: y, s: s, h: h }); });
  [-2.6, 2.6].forEach(function (x, n) { var than = []; for (var q = 0; q < 9; q++) than.push([x - 1.2 + q * 0.3, 2.9, 0]); chuoi(gP, than, mP, 0.13);
    [[1, 1], [5, 1], [3, -1], [7, -1]].forEach(function (b) { for (var s = 0; s < 2; s++) B.push({ c: day(gP, 7, mP, 0.09), g: than[b[0]], dir: b[1], s: s, n: n }); }); });
  var W = []; for (k = 0; k < 70; k++) { var d = U.sphere(0.08, mW, [0, 0, 0]); gN.add(d); W.push(d); }
  var thanh = U.box(1, 0.2, 0.2, mSang, [0, 0, 0]); gT.add(thanh); gT.add(U.box(7, 0.06, 0.06, mXam, [0, 6.1, 0])); var s0 = chu(gT, '', 6.4, '#FFE082', [0, 6.7, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.15, 0]));
  function capNhat(tg) {
    var u = (tg % 18) / 18, h = 1 - sm((u - 0.95) / 0.05), fa = sm((u - 0.08) / 0.17) * h, fp = sm((u - 0.3) / 0.45) * h, nc = sm((u - 0.75) / 0.18) * h;
    A.forEach(function (o) { o.c.set(function (q) { var x = -4.3 + q * 0.295, tr = [x, o.y + Math.sin(q * 0.75 + o.s * Math.PI) * 0.24, Math.cos(q * 0.75 + o.s * Math.PI) * 0.24];
      var lon = [x * 0.9 + Math.sin(q * 0.4 + o.s * 3) * 0.4, o.y + (o.s ? 0.7 : -0.5) * (o.h ? -1 : 1) + Math.sin(q * 0.55 + o.h + o.s * 2) * 0.6 + Math.sin(tg * 3 + q) * 0.04, (o.s ? 0.8 : -0.8) + Math.cos(q * 0.5) * 0.4];
      return tron(lon, tr, fa); }); });
    B.forEach(function (o) { o.c.set(function (q) { var g = o.g, tr = [g[0] + Math.cos(q * 1.2 + o.s * Math.PI) * 0.17, g[1] + o.dir * (0.1 + q * 0.2), Math.sin(q * 1.2 + o.s * Math.PI) * 0.17];
      var s = o.s ? 1 : -1, lon = [g[0] + s * q * 0.13 + Math.sin(q + o.n + s + tg) * 0.08, g[1] + o.dir * (0.1 + q * 0.17), s * q * 0.1];
      return tron(lon, tr, fp); }); });
    W.forEach(function (d, k) { var trong = [-4 + rnd(k) * 8, 1.4 + rnd(k + 9) * 3.0, (rnd(k + 20) - 0.5) * 1.2], ngoai = [(rnd(k) < 0.5 ? -1 : 1) * (5.0 + rnd(k + 3) * 0.9), 0.9 + rnd(k + 5) * 4.4, (rnd(k + 20) - 0.5) * 2]; var p = k % 2 ? tron(trong, ngoai, nc) : trong; d.position.set(p[0], p[1] + Math.sin(tg + k) * 0.05, p[2]); });
    thanh.scale.x = Math.max(0.01, 7 * u); thanh.position.set(-3.5 + 3.5 * u, 6.1, 0);
    s0.userData.viet(u < 0.08 ? 'hồ vừa nấu' : u < 0.3 ? 'mới nguội: amylose' : u < 0.75 ? 'vài ngày – vài tuần' : 'kiểu B tăng, tách nước');
  }
  capNhat(0);
  return {
    ten: 'Hai tốc độ thoái hóa', camera: { pos: [1.0, 4.8, 15.0], target: [0, 3.4, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'amylose', ten: 'Amylose', obj: gA, neo: [-3.6, 5.2, 0.4], tach: [0, 1.4, 0], chucNang: 'Nhanh, tạo xoắn kép dài và dựng khung trước.' },
      { so: 2, id: 'amylopectin', ten: 'Amylopectin', obj: gP, neo: [2.6, 3.3, 0.4], tach: [0, 0, 2.6], chucNang: 'Chậm hơn nhiều, thường tạo xoắn kép ngắn do cản trở không gian ở điểm nhánh.' },
      { so: 3, id: 'nuoc', ten: 'Nước', obj: gN, neo: [-4.4, 2.4, 0.8], tach: [-1.8, 0, 0], chucNang: 'Bị đẩy ra khi trật tự tăng.' },
      { so: 4, id: 'thoigian', ten: 'Dòng thời gian', obj: gT, neo: [3.5, 6.1, 0.2], tach: [0, 0.8, 0], chucNang: 'Ngắn hạn trong giai đoạn nguội đầu; dài hạn vài ngày đến vài tuần.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Amylose'], ['#66BB6A', 'Amylopectin'], ['#4FC3F7', 'Nước']],
    buoc: [
      { ten: 'Hồ vừa nấu: chuỗi nằm lộn xộn', pha: [], bp: 'thoigian' },
      { ten: 'Mới nguội: amylose bắt cặp thành khung', pha: [], bp: 'amylose' },
      { ten: 'Vài ngày đến vài tuần: nhánh amylopectin bắt cặp', pha: [], bp: 'amylopectin' },
      { ten: 'Trật tự tăng và nước bị đẩy ra', pha: [], bp: 'nuoc' },
    ],
  };
};
