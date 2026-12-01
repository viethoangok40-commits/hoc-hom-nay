/* Mô hình: VÌ SAO HÓA HƠI TỐN NHIỀU NĂNG LƯỢNG – bài D006, Cảnh 6.3.
   NGUỒN BÀI (cách giải thích của album trong bài, không phải câu nguyên văn của một nguồn): muốn thoát khỏi pha lỏng thành hơi, phân tử nước phải thoát khỏi các liên kết hydro với láng giềng, nên cần nhiều
   năng lượng hơn nhiều so với chỉ làm các phân tử chuyển động nhanh hơn. Hai cột so số của bài tính (Cảnh 6.2): mỗi gam nước cần khoảng 75 cal để nóng từ 25 lên 100 °C và khoảng 540 cal để hóa hơi
   (Kuna); chiều cao hai cột đúng tỷ lệ 75 : 540.
   Cách vẽ của album: phân tử vẽ gọn, nét vàng là liên kết hydro giữa các phân tử gần nhau; tốc độ rung và đường bay không phải số đo. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['hoa-hoi-dut-lien-ket'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.42 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mO = can(0xE53935), mH = can(0xF5F5F5), mOT = can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.55 }), mLK = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.75 });
  var gLong = new T.Group(), gLK = new T.Group(), gBay = new T.Group(), gNhiet = new T.Group(), gCot = new T.Group(), tt = new T.Group();
  var X = -1.3, i, j, k;
  function phanTu(mat) { var m = new T.Group(); m.add(U.sphere(0.25, mat, [0, 0, 0])); m.add(U.sphere(0.135, mH, [0.24, 0.15, 0])); m.add(U.sphere(0.135, mH, [-0.24, 0.15, 0])); return m; }
  var ds = [];
  for (j = 0; j < 3; j++) for (i = 0; i < 7; i++) for (k = 0; k < 2; k++) {
    var m = phanTu(mO); gLong.add(m);
    ds.push({ m: m, p: [X + (i - 3) * 0.86 + (j % 2) * 0.28, 1.15 + j * 0.74, -0.45 + k * 0.9 + (i % 2) * 0.16] });
  }
  var bay = phanTu(mOT); gBay.add(bay);
  var P0 = [X + 0.1, 3.4, 0.45];
  var day = []; function netMoi() { var s = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 1, 8), mLK); gLK.add(s); return s; }
  var cap = []; for (i = 0; i < ds.length; i++) for (j = i + 1; j < ds.length; j++) { var a = ds[i].p, b = ds[j].p; if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.93) cap.push({ i: i, j: j, s: netMoi() }); }
  /* ba liên kết giữ phân tử sắp thoát */
  var gan = ds.map(function (o, n) { return { n: n, d: Math.hypot(o.p[0] - P0[0], o.p[1] - P0[1], o.p[2] - P0[2]) }; }).sort(function (a, b) { return a.d - b.d; }).slice(0, 3);
  gan.forEach(function (g) { day.push({ n: g.n, s: netMoi() }); });
  tt.add(U.box(6.9, 0.12, 2.2, can(0x455A64, { metalness: 0.6 }), [X, 0.66, 0]));
  [-1.15, 1.15].forEach(function (z) { tt.add(U.box(6.9, 2.1, 0.05, mo(0x4FC3F7, 0.06), [X, 1.75, z])); });
  var lua = []; for (k = 0; k < 9; k++) { var c = new T.Mesh(new T.ConeGeometry(0.17, 0.55, 16), can(0xFF8A50, { emissive: 0xE64A19, emissiveIntensity: 0.9 })); c.position.set(X - 2.8 + k * 0.7, 0.28, 0); gNhiet.add(c); lua.push(c); }
  function cot(x, h, mau) { var m = U.box(0.62, h, 0.62, can(mau, { emissive: mau, emissiveIntensity: 0.35 }), [x, 0.66 + h / 2, 0]); gCot.add(m); }
  cot(3.8, 3.6 * 75 / 540, 0x4FC3F7); cot(4.9, 3.6, 0xFF7043);
  tt.add(U.box(11.5, 0.08, 4.4, can(0x1E262E), [0.3, -0.05, 0]));
  var UP = new T.Vector3(0, 1, 0), v = new T.Vector3();
  function noi(s, a, b, hien) { s.visible = hien; if (!hien) return; v.subVectors(b, a); var L = v.length(); s.position.copy(a).addScaledVector(v, 0.5); s.scale.set(1, L * 0.62, 1); s.quaternion.setFromUnitVectors(UP, v.normalize()); }
  function capNhat(tg) {
    var u = (tg % 12) / 12;
    ds.forEach(function (o, n) { var r = 0.06 + 0.04 * sm(u / 0.3); o.m.position.set(o.p[0] + Math.sin(tg * 3.1 + n * 2) * r, o.p[1] + Math.cos(tg * 2.7 + n) * r, o.p[2] + Math.sin(tg * 2.3 + n * 3) * r); });
    /* kéo giãn (0,3–0,55) → đứt → bay lên */
    var keo = sm((u - 0.3) / 0.25), thoat = sm((u - 0.58) / 0.3);
    bay.position.set(P0[0] + Math.sin(tg * 5) * 0.07 * (1 - thoat) + thoat * 1.1, P0[1] + keo * 0.55 + thoat * 2.0, P0[2] + Math.sin(tg * 3.7) * 0.05);
    bay.rotation.z = thoat * 4;
    cap.forEach(function (c) { noi(c.s, ds[c.i].m.position, ds[c.j].m.position, ds[c.i].m.position.distanceTo(ds[c.j].m.position) < 0.99); });
    day.forEach(function (d, n) { noi(d.s, ds[d.n].m.position, bay.position, u < 0.5 + n * 0.04 && thoat < 0.02); });
    lua.forEach(function (c, n) { c.scale.set(1, 0.75 + 0.35 * Math.abs(Math.sin(tg * 6 + n)), 1); });
  }
  capNhat(0);
  return {
    ten: 'Hóa hơi phải thắng liên kết hydro', camera: { pos: [2.1, 5.5, 16.4], target: [1.55, 2.35, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'long', ten: 'Nước lỏng', obj: gLong, neo: [X - 3.1, 2.9, 0.7], tach: [-1.3, 0, 0], chucNang: 'Các phân tử được giữ với nhau bằng liên kết hydro.' },
      { so: 2, id: 'lk', ten: 'Liên kết hydro với láng giềng', obj: gLK, neo: [X + 1.9, 2.2, 1.1], tach: [0, 0, 1.8], chucNang: 'Phải thoát khỏi các liên kết này mới thành hơi.' },
      { so: 3, id: 'bay', ten: 'Phân tử thoát thành hơi', obj: gBay, neo: [X + 0.3, 4.55, 0.5], tach: [0, 1.2, 0], chucNang: 'Hóa hơi cần nhiều năng lượng hơn hẳn so với chỉ làm chuyển động nhanh hơn.' },
      { so: 4, id: 'nhiet', ten: 'Nhiệt cấp vào', obj: gNhiet, neo: [X + 2.6, 0.2, 0.9], tach: [0, -0.7, 0], chucNang: 'Năng lượng để làm nóng và hóa hơi nước.' },
      { so: 5, id: 'cot', ten: 'Mỗi gam: nóng 75 cal, hóa hơi 540 cal', obj: gCot, neo: [4.35, 0.5, 0.6], tach: [1.3, 0, 0], chucNang: 'Cột xanh: làm nóng từ 25 lên 100 °C. Cột cam: hóa hơi.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Làm nóng: 75 cal/g'], ['#FF7043', 'Hóa hơi: 540 cal/g']],
    buoc: [
      { ten: 'Cấp nhiệt làm phân tử chuyển động mạnh hơn', pha: [], bp: 'nhiet' },
      { ten: 'Muốn thành hơi phải thoát khỏi liên kết hydro với láng giềng', pha: [], bp: 'lk' },
      { ten: 'Vì vậy hóa hơi tốn nhiều năng lượng hơn hẳn làm nóng', pha: [], bp: 'cot' },
    ],
  };
};
