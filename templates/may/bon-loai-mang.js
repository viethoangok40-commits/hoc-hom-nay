/* Mô hình: BỐN LOẠI MÀNG MF – UF – NF – RO – bài CNTP-Ngay01, Cảnh 3.2.
   NGUỒN BÀI (khẳng định của bài, LVVM 2011 tr.105): MF mao dẫn 0,01–2 µm, giữ tế bào vi sinh vật; UF giữ đại phân tử 2.000–300.000 Da (protein, dextrin); NF tách phân tử 300–1.000 Da;
   RO giữ các chất hòa tan, chỉ cho nước đi qua.
   KIẾN THỨC NỀN (đã tra, safewater.org "Ultrafiltration, Nanofiltration and Reverse Osmosis"): MF và UF không giữ được chất hòa tan nhỏ; NF giữ phần lớn chất hữu cơ và một phần muối; RO giữ cả ion hóa trị một.
   Cách vẽ của album (không theo tỉ lệ kích thước): bốn ô xếp cạnh nhau, cùng một hỗn hợp ở phía trên; vi sinh vật vẽ que, đại phân tử vẽ cụm, phân tử nhỏ vẽ cặp bi, muối vẽ bi tím, nước vẽ giọt xanh;
   khe màng nhỏ dần chỉ để minh họa. Muối qua được NF một phần trong thực tế; ở đây vẽ cho qua (kiến thức thêm, cần đối chiếu). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bon-loai-mang'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var X = [-4.95, -1.65, 1.65, 4.95], W = 2.9, YM = 2.2, D = 1.5, i, j, k;
  var mVSV = can(0x8BC34A, { emissive: 0x33691E, emissiveIntensity: 0.4 }), mDai = can(0xEF6C00, { emissive: 0xBF360C, emissiveIntensity: 0.35 }), mNho = can(0xFFD54F, { emissive: 0xFF8F00, emissiveIntensity: 0.4 }), mMuoi = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.45 }), mNuoc = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.45 });
  function viSinh() { var g = new T.Group(); var t = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.34, 18), mVSV); t.rotation.z = Math.PI / 2; g.add(t); g.add(U.sphere(0.17, mVSV, [-0.17, 0, 0])); g.add(U.sphere(0.17, mVSV, [0.17, 0, 0])); return g; }
  function daiPT() { var g = new T.Group(); [[0, 0, 0], [0.13, 0.08, 0.03], [-0.12, 0.07, -0.04], [0.02, -0.12, 0.08], [-0.05, 0.04, 0.13]].forEach(function (p) { g.add(U.sphere(0.105, mDai, p)); }); return g; }
  function nhoPT() { var g = new T.Group(); g.add(U.sphere(0.085, mNho, [-0.07, 0, 0])); g.add(U.sphere(0.085, mNho, [0.07, 0.03, 0])); return g; }
  function muoi() { return U.sphere(0.075, mMuoi, [0, 0, 0]); }
  function nuocG() { return U.sphere(0.062, mNuoc, [0, 0, 0]); }
  var LOAI = [[viSinh, 3, 0.22], [daiPT, 4, 0.2], [nhoPT, 6, 0.13], [muoi, 7, 0.08], [nuocG, 14, 0.06]];
  // mỗi màng giữ các loại có chỉ số < giu
  var GIU = [1, 2, 3, 4], TEN = ['mf', 'uf', 'nf', 'ro'], MAU = [0x7986CB, 0x5C6BC0, 0x3F51B5, 0x283593], KHE = [0.34, 0.22, 0.13, 0.075], nhom = [], hat = [], tt = new T.Group();
  X.forEach(function (x, m) {
    var g = new T.Group(); nhom.push(g);
    var mt = can(MAU[m]), n = Math.round(W / (KHE[m] + 0.2)), buoc = W / n;
    for (i = 0; i < n; i++) g.add(U.box(buoc - KHE[m] * 0.55, 0.22, D, mt, [x - W / 2 + (i + 0.5) * buoc, YM, 0]));
    tt.add(U.box(W + 0.12, 2.0, D + 0.1, mo(0xBFDDF2, 0.07), [x, YM + 1.12, 0])); tt.add(U.box(W + 0.12, 1.55, D + 0.1, mo(0xBFDDF2, 0.07), [x, YM - 0.9, 0]));
    var stt = 0;
    LOAI.forEach(function (L, loai) { for (j = 0; j < L[1]; j++) { var o = L[0](); g.add(o); hat.push({ o: o, m: m, loai: loai, cx: x, k: stt++, r: L[2] }); } });
    for (i = 0; i <= m; i++) tt.add(U.sphere(0.12, can(0xECEFF1, { emissive: 0xFFFFFF, emissiveIntensity: 0.4 }), [x - 0.15 * m + 0.3 * i, YM + 2.42, 0]));
  });
  tt.add(U.box(14.2, 0.08, 3.6, can(0x1E262E), [0, 0.25, 0]));
  function capNhat(tg) {
    hat.forEach(function (h) {
      var giu = h.loai < GIU[h.m], a = (h.k * 0.618034) % 1, b = (h.k * 0.754877) % 1, u = (tg * (0.09 + 0.05 * b) + a) % 1;
      var x = h.cx + (a - 0.5) * (W - 0.55) + Math.sin(tg * 1.3 + h.k) * 0.08, z = ((h.k * 0.569) % 1 - 0.5) * (D - 0.4), y;
      if (giu) y = YM + 0.14 + h.r + Math.abs(Math.sin(tg * (0.7 + b) + h.k)) * (0.25 + 1.35 * b);
      else y = u < 0.5 ? YM + 1.9 - (u / 0.5) * 1.78 : YM + 0.12 - ((u - 0.5) / 0.5) * 1.62;
      h.o.position.set(x, y, z); h.o.rotation.set(Math.sin(tg + h.k) * 0.4, h.k + tg * 0.3, Math.cos(tg * 0.8 + h.k) * 0.3);
    });
  }
  capNhat(0);
  var CN = ['Mao dẫn 0,01–2 µm, giữ tế bào vi sinh vật.', 'Giữ đại phân tử 2.000–300.000 Da (protein, dextrin).', 'Tách phân tử 300–1.000 Da.', 'Giữ các chất hòa tan, chỉ cho nước đi qua.'];
  return {
    ten: 'Bốn loại màng MF, UF, NF, RO', camera: { pos: [0.8, 5.0, 15.8], target: [0, 2.3, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'mf', ten: 'Vi lọc MF', obj: nhom[0], neo: [X[0] - 1.3, YM + 3.05, 0], tach: [(0 - 1.5) * 0.7, 0, 0], chucNang: CN[0] },
      { so: 2, id: 'uf', ten: 'Siêu lọc UF', obj: nhom[1], neo: [X[1] - 0.6, YM + 2.75, 0], tach: [(1 - 1.5) * 0.7, 0, 0], chucNang: CN[1] },
      { so: 3, id: 'nf', ten: 'Lọc nano NF', obj: nhom[2], neo: [X[2] - 0.6, YM + 2.75, 0], tach: [(2 - 1.5) * 0.7, 0, 0], chucNang: CN[2] },
      { so: 4, id: 'ro', ten: 'Thẩm thấu ngược RO', obj: nhom[3], neo: [X[3] - 0.6, YM + 2.75, 0], tach: [(3 - 1.5) * 0.7, 0, 0], chucNang: CN[3] },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#8BC34A', 'Vi sinh vật (que xanh) · đại phân tử (cụm cam)'], ['#AB47BC', 'Chất hòa tan nhỏ: bi vàng, bi tím · nước: giọt xanh']],
    buoc: [
      { ten: 'MF giữ tế bào vi sinh vật, mao dẫn 0,01–2 µm', pha: [], bp: 'mf' },
      { ten: 'UF giữ thêm đại phân tử 2.000–300.000 Da', pha: [], bp: 'uf' },
      { ten: 'NF tách phân tử 300–1.000 Da', pha: [], bp: 'nf' },
      { ten: 'RO giữ các chất hòa tan, chỉ cho nước đi qua', pha: [], bp: 'ro' },
    ],
  };
};
