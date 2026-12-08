/* Mô hình: M0 – MỘT LỚP NƯỚC PHỦ KÍN – bài D009, Cảnh 3.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['m0-mot-lop-nuoc'] = function (T, ctx) {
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
  var gBM = nhom(), gNuoc = nhom(), gVach = nhom(), tt = nhom(), W = [], NX = 5, NZ = 5;
  gBM.add(U.box(9.0, 0.5, 5.0, can(0xBCAAA4), [0, 1.0, 0])); for (i = 0; i < NX; i++) for (k = 0; k < NZ; k++) gBM.add(U.sphere(0.12, can(0x6D4C41), [-3.2 + i * 1.6, 1.3, -2.0 + k * 1.0]));
  for (k = 0; k < 75; k++) { var p = new T.Group(); p.add(U.sphere(0.2, can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.4 }), [0, 0, 0])); p.add(U.sphere(0.11, can(0xFFFFFF), [0.2, 0.12, 0])); p.add(U.sphere(0.11, can(0xFFFFFF), [-0.2, 0.12, 0])); gNuoc.add(p); W.push(p); }
  var v = U.box(9.4, 0.05, 0.12, can(0xFFEB3B, { emissive: 0xFFC107, emissiveIntensity: 0.9 }), [0, 1.7, 2.6]); gVach.add(v); chu(tt, 'M0: một lớp', 2.4, '#FFEE58', [5.6, 1.7, 2.6]);
  var s0 = chu(tt, '', 5.0, '#FFE082', [0, 5.6, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [0, 5.0, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg, e, val) {
    var n = val ? Math.round(val.n) : 2, cnt = [6, 14, 25, 50, 75][n];
    W.forEach(function (p, q) { p.visible = q < cnt; var layer = q < 25 ? 0 : q < 50 ? 1 : 2, idx = q % 25, x = -3.2 + (idx % 5) * 1.6 + (layer % 2 ? 0.4 : 0), z = -2.0 + Math.floor(idx / 5) * 1.0 + (layer % 2 ? 0.3 : 0); if (n === 0 || (n === 1 && q < 14)) { var a = q * 2.1; x = -3.4 + rnd(q) * 6.8; z = -2.0 + rnd(q + 30) * 4.0; } p.position.set(x, 1.5 + layer * 0.4 + 0.03 * Math.sin(tg * 3 + q), z); });
    s0.userData.viet(['rất ít nước', 'chưa kín một lớp', 'vừa kín một lớp: M0', 'đã có hai lớp', 'nhiều lớp nước'][n]); s1.userData.viet(n === 2 ? 'đúng lượng nước M0' : n > 2 ? 'M0 chỉ là lớp sát bề mặt' : 'chưa đủ một lớp');
  }
  capNhat(0, 0, { n: 2 });
  return {
    ten: 'M0 là lượng nước phủ kín một lớp', camera: { pos: [0.6, 6.0, 12.4], target: [0, 1.6, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'n', nhan: 'Lượng nước', min: 0, max: 4, buoc: 1, mac: 2, don: '', chu: function (v) { return ['rất ít', 'chưa kín một lớp', 'vừa kín một lớp (M0)', 'hai lớp', 'nhiều lớp'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'be', ten: 'Bề mặt chất khô và nhóm hấp phụ', obj: gBM, neo: [-4.6, 1.8, 2.0], tach: [-1.6, 0.8, 0], chucNang: 'M0 là lượng nước vừa phủ kín một lớp trên các nhóm hấp phụ (chấm nâu).' },
      { so: 2, id: 'nuoc', ten: 'Phân tử nước', obj: gNuoc, neo: [0, 2.4, 1.6], tach: [0, -1.0, 1.6], chucNang: 'Độ ẩm toàn phần gồm cả nước ở các lớp trên, không chỉ lớp sát bề mặt.' },
      { so: 3, id: 'vach', ten: 'Vạch M0', obj: gVach, neo: [4.8, 1.7, 2.6], tach: [1.6, 0.6, 0], chucNang: 'M0 được coi là độ ẩm lý tưởng để tránh thay đổi chất lượng sản phẩm (Dai và cs. 2025); lấy từ tham số a của GAB và MGAB.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Nước'], ['#6D4C41', 'Nhóm hấp phụ']],
    buoc: [
      { ten: 'Nước bám sát bề mặt trên các nhóm hấp phụ', pha: [], bp: 'nuoc' },
      { ten: 'Vừa phủ kín một lớp là M0, mục tiêu độ ẩm cho sản phẩm khô', pha: [], bp: 'vach' },
      { ten: 'Thêm nước thì thành nhiều lớp: độ ẩm toàn phần lớn hơn M0', pha: [], bp: 'be' },
    ],
  };
};
