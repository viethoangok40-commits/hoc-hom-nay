/* Mô hình: TRÍCH LY RẮN – LỎNG NHỜ CHÊNH LỆCH NỒNG ĐỘ – bài CNTP-Ngay01, Cảnh 5.1.
   NGUỒN BÀI (khẳng định của bài, LVVM 2011 tr.310): trích ly là hòa tan chọn lọc một hay nhiều cấu tử trong nguyên liệu bằng dung môi; là quá trình truyền khối, động lực là chênh lệch nồng độ cấu tử giữa
   nguyên liệu và dung môi; trong công nghệ thực phẩm chủ yếu là trích ly rắn – lỏng.
   KIẾN THỨC NỀN (chỉ để vẽ đúng): khi nồng độ hai bên tiến lại gần nhau thì chênh lệch giảm và dòng truyền khối chậm dần.
   Cách vẽ của album (không phải số đo): miếng nguyên liệu cắt mở trong bình dung môi; hạt vàng là cấu tử được trích (đi ra), hạt xám là phần không tan (ở lại) để thể hiện "chọn lọc"; hai cột so nồng độ
   trong nguyên liệu và trong dung môi; mỗi vòng thay dung môi mới thì chạy lại. Không có thời gian, nồng độ hay hiệu suất thật. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['trich-ly-ran-long'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.55 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mTan = can(0xFFCA28, { emissive: 0xFF8F00, emissiveIntensity: 0.5 }), mXam = can(0x8D8D8D), mKim = can(0xB0BEC5, { metalness: 0.7, roughness: 0.3 });
  var R = 2.9, Y = 0.75, i, k;
  var nl = new T.Group(), dm = new T.Group(), tan = new T.Group(), o = new T.Group(), cot = new T.Group(), tt = new T.Group();
  var thanh = new T.Mesh(new T.CylinderGeometry(R, R, 3.6, 56, 1, true), mo(0xCFE8F5, 0.06)); thanh.position.y = Y + 1.8; tt.add(thanh);
  var day = new T.Mesh(new T.CylinderGeometry(R + 0.08, R + 0.08, 0.14, 56), mKim); day.position.y = Y - 0.07; tt.add(day);
  var vanh = new T.Mesh(new T.TorusGeometry(R, 0.06, 8, 64), mKim); vanh.rotation.x = Math.PI / 2; vanh.position.y = Y + 3.6; tt.add(vanh);
  var nuoc = new T.Mesh(new T.CylinderGeometry(R - 0.05, R - 0.05, 3.0, 56), mo(0x2A8FC0, 0.1)); nuoc.position.y = Y + 1.52; dm.add(nuoc);
  // miếng nguyên liệu: khung xốp (các cầu nâu quanh mặt) nhìn xuyên được
  var CY = Y + 1.45, RN = 1.25;
  var vo = U.sphere(RN, mo(0xA5D6A7, 0.08), [0, CY, 0]); nl.add(vo);
  for (k = 0; k < 56; k++) { var y = 1 - 2 * (k + 0.5) / 56, r = Math.sqrt(1 - y * y), a = k * 2.399963; if (Math.sin(a) * r > 0.45) continue; nl.add(U.sphere(0.13, can(0x7CB342, { transparent: true, opacity: 0.7 }), [Math.cos(a) * r * RN, CY + y * RN, Math.sin(a) * r * RN])); }
  // phần không tan ở lại
  for (k = 0; k < 18; k++) { var yy = 1 - 2 * (k + 0.5) / 18, rr = Math.sqrt(1 - yy * yy), aa = k * 2.2 + 1; o.add(U.box(0.17, 0.17, 0.17, mXam, [Math.cos(aa) * rr * 0.78, CY + yy * 0.78, Math.sin(aa) * rr * 0.78])); }
  var hs = [], N = 48;
  for (k = 0; k < N; k++) {
    var s = U.sphere(0.1, mTan, [0, 0, 0]); tan.add(s);
    var y1 = 1 - 2 * ((k * 0.618034) % 1), r1 = Math.sqrt(1 - y1 * y1), a1 = k * 2.399963, rin = 0.25 + 0.75 * ((k * 0.754877) % 1);
    var y2 = (k * 0.569) % 1, a2 = k * 1.7, r2 = 1.6 + (R - 1.85) * ((k * 0.431) % 1);
    hs.push({ m: s, trong: [Math.cos(a1) * r1 * rin, CY + y1 * rin, Math.sin(a1) * r1 * rin], ngoai: [Math.cos(a2) * r2, Y + 0.25 + y2 * 2.6, Math.sin(a2) * r2], ra: (1 - rin) * 0.75 + 0.25 * ((k * 0.31) % 1) });
  }
  function cotMau(x, mau) { var ong = new T.Mesh(new T.CylinderGeometry(0.23, 0.23, 3.0, 24), mo(0xFFFFFF, 0.14)); ong.position.set(x, Y + 1.5, 0); cot.add(ong); var m = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 3.0, 24), can(mau, { emissive: mau, emissiveIntensity: 0.4 })); m.geometry.translate(0, 1.5, 0); m.position.set(x, Y, 0); cot.add(m); return m; }
  var cNL = cotMau(4.0, 0x7CB342), cDM = cotMau(4.7, 0x29B6F6);
  tt.add(U.box(10.5, 0.08, 6.4, can(0x1E262E), [0.7, 0.45, 0]));
  function capNhat(tg) {
    var u = (tg % 10) / 10, t = u < 0.88 ? u / 0.88 : 1;
    var tien = 1 - Math.exp(-3.2 * t), reset = u < 0.92 ? 0 : sm((u - 0.92) / 0.08), phan = (tien / (1 - Math.exp(-3.2))) * 0.62 * (1 - reset);
    var ra = 0;
    hs.forEach(function (h, k) {
      var coRa = k / N < 0.62, p = coRa ? sm((phan / 0.62 * 1.25 - h.ra) / 0.25) : 0; if (p > 0.5) ra++;
      var j = 0.04 + 0.05 * p;
      h.m.position.set(h.trong[0] + (h.ngoai[0] - h.trong[0]) * p + Math.sin(tg * 2 + k) * j, h.trong[1] + (h.ngoai[1] - h.trong[1]) * p + Math.cos(tg * 1.7 + k * 2) * j, h.trong[2] + (h.ngoai[2] - h.trong[2]) * p + Math.sin(tg * 1.3 + k * 3) * j);
    });
    var f = ra / N / 0.62; cNL.scale.y = Math.max(0.04, 1 - 0.68 * f); cDM.scale.y = Math.max(0.04, 0.32 * f);
    nuoc.material.color.setHex(0x2A8FC0).lerp(new T.Color(0xE0C060), 0.55 * f);
  }
  capNhat(0);
  return {
    ten: 'Trích ly rắn – lỏng', camera: { pos: [2.1, 6.3, 15.0], target: [1.6, 2.15, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'nguyenlieu', ten: 'Nguyên liệu rắn', obj: nl, neo: [-1.3, CY + 1.2, 0.6], tach: [0, 1.9, 0], chucNang: 'Chứa cấu tử cần trích.' },
      { so: 2, id: 'dungmoi', ten: 'Dung môi', obj: dm, neo: [-2.1, Y + 0.7, 1.9], tach: [-1.8, 0, 0], chucNang: 'Hòa tan chọn lọc cấu tử trong nguyên liệu.' },
      { so: 3, id: 'cautu', ten: 'Cấu tử được trích', obj: tan, neo: [1.9, CY - 0.2, 1.4], tach: [0, 0, 2.2], chucNang: 'Đi từ nguyên liệu ra dung môi do chênh lệch nồng độ.' },
      { so: 4, id: 'khongtan', ten: 'Phần không tan ở lại', obj: o, neo: [0.7, CY - 1.05, 1.0], tach: [0, -0.5, 2.4], chucNang: 'Hòa tan chọn lọc nên không phải mọi thứ đều ra dung môi.' },
      { so: 5, id: 'chenhlech', ten: 'Nồng độ: nguyên liệu và dung môi', obj: cot, neo: [4.35, Y + 0.15, 0.4], tach: [1.4, 0, 0], chucNang: 'Động lực truyền khối là chênh lệch nồng độ giữa hai bên.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#7CB342', 'Nồng độ trong nguyên liệu'], ['#29B6F6', 'Nồng độ trong dung môi']],
    buoc: [
      { ten: 'Nguyên liệu rắn ngập trong dung môi', pha: [], bp: 'dungmoi' },
      { ten: 'Dung môi hòa tan chọn lọc cấu tử, phần khác ở lại', pha: [], bp: 'khongtan' },
      { ten: 'Cấu tử đi ra do chênh lệch nồng độ: đây là truyền khối', pha: [], bp: 'cautu' },
      { ten: 'Chênh lệch nồng độ nhỏ dần thì dòng truyền khối chậm lại', pha: [], bp: 'chenhlech' },
    ],
  };
};
