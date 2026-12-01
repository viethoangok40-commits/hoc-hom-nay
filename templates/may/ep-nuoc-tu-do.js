/* Mô hình: NƯỚC TỰ DO – VẮT, CẮT, ÉP LÀ RA – bài D007, Cảnh 1.1.
   NGUỒN BÀI (Kuna): nước tự do lấy ra dễ dàng bằng vắt, cắt hoặc ép; không bị chất rắn giữ; nước liên kết thì không (Cảnh 1.3, ví dụ không ép ra được).
   Cách vẽ của album (không phải số đo): khối mô thực vật trong khuôn ép có đáy lưới; thanh trượt là mức ép; giọt xanh nhạt là nước tự do chảy xuống cốc, hạt xanh đậm bám vào khung chất rắn là nước liên kết
   ở lại. Tỷ lệ giữa hai loại nước không phải số liệu. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ep-nuoc-tu-do'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0xB0BEC5, { metalness: 0.8, roughness: 0.3 }), mRan = can(0x8D6E63), mLK = can(0x1565C0, { emissive: 0x0D47A1, emissiveIntensity: 0.55 }), mTD = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 });
  var YB = 2.5, H = 2.3, i, j, k;
  var gPit = new T.Group(), gMo = new T.Group(), gTD = new T.Group(), gLK = new T.Group(), gCoc = new T.Group(), tt = new T.Group();
  var khuon = new T.Mesh(new T.CylinderGeometry(2.0, 2.0, H + 0.5, 48, 1, true), mo(0xCFE8F5, 0.1)); khuon.position.y = YB + (H + 0.5) / 2; tt.add(khuon);
  for (i = -4; i <= 4; i++) { var w = Math.sqrt(Math.max(0.1, 4 - (i * 0.44) * (i * 0.44))); tt.add(U.tube([-w, YB - 0.06, i * 0.44], [w, YB - 0.06, i * 0.44], 0.04, mKim)); }
  var vanh = new T.Mesh(new T.TorusGeometry(2.02, 0.08, 8, 64), mKim); vanh.rotation.x = Math.PI / 2; vanh.position.y = YB - 0.06; tt.add(vanh);
  var pist = new T.Mesh(new T.CylinderGeometry(1.92, 1.92, 0.3, 48), mKim); gPit.add(pist); var can2 = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 1.8, 20), mKim); gPit.add(can2);
  var ran = []; for (j = 0; j < 4; j++) for (k = 0; k < 18; k++) { var a = k * 2.399963 + j, r = 1.65 * Math.sqrt((k + 0.5) / 18); var s = U.box(0.36, 0.2, 0.36, mRan, [0, 0, 0]); s.rotation.y = a; gMo.add(s); ran.push({ m: s, x: Math.cos(a) * r, z: Math.sin(a) * r, y: (j + 0.5) / 4 }); }
  var lk = ran.filter(function (o, n) { return n % 2 === 0; }).map(function (o, n) { var s = U.sphere(0.085, mLK, [0, 0, 0]); gLK.add(s); return { m: s, o: o, a: n }; });
  var td = []; for (k = 0; k < 60; k++) { var d = U.sphere(0.1, mTD, [0, 0, 0]); gTD.add(d); var a2 = k * 2.399963, r2 = 1.75 * Math.sqrt((k * 0.618034) % 1); td.push({ m: d, x: Math.cos(a2) * r2, z: Math.sin(a2) * r2, y: (k * 0.754877) % 1, nguong: (k * 0.569) % 1 }); }
  var coc = new T.Mesh(new T.CylinderGeometry(1.7, 1.5, 1.4, 48, 1, true), mo(0xCFE8F5, 0.2)); coc.position.y = 0.95; gCoc.add(coc);
  var muc = new T.Mesh(new T.CylinderGeometry(1.52, 1.45, 1, 48), mo(0x4FC3F7, 0.55)); muc.geometry.translate(0, 0.5, 0); muc.position.y = 0.28; gCoc.add(muc);
  tt.add(U.box(9, 0.08, 5, can(0x1E262E), [0, 0.18, 0]));
  var st = { muc: 0 };
  function capNhat(tg, e, val) {
    var p = (val ? val.ep : 40) / 100, h = H * (1 - 0.42 * p);
    pist.position.y = YB + h + 0.2; can2.position.y = YB + h + 1.2;
    ran.forEach(function (o) { o.m.position.set(o.x * (1 + 0.05 * p), YB + 0.08 + o.y * (h - 0.15), o.z * (1 + 0.05 * p)); });
    lk.forEach(function (l) { l.m.position.set(l.o.m.position.x + 0.2, l.o.m.position.y + 0.1, l.o.m.position.z + 0.12); });
    var ra = 0;
    td.forEach(function (d, k) {
      if (d.nguong < p) { ra++; var f = (tg * 0.5 + d.y) % 1; d.m.position.set(d.x * 0.55, YB - 0.15 - f * (YB - 0.55 - st.muc * 1.1), d.z * 0.55); d.m.visible = k % 2 === 0 || f < 0.6; }
      else { d.m.visible = true; d.m.position.set(d.x + Math.sin(tg * 1.6 + k) * 0.06, YB + 0.15 + d.y * (h - 0.35), d.z + Math.cos(tg * 1.3 + k) * 0.06); }
    });
    st.muc += (ra / 60 - st.muc) * 0.12; muc.scale.y = Math.max(0.01, st.muc * 1.1); muc.visible = st.muc > 0.02;
  }
  capNhat(0, 0, { ep: 40 });
  return {
    ten: 'Nước tự do: ép là ra', camera: { pos: [1.0, 6.2, 13.6], target: [0, 2.7, 0] }, khoangCachMax: 20,
    dieuKhien: [{ id: 'ep', nhan: 'Mức ép', min: 0, max: 100, buoc: 1, mac: 40, don: '', chu: function (v) { return v < 5 ? 'chưa ép' : v < 50 ? 'ép nhẹ' : 'ép mạnh'; } }],
    boPhan: [
      { so: 1, id: 'piston', ten: 'Tấm ép', obj: gPit, neo: [1.7, YB + H + 1.2, 0.6], tach: [0, 1.6, 0], chucNang: 'Tác động cơ học: vắt, cắt hoặc ép.' },
      { so: 2, id: 'mo', ten: 'Khung chất rắn của mô', obj: gMo, neo: [-2.1, YB + 1.1, 0.8], tach: [-2.2, 0, 0], chucNang: 'Phần chất rắn của thực phẩm.' },
      { so: 3, id: 'tudo', ten: 'Nước tự do', obj: gTD, neo: [2.1, YB + 0.5, 0.8], tach: [2.2, 0, 0], chucNang: 'Không bị chất rắn giữ nên lấy ra dễ dàng.' },
      { so: 4, id: 'lienket', ten: 'Nước liên kết ở lại', obj: gLK, neo: [-1.2, YB + 0.15, 2.0], tach: [0, 0, 2.6], chucNang: 'Gắn vào chất rắn, không ép ra được.' },
      { so: 5, id: 'coc', ten: 'Nước ép được', obj: gCoc, neo: [1.8, 0.9, 0.8], tach: [0, -0.2, 2.0], chucNang: 'Phần nước lấy ra được.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Nước tự do'], ['#1565C0', 'Nước liên kết']],
    buoc: [
      { ten: 'Thực phẩm chưa sấy chứa nhiều nước, nước đó không đồng nhất', pha: [], bp: 'mo' },
      { ten: 'Vắt, cắt hoặc ép thì nước tự do ra dễ dàng', pha: [], bp: 'tudo' },
      { ten: 'Nước liên kết không ép ra được', pha: [], bp: 'lienket' },
    ],
  };
};
