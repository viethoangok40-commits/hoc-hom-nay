/* Mô hình: THIẾT BỊ CHẦN DẠNG ĐƯỜNG HẦM – bài CNTP-Ngay09, Cảnh 3.3.
   NGUỒN BÀI (ảnh slide chỉ có số 1–10, chưa có bảng chú thích): đường hầm chia các vùng, phễu nạp (mũi tên 9 đi vào), băng tải ngang, hàng vòi phun phía trên một vùng, mũi tên hướng xuống ở vùng cuối,
   đường ống phía dưới (5), đầu ra (10). Chỉ chắc 9 là chỗ nạp và 10 là chỗ ra; thiết bị làm việc liên tục.
   Cách vẽ của album: vị trí các vùng theo mô tả; KHÔNG đặt tên công dụng cho vùng chưa có chú thích. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['duong-ham-chan-bang-tai'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.2, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mGiot = can(0x81D4FA, { emissive: 0x29B6F6, emissiveIntensity: 0.6 });
  var i, k, Y = 2.0;
  var gNap = new T.Group(), gHam = new T.Group(), gBang = new T.Group(), gVoi = new T.Group(), gXuong = new T.Group(), gOng = new T.Group(), gRa = new T.Group(), gNL = new T.Group(), tt = new T.Group();
  gHam.add(U.box(10.4, 2.4, 0.08, mo(0xB0BEC5, 0.18), [0, 3.0, -1.2])); gHam.add(U.box(10.4, 0.14, 2.5, mo(0xB0BEC5, 0.28), [0, 4.25, 0])); [-5.2, -2.2, 0.8, 3.2, 5.2].forEach(function (x) { gHam.add(U.box(0.08, 1.3, 2.5, mo(0x90A4AE, 0.32), [x, 3.55, 0])); });
  gBang.add(U.box(12, 0.12, 1.9, can(0x546E7A, { metalness: 0.6 }), [0, Y, 0])); for (i = 0; i < 20; i++) { var cl = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 2.0, 16), mKim); cl.rotation.x = Math.PI / 2; cl.position.set(-5.9 + i * 0.62, Y - 0.2, 0); gBang.add(cl); }
  var thanh = []; for (i = 0; i < 30; i++) { var th = U.box(0.06, 0.05, 1.9, mKim, [0, Y + 0.09, 0]); gBang.add(th); thanh.push(th); }
  var pheu = new T.Mesh(new T.CylinderGeometry(1.05, 0.4, 1.4, 4, 1, true), mo(0xFFB74D, 0.5)); pheu.position.set(-5.9, 4.0, 0); pheu.rotation.y = Math.PI / 4; gNap.add(pheu);
  gVoi.add(U.tube([-1.8, 3.85, 0], [0.5, 3.85, 0], 0.13, mKim)); for (i = 0; i < 5; i++) { var n = new T.Mesh(new T.ConeGeometry(0.16, 0.3, 14), mKim); n.position.set(-1.65 + i * 0.5, 3.62, 0); gVoi.add(n); }
  var giot = []; for (k = 0; k < 50; k++) { var d = U.sphere(0.07, mGiot, [0, 0, 0]); gVoi.add(d); giot.push(d); }
  var muiX = []; for (i = 0; i < 6; i++) { var m = new T.Mesh(new T.ConeGeometry(0.16, 0.5, 14), can(0xFF8A65, { emissive: 0xE64A19, emissiveIntensity: 0.55 })); m.rotation.x = Math.PI; gXuong.add(m); muiX.push(m); }
  gOng.add(U.tube([-4.6, 0.75, 0.6], [4.6, 0.75, 0.6], 0.2, mKim)); [-3.7, -0.7, 2.0].forEach(function (x) { gOng.add(U.tube([x, 0.75, 0.6], [x, Y - 0.35, 0.6], 0.14, mKim)); });
  var khay = U.box(1.6, 0.14, 2.0, can(0x81C784), [6.7, 1.05, 0]); gRa.add(khay); var doc = U.box(1.1, 0.1, 1.8, mKim, [6.15, 1.55, 0]); doc.rotation.z = -0.75; gRa.add(doc);
  var nl = []; for (k = 0; k < 34; k++) { var s = U.sphere(0.19, can(0x7CB342), [0, 0, 0]); gNL.add(s); nl.push(s); }
  function so(t, x, y, g) { var cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = '#FFE082'; c.font = 'bold 90px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 64, 68); var sp = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); sp.scale.set(0.8, 0.8, 1); sp.position.set(x, y, 1.35); g.add(sp); }
  so('9', -5.9, 5.0, gNap); so('10', 6.8, 1.9, gRa); so('5', 4.9, 0.75, gOng);
  tt.add(U.box(15.5, 0.1, 4.6, can(0x1E262E), [0.4, 0.3, 0]));
  function capNhat(tg) {
    nl.forEach(function (s, k) {
      var u = (tg * 0.06 + k / 34) % 1, x, y, z = ((k * 0.618) % 1 - 0.5) * 1.4;
      if (u < 0.08) { x = -5.9; y = 4.6 - u / 0.08 * 2.4; } else if (u < 0.9) { x = -5.9 + (u - 0.08) / 0.82 * 11.7; y = Y + 0.28; } else { var f = (u - 0.9) / 0.1; x = 5.8 + f * 1.1; y = Y + 0.28 - f * 0.95; }
      s.position.set(x, y, z); s.material.color.setHex(x > -1.8 ? 0x558B2F : 0x7CB342);
    });
    giot.forEach(function (d, k) { var v = (tg * 1.1 + k / 50) % 1; d.position.set(-1.65 + (k % 5) * 0.5 + (v * 0.12) * ((k % 3) - 1), 3.5 - v * 1.35, ((k * 0.37) % 1 - 0.5) * 1.2 * v); });
    muiX.forEach(function (m, i) { var v = (tg * 0.7 + i / 6) % 1; m.position.set(3.7 + (i % 3) * 0.55, 3.8 - v * 1.2, i < 3 ? 0.5 : -0.5); });
    thanh.forEach(function (th, i) { th.position.x = -6 + ((i * 0.4 + tg * 0.7) % 12); });
  }
  capNhat(0);
  return {
    ten: 'Chần dạng đường hầm', camera: { pos: [2.2, 7.0, 15.6], target: [0.4, 2.5, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'nap', ten: 'Phễu nạp (9)', obj: gNap, neo: [-6.6, 4.4, 0.5], tach: [-1.4, 1.2, 0], chucNang: 'Nguyên liệu đi vào.' },
      { so: 2, id: 'ham', ten: 'Đường hầm chia vùng', obj: gHam, neo: [2.0, 4.4, 0.8], tach: [0, 1.8, 0], chucNang: 'Các vùng đánh số trên slide, chưa có bảng chú thích.' },
      { so: 3, id: 'bang', ten: 'Băng tải ngang', obj: gBang, neo: [-3.4, Y - 0.2, 1.1], tach: [0, -0.5, 2.0], chucNang: 'Đưa nguyên liệu qua máy: làm việc liên tục.' },
      { so: 4, id: 'voiphun', ten: 'Hàng vòi phun', obj: gVoi, neo: [-0.6, 3.9, 0.4], tach: [0, 1.6, 1.6], chucNang: 'Phun phía trên một vùng của đường hầm.' },
      { so: 5, id: 'huongxuong', ten: 'Vùng có mũi tên hướng xuống', obj: gXuong, neo: [4.3, 3.9, 0.6], tach: [1.2, 1.4, 0], chucNang: 'Slide vẽ mũi tên đi xuống, chưa ghi tác nhân.' },
      { so: 6, id: 'ong', ten: 'Đường ống phía dưới (5)', obj: gOng, neo: [-4.2, 0.75, 0.8], tach: [0, -0.7, 1.4], chucNang: 'Có trên hình slide, công dụng chưa ghi.' },
      { so: 7, id: 'ra', ten: 'Đầu ra (10)', obj: gRa, neo: [7.2, 1.2, 0.8], tach: [1.6, 0, 0], chucNang: 'Nguyên liệu đi ra.' },
    ],
    trangTri: [tt, gNL], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#7CB342', 'Nguyên liệu'], ['#81D4FA', 'Phun']],
    buoc: [
      { ten: 'Nạp nguyên liệu ở 9', pha: [], bp: 'nap' },
      { ten: 'Băng tải đưa qua các vùng liên tục', pha: [], bp: 'bang' },
      { ten: 'Ra ở 10; các số còn lại cần xem lại chú thích', pha: [], bp: 'ra' },
    ],
  };
};
