/* Mô hình: CÔNG THỨC (5 – 13 – 15)/100 °C TRONG THIẾT BỊ – bài CNTP-Ngay05, Cảnh 4.3.
   NGUỒN BÀI: công thức a·(A − B − C)/T°·P; (5 – 13 – 15)/100 °C: 5 phút nâng nhiệt đến 100 °C, giữ 13 phút, làm nguội trong thiết bị 15 phút; áp suất đối kháng (thường 0,4–1,4 atm) giúp bao bì không
   biến dạng, nứt vỡ.
   Cách vẽ của album: nồi cắt mở chứa hộp; đồ thị phía trên chia trục thời gian đúng tỷ lệ 5 : 13 : 15; đoạn nâng và hạ vẽ thẳng (đường thật cong, bài không nêu); nhiệt độ thấp ban đầu không ghi số. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['cong-thuc-thanh-trung'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 });
  var i, k, XN = -3.9;
  var gNoi = new T.Group(), gHop = new T.Group(), gNuoc = new T.Group(), gA = new T.Group(), gB = new T.Group(), gC = new T.Group(), gDH = new T.Group(), tt = new T.Group();
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v) { if (v === cu) return; cu = v; c.clearRect(0, 0, 768, 128); c.fillStyle = mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; s.userData.viet(t); return s; }
  var than = new T.Mesh(new T.CylinderGeometry(2.3, 2.3, 3.4, 48, 1, true, Math.PI * 0.32, Math.PI * 1.36), can(0x78909C, { metalness: 0.6, side: T.DoubleSide })); than.position.set(XN, 2.3, 0); gNoi.add(than);
  var day = new T.Mesh(new T.CylinderGeometry(2.35, 2.35, 0.18, 48), mKim); day.position.set(XN, 0.55, 0); gNoi.add(day);
  var vanh = new T.Mesh(new T.TorusGeometry(2.3, 0.1, 8, 64), mKim); vanh.rotation.x = Math.PI / 2; vanh.position.set(XN, 4.0, 0); gNoi.add(vanh);
  var mN = mo(0x4FC3F7, 0.2), nuoc = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 2.9, 48), mN); nuoc.position.set(XN, 2.1, 0); gNuoc.add(nuoc);
  var bot = []; for (k = 0; k < 30; k++) { var b = U.sphere(0.09, mo(0xFFFFFF, 0.7), [0, 0, 0]); gNuoc.add(b); bot.push(b); }
  var hop = []; [[-1.0, 0.9], [0, 1.3], [1.0, 0.9], [-0.5, -0.2], [0.55, -0.2]].forEach(function (p) { [0, 1].forEach(function (tang) { var m = can(0xB0BEC5, { metalness: 0.8, roughness: 0.3 }); var c = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.85, 28), m); c.position.set(XN + p[0], 1.15 + tang * 0.95, p[1]); gHop.add(c); hop.push(m); }); });
  /* đồ thị: trục thời gian 33 phút */
  var X0 = 0.2, X1 = 7.4, Y0 = 1.2, Y1 = 4.3; function X(t) { return X0 + (X1 - X0) * t / 33; }
  var mA = can(0xFF8A65, { emissive: 0xE64A19, emissiveIntensity: 0.5 }), mBm = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.5 }), mCm = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.5 });
  gA.add(U.tube([X(0), Y0, 0], [X(5), Y1, 0], 0.11, mA)); gB.add(U.tube([X(5), Y1, 0], [X(18), Y1, 0], 0.11, mBm)); gC.add(U.tube([X(18), Y1, 0], [X(33), Y0, 0], 0.11, mCm));
  [[gA, 2.5, 'A = 5'], [gB, 11.5, 'B = 13 phút'], [gC, 25.5, 'C = 15']].forEach(function (a, n) { var s = nhan(a[2], 3.0); s.position.set(X(a[1]), 0.45, 0.4); a[0].add(s); a[0].add(U.box(X(n === 0 ? 5 : n === 1 ? 13 : 15) - X0 - 0.08, 0.14, 0.5, [mA, mBm, mCm][n], [X(a[1]), 0.95, 0])); });
  var s100 = nhan('100 °C', 2.6, '#FF8A80'); s100.position.set(X(11.5), Y1 + 0.55, 0); gB.add(s100);
  var cham = U.sphere(0.22, can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.7 }), [0, 0, 0.2]); tt.add(cham);
  var doc = nhan('', 4.8, '#FFE082'); doc.position.set(2.8, 5.6, 0); gDH.add(doc);
  tt.add(U.box(15, 0.08, 5, can(0x1E262E), [0.8, 0.3, 0]));
  function capNhat(tg) {
    var t = (tg % 16.5) * 2, nd, pha;
    if (t < 5) { nd = t / 5; pha = 'nâng nhiệt'; } else if (t < 18) { nd = 1; pha = 'giữ nhiệt'; } else { nd = 1 - (t - 18) / 15; pha = 'làm nguội'; }
    cham.position.set(X(t), Y0 + (Y1 - Y0) * nd, 0.2);
    mN.color.setHex(0x4FC3F7).lerp(new T.Color(0xFF7043), nd);
    hop.forEach(function (m) { m.emissive.setHex(0xFF3D00); m.emissiveIntensity = 0.45 * nd; });
    bot.forEach(function (b, k) { var v = (tg * 0.55 + k / 30) % 1, a = k * 2.399963, r = 1.9 * Math.sqrt((k + 0.5) / 30); b.visible = nd > 0.85; b.position.set(XN + Math.cos(a) * r, 0.8 + v * 2.7, Math.sin(a) * r); });
    doc.userData.viet('phút ' + Math.floor(t) + ' / 33: ' + pha);
  }
  capNhat(0);
  return {
    ten: 'Công thức (5 – 13 – 15)/100 °C', camera: { pos: [1.2, 6.8, 17.0], target: [0.7, 2.8, 0] }, khoangCachMax: 25,
    boPhan: [
      { so: 1, id: 'noi', ten: 'Thiết bị thanh trùng', obj: gNoi, neo: [XN - 2.2, 3.4, 0.8], tach: [-1.6, 0, 0], chucNang: 'Có thể tạo áp suất đối kháng để bao bì không biến dạng.' },
      { so: 2, id: 'hop', ten: 'Đồ hộp', obj: gHop, neo: [XN, 2.6, 1.8], tach: [0, 1.8, 1.4], chucNang: 'Được đưa vào rồi nâng nhiệt.' },
      { so: 3, id: 'nang', ten: 'A: nâng nhiệt 5 phút', obj: gA, neo: [X(2.5), 2.8, 0.3], tach: [-0.5, 0.8, 0.8], chucNang: 'Đạt đến nhiệt độ thanh trùng.' },
      { so: 4, id: 'giu', ten: 'B: giữ 13 phút ở 100 °C', obj: gB, neo: [X(9), Y1, 0.3], tach: [0, 1.2, 0.6], chucNang: 'Thời gian giữ nhiệt.' },
      { so: 5, id: 'nguoi', ten: 'C: làm nguội 15 phút', obj: gC, neo: [X(27), 2.4, 0.3], tach: [0.9, 0.8, 0.8], chucNang: 'Làm nguội ngay trong thiết bị.' },
    ],
    trangTri: [tt, gNuoc, gDH], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Giữ nhiệt'], ['#42A5F5', 'Làm nguội']],
    buoc: [
      { ten: 'A: nâng nhiệt 5 phút đến 100 °C', pha: [], bp: 'nang' },
      { ten: 'B: giữ 13 phút', pha: [], bp: 'giu' },
      { ten: 'C: làm nguội trong thiết bị 15 phút', pha: [], bp: 'nguoi' },
    ],
  };
};
