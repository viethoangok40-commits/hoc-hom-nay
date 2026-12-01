/* Mô hình: SƠ CHẾ TRƯỚC KHI ÉP – LÀM BIẾN TÍNH CHẤT NGUYÊN SINH, PHÁ TẾ BÀO – bài CNTP-Ngay03, Cảnh 2.3.
   NGUỒN BÀI (slide; lời cô ghi lại): làm biến tính chất nguyên sinh hay làm chết tế bào (đun nóng, enzyme pectinaza + proteaza, dòng điện); lạnh đông chậm tạo tinh thể đá lớn phá cấu trúc tế bào; siêu âm
   làm yếu liên kết; đun nóng thường 80–85 °C để protein nguyên sinh đông tụ, pectinaza thủy phân pectin giữ vách (giáo trình qua bài cũ, cần đối chiếu bài giảng).
   Cách vẽ của album (không phải số đo): cụm bảy tế bào; chọn một cách sơ chế bằng thanh trượt; sau sơ chế tấm ép hạ xuống và dịch bào chảy ra nhiều hơn so với không sơ chế. Không so hiệu quả giữa các cách. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['so-che-pha-te-bao'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mKim = can(0xB0BEC5, { metalness: 0.8, roughness: 0.3 }), mVach = can(0x7CB342, { transparent: true, opacity: 0.3, depthWrite: false }), mDich = can(0xEC407A, { emissive: 0xAD1457, emissiveIntensity: 0.4 }), mNS = can(0xFFE082, { emissive: 0xFFA000, emissiveIntensity: 0.35 });
  var i, k;
  var gTB = new T.Group(), gNS = new T.Group(), gTac = new T.Group(), gPit = new T.Group(), gDich = new T.Group(), tt = new T.Group();
  var vt = [[0, 0, 0], [-1.75, 0, 0], [1.75, 0, 0], [-0.9, 1.4, 0], [0.9, 1.4, 0], [-0.9, -1.4, 0], [0.9, -1.4, 0]], CY = 3.2;
  var tb = vt.map(function (p, n) {
    var v = new T.Mesh(new T.SphereGeometry(0.9, 28, 18), mVach.clone()); v.position.set(p[0], CY + p[1], 0); gTB.add(v);
    var ns = U.sphere(0.34, mNS.clone(), [p[0], CY + p[1], 0]); gNS.add(ns);
    var d = []; for (k = 0; k < 12; k++) { var s = U.sphere(0.1, mDich, [0, 0, 0]); gDich.add(s); var y = 1 - 2 * (k + 0.5) / 12, r = Math.sqrt(1 - y * y), a = k * 2.399963; d.push({ m: s, p: [p[0] + Math.cos(a) * r * 0.62, CY + p[1] + y * 0.62, Math.sin(a) * r * 0.62], f: (k * 0.618 + n * 0.37) % 1 }); }
    return { v: v, ns: ns, d: d, p: p, n: n };
  });
  /* tác nhân của năm cách */
  var nhom = [new T.Group(), new T.Group(), new T.Group(), new T.Group(), new T.Group()]; nhom.forEach(function (g) { gTac.add(g); });
  for (k = 0; k < 6; k++) nhom[0].add(U.box(0.14, 2.6, 0.5, mKim, [-2.4 + k * 0.96, CY, 0.7]));
  for (k = 0; k < 7; k++) { var l = new T.Mesh(new T.ConeGeometry(0.28, 0.8, 16), can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.9 })); l.position.set(-2.4 + k * 0.8, 0.65, 0.6); nhom[1].add(l); }
  for (k = 0; k < 12; k++) { var c = new T.Mesh(new T.OctahedronGeometry(0.34), can(0xE1F5FE, { transparent: true, opacity: 0.85, roughness: 0.1 })); var q = vt[k % 7]; c.position.set(q[0] + Math.sin(k * 3) * 0.55, CY + q[1] + Math.cos(k * 2) * 0.55, 0.65 + (k % 3) * 0.12); nhom[2].add(c); }
  for (k = 0; k < 14; k++) { var t = new T.Mesh(new T.TorusGeometry(0.17, 0.07, 8, 20, Math.PI * 1.5), can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.8 })); nhom[3].add(t); }
  for (k = 0; k < 5; k++) { var w = new T.Mesh(new T.TorusGeometry(1, 0.035, 8, 56, Math.PI * 0.7), can(0x80DEEA, { emissive: 0x26C6DA, emissiveIntensity: 0.8 })); w.rotation.z = -Math.PI * 0.35; nhom[4].add(w); }
  var pit = U.box(6.0, 0.3, 2.2, mKim, [0, 0, 0]); gPit.add(pit); gPit.add(U.tube([0, 0.1, 0], [0, 1.6, 0], 0.2, mKim));
  var khay = U.box(6.6, 0.14, 2.6, mKim, [0, 0.35, 0]); tt.add(khay);
  var vung = new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 0.16, 48), can(0xEC407A, { transparent: true, opacity: 0.65 })); vung.position.y = 0.48; gDich.add(vung);
  tt.add(U.box(10, 0.08, 4.4, can(0x1E262E), [0, 0.22, 0]));
  var CHU = ['xé nghiền', 'đun nóng (thường 80–85 °C)', 'lạnh đông chậm: đá lớn', 'enzyme pectinaza, proteaza', 'siêu âm: làm yếu liên kết'];
  function capNhat(tg, e, val) {
    var cach = val ? Math.round(val.cach) : 1, u = (tg % 14) / 14;
    var tacDong = cach > 0 ? sm((u - 0.08) / 0.28) : 0, ep = sm((u - 0.5) / 0.25) * (1 - sm((u - 0.93) / 0.07)), het = 1 - sm((u - 0.93) / 0.07);
    tacDong *= het;
    var phan = ep * (cach > 0 ? 0.35 + 0.55 * tacDong : 0.22);
    nhom.forEach(function (g, n) { g.visible = n + 1 === cach && u < 0.5; });
    nhom[0].position.x = Math.sin(tg * 5) * 0.25;
    nhom[3].children.forEach(function (c, k) { var q = vt[k % 7], a = tg * 1.4 + k; c.position.set(q[0] + Math.cos(a) * 0.9, CY + q[1] + Math.sin(a) * 0.9, 0.5 + Math.sin(a * 0.7) * 0.4); c.rotation.z = a * 2; });
    nhom[4].children.forEach(function (w, k) { var f = (tg * 0.6 + k / 5) % 1; w.position.set(-4.2, CY, 0.7); w.scale.setScalar(0.5 + f * 4.8); });
    pit.position.y = 6.3 - 1.9 * ep; gPit.children[1].position.y = pit.position.y;
    tb.forEach(function (c) {
      var y = 1 - 0.38 * ep; c.v.position.y = CY + c.p[1] * y - 0.35 * ep; c.v.scale.set(1 + 0.12 * ep, y, 1);
      c.v.material.opacity = 0.38 - 0.24 * tacDong; c.v.material.color.setHex(0x7CB342).lerp(new T.Color(0x8D6E63), tacDong);
      c.ns.position.y = c.v.position.y; c.ns.scale.setScalar(1 - 0.45 * tacDong); c.ns.material.color.setHex(0xFFE082).lerp(new T.Color(0xBCAAA4), tacDong);
      c.d.forEach(function (d) { var ra = d.f < phan; var v = (tg * 0.55 + d.f * 3) % 1; if (ra) d.m.position.set(d.p[0] * 1.05, d.p[1] - (d.p[1] - 0.6) * v, d.p[2] + 0.35 * v); else d.m.position.set(d.p[0], c.v.position.y + (d.p[1] - CY - c.p[1]) * y, d.p[2]); });
    });
    vung.scale.set(Math.max(0.02, phan), 1, Math.max(0.02, phan * 0.5)); vung.visible = phan > 0.03;
  }
  capNhat(0, 0, { cach: 1 });
  return {
    ten: 'Sơ chế trước khi ép', camera: { pos: [0.8, 5.8, 14.4], target: [0, 3.0, 0] }, khoangCachMax: 22,
    dieuKhien: [{ id: 'cach', nhan: 'Cách sơ chế', min: 0, max: 5, buoc: 1, mac: 1, don: '', chu: function (v) { return v < 1 ? 'không sơ chế (để so)' : CHU[Math.round(v) - 1]; } }],
    boPhan: [
      { so: 1, id: 'tebao', ten: 'Tế bào và vách', obj: gTB, neo: [-2.5, CY + 0.7, 0.8], tach: [-1.8, 0, 0], chucNang: 'Còn nguyên thì giữ dịch bào bên trong.' },
      { so: 2, id: 'nguyensinh', ten: 'Chất nguyên sinh', obj: gNS, neo: [2.0, CY + 0.2, 1.0], tach: [1.8, 0.4, 1.0], chucNang: 'Làm biến tính hoặc làm chết tế bào thì ép ra được nhiều hơn.' },
      { so: 3, id: 'tacnhan', ten: 'Tác nhân sơ chế', obj: gTac, neo: [-3.0, 1.2, 1.2], tach: [0, 0, 2.2], chucNang: 'Xé nghiền, đun nóng, lạnh đông chậm, enzyme, siêu âm.' },
      { so: 4, id: 'ep', ten: 'Tấm ép', obj: gPit, neo: [2.8, 6.4, 0.8], tach: [0, 1.4, 0], chucNang: 'Ép sau khi sơ chế.' },
      { so: 5, id: 'dich', ten: 'Dịch bào ép được', obj: gDich, neo: [2.2, 0.55, 1.4], tach: [1.5, -0.2, 1.4], chucNang: 'Phần cần thu.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EC407A', 'Dịch bào'], ['#7CB342', 'Vách còn nguyên']],
    buoc: [
      { ten: 'Chọn nguyên liệu nhiều dịch bào, thu hoạch đúng độ chín', pha: [], bp: 'tebao' },
      { ten: 'Sơ chế để biến tính chất nguyên sinh hoặc làm chết tế bào', pha: [], bp: 'tacnhan' },
      { ten: 'Ép thì dịch bào thoát ra được nhiều hơn', pha: [], bp: 'dich' },
    ],
  };
};
