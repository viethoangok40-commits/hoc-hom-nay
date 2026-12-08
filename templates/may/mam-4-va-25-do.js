/* Mô hình: TẠO MẦM VÀ LỚN LÊN Ở HAI NHIỆT ĐỘ – bài D015, Cảnh 3.1. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['mam-4-va-25-do'] = function (T, ctx) {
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
  var gL = nhom(), gA = nhom(), gKh = nhom(), tt = nhom();
  [-3.2, 3.2].forEach(function (x, n) { gKh.add(U.box(5.4, 4.2, 2.6, mo(n ? 0xFFCC80 : 0x81D4FA, 0.12), [x, 2.7, 0])); });
  function tinh(g, p, mat) { var s = new T.Mesh(new T.OctahedronGeometry(1, 0), mat); s.position.set(p[0], p[1], p[2]); g.add(s); return s; }
  var mTL = can(0x4FC3F7, { flatShading: true, emissive: 0x0277BD, emissiveIntensity: 0.3 }), mTA = can(0xFFA726, { flatShading: true, emissive: 0xE65100, emissiveIntensity: 0.3 });
  var L = [], A = []; for (k = 0; k < 20; k++) L.push(tinh(gL, [-5.4 + (k % 5) * 1.1 + rnd(k) * 0.2, 1.2 + Math.floor(k / 5) * 1.0, (rnd(k + 5) - 0.5) * 1.6], mTL));
  [[1.9, 1.9, 0.3], [4.4, 2.2, -0.3], [3.0, 3.9, 0]].forEach(function (p) { A.push(tinh(gA, p, mTA)); });
  var C = []; for (k = 0; k < 14; k++) C.push(day(gKh, 6, mXam, 0.06));
  chu(tt, '4 °C', 3.0, '#B3E5FC', [-3.2, 5.5, 0]); chu(tt, '25 °C', 3.0, '#FFE0B2', [3.2, 5.5, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.4, 0]));
  function capNhat(tg) {
    var u = (tg % 12) / 12, h = 1 - sm((u - 0.94) / 0.06);
    L.forEach(function (s, k) { var f = sm((u - 0.05 - rnd(k) * 0.3) / 0.1) * h; s.scale.setScalar(Math.max(0.001, f * (0.12 + 0.14 * u))); s.rotation.y = k + tg * 0.2; });
    A.forEach(function (s, k) { var f = sm((u - 0.25 - k * 0.2) / 0.1) * h; s.scale.setScalar(Math.max(0.001, f * (0.2 + 0.75 * Math.max(0, u - 0.25 - k * 0.15)))); s.rotation.y = k + tg * 0.2; });
    C.forEach(function (c, n) { var nong = n >= 7, x = (nong ? 3.2 : -3.2) + (rnd(n) - 0.5) * 4, y = 1.0 + rnd(n + 30) * 3.4, v = nong ? 3 : 1.2; c.set(function (q) { return [x + (q - 3) * 0.14 + Math.sin(tg * v + n) * 0.15, y + Math.sin(q + tg * v) * 0.12, (rnd(n + 60) - 0.5) * 2]; }); });
  }
  capNhat(0);
  return {
    ten: 'Mầm ở 4 °C và 25 °C', camera: { pos: [0.6, 5.0, 14.4], target: [0, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'lanh', ten: 'Mầm ở 4 °C', obj: gL, neo: [-4.8, 4.2, 0.8], tach: [-1.4, 0.6, 0], chucNang: 'Tạo mầm tăng nhưng tinh thể lớn chậm hơn.' },
      { so: 2, id: 'am', ten: 'Tinh thể ở 25 °C', obj: gA, neo: [4.4, 2.8, 0.4], tach: [1.6, 0.4, 0], chucNang: 'Tạo mầm bị cản trong khi tinh thể lớn dễ hơn.' },
      { so: 3, id: 'khoang', ten: 'Gel đang cất', obj: gKh, neo: [-0.8, 1.2, 1.3], tach: [0, -0.6, 2.0], chucNang: 'Gel thoái hóa nhanh hơn khi cất ở 4–6 °C.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Ở 4 °C'], ['#FFA726', 'Ở 25 °C']],
    buoc: [
      { ten: '4 °C thuận cho tạo mầm', pha: [], bp: 'lanh' },
      { ten: '25 °C thuận cho tinh thể lớn lên', pha: [], bp: 'am' },
      { ten: 'Gel cất 4–6 °C thoái hóa nhanh hơn', pha: [], bp: 'khoang' },
    ],
  };
};
