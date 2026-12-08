/* Mô hình: MẪU VÀ KHÔNG KHÍ LỆCH NHIỆT ĐỘ THÌ SỐ ĐO aw SAI – bài D008, Cảnh 5.2.
   NGUỒN BÀI (FDA 1984): chênh 0,1 °C giữa mẫu và không khí phía trên gây sai khoảng 0,005 aw; chênh 1 °C có thể lệch khoảng 0,05. Bài tính giả định: tương ớt đo 0,91, lệch 1 °C thì giá trị thật có thể
   trong khoảng 0,86–0,96, trùm qua 0,93 của C. botulinum.
   Cách vẽ của album: buồng đo kín có cốc mẫu, đầu cảm biến; thanh trượt độ lệch nhiệt; thanh khoảng bất định rộng đúng bằng ±0,05 × độ lệch (°C), quanh 0,91. Không vẽ chiều sai (bài không nêu). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['may-do-aw-lech-nhiet'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mHoi = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.55 });
  var i, k, XB = -3.2;
  var gBuong = new T.Group(), gMau = new T.Group(), gKhi = new T.Group(), gCB = new T.Group(), gKhoang = new T.Group(), tt = new T.Group();
  var than = new T.Mesh(new T.CylinderGeometry(2.1, 2.1, 2.9, 48, 1, true), mo(0xCFE8F5, 0.12)); than.position.set(XB, 2.2, 0); gBuong.add(than);
  var day = new T.Mesh(new T.CylinderGeometry(2.35, 2.45, 0.55, 48), can(0x37474F)); day.position.set(XB, 0.55, 0); gBuong.add(day);
  var nap = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 0.34, 48), mo(0x607D8B, 0.55)); nap.position.set(XB, 3.8, 0); gBuong.add(nap);
  var coc = new T.Mesh(new T.CylinderGeometry(1.35, 1.2, 0.8, 40, 1, true), mo(0xFFFFFF, 0.3)); coc.position.set(XB, 1.25, 0); gMau.add(coc);
  var matMau = can(0xD84315); var khoi = new T.Mesh(new T.CylinderGeometry(1.24, 1.16, 0.55, 40), matMau); khoi.position.set(XB, 1.14, 0); gMau.add(khoi);
  var hoi = []; for (k = 0; k < 32; k++) { var s = U.sphere(0.09, mHoi, [0, 0, 0]); gKhi.add(s); hoi.push(s); }
  var khiM = new T.Mesh(new T.CylinderGeometry(2.0, 2.0, 1.7, 48), mo(0x4FC3F7, 0.07)); khiM.position.set(XB, 2.6, 0); gKhi.add(khiM);
  gCB.add(U.tube([XB, 3.95, 0], [XB, 3.05, 0], 0.22, mKim)); gCB.add(U.box(0.8, 0.32, 0.8, can(0x263238), [XB, 2.95, 0])); gCB.add(U.tube([XB, 3.95, 0], [XB, 4.5, 0], 0.07, mKim));
  /* thước 0,80–1,00 */
  var X0 = 0.1, X1 = 7.1, YT = 2.1; function X(a) { return X0 + (X1 - X0) * (a - 0.8) / 0.2; }
  function nhan(w, t, mau, co) { var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = ''; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 8, 1); s.userData.viet = function (v) { if (v === cu) return; cu = v; c.clearRect(0, 0, 1024, 128); c.fillStyle = mau; c.font = 'bold ' + (co || 70) + 'px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 512, 66); tex.needsUpdate = true; }; if (t) s.userData.viet(t); return s; }
  gKhoang.add(U.box(X1 - X0 + 0.3, 0.2, 0.7, can(0x455A64), [(X0 + X1) / 2, YT, 0]));
  [0.8, 0.85, 0.9, 0.95, 1.0].forEach(function (a) { gKhoang.add(U.box(0.04, 0.45, 0.72, can(0xECEFF1), [X(a), YT + 0.05, 0])); var s = nhan(2.4, a.toFixed(2).replace('.', ','), '#ECEFF1', 84); s.position.set(X(a), YT - 0.65, 0.4); gKhoang.add(s); });
  gKhoang.add(U.box(0.09, 2.3, 0.75, can(0xFFB300, { emissive: 0xFF8F00, emissiveIntensity: 0.7 }), [X(0.93), YT + 1.15, 0])); var n93 = nhan(3.4, '0,93 C. botulinum', '#FFD54F'); n93.position.set(X(0.93) + 0.6, YT + 2.55, 0.3); gKhoang.add(n93);
  var thanh = U.box(1, 0.5, 0.8, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.4, transparent: true, opacity: 0.75 }), [X(0.91), YT + 0.55, 0]); gKhoang.add(thanh);
  var kimDo = U.sphere(0.22, can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.6 }), [X(0.91), YT + 0.55, 0.45]); gKhoang.add(kimDo);
  var kq = nhan(7.4, '', '#FFFFFF', 60); kq.position.set(3.6, YT + 3.45, 0.3); gKhoang.add(kq);
  tt.add(U.box(13.5, 0.08, 4.8, can(0x1E262E), [1.4, 0.25, 0]));
  var st = { w: 1.75 };
  function capNhat(tg, e, val) {
    var lech = (val ? val.lech : 10) / 10, nua = 0.05 * lech;
    var w = Math.max(0.06, X(0.91 + nua) - X(0.91 - nua)); st.w += (w - st.w) * 0.2; thanh.scale.x = st.w;
    kq.userData.viet(lech === 0 ? 'đo 0,91 ở nhiệt độ cân bằng' : 'có thể từ ' + (0.91 - nua).toFixed(2).replace('.', ',') + ' đến ' + (0.91 + nua).toFixed(2).replace('.', ','));
    matMau.emissive.setHex(0xFF3D00); matMau.emissiveIntensity = Math.min(0.55, lech * 0.28);
    hoi.forEach(function (h, k) { var a = k * 2.399963 + tg * (0.5 + (k % 5) * 0.1), r = 1.75 * Math.sqrt((k + 0.5) / 32); h.position.set(XB + Math.cos(a) * r, 1.9 + ((k * 0.754877 + Math.sin(tg * 0.7 + k) * 0.06 + 1) % 1) * 1.45, Math.sin(a) * r); });
  }
  capNhat(0, 0, { lech: 10 });
  return {
    ten: 'Lệch nhiệt làm sai số đo aw', camera: { pos: [2.2, 6.4, 17.0], target: [1.4, 2.7, 0] }, khoangCachMax: 25,
    dieuKhien: [{ id: 'lech', nhan: 'Chênh nhiệt giữa mẫu và không khí', min: 0, max: 10, buoc: 1, mac: 10, don: '', chu: function (v) { return (v / 10).toFixed(1).replace('.', ',') + ' °C → sai khoảng ' + (0.005 * v).toFixed(3).replace('.', ','); } }],
    boPhan: [
      { so: 1, id: 'buong', ten: 'Buồng đo kín', obj: gBuong, neo: [XB - 2.2, 3.3, 0.8], tach: [-1.6, 0, 0], chucNang: 'Máy chờ cân bằng rồi đọc không khí phía trên mẫu.' },
      { so: 2, id: 'mau', ten: 'Mẫu tương ớt (giả định)', obj: gMau, neo: [XB - 1.4, 1.2, 1.5], tach: [0, -0.2, 2.6], chucNang: 'Lệch nhiệt với không khí thì số đo sai.' },
      { so: 3, id: 'khi', ten: 'Không khí phía trên mẫu', obj: gKhi, neo: [XB + 1.8, 2.7, 1.0], tach: [0, 1.6, 1.8], chucNang: 'Phải cân bằng nhiệt với mẫu.' },
      { so: 4, id: 'cambien', ten: 'Cảm biến', obj: gCB, neo: [XB + 0.2, 4.6, 0.2], tach: [0, 1.5, 0], chucNang: 'Đọc trạng thái không khí trong buồng.' },
      { so: 5, id: 'khoang', ten: 'Khoảng giá trị có thể', obj: gKhoang, neo: [7.0, YT + 0.6, 0.5], tach: [1.0, 0, 0], chucNang: 'Gần vạch ngưỡng thì phải kiểm soát nhiệt chặt.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Khoảng bất định'], ['#FFB300', 'Ngưỡng 0,93']],
    buoc: [
      { ten: 'Chênh 0,1 °C sai khoảng 0,005 aw', pha: [], bp: 'khi' },
      { ten: 'Chênh 1 °C có thể lệch khoảng 0,05', pha: [], bp: 'mau' },
      { ten: 'Khoảng trùm qua 0,93 thì không kết luận an toàn, phải đo lại', pha: [], bp: 'khoang' },
    ],
  };
};
