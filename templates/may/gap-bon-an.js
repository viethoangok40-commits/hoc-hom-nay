/* Mô hình: GAP – BỐN CHỮ AN TỪ NGOÀI ĐỒNG ĐẾN KHI SỬ DỤNG – bài CNTP-Ngay04, Cảnh 3.2.
   NGUỒN BÀI (slide): bốn chữ AN: an toàn thực phẩm (không tác nhân sinh học, hóa học); an toàn người sản xuất; an toàn môi trường, hệ sinh thái; an toàn pháp lý, minh bạch nguồn gốc (truy xuất).
   GAP kiểm soát chọn địa điểm, đất, phân bón, nước, phòng trừ sâu bệnh, thu hái, đóng gói, tồn trữ, vận chuyển.
   Cách vẽ của album: một nông trại thu nhỏ; thùng sản phẩm đi từ luống rau đến xe chở; thẻ truy xuất gắn trên thùng. Không phải bố trí theo tiêu chuẩn. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['gap-bon-an'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.65 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mLa = can(0x66BB6A), mDat = can(0x6D4C41), mNuoc = can(0x29B6F6, { emissive: 0x0277BD, emissiveIntensity: 0.35 }), mKim = can(0x90A4AE, { metalness: 0.7, roughness: 0.3 });
  var i, k;
  var gTP = new T.Group(), gNguoi = new T.Group(), gMT = new T.Group(), gTX = new T.Group(), tt = new T.Group();
  tt.add(U.box(14, 0.3, 8, can(0x33691E), [0, 0.15, 0]));
  /* luống rau */
  for (i = 0; i < 4; i++) { gTP.add(U.box(5.0, 0.3, 0.75, mDat, [-2.6, 0.45, -2.4 + i * 1.2])); for (k = 0; k < 8; k++) { var r = U.sphere(0.27, mLa, [-4.8 + k * 0.62, 0.8, -2.4 + i * 1.2]); r.scale.y = 0.75; gTP.add(r); } }
  /* người mang bảo hộ đang tưới */
  function nguoi(x, z) { var n = new T.Group(); var th = new T.Mesh(new T.CylinderGeometry(0.25, 0.36, 1.1, 18), can(0xECEFF1)); th.position.y = 0.95; n.add(th); n.add(U.sphere(0.27, can(0xFFCC80), [0, 1.75, 0])); var non = new T.Mesh(new T.ConeGeometry(0.46, 0.28, 24), can(0xFFE082)); non.position.y = 2.05; n.add(non); n.add(U.box(0.34, 0.14, 0.12, can(0x4FC3F7), [0, 1.68, 0.25])); [-0.34, 0.34].forEach(function (dx) { n.add(U.sphere(0.12, can(0x1565C0), [dx, 0.9, 0.18])); }); [-0.13, 0.13].forEach(function (dx) { n.add(U.box(0.18, 0.42, 0.26, can(0x37474F), [dx, 0.2, 0.03])); }); n.position.set(x, 0.3, z); gNguoi.add(n); return n; }
  nguoi(0.5, 1.4);
  /* nguồn nước, hàng cây vùng đệm, thùng thu bao bì */
  var ao = new T.Mesh(new T.CylinderGeometry(1.35, 1.35, 0.14, 40), mNuoc); ao.position.set(2.4, 0.37, -2.4); gMT.add(ao);
  for (i = 0; i < 5; i++) { gMT.add(U.tube([-6.4, 0.3, -3.0 + i * 1.5], [-6.4, 1.4, -3.0 + i * 1.5], 0.13, mDat)); var c = new T.Mesh(new T.ConeGeometry(0.55, 1.3, 16), can(0x2E7D32)); c.position.set(-6.4, 1.9, -3.0 + i * 1.5); gMT.add(c); }
  gMT.add(U.box(0.8, 0.8, 0.8, can(0xFB8C00), [0.6, 0.7, -2.6]));
  var giot = []; for (k = 0; k < 14; k++) { var d = U.sphere(0.075, mNuoc, [0, 0, 0]); gMT.add(d); giot.push(d); }
  /* xe chở và thùng có thẻ */
  gTX.add(U.box(2.6, 1.5, 1.8, mo(0xECEFF1, 0.55), [4.8, 1.55, 1.8])); gTX.add(U.box(1.0, 1.1, 1.8, can(0x1565C0), [6.65, 1.35, 1.8]));
  [[4.0, 2.65], [5.6, 2.65], [6.65, 2.65], [4.0, 0.95], [5.6, 0.95], [6.65, 0.95]].forEach(function (p) { var w = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.25, 20), can(0x212121)); w.rotation.x = Math.PI / 2; w.position.set(p[0], 0.62, p[1]); gTX.add(w); });
  var thung = new T.Group(); gTX.add(thung); thung.add(U.box(0.75, 0.55, 0.6, can(0xA1887F), [0, 0, 0])); for (i = 0; i < 4; i++) thung.add(U.sphere(0.16, mLa, [-0.22 + i * 0.15, 0.34, (i % 2) * 0.16 - 0.08]));
  var the = new T.Group(); the.add(U.box(0.34, 0.34, 0.03, can(0xFFFFFF), [0, 0, 0.32])); for (i = 0; i < 9; i++) if (i % 2 === 0) the.add(U.box(0.08, 0.08, 0.03, can(0x111111), [(i % 3 - 1) * 0.09, (Math.floor(i / 3) - 1) * 0.09, 0.345])); thung.add(the);
  function capNhat(tg) {
    var u = (tg * 0.09) % 1; thung.position.set(0.4 + u * 4.4, 0.65 + (u > 0.8 ? (u - 0.8) * 5 : 0), 1.8 + (u > 0.8 ? 0 : 0.7));
    giot.forEach(function (g, k) { var v = (tg * 0.8 + k / 14) % 1; g.position.set(0.15 - v * 1.5, 1.35 + Math.sin(v * Math.PI) * 0.5 - v * 0.5, 1.4 - v * 0.8 + (k % 3) * 0.1); });
  }
  capNhat(0);
  return {
    ten: 'GAP: bốn chữ AN', camera: { pos: [2.6, 9.4, 13.6], target: [0, 1.2, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'thucpham', ten: 'An toàn thực phẩm', obj: gTP, neo: [-3.0, 1.2, 1.4], tach: [0, 1.6, 0], chucNang: 'Không chứa tác nhân sinh học và hóa học gây hại.' },
      { so: 2, id: 'nguoisx', ten: 'An toàn người sản xuất', obj: gNguoi, neo: [0.5, 2.6, 1.4], tach: [0, 1.8, 0.8], chucNang: 'Bảo vệ người lao động trên đồng.' },
      { so: 3, id: 'moitruong', ten: 'An toàn môi trường, hệ sinh thái', obj: gMT, neo: [-6.4, 2.7, 0], tach: [-1.6, 0.6, 0], chucNang: 'Giữ đất, nước và hệ sinh thái để phát triển bền vững.' },
      { so: 4, id: 'phaply', ten: 'Pháp lý, truy xuất nguồn gốc', obj: gTX, neo: [5.4, 2.6, 2.4], tach: [1.6, 0.4, 0], chucNang: 'Minh bạch nguồn gốc của sản phẩm.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Rau'], ['#29B6F6', 'Nước']],
    buoc: [
      { ten: 'An toàn cho thực phẩm', pha: [], bp: 'thucpham' },
      { ten: 'An toàn cho người sản xuất', pha: [], bp: 'nguoisx' },
      { ten: 'An toàn môi trường và hệ sinh thái', pha: [], bp: 'moitruong' },
      { ten: 'An toàn pháp lý, truy xuất được nguồn gốc', pha: [], bp: 'phaply' },
    ],
  };
};
