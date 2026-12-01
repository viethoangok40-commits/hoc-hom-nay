/* Mô hình: THIẾT BỊ TRAO ĐỔI NHIỆT BẢN MỎNG – bài CNTP-Ngay05, Cảnh 4.4.
   NGUỒN BÀI (khẳng định của bài, LVVM tr.240–250): thiết bị bản mỏng dùng cho thực phẩm lỏng ngoài bao bì, kết hợp rót vô trùng vào bao bì vô trùng; bề mặt bản có khe lồi lõm để tăng hệ số truyền nhiệt.
   NGUỒN NGOÀI (đã tra, trang kỹ thuật Alfa Laval "How gasketed plate heat exchangers work"): gioăng dẫn hai lưu chất vào các khe xen kẽ; gân lượn sóng giữ khoảng cách bản và tăng xoáy; thường cho chảy ngược chiều.
   Cách vẽ của album (không phải số đo): sáu bản kéo rời ra cho dễ thấy (máy thật ép sát), năm khe, gân hình chữ V, màu và tốc độ dòng; chỉ vẽ đoạn gia nhiệt, không vẽ đoạn giữ nhiệt, hồi nhiệt, làm nguội. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thiet-bi-ban-mong'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, i, k, j;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mBan = can(0xC3CCD4, { metalness: 0.75, roughness: 0.3 }), mGan = can(0xE6ECF1, { metalness: 0.8, roughness: 0.22 }), mGioang = can(0x37474F, { roughness: 0.8 });
  var mNong = can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 }), mSP = can(0xFFE082, { emissive: 0xFFB300, emissiveIntensity: 0.25 }), mNhiet = can(0xFF9100, { emissive: 0xFF6D00, emissiveIntensity: 0.9 });
  var ban = new T.Group(), gio = new T.Group(), sp = new T.Group(), nong = new T.Group(), nhiet = new T.Group(), khung = new T.Group(), tt = new T.Group();
  var N = 6, DX = 1.5, W = 2.5, H = 3.6, YC = 2.35;
  function xBan(i) { return (i - (N - 1) / 2) * DX; }
  for (i = 0; i < N; i++) {
    var x = xBan(i);
    ban.add(U.box(0.07, H, W, mBan, [x, YC, 0]));
    // gân chữ V (đổi chiều xen kẽ giữa hai bản liền nhau)
    var d = i % 2 ? -1 : 1;
    for (k = 0; k < 8; k++) { var y = YC - 1.2 + k * 0.33; [-1, 1].forEach(function (mat) { ban.add(U.tube([x + mat * 0.055, y, -0.95], [x + mat * 0.055, y + d * 0.32, 0], 0.045, mGan)); ban.add(U.tube([x + mat * 0.055, y + d * 0.32, 0], [x + mat * 0.055, y, 0.95], 0.045, mGan)); }); }
    // gioăng viền và bốn lỗ góc
    [[0, H / 2 - 0.07, 0, 0.14, 0.09, W - 0.05], [0, -H / 2 + 0.07, 0, 0.14, 0.09, W - 0.05], [0, 0, W / 2 - 0.07, 0.14, H - 0.05, 0.09], [0, 0, -W / 2 + 0.07, 0.14, H - 0.05, 0.09]].forEach(function (v) { gio.add(U.box(v[3], v[4], v[5], mGioang, [x + v[0], YC + v[1], v[2]])); });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (c) { var t = U.torus(0.2, 0.055, mGioang, [x, YC + c[0] * (H / 2 - 0.35), c[1] * (W / 2 - 0.38)], 'x'); gio.add(t); });
  }
  // dòng trong năm khe: khe lẻ là sản phẩm đi lên, khe chẵn là môi chất nóng đi xuống
  var giot = [];
  for (j = 0; j < N - 1; j++) {
    var xk = (xBan(j) + xBan(j + 1)) / 2, laSP = j % 2 === 0;
    var tam = U.box(0.34, H - 0.5, W - 0.5, mo(laSP ? 0xFFD54F : 0xEF5350, 0.13), [xk, YC, 0]); tam.castShadow = false; (laSP ? sp : nong).add(tam);
    for (k = 0; k < 12; k++) {
      var g = new T.Group(), than = new T.Mesh(new T.ConeGeometry(0.12, 0.3, 14), laSP ? mSP : mNong); if (!laSP) than.rotation.x = Math.PI; g.add(than);
      (laSP ? sp : nong).add(g); giot.push({ o: g, x: xk, z: -0.72 + (k % 3) * 0.72, ph: (Math.floor(k / 3) / 4) + (k % 3) * 0.07 + j * 0.11, len: laSP });
    }
  }
  // mũi tên nhiệt đi qua thành bản, từ khe nóng sang khe sản phẩm
  var muiTen = [];
  for (j = 0; j < N - 1; j++) {
    if (j % 2 === 0) continue; var xk2 = (xBan(j) + xBan(j + 1)) / 2;
    [-1, 1].forEach(function (s) {
      for (k = 0; k < 3; k++) {
        var g = new T.Group(), than = U.tube([0, 0, 0], [s * 0.3, 0, 0], 0.045, mNhiet), dau = new T.Mesh(new T.ConeGeometry(0.11, 0.22, 12), mNhiet); dau.rotation.z = -s * Math.PI / 2; dau.position.x = s * 0.4; g.add(than); g.add(dau); nhiet.add(g);
        muiTen.push({ o: g, x: xk2, s: s, y: YC - 0.9 + k * 0.9, z: 1.02, ph: k * 0.23 + j * 0.1 });
      }
    });
  }
  // thanh đỡ và hai tấm ép đầu
  [YC + H / 2 + 0.16, YC - H / 2 - 0.16].forEach(function (y) { khung.add(U.tube([xBan(0) - 1.3, y, 0], [xBan(N - 1) + 1.3, y, 0], 0.09, can(0x546E7A, { metalness: 0.7 }))); });
  [xBan(0) - 1.3, xBan(N - 1) + 1.3].forEach(function (x) { khung.add(U.box(0.24, H + 0.55, 0.5, can(0x1565C0, { metalness: 0.4 }), [x, YC, -1.2])); khung.add(U.box(0.24, 0.22, 1.3, can(0x1565C0, { metalness: 0.4 }), [x, YC + H / 2 + 0.17, -0.6])); khung.add(U.box(0.24, 0.22, 1.3, can(0x1565C0, { metalness: 0.4 }), [x, YC - H / 2 - 0.17, -0.6])); khung.add(U.box(0.7, 0.14, 1.4, can(0x0D47A1), [x, 0.22, -0.8])); });
  tt.add(U.box(11.6, 0.08, 4.4, can(0x1E262E), [0, 0.1, -0.2]));
  function capNhat(tg) {
    var i;
    for (i = 0; i < giot.length; i++) { var q = giot[i], u = (q.ph + tg * 0.17) % 1; q.o.position.set(q.x, q.len ? YC - 1.45 + 2.9 * u : YC + 1.45 - 2.9 * u, q.z + Math.sin(u * 14 + i) * 0.1); }
    for (i = 0; i < muiTen.length; i++) { var m = muiTen[i], v = (m.ph + tg * 0.55) % 1; m.o.position.set(m.x + m.s * (0.28 + 0.42 * v), m.y, m.z); m.o.scale.setScalar(Math.max(0.01, Math.sin(Math.PI * v))); }
  }
  capNhat(3);
  return {
    ten: 'Thiết bị trao đổi nhiệt dạng bản mỏng', camera: { pos: [8.2, 5.8, 11.6], target: [0, 2.2, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'ban', ten: 'Bản mỏng có khe lồi lõm', obj: ban, neo: [xBan(0), YC + H / 2, 0.9], tach: [0, 0, -1.4], chucNang: 'Khe lồi lõm làm tăng hệ số truyền nhiệt.' },
      { so: 2, id: 'gioang', ten: 'Gioăng', obj: gio, neo: [xBan(5), YC + 0.2, W / 2], tach: [0, 0, 1.8], chucNang: 'Làm kín khe và dẫn hai dòng vào các khe xen kẽ.' },
      { so: 3, id: 'sanpham', ten: 'Thực phẩm lỏng', obj: sp, neo: [(xBan(0) + xBan(1)) / 2, YC - 1.35, 1.0], tach: [-1.6, 0, 1.0], chucNang: 'Xử lý ngoài bao bì rồi rót vô trùng.' },
      { so: 4, id: 'moichat', ten: 'Môi chất gia nhiệt', obj: nong, neo: [(xBan(3) + xBan(4)) / 2, YC + 1.45, 1.0], tach: [1.6, 0.6, 0], chucNang: 'Cấp nhiệt qua thành bản.' },
      { so: 5, id: 'nhiet', ten: 'Nhiệt đi qua thành bản', obj: nhiet, neo: [xBan(2), YC - 0.9, 1.15], tach: [0, -0.9, 1.6], chucNang: 'Từ phía nóng sang sản phẩm.' },
      { so: 6, id: 'khung', ten: 'Khung ép', obj: khung, neo: [xBan(N - 1) + 1.3, 0.6, -0.8], tach: [1.8, 0, -0.8], chucNang: 'Giữ chồng bản.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFE082', 'Thực phẩm lỏng (đi lên)'], ['#E53935', 'Môi chất nóng (đi xuống)'], ['#FF9100', 'Nhiệt truyền qua bản']],
    buoc: [
      { ten: 'Nhiều bản mỏng có khe lồi lõm xếp song song, viền gioăng', pha: [], bp: 'ban' },
      { ten: 'Thực phẩm lỏng và môi chất nóng đi trong các khe xen kẽ', pha: [], bp: 'sanpham' },
      { ten: 'Nhiệt qua thành bản sang thực phẩm; hai dòng không trộn nhau', pha: [], bp: 'nhiet' },
    ],
  };
};
