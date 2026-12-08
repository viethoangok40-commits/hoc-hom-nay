/* Mô hình: PHÂN LUỒNG MỘT CHIỀU TỪ VÙNG BẨN SANG VÙNG SẠCH – bài CNTP-Ngay04, Cảnh 4.2 (thay hoạt hình 2D "q4-phan-luong-mot-chieu").
   NGUỒN BÀI (slide GMP 3.3.3): biệt lập khu xử lý nguyên liệu thô (vùng bẩn) với khu đóng gói thành phẩm (vùng sạch); sản phẩm không đi ngược chiều.
   Giới hạn như bài: slide không có mặt bằng, không nêu cách ngăn hay đường đi của người, không khí; tường và cửa chuyển là cách vẽ của album. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['xuong-mot-chieu'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.55 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mDo = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.65 }), mXanh = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.6 });
  var i, k;
  var gBan = new T.Group(), gSach = new T.Group(), gTuong = new T.Group(), gSP = new T.Group(), gNguoc = new T.Group(), tt = new T.Group();
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau; c.font = 'bold 66px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 384, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); return s; }
  gBan.add(U.box(6.4, 0.2, 5.6, can(0x8D6E63), [-3.4, 0.35, 0])); gSach.add(U.box(6.4, 0.2, 5.6, can(0xB0D7E8), [3.4, 0.35, 0]));
  gBan.add(U.box(6.4, 2.4, 0.12, mo(0xA1887F, 0.4), [-3.4, 1.65, -2.8])); gSach.add(U.box(6.4, 2.4, 0.12, mo(0x81D4FA, 0.3), [3.4, 1.65, -2.8]));
  var s1 = nhan('vùng bẩn: nguyên liệu thô', 5.6, '#FFCCBC'); s1.position.set(-2.6, 3.35, -2.6); gBan.add(s1);
  var s2 = nhan('vùng sạch: đóng gói', 5.0, '#B3E5FC'); s2.position.set(2.8, 3.35, -2.6); gSach.add(s2);
  /* bồn rửa bên bẩn, máy đóng gói bên sạch */
  var bon = new T.Mesh(new T.BoxGeometry(2.0, 0.9, 1.4), mo(0x90CAF9, 0.45)); bon.position.set(-4.0, 1.35, 0); gBan.add(bon);
  gSach.add(U.box(1.8, 1.4, 1.5, mo(0x78909C, 0.6), [3.8, 2.05, 0]));
  /* tường ngăn có cửa chuyển */
  gTuong.add(U.box(0.18, 2.6, 2.0, mo(0xECEFF1, 0.45), [0, 1.75, -1.8])); gTuong.add(U.box(0.18, 2.6, 2.0, mo(0xECEFF1, 0.45), [0, 1.75, 1.8])); gTuong.add(U.box(0.2, 1.0, 1.6, mo(0xECEFF1, 0.45), [0, 2.55, 0]));
  for (i = 0; i < 20; i++) { var cl = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 1.2, 14), mKim); cl.rotation.x = Math.PI / 2; cl.position.set(-6.0 + i * 0.63, 0.82, 0); tt.add(cl); }
  var sp = []; for (k = 0; k < 9; k++) { var g = new T.Group(); var m = can(0x8D6E63); g.add(U.box(0.55, 0.45, 0.6, m, [0, 0, 0])); var bui = []; for (i = 0; i < 5; i++) { var d = U.sphere(0.07, can(0x4E342E), [(i % 3 - 1) * 0.17, 0.25, (i % 2) * 0.2 - 0.1]); g.add(d); bui.push(d); } gSP.add(g); sp.push({ g: g, m: m, bui: bui }); }
  /* mũi tên ngược chiều bị gạch */
  gNguoc.add(U.tube([2.6, 1.2, 2.2], [-2.0, 1.2, 2.2], 0.09, mDo)); var c = new T.Mesh(new T.ConeGeometry(0.24, 0.5, 18), mDo); c.rotation.z = Math.PI / 2; c.position.set(-2.2, 1.2, 2.2); gNguoc.add(c);
  var x1 = U.box(1.5, 0.16, 0.16, mDo, [0.3, 1.2, 2.45]); x1.rotation.z = 0.8; gNguoc.add(x1); var x2 = U.box(1.5, 0.16, 0.16, mDo, [0.3, 1.2, 2.45]); x2.rotation.z = -0.8; gNguoc.add(x2);
  for (i = 0; i < 4; i++) { var mt = new T.Mesh(new T.ConeGeometry(0.22, 0.46, 18), mXanh); mt.rotation.z = -Math.PI / 2; mt.position.set(-4.0 + i * 2.6, 0.55, 1.5); tt.add(mt); }
  tt.add(U.box(14.5, 0.08, 7, can(0x1E262E), [0, 0.18, 0]));
  function capNhat(tg) {
    sp.forEach(function (o, k) { var u = (tg * 0.07 + k / 9) % 1, x = -6.0 + u * 12.0; o.g.position.set(x, 1.18, 0); var rua = x > -3.3; o.m.color.setHex(x > 3.2 ? 0x29B6F6 : rua ? 0xFFCC80 : 0x8D6E63); o.bui.forEach(function (d) { d.visible = !rua; }); });
    var nhay = 0.6 + 0.4 * Math.abs(Math.sin(tg * 2.5)); gNguoc.children.forEach(function (m) { m.material.emissiveIntensity = nhay; });
  }
  capNhat(0);
  return {
    ten: 'Xưởng phân luồng một chiều', camera: { pos: [1.6, 9.2, 14.6], target: [0, 1.5, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'ban', ten: 'Vùng bẩn', obj: gBan, neo: [-6.4, 1.4, 1.6], tach: [-2.0, 0, 0], chucNang: 'Xử lý nguyên liệu thô.' },
      { so: 2, id: 'tuong', ten: 'Ngăn cách hai khu', obj: gTuong, neo: [0, 3.15, 1.8], tach: [0, 1.8, 0], chucNang: 'Biệt lập khu bẩn và khu sạch.' },
      { so: 3, id: 'sach', ten: 'Vùng sạch', obj: gSach, neo: [6.4, 1.4, 1.6], tach: [2.0, 0, 0], chucNang: 'Đóng gói thành phẩm.' },
      { so: 4, id: 'sanpham', ten: 'Sản phẩm đi một chiều', obj: gSP, neo: [-1.8, 1.6, 0.4], tach: [0, 1.6, 0], chucNang: 'Đi từ vùng bẩn sang vùng sạch.' },
      { so: 5, id: 'nguoc', ten: 'Không đi ngược chiều', obj: gNguoc, neo: [1.6, 1.4, 2.5], tach: [0, 0, 2.0], chucNang: 'Ngăn ô nhiễm chéo.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Chiều đúng'], ['#EF5350', 'Chiều bị cấm']],
    buoc: [
      { ten: 'Hai khu biệt lập: vùng bẩn và vùng sạch', pha: [], bp: 'tuong' },
      { ten: 'Sản phẩm đi một chiều từ bẩn sang sạch', pha: [], bp: 'sanpham' },
      { ten: 'Không đi ngược chiều', pha: [], bp: 'nguoc' },
    ],
  };
};
