/* Mô hình: CHẤT PHÂN CỰC ƯA NƯỚC, CHẤT KHÔNG PHÂN CỰC KỴ NƯỚC – bài D006, Cảnh 5.2.
   NGUỒN BÀI (OpenStax Biology 2e, mục 2.2): chất phân cực tương tác dễ hoặc tan trong nước (ưa nước); dầu không phân cực nên kỵ nước. Ví dụ của album trong bài: tinh dầu cam không tương tác tốt với nước,
   nổi thành giọt riêng; muối tan nhờ vỏ hydrat hóa, dầu không có gì để nước bám vào.
   Cách vẽ của album (không phải số đo): hai cốc cạnh nhau; cốc trái cụm chất phân cực tách ra và mỗi hạt được các phân tử nước bám quanh; cốc phải các giọt dầu bị khuấy tản ra rồi gộp lại và nổi lên.
   Dầu nổi còn do nhẹ hơn nước (kiến thức nền). Không vẽ nhũ hóa. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ua-nuoc-ky-nuoc'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mO = can(0xE53935), mH = can(0xF5F5F5), mPC = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.4 }), mDau = can(0xFFA726, { emissive: 0xE65100, emissiveIntensity: 0.35, roughness: 0.2 }), mKim = can(0xB0BEC5, { metalness: 0.7, roughness: 0.3 });
  var gPC = new T.Group(), gVo = new T.Group(), gDau = new T.Group(), gNuoc = new T.Group(), tt = new T.Group();
  var XA = -3.0, XB = 3.0, R = 2.3, Y = 0.6, i, k;
  [XA, XB].forEach(function (x) {
    var v = new T.Mesh(new T.CylinderGeometry(R, R, 3.6, 56, 1, true), mo(0xCFE8F5, 0.07)); v.position.set(x, Y + 1.8, 0); tt.add(v);
    var d = new T.Mesh(new T.CylinderGeometry(R + 0.06, R + 0.06, 0.12, 56), mKim); d.position.set(x, Y - 0.06, 0); tt.add(d);
    var r = new T.Mesh(new T.TorusGeometry(R, 0.05, 8, 64), mKim); r.rotation.x = Math.PI / 2; r.position.set(x, Y + 3.6, 0); tt.add(r);
    var n = new T.Mesh(new T.CylinderGeometry(R - 0.05, R - 0.05, 2.9, 56), mo(0x2A8FC0, 0.1)); n.position.set(x, Y + 1.46, 0); gNuoc.add(n);
  });
  function phanTu() { var m = new T.Group(); m.add(U.sphere(0.13, mO, [0, 0, 0])); m.add(U.sphere(0.075, mH, [0.13, 0.08, 0])); m.add(U.sphere(0.075, mH, [-0.13, 0.08, 0])); return m; }
  /* nước tự do trong hai cốc */
  var tudo = []; for (k = 0; k < 44; k++) { var m = phanTu(); gNuoc.add(m); var a = k * 2.399963, r = (R - 0.35) * Math.sqrt((k * 0.618034) % 1); tudo.push({ m: m, p: [(k % 2 ? XA : XB) + Math.cos(a) * r, Y + 0.3 + ((k * 0.754877) % 1) * 2.4, Math.sin(a) * r] }); }
  var pc = [];
  var dich = [[-1.2, 0.5, 0.3], [1.15, 0.7, -0.4], [-0.5, 2.2, -0.9], [0.8, 2.15, 0.8], [0.1, 1.15, 1.35], [-1.35, 1.7, 0.9]];
  for (k = 0; k < 6; k++) {
    var s = U.sphere(0.27, mPC, [0, 0, 0]); gPC.add(s); var vo = [];
    for (i = 0; i < 6; i++) { var w = phanTu(); gVo.add(w); vo.push(w); }
    pc.push({ s: s, vo: vo, dau: [XA + ((k % 3) - 1) * 0.33, Y + 1.35 + (k < 3 ? -0.2 : 0.2), (k % 2 ? 0.18 : -0.18)], cuoi: [XA + dich[k][0], Y + 0.25 + dich[k][1], dich[k][2]] });
  }
  var HUONG = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  var dau = []; for (k = 0; k < 7; k++) { var g = U.sphere(0.3, mDau, [0, 0, 0]); gDau.add(g); var a2 = k * 2.399963; dau.push({ m: g, tan: [XB + Math.cos(a2) * (0.5 + 0.17 * k), Y + 0.5 + (k * 0.37 % 1) * 2.0, Math.sin(a2) * (0.5 + 0.15 * k)], gop: [XB + Math.cos(a2) * 0.28, Y + 2.8, Math.sin(a2) * 0.28] }); }
  var lop = U.sphere(0.75, mDau, [XB, Y + 2.84, 0]); gDau.add(lop);
  tt.add(U.box(12.5, 0.08, 5.6, can(0x1E262E), [0, 0.35, 0]));
  function capNhat(tg) {
    var u = (tg % 14) / 14, tan = sm((u - 0.08) / 0.35) * (1 - sm((u - 0.93) / 0.07));
    pc.forEach(function (o, n) {
      var x = o.dau[0] + (o.cuoi[0] - o.dau[0]) * tan, y = o.dau[1] + (o.cuoi[1] - o.dau[1]) * tan + Math.sin(tg * 1.5 + n) * 0.07 * tan, z = o.dau[2] + (o.cuoi[2] - o.dau[2]) * tan;
      o.s.position.set(x, y, z);
      o.vo.forEach(function (w, i) { var h = HUONG[i], r = 0.52 + 0.7 * (1 - tan); w.position.set(x + h[0] * r, y + h[1] * r, z + h[2] * r); w.visible = tan > 0.15; w.rotation.z = Math.atan2(h[1], h[0]) - Math.PI / 2; });
    });
    /* dầu: bị khuấy tản ra rồi gộp lại và nổi lên */
    var khuay = sm(u / 0.12) * (1 - sm((u - 0.3) / 0.4)), gop = sm((u - 0.62) / 0.14) * (1 - sm((u - 0.93) / 0.07));
    dau.forEach(function (o, n) { o.m.position.set(o.gop[0] + (o.tan[0] - o.gop[0]) * khuay, o.gop[1] + (o.tan[1] - o.gop[1]) * khuay + Math.sin(tg * 2 + n) * 0.05, o.gop[2] + (o.tan[2] - o.gop[2]) * khuay); o.m.scale.setScalar(Math.max(0.02, 1 - gop * 0.9)); });
    lop.scale.set(Math.max(0.02, gop * 1.5), Math.max(0.02, gop * 0.55), Math.max(0.02, gop * 1.5));
    tudo.forEach(function (o, n) { o.m.position.set(o.p[0] + Math.sin(tg * 1.4 + n) * 0.16, o.p[1] + Math.cos(tg * 1.2 + n * 2) * 0.14, o.p[2] + Math.sin(tg + n * 3) * 0.14); });
  }
  capNhat(0);
  return {
    ten: 'Ưa nước và kỵ nước', camera: { pos: [0.5, 6.2, 14.6], target: [0, 2.2, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'phancuc', ten: 'Chất phân cực', obj: gPC, neo: [XA - 1.3, Y + 3.2, 0.8], tach: [-1.4, 0.4, 0], chucNang: 'Tương tác dễ hoặc tan trong nước: ưa nước.' },
      { so: 2, id: 'vo', ten: 'Nước bám quanh', obj: gVo, neo: [XA + 1.2, Y + 0.45, 1.7], tach: [0, 0, 2.2], chucNang: 'Có chỗ để nước bám vào nên phân tán được trong nước.' },
      { so: 3, id: 'dau', ten: 'Giọt dầu không phân cực', obj: gDau, neo: [XB + 0.6, Y + 3.5, 0.6], tach: [1.4, 0.6, 0], chucNang: 'Kỵ nước: không tương tác tốt với nước, tách thành giọt riêng.' },
      { so: 4, id: 'nuoc', ten: 'Nước (phân cực)', obj: gNuoc, neo: [XB + 1.3, Y + 0.45, 1.7], tach: [0, -0.4, 0], chucNang: 'Dung môi phân cực ở cả hai cốc.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#AB47BC', 'Chất phân cực'], ['#FFA726', 'Dầu không phân cực']],
    buoc: [
      { ten: 'Chất phân cực tương tác dễ với nước: ưa nước', pha: [], bp: 'phancuc' },
      { ten: 'Nước bám quanh được nên chất phân tán trong nước', pha: [], bp: 'vo' },
      { ten: 'Dầu không phân cực nên kỵ nước, tách thành giọt riêng', pha: [], bp: 'dau' },
    ],
  };
};
