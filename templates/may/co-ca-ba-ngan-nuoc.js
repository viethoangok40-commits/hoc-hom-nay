/* Mô hình: NƯỚC TRONG CƠ CÁ CHIA THEO NGĂN; ĐÔNG – RÃ NHIỀU LẦN LÀM RỈ NƯỚC – bài D007, Cảnh 1.4.
   NGUỒN BÀI: Wang, Xie, Chen (2021): nước liên kết (gắn chặt vào đại phân tử như protein), nước bị giữ (trong cấu trúc tơ cơ), nước tự do (ngoài tơ cơ). Tóm tắt J Food Sci (2023): phi lê cá rô phi đông rã
   nhiều chu kỳ thì hao hụt rã đông tăng, khả năng giữ nước giảm (album chỉ đọc tóm tắt).
   KIẾN THỨC NỀN (chỉ để vẽ): tinh thể đá làm hỏng cấu trúc cơ.
   Cách vẽ của album: bốn tơ cơ cắt mở; thanh trượt là số chu kỳ đông – rã (không có số đo); lượng nước rỉ chỉ tăng định tính. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['co-ca-ba-ngan-nuoc'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mSoi = can(0xEF9A9A), mLK = can(0x1565C0, { emissive: 0x0D47A1, emissiveIntensity: 0.55 }), mGiu = can(0x26C6DA, { emissive: 0x00838F, emissiveIntensity: 0.5 }), mTD = can(0x81D4FA, { emissive: 0x0277BD, emissiveIntensity: 0.4 }), mDa = can(0xE1F5FE, { transparent: true, opacity: 0.8, roughness: 0.1 });
  var X0 = -3.4, X1 = 2.6, R = 0.78, i, j, k;
  var gTo = new T.Group(), gLK = new T.Group(), gGiu = new T.Group(), gTD = new T.Group(), gDa = new T.Group(), gRi = new T.Group(), tt = new T.Group();
  var tam = [[1.55, 0.95], [1.55, -0.95], [3.35, 0.95], [3.35, -0.95]], vo = [], soi = [], giu = [], lk = [];
  tam.forEach(function (c, n) {
    var m = new T.Mesh(new T.CylinderGeometry(R, R, X1 - X0, 36, 1, true, 0, Math.PI * 1.5), mo(0xFFCDD2, 0.2)); m.rotation.z = Math.PI / 2; m.position.set((X0 + X1) / 2, c[0], c[1]); gTo.add(m); vo.push(m);
    [[0, 0], [0.38, 0.12], [-0.34, 0.24], [0.02, -0.42], [-0.2, -0.18], [0.24, -0.2], [0.06, 0.4]].forEach(function (p, q) {
      var y = c[0] + p[0], z = c[1] + p[1]; gTo.add(U.tube([X0, y, z], [X1, y, z], 0.085, mSoi)); soi.push([y, z]);
      for (i = 0; i < 7; i++) { var s = U.sphere(0.065, mLK, [X0 + 0.35 + i * 0.88 + q * 0.07, y + 0.12, z + 0.05]); gLK.add(s); }
    });
    for (k = 0; k < 16; k++) { var a = k * 2.399963, r = 0.62 * Math.sqrt((k * 0.618034) % 1); var g = U.sphere(0.09, mGiu, [0, 0, 0]); gGiu.add(g); giu.push({ m: g, p: [X0 + 0.4 + ((k * 0.754877) % 1) * (X1 - X0 - 0.8), c[0] + Math.sin(a) * r, c[1] + Math.cos(a) * r], nguong: (k * 0.569 + n * 0.21) % 1 }); }
  });
  var td = []; for (k = 0; k < 34; k++) { var s2 = U.sphere(0.14, mTD, [0, 0, 0]); gTD.add(s2); td.push({ m: s2, p: [X0 + 0.2 + ((k * 0.618034) % 1) * (X1 - X0 - 0.4), k % 3 === 0 ? 2.45 : 1.0 + ((k * 0.754877) % 1) * 3.0, k % 3 === 0 ? -1.2 + ((k * 0.569) % 1) * 2.4 : (k % 3 === 1 ? 0 : 2.05)] }); }
  var da = []; for (k = 0; k < 14; k++) { var c3 = new T.Mesh(new T.OctahedronGeometry(0.34), mDa); gDa.add(c3); da.push({ m: c3, p: [X0 + 0.5 + (k % 7) * 0.82, 2.45 + (k < 7 ? 0.05 : -0.2), k < 7 ? 0.25 : 1.7] }); }
  var khay = U.box(X1 - X0 + 1.6, 0.12, 4.2, can(0x90A4AE, { metalness: 0.7, roughness: 0.3 }), [(X0 + X1) / 2 + 0.4, -0.3, 0]); tt.add(khay);
  var vung = new T.Mesh(new T.CylinderGeometry(1, 1, 0.08, 40), mo(0x4FC3F7, 0.6)); vung.position.set(1.4, -0.2, 1.0); gRi.add(vung);
  var roi = []; for (k = 0; k < 16; k++) { var d = U.sphere(0.11, mTD, [0, 0, 0]); gRi.add(d); roi.push(d); }
  function capNhat(tg, e, val) {
    var ck = val ? val.ck : 0, f = ck / 6, pha = (tg % 8) / 8, dong = pha < 0.45 && ck > 0;
    giu.forEach(function (g, k) { var ra = g.nguong < f * 0.7; g.m.position.set(g.p[0] + Math.sin(tg + k) * 0.04, ra ? g.p[1] - 0.5 - (g.p[1] - 0.5) * 0.7 * ((tg * 0.18 + g.nguong) % 1) : g.p[1], g.p[2] + (ra ? 0.9 : 0)); });
    td.forEach(function (t2, k) { t2.m.visible = !dong; t2.m.position.set(t2.p[0] + Math.sin(tg * 0.9 + k) * 0.12, t2.p[1] + Math.cos(tg * 1.1 + k) * 0.06, t2.p[2]); });
    da.forEach(function (c, k) { c.m.visible = dong; var s = Math.min(1, pha / 0.2) * (0.6 + 0.7 * f); c.m.scale.setScalar(Math.max(0.05, s)); c.m.position.set(c.p[0], c.p[1], c.p[2]); c.m.rotation.set(k, k * 2, 0); });
    vo.forEach(function (v) { v.material.opacity = 0.22 - 0.12 * f; });
    vung.visible = ck > 0; vung.scale.set(0.2 + 1.9 * f, 1, 0.15 + 0.85 * f);
    roi.forEach(function (d, k) { var u = (tg * 0.4 + k / 16) % 1; d.visible = !dong && k / 16 < f; d.position.set(-1.8 + (k % 8) * 0.55, 0.8 - 1.0 * u, 1.65 + (k % 3) * 0.12); });
  }
  capNhat(0, 0, { ck: 0 });
  return {
    ten: 'Ba ngăn nước trong cơ cá', camera: { pos: [6.4, 6.2, 12.4], target: [0.5, 2.0, 0] }, khoangCachMax: 21,
    dieuKhien: [{ id: 'ck', nhan: 'Số lần đông rồi rã', min: 0, max: 6, buoc: 1, mac: 0, don: '', chu: function (v) { return v === 0 ? 'chưa đông (tươi)' : v < 3 ? 'ít lần: bắt đầu rỉ' : 'nhiều lần: rỉ nhiều'; } }],
    boPhan: [
      { so: 1, id: 'toco', ten: 'Tơ cơ và sợi protein', obj: gTo, neo: [X0 + 0.2, 4.35, 0.9], tach: [-1.2, 0.8, 0], chucNang: 'Cấu trúc chia nước thành các ngăn.' },
      { so: 2, id: 'lienket', ten: 'Nước liên kết', obj: gLK, neo: [-1.7, 0.75, 1.9], tach: [0, 0, 2.6], chucNang: 'Gắn chặt vào đại phân tử như protein.' },
      { so: 3, id: 'bigiu', ten: 'Nước bị giữ trong tơ cơ', obj: gGiu, neo: [X1 + 0.15, 3.4, 1.0], tach: [2.2, 0.5, 0], chucNang: 'Nằm trong cấu trúc tơ cơ.' },
      { so: 4, id: 'tudo', ten: 'Nước tự do ngoài tơ cơ', obj: gTD, neo: [0.2, 4.45, 0], tach: [0, 1.6, 0], chucNang: 'Nằm ngoài tơ cơ.' },
      { so: 5, id: 'da', ten: 'Đá khi cấp đông', obj: gDa, neo: [X1 - 0.6, 2.5, 2.0], tach: [1.5, -0.3, 1.6], chucNang: 'Mỗi lần đông rã làm cấu trúc hỏng thêm.' },
      { so: 6, id: 'ri', ten: 'Dịch rỉ khi rã đông', obj: gRi, neo: [2.8, 0.05, 1.9], tach: [1.6, -0.4, 0], chucNang: 'Hao hụt khi rã đông tăng, khả năng giữ nước giảm.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#1565C0', 'Nước liên kết'], ['#26C6DA', 'Nước bị giữ'], ['#81D4FA', 'Nước tự do']],
    buoc: [
      { ten: 'Ba trạng thái: liên kết, bị giữ trong tơ cơ, tự do ngoài tơ cơ', pha: [], bp: 'toco' },
      { ten: 'Đông rã nhiều chu kỳ thì cấu trúc hỏng', pha: [], bp: 'da' },
      { ten: 'Nước rỉ ra nhiều hơn, khả năng giữ nước giảm', pha: [], bp: 'ri' },
    ],
  };
};
