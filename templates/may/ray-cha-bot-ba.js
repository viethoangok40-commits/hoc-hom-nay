/* Mô hình: CHÀ – THỊT QUẢ MỀM QUA RÂY THÀNH BỘT CHÀ, XƠ THÀNH BÃ CHÀ – bài CNTP-Ngay03, Cảnh 1.2.
   NGUỒN BÀI (slide): chà phân chia rau quả cấu tạo mềm thành phần lỏng qua rây (sản phẩm chính) và bã còn trên rây được đẩy ra ngoài; lực cơ học làm nguyên liệu văng ra rồi ép mạnh vào mặt rây đục lỗ;
   hiệu suất phụ thuộc độ mềm, kích thước lỗ chà, lực ép của cánh chà. (Cấu tạo máy chi tiết ở Cảnh 1.4, mô hình may-cha.)
   Cách vẽ của album (không phải số đo): phóng to một đoạn mặt rây cong và một cánh chà quét trên đó. Thanh trượt cỡ lỗ chỉ đổi định tính: lỗ to thì qua nhiều hơn. Không vẽ xơ lọt khi lỗ quá to. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ray-cha-bot-ba'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0xB0BEC5, { metalness: 0.85, roughness: 0.28 }), mThit = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.35 }), mXo = can(0xD7CCA1), mBot = can(0xFF7043, { transparent: true, opacity: 0.85, emissive: 0xBF360C, emissiveIntensity: 0.3 });
  var CY = 4.7, R = 3.1, X0 = -3.4, X1 = 3.4, i, k;
  var gRay = new T.Group(), gCanh = new T.Group(), gNL = new T.Group(), gBot = new T.Group(), gBa = new T.Group(), tt = new T.Group();
  function diem(x, a, r) { return [x, CY - Math.cos(a) * r, Math.sin(a) * r]; }
  for (i = 0; i <= 18; i++) { var x = X0 + i * (X1 - X0) / 18; var v = new T.Mesh(new T.TorusGeometry(R, 0.035, 6, 48, Math.PI * 0.8), mKim); v.rotation.y = Math.PI / 2; var g = new T.Group(); v.rotation.set(0, Math.PI / 2, 0); g.add(v); v.rotateZ(-Math.PI / 2 - Math.PI * 0.4); g.position.set(x, CY, 0); gRay.add(g); }
  for (i = 0; i <= 12; i++) { var a = -Math.PI * 0.4 + i * Math.PI * 0.8 / 12; gRay.add(U.tube(diem(X0, a, R), diem(X1, a, R), 0.035, mKim)); }
  var quet = new T.Group(); quet.position.set(0, CY, 0); gCanh.add(quet);
  quet.add(U.box(X1 - X0 - 0.3, 0.35, 0.16, can(0x546E7A, { metalness: 0.7 }), [0, -R + 0.34, 0]));
  [-2.4, 0, 2.4].forEach(function (x) { quet.add(U.tube([x, 0, 0], [x, -R + 0.4, 0], 0.09, mKim)); });
  gCanh.add(U.tube([X0 - 0.6, CY, 0], [X1 + 0.6, CY, 0], 0.16, mKim));
  var thit = []; for (k = 0; k < 80; k++) { var s = U.sphere(0.16, mThit, [0, 0, 0]); gNL.add(s); thit.push({ m: s, x: X0 + 0.2 + ((k * 0.618034) % 1) * (X1 - X0 - 0.4), a: (k * 0.754877) % 1, pha: (k * 0.569) % 1 }); }
  var xo = []; for (k = 0; k < 18; k++) { var f = U.box(0.62, 0.09, 0.12, mXo, [0, 0, 0]); gBa.add(f); xo.push({ m: f, x: (k * 0.618034) % 1, a: (k * 0.754877) % 1 }); }
  var giot = []; for (k = 0; k < 40; k++) { var d = U.sphere(0.095, mBot, [0, 0, 0]); gBot.add(d); giot.push(d); }
  var mang = U.box(X1 - X0 + 0.6, 0.12, 3.6, mKim, [0, 0.42, 0]); gBot.add(mang);
  var vung = U.box(X1 - X0, 0.5, 2.8, mBot, [0, 0.68, 0]); gBot.add(vung);
  var thungBa = new T.Mesh(new T.CylinderGeometry(0.95, 0.8, 1.1, 32, 1, true), mo(0xCFE8F5, 0.25)); thungBa.position.set(X1 + 1.5, 1.0, 0.6); gBa.add(thungBa);
  for (k = 0; k < 10; k++) { var b = U.box(0.55, 0.12, 0.14, mXo, [X1 + 1.5 + Math.sin(k * 3) * 0.35, 0.65 + k * 0.08, 0.6 + Math.cos(k * 2) * 0.35]); b.rotation.y = k * 1.3; gBa.add(b); }
  tt.add(U.box(12, 0.08, 5.4, can(0x1E262E), [0.7, 0.28, 0]));
  var st = { t: null, ra: 0 };
  function capNhat(tg, e, val) {
    var lo = (val ? val.lo : 50) / 100;
    var goc = Math.sin(tg * 1.7) * 0.95; quet.rotation.x = -goc;
    thit.forEach(function (o, k) {
      var u = (tg * (0.1 + 0.12 * lo) + o.pha) % 1, a = -0.9 + 1.8 * o.a;
      var gan = Math.max(0, 1 - Math.abs(a - goc) * 1.6), aa = a + (goc - a) * gan * 0.35;
      var p = diem(o.x, aa, R - 0.18 - 0.06 * (k % 3)); var s = u > 0.82 ? Math.max(0.05, 1 - (u - 0.82) / 0.18) : 1; o.m.scale.setScalar(s); o.m.position.set(p[0], p[1], p[2]);
    });
    giot.forEach(function (d, k) { var v = (tg * 0.8 + k * 0.618034) % 1, a = -0.85 + 1.7 * ((k * 0.754877) % 1), x = X0 + 0.3 + ((k * 0.569) % 1) * (X1 - X0 - 0.6), p = diem(x, a, R + 0.1); d.visible = k < 10 + Math.round(30 * lo); d.scale.setScalar(0.6 + 0.8 * lo); d.position.set(x, p[1] - v * (p[1] - 0.95), p[2]); });
    xo.forEach(function (o, k) { var u = (tg * 0.07 + o.x) % 1, a = -0.7 + 1.4 * o.a + Math.sin(tg * 1.7 + k) * 0.18, p = diem(X0 + 0.3 + u * (X1 - X0 - 0.4), a, R - 0.18); o.m.position.set(p[0], p[1] + 0.05, p[2]); o.m.rotation.set(-a, k, 0); });
    vung.scale.y = 0.35 + 0.65 * lo; vung.position.y = 0.48 + 0.25 * vung.scale.y;
  }
  capNhat(0, 0, { lo: 50 });
  return {
    ten: 'Chà: bột chà và bã chà', camera: { pos: [4.6, 8.4, 13.2], target: [0.6, 2.4, 0] }, khoangCachMax: 22,
    dieuKhien: [{ id: 'lo', nhan: 'Cỡ lỗ rây', min: 0, max: 100, buoc: 1, mac: 50, don: '', chu: function (v) { return v < 34 ? 'nhỏ: qua ít, bột mịn' : v < 67 ? 'vừa' : 'to: qua nhiều hơn'; } }],
    boPhan: [
      { so: 1, id: 'nguyenlieu', ten: 'Thịt quả mềm', obj: gNL, neo: [-2.0, 2.35, 0.8], tach: [0, 2.2, 0], chucNang: 'Chà dùng cho rau quả cấu tạo mềm.' },
      { so: 2, id: 'canh', ten: 'Cánh chà', obj: gCanh, neo: [X0 - 0.4, CY + 0.25, 0], tach: [0, 2.9, 0], chucNang: 'Tạo lực cơ học ép nguyên liệu vào mặt rây.' },
      { so: 3, id: 'ray', ten: 'Mặt rây đục lỗ', obj: gRay, neo: [X0, 3.6, 2.8], tach: [-1.8, -0.3, 0], chucNang: 'Phần mềm qua lỗ, xơ ở lại.' },
      { so: 4, id: 'botcha', ten: 'Bột chà (sản phẩm chính)', obj: gBot, neo: [-2.4, 1.0, 1.7], tach: [0, -0.1, 2.4], chucNang: 'Phần lỏng đã qua rây.' },
      { so: 5, id: 'bacha', ten: 'Bã chà', obj: gBa, neo: [X1 + 1.5, 1.75, 0.8], tach: [1.8, 0, 0], chucNang: 'Phần còn trên rây được đẩy ra ngoài.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FF7043', 'Bột chà'], ['#D7CCA1', 'Xơ, bã']],
    buoc: [
      { ten: 'Lực cơ học đẩy nguyên liệu văng ra rồi ép vào mặt rây', pha: [], bp: 'canh' },
      { ten: 'Phần qua rây là bột chà, sản phẩm chính', pha: [], bp: 'botcha' },
      { ten: 'Phần còn trên rây là bã chà, được đẩy ra ngoài', pha: [], bp: 'bacha' },
    ],
  };
};
