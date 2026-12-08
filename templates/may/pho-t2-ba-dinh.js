/* Mô hình: PHỔ T2 BA ĐỈNH TRÊN TRỤC LOGARIT – bài D007, Cảnh 2.2.
   NGUỒN BÀI (Chen và cs. 2022, bã đậu nành tươi, 0 giờ sấy): T21 ≈ 0,48 ms (tác giả gán nước liên kết), T22 ≈ 7,06 ms (nước bất động), T23 ≈ 69,08 ms (nước tự do); phổ thường vẽ trục thời gian theo log.
   Cách vẽ của album: VỊ TRÍ ba đỉnh đúng theo log10 của ba số trên; CHIỀU CAO, BỀ RỘNG đỉnh chỉ là hình vẽ (bài không cho số). Thanh trượt đổi dần trục tuyến tính sang trục logarit để thấy vì sao dùng log.
   Cảnh 2.3 của bài: không coi ba nhãn là ba loại nước cố định. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['pho-t2-ba-dinh'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  var X0 = -5, X1 = 5, Y = 0.9, i, k;
  var g1 = new T.Group(), g2 = new T.Group(), g3 = new T.Group(), gTruc = new T.Group(), tt = new T.Group();
  function xTT(t) { return X0 + (X1 - X0) * t / 100; }
  function xLog(t) { return X0 + (X1 - X0) * (Math.log(t) / Math.LN10 + 1) / 3; }
  function nhan(chu, w, mau) { var cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, chu, 256, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 4, 1); return s; }
  function dinh(g, mau, h) {
    var lop = [], n = 17;
    for (i = 0; i < n; i++) { var u = (i - (n - 1) / 2) / ((n - 1) / 2), v = Math.exp(-u * u * 3.6); var b = U.box(0.075, h * v, 0.9, can(mau, { emissive: mau, emissiveIntensity: 0.3 }), [u * 0.55, Y + h * v / 2, 0]); g.add(b); lop.push(b); }
    return { lop: lop, h: h };
  }
  var D = [{ g: g1, t: 0.48, mau: 0x1565C0, h: 1.7, chu: '0,48 ms', cs: '#90CAF9' }, { g: g2, t: 7.06, mau: 0x26C6DA, h: 3.0, chu: '7,06 ms', cs: '#80DEEA' }, { g: g3, t: 69.08, mau: 0x81D4FA, h: 2.3, chu: '69,08 ms', cs: '#E1F5FE' }];
  D.forEach(function (d) { d.d = dinh(d.g, d.mau, d.h); d.nhan = nhan(d.chu, 2.1, d.cs); d.g.add(d.nhan); });
  gTruc.add(U.tube([X0 - 0.2, Y - 0.05, 0.55], [X1 + 0.5, Y - 0.05, 0.55], 0.06, can(0xECEFF1)));
  var vach = [0.1, 1, 10, 100].map(function (t) { var b = U.box(0.07, 0.3, 0.07, can(0xECEFF1), [0, Y - 0.05, 0.55]); gTruc.add(b); var s = nhan(String(t).replace('.', ','), 1.5); gTruc.add(s); return { t: t, b: b, s: s }; });
  var tenTruc = nhan('T2 (ms)', 2.2, '#FFE082'); tenTruc.position.set(X1 + 0.2, Y - 1.05, 0.7); gTruc.add(tenTruc);
  tt.add(U.box(12.5, 0.08, 3.4, can(0x1E262E), [0, Y - 0.25, -0.4]));
  function capNhat(tg, e, val) {
    var f = (val ? val.truc : 100) / 100;
    function x(t) { return xTT(t) + (xLog(t) - xTT(t)) * f; }
    D.forEach(function (d, n) {
      var xt = x(d.t); d.d.lop.forEach(function (b, i) { var u = (i - 8) / 8; b.position.x = xt + u * (0.55 * (0.18 + 0.82 * f)); b.position.z = 0; });
      /* ở trục tuyến tính hai đỉnh đầu dồn sát nhau: so le nhãn theo chiều cao */
      d.nhan.position.set(xt, Y + d.h + 0.4 + (1 - f) * n * 0.55, 0.2);
    });
    vach.forEach(function (v, n) { var xv = x(v.t); v.b.position.x = xv; v.s.position.set(xv, Y - 0.55 - (n === 1 ? (1 - f) * 0.5 : 0), 0.75); v.s.visible = f > 0.55 || n !== 0; });
  }
  capNhat(0, 0, { truc: 100 });
  return {
    ten: 'Phổ T2 ba đỉnh (0 giờ sấy)', camera: { pos: [1.5, 4.9, 16.4], target: [1.2, 2.25, 0] }, khoangCachMax: 24,
    dieuKhien: [{ id: 'truc', nhan: 'Trục thời gian', min: 0, max: 100, buoc: 1, mac: 100, don: '', chu: function (v) { return v < 10 ? 'tuyến tính: hai đỉnh đầu dồn một chỗ' : v < 90 ? 'đang đổi' : 'logarit: ba đỉnh tách rõ'; } }],
    boPhan: [
      { so: 1, id: 't21', ten: 'T21: tác giả gán nước liên kết', obj: g1, neo: [xLog(0.48), Y + 0.3, 0.6], tach: [-0.9, 0.5, 0], chucNang: 'Khoảng 0,48 ms.' },
      { so: 2, id: 't22', ten: 'T22: gán nước bất động', obj: g2, neo: [xLog(7.06), Y + 0.9, 0.6], tach: [0, 1.0, 0], chucNang: 'Khoảng 7,06 ms, gấp khoảng 15 lần T21.' },
      { so: 3, id: 't23', ten: 'T23: gán nước tự do', obj: g3, neo: [xLog(69.08), Y + 0.5, 0.6], tach: [0.9, 0.5, 0], chucNang: 'Khoảng 69,08 ms, gấp khoảng 10 lần T22.' },
      { so: 4, id: 'truc', ten: 'Trục thời gian', obj: gTruc, neo: [X0, Y - 0.1, 0.7], tach: [0, -0.7, 0], chucNang: 'Thang logarit làm các đỉnh cách nhau cỡ một bậc mười dễ nhìn.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#1565C0', 'T21'], ['#81D4FA', 'T23']],
    buoc: [
      { ten: 'Ba đỉnh ở khoảng 0,48; 7,06 và 69,08 ms', pha: [], bp: 't21' },
      { ten: 'T22 gấp khoảng 15 lần T21, T23 gấp khoảng 10 lần T22', pha: [], bp: 't23' },
      { ten: 'Vì vậy trục thời gian thường vẽ theo thang logarit', pha: [], bp: 'truc' },
    ],
  };
};
