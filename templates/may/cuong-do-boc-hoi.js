/* Mô hình: CƯỜNG ĐỘ BỐC HƠI PHỤ THUỘC NỒNG ĐỘ, ĐỘ NHỚT VÀ KHUẤY – bài CNTP-Ngay10, Cảnh 2.3.
   NGUỒN BÀI (slide): cường độ bốc hơi (hệ số truyền nhiệt) tỉ lệ nghịch với nồng độ chất khô, độ nhớt, lượng khí trơ; tỉ lệ thuận với nhiệt độ sôi, tốc độ tuần hoàn; cao khi bề mặt sạch và nước ngưng
   thải hết; có cánh khuấy thì hệ số truyền nhiệt tăng 50%.
   Cách vẽ của album (không phải số đo): nồi có cánh khuấy; ba thanh điều khiển; cột "cường độ" chỉ tăng giảm đúng CHIỀU theo bài; riêng mức bật khuấy nhân 1,5 theo con số của bài. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['cuong-do-boc-hoi'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.15, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mKho = can(0xFF8F00, { emissive: 0xE65100, emissiveIntensity: 0.4 }), mHoi = can(0xE1F5FE, { transparent: true, opacity: 0.75, emissive: 0xB3E5FC, emissiveIntensity: 0.4 });
  var i, k, X = -1.6, Y = 1.2;
  var gNoi = new T.Group(), gDich = new T.Group(), gKhuay = new T.Group(), gHoi = new T.Group(), gAo = new T.Group(), gCot = new T.Group(), tt = new T.Group();
  var th = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 3.4, 48, 1, true), mo(0xCFE8F5, 0.12)); th.position.set(X, Y + 1.7, 0); gNoi.add(th);
  var vanh = new T.Mesh(new T.TorusGeometry(2.2, 0.07, 8, 64), mKim); vanh.rotation.x = Math.PI / 2; vanh.position.set(X, Y + 3.4, 0); gNoi.add(vanh);
  var ao = new T.Mesh(new T.CylinderGeometry(2.45, 2.45, 1.3, 48, 1, true), mo(0xFF8A65, 0.22)); ao.position.set(X, Y + 0.45, 0); gAo.add(ao); var day = new T.Mesh(new T.CylinderGeometry(2.45, 2.45, 0.3, 48), can(0xE64A19, { emissive: 0xBF360C, emissiveIntensity: 0.4 })); day.position.set(X, Y - 0.2, 0); gAo.add(day);
  var mD = mo(0xE8B26A, 0.28), dich = new T.Mesh(new T.CylinderGeometry(2.12, 2.12, 2.1, 48), mD); dich.position.set(X, Y + 1.05, 0); gDich.add(dich);
  var hat = []; for (k = 0; k < 60; k++) { var s = U.sphere(0.1, mKho, [0, 0, 0]); gDich.add(s); hat.push(s); }
  gKhuay.add(U.tube([X, Y + 4.4, 0], [X, Y + 0.45, 0], 0.09, mKim)); var canh = new T.Group(); canh.add(U.box(2.8, 0.4, 0.09, mKim, [0, 0, 0])); canh.add(U.box(0.09, 0.4, 2.8, mKim, [0, 0, 0])); canh.position.set(X, Y + 0.55, 0); gKhuay.add(canh); gKhuay.add(U.box(1.0, 0.7, 0.9, can(0x1976D2), [X, Y + 4.7, 0]));
  var hoi = []; for (k = 0; k < 60; k++) { var h = U.sphere(0.11, mHoi, [0, 0, 0]); gHoi.add(h); hoi.push(h); }
  var ong = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 4.0, 24, 1, true), mo(0xFFFFFF, 0.15)); ong.position.set(3.4, 2.9, 0); gCot.add(ong);
  var cot = new T.Mesh(new T.CylinderGeometry(0.25, 0.25, 4.0, 24), can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.55 })); cot.geometry.translate(0, 2.0, 0); cot.position.set(3.4, 0.9, 0); gCot.add(cot);
  tt.add(U.box(10.5, 0.1, 5.4, can(0x1E262E), [0.2, 0.55, 0]));
  var st = { t: null, g: 0, h: 0, c: 0.4 };
  function capNhat(tg, e, val) {
    var nd = (val ? val.nongdo : 30) / 100, kh = val ? Math.round(val.khuay) : 0, th_ = (val ? val.tuanhoan : 40) / 100;
    var cuong = Math.min(1, (0.25 + 0.4 * th_) * (1.25 - 0.8 * nd) * (kh ? 1.5 : 1));
    var dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.g += dt * (kh ? 3.5 : 0); st.h += dt * (0.1 + 0.6 * cuong);
    st.c += (cuong - st.c) * 0.15; cot.scale.y = Math.max(0.02, st.c);
    canh.rotation.y = st.g;
    mD.color.setHex(0xF4D6A0).lerp(new T.Color(0x8A4B12), nd); mD.opacity = 0.2 + 0.3 * nd;
    var so = Math.round(12 + 48 * nd), tocDong = (0.15 + th_ * 0.8) * (1 - 0.7 * nd);
    hat.forEach(function (s, k) { s.visible = k < so; var a = k * 2.399963 + tg * tocDong + st.g * 0.5, r = 1.9 * Math.sqrt(((k * 0.618) % 1) * 0.95 + 0.03); s.position.set(X + Math.cos(a) * r, Y + 0.2 + ((k * 0.754877) % 1) * 1.75 + Math.sin(tg * (0.5 + tocDong * 2) + k) * 0.12 * (1 - nd), Math.sin(a) * r); });
    var sh = Math.round(60 * cuong); hoi.forEach(function (h, k) { h.visible = k < sh; var u = (st.h + k / 60) % 1, a = k * 2.1, r = 1.8 * ((k * 0.618) % 1); h.position.set(X + Math.cos(a) * r, Y + 2.15 + u * 2.1, Math.sin(a) * r); });
  }
  capNhat(0, 0, { nongdo: 30, khuay: 0, tuanhoan: 40 });
  return {
    ten: 'Cường độ bốc hơi', camera: { pos: [1.6, 7.0, 14.0], target: [0.3, 3.0, 0] }, khoangCachMax: 22,
    dieuKhien: [
      { id: 'nongdo', nhan: 'Nồng độ chất khô, độ nhớt', min: 0, max: 100, buoc: 1, mac: 30, don: '', chu: function (v) { return v < 34 ? 'loãng' : v < 67 ? 'vừa' : 'đặc, nhớt'; } },
      { id: 'tuanhoan', nhan: 'Tuần hoàn dịch', min: 0, max: 100, buoc: 1, mac: 40, don: '', chu: function (v) { return v < 34 ? 'yếu' : v < 67 ? 'vừa' : 'mạnh'; } },
      { id: 'khuay', nhan: 'Cánh khuấy', min: 0, max: 1, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 0.5 ? 'tắt' : 'bật: hệ số truyền nhiệt tăng 50%'; } }],
    boPhan: [
      { so: 1, id: 'noi', ten: 'Nồi cô đặc', obj: gNoi, neo: [X - 2.2, Y + 3.2, 0.6], tach: [-1.8, 0, 0], chucNang: 'Chứa dịch đang sôi.' },
      { so: 2, id: 'ao', ten: 'Bề mặt truyền nhiệt', obj: gAo, neo: [X - 2.3, Y + 0.2, 1.1], tach: [0, -1.2, 0], chucNang: 'Sạch và thải hết nước ngưng thì cường độ cao.' },
      { so: 3, id: 'dich', ten: 'Dịch', obj: gDich, neo: [X + 2.0, Y + 1.3, 1.0], tach: [0, 0, 3.0], chucNang: 'Đặc, nhớt thì bốc hơi chậm.' },
      { so: 4, id: 'khuay', ten: 'Cánh khuấy', obj: gKhuay, neo: [X + 0.6, Y + 4.8, 0.4], tach: [0, 1.8, 0], chucNang: 'Tăng đối lưu, hệ số truyền nhiệt tăng 50%.' },
      { so: 5, id: 'hoi', ten: 'Hơi bốc lên', obj: gHoi, neo: [X + 1.4, Y + 3.6, 1.0], tach: [1.0, 1.6, 0], chucNang: 'Càng nhiều khi cường độ càng cao.' },
      { so: 6, id: 'cuongdo', ten: 'Cường độ bốc hơi (định tính)', obj: gCot, neo: [3.9, 4.3, 0.3], tach: [1.5, 0, 0], chucNang: 'Đổi đúng chiều theo bài.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FF8F00', 'Chất khô'], ['#66BB6A', 'Cường độ']],
    buoc: [
      { ten: 'Dịch càng đặc, nhớt thì bốc hơi càng chậm', pha: [], bp: 'dich' },
      { ten: 'Tuần hoàn mạnh, có cánh khuấy thì nhanh hơn', pha: [], bp: 'khuay' },
      { ten: 'Bề mặt sạch, thải hết nước ngưng giữ cường độ cao', pha: [], bp: 'ao' },
    ],
  };
};
