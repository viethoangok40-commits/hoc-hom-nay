/* Mô hình: LIÊN KẾT CỘNG HÓA TRỊ – DÙNG CHUNG MỘT, HAI, BA CẶP ELECTRON; ĐỀU HAY LỆCH – bài D006, Cảnh 2.2.
   NGUỒN BÀI (OpenStax Biology 2e, mục 2.1): các nguyên tử dùng chung electron, một, hai hoặc ba cặp (đơn, đôi, ba); electron vẫn thuộc về cả hai; dùng chung không đều thành liên kết phân cực như O–H,
   dùng chung đều thì không phân cực.
   KIẾN THỨC NỀN (ví dụ quen thuộc, bài không nêu tên): H–H liên kết đơn, O=O liên kết đôi, N≡N liên kết ba.
   Cách vẽ của album: chỉ vẽ các cặp electron DÙNG CHUNG; quỹ đạo, kích thước nguyên tử và độ dài liên kết không theo tỷ lệ thật. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['lien-ket-cong-hoa-tri'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false }); }
  var mE = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.9 });
  var tt = new T.Group(), cac = [];
  function cap(x, y, mauA, mauB, rA, rB, soCap, lech) {
    var g = new T.Group(), d = 1.25, e = [], i;
    [[-d / 2 - 0.12, mauA, rA], [d / 2 + 0.12, mauB, rB]].forEach(function (a) {
      g.add(U.sphere(a[2] * 0.42, can(a[1]), [x + a[0], y, 0]));
      g.add(U.sphere(a[2], mo(a[1], 0.2), [x + a[0], y, 0]));
    });
    for (i = 0; i < soCap * 2; i++) { var s = U.sphere(0.12, mE, [x, y, 0]); g.add(s); e.push(s); }
    cac.push({ x: x, y: y, e: e, soCap: soCap, lech: lech || 0 });
    return g;
  }
  var don = cap(-3.1, 3.7, 0xE0E0E0, 0xE0E0E0, 0.85, 0.85, 1);
  var doi = cap(2.6, 3.7, 0xE53935, 0xE53935, 1.05, 1.05, 2);
  var ba = cap(-3.1, 1.35, 0x3F6FD8, 0x3F6FD8, 1.05, 1.05, 3);
  var lech = cap(2.6, 1.35, 0xE53935, 0xE0E0E0, 1.1, 0.85, 1, -0.38);
  tt.add(U.box(12.5, 0.08, 4.5, can(0x1E262E), [-0.2, -0.15, 0]));
  function capNhat(tg) {
    cac.forEach(function (c) {
      c.e.forEach(function (s, i) {
        var k = Math.floor(i / 2), a = tg * 2.4 + i % 2 * Math.PI + k * 2.1, tam = (k - (c.soCap - 1) / 2) * 0.42;
        s.position.set(c.x + c.lech + Math.cos(a) * 0.34, c.y + tam + Math.sin(a) * 0.14, Math.sin(a) * 0.52);
      });
    });
  }
  capNhat(0);
  return {
    ten: 'Liên kết cộng hóa trị', camera: { pos: [0.4, 3.9, 14.2], target: [-0.1, 2.35, 0] }, khoangCachMax: 21,
    boPhan: [
      { so: 1, id: 'don', ten: 'Đơn: 1 cặp (ví dụ H–H)', obj: don, neo: [-3.1, 4.85, 0], tach: [-1.2, 0.5, 0], chucNang: 'Hai nguyên tử dùng chung một cặp electron.' },
      { so: 2, id: 'doi', ten: 'Đôi: 2 cặp (ví dụ O=O)', obj: doi, neo: [2.6, 5.0, 0], tach: [1.2, 0.5, 0], chucNang: 'Dùng chung hai cặp electron.' },
      { so: 3, id: 'ba', ten: 'Ba: 3 cặp (ví dụ N≡N)', obj: ba, neo: [-4.4, 0.45, 0.6], tach: [-1.2, -0.3, 0], chucNang: 'Dùng chung ba cặp electron.' },
      { so: 4, id: 'lech', ten: 'Dùng chung lệch: O–H', obj: lech, neo: [3.9, 0.45, 0.6], tach: [1.2, -0.3, 0], chucNang: 'Electron bị hút lệch về O nên có điện tích từng phần.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Electron dùng chung'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Dùng chung một, hai hoặc ba cặp: liên kết đơn, đôi, ba', pha: [], bp: 'don' },
      { ten: 'Khác liên kết ion: electron vẫn thuộc về cả hai nguyên tử', pha: [], bp: 'doi' },
      { ten: 'Dùng chung đều thì không phân cực', pha: [], bp: 'ba' },
      { ten: 'Dùng chung không đều, như O–H, thì phân cực', pha: [], bp: 'lech' },
    ],
  };
};
