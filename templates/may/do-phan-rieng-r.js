/* Mô hình: ĐỘ PHÂN RIÊNG R = 1 − Cp/Cr – bài CNTP-Ngay01, Cảnh 4.1.
   NGUỒN BÀI (khẳng định của bài, LVVM 2011 tr.106): R = 1 − Cp/Cr, Cp là nồng độ trong permeate, Cr là nồng độ trong retentate, R từ 0 đến 1; R = 1 khi cấu tử không qua màng, R = 0 khi qua hoàn toàn;
   ví dụ giả định của bài: Cp = 2 g/L, Cr = 10 g/L cho R = 0,8.
   Cách vẽ của album: hai bình cùng thể tích ở hai phía màng; Cr giữ ở 10 g/L (20 hạt, mỗi hạt ứng 0,5 g/L), người học kéo Cp từ 0 đến 10 g/L; số hạt trong mỗi bình tỷ lệ đúng với nồng độ.
   Cột bên phải có chiều cao đúng bằng R. Cr = 10 g/L là số của ví dụ trong bài, không phải số đo. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['do-phan-rieng-r'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mHat = can(0xEF6C00, { emissive: 0xBF360C, emissiveIntensity: 0.4 }), mM = can(0x7E57C2), mKim = can(0xB0BEC5, { metalness: 0.7, roughness: 0.3 });
  var XR = -2.3, XP = 2.3, W = 3.0, H = 3.0, D = 1.8, Y = 0.75, i, k;
  var ret = new T.Group(), per = new T.Group(), mang = new T.Group(), cot = new T.Group(), tt = new T.Group();
  function binh(g, x) { g.add(U.box(W, 0.12, D, mKim, [x, Y - 0.06, 0])); g.add(U.box(W, H, 0.06, mo(0xCFE8F5, 0.14), [x, Y + H / 2, -D / 2])); g.add(U.box(0.07, H, D, mo(0xCFE8F5, 0.3), [x - W / 2, Y + H / 2, 0])); g.add(U.box(0.07, H, D, mo(0xCFE8F5, 0.3), [x + W / 2, Y + H / 2, 0])); g.add(U.box(W - 0.1, H - 0.5, D - 0.08, mo(0x4FC3F7, 0.17), [x, Y + (H - 0.5) / 2, 0])); }
  binh(ret, XR); binh(per, XP);
  // màng nằm giữa hai bình
  for (i = 0; i < 13; i++) mang.add(U.box(0.16, 0.14, D, mM, [0, Y + 0.12 + i * 0.22, 0]));
  mang.add(U.box(0.08, 0.1, D, mM, [0, Y + 3.02, 0]));
  tt.add(U.tube([XR + W / 2, Y + 1.3, 0], [-0.1, Y + 1.3, 0], 0.07, mo(0xCFE8F5, 0.35))); tt.add(U.tube([0.1, Y + 1.3, 0], [XP - W / 2, Y + 1.3, 0], 0.07, mo(0xCFE8F5, 0.35)));
  function hat(g, n) { var a = []; for (k = 0; k < n; k++) { var s = U.sphere(0.15, mHat, [0, 0, 0]); g.add(s); a.push(s); } return a; }
  var hr = hat(ret, 20), hp = hat(per, 20);
  var qua = []; for (k = 0; k < 8; k++) { var w = U.sphere(0.1, mHat, [0, 0, 0]); mang.add(w); qua.push(w); }
  // cột R từ 0 đến 1
  var ong = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 3.0, 28), mo(0xFFFFFF, 0.14)); ong.position.set(5.1, Y + 1.5, 0); cot.add(ong);
  var muc = new T.Mesh(new T.CylinderGeometry(0.19, 0.19, 3.0, 28), can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.55 })); muc.geometry.translate(0, 1.5, 0); muc.position.set(5.1, Y, 0); cot.add(muc);
  [0, 0.5, 1].forEach(function (v) { var r = new T.Mesh(new T.TorusGeometry(0.35, 0.025, 8, 28), can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.7 })); r.rotation.x = Math.PI / 2; r.position.set(5.1, Y + 3.0 * v, 0); cot.add(r); });
  tt.add(U.box(11.5, 0.08, 4, can(0x1E262E), [0.7, 0.45, 0]));
  var st = { muc: 0.8 };
  function dat(a, x, n, tg, pha) { for (k = 0; k < a.length; k++) { a[k].visible = k < n; var u = (k * 0.618034) % 1, v = (k * 0.754877) % 1, w = (k * 0.569) % 1; a[k].position.set(x + (u - 0.5) * (W - 0.6) + Math.sin(tg * 1.4 + k + pha) * 0.09, Y + 0.28 + v * (H - 1.05) + Math.cos(tg * 1.1 + k * 2 + pha) * 0.08, (w - 0.5) * (D - 0.5)); } }
  function capNhat(tg, e, val) {
    var cp = val ? val.cp : 2, R = 1 - cp / 10;
    dat(hr, XR, 20, tg, 0); dat(hp, XP, Math.round(cp * 2), tg, 3);
    for (k = 0; k < 8; k++) { var u = (tg * 0.25 + k / 8) % 1; qua[k].visible = (k / 8) < cp / 10; qua[k].position.set(-1.2 + 2.4 * u, Y + 0.24 + 0.44 * (k % 5) + Math.sin(u * 6 + k) * 0.05, 0.5 - 0.2 * (k % 4)); }
    st.muc += (R - st.muc) * 0.15; muc.scale.y = Math.max(0.001, st.muc);
  }
  capNhat(0, 0, { cp: 2 });
  function so(v) { return String(Math.round(v * 100) / 100).replace('.', ','); }
  return {
    ten: 'Độ phân riêng R của màng', camera: { pos: [2.2, 5.0, 14.9], target: [1.7, 2.15, 0] }, khoangCachMax: 22,
    dieuKhien: [{ id: 'cp', nhan: 'Cp trong permeate (Cr = 10 g/L)', min: 0, max: 10, buoc: 0.5, mac: 2, don: '', chu: function (v) { return so(v) + ' g/L → R = ' + so(1 - v / 10); } }],
    boPhan: [
      { so: 1, id: 'retentate', ten: 'Phía retentate (Cr)', obj: ret, neo: [XR - 1.4, Y + H + 0.25, 0], tach: [-1.2, 0, 0], chucNang: 'Cr là nồng độ cấu tử trong retentate.' },
      { so: 2, id: 'mang', ten: 'Membrane', obj: mang, neo: [0, Y + H + 0.55, 0.6], tach: [0, 1.4, 0], chucNang: 'Giữ cấu tử lại nhiều hay ít quyết định R.' },
      { so: 3, id: 'permeate', ten: 'Phía permeate (Cp)', obj: per, neo: [XP, Y + 0.15, D / 2 + 0.15], tach: [1.2, 0, 0], chucNang: 'Cp là nồng độ cấu tử trong permeate.' },
      { so: 4, id: 'cotr', ten: 'R = 1 − Cp/Cr (0 đến 1)', obj: cot, neo: [5.1, Y + 0.45, 0.35], tach: [1.2, 0, 0], chucNang: 'R = 1 khi cấu tử không qua màng, R = 0 khi qua hoàn toàn.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF6C00', 'Cấu tử đang xét (mỗi hạt 0,5 g/L)'], ['#66BB6A', 'Giá trị R']],
    buoc: [
      { ten: 'Đo nồng độ cấu tử ở hai phía: Cr trong retentate, Cp trong permeate', pha: [], bp: 'retentate' },
      { ten: 'R = 1 − Cp/Cr, ví dụ Cp = 2, Cr = 10 cho R = 0,8', pha: [], bp: 'cotr' },
      { ten: 'Cấu tử không qua màng thì R = 1, qua hoàn toàn thì R = 0', pha: [], bp: 'permeate' },
    ],
  };
};
