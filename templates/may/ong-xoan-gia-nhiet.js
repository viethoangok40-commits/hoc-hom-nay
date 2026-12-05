/* Mô hình: THIẾT BỊ GIA NHIỆT ỐNG XOẮN NẰM NGANG – bài CNTP-Ngay09, Cảnh 3.4 (thay hình 2D "q9-ong-xoan-nam-ngang").
   NGUỒN BÀI (slide 13): đun nóng rau quả đã nghiền xé, nước quả, bột quả bằng thiết bị ống xoắn nằm ngang.
   Giới hạn như bài: số vòng, đường kính, tác nhân gia nhiệt và việc nguyên liệu đi trong hay ngoài ống là CHƯA RÕ; mô hình vẽ nguyên liệu đi trong ống (suy từ tên) và không vẽ tác nhân gia nhiệt. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ong-xoan-gia-nhiet'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.2, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 });
  var i, k, Y = 2.5, X0 = -4.2, X1 = 4.2, V = 7, R = 1.15;
  var gThan = new T.Group(), gXoan = new T.Group(), gVao = new T.Group(), gRa = new T.Group(), gNL = new T.Group(), tt = new T.Group();
  var than = new T.Mesh(new T.CylinderGeometry(1.75, 1.75, X1 - X0, 56, 1, true), mo(0xCFE8F5, 0.11)); than.rotation.z = Math.PI / 2; than.position.y = Y; gThan.add(than);
  [X0, X1].forEach(function (x) { var d = new T.Mesh(new T.TorusGeometry(1.75, 0.12, 10, 56), mKim); d.rotation.y = Math.PI / 2; d.position.set(x, Y, 0); gThan.add(d); });
  [-2.6, 2.6].forEach(function (x) { gThan.add(U.box(0.5, Y - 1.7, 1.6, mKim, [x, (Y - 1.7) / 2 + 0.1, 0])); });
  function diem(u) { var a = u * V * Math.PI * 2; return new T.Vector3(X0 + 0.5 + u * (X1 - X0 - 1.0), Y + Math.sin(a) * R, Math.cos(a) * R); }
  var pts = []; for (i = 0; i <= 260; i++) pts.push(diem(i / 260));
  var cong = new T.CatmullRomCurve3(pts); gXoan.add(new T.Mesh(new T.TubeGeometry(cong, 400, 0.19, 12, false), mo(0xE0F7FA, 0.3)));
  var p0 = diem(0), p1 = diem(1);
  gVao.add(U.tube([X0 - 1.6, p0.y, p0.z], [p0.x, p0.y, p0.z], 0.2, mKim)); gRa.add(U.tube([p1.x, p1.y, p1.z], [X1 + 1.6, p1.y, p1.z], 0.2, mKim));
  [[gVao, X0 - 1.75, p0, 0x80DEEA], [gRa, X1 + 1.75, p1, 0xFF8A65]].forEach(function (c) { var n = new T.Mesh(new T.ConeGeometry(0.34, 0.6, 20), can(c[3], { emissive: c[3], emissiveIntensity: 0.5 })); n.rotation.z = -Math.PI / 2; n.position.set(c[1], c[2].y, c[2].z); c[0].add(n); });
  var hat = []; for (k = 0; k < 90; k++) { var m = can(0xE53935); var s = k % 4 ? U.sphere(0.12, m, [0, 0, 0]) : U.box(0.2, 0.16, 0.18, m, [0, 0, 0]); gNL.add(s); hat.push({ s: s, m: m }); }
  tt.add(U.box(13, 0.1, 5, can(0x1E262E), [0, 0.1, 0]));
  var lanh = new T.Color(0x8BC34A), nong = new T.Color(0xE64A19);
  function capNhat(tg) { hat.forEach(function (h, k) { var u = (tg * 0.035 + k / 90) % 1, p = diem(u); h.s.position.set(p.x, p.y + Math.sin(k) * 0.04, p.z + Math.cos(k * 2) * 0.04); h.s.rotation.set(tg + k, k, 0); h.m.color.copy(lanh).lerp(nong, u); h.m.emissive.copy(h.m.color); h.m.emissiveIntensity = 0.25; }); }
  capNhat(0);
  return {
    ten: 'Gia nhiệt ống xoắn nằm ngang', camera: { pos: [2.4, 6.4, 13.6], target: [0, 2.4, 0] }, khoangCachMax: 21,
    boPhan: [
      { so: 1, id: 'than', ten: 'Thân trụ nằm ngang', obj: gThan, neo: [-2.4, Y + 1.8, 0.4], tach: [0, 2.2, 0], chucNang: 'Vỏ của thiết bị (hình trụ là cách vẽ).' },
      { so: 2, id: 'ongxoan', ten: 'Ống xoắn', obj: gXoan, neo: [0.6, Y + R + 0.25, 0.3], tach: [0, 0, 2.8], chucNang: 'Bề mặt dài để đun nóng nguyên liệu.' },
      { so: 3, id: 'vao', ten: 'Đầu vào', obj: gVao, neo: [X0 - 1.5, p0.y + 0.4, p0.z], tach: [-1.6, 0, 0], chucNang: 'Nguyên liệu đi vào (hướng là cách vẽ).' },
      { so: 4, id: 'nguyenlieu', ten: 'Rau quả nghiền, nước quả, bột quả', obj: gNL, neo: [-1.2, Y - R - 0.1, 0.6], tach: [0, -0.4, 3.2], chucNang: 'Được đun nóng khi đi qua.' },
      { so: 5, id: 'ra', ten: 'Đầu ra', obj: gRa, neo: [X1 + 1.5, p1.y + 0.4, p1.z], tach: [1.6, 0, 0], chucNang: 'Ra sau khi đã đun nóng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#8BC34A', 'Chưa nóng'], ['#E64A19', 'Đã đun nóng']],
    buoc: [
      { ten: 'Thân trụ nằm ngang', pha: [], bp: 'than' },
      { ten: 'Ống xoắn bên trong, nguyên liệu vào đầu trái', pha: [], bp: 'ongxoan' },
      { ten: 'Nguyên liệu đi trong ống rồi ra đầu phải', pha: [], bp: 'nguyenlieu' },
      { ten: 'Nguyên liệu được đun nóng; slide chưa nêu tác nhân', pha: [], bp: 'ra' },
    ],
  };
};
