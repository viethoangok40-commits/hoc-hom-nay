/* Mô hình: ĐÔNG CHẬM, ĐÁ Ở GIAN BÀO HÚT NƯỚC TẾ BÀO – bài CNTP-Ngay18, Cảnh 2.3 (thay hoạt hình 2D q18-dong-cham-gian-bao).
   NGUỒN BÀI: Lê Văn Việt Mẫn và cs. (2011), mục 2.1.21, tr.282. Đối chiếu thêm: tổng quan ScienceDirect S0924224423002224 (đông chậm tạo đá ngoại bào trước, nước nội bào đi ra, tế bào mất nước) và PMC7967093.
   Cách vẽ của album (không phải số đo): hai tế bào cắt ngang, hình dạng tinh thể, mũi tên nước, mức co và vũng nước sau rã đông. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['te-bao-dong-cham'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, PI = U.PI, i;
  var hat = 7; function rnd() { hat = (hat * 16807) % 2147483647; return hat / 2147483647; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function mo(hex, op, o) { return M.son(hex, Object.assign({ transparent: op < 1, opacity: op, depthWrite: op >= 0.9, side: T.DoubleSide, roughness: 0.4 }, o || {})); }
  var A = 1.55, B = 1.45, H = 1.25, N = 72;
  // đường viền tế bào nhìn từ trên: siêu elip; co = tỉ lệ, lom = lõm phía quay vào gian bào (huong = ±1), nhan = độ nhăn
  function vien(co, lom, huong, nhan, tru) {
    var pts = [];
    for (var k = 0; k < N; k++) {
      var t = k / N * PI * 2, c = Math.cos(t), s = Math.sin(t);
      var x = (A - tru) * Math.sign(c) * Math.pow(Math.abs(c), 0.55), z = (B - tru) * Math.sign(s) * Math.pow(Math.abs(s), 0.55);
      var huongVao = Math.max(0, c * huong), r = co * (1 - nhan * (0.5 + 0.5 * Math.sin(t * 9 + 1.3)) - nhan * 0.6 * Math.sin(t * 4));
      x = x * r - huong * lom * Math.pow(huongVao, 3) * (1 + 0.25 * Math.sin(s * 7));
      pts.push(new T.Vector2(x, z * r));
    }
    return pts;
  }
  function khoi(ngoai, trong, cao, mat, y) { // đùn đứng; có lỗ "trong" thì thành vách rỗng
    var sh = new T.Shape(ngoai); if (trong) sh.holes.push(new T.Path(trong.slice().reverse()));
    var g = new T.ExtrudeGeometry(sh, { depth: cao, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 4 });
    g.rotateX(-PI / 2); var m = U.bong(new T.Mesh(g, mat)); m.position.y = y; return m;
  }
  var mThanh = mo(0x6FA845, 0.96), mMang = mo(0xBFE08A, 0.62), mBao = mo(0x7FC3E8, 0.5), mNhan = mo(0x9A5FB5, 1);
  function teBao(cx, huong) {
    var g = new T.Group(); g.position.x = cx; var thanh = new T.Group(), trong = new T.Group(); g.add(thanh); g.add(trong);
    var bao = U.sphere(0.5, mBao, [-huong * 0.25, 0.42, -0.1]); bao.scale.set(1.25, 0.62, 1.05); trong.add(bao); // không bào
    var nhan = U.sphere(0.24, mNhan, [-huong * 0.75, 0.38, 0.55]); trong.add(nhan);
    var mThanhM = null, mMangM = null, cu = '';
    return {
      g: g, huong: huong,
      ve: function (co, mat) { // co: 0 căng → 1 mất nước nhiều
        var key = co.toFixed(2); if (key === cu) return; cu = key;
        [mThanhM, mMangM].forEach(function (m) { if (m) { m.parent.remove(m); m.geometry.dispose(); } });
        var wLom = 0.34 * co, wCo = 1 - 0.06 * co;
        mThanhM = khoi(vien(wCo, wLom, huong, 0.018 * co, 0), vien(wCo, wLom, huong, 0.018 * co, 0.13), H, mThanh, -0.62); thanh.add(mThanhM);
        mMangM = khoi(vien(1 - 0.3 * co, wLom * 1.25, huong, 0.07 * co, 0.17), null, H * (0.74 - 0.2 * co), mMang, -0.57); trong.add(mMangM);
        bao.scale.set(1.25 * (1 - 0.45 * co), 0.62 * (1 - 0.4 * co), 1.05 * (1 - 0.4 * co));
        nhan.position.set(-huong * (0.75 - 0.2 * co), 0.38 - 0.16 * co, 0.55 * (1 - 0.3 * co));
      },
    };
  }
  var CX = 2.12, TB1 = teBao(-CX, 1), TB2 = teBao(CX, -1);
  var cacTb = new T.Group(); cacTb.add(TB1.g); cacTb.add(TB2.g);
  // tinh thể đá: lăng trụ sáu cạnh hai đầu nhọn
  var mDa = new T.MeshPhysicalMaterial({ color: ctx.lin(0xA9DCFF), emissive: ctx.lin(0x2E86D1), emissiveIntensity: 0.2, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.9, flatShading: true, clearcoat: 1 });
  function tinhThe(r, h) {
    var g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(r, r, h, 6), mDa));
    [1, -1].forEach(function (s) { var c = new T.Mesh(new T.CylinderGeometry(s > 0 ? 0.01 : r, s > 0 ? r : 0.01, r * 1.1, 6), mDa); c.position.y = s * (h / 2 + r * 0.55); g.add(c); });
    g.traverse(function (o) { if (o.isMesh) o.castShadow = true; }); return g;
  }
  var da = new T.Group(), cum = [];
  [[0, 0.05, 0, 0.3, 1.0, 0.05, 0.1], [0.02, -0.1, 0.55, 0.2, 0.75, 0.9, 0.5], [-0.04, 0, -0.6, 0.21, 0.8, -0.85, -0.45], [0.05, 0.12, 0.12, 0.15, 0.9, 0.25, 1.05], [-0.03, -0.18, -0.2, 0.16, 0.85, -0.2, -1.15], [0, -0.2, 1.05, 0.14, 0.5, 1.35, 0.2], [0.03, -0.18, -1.05, 0.13, 0.55, -1.25, -0.25], [0, 0.35, 0.3, 0.12, 0.55, 0.55, -0.7]].forEach(function (d, k) {
    var t = tinhThe(d[3], d[4]); t.position.set(d[0], d[1], d[2]); t.rotation.set(d[5], rnd() * 3, d[6] * 0.3); da.add(t); cum.push(t);
  });
  // mũi tên nước đi từ tế bào tới tinh thể
  var mNuoc = M.son(0x27A6FF, { emissive: ctx.lin(0x0E6FC9), emissiveIntensity: 0.75 });
  var nuoc = new T.Group(), mui = [];
  for (i = 0; i < 14; i++) {
    var g = new T.Group(), than = U.cyl(0.045, 0.32, mNuoc, [-0.12, 0, 0], 'x'), dau = U.cone(0.12, 0.004, 0.22, mNuoc, [0.15, 0, 0], 'y', false, 16); dau.rotation.z = -PI / 2; g.add(than); g.add(dau);
    var s = i % 2 ? 1 : -1; g.scale.x = -s; // bên phải (s=1) bay sang trái
    mui.push({ g: g, s: s, z: (rnd() - 0.5) * 1.7, y: 0.75 + rnd() * 0.35, f: rnd() }); nuoc.add(g);
  }
  // gian bào: nền giữa hai tế bào + vũng nước sau rã đông
  var gianbao = new T.Group();
  gianbao.add(U.box(1.5, 0.06, 3.1, mo(0x3C5566, 0.75), [0, -0.69, 0]));
  var mVung = mo(0x3AA9F0, 0.55, { emissive: ctx.lin(0x0B4E8C), emissiveIntensity: 0.3 }), vung = U.cyl(0.62, 0.2, mVung, [0, -0.56, 0.05], 'y', false, 48); vung.scale.set(1, 1, 1.9); gianbao.add(vung);
  var tt = new T.Group(); tt.add(U.box(9.6, 0.08, 4.6, M.son(0x1B232C), [0, -0.78, 0]));
  var DAI = 4.2, TONG = DAI * 4 + 1.5;
  function capNhat(tg) {
    var u = tg % TONG, b2 = sm((u - DAI) / DAI), b3 = sm((u - DAI * 2) / DAI), co = sm((u - DAI * 2) / (DAI * 1.35)), tan = sm((u - DAI * 3.55) / 1.4);
    TB1.ve(co); TB2.ve(co);
    var lon = (0.42 * b2 + 0.58 * b3) * (1 - tan);
    cum.forEach(function (t, k) { var v = k < 4 ? lon : lon * sm((u - DAI * 1.35 - k * 0.12) / 2); t.visible = v > 0.03; t.scale.setScalar(Math.max(0.001, v * (1 + 0.25 * b3))); });
    var chay = u > DAI * 2 && u < DAI * 3.4;
    mui.forEach(function (m) { var p = (m.f + tg * 0.42) % 1; m.g.visible = chay; var x0 = m.s * (1.35 - 0.2 * co); m.g.position.set(x0 + (m.s * 0.38 - x0) * p, m.y - 0.15 * p, m.z * (1 - 0.35 * p)); var k = Math.sin(p * PI) * 0.8 + 0.2; m.g.scale.set(-m.s * k, k, k); });
    vung.visible = tan > 0.02; vung.scale.set(tan, 1, 1.9 * (0.4 + 0.6 * tan));
  }
  capNhat(DAI * 2.7);
  return {
    ten: 'Đông chậm: đá ở gian bào hút nước tế bào', camera: { pos: [0.6, 8.0, 9.6], target: [0, -0.15, 0.1] }, khoangCachMax: 18,
    boPhan: [
      { so: 1, id: 'tebao', ten: 'Tế bào', obj: cacTb, neo: [-CX - 0.7, 0.75, 0.9], tach: [-0.8, 0, 0.3], chucNang: 'Mất nước, co lại.' },
      { so: 2, id: 'gianbao', ten: 'Gian bào', obj: gianbao, neo: [0, -0.5, 1.5], tach: [0, -0.2, 0.9], chucNang: 'Khoảng giữa các tế bào.' },
      { so: 3, id: 'da', ten: 'Tinh thể đá', obj: da, neo: [0.05, 0.9, -0.5], tach: [0, 1.2, 0], chucNang: 'Lớn lên ở gian bào.' },
      { so: 4, id: 'nuoc', ten: 'Dòng nước', obj: nuoc, neo: [0.95, 1.15, 0.45], tach: [0.2, 0.9, 0.6], chucNang: 'Đi từ tế bào tới tinh thể.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function (tg) { return Math.min(3, Math.floor((tg % TONG) / DAI)); },
    chuThichMau: [['#BFE08A', 'Chất trong tế bào'], ['#27A6FF', 'Nước']],
    buoc: [
      { ten: 'Tế bào đầy nước', pha: [], bp: 'tebao' },
      { ten: 'Đá hình thành ở gian bào', pha: [], bp: 'da' },
      { ten: 'Nước đi tới tinh thể', pha: [], bp: 'nuoc' },
      { ten: 'Tế bào co, rã đông không trương lại', pha: [], bp: 'tebao' },
    ],
  };
};
