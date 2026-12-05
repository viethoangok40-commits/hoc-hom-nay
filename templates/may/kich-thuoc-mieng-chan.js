/* Mô hình: KÍCH THƯỚC, THỜI GIAN VÀ NHIỆT ĐỘ TRONG CHẾ ĐỘ CHẦN – bài CNTP-Ngay09, Cảnh 1.2.
   NGUỒN BÀI: sáu yếu tố: thời gian, nhiệt độ, bản chất nguyên liệu, kích thước, phương pháp chần và làm nguội, tỉ lệ nguyên liệu : dung dịch. Giáo trình (qua bài): kích thước nhỏ thì nóng nhanh nhưng
   mất chất tan nhiều; tăng nhiệt độ hoặc thời gian thì vô hoạt enzyme tốt hơn nhưng quá mức thì tổn thất.
   Cách vẽ của album (không phải số đo): hai nồi cùng nước nóng; nồi trái một khối lớn, nồi phải tám miếng nhỏ cùng tổng thể tích; tâm miếng đổi màu khi nóng đến; chấm vàng là chất tan đi ra nước. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['kich-thuoc-mieng-chan'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mTan = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.7 }), mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 });
  var i, k, XL = -3.2, XN = 3.2, CY = 2.4;
  var gTo = new T.Group(), gNho = new T.Group(), gNuoc = new T.Group(), gTan = new T.Group(), gTam = new T.Group(), tt = new T.Group();
  [XL, XN].forEach(function (x) {
    var n = new T.Mesh(new T.CylinderGeometry(2.4, 2.3, 3.4, 48, 1, true), mo(0xCFE8F5, 0.1)); n.position.set(x, 2.2, 0); tt.add(n);
    var d = new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 0.16, 48), mKim); d.position.set(x, 0.45, 0); tt.add(d);
    var nc = new T.Mesh(new T.CylinderGeometry(2.32, 2.24, 2.9, 48), mo(0xFF8A65, 0.09)); nc.position.set(x, 1.98, 0); gNuoc.add(nc);
  });
  var matTo = can(0x66BB6A, { transparent: true, opacity: 0.55, depthWrite: false }), matNho = can(0x66BB6A, { transparent: true, opacity: 0.55, depthWrite: false });
  gTo.add(U.box(1.8, 1.8, 1.8, matTo, [XL, CY, 0]));
  var nho = []; for (i = 0; i < 8; i++) { var p = [XN + (i % 2 ? 0.75 : -0.75), CY + (Math.floor(i / 2) % 2 ? 0.7 : -0.7), i < 4 ? 0.75 : -0.75]; gNho.add(U.box(0.9, 0.9, 0.9, matNho, p)); nho.push(p); }
  var tamTo = U.sphere(0.36, can(0x2E7D32), [XL, CY, 0]); gTam.add(tamTo);
  var tamNho = nho.map(function (p) { var s = U.sphere(0.2, can(0x2E7D32), p); gTam.add(s); return s; });
  var tanTo = [], tanNho = [];
  function huong(k, n) { var y = 1 - 2 * (k + 0.5) / n, r = Math.sqrt(1 - y * y), a = k * 2.399963; return [Math.cos(a) * r, y, Math.sin(a) * r]; }
  for (k = 0; k < 24; k++) { var s = U.sphere(0.085, mTan, [0, 0, 0]); gTan.add(s); tanTo.push({ s: s, d: huong(k, 24), c: [XL, CY, 0], f: (k * 0.618) % 1 }); }
  for (k = 0; k < 56; k++) { var s2 = U.sphere(0.085, mTan, [0, 0, 0]); gTan.add(s2); tanNho.push({ s: s2, d: huong(k % 7, 7), c: nho[k % 8], f: (k * 0.618) % 1 }); }
  tt.add(U.box(13, 0.1, 5.4, can(0x1E262E), [0, 0.3, 0]));
  var xanh = new T.Color(0x2E7D32), do_ = new T.Color(0xE64A19);
  function capNhat(tg, e, val) {
    var nd = (val ? val.nhiet : 50) / 100, u = (tg % 14) / 14, t = sm(u / 0.85) * (1 - sm((u - 0.94) / 0.06));
    var toc = 0.6 + 0.9 * nd;
    var nongTo = sm((t * toc - 0.45) / 0.5), nongNho = sm((t * toc - 0.08) / 0.3);
    tamTo.material.color.copy(xanh).lerp(do_, nongTo); tamTo.material.emissive.setHex(0xFF3D00); tamTo.material.emissiveIntensity = 0.6 * nongTo;
    tamNho.forEach(function (s) { s.material.color.copy(xanh).lerp(do_, nongNho); s.material.emissive.setHex(0xFF3D00); s.material.emissiveIntensity = 0.6 * nongNho; });
    [[tanTo, 0.45, 0.9], [tanNho, 1.0, 0.45]].forEach(function (c) { c[0].forEach(function (o) { var ra = o.f < t * c[1] * toc; var r = ra ? c[2] + 0.15 + 0.9 * Math.min(1, (t * c[1] * toc - o.f) * 2) : c[2] * 0.65; o.s.position.set(o.c[0] + o.d[0] * r, o.c[1] + o.d[1] * r * 0.9, o.c[2] + o.d[2] * r); }); });
  }
  capNhat(0, 0, { nhiet: 50 });
  return {
    ten: 'Kích thước miếng khi chần', camera: { pos: [0.8, 6.6, 14.2], target: [0, 2.3, 0] }, khoangCachMax: 21,
    dieuKhien: [{ id: 'nhiet', nhan: 'Nhiệt độ nước chần', min: 0, max: 100, buoc: 1, mac: 50, don: '', chu: function (v) { return v < 34 ? 'thấp hơn' : v < 67 ? 'vừa' : 'cao hơn: nóng và thất thoát nhanh'; } }],
    boPhan: [
      { so: 1, id: 'to', ten: 'Miếng lớn', obj: gTo, neo: [XL - 0.9, CY + 1.1, 0.9], tach: [-1.8, 0.6, 0], chucNang: 'Tâm nóng chậm, chất tan ra ít hơn.' },
      { so: 2, id: 'nho', ten: 'Miếng nhỏ (cùng tổng lượng)', obj: gNho, neo: [XN + 1.2, CY + 1.3, 0.8], tach: [1.8, 0.6, 0], chucNang: 'Nóng nhanh nhưng mất chất tan nhiều.' },
      { so: 3, id: 'tam', ten: 'Tâm miếng', obj: gTam, neo: [XL + 0.4, CY, 1.0], tach: [0, 0, 2.6], chucNang: 'Đổi màu khi nhiệt tới tâm.' },
      { so: 4, id: 'tan', ten: 'Chất tan thất thoát', obj: gTan, neo: [XN - 1.4, CY - 1.4, 1.0], tach: [0, -0.4, 2.2], chucNang: 'Đi ra nước chần.' },
      { so: 5, id: 'nuoc', ten: 'Nước chần', obj: gNuoc, neo: [XL - 2.3, 3.2, 0.6], tach: [0, 1.8, -0.6], chucNang: 'Nhiệt độ, phương pháp và tỉ lệ với nguyên liệu đều ảnh hưởng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#E64A19', 'Đã nóng'], ['#FFEB3B', 'Chất tan']],
    buoc: [
      { ten: 'Sáu yếu tố cùng quyết định chế độ chần', pha: [], bp: 'nuoc' },
      { ten: 'Miếng nhỏ nóng nhanh hơn miếng lớn', pha: [], bp: 'tam' },
      { ten: 'Miếng nhỏ mất chất tan nhiều hơn', pha: [], bp: 'tan' },
    ],
  };
};
