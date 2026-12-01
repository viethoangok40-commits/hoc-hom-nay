/* Mô hình: LẮNG – CHÊNH KHỐI LƯỢNG RIÊNG DƯỚI TRỌNG LỰC – bài CNTP-Ngay03, Cảnh 4.1.
   NGUỒN BÀI (LVVM tr.70 qua bài cũ; ghi chú lớp): hạt nặng hơn pha lỏng thì chìm, nhẹ hơn thì nổi; huyền phù càng to, càng thô thì lắng càng nhanh; thời gian dài, hiệu quả phân riêng không cao.
   KIẾN THỨC NỀN (chỉ để vẽ đúng chiều): định luật Stokes – vận tốc lắng tăng theo bình phương đường kính hạt (Cảnh 4.2 của bài dùng Stokes).
   Cách vẽ của album: ba ống cùng chiều cao chứa hạt nặng to, vừa, nhỏ; ống thứ tư chứa hạt nhẹ hơn pha lỏng nên nổi. Tốc độ tương đối nén lại cho xem được, không phải số đo. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['lang-trong-luc'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mNang = can(0xA1887F, { emissive: 0x4E342E, emissiveIntensity: 0.35 }), mNhe = can(0xFFD54F, { emissive: 0xFF8F00, emissiveIntensity: 0.4 });
  var Y = 0.7, H = 4.0, R = 0.95, i, k;
  var gTo = new T.Group(), gVua = new T.Group(), gNho = new T.Group(), gNhe = new T.Group(), tt = new T.Group(), ds = [];
  [[-4.2, gTo, 0.2, 18, 1.0, mNang, 1], [-1.4, gVua, 0.13, 36, 0.45, mNang, 1], [1.4, gNho, 0.065, 90, 0.12, mNang, 1], [4.2, gNhe, 0.16, 24, 0.5, mNhe, -1]].forEach(function (c) {
    var x = c[0];
    var than = new T.Mesh(new T.CylinderGeometry(R, R, H, 40, 1, true), mo(0xCFE8F5, 0.12)); than.position.set(x, Y + H / 2, 0); tt.add(than);
    var day = new T.Mesh(new T.CylinderGeometry(R + 0.06, R + 0.06, 0.12, 40), mKim); day.position.set(x, Y - 0.06, 0); tt.add(day);
    var mieng = new T.Mesh(new T.TorusGeometry(R, 0.05, 8, 40), mKim); mieng.rotation.x = Math.PI / 2; mieng.position.set(x, Y + H, 0); tt.add(mieng);
    var nuoc = new T.Mesh(new T.CylinderGeometry(R - 0.04, R - 0.04, H - 0.45, 40), mo(0x2A8FC0, 0.1)); nuoc.position.set(x, Y + (H - 0.45) / 2, 0); tt.add(nuoc);
    for (k = 0; k < c[3]; k++) {
      var s = U.sphere(c[2], c[5], [0, 0, 0]); c[1].add(s); var a = k * 2.399963, r = (R - 0.12 - c[2]) * Math.sqrt((k + 0.5) / c[3]);
      var tang = Math.floor(k * c[2] * c[2] * 3.2), cao = c[2] + tang * c[2] * 0.62 + ((k * 0.31) % 1) * c[2];
      ds.push({ m: s, x: x + Math.cos(a) * r, z: Math.sin(a) * r, y0: Y + 0.25 + (Math.abs(Math.sin(k * 127.1 + c[0] * 3.7) * 43758.5453) % 1) * (H - 0.9), v: c[4] * (0.9 + 0.2 * ((k * 0.569) % 1)), dich: c[6] > 0 ? Y + cao : Y + H - 0.5 - cao * 0.6, huong: c[6], k: k });
    }
  });
  tt.add(U.box(12, 0.08, 3.6, can(0x1E262E), [0, 0.52, 0]));
  function capNhat(tg) {
    var u = (tg % 20) / 20, t = Math.max(0, u - 0.06) * 20;
    ds.forEach(function (o) {
      var y = o.huong > 0 ? Math.max(o.dich, o.y0 - t * o.v * 0.75) : Math.min(o.dich, o.y0 + t * o.v * 0.75), dang = Math.abs(y - o.dich) > 0.01;
      o.m.position.set(o.x + (dang ? Math.sin(tg * 2 + o.k) * 0.035 : 0), y, o.z);
    });
  }
  capNhat(0);
  return {
    ten: 'Lắng dưới trọng lực', camera: { pos: [0.6, 4.8, 15.6], target: [0.2, 2.55, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'to', ten: 'Hạt nặng, to', obj: gTo, neo: [-4.2, Y + H + 0.3, 0], tach: [-0.8, 0.9, 0], chucNang: 'Nặng hơn pha lỏng nên chìm; càng to, thô càng nhanh.' },
      { so: 2, id: 'vua', ten: 'Hạt nặng, vừa', obj: gVua, neo: [-1.4, Y + H + 0.75, 0], tach: [-0.3, 1.5, 0], chucNang: 'Lắng chậm hơn hạt to.' },
      { so: 3, id: 'nho', ten: 'Hạt nặng, nhỏ', obj: gNho, neo: [1.4, Y + H + 0.3, 0], tach: [0.3, 1.5, 0], chucNang: 'Lắng rất chậm: thời gian dài, hiệu quả không cao.' },
      { so: 4, id: 'nhe', ten: 'Hạt nhẹ hơn pha lỏng', obj: gNhe, neo: [4.2, Y + H + 0.75, 0], tach: [0.8, 0.9, 0], chucNang: 'Nhẹ hơn thì nổi.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#A1887F', 'Hạt nặng hơn pha lỏng'], ['#FFD54F', 'Hạt nhẹ hơn']],
    buoc: [
      { ten: 'Lắng dựa vào chênh khối lượng riêng dưới trọng lực', pha: [], bp: 'to' },
      { ten: 'Nặng hơn pha lỏng thì chìm, nhẹ hơn thì nổi', pha: [], bp: 'nhe' },
      { ten: 'Hạt càng to, càng thô thì lắng càng nhanh', pha: [], bp: 'nho' },
    ],
  };
};
