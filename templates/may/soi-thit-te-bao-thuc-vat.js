/* Mô hình: TINH THỂ ĐÁ TRONG SỢI THỊT VÀ TRONG TẾ BÀO THỰC VẬT – bài CNTP-Ngay18, Cảnh 2.1.
   NGUỒN BÀI: Lê Văn Việt Mẫn và cs. (2011), mục 2.1.21, tr.281–282 (sợi protein linh động có xu hướng tách rời chứ không bị phá vỡ; cấu trúc tế bào thực vật có thể bị phá vỡ do tinh thể đá).
   Đối chiếu thêm: ScienceDirect S0924224423002224 (tinh thể lớn dần có thể chọc thủng màng, làm gãy cấu trúc thành tế bào rau quả).
   Cách vẽ của album (không phải số đo): số sợi, số tế bào, cỡ và chỗ mọc của tinh thể, một thành tế bào bị nứt để minh họa chữ "có thể". */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['soi-thit-te-bao-thuc-vat'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, PI = U.PI, i;
  var hat = 5; function rnd() { hat = (hat * 16807) % 2147483647; return hat / 2147483647; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function mo(hex, op, o) { return M.son(hex, Object.assign({ transparent: op < 1, opacity: op, depthWrite: op >= 0.9, side: T.DoubleSide, roughness: 0.45 }, o || {})); }
  var mDa = new T.MeshPhysicalMaterial({ color: ctx.lin(0xA9DCFF), emissive: ctx.lin(0x2E86D1), emissiveIntensity: 0.2, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.94, flatShading: true, clearcoat: 1 });
  function tinhThe(r, h) { var g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(r, r, h, 6), mDa)); [1, -1].forEach(function (s) { var c = new T.Mesh(new T.CylinderGeometry(s > 0 ? 0.006 : r, s > 0 ? r : 0.006, r * 1.3, 6), mDa); c.position.y = s * (h / 2 + r * 0.65); g.add(c); }); return g; }

  // ---- bó sợi protein: trụ dài hướng theo trục z, nghiêng để thấy đầu cắt
  var CX = 2.75, thit = new T.Group(), boSoi = new T.Group(); thit.add(boSoi);
  var mSoi = [mo(0xC4524E, 1), mo(0xD2635C, 1), mo(0xB64743, 1)], mDau = mo(0xF0A29A, 1), mLoi = mo(0x9C3836, 1);
  var VT = [[0, 0]]; [6, 12].forEach(function (n, v) { for (var k = 0; k < n; k++) { var a = k / n * PI * 2 + v * 0.26; VT.push([Math.cos(a) * 0.52 * (v + 1), Math.sin(a) * 0.52 * (v + 1)]); } });
  var soi = VT.map(function (p, k) {
    var g = new T.Group(), pts = [], pha = rnd() * 6;
    for (var j = 0; j <= 8; j++) { var z = -1.7 + j * 0.425; pts.push(new T.Vector3(Math.sin(j * 0.8 + pha) * 0.03, Math.cos(j * 0.7 + pha) * 0.03, z)); }
    var cv = new T.CatmullRomCurve3(pts); g.add(U.bong(new T.Mesh(new T.TubeGeometry(cv, 40, 0.235, 18, false), mSoi[k % 3])));
    var d = cv.getPoint(1), mat1 = new T.Mesh(new T.CircleGeometry(0.235, 24), mDau); mat1.position.copy(d); g.add(mat1);
    for (var f = 0; f < 7; f++) { var a = f / 6 * PI * 2, r = f === 6 ? 0 : 0.13, c = new T.Mesh(new T.CircleGeometry(0.052, 12), mLoi); c.position.set(d.x + Math.cos(a) * r, d.y + Math.sin(a) * r, d.z + 0.004); g.add(c); }
    g.position.set(p[0], p[1] + 0.55, 0); boSoi.add(g);
    return { g: g, x: p[0], y: p[1] };
  });
  thit.position.x = -CX;
  // đá chen giữa các sợi
  var da = new T.Group(), cum = [];
  var KHE = [[0.27, 0.16], [-0.3, 0.12], [0.03, -0.34], [-0.12, 0.62], [0.68, -0.34], [-0.7, -0.4]];
  KHE.forEach(function (p, k) { var t = tinhThe(0.15 + (k < 3 ? 0.05 : 0), 0.75); t.position.set(-CX + p[0] * 1.15, 0.55 + p[1] * 1.15, 1.38 + (k % 3) * 0.1); t.rotation.set(PI / 2 + (rnd() - 0.5) * 0.35, 0, (rnd() - 0.5) * 0.35); da.add(t); cum.push(t); });

  // ---- mô thực vật: bốn tế bào lục giác có thành dày, nhìn nghiêng từ trên
  var thucvat = new T.Group(); thucvat.position.x = CX;
  var mThanh = mo(0x6FA845, 0.97), mMang = mo(0xBFE08A, 0.6), mNhan = mo(0x9A5FB5, 1);
  function sau(r) { var p = []; for (var k = 0; k < 6; k++) { var a = k / 6 * PI * 2 + PI / 6; p.push([Math.cos(a) * r, Math.sin(a) * r]); } return p; }
  var R = 1.02, TAM = [[-0.89, 0], [0.89, 0], [0, -1.54], [0, 1.54]], thanhTb = new T.Group(), ruot = new T.Group();
  thucvat.add(thanhTb); thucvat.add(ruot);
  var tamTuong = [], ruotTb = [];
  TAM.forEach(function (c, k) {
    var P = sau(R - 0.08);
    for (var e = 0; e < 6; e++) {
      var a = P[e], b = P[(e + 1) % 6], mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, dai = Math.hypot(b[0] - a[0], b[1] - a[1]), goc = -Math.atan2(b[1] - a[1], b[0] - a[0]);
      var nua = [-1, 1].map(function (s) { var w = new T.Group(), hop = U.box(dai / 2 + 0.04, 0.85, 0.13, mThanh, [-s * dai / 4, 0, 0]); w.add(hop); w.position.set(c[0] + mx + s * (b[0] - a[0]) / 2, 0.05, c[1] + mz + s * (b[1] - a[1]) / 2); w.rotation.y = goc; thanhTb.add(w); return { w: w, goc: goc, s: s }; });
      tamTuong.push({ tb: k, canh: e, nua: nua });
    }
    var tr = new T.Group(); tr.position.set(c[0], 0, c[1]);
    var than = U.cyl(R - 0.22, 0.5, mMang, [0, -0.12, 0], 'y', false, 6); than.rotation.y = PI / 6 + PI / 2; tr.add(than); tr.add(U.sphere(0.2, mNhan, [-0.28, 0.17, 0.22])); ruot.add(tr); ruotTb.push(tr);
  });
  var daTv = new T.Group(), cumTv = [];
  // đá bên trong tế bào 2 (bên phải) đẩy vào thành, và đá ở chỗ giáp giữa các tế bào
  [[1.16, 0.44, 0.2, 0.75, 1.25, -0.52], [0.78, -0.12, 0.15, 0.6, 1.1, 0.7], [1.02, 0.12, 0.14, 0.55, -0.9, 0.8], [0, -0.74, 0.14, 0.5, 0.05, PI / 2], [0, 0.76, 0.13, 0.45, -0.1, PI / 2], [-0.02, 0.0, 0.11, 0.55, PI / 2, 0.1]].forEach(function (d) { var t = tinhThe(d[2], d[3]); t.position.set(CX + d[0], 0.36, d[1]); t.rotation.set(d[4], rnd(), d[5]); daTv.add(t); cumTv.push(t); });
  var daTat = new T.Group(); daTat.add(da); daTat.add(daTv);
  var vet = new T.Group(); // vạch sáng đánh dấu chỗ thành nứt
  var mVet = M.son(0xFF5A4A, { emissive: ctx.lin(0xD0271A), emissiveIntensity: 0.9 });
  var vong = U.torus(0.34, 0.03, mVet, [CX + 0.89 + 0.42, 0.62, 0.72], 'y'); vet.add(vong);
  var tt = new T.Group(); tt.add(U.box(10.6, 0.08, 5.4, M.son(0x1B232C), [0, -0.9, 0])); tt.add(vet);
  tt.add(U.box(3.6, 0.35, 3.4, M.son(0x2C3844), [-CX, -0.7, 0])); tt.add(U.box(3.9, 0.35, 4.6, M.son(0x2C3844), [CX, -0.7, 0]));
  var DAI = 4.2, TONG = DAI * 3 + 1.6;
  function capNhat(tg) {
    var u = tg % TONG, moc = sm((u - DAI) / (DAI * 0.95)), kq = sm((u - DAI * 2) / (DAI * 0.7));
    cum.forEach(function (t, k) { var v = sm(moc * 1.3 - k * 0.05); t.visible = v > 0.03; t.scale.setScalar(Math.max(0.001, v * (1 + 0.15 * kq))); });
    cumTv.forEach(function (t, k) { var v = sm(moc * 1.3 - k * 0.05); t.visible = v > 0.03; t.scale.setScalar(Math.max(0.001, v * (1 + 0.15 * kq))); });
    var tach = 0.75 * moc + 0.65 * kq;
    soi.forEach(function (s) { var r = Math.hypot(s.x, s.y), day = tach * (r < 0.05 ? 0.1 : 0.34 * Math.exp(-r * 0.35)); s.g.position.set(s.x + (r < 0.05 ? 0 : s.x / r * day), 0.55 + s.y + (r < 0.05 ? -day : s.y / r * day), 0); });
    tamTuong.forEach(function (w) {
      var nut = w.tb === 1 && w.canh === 0; // cạnh trước bên phải của tế bào bên phải (nhìn thấy được)
      w.nua.forEach(function (n) { n.w.rotation.y = n.goc + (nut ? n.s * 0.85 * kq : 0); });
    });
    ruotTb[1].scale.set(1 - 0.18 * kq, 1 - 0.25 * kq, 1 - 0.18 * kq);
    vong.visible = kq > 0.4; vong.scale.setScalar(1 + 0.12 * Math.sin(tg * 5));
  }
  capNhat(DAI * 2.75);
  return {
    ten: 'Đá trong sợi thịt và trong tế bào thực vật', camera: { pos: [1.5, 8.1, 11.0], target: [0, -0.1, 0.2] }, khoangCachMax: 20,
    boPhan: [
      { so: 1, id: 'soi', ten: 'Sợi protein của thịt', obj: thit, neo: [-CX - 1.15, 1.25, 1.2], tach: [-0.9, 0, 0], chucNang: 'Tách rời nhau.' },
      { so: 2, id: 'thucvat', ten: 'Tế bào thực vật', obj: thucvat, neo: [CX + 0.1, 0.65, 2.1], tach: [0.9, 0, 0.3], chucNang: 'Cấu trúc có thể bị phá vỡ.' },
      { so: 3, id: 'da', ten: 'Tinh thể đá', obj: daTat, neo: [-CX + 0.15, 0.95, 2.35], tach: [0, 1.5, 0.4], chucNang: 'Làm thay đổi cấu trúc.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function (tg) { return Math.min(2, Math.floor((tg % TONG) / DAI)); },
    chuThichMau: [['#C4524E', 'Sợi protein'], ['#6FA845', 'Thành tế bào']],
    buoc: [
      { ten: 'Trước khi lạnh đông', pha: [], bp: 'soi' },
      { ten: 'Tinh thể đá hình thành', pha: [], bp: 'da' },
      { ten: 'Hai kiểu biến đổi', pha: [], bp: 'thucvat' },
    ],
  };
};
