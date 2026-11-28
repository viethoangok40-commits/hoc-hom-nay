/* Mô hình: CHẦN NGÂM VÀ CHẦN PHUN – bài CNTP-Ngay09, Cảnh 3.1 (thay hoạt hình q9-chan-ngam-phun).
   NGUỒN BÀI (khẳng định của bài): slide nêu hai cách chần bằng nước nóng: (a) ngâm nguyên liệu trong nước chần, (b) phun nước chần lên bề mặt; ghi chú lớp: tiếp xúc nước càng nhiều thì thất thoát chất càng nhiều.
   So sánh "ngâm tổn thất nhiều hơn phun" là suy luận của album từ ghi chú đó, không phải số đo.
   Cách vẽ của album: hai bể, giỏ lưới, băng lưới, vòi phun, bơm tuần hoàn; chấm vàng là chất tan thoát ra nước, số chấm chỉ định tính; không có nhiệt độ, lượng nước hay thời gian. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['chan-ngam-va-phun'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0xB0BEC5, { metalness: 0.7, roughness: 0.3 }), mTan = can(0xFFD54F, { emissive: 0xFF8F00, emissiveIntensity: 0.6 }), mGiot = can(0x81D4FA, { emissive: 0x0288D1, emissiveIntensity: 0.45 }), mRau = [can(0x66BB6A), can(0x43A047), can(0x9CCC65)];
  var XN = -2.35, XP = 2.35, W = 3.9, D = 2.2, i, k, i2;
  var ngam = new T.Group(), phun = new T.Group(), voi = new T.Group(), rau = new T.Group(), tan = new T.Group(), tt = new T.Group();
  function be(g, x, cao, nuocCao) {
    g.add(U.box(W, 0.12, D, mKim, [x, 0.4, 0]));
    g.add(U.box(0.12, cao, D, mo(0xCFD8DC, 0.35), [x - W / 2, 0.4 + cao / 2, 0])); g.add(U.box(0.12, cao, D, mo(0xCFD8DC, 0.35), [x + W / 2, 0.4 + cao / 2, 0]));
    g.add(U.box(W, cao, 0.1, mo(0xCFD8DC, 0.14), [x, 0.4 + cao / 2, -D / 2])); g.add(U.box(W, cao, 0.1, mo(0xCFD8DC, 0.1), [x, 0.4 + cao / 2, D / 2]));
    g.add(U.box(W - 0.16, nuocCao, D - 0.14, mo(0x4FC3F7, 0.2), [x, 0.47 + nuocCao / 2, 0]));
    g.add(U.box(W + 0.2, 0.12, D + 0.1, can(0x5D4037, { emissive: 0xFF3D00, emissiveIntensity: 0.5 }), [x, 0.26, 0]));
  }
  be(ngam, XN, 2.2, 1.85); be(phun, XP, 2.2, 0.75);
  // giỏ lưới ngâm và lưới đỡ bên phun
  for (i = -6; i <= 6; i++) { ngam.add(U.tube([XN + i * 0.27, 0.9, -0.85], [XN + i * 0.27, 0.9, 0.85], 0.022, mKim)); phun.add(U.tube([XP + i * 0.27, 1.72, -0.85], [XP + i * 0.27, 1.72, 0.85], 0.022, mKim)); }
  [-0.85, 0, 0.85].forEach(function (z) { ngam.add(U.tube([XN - 1.65, 0.9, z], [XN + 1.65, 0.9, z], 0.035, mKim)); phun.add(U.tube([XP - 1.65, 1.72, z], [XP + 1.65, 1.72, z], 0.035, mKim)); });
  // miếng nguyên liệu
  function mieng(x, y, z, j) { var b = U.box(0.34, 0.28, 0.32, mRau[j % 3], [x, y, z]); b.rotation.set(j * 0.7, j * 1.3, j * 0.4); rau.add(b); }
  for (k = 0; k < 24; k++) { var cx = ((k % 8) - 3.5) * 0.4, cz = (Math.floor(k / 8) - 1) * 0.5; mieng(XN + cx, 1.15 + 0.32 * ((k * 0.618) % 1) + (k % 3) * 0.17, cz, k); mieng(XP + cx, 1.9, cz, k + 5); }
  // dàn phun: ống trên, vòi, bơm và ống tuần hoàn từ đáy bể
  voi.add(U.tube([XP - 1.6, 3.55, 0], [XP + 1.6, 3.55, 0], 0.11, mKim));
  [-1.25, -0.42, 0.42, 1.25].forEach(function (dx) { var c = new T.Mesh(new T.ConeGeometry(0.17, 0.28, 18), mKim); c.position.set(XP + dx, 3.34, 0); voi.add(c); });
  voi.add(U.tube([XP + 1.6, 3.55, 0], [XP + 2.35, 3.55, 0], 0.09, mKim)); voi.add(U.tube([XP + 2.35, 3.55, 0], [XP + 2.35, 0.75, 0], 0.09, mKim)); voi.add(U.tube([XP + 2.35, 0.75, 0], [XP + W / 2, 0.75, 0], 0.09, mKim));
  var bom = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.34, 24), can(0x1976D2, { metalness: 0.4 })); bom.rotation.x = Math.PI / 2; bom.position.set(XP + 2.35, 1.5, 0); voi.add(bom);
  var giot = []; for (k = 0; k < 80; k++) { var g = U.sphere(0.055, mGiot, [0, 0, 0]); voi.add(g); giot.push(g); }
  // chất tan thoát ra
  var tanN = [], tanP = [];
  for (k = 0; k < 40; k++) { var a = U.sphere(0.062, mTan, [0, 0, 0]); tan.add(a); tanN.push(a); }
  for (k = 0; k < 14; k++) { var b2 = U.sphere(0.062, mTan, [0, 0, 0]); tan.add(b2); tanP.push(b2); }
  tt.add(U.box(11, 0.08, 4.4, can(0x1E262E), [0.2, 0.15, 0]));
  function capNhat(tg) {
    for (k = 0; k < 80; k++) {
      var dx = [-1.25, -0.42, 0.42, 1.25][k % 4], u = (tg * 0.85 + (k * 0.618) % 1) % 1, ang = k * 2.399963, xoe = u * 0.55 * ((k * 0.31) % 1);
      var yy = u < 0.62 ? 3.18 - (3.18 - 2.05) * (u / 0.62) : 1.9 - (u - 0.62) / 0.38 * 0.72;
      giot[k].position.set(XP + dx + Math.cos(ang) * xoe, yy, Math.sin(ang) * xoe * 1.3); giot[k].scale.set(1, 1.7, 1);
    }
    var tien = (tg % 16) / 16;
    for (k = 0; k < 40; k++) {
      var p = Math.max(0, Math.min(1, (tien - (k / 40) * 0.75) / 0.22)), x0 = XN + (((k % 8) - 3.5) * 0.4), z0 = ((k % 3) - 1) * 0.5;
      tanN[k].visible = p > 0.02; tanN[k].position.set(x0 + (((k * 0.618) % 1) - 0.5) * 1.5 * p + Math.sin(tg * 1.7 + k) * 0.07, 1.35 + (((k * 0.755) % 1) - 0.45) * 1.35 * p + Math.cos(tg * 1.4 + k) * 0.05, z0 + (((k * 0.569) % 1) - 0.5) * 0.9 * p);
    }
    for (k = 0; k < 14; k++) {
      var q = Math.max(0, Math.min(1, (tien - (k / 14) * 0.75) / 0.22)), x1 = XP + (((k % 8) - 3.5) * 0.4);
      tanP[k].visible = q > 0.02; tanP[k].position.set(x1 + (((k * 0.618) % 1) - 0.5) * 0.9 * q, 1.78 - 1.1 * q + (q >= 1 ? Math.sin(tg * 1.5 + k) * 0.06 : 0), (((k * 0.569) % 1) - 0.5) * 1.2);
    }
    bom.rotation.y = tg * 3;
  }
  capNhat(0);
  return {
    ten: 'Chần ngâm và chần phun', camera: { pos: [0.9, 4.8, 13.2], target: [0.2, 2.0, 0] }, khoangCachMax: 19,
    boPhan: [
      { so: 1, id: 'ngam', ten: 'Bể chần ngâm', obj: ngam, neo: [XN - 1.9, 2.75, 0], tach: [-1.3, 0, 0], chucNang: 'Nguyên liệu chìm hoàn toàn trong nước chần nóng.' },
      { so: 2, id: 'phun', ten: 'Lưới đỡ và bể thu nước (chần phun)', obj: phun, neo: [XP - 1.9, 1.45, 1.1], tach: [0, -0.1, 1.7], chucNang: 'Nguyên liệu nằm trên lưới, nước chảy lại bể bên dưới.' },
      { so: 3, id: 'voi', ten: 'Vòi phun và bơm', obj: voi, neo: [XP + 1.9, 3.95, 0], tach: [0.6, 1.2, 0], chucNang: 'Phun nước chần nóng lên bề mặt nguyên liệu.' },
      { so: 4, id: 'nguyenlieu', ten: 'Nguyên liệu', obj: rau, neo: [XN + 0.2, 2.35, 0.9], tach: [0, 1.0, 1.2], chucNang: 'Cùng một nguyên liệu ở hai cách tiếp xúc nước.' },
      { so: 5, id: 'chattan', ten: 'Chất tan thoát ra', obj: tan, neo: [XN + 1.9, 0.9, 1.1], tach: [0, 0, 2.2], chucNang: 'Tiếp xúc nước càng nhiều thì thất thoát càng nhiều (ghi chú lớp).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFD54F', 'Chất tan thất thoát (định tính)'], ['#81D4FA', 'Nước chần phun']],
    buoc: [
      { ten: 'Ngâm: nguyên liệu chìm hoàn toàn trong nước chần nóng', pha: [], bp: 'ngam' },
      { ten: 'Phun: nước chần nóng phun lên bề mặt rồi chảy lại bể', pha: [], bp: 'voi' },
      { ten: 'Tiếp xúc nước càng nhiều thì chất tan thất thoát càng nhiều', pha: [], bp: 'chattan' },
    ],
  };
};
