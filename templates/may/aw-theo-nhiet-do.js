/* Mô hình: aw TĂNG THEO NHIỆT ĐỘ – bài D008, Cảnh 2.3.
   NGUỒN BÀI (FDA 1984): hoạt độ nước tăng theo nhiệt độ; aw không phải hằng số của sản phẩm; báo cáo aw luôn kèm nhiệt độ đo (ví dụ nghiên cứu thanh protein đo ở 25 °C).
   Cách vẽ của album (không phải số đo): hộp kín có mẫu; thanh trượt nhiệt độ; phân tử chuyển động nhanh hơn và số phân tử ở pha hơi tăng nhẹ. KHÔNG hiển thị giá trị aw vì bài không cho độ lớn của
   mức tăng, và aw là TỶ SỐ với áp suất hơi nước tinh khiết cùng nhiệt độ (Cảnh 2.1), nên số hạt hơi chỉ là hình ảnh, không đọc ra aw. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['aw-theo-nhiet-do'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mH = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.55 }), mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 });
  var i, k, X = -1.3;
  var gHop = new T.Group(), gMau = new T.Group(), gHoi = new T.Group(), gNK = new T.Group(), gNhan = new T.Group(), tt = new T.Group();
  gHop.add(U.box(6.2, 0.16, 3.2, mKim, [X, 0.75, 0])); gHop.add(U.box(6.2, 3.8, 0.06, mo(0xCFE8F5, 0.07), [X, 2.7, -1.6])); gHop.add(U.box(0.07, 3.8, 3.2, mo(0xCFE8F5, 0.2), [X - 3.1, 2.7, 0])); gHop.add(U.box(0.07, 3.8, 3.2, mo(0xCFE8F5, 0.2), [X + 3.1, 2.7, 0])); gHop.add(U.box(6.35, 0.14, 3.35, mo(0x90A4AE, 0.32), [X, 4.65, 0]));
  var nuong = can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.3 }); for (i = 0; i < 4; i++) tt.add(U.tube([X - 2.8, 0.45, -1.1 + i * 0.73], [X + 2.8, 0.45, -1.1 + i * 0.73], 0.07, nuong));
  gMau.add(U.box(4.2, 0.9, 2.2, can(0xC8955C), [X, 1.3, 0])); for (k = 0; k < 24; k++) gMau.add(U.sphere(0.1, mH, [X - 1.9 + (k % 8) * 0.54, 1.1 + Math.floor(k / 8) * 0.28, 1.13]));
  var hoi = []; for (k = 0; k < 56; k++) { var s = U.sphere(0.1, mH, [0, 0, 0]); gHoi.add(s); hoi.push({ m: s, x: (k * 0.618034) % 1, y: (k * 0.754877) % 1, z: (k * 0.569) % 1, v: 0.5 + ((k * 0.381) % 1) }); }
  var XN = 3.6;
  var ong = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 3.4, 24, 1, true), mo(0xFFFFFF, 0.2)); ong.position.set(XN, 2.75, 0); gNK.add(ong); gNK.add(U.sphere(0.46, can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 }), [XN, 1.0, 0]));
  var cot = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 1, 18), can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 })); cot.geometry.translate(0, 0.5, 0); cot.position.set(XN, 1.2, 0); gNK.add(cot);
  for (i = 0; i <= 10; i++) gNK.add(U.box(i % 5 ? 0.18 : 0.32, 0.03, 0.03, can(0xECEFF1), [XN + 0.42, 1.55 + i * 0.28, 0]));
  var cv = document.createElement('canvas'); cv.width = 640; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
  var nh = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); nh.scale.set(3.6, 0.72, 1); nh.position.set(2.6, 5.35, 0.4); gNhan.add(nh);
  function viet(s) { if (s === cu) return; cu = s; c.clearRect(0, 0, 640, 128); c.fillStyle = '#FFE082'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 320, 66); tex.needsUpdate = true; }
  tt.add(U.box(11, 0.08, 5, can(0x1E262E), [0.3, 0.2, 0]));
  var st = { t: null, s: 0 };
  function capNhat(tg, e, val) {
    var t = val ? val.nhiet : 25, f = (t - 5) / 40, dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.s += dt * (0.35 + 1.5 * f);
    var soHoi = Math.round(24 + 28 * f);
    hoi.forEach(function (h, k) { h.m.visible = k < soHoi; var u = Math.abs(((h.x + st.s * 0.17 * h.v) % 2) - 1), v = Math.abs(((h.y + st.s * 0.23 * h.v) % 2) - 1), w = Math.abs(((h.z + st.s * 0.13 * h.v) % 2) - 1); h.m.position.set(X - 2.9 + u * 5.8, 2.0 + v * 2.45, -1.4 + w * 2.8); });
    cot.scale.y = 0.5 + 2.7 * f; nuong.emissiveIntensity = 0.1 + 1.1 * f; viet('đo ở ' + Math.round(t) + ' °C');
  }
  capNhat(0, 0, { nhiet: 25 });
  return {
    ten: 'aw đổi theo nhiệt độ', camera: { pos: [2.0, 5.8, 15.0], target: [1.1, 2.8, 0] }, khoangCachMax: 22,
    dieuKhien: [{ id: 'nhiet', nhan: 'Nhiệt độ đo', min: 5, max: 45, buoc: 1, mac: 25, don: ' °C' }],
    boPhan: [
      { so: 1, id: 'hop', ten: 'Hộp kín', obj: gHop, neo: [X - 3.1, 4.2, 0.9], tach: [-1.4, 0.6, 0], chucNang: 'Giữ mẫu và hơi nước cân bằng với nhau.' },
      { so: 2, id: 'mau', ten: 'Sản phẩm', obj: gMau, neo: [X - 2.1, 1.3, 1.2], tach: [0, -0.2, 2.2], chucNang: 'aw không phải hằng số của sản phẩm.' },
      { so: 3, id: 'hoi', ten: 'Hơi nước (hình ảnh)', obj: gHoi, neo: [X + 1.6, 3.8, 1.4], tach: [0, 1.4, 1.4], chucNang: 'Nhiệt tăng thì nước rời mẫu nhiều hơn.' },
      { so: 4, id: 'nhietke', ten: 'Nhiệt kế', obj: gNK, neo: [XN + 0.55, 2.7, 0.3], tach: [1.4, 0, 0], chucNang: 'Hoạt độ nước tăng theo nhiệt độ (FDA 1984).' },
      { so: 5, id: 'nhan', ten: 'Ghi nhiệt độ cùng con số aw', obj: gNhan, neo: [3.6, 5.75, 0.4], tach: [0.8, 0.8, 0], chucNang: 'Báo cáo aw luôn kèm nhiệt độ đo.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Phân tử nước'], ['#E53935', 'Nhiệt độ']],
    buoc: [
      { ten: 'Hoạt độ nước tăng theo nhiệt độ', pha: [], bp: 'nhietke' },
      { ten: 'aw không phải hằng số của sản phẩm', pha: [], bp: 'mau' },
      { ten: 'Báo cáo aw luôn kèm nhiệt độ đo', pha: [], bp: 'nhan' },
    ],
  };
};
