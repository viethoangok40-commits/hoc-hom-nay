/* Mô hình: NUNG LẠI GEL ĐÃ CẤT – bài D015, Cảnh 4.1. Gạo 50% nước: gốc To 61,2 Tc 71,3; sau 7 ngày To 42,9 Tc 65,9. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['tinh-the-moi-chay-thap'] = function (T, ctx) {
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
  var gG = nhom(), gM = nhom(), gN = nhom(), tt = nhom();
  function cum(g, x, mat, deu) { var ds = []; for (var q = 0; q < 12; q++) { var c = nhom(); for (var i = 0; i < 9; i++) { var a = i * 0.8; c.add(U.sphere(0.1, mat, [Math.cos(a) * 0.17, -0.7 + i * 0.17, Math.sin(a) * 0.17])); c.add(U.sphere(0.1, mat, [-Math.cos(a) * 0.17, -0.7 + i * 0.17, -Math.sin(a) * 0.17])); } var p = [x + (q % 4 - 1.5) * 0.65, 3.0, (Math.floor(q / 4) - 1) * 0.75]; g.add(c); ds.push({ c: c, p: p, lech: deu ? 0 : (rnd(q) - 0.5), thu: rnd(q + 11) }); } return ds; }
  var G = cum(gG, -3.0, mP, true), M2 = cum(gM, 1.8, mNh, false), nk = nhietKe(gN, 5.5, 0.8);
  chu(tt, 'hạt gốc', 3.0, '#A5D6A7', [-3.0, 5.3, 0]); chu(tt, 'sau 7 ngày ở 4 °C', 4.2, '#FFCC80', [1.9, 5.3, 0]); var s0 = chu(tt, '', 3.0, '#FFE082', [5.5, 5.3, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.5, 0]));
  function capNhat(tg, e, val) {
    var t = val ? val.t : 35;
    function ra(ds, to, tc) { var f = Math.max(0, Math.min(1, (t - to) / (tc - to))); ds.forEach(function (o) { var r = sm((f * 1.3 - o.thu) / 0.3); o.c.position.set(o.p[0] + Math.sin(tg * 3 + o.thu * 9) * 0.12 * r, o.p[1] + o.lech * 0.4 - r * 1.5 + Math.cos(tg * 2.3 + o.thu * 7) * 0.1 * r, o.p[2]); o.c.rotation.z = o.lech * 0.35 + r * (o.thu - 0.5) * 3.4; o.c.rotation.x = r * (rnd(o.thu * 50) - 0.5) * 2.4; }); }
    ra(G, 61.2, 71.3); ra(M2, 42.9, 65.9); nk((t - 35) / 45); s0.userData.viet(Math.round(t) + ' °C');
  }
  capNhat(0, 0, { t: 35 });
  return {
    ten: 'Tinh thể mới chảy sớm hơn', camera: { pos: [1.0, 5.2, 14.6], target: [0.4, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 't', nhan: 'Nhiệt độ nung', min: 35, max: 80, buoc: 1, mac: 35, don: ' °C' }],
    boPhan: [
      { so: 1, id: 'goc', ten: 'Tinh thể trong hạt gốc', obj: gG, neo: [-4.0, 3.9, 0.8], tach: [-1.6, 0, 0], chucNang: 'Chảy ở 61,2 đến 71,3 °C (gạo 50% nước).' },
      { so: 2, id: 'moi', ten: 'Tinh thể do thoái hóa', obj: gM, neo: [2.6, 3.9, 0.8], tach: [0.6, 1.4, 1.4], chucNang: 'Chảy thấp hơn, từ 42,9 đến 65,9 °C; hâm nóng làm chảy lại được.' },
      { so: 3, id: 'nhiet', ten: 'Nhiệt độ nung lại', obj: gN, neo: [5.8, 2.8, 0.3], tach: [1.4, 0, 0], chucNang: 'Nung lại trong DSC cho một đỉnh thu nhiệt mới.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Hạt gốc'], ['#FFA726', 'Thoái hóa']],
    buoc: [
      { ten: 'Nung lại gel đã cất', pha: [], bp: 'nhiet' },
      { ten: 'Tinh thể thoái hóa chảy trước', pha: [], bp: 'moi' },
      { ten: 'Tinh thể hạt gốc chảy ở nhiệt độ cao hơn', pha: [], bp: 'goc' },
    ],
  };
};
