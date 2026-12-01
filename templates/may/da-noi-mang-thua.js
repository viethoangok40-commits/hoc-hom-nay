/* Mô hình: ĐÁ NỔI VÌ MẠNG LIÊN KẾT HYDRO CÓ NHIỀU KHOẢNG TRỐNG – bài D006, Cảnh 4.2.
   NGUỒN BÀI (OpenStax Biology 2e, mục 2.2, Hình 2.14; Kuna): khi đông, liên kết hydro giữ phân tử trong mạng có vòng lục giác và nhiều khoảng trống nên đá kém đặc hơn nước lỏng; thể tích tăng khoảng 9%
   (chỉ một nguồn, bài ghi cần kiểm tra lại).
   Cách vẽ của album: hai ô CÙNG THỂ TÍCH, ô đá có 22 phân tử, ô nước lỏng có 24 phân tử (24/22 ≈ 1,09, đúng với con số 9%); mỗi phân tử vẽ gọn bằng cầu oxy. Mạng đá vẽ rút gọn thành hai lớp vòng
   lục giác, không phải cấu trúc tinh thể đầy đủ. Cốc có khối đá nổi là minh họa. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['da-noi-mang-thua'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.42 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mO = can(0xE53935), mH = can(0xF5F5F5), mLK = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.7 });
  var gDa = new T.Group(), gLong = new T.Group(), gCoc = new T.Group(), gO = new T.Group(), tt = new T.Group();
  var Y = 2.5, W = 3.4, H = 3.0, D = 2.2, XD = -3.9, XL = 0.1, i, j, k;
  function khung(g, x, mau) { var a = [[-1, -1], [-1, 1], [1, -1], [1, 1]]; a.forEach(function (p) { g.add(U.tube([x - W / 2, Y + p[0] * H / 2, p[1] * D / 2], [x + W / 2, Y + p[0] * H / 2, p[1] * D / 2], 0.035, can(mau))); g.add(U.tube([x + p[0] * W / 2, Y - H / 2, p[1] * D / 2], [x + p[0] * W / 2, Y + H / 2, p[1] * D / 2], 0.035, can(mau))); g.add(U.tube([x + p[0] * W / 2, Y + p[1] * H / 2, -D / 2], [x + p[0] * W / 2, Y + p[1] * H / 2, D / 2], 0.035, can(mau))); }); }
  function phanTu() { var m = new T.Group(); m.add(U.sphere(0.2, mO, [0, 0, 0])); m.add(U.sphere(0.11, mH, [0.2, 0.13, 0])); m.add(U.sphere(0.11, mH, [-0.2, 0.13, 0])); return m; }
  khung(gDa, XD, 0x81D4FA); khung(gLong, XL, 0x4FC3F7);
  /* mạng đá: hai lớp vòng lục giác gợn sóng, 11 phân tử mỗi lớp */
  var R = 0.82, luoi = [[-1.5, -0.5], [-1.5, 0.5], [-0.75, -1], [-0.75, 0], [-0.75, 1], [0, -0.5], [0, 0.5], [0.75, -1], [0.75, 0], [0.75, 1], [1.5, -0.5]];
  var da = [];
  [-0.62, 0.62].forEach(function (z, l) {
    var P = luoi.map(function (p, n) { return [XD + p[0] * 0.86, Y + p[1] * 1.12 + (n % 2 ? 0.12 : -0.12), z]; });
    P.forEach(function (p) { var m = phanTu(); m.position.set(p[0], p[1], p[2]); gDa.add(m); da.push({ m: m, p: p }); });
    for (i = 0; i < P.length; i++) for (j = i + 1; j < P.length; j++) { var dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1]; if (Math.sqrt(dx * dx + dy * dy) < 0.95) gDa.add(U.tube(P[i], P[j], 0.035, mLK)); }
    if (l === 1) [[2, 0], [6, 0], [9, 0]].forEach(function (c) { gDa.add(U.tube(P[c[0]], [P[c[0]][0], P[c[0]][1], -0.62], 0.035, mLK)); });
  });
  /* khoảng trống: đánh dấu tâm vòng lục giác */
  [[-0.4, 0], [0.4, -0.55], [0.4, 0.55]].forEach(function (p) { gO.add(U.sphere(0.3, mo(0x00E5FF, 0.3), [XD + p[0] * 0.95, Y + p[1] * 1.05, 0])); });
  var long = [];
  for (i = 0; i < 24; i++) { var m = phanTu(); gLong.add(m); long.push({ m: m, p: [XL - W / 2 + 0.42 + (i % 4) * 0.85, Y - H / 2 + 0.45 + (Math.floor(i / 4) % 3) * 1.03, -0.6 + Math.floor(i / 12) * 1.2] }); }
  var noi = []; for (k = 0; k < 14; k++) { var s = new T.Mesh(new T.CylinderGeometry(0.028, 0.028, 1, 8), mLK); gLong.add(s); noi.push(s); }
  /* cốc nước có khối đá nổi */
  var XC = 4.5, coc = new T.Mesh(new T.CylinderGeometry(1.35, 1.15, 3.1, 48, 1, true), mo(0xCFE8F5, 0.14)); coc.position.set(XC, 2.25, 0); gCoc.add(coc);
  var nc = new T.Mesh(new T.CylinderGeometry(1.24, 1.12, 2.2, 48), mo(0x2A8FC0, 0.3)); nc.position.set(XC, 1.82, 0); gCoc.add(nc);
  var cuc = U.box(1.15, 1.0, 1.0, can(0xD6F3FF, { transparent: true, opacity: 0.78, roughness: 0.15 }), [XC, 2.95, 0]); gCoc.add(cuc);
  tt.add(U.box(13.5, 0.08, 5, can(0x1E262E), [0.1, 0.55, 0]));
  var UP = new T.Vector3(0, 1, 0), a3 = new T.Vector3(), b3 = new T.Vector3(), d3 = new T.Vector3();
  function capNhat(tg) {
    da.forEach(function (o, n) { o.m.position.set(o.p[0] + Math.sin(tg * 3 + n) * 0.025, o.p[1] + Math.cos(tg * 2.6 + n * 2) * 0.025, o.p[2]); });
    long.forEach(function (o, n) { o.m.position.set(o.p[0] + Math.sin(tg * 1.3 + n * 2.1) * 0.24, o.p[1] + Math.sin(tg * 1.7 + n * 1.3) * 0.22, o.p[2] + Math.cos(tg * 1.1 + n) * 0.2); o.m.rotation.z = Math.sin(tg * 0.9 + n) * 1.2; });
    var dung = 0;
    for (i = 0; i < 24 && dung < noi.length; i++) for (j = i + 1; j < 24 && dung < noi.length; j++) {
      a3.copy(long[i].m.position); b3.copy(long[j].m.position); d3.subVectors(b3, a3); var L = d3.length();
      if (L < 0.86) { var s = noi[dung++]; s.visible = true; s.position.copy(a3).addScaledVector(d3, 0.5); s.scale.set(1, L * 0.6, 1); s.quaternion.setFromUnitVectors(UP, d3.normalize()); }
    }
    for (k = dung; k < noi.length; k++) noi[k].visible = false;
    cuc.position.y = 2.92 + Math.sin(tg * 1.6) * 0.06; cuc.rotation.y = tg * 0.25;
  }
  capNhat(0);
  return {
    ten: 'Vì sao đá nổi', camera: { pos: [0.6, 4.6, 15.2], target: [0.3, 2.4, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'da', ten: 'Đá: 22 phân tử trong một ô', obj: gDa, neo: [XD - 1.2, Y + 1.85, 0.8], tach: [-1.4, 0, 0], chucNang: 'Liên kết hydro giữ phân tử trong mạng có vòng lục giác.' },
      { so: 2, id: 'trong', ten: 'Khoảng trống trong mạng', obj: gO, neo: [XD, Y - 1.85, 0.8], tach: [0, 0, 2.2], chucNang: 'Mạng có nhiều khoảng trống nên đá kém đặc hơn nước lỏng.' },
      { so: 3, id: 'long', ten: 'Nước lỏng: 24 phân tử cùng thể tích', obj: gLong, neo: [XL + 0.9, Y + 1.85, 0.8], tach: [0, 1.0, 0], chucNang: 'Liên kết hydro đứt rồi nối nên các phân tử xếp sát hơn.' },
      { so: 4, id: 'coc', ten: 'Khối đá nổi', obj: gCoc, neo: [XC + 0.5, 3.75, 0.8], tach: [1.4, 0, 0], chucNang: 'Đá kém đặc hơn nên nổi, không phải vì chứa không khí.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Liên kết hydro'], ['#00E5FF', 'Khoảng trống']],
    buoc: [
      { ten: 'Khi đông, liên kết hydro giữ phân tử trong mạng lục giác', pha: [], bp: 'da' },
      { ten: 'Mạng có nhiều khoảng trống: cùng thể tích, đá ít phân tử hơn', pha: [], bp: 'trong' },
      { ten: 'Đá kém đặc hơn nước lỏng nên nổi, không phải vì có không khí', pha: [], bp: 'coc' },
    ],
  };
};
