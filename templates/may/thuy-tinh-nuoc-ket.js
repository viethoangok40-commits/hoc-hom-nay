/* Mô hình: DƯỚI CHUYỂN THỦY TINH, NƯỚC KÉM LINH ĐỘNG NÊN MÁY CHỈ GHI RH "BIỂU KIẾN" – bài D008, Cảnh 5.3.
   NGUỒN BÀI (Schiraldi và cs. 2012): đo qua áp suất hơi nên gọi là RH; RH chỉ bằng aw khi nước đủ linh động để di chuyển theo chênh lệch thế hóa học; dưới nhiệt độ chuyển thủy tinh độ linh động giảm
   nhiều bậc, không đạt cân bằng thật, máy chỉ ghi được RH biểu kiến do hấp phụ ở vài lớp bề mặt.
   Cách vẽ của album (không phải số đo): khối chất nền; thanh trượt chuyển giữa trạng thái cao su (mạng lỏng, nước di chuyển khắp khối) và thủy tinh (mạng cứng, chỉ lớp bề mặt trao đổi với không khí). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thuy-tinh-nuoc-ket'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mNen = can(0xD7A86E), mSau = can(0x1565C0, { emissive: 0x0D47A1, emissiveIntensity: 0.5 }), mMat = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.6 });
  var i, j, k, YT = 3.0;
  var gNen = new T.Group(), gSau = new T.Group(), gMat = new T.Group(), gKhi = new T.Group(), gMay = new T.Group(), tt = new T.Group();
  var nut = []; for (i = 0; i < 9; i++) for (j = 0; j < 4; j++) for (k = 0; k < 3; k++) { var p = [-3.6 + i * 0.9 + (j % 2) * 0.22, 0.75 + j * 0.7, -0.9 + k * 0.9]; var s = U.sphere(0.17, mNen, p); gNen.add(s); nut.push({ m: s, p: p, i: i, j: j, k: k }); }
  var noi = []; nut.forEach(function (a) { nut.forEach(function (b) { if ((b.i === a.i + 1 && b.j === a.j && b.k === a.k)) { var t = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 1, 8), mNen); gNen.add(t); noi.push({ m: t, a: a, b: b }); } }); });
  var sau = []; for (k = 0; k < 26; k++) { var d = U.sphere(0.13, mSau, [0, 0, 0]); gSau.add(d); sau.push({ m: d, p: [-3.3 + ((k * 0.618034) % 1) * 6.8, 0.95 + ((k * 0.754877) % 1) * 1.5, -0.65 + ((k * 0.569) % 1) * 1.3] }); }
  var mat = []; for (k = 0; k < 22; k++) { var d2 = U.sphere(0.13, mMat, [0, 0, 0]); gMat.add(d2); mat.push({ m: d2, p: [-3.5 + ((k * 0.618034) % 1) * 7.2, YT + 0.1, -0.95 + ((k * 0.754877) % 1) * 1.9] }); }
  var khi = []; for (k = 0; k < 14; k++) { var d3 = U.sphere(0.12, mMat, [0, 0, 0]); gKhi.add(d3); khi.push(d3); }
  var vo = U.box(8.6, 4.6, 3.0, mo(0xCFE8F5, 0.06), [0, 2.75, 0]); tt.add(vo); tt.add(U.box(8.8, 0.16, 3.2, can(0x455A64), [0, 0.35, 0]));
  gMay.add(U.box(1.8, 0.8, 1.3, can(0x263238), [0, 5.55, 0])); gMay.add(U.tube([0, 5.15, 0], [0, 4.75, 0], 0.18, can(0x90A4AE, { metalness: 0.7 })));
  var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
  var nh = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); nh.scale.set(6.4, 0.8, 1); nh.position.set(0, 6.45, 0.4); gMay.add(nh);
  function viet(s, m) { if (s === cu) return; cu = s; c.clearRect(0, 0, 1024, 128); c.fillStyle = m; c.font = 'bold 66px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 512, 66); tex.needsUpdate = true; }
  tt.add(U.box(11, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  var UP = new T.Vector3(0, 1, 0), v = new T.Vector3(), st = { t: null, s: 0 };
  function capNhat(tg, e, val) {
    var tt2 = val ? val.tt / 100 : 1, dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.s += dt * tt2;
    nut.forEach(function (n, q) { var r = 0.02 + 0.11 * tt2; n.m.position.set(n.p[0] + Math.sin(tg * 2.2 + q) * r, n.p[1] + Math.cos(tg * 1.9 + q * 2) * r, n.p[2] + Math.sin(tg * 1.6 + q * 3) * r); });
    noi.forEach(function (o) { v.subVectors(o.b.m.position, o.a.m.position); var L = v.length(); o.m.position.copy(o.a.m.position).addScaledVector(v, 0.5); o.m.scale.set(1, L, 1); o.m.quaternion.setFromUnitVectors(UP, v.normalize()); });
    sau.forEach(function (o, q) { var a = 1.1 * tt2, r = 0.02; o.m.position.set(Math.max(-3.6, Math.min(3.8, o.p[0] + Math.sin(st.s * 0.8 + q) * a + Math.sin(tg * 5 + q) * r)), Math.max(0.7, Math.min(2.9, o.p[1] + Math.sin(st.s * 1.1 + q * 2) * a * 0.8)), o.p[2] + Math.cos(st.s * 0.9 + q * 3) * a * 0.35); });
    mat.forEach(function (o, q) { var nay = Math.max(0, Math.sin(tg * 1.8 + q * 1.7)) * 0.65; o.m.position.set(o.p[0], o.p[1] + nay, o.p[2]); });
    khi.forEach(function (o, q) { var a = tg * 0.6 + q * 2.4; o.position.set(Math.sin(a * 0.7 + q) * 3.6, 4.0 + Math.sin(a + q) * 0.45, Math.cos(a) * 1.0); });
    viet(tt2 > 0.6 ? 'nước linh động: RH ≈ aw' : tt2 > 0.25 ? 'linh động giảm dần' : 'thủy tinh: chỉ là RH "biểu kiến"', tt2 > 0.6 ? '#A5D6A7' : tt2 > 0.25 ? '#FFE082' : '#FF8A80');
  }
  capNhat(0, 0, { tt: 100 });
  return {
    ten: 'RH đo được và độ linh động', camera: { pos: [0.8, 6.6, 15.6], target: [0, 3.2, 0] }, khoangCachMax: 23,
    dieuKhien: [{ id: 'tt', nhan: 'Trạng thái chất nền', min: 0, max: 100, buoc: 1, mac: 100, don: '', chu: function (v) { return v > 60 ? 'trên chuyển thủy tinh: mềm' : v > 25 ? 'đang cứng dần' : 'dưới chuyển thủy tinh: thủy tinh'; } }],
    boPhan: [
      { so: 1, id: 'nen', ten: 'Mạng chất nền', obj: gNen, neo: [-4.0, 2.0, 1.2], tach: [-1.6, 0, 0], chucNang: 'Dưới chuyển thủy tinh, độ linh động phân tử giảm nhiều bậc.' },
      { so: 2, id: 'nuocsau', ten: 'Nước bên trong khối', obj: gSau, neo: [2.2, 1.0, 1.4], tach: [0, -0.2, 3.0], chucNang: 'Kém linh động thì không đạt cân bằng thật.' },
      { so: 3, id: 'lopmat', ten: 'Vài lớp bề mặt', obj: gMat, neo: [3.7, YT + 0.4, 1.1], tach: [0, 1.0, 1.6], chucNang: 'Hấp phụ ở bề mặt cho ra RH biểu kiến.' },
      { so: 4, id: 'khi', ten: 'Hơi trong buồng', obj: gKhi, neo: [-3.0, 4.4, 1.0], tach: [-1.2, 0.9, 0], chucNang: 'Máy đo qua áp suất hơi nên gọi là RH.' },
      { so: 5, id: 'may', ten: 'Số đo của máy', obj: gMay, neo: [1.0, 5.6, 0.7], tach: [0, 1.3, 0], chucNang: 'Mẫu càng khô, càng nhớt thì đọc càng thận trọng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#1565C0', 'Nước trong khối'], ['#4FC3F7', 'Nước ở bề mặt và hơi']],
    buoc: [
      { ten: 'Máy đo qua áp suất hơi nên đọc được là RH', pha: [], bp: 'may' },
      { ten: 'RH chỉ bằng aw khi nước đủ linh động để cân bằng', pha: [], bp: 'nuocsau' },
      { ten: 'Ở trạng thái thủy tinh chỉ có RH biểu kiến từ lớp bề mặt', pha: [], bp: 'lopmat' },
    ],
  };
};
