/* Mô hình: PHÁ KEO – MẤT LỚP BẢO VỆ HOẶC TRUNG HÒA ĐIỆN TÍCH ĐỂ HẠT KẾT TỤ RỒI LẮNG – bài CNTP-Ngay03, Cảnh 4.4.
   NGUỒN BÀI (diễn đạt của bài cũ, cần đối chiếu bài giảng; Lê Mỹ Hồng 2005; LVVM tr.73): hạt keo bền vì rất nhỏ, có lớp bảo vệ ưa nước như pectin và cùng điện tích nên đẩy nhau; phá keo là bỏ lớp vỏ hoặc
   trung hòa điện tích để hạt kết tụ rồi lắng hoặc lọc được. Năm tác nhân: pectinaza, PME + Ca²⁺, bentonite, nhiệt, chất hồ.
   Cách vẽ của album (không phải số đo): sáu hạt phóng to rất nhiều lần; lớp vỏ là các sợi quanh hạt; dấu trên hạt chỉ ý "cùng dấu" (album vẽ dấu trừ, bài không nêu dấu nào). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['pha-keo-ket-tu'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mHat = can(0xFF8A65, { emissive: 0xBF360C, emissiveIntensity: 0.3 }), mVo = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.5 }), mDau = can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.5 }), mTac = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.8 }), mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 });
  var gHat = new T.Group(), gVo = new T.Group(), gDau = new T.Group(), gTac = new T.Group(), gCan = new T.Group(), tt = new T.Group(), i, k;
  var dau = [[-2.6, 4.1, 0], [0.1, 4.6, -0.5], [2.6, 3.9, 0.3], [-1.9, 2.4, 0.5], [0.7, 2.6, 0.4], [2.5, 2.2, -0.4]];
  var cum = [[-0.52, 0, 0.1], [0.5, 0.02, -0.05], [0, 0.45, 0.35], [0.02, 0.4, -0.5], [-0.28, 0.82, -0.05], [0.4, 0.78, 0.1]];
  var ds = dau.map(function (p, n) {
    var h = U.sphere(0.46, mHat, [0, 0, 0]); gHat.add(h);
    var vo = new T.Group(); gVo.add(vo);
    for (k = 0; k < 26; k++) { var y = 1 - 2 * (k + 0.5) / 26, r = Math.sqrt(1 - y * y), a = k * 2.399963; var d = [Math.cos(a) * r, y, Math.sin(a) * r]; var s = U.tube([d[0] * 0.44, d[1] * 0.44, d[2] * 0.44], [d[0] * 0.74 + d[2] * 0.12, d[1] * 0.74 + d[0] * 0.12, d[2] * 0.74 + d[1] * 0.12], 0.035, mVo); vo.add(s); }
    var dg = new T.Group(); gDau.add(dg); dg.add(U.box(0.34, 0.08, 0.05, mDau, [0, 0, 0.5]));
    return { h: h, vo: vo, dg: dg, p: p, n: n };
  });
  var tac = []; for (k = 0; k < 18; k++) { var o = new T.Mesh(new T.OctahedronGeometry(0.15), mTac); gTac.add(o); tac.push(o); }
  var coc = new T.Mesh(new T.CylinderGeometry(4.2, 4.2, 5.4, 56, 1, true), mo(0xCFE8F5, 0.07)); coc.position.y = 3.0; tt.add(coc);
  var day = new T.Mesh(new T.CylinderGeometry(4.28, 4.28, 0.14, 56), mKim); day.position.y = 0.25; tt.add(day);
  var mDuc = mo(0xE8B070, 0.16), duc = new T.Mesh(new T.CylinderGeometry(4.14, 4.14, 4.8, 56), mDuc); duc.position.y = 2.75; tt.add(duc);
  var lop = new T.Mesh(new T.CylinderGeometry(2.2, 2.4, 0.18, 40), can(0xBF6E4E, { transparent: true, opacity: 0.75 })); lop.position.y = 0.42; gCan.add(lop);
  function capNhat(tg) {
    var u = (tg % 20) / 20;
    var den = sm((u - 0.18) / 0.16), mat = sm((u - 0.34) / 0.14), tu = sm((u - 0.5) / 0.18), lang = sm((u - 0.72) / 0.14), het = 1 - sm((u - 0.95) / 0.05);
    mat *= het; tu *= het; lang *= het;
    ds.forEach(function (d) {
      /* chưa phá: lơ lửng và giữ khoảng cách */
      var x = d.p[0] + Math.sin(tg * 1.7 + d.n * 2) * 0.28, y = d.p[1] + Math.cos(tg * 1.3 + d.n) * 0.24, z = d.p[2] + Math.sin(tg * 1.1 + d.n * 3) * 0.2;
      var cx = cum[d.n][0], cy = 3.0 + cum[d.n][1], cz = cum[d.n][2];
      x += (cx - x) * tu; y += (cy - y) * tu; z += (cz - z) * tu; y -= 2.1 * lang;
      d.h.position.set(x, y, z); d.vo.position.set(x, y, z); d.dg.position.set(x, y, z);
      d.vo.scale.setScalar(Math.max(0.02, 1 - mat)); d.vo.visible = mat < 0.96; d.vo.rotation.y = tg * 0.4 + d.n; d.dg.visible = mat < 0.55;
    });
    tac.forEach(function (o, k) { var d = dau[k % 6], f = den; var sx = (k % 2 ? 4.3 : -4.3), sy = 5.2 - (k % 5) * 0.6, sz = (k % 3 - 1) * 1.4; var a = k * 2.1 + tg; o.visible = den > 0.02 && mat < 0.97 && het > 0.5; o.position.set(sx + (d[0] + Math.cos(a) * 0.85 - sx) * f, sy + (d[1] + Math.sin(a) * 0.85 - sy) * f, sz + (d[2] + Math.sin(a * 1.3) * 0.5 - sz) * f); o.rotation.set(tg + k, tg * 0.7, 0); });
    mDuc.opacity = 0.17 - 0.13 * lang; lop.visible = lang > 0.05; lop.scale.set(lang, lang, lang);
  }
  capNhat(0);
  return {
    ten: 'Phá keo: kết tụ rồi lắng', camera: { pos: [1.0, 6.6, 15.4], target: [0.2, 2.85, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'hat', ten: 'Hạt keo (phóng to)', obj: gHat, neo: [-3.0, 4.7, 0.6], tach: [-1.5, 0.3, 0], chucNang: 'Rất nhỏ nên bền, khó lắng.' },
      { so: 2, id: 'vo', ten: 'Lớp bảo vệ ưa nước (như pectin)', obj: gVo, neo: [0.1, 5.5, -0.3], tach: [0, 1.4, 0], chucNang: 'Mất lớp bảo vệ thì hạt lại gần nhau được.' },
      { so: 3, id: 'dien', ten: 'Điện tích cùng dấu', obj: gDau, neo: [2.7, 4.5, 0.8], tach: [1.4, 0.5, 1.0], chucNang: 'Cùng điện tích nên đẩy nhau; trung hòa thì hết đẩy.' },
      { so: 4, id: 'tacnhan', ten: 'Tác nhân phá keo', obj: gTac, neo: [-3.8, 2.2, 1.2], tach: [-1.2, -0.3, 1.4], chucNang: 'Pectinaza, PME + Ca²⁺, bentonite, nhiệt hoặc chất hồ.' },
      { so: 5, id: 'can', ten: 'Khối kết tụ lắng xuống', obj: gCan, neo: [2.2, 0.55, 1.8], tach: [1.0, -0.2, 1.8], chucNang: 'Kết tụ thành khối to rồi lắng hoặc lọc được.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Lớp bảo vệ'], ['#FFEB3B', 'Tác nhân phá keo']],
    buoc: [
      { ten: 'Hạt keo bền vì rất nhỏ, có lớp bảo vệ và cùng điện tích', pha: [], bp: 'vo' },
      { ten: 'Phá keo: bỏ lớp vỏ hoặc trung hòa điện tích', pha: [], bp: 'tacnhan' },
      { ten: 'Hạt kết tụ thành khối to rồi lắng hoặc lọc được', pha: [], bp: 'can' },
    ],
  };
};
