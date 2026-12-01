/* Mô hình: LỰC LY TÂM VÀ KHỐI LƯỢNG RIÊNG – bài CNTP-Ngay01, Cảnh 1.1.
   NGUỒN BÀI (khẳng định của bài, LVVM 2011 tr.80, 86): ly tâm dùng lực ly tâm để phân riêng các cấu tử có khối lượng riêng khác nhau; chênh lệch càng lớn càng dễ tách; F = m·R·ω², lực tỷ lệ với bán kính
   và bình phương vận tốc góc.
   Cách vẽ của album (không phải số đo): thùng quay nhìn nghiêng chứa chất lỏng và hai loại hạt (nặng đỏ, nhẹ vàng); mũi tên lực đặt trên hai hạt mẫu có chiều dài đúng tỷ lệ m·R·ω² giữa các mức
   ω ×1, ×2, ×3 (so tương đối, không có đơn vị); tốc độ quay và tốc độ tách vẽ chậm lại cho dễ nhìn. Hạt nhẹ hơn chất lỏng nên bị đẩy về phía trục (kiến thức nền). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['luc-ly-tam'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mKim = can(0xB0BEC5, { metalness: 0.7, roughness: 0.3 }), mNang = can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.35 }), mNhe = can(0xFFD54F, { emissive: 0xFF8F00, emissiveIntensity: 0.35 }), mF = can(0x80DEEA, { emissive: 0x00ACC1, emissiveIntensity: 0.8 });
  var R = 3.0, Y = 1.0, i, k;
  var thung = new T.Group(), nang = new T.Group(), nhe = new T.Group(), luc = new T.Group(), tt = new T.Group();
  var thanh = new T.Mesh(new T.CylinderGeometry(R, R, 1.5, 64, 1, true), mo(0xCFE8F5, 0.17)); thanh.position.y = Y + 0.75; thung.add(thanh);
  var day = new T.Mesh(new T.CylinderGeometry(R, R, 0.14, 64), can(0x455A64, { metalness: 0.5 })); day.position.y = Y - 0.07; thung.add(day);
  [Y, Y + 1.5].forEach(function (y) { var v = new T.Mesh(new T.TorusGeometry(R, 0.07, 10, 72), mKim); v.rotation.x = Math.PI / 2; v.position.y = y; thung.add(v); });
  var nuoc = new T.Mesh(new T.CylinderGeometry(R - 0.05, R - 0.05, 0.9, 64), mo(0x4FC3F7, 0.16)); nuoc.position.y = Y + 0.46; thung.add(nuoc);
  var roto = new T.Group(); for (i = 0; i < 4; i++) { var a = i * Math.PI / 2; roto.add(U.tube([0, Y + 0.05, 0], [Math.cos(a) * (R - 0.1), Y + 0.05, Math.sin(a) * (R - 0.1)], 0.045, can(0x78909C))); } thung.add(roto);
  tt.add(U.tube([0, 0.1, 0], [0, Y + 2.1, 0], 0.17, mKim)); tt.add(U.box(3.0, 0.5, 2.2, can(0x37474F), [0, 0.35, 0])); tt.add(U.box(10, 0.08, 7, can(0x1E262E), [0, 0.05, 0]));
  var hat = [];
  for (k = 0; k < 46; k++) { var la = k % 2 === 0, s = U.sphere(la ? 0.15 : 0.13, la ? mNang : mNhe, [0, 0, 0]); (la ? nang : nhe).add(s); hat.push({ m: s, nang: la, r0: 0.45 + (R - 0.8) * Math.sqrt((k * 0.618034) % 1), a: k * 2.399963, h: Y + 0.18 + 0.62 * ((k * 0.754877) % 1), t: (k * 0.569) % 1 }); }
  // hai hạt mẫu có mũi tên lực: cùng khối lượng, bán kính R và 2R
  function muiTen() { var g = new T.Group(), than = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, 1, 10), mF), dau = new T.Mesh(new T.ConeGeometry(0.15, 0.28, 14), mF); than.geometry.translate(0, 0.5, 0); than.rotation.z = -Math.PI / 2; dau.rotation.z = -Math.PI / 2; g.add(than); g.add(dau); g.userData = { than: than, dau: dau }; luc.add(g); return g; }
  var mau = [1.1, 2.2].map(function (rr) { var q = U.sphere(0.2, mNang, [0, 0, 0]); luc.add(q); return { r: rr, q: q, f: muiTen() }; });
  var st = { t: null, goc: 0, tach: 0, w: -1 };
  function capNhat(tg, e, val) {
    var w = val ? val.w : 1, dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg;
    st.goc += dt * 0.55 * w;
    var dich = w === 0 ? 0 : 1; st.tach += (dich - st.tach) * Math.min(1, dt * (w === 0 ? 0.25 : 0.09 * w * w));
    hat.forEach(function (o) {
      var p = sm((st.tach * 1.5 - o.t * 0.5)), rd = o.nang ? o.r0 + (R - 0.24 - o.t * 0.2 - o.r0) * p : o.r0 + (0.42 + o.t * 0.5 - o.r0) * p, an = o.a + st.goc;
      o.m.position.set(Math.cos(an) * rd, o.h, Math.sin(an) * rd);
    });
    mau.forEach(function (m, j) {
      var an = st.goc + j * 0.42, x = Math.cos(an) * m.r, z = Math.sin(an) * m.r, dai = 0.075 * m.r * w * w;
      m.q.position.set(x, Y + 1.75, z); m.f.position.set(x + Math.cos(an) * 0.18, Y + 1.75, z + Math.sin(an) * 0.18); m.f.rotation.y = -an;
      m.f.visible = w > 0; m.f.userData.than.scale.y = Math.max(0.001, dai); m.f.userData.dau.position.x = dai + 0.12;
    });
    roto.rotation.y = -st.goc;
  }
  capNhat(0, 0, { w: 1 });
  return {
    ten: 'Lực ly tâm và khối lượng riêng', camera: { pos: [0.5, 8.4, 11.2], target: [0, 1.5, 0] }, khoangCachMax: 20,
    dieuKhien: [{ id: 'w', nhan: 'Vận tốc góc ω', min: 0, max: 3, buoc: 1, mac: 1, don: '', chu: function (v) { return v === 0 ? 'đứng yên' : v === 1 ? 'ω → lực F' : v === 2 ? '2ω → lực 4F' : '3ω → lực 9F'; } }],
    boPhan: [
      { so: 1, id: 'thung', ten: 'Thùng quay chứa chất lỏng', obj: thung, neo: [-R, Y + 1.5, 0], tach: [0, -0.4, 0], chucNang: 'Quay để tạo lực ly tâm tác dụng lên các cấu tử.' },
      { so: 2, id: 'nang', ten: 'Cấu tử khối lượng riêng lớn', obj: nang, neo: [R - 0.4, Y + 0.7, 1.4], tach: [0, 0.9, 0], chucNang: 'Bị đưa ra xa trục.' },
      { so: 3, id: 'nhe', ten: 'Cấu tử khối lượng riêng nhỏ', obj: nhe, neo: [-0.6, Y + 0.7, 1.0], tach: [0, 1.8, 0], chucNang: 'Dồn về gần trục.' },
      { so: 4, id: 'luc', ten: 'Lực ly tâm F = m·R·ω²', obj: luc, neo: [2.2, Y + 2.3, 0], tach: [0, 2.6, 0], chucNang: 'Tỷ lệ với bán kính R và bình phương vận tốc góc ω.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#E53935', 'Khối lượng riêng lớn'], ['#FFD54F', 'Khối lượng riêng nhỏ']],
    buoc: [
      { ten: 'Thùng quay tạo lực ly tâm lên các cấu tử', pha: [], bp: 'thung' },
      { ten: 'Cấu tử khối lượng riêng lớn ra xa trục, nhỏ dồn về gần trục', pha: [], bp: 'nang' },
      { ten: 'F = m·R·ω²: gấp đôi bán kính thì lực gấp đôi, gấp đôi ω thì lực gấp bốn', pha: [], bp: 'luc' },
    ],
  };
};
