/* Mô hình: KHI SẤY TỦ ĐO SAI – CHƯNG CẤT DEAN–STARK – bài D007, Cảnh 3.3.
   NGUỒN BÀI (FAO 2003): sấy tủ làm đường caramel hóa, chất béo không no phân hủy, chất bay hơi khác mất theo nên "mất khối lượng" không còn bằng "mất nước"; thực phẩm nhiều chất bay hơi (gia vị, phô mai)
   dùng chưng cất Dean–Stark với dung môi không tan trong nước như toluene hay xylene; hạn chế là an toàn dung môi.
   KIẾN THỨC NỀN (nguyên lý bẫy Dean–Stark, để vẽ đúng): hơi nước và hơi dung môi cùng bốc lên, ngưng ở ống sinh hàn, rơi vào bẫy; nước nặng hơn toluene nên lắng đáy bẫy, toluene đầy thì tràn về bình.
   Cách vẽ của album: dụng cụ đơn giản hóa; không có thể tích hay thời gian thật. Không dùng làm hướng dẫn thao tác. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['chung-cat-dean-stark'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.35 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKinh = mo(0xCFE8F5, 0.17), mNuoc = can(0x29B6F6, { emissive: 0x0277BD, emissiveIntensity: 0.55 }), mTol = can(0xFFD54F, { transparent: true, opacity: 0.5 }), mHoiN = can(0x81D4FA, { emissive: 0x4FC3F7, emissiveIntensity: 0.8 }), mHoiT = can(0xFFE082, { emissive: 0xFFC107, emissiveIntensity: 0.7 }), mKim = can(0x78909C, { metalness: 0.7 });
  var i, k;
  var gBinh = new T.Group(), gBep = new T.Group(), gHoi = new T.Group(), gSinh = new T.Group(), gBay = new T.Group(), gNuoc = new T.Group(), tt = new T.Group();
  var B = [-2.6, 1.75, 0];
  var bau = U.sphere(1.3, mKinh, B); gBinh.add(bau);
  var dich = new T.Mesh(new T.SphereGeometry(1.2, 36, 18, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.44), mTol); dich.position.set(B[0], B[1], B[2]); gBinh.add(dich);
  for (k = 0; k < 14; k++) { var a = k * 2.399963, r = 0.8 * Math.sqrt((k + 0.5) / 14); gBinh.add(U.box(0.2, 0.16, 0.2, can(0x8D6E63), [B[0] + Math.cos(a) * r, B[1] - 0.82 + (k % 3) * 0.09, Math.sin(a) * r])); }
  gBinh.add(U.tube([B[0], B[1] + 1.15, 0], [B[0], 4.1, 0], 0.22, mKinh)); gBinh.add(U.tube([B[0], 4.1, 0], [0.2, 4.75, 0], 0.22, mKinh));
  var bep = new T.Mesh(new T.CylinderGeometry(1.35, 1.5, 0.42, 40), can(0x455A64, { metalness: 0.6 })); bep.position.set(B[0], 0.22, 0); gBep.add(bep);
  var vong = new T.Mesh(new T.TorusGeometry(0.85, 0.11, 10, 44), can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.9 })); vong.rotation.x = Math.PI / 2; vong.position.set(B[0], 0.47, 0); gBep.add(vong);
  /* sinh hàn thẳng đứng phía trên bẫy */
  gSinh.add(U.tube([0.2, 4.4, 0], [0.2, 7.1, 0], 0.2, mKinh)); gSinh.add(U.tube([0.2, 4.95, 0], [0.2, 6.75, 0], 0.46, mo(0x4FC3F7, 0.18)));
  for (i = 0; i < 6; i++) { var v = new T.Mesh(new T.TorusGeometry(0.33, 0.035, 8, 28), can(0x4FC3F7)); v.rotation.x = Math.PI / 2; v.position.set(0.2, 5.15 + i * 0.29, 0); gSinh.add(v); }
  gSinh.add(U.tube([0.62, 5.1, 0], [1.25, 4.95, 0], 0.08, mKim)); gSinh.add(U.tube([0.62, 6.6, 0], [1.25, 6.75, 0], 0.08, mKim));
  /* bẫy: ống đứng có vạch chia, nhánh tràn về bình */
  var XB = 0.2, DAY = 1.15;
  var onBay = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 3.0, 32, 1, true), mKinh); onBay.position.set(XB, DAY + 1.5, 0); gBay.add(onBay);
  gBay.add(U.sphere(0.42, mKinh, [XB, DAY, 0])); gBay.add(U.tube([XB, 4.15, 0], [XB, 4.5, 0], 0.3, mKinh));
  gBay.add(U.tube([XB - 0.4, 3.75, 0], [B[0] + 0.25, 3.45, 0], 0.13, mKinh));
  for (i = 1; i < 9; i++) gBay.add(U.box(i % 2 ? 0.16 : 0.3, 0.025, 0.02, can(0xFFFFFF), [XB + 0.2, DAY + i * 0.22, 0.43]));
  var lopTol = new T.Mesh(new T.CylinderGeometry(0.37, 0.37, 1, 28), mTol); lopTol.geometry.translate(0, 0.5, 0); lopTol.position.set(XB, DAY, 0); gBay.add(lopTol);
  var lopN = new T.Mesh(new T.CylinderGeometry(0.385, 0.385, 1, 28), mNuoc); lopN.geometry.translate(0, 0.5, 0); lopN.position.set(XB, DAY - 0.05, 0); gNuoc.add(lopN);
  var hoi = []; for (k = 0; k < 24; k++) { var h = U.sphere(0.085, k % 3 ? mHoiT : mHoiN, [0, 0, 0]); gHoi.add(h); hoi.push(h); }
  var roi = []; for (k = 0; k < 12; k++) { var d = U.sphere(0.09, k % 3 ? mHoiT : mNuoc, [0, 0, 0]); gSinh.add(d); roi.push({ m: d, nuoc: k % 3 === 0 }); }
  var tran = []; for (k = 0; k < 6; k++) { var t2 = U.sphere(0.075, mHoiT, [0, 0, 0]); gBay.add(t2); tran.push(t2); }
  tt.add(U.tube([1.75, 0.1, -0.5], [1.75, 6.6, -0.5], 0.09, mKim)); tt.add(U.tube([1.75, 5.9, -0.5], [0.5, 5.9, 0], 0.06, mKim));
  tt.add(U.box(8.4, 0.08, 4, can(0x1E262E), [-0.9, -0.05, 0]));
  var duong = [[B[0], B[1] + 0.3, 0], [B[0], 4.1, 0], [0.2, 4.75, 0], [0.2, 5.7, 0]];
  function theo(m, u, lech) { var n = duong.length - 1, s = Math.min(n - 1, Math.floor(u * n)), f = u * n - s, p = duong[s], q = duong[s + 1]; m.position.set(p[0] + (q[0] - p[0]) * f + Math.sin(lech * 5) * 0.09, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f + Math.cos(lech * 3) * 0.09); }
  function capNhat(tg) {
    var u = (tg % 18) / 18, gom = Math.min(1, u / 0.9);
    hoi.forEach(function (h, k) { theo(h, (tg * 0.22 + k / 24) % 1, k); });
    roi.forEach(function (o, k) { var f = (tg * 0.5 + k / 12) % 1; o.m.position.set(XB + Math.sin(k * 2.3) * 0.1, 5.5 - f * (5.5 - DAY - (o.nuoc ? 0.1 : lopTol.scale.y)), Math.cos(k * 1.7) * 0.1); });
    lopTol.scale.y = 2.62; lopN.scale.y = 0.08 + 1.15 * gom;
    tran.forEach(function (m, k) { var f = (tg * 0.35 + k / 6) % 1; m.position.set(XB - 0.4 + (B[0] + 0.25 - XB + 0.4) * f, 3.75 - 0.3 * f, 0); });
    vong.material.emissiveIntensity = 0.7 + 0.35 * Math.sin(tg * 4);
  }
  capNhat(0);
  return {
    ten: 'Chưng cất Dean–Stark', camera: { pos: [0.4, 6.0, 16.2], target: [-0.7, 3.4, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'binh', ten: 'Bình: mẫu và toluene', obj: gBinh, neo: [B[0] - 1.35, B[1] + 0.3, 0.5], tach: [-1.8, 0, 0], chucNang: 'Dung môi không tan trong nước, ví dụ toluene hay xylene.' },
      { so: 2, id: 'bep', ten: 'Bếp gia nhiệt', obj: gBep, neo: [B[0] - 1.4, 0.35, 1.0], tach: [0, -0.8, 0], chucNang: 'Làm sôi để nước bốc theo dung môi.' },
      { so: 3, id: 'hoi', ten: 'Hơi bốc lên', obj: gHoi, neo: [-1.2, 4.6, 0.4], tach: [0, 1.0, 1.0], chucNang: 'Nước đi theo hơi dung môi.' },
      { so: 4, id: 'sinhhan', ten: 'Ống sinh hàn', obj: gSinh, neo: [0.75, 6.2, 0.4], tach: [1.5, 0.8, 0], chucNang: 'Làm hơi ngưng lại thành giọt.' },
      { so: 5, id: 'bay', ten: 'Bẫy có vạch chia', obj: gBay, neo: [0.7, 2.9, 0.5], tach: [2.0, 0, 0], chucNang: 'Dung môi nằm trên, đầy thì tràn về bình.' },
      { so: 6, id: 'nuocthu', ten: 'Nước thu được', obj: gNuoc, neo: [0.65, 1.2, 0.5], tach: [2.0, -0.5, 1.2], chucNang: 'Đọc được riêng lượng nước, không lẫn chất bay hơi tan trong dung môi.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#29B6F6', 'Nước'], ['#FFD54F', 'Dung môi (toluene)']],
    buoc: [
      { ten: 'Sấy tủ đo sai khi chất khác nước cũng mất: mất khối lượng không còn bằng mất nước', pha: [], bp: 'binh' },
      { ten: 'Thực phẩm nhiều chất bay hơi dùng Dean–Stark với dung môi không tan trong nước', pha: [], bp: 'nuocthu' },
      { ten: 'Hạn chế là an toàn dung môi', pha: [], bp: 'bay' },
    ],
  };
};
