/* Mô hình: AN-PHA CẮT ĐƯỢC, BÊ-TA THÌ KHÔNG – bài D016, Cảnh 1.2. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['beta-khong-khop-enzyme'] = function (T, ctx) {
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
  var gA = nhom(), gB = nhom(), gE = nhom(), gH = nhom(), tt = nhom();
  var cA = day(gA, 9, mL, 0.17), cB = day(gB, 9, mP, 0.17);
  var en = new T.Mesh(new T.SphereGeometry(0.7, 20, 16, 0, Math.PI * 1.55), mTim); gE.add(en);
  var cs = []; for (k = 0; k < 4; k++) cs.push(day(gB, 9, mP, 0.12));
  var hy = []; for (k = 0; k < 24; k++) { var s = U.sphere(0.06, mSang, [0, 0, 0]); gH.add(s); hy.push(s); }
  chu(tt, 'tinh bột (an-pha)', 3.6, '#90CAF9', [-3.4, 5.6, 0]); chu(tt, 'cellulose (bê-ta)', 3.6, '#A5D6A7', [-3.4, 3.2, 0]); chu(tt, 'bó cellulose', 3.2, '#A5D6A7', [4.0, 5.6, 0]);
  var s0 = chu(tt, '', 3.6, '#FFE082', [-3.4, 0.6, 1.0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg) {
    var u = (tg % 10) / 10, cutA = sm((u - 0.3) / 0.1), ap = 1 - sm((u - 0.5) / 0.05);
    cA.set(function (q) { var a = q * 1.1; var gap = (q > 4 ? cutA * 0.9 : 0); return [-6 + q * 0.5 + gap, 4.6 + Math.sin(a) * 0.45 - gap * 0.2, Math.cos(a) * 0.45]; });
    cB.set(function (q) { return [-6 + q * 0.62, 2.2 + Math.sin(tg * 1.5 + q) * 0.03, 0]; });
    var ex = -6 + 2.4 + sm(u / 0.3) * 0.0, vao = sm((u - 0.05) / 0.2) * (1 - sm((u - 0.5) / 0.15));
    en.position.set(-3.4 - 1.6 * (1 - vao), 4.6 + 1.1 - 0.5 * vao, 0.8); en.rotation.y = Math.PI * 0.2;
    if (u > 0.5) en.position.set(-3.4, 3.2 + 1.5 * (1 - sm((u - 0.5) / 0.1)) * 0 + (1 - sm((u - 0.5) / 0.1)) * 0 + 0.9 * sm((u - 0.5) / 0.1) * 0, 0.8);
    en.position.y = u < 0.5 ? 5.0 - 0.4 * vao : 3.2 + 0.5 + 0.9 * Math.abs(Math.sin((u - 0.5) * 18)) * (1 - sm((u - 0.75) / 0.2));
    cs.forEach(function (c, n) { c.set(function (q) { return [2.2 + q * 0.3 + (n % 2) * 0.15, 0.9 + n * 0.62 + (n >= 2 ? 0.1 : 0) + 0 * q + 0.0, -0.1 + (n % 2) * 0.1 + Math.sin(q * 0.8) * 0.0 + 4.5 * 0]; }); });
    cs.forEach(function (c, n) { c.set(function (q) { return [2.4 + q * 0.38, 3.9 + n * 0.55, (n % 2) * 0.2]; }); });
    hy.forEach(function (s, k) { var n = k % 3, q = Math.floor(k / 3); s.position.set(2.4 + q * 0.38 * 1.0 + 0.19, 4.17 + n * 0.55, 0.1); s.visible = k < 21; });
    s0.userData.viet(u < 0.3 ? 'amylase bám vào liên kết an-pha' : u < 0.5 ? 'amylase cắt chuỗi tinh bột' : 'bê-ta: enzyme không khớp');
  }
  capNhat(0);
  return {
    ten: 'Liên kết bê-ta không khớp enzyme', camera: { pos: [1.0, 4.4, 13.8], target: [0, 3.2, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'tinhbot', ten: 'Chuỗi tinh bột (kiểu an-pha)', obj: gA, neo: [-4.0, 5.3, 0.4], tach: [-1.4, 1.2, 0], chucNang: 'Amylase là enzyme cắt kiểu an-pha của tinh bột.' },
      { so: 2, id: 'cellulose', ten: 'Chuỗi cellulose (kiểu bê-ta)', obj: gB, neo: [-2.0, 2.6, 0.4], tach: [-1.4, -0.6, 0], chucNang: 'Chuỗi thẳng của glucose nối bằng liên kết β-1,4; dịch tiêu hóa của người không có enzyme cắt kiểu bê-ta.' },
      { so: 3, id: 'enzyme', ten: 'Amylase', obj: gE, neo: [-3.4, 5.9, 0.8], tach: [0, 1.6, 1.4], chucNang: 'Chỉ cắt được khi hình dạng liên kết khớp chỗ bám (kiến thức thêm).' },
      { so: 4, id: 'hydro', ten: 'Liên kết hydro', obj: gH, neo: [4.0, 4.0, 0.5], tach: [1.6, 0.6, 0], chucNang: 'Các chuỗi song song giữ nhau bằng nhiều liên kết hydro, tạo sợi chặt mà nước khó chen vào.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Tinh bột'], ['#66BB6A', 'Cellulose'], ['#AB47BC', 'Amylase']],
    buoc: [
      { ten: 'Tinh bột nối bằng liên kết kiểu an-pha', pha: [], bp: 'tinhbot' },
      { ten: 'Amylase khớp và cắt', pha: [], bp: 'enzyme' },
      { ten: 'Cellulose nối kiểu bê-ta, enzyme người không cắt được', pha: [], bp: 'cellulose' },
      { ten: 'Chuỗi thẳng song song giữ nhau bằng liên kết hydro', pha: [], bp: 'hydro' },
    ],
  };
};
