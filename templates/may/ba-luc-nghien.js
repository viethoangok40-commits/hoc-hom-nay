/* Mô hình: BA LỰC KHI NGHIỀN – NÉN ÉP, VA ĐẬP, CHÀ XÁT – bài CNTP-Ngay02, Cảnh 6.1 (ôn đề Công nghệ chế biến).
   NGUỒN BÀI (LVVM 2011 tr.140; đáp án câu 59, 60 đã kiểm chứng): ba lực khi nghiền là nén ép, va đập, chà xát; ly tâm dùng để phân riêng, không dùng để làm nhỏ.
   Cách vẽ của album (không phải số đo): ba cơ cấu minh họa cho ba lực (hai tấm ép; búa rơi; hai mặt trượt ngược nhau); hạt vỡ thành mảnh. Không phải cấu tạo một máy nghiền cụ thể. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ba-luc-nghien'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.55 }, o || {})); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mKim = can(0x90A4AE, { metalness: 0.8, roughness: 0.3 }), mDam = can(0x546E7A, { metalness: 0.7, roughness: 0.35 }), mHat = can(0xD7A86E), mMui = can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.7 });
  var i, k, XS = [-4.6, 0, 4.6];
  var gNen = new T.Group(), gDap = new T.Group(), gXat = new T.Group(), gManh = new T.Group(), tt = new T.Group();
  function mui(g, a, b) { g.add(U.tube(a, b, 0.07, mMui)); var d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); var c = new T.Mesh(new T.ConeGeometry(0.19, 0.38, 16), mMui); c.position.set(b[0], b[1], b[2]); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); g.add(c); }
  XS.forEach(function (x) { tt.add(U.box(3.4, 0.2, 2.8, can(0x263238), [x, 0.35, 0])); });
  /* nén ép */
  var d1 = U.box(2.5, 0.45, 2.0, mDam, [XS[0], 0.75, 0]); gNen.add(d1); var tren = new T.Group(); tren.add(U.box(2.5, 0.45, 2.0, mKim, [0, 0, 0])); tren.add(U.tube([0, 0.2, 0], [0, 1.5, 0], 0.2, mKim)); mui(tren, [0.9, 1.45, 0.9], [0.9, 0.5, 0.9]); tren.position.x = XS[0]; gNen.add(tren);
  /* va đập: búa */
  gDap.add(U.box(2.5, 0.45, 2.0, mDam, [XS[1], 0.75, 0])); var bua = new T.Group(); bua.add(U.box(1.3, 0.9, 1.3, mKim, [0, 0, 0])); bua.add(U.tube([0, 0.4, 0], [0, 1.6, 0], 0.14, mKim)); mui(bua, [1.0, 1.3, 0.6], [1.0, 0.1, 0.6]); bua.position.x = XS[1]; gDap.add(bua);
  /* chà xát: hai mặt trượt */
  var duoi = U.box(2.5, 0.45, 2.0, mDam, [XS[2], 0.75, 0]); gXat.add(duoi); var mat = new T.Group(); mat.add(U.box(2.5, 0.45, 2.0, mKim, [0, 0, 0])); mui(mat, [-0.8, 0.6, 0.9], [0.9, 0.6, 0.9]); mat.position.x = XS[2]; gXat.add(mat);
  for (i = 0; i < 11; i++) { gXat.add(U.box(0.07, 0.07, 2.0, mKim, [XS[2] - 1.1 + i * 0.22, 1.0, 0])); }
  var cum = XS.map(function (x, n) {
    var to = new T.Mesh(new T.IcosahedronGeometry(0.55, 0), mHat); to.position.set(x, 1.5, 0); gManh.add(to);
    var m = []; for (k = 0; k < 16; k++) { var s = new T.Mesh(new T.IcosahedronGeometry(0.14 + (k % 3) * 0.03, 0), mHat); gManh.add(s); m.push(s); }
    return { to: to, m: m, x: x, n: n };
  });
  tt.add(U.box(14.5, 0.08, 4.4, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg) {
    cum.forEach(function (c) {
      var u = ((tg + c.n * 1.1) % 7) / 7, vo, cao = 1.55, ex = 0;
      if (c.n === 0) { var ha = sm((u - 0.15) / 0.4) * (1 - sm((u - 0.8) / 0.15)); tren.position.y = 3.4 - 1.85 * ha; vo = sm((u - 0.45) / 0.1); }
      else if (c.n === 1) { var roi = u < 0.2 ? 0 : u < 0.4 ? Math.pow((u - 0.2) / 0.2, 2) : 1 - sm((u - 0.55) / 0.3); bua.position.y = 4.0 - 2.35 * roi; vo = sm((u - 0.39) / 0.04); }
      else { var ep = sm((u - 0.1) / 0.2) * (1 - sm((u - 0.82) / 0.13)); mat.position.y = 3.0 - 1.5 * ep; mat.position.x = XS[2] + Math.sin(tg * 5) * 0.55 * ep; mui; vo = sm((u - 0.3) / 0.4); }
      vo *= 1 - sm((u - 0.93) / 0.06);
      c.to.visible = vo < 0.5; var det = c.n === 0 ? Math.min(1, sm((u - 0.3) / 0.2)) : 0; c.to.scale.set(1 + 0.3 * det, 1 - 0.35 * det, 1 + 0.3 * det); c.to.rotation.set(0, c.n === 2 ? tg * 2 : 0.4, 0);
      c.m.forEach(function (s, k) {
        var a = k * 2.399963, r = 0.2 + 0.85 * Math.sqrt((k + 0.5) / 16) * (c.n === 1 ? 1.35 : 1), nay = c.n === 1 ? Math.max(0, Math.sin(Math.PI * Math.min(1, (u - 0.39) / 0.2))) * (0.2 + (k % 4) * 0.12) : 0;
        s.visible = vo >= 0.5; s.scale.setScalar(c.n === 2 ? 0.75 : 1);
        s.position.set(c.x + Math.cos(a) * r + (c.n === 2 ? Math.sin(tg * 5 + k) * 0.18 : 0), 1.15 + nay, Math.sin(a) * r * 0.75);
        s.rotation.set(k, k * 1.7 + (c.n === 2 ? tg * 3 : 0), 0);
      });
    });
  }
  capNhat(0);
  return {
    ten: 'Ba lực khi nghiền', camera: { pos: [0.8, 6.6, 15.6], target: [0, 2.0, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'nenep', ten: 'Nén ép', obj: gNen, neo: [XS[0] - 1.4, 3.4, 0.8], tach: [-1.4, 0.4, 0], chucNang: 'Hai mặt ép vật liệu cho vỡ.' },
      { so: 2, id: 'vadap', ten: 'Va đập', obj: gDap, neo: [XS[1] - 0.8, 4.4, 0.6], tach: [0, 1.4, 0], chucNang: 'Vật đập mạnh vào vật liệu.' },
      { so: 3, id: 'chaxat', ten: 'Chà xát', obj: gXat, neo: [XS[2] + 1.3, 3.1, 0.8], tach: [1.4, 0.4, 0], chucNang: 'Hai mặt trượt lên nhau mài vật liệu.' },
      { so: 4, id: 'vatlieu', ten: 'Vật liệu bị làm nhỏ', obj: gManh, neo: [1.0, 1.2, 1.2], tach: [0, 0, 2.4], chucNang: 'Ly tâm dùng để phân riêng, không dùng để làm nhỏ.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FF7043', 'Hướng lực'], ['#D7A86E', 'Vật liệu']],
    buoc: [
      { ten: 'Nén ép làm vật liệu vỡ giữa hai mặt', pha: [], bp: 'nenep' },
      { ten: 'Va đập làm vật liệu vỡ do cú đánh', pha: [], bp: 'vadap' },
      { ten: 'Chà xát làm vật liệu mòn và vụn giữa hai mặt trượt', pha: [], bp: 'chaxat' },
    ],
  };
};
