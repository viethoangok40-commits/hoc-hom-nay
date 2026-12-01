/* Mô hình: ẨM NHIỀU CHƯA CHẮC aw CAO – bài D008, Cảnh 1.3.
   NGUỒN BÀI: "ẩm nhiều thì dễ hỏng hơn" sai khi so hai sản phẩm khác thành phần: nước có thể bị đường, muối, protein giữ lại; so độ bền thì so aw, không so độ ẩm.
   Cách vẽ của album (không phải số đo): hai mẫu trong hai buồng kín. Mẫu A NHIỀU nước hơn nhưng phần lớn bị chất tan, protein giữ; mẫu B ít nước hơn nhưng đa số còn rảnh. Số phân tử hơi phía trên mỗi
   mẫu tỷ lệ với số phân tử còn rảnh; hai đồng hồ chỉ cao thấp tương đối, không có giá trị aw. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['am-nhieu-aw-thap'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mGiu = can(0x1565C0, { emissive: 0x0D47A1, emissiveIntensity: 0.5 }), mRanh = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.55 }), mTan = can(0xFFD54F, { emissive: 0xFF8F00, emissiveIntensity: 0.3 }), mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 });
  var i, k;
  var gA = new T.Group(), gB = new T.Group(), gGiu = new T.Group(), gHoi = new T.Group(), gDo = new T.Group(), tt = new T.Group(), hoi = [], tudo = [], kim = [];
  function mau(x, g, soTan, soGiu, soRanh, soHoi, mauNen) {
    var hop = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 3.9, 48, 1, true), mo(0xCFE8F5, 0.09)); hop.position.set(x, 2.55, 0); tt.add(hop);
    var day = new T.Mesh(new T.CylinderGeometry(2.28, 2.28, 0.14, 48), mKim); day.position.set(x, 0.55, 0); tt.add(day);
    var nap = new T.Mesh(new T.CylinderGeometry(2.25, 2.25, 0.12, 48), mo(0x90A4AE, 0.28)); nap.position.set(x, 4.55, 0); tt.add(nap);
    var nen = new T.Mesh(new T.CylinderGeometry(1.85, 1.85, 1.25, 44), mo(mauNen, 0.3)); nen.position.set(x, 1.25, 0); g.add(nen);
    for (k = 0; k < soTan; k++) { var a = k * 2.399963, r = 1.55 * Math.sqrt((k + 0.5) / soTan), p = [x + Math.cos(a) * r, 0.9 + ((k * 0.754877) % 1) * 0.75, Math.sin(a) * r]; g.add(U.box(0.26, 0.26, 0.26, mTan, p)); for (i = 0; i < Math.round(soGiu / soTan); i++) { var b = i * 2.1 + k; gGiu.add(U.sphere(0.095, mGiu, [p[0] + Math.cos(b) * 0.25, p[1] + Math.sin(b * 1.7) * 0.2, p[2] + Math.sin(b) * 0.25])); } }
    for (k = 0; k < soRanh; k++) { var s = U.sphere(0.1, mRanh, [0, 0, 0]); g.add(s); var a2 = k * 2.399963 + 1, r2 = 1.65 * Math.sqrt((k + 0.5) / soRanh); tudo.push({ m: s, p: [x + Math.cos(a2) * r2, 0.8 + ((k * 0.569) % 1) * 1.0, Math.sin(a2) * r2] }); }
    for (k = 0; k < soHoi; k++) { var h = U.sphere(0.1, mRanh, [0, 0, 0]); gHoi.add(h); hoi.push({ m: h, x: x, f: (k * 0.618034) % 1, g: k * 2.399963, h: (k * 0.754877) % 1 }); }
    var mat = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, 0.18, 36), can(0xECEFF1)); mat.rotation.x = Math.PI / 2; mat.position.set(x, 5.45, 0); gDo.add(mat); gDo.add(U.tube([x, 4.55, 0], [x, 4.85, 0], 0.09, mKim));
    for (i = 0; i <= 6; i++) { var t = -1.2 + i * 0.4; gDo.add(U.box(0.035, 0.12, 0.03, can(0x263238), [x + Math.sin(t) * 0.48, 5.45 + Math.cos(t) * 0.48, 0.11])); }
    var kg = new T.Group(); kg.add(U.box(0.055, 0.46, 0.03, can(0xD32F2F), [0, 0.2, 0])); kg.position.set(x, 5.45, 0.14); gDo.add(kg); kim.push(kg);
  }
  mau(-2.9, gA, 12, 60, 8, 7, 0xBF8F5A);
  mau(2.9, gB, 3, 6, 26, 22, 0xD7B98C);
  tt.add(U.box(12, 0.08, 5, can(0x1E262E), [0, 0.4, 0]));
  function capNhat(tg) {
    tudo.forEach(function (o, k) { o.m.position.set(o.p[0] + Math.sin(tg * 1.8 + k) * 0.13, o.p[1] + Math.cos(tg * 1.5 + k * 2) * 0.1, o.p[2] + Math.sin(tg * 1.2 + k * 3) * 0.12); });
    hoi.forEach(function (o, k) { var a = o.g + tg * (0.5 + o.f * 0.6), r = 1.9 * Math.sqrt(o.f * 0.9 + 0.05); o.m.position.set(o.x + Math.cos(a) * r, 2.15 + (o.h + Math.sin(tg * 0.9 + k) * 0.12 + 0.12) * 1.9, Math.sin(a) * r); });
    kim[0].rotation.z = 0.7 + Math.sin(tg * 3) * 0.03; kim[1].rotation.z = -0.8 + Math.sin(tg * 2.6) * 0.03;
  }
  capNhat(0);
  return {
    ten: 'Ẩm nhiều chưa chắc aw cao', camera: { pos: [0.6, 6.6, 15.2], target: [0, 2.9, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'maua', ten: 'Mẫu A: nhiều nước hơn', obj: gA, neo: [-4.9, 1.4, 0.9], tach: [-1.6, 0, 0], chucNang: 'Nhiều đường, muối, protein giữ nước lại.' },
      { so: 2, id: 'giu', ten: 'Nước bị giữ', obj: gGiu, neo: [-2.0, 0.85, 1.9], tach: [0, -0.3, 2.6], chucNang: 'Tính vào độ ẩm nhưng kém sẵn sàng.' },
      { so: 3, id: 'maub', ten: 'Mẫu B: ít nước hơn', obj: gB, neo: [4.9, 1.4, 0.9], tach: [1.6, 0, 0], chucNang: 'Ít chất giữ nước nên nước còn rảnh nhiều hơn.' },
      { so: 4, id: 'hoi', ten: 'Hơi nước phía trên', obj: gHoi, neo: [4.6, 3.8, 1.2], tach: [0, 1.0, 1.6], chucNang: 'Phản ánh mức nước sẵn sàng, không phản ánh tổng lượng.' },
      { so: 5, id: 'dongho', ten: 'So aw (tương đối)', obj: gDo, neo: [-2.2, 5.9, 0.3], tach: [0, 1.0, 0], chucNang: 'So độ bền thì so aw, không so độ ẩm.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#1565C0', 'Nước bị giữ'], ['#4FC3F7', 'Nước còn sẵn sàng']],
    buoc: [
      { ten: 'So cùng loại sản phẩm thì ẩm nhiều thường dễ hỏng hơn', pha: [], bp: 'maub' },
      { ten: 'Khác thành phần thì nước có thể bị đường, muối, protein giữ lại', pha: [], bp: 'giu' },
      { ten: 'So độ bền thì so aw, không so độ ẩm', pha: [], bp: 'dongho' },
    ],
  };
};
