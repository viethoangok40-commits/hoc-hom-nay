/* Mô hình: ĐỘC TỐ VÀ BÀO TỬ BOTULINUM – bài CNTP-Ngay12, Cảnh 4.4. Nguồn: slide. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['doc-to-va-bao-tu'] = function (T, ctx) {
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
  var gNoi = nhom(), gDoc = nhom(), gBt = nhom(), gNh = nhom(), tt = nhom(), D = [], BT = [];
  var pot = new T.Mesh(new T.CylinderGeometry(3.6, 3.6, 3.6, 40, 1, true), mo(0xCFD8DC, 0.25)); pot.position.set(-1.2, 2.3, 0); gNoi.add(pot);
  var dn = new T.Mesh(new T.CylinderGeometry(3.6, 3.6, 0.12, 40), can(0x607D8B)); dn.position.set(-1.2, 0.5, 0); gNoi.add(dn);
  for (k = 0; k < 16; k++) { var d = U.sphere(0.15, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.6 }), [0, 0, 0]); gDoc.add(d); D.push(d); }
  for (k = 0; k < 7; k++) { var g = new T.Group(); var c = new T.Mesh(new T.CapsuleGeometry(0.18, 0.28, 4, 10), can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.4 })); c.rotation.z = Math.PI / 2; g.add(c); g.add(new T.Mesh(new T.SphereGeometry(0.4, 18, 14), mo(0xE1BEE7, 0.45))); gBt.add(g); BT.push(g); }
  var setT = nhietKe(gNh, 5.2, 0.4);
  [[80, 2.54], [115, 3.49]].forEach(function (p) { gNh.add(U.box(0.5, 0.04, 0.2, can(0xFFEE58), [5.6, p[1], 0])); chu(tt, p[0] + ' °C', 1.8, '#FFEE58', [6.9, p[1], 0]); });
  var s0 = chu(tt, '', 4.0, '#FFE082', [-1.2, 5.8, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [-1.2, 5.2, 0]), s2 = chu(tt, '', 4.6, '#B0BEC5', [-1.2, 4.7, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.4, 0]));
  function capNhat(tg, e, val) {
    var Tm = val ? val.t : 80, sd = Tm < 80 ? 1 : 0.0001, sb = Tm < 115 ? 1 : 0.0001, nv = 1 + Tm / 80;
    D.forEach(function (d, q) { d.scale.setScalar(sd); var w = tg * 0.5 * nv * (0.5 + rnd(q)); d.position.set(-1.2 + 2.6 * Math.sin(w + q * 2), 1.4 + 1.8 * (0.5 + 0.5 * Math.sin(w * 0.8 + q * 3)), 1.6 * Math.sin(w * 1.1 + q * 5)); });
    BT.forEach(function (g, q) { g.scale.setScalar(sb); var w = tg * 0.25 * nv * (0.5 + rnd(q + 40)); g.position.set(-1.2 + 2.4 * Math.sin(w + q * 4), 1.5 + 1.7 * (0.5 + 0.5 * Math.sin(w * 0.7 + q)), 1.5 * Math.sin(w * 0.9 + q * 6)); g.rotation.z = tg * 0.4 + q; });
    setT((Tm - 20) / 110);
    s0.userData.viet('đun ' + Math.round(Tm) + ' °C');
    s1.userData.viet(Tm < 80 ? 'độc tố còn, bào tử còn' : Tm < 115 ? 'độc tố mất, bào tử sống' : 'bào tử bị diệt');
    s2.userData.viet(Tm < 80 ? 'chưa đủ 80 °C' : Tm < 115 ? 'độc tố: 80 °C, 30 phút' : Tm < 120 ? 'bào tử: 115 °C, 10 phút' : 'bào tử: 120 °C, 4 phút');
  }
  capNhat(0, 0, { t: 80 });
  return {
    ten: 'Độc tố và bào tử Clostridium botulinum', camera: { pos: [1.4, 4.0, 14.4], target: [1.2, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 't', nhan: 'Nhiệt độ đun', min: 20, max: 130, buoc: 5, mac: 80, don: '', chu: function (v) { return Math.round(v) + ' °C'; } }],
    boPhan: [
      { so: 1, id: 'noi', ten: 'Nồi đun', obj: gNoi, neo: [-1.2, 0.7, 3.6], tach: [-1.6, -0.6, 0], chucNang: 'Nơi đun nóng đồ hộp để xem độc tố và bào tử phản ứng thế nào.' },
      { so: 2, id: 'doctodo', ten: 'Độc tố (hạt đỏ)', obj: gDoc, neo: [-2.2, 3.6, 1.0], tach: [-1.6, 0.8, 0], chucNang: 'Độc tố bị phá hủy hoàn toàn khi đun 80 °C trong 30 phút.' },
      { so: 3, id: 'baotu', ten: 'Bào tử (hạt tím)', obj: gBt, neo: [-0.2, 3.2, 1.0], tach: [1.6, 0.8, 0], chucNang: 'Khả năng đề kháng của vi khuẩn là 115 °C trong 10 phút hay 120 °C trong 4 phút; đun 80 °C không có nghĩa là diệt được bào tử.' },
      { so: 4, id: 'nhiet', ten: 'Nhiệt kế', obj: gNh, neo: [5.2, 2.0, 0.6], tach: [1.6, 0.4, 0], chucNang: 'Hai vạch 80 °C và 115 °C đánh dấu hai con số khác nhau của slide.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Độc tố'], ['#AB47BC', 'Bào tử']],
    buoc: [
      { ten: 'Dưới 80 °C độc tố và bào tử đều còn', pha: [], bp: 'baotu' },
      { ten: 'Từ 80 °C độc tố bị phá hủy nhưng bào tử vẫn sống', pha: [], bp: 'doctodo' },
      { ten: 'Phải tới 115 °C (10 phút) hoặc 120 °C (4 phút) mới diệt bào tử', pha: [], bp: 'baotu' },
    ],
  };
};
