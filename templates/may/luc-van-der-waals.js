/* Mô hình: LỰC VAN DER WAALS – LƯỠNG CỰC–LƯỠNG CỰC VÀ PHÂN TÁN LONDON – bài D006, Cảnh 3.3.
   NGUỒN BÀI (OpenStax Biology 2e, mục 2.1; OpenStax Chemistry 2e, mục 10.1): lực hút yếu, chỉ xảy ra khi các phân tử rất gần nhau; lưỡng cực–lưỡng cực: đầu dương phân tử này hút đầu âm phân tử kia;
   London: lưỡng cực tạm thời do electron chuyển động. Bài nêu rõ không có thang số độ bền cho từng loại nên mô hình không vẽ thang đo.
   KIẾN THỨC NỀN (chỉ để vẽ): lưỡng cực tạm thời của hạt này làm hạt bên cạnh bị lệch electron theo.
   Cách vẽ của album: thanh trượt đổi khoảng cách; đường vàng (lực hút) chỉ hiện và đậm dần khi đủ gần; khoảng cách không có đơn vị. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['luc-van-der-waals'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false }); }
  var mDuong = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.4 }), mAm = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.4 }), mE = can(0xFFF176, { emissive: 0xFBC02D, emissiveIntensity: 0.8 });
  var gLC = new T.Group(), gLD = new T.Group(), gHut = new T.Group(), tt = new T.Group(), k, i;
  function luongCuc() { var g = new T.Group(); var d = U.sphere(0.78, mDuong, [-0.5, 0, 0]), a = U.sphere(0.9, mAm, [0.5, 0, 0]); g.add(d); g.add(a); g.add(U.box(0.34, 0.08, 0.08, can(0xFFFFFF), [-1.32, 0, 0])); g.add(U.box(0.08, 0.34, 0.08, can(0xFFFFFF), [-1.32, 0, 0])); g.add(U.box(0.34, 0.08, 0.08, can(0xFFFFFF), [1.46, 0, 0])); return g; }
  var a1 = luongCuc(), a2 = luongCuc(); gLC.add(a1); gLC.add(a2);
  function nguyenTu() { var g = new T.Group(); g.add(U.sphere(0.3, can(0x78909C), [0, 0, 0])); var may = U.sphere(1.05, mo(0x90CAF9, 0.2), [0, 0, 0]); g.add(may); var e = []; for (k = 0; k < 22; k++) { var s = U.sphere(0.085, mE, [0, 0, 0]); g.add(s); e.push(s); } return { g: g, may: may, e: e }; }
  var n1 = nguyenTu(), n2 = nguyenTu(); gLD.add(n1.g); gLD.add(n2.g);
  function netDut(y) { var a = []; for (i = 0; i < 9; i++) { var s = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 1, 8), can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.8, transparent: true })); s.rotation.z = Math.PI / 2; gHut.add(s); a.push(s); } return { y: y, a: a }; }
  var h1 = netDut(3.8), h2 = netDut(1.35);
  tt.add(U.box(12, 0.08, 4.4, can(0x1E262E), [0, -0.1, 0]));
  function keNet(h, x0, x1, manh) { var L = Math.max(0.01, x1 - x0); h.a.forEach(function (s, i) { s.visible = manh > 0.05; s.position.set(x0 + L * (i + 0.5) / 9, h.y, 0.15); s.scale.set(Math.max(0.2, manh), L / 9 * 0.55, Math.max(0.2, manh)); s.material.opacity = Math.max(0.15, manh); }); }
  function datE(n, lech, tg, pha) { n.e.forEach(function (s, k) { var y = 1 - 2 * (k + 0.5) / 22, r = Math.sqrt(1 - y * y), a = k * 2.399963 + tg * 1.8 + pha; s.position.set(Math.cos(a) * r * 0.82 + lech * 0.5, y * 0.82, Math.sin(a) * r * 0.82); }); n.may.position.x = lech * 0.38; }
  function capNhat(tg, e, val) {
    var kc = (val ? val.kc : 30) / 100, g = 0.05 + 3.0 * kc, gan = Math.max(0, 1 - kc / 0.62);
    var x = 1.5 + g / 2;
    a1.position.set(-x, 3.8 + Math.sin(tg * 2) * 0.03, 0); a2.position.set(x, 3.8 + Math.cos(tg * 2.2) * 0.03, 0);
    keNet(h1, -x + 1.5, x - 1.4, gan);
    var xl = 1.1 + g / 2, d = Math.sin(tg * 1.5), theo = d * Math.min(1, gan * 1.6) + Math.sin(tg * 2.3 + 2) * (1 - Math.min(1, gan * 1.6));
    n1.g.position.set(-xl, 1.35, 0); n2.g.position.set(xl, 1.35, 0);
    datE(n1, d * 0.55, tg, 0); datE(n2, theo * 0.55, tg, 2);
    keNet(h2, -xl + 1.1, xl - 1.1, gan * Math.abs(d));
  }
  capNhat(0, 0, { kc: 30 });
  return {
    ten: 'Lực van der Waals', camera: { pos: [0.4, 4.2, 14.4], target: [0, 2.35, 0] }, khoangCachMax: 21,
    dieuKhien: [{ id: 'kc', nhan: 'Khoảng cách giữa hai phân tử', min: 0, max: 100, buoc: 1, mac: 30, don: '', chu: function (v) { return v < 25 ? 'rất gần' : v < 62 ? 'gần' : 'xa: hầu như không còn lực hút'; } }],
    boPhan: [
      { so: 1, id: 'luongcuc', ten: 'Hai phân tử phân cực', obj: gLC, neo: [-3.6, 4.9, 0], tach: [0, 1.0, 0], chucNang: 'Đầu dương của phân tử này hút đầu âm của phân tử kia.' },
      { so: 2, id: 'london', ten: 'Phân tán London', obj: gLD, neo: [-3.1, 0.35, 0.9], tach: [0, -0.4, 1.4], chucNang: 'Electron chuyển động tạo lưỡng cực tạm thời.' },
      { so: 3, id: 'hut', ten: 'Lực hút yếu (nét vàng)', obj: gHut, neo: [0, 3.8, 0.5], tach: [0, 0, 1.8], chucNang: 'Chỉ xảy ra khi các phân tử ở rất gần nhau.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Đầu dương'], ['#EF5350', 'Đầu âm']],
    buoc: [
      { ten: 'Đầu dương của phân tử này hút đầu âm của phân tử kia', pha: [], bp: 'luongcuc' },
      { ten: 'Electron chuyển động tạo lưỡng cực tạm thời: lực phân tán London', pha: [], bp: 'london' },
      { ten: 'Lực hút yếu, chỉ có khi rất gần nhau', pha: [], bp: 'hut' },
    ],
  };
};
