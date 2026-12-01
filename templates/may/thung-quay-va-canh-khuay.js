/* Mô hình: THÙNG QUAY CHO VẬT LIỆU RỜI, CÁNH KHUẤY CHO HAI CHẤT LỎNG – bài CNTP-Ngay05, Cảnh 5.1.
   NGUỒN BÀI (slide mục 4.1, ghi chú lớp 28/10): phối trộn là đảo trộn song song với phối chế; thùng quay (5 dạng) và trộn ribbon nằm ngang cho vật liệu rời; cánh khuấy mái chèo và turbine cho hai chất lỏng độ nhớt thấp.
   Cách vẽ của album (không phải số đo): thùng chọn dạng hai hình nón (một dạng thùng quay phổ biến; bài không liệt kê 5 dạng), cánh khuấy chọn mái chèo; hạt vuông hai màu, hai lớp chất lỏng, đường trộn và thời gian trộn là minh họa;
   mức đều trên hình không phải kết quả tính toán. Không vẽ ribbon và turbine. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thung-quay-va-canh-khuay'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, PI = U.PI, i, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mInox = can(0xB7C2CC, { metalness: 0.75, roughness: 0.3 }), mChan = can(0x37474F, { metalness: 0.5 });
  var thung = new T.Group(), hat = new T.Group(), binh = new T.Group(), canh = new T.Group(), long = new T.Group(), tt = new T.Group();
  var XT = -3.4, YT = 2.6, XB = 3.5;
  function sm(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  function frac(v) { return v - Math.floor(v); }
  // ---- thùng quay hai hình nón: trục quay nằm ngang theo phương nhìn
  var vo = new T.Group(); vo.position.set(XT, YT, 0); thung.add(vo);
  var RG = 1.65, RD = 0.55, LN = 1.15, LT = 0.7;
  function non(r1, r2, h, y) { var m = new T.Mesh(new T.CylinderGeometry(r1, r2, h, 40, 1, true), mo(0xCFE3F2, 0.17)); m.position.y = y; m.castShadow = false; vo.add(m); }
  non(RG, RG, LT, 0); non(RD, RG, LN, LT / 2 + LN / 2); non(RG, RD, LN, -LT / 2 - LN / 2);
  [[LT / 2, RG], [-LT / 2, RG], [LT / 2 + LN, RD], [-LT / 2 - LN, RD]].forEach(function (v) { var t = U.torus(v[1], 0.06, mInox, [0, v[0], 0], 'y'); vo.add(t); });
  [-1, 1].forEach(function (s) { var nap = new T.Mesh(new T.CylinderGeometry(RD, RD, 0.14, 32), mInox); nap.position.y = s * (LT / 2 + LN + 0.07); vo.add(nap); });
  for (k = 0; k < 8; k++) { var a = k * PI / 4, cx = Math.cos(a), cz = Math.sin(a); vo.add(U.tube([cx * RD, LT / 2 + LN, cz * RD], [cx * RG, LT / 2, cz * RG], 0.025, mInox)); vo.add(U.tube([cx * RG, LT / 2, cz * RG], [cx * RG, -LT / 2, cz * RG], 0.025, mInox)); vo.add(U.tube([cx * RG, -LT / 2, cz * RG], [cx * RD, -LT / 2 - LN, cz * RD], 0.025, mInox)); }
  [-1, 1].forEach(function (s) { thung.add(U.tube([XT, YT, s * (RG + 0.02)], [XT, YT, s * (RG + 0.55)], 0.16, mInox)); thung.add(U.box(0.3, YT, 0.3, mChan, [XT, YT / 2, s * (RG + 0.5)])); thung.add(U.box(1.4, 0.14, 0.6, mChan, [XT, 0.12, s * (RG + 0.5)])); });
  // hạt rời hai màu nằm thành lớp ở đáy thùng
  var mA = can(0xFFCA28, { roughness: 0.65 }), mB = can(0x7E57C2, { roughness: 0.65 }), ds = [], geo = new T.BoxGeometry(0.19, 0.19, 0.19), N = 190;
  for (i = 0; i < N; i++) { var q = { u: frac(i * 0.7548777), v: frac(i * 0.5698403), w: frac(i * 0.3247180 + 0.13), mau: 0 }; q.mau = q.u < 0.5 ? 0 : 1; var h = new T.Mesh(geo, q.mau ? mB : mA); h.castShadow = true; hat.add(h); ds.push(q); }
  // ---- thùng khuấy có cánh mái chèo
  var R = 1.65, H = 3.1, Y0 = 0.55;
  var than = new T.Mesh(new T.CylinderGeometry(R, R, H, 48, 1, true), mo(0xCFE3F2, 0.15)); than.position.set(XB, Y0 + H / 2, 0); than.castShadow = false; binh.add(than);
  [0, H].forEach(function (y) { binh.add(U.torus(R, 0.065, mInox, [XB, Y0 + y, 0], 'y')); });
  var day = new T.Mesh(new T.CylinderGeometry(R, R, 0.12, 48), mInox); day.position.set(XB, Y0, 0); binh.add(day);
  [0.8, 2.3, 3.9, 5.4].forEach(function (a) { binh.add(U.box(0.14, H, 0.14, mChan, [XB + Math.cos(a) * (R + 0.08), Y0 + H / 2 - 0.3, Math.sin(a) * (R + 0.08)])); });
  var truc = new T.Group(); truc.position.set(XB, 0, 0); canh.add(truc);
  truc.add(U.tube([0, Y0 + 0.45, 0], [0, Y0 + H + 0.9, 0], 0.09, mInox));
  [1, -1].forEach(function (s) { truc.add(U.box(1.05, 0.62, 0.09, mInox, [s * 0.62, Y0 + 0.8, 0])); });
  var dc = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.6, 24), can(0x1E88E5, { metalness: 0.4 })); dc.position.set(XB, Y0 + H + 1.15, 0); canh.add(dc);
  canh.add(U.box(2 * R + 0.3, 0.14, 0.28, mChan, [XB, Y0 + H + 0.78, 0]));
  // chất lỏng: hai lớp màu → một màu đều; dải xoắn theo dòng khuấy
  var C1 = new T.Color(0x26C6DA), C2 = new T.Color(0xEC407A), CM = C1.clone().lerp(C2, 0.5);
  function lop(y, c) { var m = new T.Mesh(new T.CylinderGeometry(R - 0.07, R - 0.07, 1.2, 48), mo(c, 0.42)); m.position.set(XB, y, 0); m.castShadow = false; long.add(m); return m; }
  var l1 = lop(Y0 + 0.66, 0x26C6DA), l2 = lop(Y0 + 1.87, 0xEC407A);
  var dai = [];
  for (k = 0; k < 4; k++) {
    var pts = []; for (i = 0; i <= 40; i++) { var t = i / 40, g = t * PI * 1.7 + k * PI / 2, r = 0.45 + 0.85 * Math.sin(PI * (0.12 + 0.76 * t)); pts.push(new T.Vector3(Math.cos(g) * r, Y0 + 0.25 + (k % 2 ? 1 - t : t) * 2.0, Math.sin(g) * r)); }
    var m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 90, 0.075, 8, false), can(k % 2 ? 0xEC407A : 0x26C6DA, { emissive: k % 2 ? 0x880E4F : 0x006064, emissiveIntensity: 0.6, transparent: true }));
    var w = new T.Group(); w.position.x = XB; w.add(m); long.add(w); dai.push({ w: w, m: m });
  }
  tt.add(U.box(12.4, 0.08, 5.0, can(0x1E262E), [0, 0.02, 0]));
  var DAI = 5.0, TONG = DAI * 3 + 2, buocHt = 0;
  var gocT = 0, gocK = 0, truoc = 0, vec = new T.Vector3();
  function capNhat(tg) {
    var t = tg % TONG, b = Math.min(2, Math.floor(t / DAI)); buocHt = b;
    var tronR = sm((t - DAI) / (DAI * 0.85)), tronL = sm((t - DAI * 2) / (DAI * 0.85));
    var quayR = Math.max(0, t - DAI), quayL = Math.max(0, t - DAI * 2);
    var goc = quayR * 1.9; vo.rotation.z = -goc; truc.rotation.y = quayL * 4.2;
    var chay = t > DAI ? tg : 0;
    for (var i = 0; i < N; i++) {
      var q = ds[i];
      // bề mặt lớp hạt nghiêng khi thùng quay; hạt trên mặt trượt từ phía cao xuống phía thấp
      var xDau = (q.u - 0.5) * 2.3, xTron = Math.sin(q.u * 40 + chay * (1.3 + q.v)) * 1.15;
      var x = xDau + (xTron - xDau) * tronR;
      var day2 = -Math.sqrt(Math.max(0, 1.5 * 1.5 - x * x * 0.8));
      var cao = 0.95 * (t > DAI ? frac(q.v + chay * 0.35 * (0.4 + q.w)) : q.v);
      var nghieng = t > DAI ? x * -0.26 * Math.min(1, quayR) : 0;
      // giữ hạt trong hình cầu nội tiếp thùng (bán kính 1,28) để không lòi ra khi thùng quay
      vec.set(x, day2 + 0.12 + cao + nghieng * (cao / 0.95), (q.w - 0.5) * 2.1 * Math.sqrt(Math.max(0.15, 1 - x * x / 2.6)));
      if (vec.length() > 1.28) vec.setLength(1.28 - q.w * 0.12);
      hat.children[i].position.set(XT + vec.x, YT + vec.y, vec.z);
      hat.children[i].rotation.set(q.u * 6 + chay * 1.7 * q.w, q.v * 6 + chay * q.u, q.w * 6);
    }
    l1.material.color.copy(C1).lerp(CM, tronL); l2.material.color.copy(C2).lerp(CM, tronL);
    for (i = 0; i < dai.length; i++) { dai[i].w.rotation.y = quayL * (2.6 + i * 0.25) + i * 0.3; var hien = t > DAI * 2 ? Math.sin(PI * Math.min(1, tronL * 0.96 + 0.02)) : 0; dai[i].m.material.opacity = hien; dai[i].m.visible = hien > 0.03; }
  }
  capNhat(DAI * 2 + 1.8);
  return {
    ten: 'Phối trộn: thùng quay và cánh khuấy', camera: { pos: [1.2, 6.2, 15.0], target: [0, 2.35, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'thungquay', ten: 'Thùng quay', obj: thung, neo: [XT - 1.5, YT + 1.1, 0], tach: [-1.5, 0, 0], chucNang: 'Dùng cho vật liệu rời.' },
      { so: 2, id: 'vatlieuroi', ten: 'Hai loại vật liệu rời', obj: hat, neo: [XT + 0.2, YT - 1.0, 1.1], tach: [0, 0, 2.2], chucNang: 'Được đảo để phân bố đều nhau.' },
      { so: 3, id: 'canhkhuay', ten: 'Cánh khuấy mái chèo', obj: canh, neo: [XB, Y0 + H + 1.55, 0], tach: [0, 1.5, 0], chucNang: 'Dùng cho hai chất lỏng độ nhớt thấp.' },
      { so: 4, id: 'chatlong', ten: 'Hai chất lỏng', obj: long, neo: [XB + 1.35, Y0 + 1.9, 0.9], tach: [1.6, 0, 0.6], chucNang: 'Được khuấy để phân bố đều nhau.' },
      { so: 5, id: 'binh', ten: 'Thùng khuấy', obj: binh, neo: [XB + R, Y0 + 0.35, 0.4], tach: [0, -0.1, 2.2], chucNang: 'Chứa hỗn hợp lỏng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function () { return buocHt; },
    chuThichMau: [['#FFCA28', 'Vật liệu rời A'], ['#7E57C2', 'Vật liệu rời B'], ['#26C6DA', 'Chất lỏng 1'], ['#EC407A', 'Chất lỏng 2']],
    buoc: [
      { ten: 'Trước khi trộn: mỗi cấu tử còn nằm riêng một chỗ', pha: [], bp: 'vatlieuroi' },
      { ten: 'Vật liệu rời: thùng quay đảo cho hai loại xen vào nhau', pha: [], bp: 'thungquay' },
      { ten: 'Hai chất lỏng độ nhớt thấp: cánh khuấy trộn cho đều', pha: [], bp: 'canhkhuay' },
    ],
  };
};
