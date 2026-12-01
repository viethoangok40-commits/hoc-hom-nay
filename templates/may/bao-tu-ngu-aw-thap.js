/* Mô hình: aw THẤP LÀ "KHÔNG PHÁT TRIỂN", KHÔNG PHẢI "BỊ TIÊU DIỆT" – bài D008, Cảnh 4.4.
   NGUỒN BÀI (Alp và Bulantekin 2021): thực phẩm aw thấp không nên coi là vô trùng; một số mầm bệnh, nấm men, nấm mốc vẫn tồn tại trong bảo quản và có thể gây bệnh nếu đủ tế bào hoặc bào tử còn sống.
   KIẾN THỨC NỀN (chỉ để vẽ): khi có lại nước, tế bào còn sống có thể phát triển trở lại. Bài cho aw tối thiểu nhìn chung 0,60.
   Cách vẽ của album (không phải số đo): bề mặt thực phẩm với tế bào và bào tử phóng to rất nhiều; thanh trượt aw; dưới mức đủ nước thì chúng co lại, đứng yên (không biến mất); đủ nước thì phồng và nhân đôi.
   Mốc chuyển trong hình đặt ở giữa thanh chỉ để minh họa, mỗi loài có ngưỡng riêng. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bao-tu-ngu-aw-thap'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mVK = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.35 }), mBT = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.4 }), mNuoc = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), mCon = can(0xAED581, { emissive: 0x558B2F, emissiveIntensity: 0.35 });
  var i, k, Y = 1.15;
  var gBM = new T.Group(), gVK = new T.Group(), gBT = new T.Group(), gNuoc = new T.Group(), gMoi = new T.Group(), tt = new T.Group();
  gBM.add(U.box(11, 0.7, 5, can(0xC8A06A, { roughness: 0.95 }), [0, Y - 0.5, 0])); for (k = 0; k < 90; k++) { var s = U.sphere(0.16 + (k % 3) * 0.06, can(0xB8905C, { roughness: 1 }), [-5.2 + ((k * 0.618034) % 1) * 10.4, Y - 0.17, -2.2 + ((k * 0.754877) % 1) * 4.4]); s.scale.y = 0.45; gBM.add(s); }
  var vk = [[-4, -0.9], [-2.1, 1.2], [-0.2, -0.4], [1.9, 1.4], [3.8, -1.1], [-3.2, 0.8]].map(function (p, n) {
    var g = new T.Group(); var th = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.8, 20), mVK); th.rotation.z = Math.PI / 2; g.add(th); g.add(U.sphere(0.28, mVK, [-0.4, 0, 0])); g.add(U.sphere(0.28, mVK, [0.4, 0, 0])); g.position.set(p[0], Y + 0.28, p[1]); g.rotation.y = n * 1.1; gVK.add(g);
    var con = new T.Group(); var th2 = new T.Mesh(new T.CylinderGeometry(0.26, 0.26, 0.7, 20), mCon); th2.rotation.z = Math.PI / 2; con.add(th2); con.add(U.sphere(0.26, mCon, [-0.35, 0, 0])); con.add(U.sphere(0.26, mCon, [0.35, 0, 0])); con.rotation.y = n * 1.1; gMoi.add(con);
    return { g: g, con: con, p: p, n: n };
  });
  var bt = [[-1.3, -1.6], [0.9, 0.5], [4.3, 0.6], [-4.4, 1.6]].map(function (p) { var s = U.sphere(0.33, mBT, [p[0], Y + 0.3, p[1]]); gBT.add(s); var vo = new T.Mesh(new T.TorusGeometry(0.43, 0.06, 8, 32), can(0xCE93D8)); vo.rotation.x = Math.PI / 2; vo.position.set(p[0], Y + 0.3, p[1]); gBT.add(vo); return { s: s, vo: vo, p: p }; });
  var nuoc = []; for (k = 0; k < 90; k++) { var d = U.sphere(0.085, mNuoc, [0, 0, 0]); gNuoc.add(d); nuoc.push({ m: d, x: -5.2 + ((k * 0.381966 * 1.7) % 1) * 10.4, z: -2.2 + ((k * 0.569) % 1) * 4.4 }); }
  tt.add(U.box(12.5, 0.08, 6, can(0x1E262E), [0, 0.2, 0]));
  var st = { t: null, s: 0 };
  function capNhat(tg, e, val) {
    var aw = val ? val.aw : 40, du = sm((aw - 45) / 25), dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.s += dt * du;
    var pha = (st.s * 0.16) % 1;
    vk.forEach(function (o) {
      var phong = 0.62 + 0.38 * du; o.g.scale.set(phong, phong, phong); o.g.position.y = Y + 0.28 * phong + (du > 0.5 ? Math.abs(Math.sin(st.s * 2 + o.n)) * 0.05 : 0);
      var chia = du > 0.5 ? sm(pha / 0.8) : 0; o.con.visible = chia > 0.05; o.con.scale.setScalar(0.4 + 0.6 * chia); o.con.position.set(o.p[0] + Math.cos(o.n * 1.1) * 0.95 * chia, Y + 0.28, o.p[1] - Math.sin(o.n * 1.1) * 0.95 * chia + 0.35 * chia);
    });
    mVK.color.setHex(0x8D9E7A).lerp(new T.Color(0x66BB6A), du); mVK.emissiveIntensity = 0.05 + 0.4 * du;
    bt.forEach(function (b) { b.vo.scale.setScalar(1 + 0.12 * du); });
    var so = Math.round(8 + 82 * aw / 100); nuoc.forEach(function (n, k) { n.m.visible = k < so; n.m.position.set(n.x, Y + 0.08 + du * Math.abs(Math.sin(tg + k)) * 0.07, n.z); });
  }
  capNhat(0, 0, { aw: 40 });
  return {
    ten: 'aw thấp: ngủ chứ không chết', camera: { pos: [0.4, 8.4, 12.6], target: [0, 1.2, 0] }, khoangCachMax: 20,
    dieuKhien: [{ id: 'aw', nhan: 'Mức nước sẵn sàng', min: 0, max: 100, buoc: 1, mac: 40, don: '', chu: function (v) { return v < 50 ? 'thấp: không phát triển nhưng còn sống' : v < 70 ? 'tăng dần' : 'đủ nước: có thể phát triển lại'; } }],
    boPhan: [
      { so: 1, id: 'bemat', ten: 'Bề mặt thực phẩm', obj: gBM, neo: [-5.2, Y + 0.1, 2.2], tach: [0, -0.9, 0], chucNang: 'Thực phẩm aw thấp không nên coi là vô trùng.' },
      { so: 2, id: 'visinh', ten: 'Tế bào còn sống', obj: gVK, neo: [-2.1, Y + 0.75, 1.2], tach: [0, 1.4, 0], chucNang: 'Thiếu nước thì không phát triển, nhưng có thể vẫn sống.' },
      { so: 3, id: 'baotu', ten: 'Bào tử', obj: gBT, neo: [4.3, Y + 0.85, 0.6], tach: [0.8, 2.0, 0], chucNang: 'Có thể tồn tại trong bảo quản.' },
      { so: 4, id: 'nuoc', ten: 'Nước sẵn sàng', obj: gNuoc, neo: [4.4, Y + 0.3, 2.0], tach: [0, 0.4, 1.8], chucNang: 'Quyết định có phát triển được hay không.' },
      { so: 5, id: 'phattrien', ten: 'Phát triển trở lại', obj: gMoi, neo: [1.9, Y + 0.7, 1.9], tach: [0, 2.2, 1.0], chucNang: 'Đủ tế bào sống thì có thể gây bệnh.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Tế bào'], ['#AB47BC', 'Bào tử']],
    buoc: [
      { ten: 'aw thấp thì vi sinh vật không phát triển', pha: [], bp: 'visinh' },
      { ten: 'Một số mầm bệnh, nấm men, nấm mốc vẫn tồn tại', pha: [], bp: 'baotu' },
      { ten: 'Không phát triển không phải là bị tiêu diệt', pha: [], bp: 'phattrien' },
    ],
  };
};
