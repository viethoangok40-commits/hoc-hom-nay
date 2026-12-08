/* Mô hình: VÒNG TRỄ – CÙNG aw, NHÁNH GIẢI HẤP CHỨA NHIỀU NƯỚC HƠN – bài D009, Cảnh 2.1.
   NGUỒN BÀI: hấp phụ đi từ khô lên ẩm, giải hấp đi từ ẩm xuống khô, hai đường tạo vòng trễ; cùng aw, nhánh giải hấp chứa nhiều nước hơn; mỗi điểm đo phải chờ đủ lâu (Schiraldi và cs. 2012).
   Cách vẽ của album (không phải số đo): hai đường chữ S sơ đồ (không phải dữ liệu FOS hay inulin, không vẽ các điểm uốn của Dai và cs.); thanh trượt chọn aw, hai mẫu bên phải cho thấy lượng nước trên mỗi
   nhánh tại cùng aw đó. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['vong-tre-hai-nhanh'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  var mHP = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.55 }), mGH = can(0xFF8A65, { emissive: 0xBF360C, emissiveIntensity: 0.55 }), mTr = can(0xECEFF1), mH = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.6 });
  var i, k, X0 = -6.2, X1 = 1.6, Y0 = 0.9, Y1 = 5.6;
  var gHP = new T.Group(), gGH = new T.Group(), gTruc = new T.Group(), gCung = new T.Group(), gM1 = new T.Group(), gM2 = new T.Group(), tt = new T.Group();
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 384, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); return s; }
  function hp(a) { return 0.06 * Math.sqrt(a / 0.2) * (a < 0.2 ? 1 : 1) * Math.min(1, a / 0.02) + 0.18 * a + 0.62 * Math.pow(a, 4); }
  function gh(a) { return hp(a) + 0.2 * Math.sin(Math.PI * Math.pow(a, 0.75)); }
  var TOI = gh(1) ; function P(a, v) { return [X0 + (X1 - X0) * a, Y0 + (Y1 - Y0) * v / 0.95, 0]; }
  for (i = 0; i < 40; i++) { var a = i / 40, b = (i + 1) / 40; gHP.add(U.tube(P(a, hp(a)), P(b, hp(b)), 0.09, mHP)); gGH.add(U.tube(P(a, gh(a)), P(b, gh(b)), 0.09, mGH)); gHP.add(U.sphere(0.09, mHP, P(b, hp(b)))); gGH.add(U.sphere(0.09, mGH, P(b, gh(b)))); }
  gTruc.add(U.tube([X0, Y0, 0], [X1 + 0.5, Y0, 0], 0.05, mTr)); gTruc.add(U.tube([X0, Y0, 0], [X0, Y1 + 0.7, 0], 0.05, mTr));
  var l1 = nhan('aw', 2.4, '#ECEFF1'); l1.position.set(X1 + 0.6, Y0 - 0.45, 0); gTruc.add(l1); var l2 = nhan('lượng nước', 3.8, '#ECEFF1'); l2.position.set(X0 + 2.4, Y1 + 0.55, 0); gTruc.add(l2);
  var chay1 = U.sphere(0.2, mHP, [0, 0, 0.1]), chay2 = U.sphere(0.2, mGH, [0, 0, 0.1]); gHP.add(chay1); gGH.add(chay2);
  var doc = U.box(0.06, 1, 0.06, can(0xFFD54F, { emissive: 0xFFA000, emissiveIntensity: 0.8 }), [0, 0, 0]); gCung.add(doc); var c1 = U.sphere(0.24, mTr, [0, 0, 0]), c2 = U.sphere(0.24, mTr, [0, 0, 0]); gCung.add(c1); gCung.add(c2);
  function mau(g, x, mat, ten) { g.add(U.box(1.9, 1.5, 1.4, can(0xD7A86E, { transparent: true, opacity: 0.5, depthWrite: false }), [x, 1.75, 0])); var h = []; for (var q = 0; q < 60; q++) { var s = U.sphere(0.11, mH, [x - 0.7 + (q % 6) * 0.28, 1.15 + Math.floor(q / 12) * 0.28, -0.3 + Math.floor((q % 12) / 6) * 0.6]); g.add(s); h.push(s); } g.add(U.box(2.1, 0.18, 1.6, mat, [x, 0.86, 0])); var s2 = nhan(ten, 2.7, '#FFFFFF'); s2.position.set(x, 3.05, 0.4); g.add(s2); return h; }
  var m1 = mau(gM1, 3.8, mHP, 'hấp phụ'), m2 = mau(gM2, 6.4, mGH, 'giải hấp');
  tt.add(U.box(15, 0.1, 3.6, can(0x1E262E), [0.3, 0.35, 0]));
  function capNhat(tg, e, val) {
    var aw = (val ? val.aw : 40) / 100, u = (tg % 12) / 12, aLen = Math.min(1, u * 2), aXuong = Math.max(0, 1 - Math.max(0, u - 0.5) * 2);
    var p1 = P(aLen, hp(aLen)), p2 = P(aXuong, gh(aXuong));
    chay1.position.set(p1[0], p1[1], 0.1); chay1.visible = u < 0.5; chay2.position.set(p2[0], p2[1], 0.1); chay2.visible = u >= 0.5;
    var q1 = P(aw, hp(aw)), q2 = P(aw, gh(aw));
    doc.position.set(q1[0], (Y0 + q2[1]) / 2, 0.05); doc.scale.y = Math.max(0.05, q2[1] - Y0); c1.position.set(q1[0], q1[1], 0.15); c2.position.set(q2[0], q2[1], 0.15);
    var n1 = Math.round(60 * hp(aw) / 0.95), n2 = Math.round(60 * gh(aw) / 0.95);
    m1.forEach(function (s, k) { s.visible = k < n1; }); m2.forEach(function (s, k) { s.visible = k < n2; });
  }
  capNhat(0, 0, { aw: 40 });
  return {
    ten: 'Vòng trễ: hai nhánh', camera: { pos: [1.0, 5.6, 17.6], target: [0.35, 3.1, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'aw', nhan: 'Cùng một aw', min: 5, max: 95, buoc: 1, mac: 40, don: '', chu: function (v) { return 'aw ' + (v / 100).toFixed(2).replace('.', ','); } }],
    boPhan: [
      { so: 1, id: 'happhu', ten: 'Nhánh hấp phụ: khô lên ẩm', obj: gHP, neo: P(0.62, hp(0.62) - 0.04), tach: [0.6, -0.8, 0], chucNang: 'Đi từ khô lên ẩm.' },
      { so: 2, id: 'giaihap', ten: 'Nhánh giải hấp: ẩm xuống khô', obj: gGH, neo: P(0.36, gh(0.36) + 0.04), tach: [-0.6, 0.9, 0], chucNang: 'Đi từ ẩm xuống khô.' },
      { so: 3, id: 'cungaw', ten: 'So tại cùng aw', obj: gCung, neo: P(0.4, 0.04), tach: [0, 0, 2.0], chucNang: 'Hai nhánh cho hai lượng nước khác nhau.' },
      { so: 4, id: 'mau1', ten: 'Mẫu theo hấp phụ', obj: gM1, neo: [3.0, 1.2, 0.8], tach: [0, 0, 1.8], chucNang: 'Ít nước hơn tại cùng aw.' },
      { so: 5, id: 'mau2', ten: 'Mẫu theo giải hấp', obj: gM2, neo: [7.3, 1.2, 0.8], tach: [1.4, 0, 0], chucNang: 'Nhiều nước hơn tại cùng aw.' },
      { so: 6, id: 'truc', ten: 'Trục aw và lượng nước', obj: gTruc, neo: [X0, Y1 + 0.3, 0.2], tach: [-1.0, 0, 0], chucNang: 'Hai đường khép thành vòng trễ.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Hấp phụ'], ['#FF8A65', 'Giải hấp']],
    buoc: [
      { ten: 'Hấp phụ đi từ khô lên ẩm', pha: [], bp: 'happhu' },
      { ten: 'Giải hấp đi từ ẩm xuống khô, hai đường tạo vòng trễ', pha: [], bp: 'giaihap' },
      { ten: 'Cùng aw, nhánh giải hấp chứa nhiều nước hơn', pha: [], bp: 'cungaw' },
    ],
  };
};
