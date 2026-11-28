/* Mô hình: CHẦN BẰNG HƠI NƯỚC, BẢY BỘ PHẬN – bài CNTP-Ngay05, Cảnh 2.3 (thay hoạt hình 2D q5-chan-hoi-nuoc).
   NGUỒN BÀI: slide "Hệ thống thiết bị chần bằng hơi nước": 1 thiết bị nâng nạp nguyên liệu vào vùng gia nhiệt; 2 đường hầm gia nhiệt bằng hơi nước; 3 thiết bị nâng nơi xảy ra chần; 4 vùng làm nguội; 5 cửa nạp nguyên liệu; 6 cửa nạp hơi; 7 cửa tháo sản phẩm. Số trên mô hình là số của slide.
   Cách vẽ của album (không theo hình trên slide, không phải số đo): thiết bị nâng vẽ thành băng nghiêng, vị trí, kích thước, hình đường hầm và vùng làm nguội; luồng hơi và luồng khí làm nguội là minh họa (không khí lạnh tuần hoàn: Cần kiểm tra). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['chan-hoi-duong-ham'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, PI = U.PI;
  var ink = function (o) { return M.inox(Object.assign({ roughness: 0.28, side: T.DoubleSide }, o || {})); };
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.35, roughness: 0.42 }, o || {})); }
  var V = function (a) { return new T.Vector3(a[0], a[1], a[2]); }, i;
  // đường đi của nguyên liệu: nạp (thấp, trái) → nâng 1 → đường hầm 2 (cao) → nâng 3 → làm nguội 4 → cửa tháo (phải)
  var DUONG = [[-4.5, -1.35], [-3.7, -1.35], [-2.5, 0.35], [-0.2, 0.35], [0.9, 0.35], [2.0, 1.05], [2.7, 0.3], [3.5, -0.65], [4.2, -0.65], [4.75, -1.5]].map(function (q) { return V([q[0], q[1], 0]); });
  var curve = new T.CatmullRomCurve3(DUONG, false, 'catmullrom', 0.05);
  function bang(a, b, mau) { var g = new T.Group(), d = b.clone().sub(a), L = d.length(), goc = Math.atan2(d.y, d.x), mid = a.clone().add(b).multiplyScalar(0.5);
    [-0.6, 0.6].forEach(function (z) { var r = U.box(L, 0.09, 0.07, can(mau), [mid.x, mid.y - 0.16, z]); r.rotation.z = goc; g.add(r); });
    for (var k = 0; k <= L / 0.17; k++) { var p = a.clone().addScaledVector(d, Math.min(1, k * 0.17 / L)), s = U.box(0.08, 0.04, 1.14, M.inox({ roughness: 0.35 }), [p.x, p.y - 0.13, 0]); s.rotation.z = goc; g.add(s); }
    [a, b].forEach(function (p) { g.add(U.cyl(0.13, 1.3, can(0x4A5866), [p.x, p.y - 0.27, 0], 'z')); });
    return g; }
  var nang1 = bang(V([-3.7, -1.35, 0]), V([-2.5, 0.35, 0]), 0xE0903A);
  var ham = new T.Group();
  var vo = new T.Mesh(new T.CylinderGeometry(0.95, 0.95, 2.7, 40, 1, true, 0, PI * 2), ink({ roughness: 0.32 })); vo.rotation.z = PI / 2; vo.position.set(-1.15, 0.5, 0); vo.userData.xuyen = 0.18; ham.add(vo);
  [-2.5, -1.6, -0.7, 0.2].forEach(function (x) { ham.add(U.torus(0.95, 0.05, M.inox(), [x, 0.5, 0], 'x')); });
  ham.add(bang(V([-2.45, 0.35, 0]), V([0.2, 0.35, 0]), 0x77838F));
  var nang3 = bang(V([0.45, 0.35, 0]), V([2.0, 1.05, 0]), 0xC9502E);
  var nguoi = new T.Group(); var hop = U.box(1.9, 1.5, 1.7, M.nuoc(0x6FB8FF, 0.16), [3.15, 0.35, 0]); hop.castShadow = false; nguoi.add(hop);
  [-0.4, 1.1].forEach(function (y) { [-0.85, 0.85].forEach(function (z) { nguoi.add(U.box(1.95, 0.06, 0.06, can(0x2F86C9), [3.15, y, z])); }); });
  [2.2, 4.1].forEach(function (x) { [-0.85, 0.85].forEach(function (z) { nguoi.add(U.box(0.06, 1.55, 0.06, can(0x2F86C9), [x, 0.35, z])); }); });
  [2.75, 3.55].forEach(function (x) { nguoi.add(U.cyl(0.3, 0.14, ink(), [x, 1.2, 0], 'y')); nguoi.add(U.box(0.5, 0.025, 0.08, can(0x2F86C9), [x, 1.3, 0])); });
  nguoi.add(bang(V([2.2, 0.95, 0]), V([3.55, -0.65, 0]), 0x77838F)); nguoi.add(bang(V([3.55, -0.65, 0]), V([4.25, -0.65, 0]), 0x77838F));
  var nap = new T.Group(); var ph = U.cone(0.32, 0.75, 0.7, ink(), [-4.5, -0.55, 0], 'y', true, 32); nap.add(ph); nap.add(U.torus(0.75, 0.05, can(0xE0903A), [-4.5, -0.2, 0], 'y')); nap.add(bang(V([-4.7, -1.35, 0]), V([-3.75, -1.35, 0]), 0x77838F));
  var hoi = new T.Group(); hoi.add(U.tube([-1.15, 2.55, -0.2], [-1.15, 1.4, -0.2], 0.17, can(0xB8452E))); hoi.add(U.tube([-2.2, 2.55, -0.2], [-1.15, 2.55, -0.2], 0.17, can(0xB8452E))); hoi.add(U.sphere(0.17, can(0xB8452E), [-1.15, 2.55, -0.2])); hoi.add(U.torus(0.2, 0.06, M.inox(), [-1.15, 1.52, -0.2], 'y')); hoi.add(U.torus(0.24, 0.04, can(0xE5484D), [-1.75, 2.88, -0.2], 'z'));
  var thao = new T.Group(); var mang = U.box(0.95, 0.07, 1.1, ink(), [4.6, -1.15, 0]); mang.rotation.z = -0.95; thao.add(mang); [-0.58, 0.58].forEach(function (z) { var tm = U.box(0.95, 0.24, 0.05, ink(), [4.62, -1.06, z]); tm.rotation.z = -0.95; thao.add(tm); }); thao.add(U.cyl(0.55, 0.55, ink({ roughness: 0.4 }), [4.9, -1.98, 0], 'y', true));
  // nguyên liệu đổi màu: tươi → nóng trong hầm → nguội
  var NF = 16, mieng = [], c0 = new T.Color(0x6FCF3F).convertSRGBToLinear(), cNong = new T.Color(0xFF8A2A).convertSRGBToLinear(), c1 = new T.Color(0x3E9E52).convertSRGBToLinear(), nl = new T.Group();
  for (i = 0; i < NF; i++) { var g = new T.Group(), mm = can(0x6FCF3F, { metalness: 0, roughness: 0.6 }); for (var k = 0; k < 3; k++) { var q = U.sphere(0.12, mm, [((k % 2) - 0.5) * 0.14, 0.03, (k - 1) * 0.3]); g.add(q); } g.userData.m = mm; nl.add(g); mieng.push(g); }
  var mHoi = new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.42, roughness: 1, depthWrite: false }), may = [];
  for (i = 0; i < 46; i++) { var h = U.sphere(0.12, mHoi, [0, 0, 0]); h.castShadow = false; may.push(h); hoi.add(h); }
  var mKhi = can(0x8FD3FF, { emissive: 0x2E8FD0, emissiveIntensity: 0.8 }), khi = [];
  for (i = 0; i < 12; i++) { var m = U.cone(0.07, 0.004, 0.2, mKhi, [0, 0, 0], 'y', false, 10); m.rotation.x = PI; khi.push(m); nguoi.add(m); }
  var tt = new T.Group(); tt.add(nl); tt.add(U.box(11.4, 0.07, 3.8, can(0x1B232C), [0.1, -2.34, 0]));
  [[-3.1, -1.7], [-1.9, -0.85], [0.1, -0.85], [1.5, -0.55], [3.3, -1.35]].forEach(function (q) { [-0.55, 0.55].forEach(function (z) { var h = q[1] + 2.3; tt.add(U.box(0.1, h, 0.1, can(0x39485A), [q[0], -2.3 + h / 2, z])); }); });
  var DAI = 4;
  function capNhat(tg) {
    for (var i = 0; i < NF; i++) { var v = (i / NF + tg * 0.045) % 1, p = curve.getPointAt(v), d = curve.getTangentAt(v); mieng[i].position.copy(p); mieng[i].rotation.z = Math.atan2(d.y, d.x); var col = mieng[i].userData.m.color; if (v < 0.22) col.copy(c0); else if (v < 0.55) col.copy(c0).lerp(cNong, Math.min(1, (v - 0.22) / 0.2)); else col.copy(cNong).lerp(c1, Math.min(1, (v - 0.58) / 0.18 > 0 ? (v - 0.58) / 0.18 : 0)); }
    for (i = 0; i < may.length; i++) { var u = (tg * 0.35 + i * 0.137) % 1, x = -2.35 + ((i * 0.618) % 1) * 2.4, xx = -1.15 + (x + 1.15) * Math.min(1, u * 1.8); may[i].position.set(xx, 1.25 - u * 1.15 + Math.sin(tg * 2 + i) * 0.08, ((i * 0.41) % 1 - 0.5) * 1.1); may[i].scale.setScalar(0.35 + u * 1.1 * (1 - u * 0.5)); }
    for (i = 0; i < khi.length; i++) { var w = (tg * 0.7 + i * 0.29) % 1; khi[i].position.set(2.4 + ((i * 0.618) % 1) * 1.5, 1.0 - w * 1.2, ((i * 0.37) % 1 - 0.5) * 1.1); khi[i].scale.setScalar(Math.max(0.001, Math.sin(PI * w))); }
  }
  capNhat(3);
  return {
    ten: 'Chần bằng hơi nước (bảy bộ phận)', camera: { pos: [2.6, 3.2, 13.6], target: [0.1, -0.15, 0] }, khoangCachMax: 20,
    xuyenMacDinh: true,
    boPhan: [
      { so: 1, id: 'nang1', ten: 'Thiết bị nâng nạp nguyên liệu', obj: nang1, neo: [-3.1, -0.5, 0.65], tach: [-0.7, -0.1, 0.9], chucNang: 'Nạp nguyên liệu vào vùng gia nhiệt.' },
      { so: 2, id: 'ham', ten: 'Đường hầm gia nhiệt', obj: ham, neo: [-0.7, -0.35, 0.9], tach: [0, 0.2, 1.7], chucNang: 'Gia nhiệt nguyên liệu bằng hơi nước.' },
      { so: 3, id: 'nang3', ten: 'Thiết bị nâng nơi chần', obj: nang3, neo: [1.25, 0.75, 0.65], tach: [0.2, 1.4, 0.6], chucNang: 'Nơi xảy ra quá trình chần.' },
      { so: 4, id: 'nguoi4', ten: 'Vùng làm nguội', obj: nguoi, neo: [3.6, 1.15, 0.85], tach: [0.9, 0.7, 0.5], chucNang: 'Hạ nhiệt độ nguyên liệu.' },
      { so: 5, id: 'nap5', ten: 'Cửa nạp nguyên liệu', obj: nap, neo: [-4.9, -0.2, 0.4], tach: [-1.0, 0.2, 0], chucNang: 'Chỗ nguyên liệu đi vào.' },
      { so: 6, id: 'hoi6', ten: 'Cửa nạp hơi nước', obj: hoi, neo: [-2.1, 2.55, 0], tach: [0, 1.3, -0.4], chucNang: 'Đưa hơi nước vào đường hầm.' },
      { so: 7, id: 'thao7', ten: 'Cửa tháo sản phẩm', obj: thao, neo: [4.95, -1.4, 0.5], tach: [1.2, -0.1, 0.3], chucNang: 'Sản phẩm đi ra khỏi hệ thống.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function (tg) { return Math.floor(tg / DAI) % 5; },
    chuThichMau: [['#FF8A2A', 'Nguyên liệu đang nóng'], ['#8FD3FF', 'Luồng làm nguội (minh họa)']],
    buoc: [
      { ten: 'Vào cửa nạp 5, thiết bị nâng 1', pha: [], bp: 'nang1' },
      { ten: 'Đường hầm 2, hơi vào qua cửa 6', pha: [], bp: 'ham' },
      { ten: 'Thiết bị nâng 3: chần', pha: [], bp: 'nang3' },
      { ten: 'Vùng làm nguội 4', pha: [], bp: 'nguoi4' },
      { ten: 'Ra cửa tháo 7', pha: [], bp: 'thao7' },
    ],
  };
};
