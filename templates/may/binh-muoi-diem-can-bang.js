/* Mô hình: MỖI ĐIỂM TRÊN ĐƯỜNG ĐẲNG NHIỆT LÀ MỘT TRẠNG THÁI CÂN BẰNG – bài D009, Cảnh 1.1.
   NGUỒN BÀI (Pantuso và cs. 2019): đường đẳng nhiệt là đồ thị độ ẩm cân bằng (EMC) theo aw ở nhiệt độ không đổi; để mẫu trong không khí có RH tương ứng đủ lâu thì đạt đúng độ ẩm đó.
   KIẾN THỨC NỀN (chỉ để vẽ cách tạo RH): bình kín đặt dung dịch muối bão hòa giữ không khí ở RH ổn định.
   Cách vẽ của album (không phải số đo): bốn bình ở bốn mức RH tăng dần, mỗi bình một mẫu giống nhau; mẫu hút nước đến khi cân bằng; bốn chấm bên trên nối thành đường. Hình dạng đường, mức RH và độ ẩm
   không phải số liệu của thực phẩm nào. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['binh-muoi-diem-can-bang'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mH = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.55 }), mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mDiem = can(0xFFD54F, { emissive: 0xFFA000, emissiveIntensity: 0.7 });
  var i, k, XS = [-5.1, -1.7, 1.7, 5.1], RH = [0.2, 0.45, 0.7, 0.9], EMC = [0.14, 0.27, 0.46, 0.9], N = 24;
  var gBinh = new T.Group(), gDD = new T.Group(), gMau = new T.Group(), gHoi = new T.Group(), gDuong = new T.Group(), tt = new T.Group(), ds = [];
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau; c.font = 'bold 60px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 256, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 4, 1); return s; }
  var diem = [], doan = [];
  XS.forEach(function (x, n) {
    var th = new T.Mesh(new T.CylinderGeometry(1.35, 1.35, 2.7, 40, 1, true), mo(0xCFE8F5, 0.12)); th.position.set(x, 1.85, 0); gBinh.add(th);
    var nap = new T.Mesh(new T.CylinderGeometry(1.42, 1.42, 0.2, 40), mo(0x90A4AE, 0.5)); nap.position.set(x, 3.3, 0); gBinh.add(nap);
    var dd = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, 0.45, 40), can(0xB39DDB, { transparent: true, opacity: 0.8 })); dd.position.set(x, 0.75, 0); gDD.add(dd);
    for (k = 0; k < 14; k++) { var a = k * 2.399963, r = 1.05 * Math.sqrt((k + 0.5) / 14); gDD.add(U.box(0.14, 0.12, 0.14, can(0xFFFFFF), [x + Math.cos(a) * r, 0.99, Math.sin(a) * r])); }
    gMau.add(U.box(1.7, 0.07, 1.2, mKim, [x, 1.5, 0])); var m = can(0xD7A86E); var khoi = U.box(1.15, 0.5, 0.85, m, [x, 1.8, 0]); gMau.add(khoi);
    var trong = []; for (k = 0; k < N; k++) { var s = U.sphere(0.075, mH, [x - 0.48 + (k % 6) * 0.19, 1.62 + Math.floor(k / 6) * 0.12, 0.46]); gMau.add(s); trong.push(s); }
    var hoi = []; for (k = 0; k < Math.round(24 * RH[n]) + 2; k++) { var h = U.sphere(0.085, mH, [0, 0, 0]); gHoi.add(h); hoi.push(h); }
    var s2 = nhan('RH ' + Math.round(RH[n] * 100) + '%', 2.4, '#B3E5FC'); s2.position.set(x, 0.05, 1.75); gBinh.add(s2);
    var d = U.sphere(0.23, mDiem, [x, 4.2 + 3.0 * EMC[n], -0.4]); gDuong.add(d); diem.push(d);
    ds.push({ x: x, khoi: khoi, trong: trong, hoi: hoi, n: n });
  });
  for (i = 0; i < 3; i++) { var t = U.tube([XS[i], 4.2 + 3.0 * EMC[i], -0.4], [XS[i + 1], 4.2 + 3.0 * EMC[i + 1], -0.4], 0.07, mDiem); gDuong.add(t); doan.push(t); }
  gDuong.add(U.tube([-6.3, 4.05, -0.4], [6.4, 4.05, -0.4], 0.04, can(0xECEFF1))); gDuong.add(U.tube([-6.3, 4.05, -0.4], [-6.3, 7.4, -0.4], 0.04, can(0xECEFF1)));
  var ty = nhan('độ ẩm cân bằng', 3.6, '#ECEFF1'); ty.position.set(-2.6, 6.9, -0.4); gDuong.add(ty); var tx = nhan('aw (= RH/100)', 3.4, '#ECEFF1'); tx.position.set(5.9, 3.65, -0.4); gDuong.add(tx);
  tt.add(U.box(14.5, 0.1, 4.4, can(0x1E262E), [0, 0.4, 0]));
  function capNhat(tg) {
    var u = (tg % 18) / 18;
    ds.forEach(function (o) {
      var p = sm((u - 0.06 - o.n * 0.12) / 0.3) * (1 - sm((u - 0.95) / 0.05)), dat = EMC[o.n] * p;
      var so = Math.round(3 + (N - 3) * Math.min(1, dat / 0.9));
      o.trong.forEach(function (s, k) { s.visible = k < so; });
      o.khoi.scale.y = 1 + 0.35 * dat;
      o.hoi.forEach(function (h, k) { var a = k * 2.399963 + tg * (0.45 + (k % 5) * 0.08), r = 1.15 * Math.sqrt((k + 0.5) / o.hoi.length); h.position.set(o.x + Math.cos(a) * r, 2.2 + ((k * 0.754877) % 1) * 0.9 + Math.sin(tg + k) * 0.06, Math.sin(a) * r); });
      diem[o.n].visible = p > 0.92; if (o.n > 0) doan[o.n - 1].visible = p > 0.92;
    });
  }
  capNhat(0);
  return {
    ten: 'Từ bình cân bằng đến đường đẳng nhiệt', camera: { pos: [0.8, 6.6, 18.6], target: [0, 3.5, 0] }, khoangCachMax: 27,
    boPhan: [
      { so: 1, id: 'binh', ten: 'Bình kín cùng nhiệt độ', obj: gBinh, neo: [XS[0] - 1.35, 3.0, 0.6], tach: [-1.5, 0, 0], chucNang: 'Mỗi bình giữ một mức RH; nhiệt độ không đổi.' },
      { so: 2, id: 'muoi', ten: 'Dung dịch muối giữ RH', obj: gDD, neo: [XS[1], 0.8, 1.5], tach: [0, -0.9, 0], chucNang: 'Cách thường dùng để tạo RH ổn định.' },
      { so: 3, id: 'mau', ten: 'Mẫu thực phẩm', obj: gMau, neo: [XS[2] + 0.7, 1.85, 0.6], tach: [0, 0, 2.6], chucNang: 'Để đủ lâu thì đạt đúng độ ẩm cân bằng.' },
      { so: 4, id: 'hoi', ten: 'Hơi nước trong bình', obj: gHoi, neo: [XS[3] + 0.8, 2.8, 0.8], tach: [1.2, 0.4, 1.4], chucNang: 'RH càng cao thì mẫu cân bằng ở độ ẩm càng cao.' },
      { so: 5, id: 'duong', ten: 'Đường đẳng nhiệt', obj: gDuong, neo: [XS[3], 4.2 + 3.0 * 0.9 + 0.3, -0.4], tach: [0, 1.2, 0], chucNang: 'Mỗi điểm là một trạng thái cân bằng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Nước'], ['#FFD54F', 'Điểm cân bằng']],
    buoc: [
      { ten: 'Đặt mẫu vào không khí có RH xác định, nhiệt độ không đổi', pha: [], bp: 'binh' },
      { ten: 'Chờ đủ lâu thì mẫu đạt độ ẩm cân bằng', pha: [], bp: 'mau' },
      { ten: 'Nối các điểm cân bằng được đường đẳng nhiệt', pha: [], bp: 'duong' },
    ],
  };
};
