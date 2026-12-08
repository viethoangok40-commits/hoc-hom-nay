/* Mô hình: NHIỆT ĐỘ TÁC NHÂN – BAO BÌ – TÂM HỘP – bài CNTP-Ngay05, Cảnh 3.4 (thay đồ thị 2D q5-nhiet-do-tam).
   NGUỒN BÀI (khẳng định của bài, LVVM tr.235): quá trình có ba giai đoạn gia nhiệt, giữ nhiệt, làm nguội; khi xử lý trong bao bì, nhiệt độ tâm tăng chậm hơn nhiệt độ bề mặt hay bao bì,
   có thể thấp hơn nhiệt độ tác nhân gia nhiệt và không phải hằng số.
   Cách vẽ của album (không phải số đo): hộp cắt một góc trong buồng hơi, ba đầu đo, ba đường cong định tính không có trục chia độ; hình dạng đường, vị trí đỉnh đường tâm (vẽ trễ hơn lúc bắt đầu làm nguội) là cách vẽ. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['nhiet-do-tam-ba-duong'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u, PI = U.PI, i, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var MAU = [0xFF5252, 0xFFB300, 0x40C4FF];
  var mInox = can(0xB7C2CC, { metalness: 0.75, roughness: 0.3 }), mTrong = can(0xC98F5A, { roughness: 0.8, side: T.DoubleSide });
  var hop = new T.Group(), tacNhan = new T.Group(), baoBi = new T.Group(), tam = new T.Group(), doThi = new T.Group(), tt = new T.Group();
  var CX = -4.1, R = 1.35, H = 2.8, Y0 = 0.35;
  // thành hộp hở một góc 100° quay về phía người xem để thấy bên trong
  var HO = 100 * PI / 180, dau = HO / 2 + 0.45, dai = 2 * PI - HO;
  var thanh = new T.Mesh(new T.CylinderGeometry(R, R, H, 48, 1, true, dau, dai), can(0xC5CDD4, { metalness: 0.8, roughness: 0.28, side: T.DoubleSide })); thanh.position.set(CX, Y0 + H / 2, 0); baoBi.add(thanh);
  [0.05, 0.9, 1.9, H - 0.05].forEach(function (y) { var v = new T.Mesh(new T.TorusGeometry(R, 0.05, 8, 48, dai), mInox); v.rotation.set(-PI / 2, 0, dau - PI / 2); v.position.set(CX, Y0 + y, 0); baoBi.add(v); });
  var day = new T.Mesh(new T.CylinderGeometry(R, R, 0.1, 48), mInox); day.position.set(CX, Y0, 0); baoBi.add(day);
  var ruot = new T.Mesh(new T.CylinderGeometry(R - 0.09, R - 0.09, H - 0.35, 48, 1, false, dau, dai), mTrong); ruot.position.set(CX, Y0 + (H - 0.35) / 2 + 0.06, 0); hop.add(ruot);
  // hai mặt cắt của ruột hộp
  [dau, dau + dai].forEach(function (a) { var f = U.box(0.03, H - 0.35, R - 0.09, can(0xE3AE74, { roughness: 0.85 }), [CX + Math.sin(a) * (R - 0.09) / 2, Y0 + (H - 0.35) / 2 + 0.06, Math.cos(a) * (R - 0.09) / 2]); f.rotation.y = a; hop.add(f); });
  // đầu đo
  var cY = Y0 + H / 2 - 0.15, gocMo = 0.45;
  function dauDo(g, tu, den, mau) { var m = can(mau, { emissive: mau, emissiveIntensity: 0.7 }); g.add(U.tube(tu, den, 0.035, mInox)); var s = U.sphere(0.17, m, den); g.add(s); return s; }
  var sT = dauDo(tacNhan, [CX - 2.4, 3.9, 0.9], [CX - 1.85, 2.7, 0.9], MAU[0]);
  var sB = dauDo(baoBi, [CX - 2.5, cY - 0.2, 0.2], [CX - R - 0.02, cY - 0.2, 0.2], MAU[1]);
  var sC = dauDo(tam, [CX + Math.sin(gocMo) * 2.3, cY + 1.3, Math.cos(gocMo) * 2.3], [CX + Math.sin(gocMo) * 0.1, cY, Math.cos(gocMo) * 0.1], MAU[2]);
  // buồng thanh trùng và hơi/nước nóng
  var buong = U.box(5.4, 4.2, 3.6, mo(0x9FC4E0, 0.07), [CX, 2.2, 0]); buong.castShadow = false; tt.add(buong);
  [[-2.7, -1.8], [2.7, -1.8], [-2.7, 1.8], [2.7, 1.8]].forEach(function (c) { tt.add(U.tube([CX + c[0], 0.1, c[1]], [CX + c[0], 4.3, c[1]], 0.05, mInox)); });
  var hoi = []; for (i = 0; i < 26; i++) { var h = U.sphere(0.14, mo(0xFFFFFF, 0.2), [0, 0, 0]); h.castShadow = false; tacNhan.add(h); hoi.push(h); }
  // đồ thị định tính: u = 0..1 theo thời gian
  function sm(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  var NGUOI = 0.66;
  function fT(u) { return u < 0.12 ? sm(u / 0.12) : u < NGUOI ? 1 : 1 - 0.95 * sm((u - NGUOI) / 0.12); }
  function loc(f, tau) { var N = 300, y = 0, a = [], j; for (j = 0; j <= N; j++) { y += (f(j / N) - y) * Math.min(1, (1 / N) / tau); a.push(y); } return function (u) { var x = Math.max(0, Math.min(1, u)) * N, n = Math.floor(x), p = x - n; return a[n] + ((a[Math.min(N, n + 1)]) - a[n]) * p; }; }
  var fB = loc(fT, 0.05), fC = loc(loc(fT, 0.09), 0.09);
  var F = [fT, fB, fC], GX = -0.9, GW = 6.9, GY = 0.75, GH = 3.2;
  function diem(c, u) { return new T.Vector3(GX + GW * u, GY + GH * F[c](u), -0.1 + c * 0.28); }
  var bang = U.box(GW + 0.8, GH + 0.9, 0.12, can(0x17212B, { roughness: 0.9 }), [GX + GW / 2, GY + GH / 2 + 0.05, -0.42]); doThi.add(bang);
  doThi.add(U.tube([GX, GY - 0.08, -0.25], [GX + GW + 0.2, GY - 0.08, -0.25], 0.035, mInox)); doThi.add(U.tube([GX, GY - 0.08, -0.25], [GX, GY + GH + 0.35, -0.25], 0.035, mInox));
  [0.14, NGUOI].forEach(function (u) { for (k = 0; k < 14; k++) doThi.add(U.box(0.03, 0.13, 0.03, can(0x6B7C8C), [GX + GW * u, GY + 0.1 + k * 0.24, -0.33])); });
  var ong = [], dauChay = [];
  for (var c = 0; c < 3; c++) {
    var pts = []; for (k = 0; k <= 100; k++) pts.push(diem(c, k / 100));
    var geo = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 200, 0.07, 10, false);
    var m = new T.Mesh(geo, can(MAU[c], { emissive: MAU[c], emissiveIntensity: 0.5 })); doThi.add(m); ong.push({ m: m, n: geo.index.count });
    var d = U.sphere(0.15, can(MAU[c], { emissive: MAU[c], emissiveIntensity: 0.9 }), [0, 0, 0]); doThi.add(d); dauChay.push(d);
  }
  function chu(t, x, y, z, w) { var cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; var g = cv.getContext('2d'); g.font = '700 46px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = 'rgba(5,8,20,.85)'; g.strokeText(t, 256, 50); g.fillStyle = '#fff'; vuaChu(g, t, 256, 50); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w * 96 / 512, 1); s.position.set(x, y, z); return s; }
  doThi.add(chu('Gia nhiệt', GX + GW * 0.08, GY - 0.42, 0.2, 1.7)); doThi.add(chu('Giữ nhiệt', GX + GW * 0.4, GY - 0.42, 0.2, 1.7)); doThi.add(chu('Làm nguội', GX + GW * 0.83, GY - 0.42, 0.2, 1.7));
  var vach = U.box(0.04, GH + 0.4, 0.04, can(0xFFFFFF, { emissive: 0x888888 }), [GX, GY + GH / 2, -0.25]); doThi.add(vach);
  tt.add(U.box(13.2, 0.08, 4.4, can(0x1E262E), [-0.4, 0.04, 0]));
  // bốn đoạn: ba đoạn đầu vẽ lần lượt từng đường, đoạn cuối quét lại cả ba cùng lúc
  var DAI = 4.5, TONG = DAI * 4 + 1.5, buocHt = 0;
  var mNhan = [sT.material, sB.material, sC.material];
  function capNhat(tg) {
    var t = tg % TONG, b = Math.min(3, Math.floor(t / DAI)), p = Math.min(1, (t - b * DAI) / (DAI * 0.85)); buocHt = b;
    var uQ = p, c, i;
    for (c = 0; c < 3; c++) {
      var hien = b === 3 ? p : (c < b ? 1 : c === b ? p : 0);
      ong[c].m.geometry.setDrawRange(0, Math.floor(hien * 200) * 60); ong[c].m.visible = hien > 0.004;
      dauChay[c].visible = (b === 3 || c === b) && hien > 0.004; dauChay[c].position.copy(diem(c, hien));
      mNhan[c].emissiveIntensity = 0.15 + 1.1 * F[c](uQ);
    }
    vach.position.x = GX + GW * uQ;
    var nong = fT(uQ);
    for (i = 0; i < hoi.length; i++) { var v = (tg * 0.35 + i * 0.173) % 1, a = i * 2.39996; hoi[i].position.set(CX + Math.cos(a) * (1.75 + (i % 3) * 0.28), 0.5 + v * 3.4, Math.sin(a) * 1.45); hoi[i].scale.setScalar(Math.max(0.01, nong * (0.5 + 0.8 * Math.sin(PI * v)))); }
  }
  capNhat(DAI * 3 + 3);
  return {
    ten: 'Nhiệt độ tâm hộp khác nhiệt độ hơi và bao bì', camera: { pos: [-0.3, 5.0, 16.4], target: [-0.4, 2.15, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'tacnhan', ten: 'Tác nhân gia nhiệt (đường đỏ)', obj: tacNhan, neo: [CX - 2.4, 4.05, 0.9], tach: [-1.2, 0.8, 0], chucNang: 'Hơi nước hoặc nước nóng.' },
      { so: 2, id: 'baobi', ten: 'Bao bì (đường vàng)', obj: baoBi, neo: [CX - R - 0.15, cY - 0.45, 0.3], tach: [-1.3, 0, 0], chucNang: 'Bề mặt và bao bì nóng lên trước tâm.' },
      { so: 3, id: 'tam', ten: 'Tâm sản phẩm (đường xanh)', obj: tam, neo: [CX + 0.3, cY - 0.15, 1.0], tach: [0.6, 0.6, 1.4], chucNang: 'Tăng chậm hơn bề mặt, bao bì.' },
      { so: 4, id: 'sanpham', ten: 'Sản phẩm trong hộp', obj: hop, neo: [CX - 0.2, Y0 + 0.4, R - 0.1], tach: [0, 1.5, 0], chucNang: 'Nhận nhiệt qua bao bì.' },
      { so: 5, id: 'dothi', ten: 'Ba đường nhiệt độ theo thời gian', obj: doThi, neo: [GX + GW * 0.5, GY + GH + 0.5, -0.1], tach: [1.4, 0, 0], chucNang: 'Nhiệt độ tâm không phải hằng số.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function () { return buocHt; },
    chuThichMau: [['#FF5252', 'Tác nhân gia nhiệt'], ['#FFB300', 'Bề mặt, bao bì'], ['#40C4FF', 'Tâm sản phẩm']],
    buoc: [
      { ten: 'Tác nhân gia nhiệt: tăng nhanh, giữ cao, giảm khi làm nguội', pha: [], bp: 'tacnhan' },
      { ten: 'Bề mặt và bao bì nóng lên theo sau tác nhân', pha: [], bp: 'baobi' },
      { ten: 'Tâm hộp tăng chậm nhất', pha: [], bp: 'tam' },
      { ten: 'Nhiệt độ tâm tăng rồi giảm, nên phải theo dõi tâm', pha: [], bp: 'dothi' },
    ],
  };
};
