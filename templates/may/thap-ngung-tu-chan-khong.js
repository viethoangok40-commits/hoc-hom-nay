/* Mô hình: THÁP NGƯNG TỤ CHỈ NGƯNG HƠI, BƠM CHÂN KHÔNG GIỮ CHÂN KHÔNG – bài CNTP-Ngay10, Cảnh 4.4.
   NGUỒN BÀI: dịch được cô trong nồi có áo hơi; tháp ngưng tụ (17) chỉ ngưng hơi bốc ra; bơm chân không (19) giữ chân không (bài ghi là suy từ tên gọi, kiến thức thêm).
   KIẾN THỨC NỀN (chỉ để vẽ): ngưng hơi bằng nước lạnh phun vào tháp. Cách vẽ này là một kiểu tháp; bài không nêu kiểu. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thap-ngung-tu-chan-khong'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.15, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mHoi = can(0xE1F5FE, { transparent: true, opacity: 0.8, emissive: 0xB3E5FC, emissiveIntensity: 0.45 }), mNuoc = can(0x29B6F6, { emissive: 0x0277BD, emissiveIntensity: 0.55 }), mKhi = can(0xCE93D8, { emissive: 0x7B1FA2, emissiveIntensity: 0.5 });
  var i, k, XN = -4.0, XT = 1.0, XB = 5.0;
  var gNoi = new T.Group(), gAo = new T.Group(), gOng = new T.Group(), gThap = new T.Group(), gLanh = new T.Group(), gNgung = new T.Group(), gBom = new T.Group(), tt = new T.Group();
  gNoi.add(U.sphere(1.9, mo(0xCFE8F5, 0.13), [XN, 2.6, 0])); var dich = new T.Mesh(new T.SphereGeometry(1.78, 40, 20, 0, Math.PI * 2, Math.PI * 0.6, Math.PI * 0.4), mo(0xD7853A, 0.65)); dich.position.set(XN, 2.6, 0); gNoi.add(dich);
  var ao = new T.Mesh(new T.SphereGeometry(2.15, 40, 20, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), mo(0xFF7043, 0.3)); ao.position.set(XN, 2.6, 0); gAo.add(ao);
  gOng.add(U.tube([XN, 4.45, 0], [XN, 5.7, 0], 0.32, mo(0xE0F7FA, 0.3))); gOng.add(U.tube([XN, 5.7, 0], [XT - 1.2, 5.0, 0], 0.32, mo(0xE0F7FA, 0.3)));
  var th = new T.Mesh(new T.CylinderGeometry(1.2, 1.2, 4.2, 40, 1, true), mo(0xCFE8F5, 0.16)); th.position.set(XT, 3.6, 0); gThap.add(th);
  [5.7, 1.5].forEach(function (y) { var d = new T.Mesh(new T.CylinderGeometry(1.24, 1.24, 0.16, 40), mo(0x90A4AE, 0.6)); d.position.set(XT, y, 0); gThap.add(d); });
  for (i = 0; i < 3; i++) gThap.add(U.box(1.5, 0.07, 1.5, mKim, [XT + (i % 2 ? 0.45 : -0.45), 4.5 - i * 0.95, 0]));
  gLanh.add(U.tube([XT + 2.2, 5.25, 0], [XT, 5.25, 0], 0.14, mKim)); gLanh.add(U.sphere(0.24, mKim, [XT, 5.2, 0]));
  var lanh = []; for (k = 0; k < 60; k++) { var d = U.sphere(0.06, mNuoc, [0, 0, 0]); gLanh.add(d); lanh.push(d); }
  gNgung.add(U.tube([XT, 1.45, 0], [XT, 0.5, 0], 0.2, mKim)); var be = new T.Mesh(new T.CylinderGeometry(0.9, 0.9, 0.55, 32, 1, true), mo(0x90CAF9, 0.4)); be.position.set(XT, 0.55, 0); gNgung.add(be);
  var roi = []; for (k = 0; k < 14; k++) { var d2 = U.sphere(0.1, mNuoc, [0, 0, 0]); gNgung.add(d2); roi.push(d2); }
  gBom.add(U.tube([XT + 1.2, 4.2, 0], [XB - 0.6, 4.2, 0], 0.16, mo(0xE0F7FA, 0.35))); gBom.add(U.box(1.4, 1.3, 1.2, can(0x1976D2), [XB, 4.2, 0])); var quat = new T.Group(); for (i = 0; i < 3; i++) { var g2 = new T.Group(); g2.add(U.box(0.12, 0.48, 0.05, mKim, [0, 0.23, 0])); g2.rotation.z = i * Math.PI * 2 / 3; quat.add(g2); } quat.position.set(XB, 4.2, 0.65); gBom.add(quat);
  var hoi = []; for (k = 0; k < 46; k++) { var h = U.sphere(0.15, mHoi.clone(), [0, 0, 0]); gOng.add(h); hoi.push(h); }
  var khi = []; for (k = 0; k < 8; k++) { var q = U.sphere(0.08, mKhi, [0, 0, 0]); gBom.add(q); khi.push(q); }
  tt.add(U.box(13.5, 0.1, 4.6, can(0x1E262E), [0.3, 0.15, 0]));
  function capNhat(tg) {
    var duong = [[XN, 3.0], [XN, 5.7], [XT - 1.2, 5.0], [XT, 4.0], [XT, 2.4]];
    hoi.forEach(function (h, k) { var u = (tg * 0.12 + k / 46) % 1, n = duong.length - 1, j = Math.min(n - 1, Math.floor(u * n)), f = u * n - j, p = duong[j], r = duong[j + 1]; h.position.set(p[0] + (r[0] - p[0]) * f + Math.sin(k * 2.4) * (u > 0.6 ? 0.55 : 0.12), p[1] + (r[1] - p[1]) * f, Math.cos(k * 3.1) * (u > 0.6 ? 0.55 : 0.12)); h.scale.setScalar(u > 0.7 ? Math.max(0.15, 1 - (u - 0.7) * 3) : 1); });
    lanh.forEach(function (d, k) { var u = (tg * 0.8 + k / 60) % 1, a = k * 2.399963, r = 1.0 * u * ((k * 0.618) % 1); d.position.set(XT + Math.cos(a) * r, 5.1 - u * 3.4, Math.sin(a) * r); });
    roi.forEach(function (d, k) { var u = (tg * 0.7 + k / 14) % 1; d.position.set(XT + Math.sin(k) * 0.08, 1.45 - u * 0.9, Math.cos(k) * 0.08); });
    khi.forEach(function (q, k) { var u = (tg * 0.35 + k / 8) % 1; q.position.set(XT + 0.7 + u * (XB - XT - 1.3), 4.2 + Math.sin(k) * 0.06, 0); });
    quat.rotation.z = -tg * 6;
  }
  capNhat(0);
  return {
    ten: 'Tháp ngưng tụ và bơm chân không', camera: { pos: [1.4, 7.0, 15.4], target: [0.3, 3.1, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'noi', ten: 'Nồi: nơi cô đặc dịch', obj: gNoi, neo: [XN - 1.8, 3.1, 0.8], tach: [-1.8, 0, 0], chucNang: 'Dịch được cô ở đây, không phải ở tháp.' },
      { so: 2, id: 'aohoi', ten: 'Áo hơi', obj: gAo, neo: [XN - 1.5, 1.0, 1.3], tach: [0, -0.8, 1.6], chucNang: 'Cấp nhiệt cho dịch.' },
      { so: 3, id: 'hoithu', ten: 'Hơi bốc ra', obj: gOng, neo: [-1.8, 5.8, 0.2], tach: [0, 1.6, 0], chucNang: 'Đi sang tháp ngưng tụ.' },
      { so: 4, id: 'thap', ten: 'Tháp ngưng tụ (17)', obj: gThap, neo: [XT - 1.2, 2.4, 0.8], tach: [0, 0, 2.8], chucNang: 'Chỉ ngưng hơi, không đun dịch.' },
      { so: 5, id: 'nuoclanh', ten: 'Nước làm lạnh (kiểu minh họa)', obj: gLanh, neo: [XT + 2.1, 5.6, 0.2], tach: [1.0, 1.4, 0], chucNang: 'Một cách làm hơi ngưng.' },
      { so: 6, id: 'nuocngung', ten: 'Nước ra khỏi tháp', obj: gNgung, neo: [XT + 0.9, 0.7, 0.6], tach: [0, -0.5, 2.0], chucNang: 'Hơi đã thành lỏng.' },
      { so: 7, id: 'bom', ten: 'Bơm chân không (19)', obj: gBom, neo: [XB + 0.8, 4.8, 0.4], tach: [1.8, 0, 0], chucNang: 'Giữ chân không trong hệ.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#E1F5FE', 'Hơi'], ['#29B6F6', 'Nước']],
    buoc: [
      { ten: 'Dịch cô đặc trong nồi có áo hơi', pha: [], bp: 'noi' },
      { ten: 'Tháp ngưng tụ chỉ ngưng hơi bốc ra', pha: [], bp: 'thap' },
      { ten: 'Bơm chân không giữ chân không', pha: [], bp: 'bom' },
    ],
  };
};
