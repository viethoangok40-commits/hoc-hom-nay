/* Mô hình: BA CÂU HỎI VỀ NƯỚC – KHẢ NĂNG GIỮ NƯỚC ĐO BẰNG MỘT TÁC ĐỘNG XÁC ĐỊNH (LY TÂM) – bài D007, Cảnh 3.4.
   NGUỒN BÀI (Wiesman 2026): độ ẩm hỏi có bao nhiêu nước; aw hỏi nước sẵn sàng đến đâu; khả năng giữ nước hỏi nền giữ được dưới một tác động xác định (ly tâm, rỉ dịch, ép, hao hụt khi nấu).
   Cách vẽ của album: hai ống đối xứng trên rô-to; mẫu đặt trên lưới; nước tách ra chảy xuống đáy ống. Thanh trượt là cường độ tác động (định tính); không có công thức hay số đo WHC vì bài không nêu. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ly-tam-giu-nuoc'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mMau = can(0xD7A86E), mGiu = can(0x26C6DA, { emissive: 0x00838F, emissiveIntensity: 0.55 }), mRa = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.55 });
  var i, k;
  var gRoto = new T.Group(), gOng = new T.Group(), gMau = new T.Group(), gRa = new T.Group(), gGiu = new T.Group(), tt = new T.Group();
  var bat = new T.Mesh(new T.CylinderGeometry(4.6, 4.3, 1.5, 64, 1, true), mo(0x607D8B, 0.16)); bat.position.y = 1.35; tt.add(bat);
  var day = new T.Mesh(new T.CylinderGeometry(4.35, 4.35, 0.2, 64), can(0x263238)); day.position.y = 0.5; tt.add(day);
  var vanh = new T.Mesh(new T.TorusGeometry(4.6, 0.09, 8, 80), mKim); vanh.rotation.x = Math.PI / 2; vanh.position.y = 2.1; tt.add(vanh);
  var truc = new T.Mesh(new T.CylinderGeometry(0.32, 0.32, 2.2, 24), mKim); truc.position.y = 1.6; gRoto.add(truc);
  var quayR = new T.Group(); gRoto.add(quayR); quayR.add(U.box(3.2, 0.2, 0.5, mKim, [0, 2.7, 0]));
  var ong = [], mau = [], ra = [], giu = [];
  [1, -1].forEach(function (s) {
    function nhom(g) { var n = new T.Group(); g.add(n); return n; }
    var o = nhom(gOng), m = nhom(gMau), r = nhom(gRa), h = nhom(gGiu); ong.push(o); mau.push(m); ra.push(r); giu.push(h);
    /* ống dựng theo trục dọc cục bộ, đầu miệng ở gốc (chỗ treo) */
    var than = new T.Mesh(new T.CylinderGeometry(0.52, 0.52, 2.5, 32, 1, true), mo(0xCFE8F5, 0.2)); than.position.y = -1.25; o.add(than);
    o.add(U.sphere(0.52, mo(0xCFE8F5, 0.2), [0, -2.5, 0]));
    var mieng = new T.Mesh(new T.TorusGeometry(0.54, 0.06, 8, 32), mKim); mieng.rotation.x = Math.PI / 2; o.add(mieng);
    for (i = -2; i <= 2; i++) o.add(U.tube([-0.45, -1.55, i * 0.17], [0.45, -1.55, i * 0.17], 0.025, mKim));
    var khoi = new T.Mesh(new T.CylinderGeometry(0.43, 0.43, 0.95, 28), can(0xD7A86E, { transparent: true, opacity: 0.55 })); khoi.position.y = -1.02; m.add(khoi);
    for (k = 0; k < 26; k++) { var a = k * 2.399963, rr = 0.36 * Math.sqrt((k * 0.618034) % 1); var d = U.sphere(0.075, mGiu, [Math.cos(a) * rr, -1.4 + ((k * 0.754877) % 1) * 0.78, Math.sin(a) * rr]); h.add(d); }
    var muc = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 1, 28), mo(0x4FC3F7, 0.7)); muc.geometry.translate(0, 0.5, 0); muc.position.y = -2.55; r.add(muc);
    var giot = []; for (k = 0; k < 8; k++) { var g = U.sphere(0.07, mRa, [0, 0, 0]); r.add(g); giot.push(g); }
    r.userData = { muc: muc, giot: giot };
  });
  tt.add(U.box(11, 0.08, 9.6, can(0x1E262E), [0, 0.3, 0]));
  var st = { t: null, goc: 0, muc: 0 };
  function capNhat(tg, e, val) {
    var f = (val ? val.td : 40) / 100, dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.goc += dt * 5 * f;
    st.muc += (f - st.muc) * 0.1;
    var nghieng = 1.25 * Math.min(1, f * 1.6);
    quayR.rotation.y = st.goc;
    [1, -1].forEach(function (s, n) {
      var x = Math.cos(st.goc) * 1.6 * s, z = -Math.sin(st.goc) * 1.6 * s;
      [ong[n], mau[n], ra[n], giu[n]].forEach(function (g) { g.position.set(x, 2.7, z); g.rotation.set(0, st.goc + (s > 0 ? 0 : Math.PI), 0); g.rotateZ(nghieng); });
      var u = ra[n].userData; u.muc.scale.y = 0.03 + 0.72 * st.muc;
      u.giot.forEach(function (d, k) { var v = (tg * 0.8 + k / 8) % 1; d.visible = f > 0.05 && k / 8 < f; d.position.set(Math.sin(k * 2) * 0.2, -1.6 - v * (0.9 - 0.7 * st.muc), Math.cos(k * 3) * 0.2); });
      giu[n].children.forEach(function (c, k) { c.visible = (k / 26) >= st.muc * 0.6; });
    });
  }
  capNhat(0, 0, { td: 40 });
  return {
    ten: 'Khả năng giữ nước: thử bằng ly tâm', camera: { pos: [0.6, 9.4, 14.2], target: [0, 1.7, 0] }, khoangCachMax: 22,
    dieuKhien: [{ id: 'td', nhan: 'Cường độ ly tâm', min: 0, max: 100, buoc: 1, mac: 40, don: '', chu: function (v) { return v < 5 ? 'đứng yên' : v < 55 ? 'vừa' : 'mạnh'; } }],
    boPhan: [
      { so: 1, id: 'roto', ten: 'Rô-to (tác động xác định)', obj: gRoto, neo: [0, 3.25, 0], tach: [0, 1.6, 0], chucNang: 'Khả năng giữ nước phải gắn với một tác động xác định.' },
      { so: 2, id: 'ong', ten: 'Ống ly tâm', obj: gOng, neo: [3.6, 2.9, 0], tach: [0, 0.9, 0], chucNang: 'Chứa mẫu và phần nước tách ra.' },
      { so: 3, id: 'mau', ten: 'Nền thực phẩm', obj: gMau, neo: [-2.9, 2.5, 0], tach: [0, 1.9, 0], chucNang: 'Nền đang được thử khả năng giữ.' },
      { so: 4, id: 'bigiu', ten: 'Nước nền giữ được', obj: gGiu, neo: [-1.9, 2.3, 1.2], tach: [0, 0, 2.2], chucNang: 'Phần còn ở lại sau tác động.' },
      { so: 5, id: 'tachra', ten: 'Nước tách ra', obj: gRa, neo: [3.9, 2.2, 1.0], tach: [0, -0.4, 2.0], chucNang: 'Phần nền không giữ được dưới tác động đó.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#26C6DA', 'Nước còn giữ'], ['#4FC3F7', 'Nước tách ra']],
    buoc: [
      { ten: 'Độ ẩm hỏi có bao nhiêu nước, aw hỏi nước sẵn sàng đến đâu', pha: [], bp: 'mau' },
      { ten: 'Khả năng giữ nước hỏi nền giữ được dưới một tác động xác định, như ly tâm', pha: [], bp: 'roto' },
      { ten: 'Phần tách ra và phần còn giữ cho biết khả năng giữ nước', pha: [], bp: 'tachra' },
    ],
  };
};
