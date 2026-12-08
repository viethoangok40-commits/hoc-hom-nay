/* Mô hình: TINH BỘT KHÁNG IN VITRO – bài D015, Cảnh 4.4. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['gel-lanh-khang-enzyme'] = function (T, ctx) {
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
  var gM = nhom(), gC = nhom(), gE = nhom(), gP = nhom(), tt = nhom();
  var mCon = mP;
  function khoi(g, x, con) { var ds = [], thu = []; for (var q = 0; q < 100; q++) thu.push(q); thu.sort(function (a, b) { return rnd(a + x) - rnd(b + x); }); for (q = 0; q < 100; q++) { var b = U.box(0.3, 0.3, 0.3, mKem, [x + (q % 5 - 2) * 0.34, 1.0 + Math.floor(q / 20) * 0.34, (Math.floor(q / 5) % 4 - 1.5) * 0.34]); g.add(b); ds.push(b); } thu.forEach(function (q, h) { ds[q].userData.h = h; ds[q].userData.con = h >= 100 - con; }); return ds; }
  var M3 = khoi(gM, -2.6, 7), C2 = khoi(gC, 2.0, 16);
  var E = []; for (k = 0; k < 8; k++) { var s = new T.Mesh(new T.TorusGeometry(0.24, 0.12, 12, 24, 4.7), mTim); gE.add(s); E.push(s); }
  chu(tt, 'gel mới', 3.0, '#FFE0B2', [-2.6, 3.7, 0]); chu(tt, 'cất 36 giờ ở 4 °C', 4.0, '#B3E5FC', [2.0, 3.7, 0]);
  var thanh = U.box(1, 0.22, 0.22, mSang, [0, 0, 0]); gP.add(thanh); gP.add(U.box(8, 0.07, 0.07, mXam, [-0.3, 4.9, 0])); var s0 = chu(gP, '', 5.0, '#FFE082', [-0.3, 5.5, 0]);
  var r1 = chu(tt, 'còn 7,3%', 3.0, '#A5D6A7', [-2.6, 0.2, 1.4]), r2 = chu(tt, 'còn 15,7%', 3.0, '#A5D6A7', [2.0, 0.2, 1.4]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.7, 0]));
  function capNhat(tg) {
    var u = (tg % 12) / 12, f = Math.min(1, u / 0.8), het = u > 0.8;
    [M3, C2].forEach(function (ds) { ds.forEach(function (b) { var an = !b.userData.con && b.userData.h < f * 100; b.visible = !an; b.material = het && b.userData.con ? mCon : mKem; }); });
    E.forEach(function (s, k) { var x = k % 2 ? 2.0 : -2.6, a = tg * 1.2 + k * 1.6; s.visible = !het; s.position.set(x + Math.cos(a) * 1.35, 1.2 + (k % 4) * 0.5, Math.sin(a) * 1.35); s.rotation.y = -a; s.rotation.z = Math.sin(tg * 6 + k) * 0.5; });
    thanh.scale.x = Math.max(0.01, 8 * f); thanh.position.set(-4.3 + 4 * f, 4.9, 0);
    r1.visible = r2.visible = het; s0.userData.viet(Math.round(f * 120) + ' phút');
  }
  capNhat(0);
  return {
    ten: 'Phần enzyme chưa cắt được', camera: { pos: [2.6, 6.0, 12.8], target: [-0.3, 2.6, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'gelmoi', ten: 'Gel mới hồ hóa', obj: gM, neo: [-3.4, 2.4, 0.8], tach: [-1.8, 0, 0], chucNang: 'Changjiang II còn 7,3% sau 120 phút.' },
      { so: 2, id: 'gellanh', ten: 'Gel cất lạnh', obj: gC, neo: [2.8, 2.4, 0.8], tach: [1.8, 0, 0], chucNang: 'Changjiang II còn 15,7% sau 120 phút.' },
      { so: 3, id: 'enzyme', ten: 'Enzyme tiêu hóa', obj: gE, neo: [-0.9, 2.2, 1.2], tach: [0, 0, 2.6], chucNang: 'Cắt tinh bột trong ống nghiệm.' },
      { so: 4, id: 'thoigian', ten: 'Thời gian tiêu hóa', obj: gP, neo: [3.4, 4.9, 0.2], tach: [0, 1.0, 0], chucNang: 'Nhanh đến 20 phút, chậm 20–120 phút, kháng là phần còn lại.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFE0B2', 'Tinh bột'], ['#66BB6A', 'Phần kháng'], ['#AB47BC', 'Enzyme']],
    buoc: [
      { ten: 'Cho enzyme tiêu hóa hai gel', pha: [], bp: 'enzyme' },
      { ten: 'Phần cắt được giảm dần tới 120 phút', pha: [], bp: 'thoigian' },
      { ten: 'Gel cất lạnh còn lại nhiều hơn', pha: [], bp: 'gellanh' },
    ],
  };
};
