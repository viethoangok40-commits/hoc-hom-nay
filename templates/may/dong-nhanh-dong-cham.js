/* Mô hình: ĐÔNG NHANH SO VỚI ĐÔNG CHẬM – bài CNTP-Ngay18, Cảnh 2.4.
   NGUỒN BÀI: Lê Văn Việt Mẫn và cs. (2011), mục 2.1.21, tr.282 (đông càng nhanh thì chênh lệch áp suất hơi càng nhỏ, tế bào ít bị phá; một vài sản phẩm đông nhanh vẫn vỡ cấu trúc mô).
   Đối chiếu thêm: ScienceDirect S0924224423002224 và PMC7967093 (đông chậm: đá ngoại bào, nước rời tế bào; đông nhanh: nước không kịp ra, đá hình thành cả trong tế bào); Penn State Extension "Understanding the Process of Freezing" (đông nhanh tạo tinh thể nhỏ).
   Cách vẽ của album (không phải số đo): bốn tế bào mỗi khối, số lượng và cỡ tinh thể, mức co, tỉ lệ thời gian giữa hai bên. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['dong-nhanh-dong-cham'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, PI = U.PI, i;
  var hat = 11; function rnd() { hat = (hat * 16807) % 2147483647; return hat / 2147483647; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function mo(hex, op, o) { return M.son(hex, Object.assign({ transparent: op < 1, opacity: op, depthWrite: op >= 0.9, side: T.DoubleSide, roughness: 0.4 }, o || {})); }
  function vien(a, nhan, pha) { var p = []; for (var k = 0; k < 56; k++) { var t = k / 56 * PI * 2, c = Math.cos(t), s = Math.sin(t), r = a * (1 - nhan * (0.5 + 0.5 * Math.sin(t * 7 + pha)) - nhan * 0.7 * Math.sin(t * 3 + pha)); p.push(new T.Vector2(r * Math.sign(c) * Math.pow(Math.abs(c), 0.62), r * Math.sign(s) * Math.pow(Math.abs(s), 0.62))); } return p; }
  function khoi(ngoai, trong, cao, mat, y) { var sh = new T.Shape(ngoai); if (trong) sh.holes.push(new T.Path(trong.slice().reverse())); var g = new T.ExtrudeGeometry(sh, { depth: cao, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 1, curveSegments: 4 }); g.rotateX(-PI / 2); var m = U.bong(new T.Mesh(g, mat)); m.position.y = y; return m; }
  var mDa = new T.MeshPhysicalMaterial({ color: ctx.lin(0xA9DCFF), emissive: ctx.lin(0x2E86D1), emissiveIntensity: 0.2, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.93, flatShading: true, clearcoat: 1 });
  function tinhThe(r, h) { var g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(r, r, h, 6), mDa)); [1, -1].forEach(function (s) { var c = new T.Mesh(new T.CylinderGeometry(s > 0 ? 0.006 : r, s > 0 ? r : 0.006, r * 1.2, 6), mDa); c.position.y = s * (h / 2 + r * 0.6); g.add(c); }); return g; }
  var mThanh = mo(0x6FA845, 0.96), mMang = mo(0xBFE08A, 0.55), mNhan = mo(0x9A5FB5, 1), mDe = mo(0x3C5566, 0.8);
  var S2 = 0.84, O = [[-0.98, -0.98], [0.98, -0.98], [-0.98, 0.98], [0.98, 0.98]];
  function khoiMo(cx) {
    var g = new T.Group(); g.position.x = cx; var cells = [];
    g.add(U.box(4.15, 0.07, 4.15, mDe, [0, -0.58, 0]));
    O.forEach(function (o, k) {
      var c = new T.Group(); c.position.set(o[0], 0, o[1]); g.add(c);
      var nhan = U.sphere(0.17, mNhan, [o[0] > 0 ? 0.32 : -0.32, -0.05, o[1] > 0 ? 0.3 : -0.3]); c.add(nhan);
      var tm = null, mm = null, cu = '';
      cells.push({ g: c, o: o, ve: function (co) { var key = co.toFixed(2); if (key === cu) return; cu = key; [tm, mm].forEach(function (m) { if (m) { c.remove(m); m.geometry.dispose(); } }); tm = khoi(vien(S2 * (1 - 0.14 * co), 0.05 * co, k * 1.7), vien(S2 * (1 - 0.14 * co) - 0.09, 0.05 * co, k * 1.7), 0.9, mThanh, -0.54); mm = khoi(vien((S2 - 0.12) * (1 - 0.3 * co), 0.1 * co, k * 2.3), null, 0.55 - 0.18 * co, mMang, -0.51); c.add(tm); c.add(mm); } });
    });
    return { g: g, cells: cells };
  }
  var CX = 2.6, cham = khoiMo(-CX), nhanh = khoiMo(CX);
  // đá lớn ở gian bào (bên chậm): chữ thập giữa bốn tế bào
  var daLon = new T.Group(), lon = [];
  [[0, 0, 0.3, 0.55, 0.1, 0.1], [0, -1.05, 0.17, 0.75, PI / 2, 0.06], [0, 1.1, 0.17, 0.75, PI / 2, -0.08], [-1.05, 0, 0.17, 0.75, 0.04, PI / 2], [1.1, 0, 0.17, 0.75, -0.06, PI / 2], [0.18, 0.22, 0.14, 0.55, 0.9, 0.9], [-0.2, -0.18, 0.13, 0.5, -1.0, 0.8]].forEach(function (d) {
    var t = tinhThe(d[2], d[3]); t.position.set(-CX + d[0], 0.1, d[1]); t.rotation.set(d[4], rnd(), d[5]); daLon.add(t); lon.push(t);
  });
  // nhiều tinh thể nhỏ cả trong tế bào lẫn gian bào (bên nhanh)
  var daNho = new T.Group(), nho = [];
  O.forEach(function (o) { for (var k = 0; k < 17; k++) { var t = tinhThe(0.062, 0.13); t.position.set(CX + o[0] + (rnd() - 0.5) * 1.15, 0.1 + rnd() * 0.36, o[1] + (rnd() - 0.5) * 1.15); t.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); daNho.add(t); nho.push({ t: t, f: rnd() }); } });
  for (i = 0; i < 18; i++) { var t = tinhThe(0.055, 0.12), v = (i % 9 - 4) * 0.44; t.position.set(CX + (i < 9 ? (rnd() - 0.5) * 0.12 : v), 0.28, i < 9 ? v : (rnd() - 0.5) * 0.12); t.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); daNho.add(t); nho.push({ t: t, f: rnd() }); }
  var mNuoc = M.son(0x27A6FF, { emissive: ctx.lin(0x0E6FC9), emissiveIntensity: 0.75 });
  var nuoc = new T.Group(), mui = [];
  O.forEach(function (o, k) { for (var j = 0; j < 2; j++) { var a = new T.Group(), dau = U.cone(0.1, 0.004, 0.2, mNuoc, [0.13, 0, 0], 'y', false, 14); dau.rotation.z = -PI / 2; a.add(U.cyl(0.036, 0.26, mNuoc, [-0.09, 0, 0], 'x')); a.add(dau); var tu = j ? [o[0] * 0.75, o[1] * 0.2] : [o[0] * 0.2, o[1] * 0.75], toi = j ? [o[0] * 0.78, 0] : [0, o[1] * 0.78]; a.rotation.y = Math.atan2(-(toi[1] - tu[1]), toi[0] - tu[0]); nuoc.add(a); mui.push({ a: a, tu: tu, toi: toi, f: (k * 2 + j) / 8 }); } });
  var tt = new T.Group();
  tt.add(U.box(10.4, 0.08, 4.9, M.son(0x1B232C), [0, -0.68, 0]));
  // thanh tiến độ đông (không có đơn vị): bên nhanh đầy trước
  function thanh(cx, hex) { tt.add(U.box(3.4, 0.1, 0.18, M.son(0x39424C), [cx, -0.55, 2.55])); var f = U.box(3.4, 0.14, 0.2, M.son(hex, { emissive: ctx.lin(hex), emissiveIntensity: 0.5 }), [cx, -0.54, 2.55]); tt.add(f); return function (v) { f.scale.x = Math.max(0.001, v); f.position.x = cx - 1.7 * (1 - v); }; }
  var tCham = thanh(-CX, 0xE8A23A), tNhanh = thanh(CX, 0x5AD1F5);
  var DAI = 4.6, TONG = DAI * 3 + 1.2;
  function capNhat(tg) {
    var u = tg % TONG, q = Math.max(0, u - DAI), pCham = Math.min(1, q / (DAI * 1.9)), pNhanh = Math.min(1, q / (DAI * 0.6));
    var coCham = sm((pCham - 0.2) / 0.75);
    cham.cells.forEach(function (c) { c.ve(coCham); }); nhanh.cells.forEach(function (c) { c.ve(0); });
    lon.forEach(function (t, k) { var v = sm(pCham * 1.15 - k * 0.025); t.visible = v > 0.03; t.scale.setScalar(Math.max(0.001, v)); });
    nho.forEach(function (n) { var v = sm((pNhanh - n.f * 0.45) / 0.5); n.t.visible = v > 0.03; n.t.scale.setScalar(Math.max(0.001, v)); });
    var chay = pCham > 0.15 && pCham < 0.93;
    mui.forEach(function (m) { var p = (m.f + tg * 0.5) % 1; m.a.visible = chay; m.a.position.set(-CX + U.lerp(m.tu[0], m.toi[0], p), 0.62, U.lerp(m.tu[1], m.toi[1], p)); m.a.scale.setScalar(Math.sin(p * PI) * 0.7 + 0.3); });
    tCham(pCham); tNhanh(pNhanh);
  }
  capNhat(DAI * 2.45);
  var gCham = new T.Group(); gCham.add(cham.g); var gNhanh = new T.Group(); gNhanh.add(nhanh.g);
  return {
    ten: 'Đông chậm và đông nhanh trong cùng một loại mô', camera: { pos: [0, 11.2, 10.8], target: [0, -0.5, 0.35] }, khoangCachMax: 20,
    boPhan: [
      { so: 1, id: 'cham', ten: 'Mô đông chậm', obj: gCham, neo: [-CX - 1.55, 0.45, 1.55], tach: [-0.9, 0, 0], chucNang: 'Tế bào mất nước.' },
      { so: 2, id: 'nhanh', ten: 'Mô đông nhanh', obj: gNhanh, neo: [CX + 1.55, 0.45, 1.55], tach: [0.9, 0, 0], chucNang: 'Tế bào ít bị phá.' },
      { so: 3, id: 'dalon', ten: 'Tinh thể ở gian bào', obj: daLon, neo: [-CX, 0.75, -1.2], tach: [0, 1.3, -0.3], chucNang: 'Đá khi đông chậm.' },
      { so: 4, id: 'danho', ten: 'Tinh thể nhỏ', obj: daNho, neo: [CX + 0.2, 0.75, -1.3], tach: [0, 1.3, -0.3], chucNang: 'Đá khi đông nhanh.' },
      { so: 5, id: 'nuoc', ten: 'Nước rời tế bào', obj: nuoc, neo: [-CX + 0.9, 0.85, 0.35], tach: [0, 2.0, 0.3], chucNang: 'Đi từ tế bào tới đá.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function (tg) { return Math.min(2, Math.floor((tg % TONG) / DAI)); },
    chuThichMau: [['#E8A23A', 'Tiến độ đông chậm'], ['#5AD1F5', 'Tiến độ đông nhanh']],
    buoc: [
      { ten: 'Hai khối mô giống nhau', pha: [], bp: 'cham' },
      { ten: 'Bắt đầu đông ở hai tốc độ', pha: [], bp: 'danho' },
      { ten: 'So kết quả', pha: [], bp: 'dalon' },
    ],
  };
};
