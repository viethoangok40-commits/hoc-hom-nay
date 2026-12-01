/* Mô hình: THỰC PHẨM NHIỀU NGĂN CÓ THỂ GIẤU MỘT NGĂN ẨM – bài D008, Cảnh 5.4.
   NGUỒN BÀI (Schiraldi và cs. 2012): nhiều thực phẩm tách pha hoặc chia ngăn không thông nhau, các ngăn có RH khác nhau; thực phẩm trông bảo quản tốt có thể giấu ngăn đủ ẩm cho vi sinh vật gây hại;
   ví dụ ổ bánh mì lớp ngoài khá khô bao quanh lõi ẩm hơn; cố đo RH cao nhất (ngăn ẩm nhất).
   Cách vẽ của album (không phải số đo): ổ bánh mì cắt đôi; kéo đầu đo từ vỏ vào lõi; kim đồng hồ chỉ cao thấp tương đối; chấm tím ở lõi chỉ ý "đủ ẩm cho vi sinh vật có thể phát triển", không phải
   khẳng định bánh này có vi sinh vật. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['banh-mi-ngan-am'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.75 }, o || {})); }
  var mVo = can(0x9C6026), mRuot = can(0xEBCB92), mLoi = can(0xF6E3B8), mNuoc = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.55, roughness: 0.4 }), mVS = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.55 }), mKim = can(0xB0BEC5, { metalness: 0.85, roughness: 0.25 });
  var i, k, CY = 2.5, XC = -1.0;
  var gVo = new T.Group(), gLoi = new T.Group(), gNuoc = new T.Group(), gVS = new T.Group(), gDo = new T.Group(), tt = new T.Group();
  /* nửa ổ bánh: mái tròn, mặt cắt quay về phía người xem (+z) */
  var vom = new T.Mesh(new T.SphereGeometry(1, 48, 28, Math.PI, Math.PI), can(0x9C6026, { side: T.DoubleSide })); vom.scale.set(3.4, 2.25, 3.0); vom.position.set(XC, CY, 0); gVo.add(vom);
  function dia(g, rx, ry, mat, z) { var m = new T.Mesh(new T.CircleGeometry(1, 64), mat); m.scale.set(rx, ry, 1); m.position.set(XC, CY, z); g.add(m); }
  dia(gVo, 3.4, 2.25, mVo, 0.0); dia(gVo, 3.05, 1.93, mRuot, 0.03); dia(gLoi, 1.75, 1.1, mLoi, 0.06);
  for (k = 0; k < 90; k++) { var a = k * 2.399963, r = Math.sqrt((k + 0.5) / 90) * 0.96, x = XC + Math.cos(a) * 2.95 * r, y = CY + Math.sin(a) * 1.86 * r, trong = Math.pow((x - XC) / 1.75, 2) + Math.pow((y - CY) / 1.1, 2) < 1; var lo = new T.Mesh(new T.CircleGeometry(0.07 + (k % 4) * 0.025, 14), can(trong ? 0xDCC189 : 0xCFAB72)); lo.position.set(x, y, 0.09); (trong ? gLoi : gVo).add(lo); }
  var nuoc = []; for (k = 0; k < 46; k++) { var a2 = k * 2.399963, tr = k < 36, r2 = Math.sqrt(((k * 0.618034) % 1)); var p = tr ? [XC + Math.cos(a2) * 1.55 * r2, CY + Math.sin(a2) * 0.95 * r2] : [XC + Math.cos(a2) * 2.75, CY + Math.sin(a2) * 1.7]; var s = U.sphere(0.095, mNuoc, [p[0], p[1], 0.2]); gNuoc.add(s); nuoc.push({ m: s, p: p, k: k }); }
  var vs = [[-0.6, 0.25], [0.55, -0.35], [0.2, 0.55], [-0.25, -0.5], [0.9, 0.2]].map(function (p) { var g = new T.Group(); g.add(U.sphere(0.17, mVS, [0, 0, 0])); g.add(U.sphere(0.12, mVS, [0.22, 0.08, 0])); g.position.set(XC + p[0], CY + p[1], 0.3); gVS.add(g); return g; });
  var dau = new T.Group(); dau.add(U.tube([0, 0, 0.45], [0, 0, 2.4], 0.07, mKim)); dau.add(U.sphere(0.13, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.6 }), [0, 0, 0.42])); dau.add(U.box(0.5, 0.5, 0.7, can(0x263238), [0, 0, 2.7])); gDo.add(dau);
  var XD = 4.4; var mat = new T.Mesh(new T.CylinderGeometry(1.15, 1.15, 0.25, 44), can(0xECEFF1, { roughness: 0.4 })); mat.rotation.x = Math.PI / 2; mat.position.set(XD, 3.4, 0); gDo.add(mat); gDo.add(U.tube([XD, 0.5, 0], [XD, 2.3, 0], 0.14, mKim));
  for (i = 0; i <= 8; i++) { var t = -1.3 + i * 0.325; gDo.add(U.box(0.06, 0.22, 0.03, can(i > 5 ? 0xE53935 : 0x263238), [XD + Math.sin(t) * 0.88, 3.4 + Math.cos(t) * 0.88, 0.15])); }
  var kg = new T.Group(); kg.add(U.box(0.09, 0.85, 0.04, can(0xD32F2F), [0, 0.38, 0])); kg.position.set(XD, 3.4, 0.2); gDo.add(kg);
  tt.add(U.box(11.5, 0.12, 5.4, can(0x5D4037), [0.4, 0.2, -0.3]));
  var st = { a: -0.8 };
  function capNhat(tg, e, val) {
    var vt = (val ? val.vt : 0) / 100, x = XC + 3.1 * (1 - vt), y = CY + 0.9 * (1 - vt);
    dau.position.set(x, y, 0);
    var trong = Math.pow((x - XC) / 1.75, 2) + Math.pow((y - CY) / 1.1, 2) < 1;
    st.a += ((trong ? -0.95 : 0.7) - st.a) * 0.12; kg.rotation.z = st.a + Math.sin(tg * 3) * 0.02;
    nuoc.forEach(function (n) { n.m.position.set(n.p[0] + Math.sin(tg * 1.3 + n.k) * 0.05, n.p[1] + Math.cos(tg * 1.1 + n.k * 2) * 0.05, 0.2); });
    vs.forEach(function (v, k) { v.rotation.z = tg * 0.5 + k; v.scale.setScalar(0.9 + 0.12 * Math.sin(tg * 2 + k)); });
  }
  capNhat(0, 0, { vt: 0 });
  return {
    ten: 'Ngăn ẩm giấu bên trong', camera: { pos: [-5.2, 8.2, 12.8], target: [0.7, 2.5, -0.4] }, khoangCachMax: 21,
    dieuKhien: [{ id: 'vt', nhan: 'Đầu đo đi vào', min: 0, max: 100, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 35 ? 'phía ngoài' : v < 55 ? 'vào ruột' : 'tới lõi ẩm'; } }],
    boPhan: [
      { so: 1, id: 'vo', ten: 'Lớp ngoài khá khô', obj: gVo, neo: [XC - 3.0, CY + 1.2, 0.3], tach: [-1.6, 0.5, 0], chucNang: 'Rào cản giữa các ngăn làm RH khác nhau.' },
      { so: 2, id: 'loi', ten: 'Lõi ẩm hơn', obj: gLoi, neo: [XC - 1.2, CY - 0.7, 0.4], tach: [0, -0.2, 2.2], chucNang: 'Ngăn ẩm nhất trong ổ bánh.' },
      { so: 3, id: 'nuoc', ten: 'Nước phân bố không đều', obj: gNuoc, neo: [XC + 1.9, CY + 1.5, 0.4], tach: [0, 1.6, 1.2], chucNang: 'Các ngăn không thông nhau.' },
      { so: 4, id: 'visinh', ten: 'Nơi vi sinh vật có thể phát triển', obj: gVS, neo: [XC + 0.9, CY + 0.2, 0.6], tach: [0.4, 0, 3.2], chucNang: 'Ngăn đủ ẩm có thể bị giấu đi.' },
      { so: 5, id: 'do', ten: 'Đo ngăn ẩm nhất', obj: gDo, neo: [XD + 0.9, 4.5, 0.3], tach: [1.4, 0, 0], chucNang: 'Cố đo RH cao nhất rồi coi các ngăn khác không vượt quá.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Nước'], ['#AB47BC', 'Vi sinh vật (giả định)']],
    buoc: [
      { ten: 'Thực phẩm nhiều ngăn có thể có RH khác nhau', pha: [], bp: 'nuoc' },
      { ten: 'Trông bảo quản tốt vẫn có thể giấu ngăn đủ ẩm', pha: [], bp: 'visinh' },
      { ten: 'Đo ngăn ẩm nhất', pha: [], bp: 'do' },
    ],
  };
};
