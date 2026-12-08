/* Mô hình: aw – NƯỚC SẴN SÀNG – bài D010, Cảnh 1.1. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['nuoc-san-sang-aw'] = function (T, ctx) {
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
  var gHat = nhom(), gBuoc = nhom(), gTu = nhom(), gChat = nhom(), tt = nhom(), B = [], F = [], C = [];
  gHat.add(U.box(10, 0.5, 4.4, can(0xBCAAA4), [0, 1.0, 0]));
  for (k = 0; k < 24; k++) { var b = U.sphere(0.14, can(0x0277BD, { emissive: 0x01579B, emissiveIntensity: 0.4 }), [-4.4 + (k % 12) * 0.8, 1.4, -1.5 + Math.floor(k / 12) * 3.0]); gBuoc.add(b); }
  for (k = 0; k < 30; k++) { var f = U.sphere(0.14, can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), [0, 0, 0]); gTu.add(f); F.push(f); }
  for (k = 0; k < 8; k++) { var c = U.sphere(0.24, can(k % 2 ? 0xFFB74D : 0xAB47BC, { emissive: k % 2 ? 0xE65100 : 0x6A1B9A, emissiveIntensity: 0.4 }), [0, 0, 0]); gChat.add(c); C.push(c); }
  var s0 = chu(tt, '', 4.4, '#FFE082', [0, 5.8, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [0, 5.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg, e, val) {
    var a = val ? Math.round(val.a) : 1, nF = [0, 5, 12, 22, 30][a], vel = [0.0, 0.25, 0.6, 1.0, 1.4][a];
    F.forEach(function (f, q) { f.visible = q < nF; var w = tg * (0.4 + vel) * (0.6 + rnd(q)) + q * 2; f.position.set(-4.2 * Math.sin(w * 0.3 + q) * 1.0, 1.8 + 1.8 * (0.5 + 0.5 * Math.sin(w * 0.7 + q * 3)), 1.9 * Math.sin(w * 0.5 + q * 5)); });
    C.forEach(function (c, q) { var m2 = vel * (a === 0 ? 0 : 1), w = tg * m2 * 0.6 + q * 2.1; c.position.set(-3.6 + q * 1.0 + 1.4 * m2 * Math.sin(w), 1.6 + 0.2 * m2 * Math.sin(w * 1.3), 1.0 * m2 * Math.cos(w + q)); });
    s0.userData.viet('aw ' + ['rất thấp', 'thấp', 'vừa', 'cao', 'rất cao'][a]); s1.userData.viet(a === 0 ? 'nước bám chặt, chất đứng yên' : a < 3 ? 'ít nước tự do: chất khó gặp nhau' : 'nước tự do nhiều: chất di chuyển được');
  }
  capNhat(0, 0, { a: 1 });
  return {
    ten: 'aw là nước sẵn sàng đến đâu', camera: { pos: [0.6, 5.6, 13.0], target: [0, 2.4, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'a', nhan: 'aw (nhỏ đến lớn)', min: 0, max: 4, buoc: 1, mac: 1, don: '', chu: function (v) { return ['rất thấp', 'thấp', 'vừa', 'cao', 'rất cao'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'hat', ten: 'Hạt chất khô', obj: gHat, neo: [-4.6, 1.8, 2.0], tach: [-1.6, 0.8, 0], chucNang: 'Nền chất khô giữ một phần nước bám chặt.' },
      { so: 2, id: 'buoc', ten: 'Nước bám chặt', obj: gBuoc, neo: [-4.4, 1.6, 1.6], tach: [0, -0.8, 1.6], chucNang: 'Phần nước này không sẵn sàng để tham gia phản ứng (chiều hướng vẽ).' },
      { so: 3, id: 'tudo', ten: 'Nước sẵn sàng', obj: gTu, neo: [0, 3.2, 1.6], tach: [0, 1.0, 1.6], chucNang: 'aw cho biết nước sẵn có để tham gia phản ứng và để vi sinh vật dùng.' },
      { so: 4, id: 'chat', ten: 'Chất tham gia phản ứng', obj: gChat, neo: [-0.4, 2.0, 1.2], tach: [1.6, 0.6, 0], chucNang: 'Phản ứng hóa học cần nước làm môi trường để các chất di chuyển.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Nước sẵn sàng'], ['#0277BD', 'Nước bám chặt']],
    buoc: [
      { ten: 'aw thấp: ít nước sẵn sàng, các chất đứng yên', pha: [], bp: 'buoc' },
      { ten: 'aw tăng: nhiều nước tự do hơn', pha: [], bp: 'tudo' },
      { ten: 'Có nước làm môi trường thì các chất di chuyển và gặp nhau để phản ứng', pha: [], bp: 'chat' },
    ],
  };
};
