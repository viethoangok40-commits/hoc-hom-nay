/* Mô hình: SSOP 1 – AN TOÀN NGUỒN NƯỚC – bài CNTP-Ngay04, Cảnh 4.4.
   NGUỒN BÀI (slide): nước đạt QCVN 01-1:2018/BYT; lọc và khử trùng liên tục (UV hoặc châm clo dư tự động); đường ống một chiều độc lập có van chống chảy ngược; thau rửa bể ngầm, tháp nước định kỳ;
   giám sát hằng ngày cảm quan, pH, clo dư tại vòi trên dây chuyền; định kỳ gửi mẫu vi sinh, hóa lý.
   Cách vẽ của album (không phải số đo): sơ đồ ống ba chiều; bể → lọc → khử trùng UV → van một chiều → vòi trên dây chuyền; hạt bẩn bị giữ ở lọc, vi sinh vật mờ đi ở đèn UV. Thứ tự thiết bị là cách vẽ. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ssop-nuoc-mot-chieu'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mOng = mo(0xE0F7FA, 0.26), mNuoc = can(0x29B6F6, { emissive: 0x0277BD, emissiveIntensity: 0.55 }), mBan = can(0x8D6E63), mVS = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.5 }), mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 });
  var i, k, Y = 2.2;
  var gBe = new T.Group(), gLoc = new T.Group(), gUV = new T.Group(), gVan = new T.Group(), gVoi = new T.Group(), gNuoc = new T.Group(), tt = new T.Group();
  var be = new T.Mesh(new T.CylinderGeometry(1.35, 1.35, 2.8, 40, 1, true), mo(0xCFE8F5, 0.2)); be.position.set(-6.0, 2.4, 0); gBe.add(be); var nb = new T.Mesh(new T.CylinderGeometry(1.28, 1.28, 2.0, 40), mo(0x29B6F6, 0.3)); nb.position.set(-6.0, 2.05, 0); gBe.add(nb); [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].forEach(function (p) { gBe.add(U.tube([-6.0 + p[0], 0.2, p[1]], [-6.0 + p[0], 1.0, p[1]], 0.09, mKim)); });
  tt.add(U.tube([-4.65, Y, 0], [5.0, Y, 0], 0.34, mOng));
  var loc = new T.Mesh(new T.CylinderGeometry(0.85, 0.85, 1.5, 32, 1, true), mo(0xFFE0B2, 0.35)); loc.rotation.z = Math.PI / 2; loc.position.set(-2.8, Y, 0); gLoc.add(loc); for (i = 0; i < 5; i++) { var l = new T.Mesh(new T.TorusGeometry(0.55 - i * 0.02, 0.06, 8, 32), can(0xBCAAA4)); l.rotation.y = Math.PI / 2; l.position.set(-3.3 + i * 0.24, Y, 0); gLoc.add(l); }
  var hop = new T.Mesh(new T.CylinderGeometry(0.75, 0.75, 1.8, 32, 1, true), mo(0xB39DDB, 0.3)); hop.rotation.z = Math.PI / 2; hop.position.set(0, Y, 0); gUV.add(hop); var den = U.tube([-0.85, Y, 0], [0.85, Y, 0], 0.1, can(0xB388FF, { emissive: 0x7C4DFF, emissiveIntensity: 1.2 })); gUV.add(den);
  var van = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.7, 28, 1, true), mo(0x90A4AE, 0.5)); van.rotation.z = Math.PI / 2; van.position.set(2.5, Y, 0); gVan.add(van); var la = new T.Group(); la.add(U.box(0.08, 0.62, 0.62, can(0xFFB300, { emissive: 0xFF8F00, emissiveIntensity: 0.5 }), [0, -0.31, 0])); la.position.set(2.4, Y + 0.32, 0); gVan.add(la);
  gVoi.add(U.tube([5.0, Y, 0], [5.0, 1.55, 0], 0.2, mKim)); gVoi.add(U.box(2.6, 0.15, 2.0, can(0x546E7A), [5.4, 0.4, 0])); var coc = new T.Mesh(new T.CylinderGeometry(0.45, 0.4, 0.9, 28, 1, true), mo(0xCFE8F5, 0.35)); coc.position.set(5.0, 0.95, 0); gVoi.add(coc);
  var kit = U.box(0.18, 0.9, 0.1, can(0xFFEE58, { emissive: 0xFBC02D, emissiveIntensity: 0.5 }), [6.1, 1.0, 0]); kit.rotation.z = -0.35; gVoi.add(kit);
  var giot = []; for (k = 0; k < 60; k++) { var d = U.sphere(0.1, mNuoc, [0, 0, 0]); gNuoc.add(d); giot.push(d); }
  var ban = []; for (k = 0; k < 10; k++) { var b = U.box(0.15, 0.15, 0.15, mBan, [0, 0, 0]); tt.add(b); ban.push(b); }
  var vs = []; for (k = 0; k < 10; k++) { var v = U.sphere(0.09, mVS.clone(), [0, 0, 0]); tt.add(v); vs.push(v); }
  tt.add(U.box(15.5, 0.08, 4, can(0x1E262E), [-0.2, 0.2, 0]));
  function X(u) { return -4.7 + u * 9.7; }
  function capNhat(tg) {
    giot.forEach(function (d, k) { var u = (tg * 0.11 + k / 60) % 1; if (u < 0.9) d.position.set(X(u / 0.9), Y + Math.sin(k * 2.4) * 0.16, Math.cos(k * 2.4) * 0.16); else d.position.set(5.0, Y - (u - 0.9) / 0.1 * 1.3, 0); });
    ban.forEach(function (b, k) { var u = (tg * 0.11 + k / 10) % 1, x = Math.min(X(u / 0.9), -3.2 + (k % 3) * 0.2); b.position.set(x, Y + Math.sin(k) * 0.2 - (x > -3.4 ? 0.1 : 0), Math.cos(k * 3) * 0.2); b.rotation.set(k, tg, 0); });
    vs.forEach(function (v, k) { var u = (tg * 0.11 + k / 10 + 0.05) % 1, x = X(u / 0.9); v.visible = x < 0.5; v.material.emissiveIntensity = x > -0.8 ? 0.1 : 0.55; v.position.set(x, Y + Math.cos(k * 2) * 0.2, Math.sin(k * 2) * 0.2); });
    la.rotation.z = 0.7 + Math.sin(tg * 3) * 0.08; den.material.emissiveIntensity = 1.0 + 0.3 * Math.sin(tg * 6);
  }
  capNhat(0);
  return {
    ten: 'SSOP nước: một chiều', camera: { pos: [0.8, 6.2, 15.6], target: [-0.2, 1.9, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'be', ten: 'Bể, tháp nước', obj: gBe, neo: [-7.3, 3.4, 0.6], tach: [-1.6, 0, 0], chucNang: 'Thau rửa định kỳ.' },
      { so: 2, id: 'loc', ten: 'Lọc', obj: gLoc, neo: [-2.8, Y + 1.0, 0.4], tach: [0, 1.5, 0], chucNang: 'Lọc liên tục.' },
      { so: 3, id: 'khutrung', ten: 'Khử trùng (UV hoặc clo)', obj: gUV, neo: [0, Y + 0.9, 0.4], tach: [0, 1.8, 0], chucNang: 'Khử trùng liên tục.' },
      { so: 4, id: 'van', ten: 'Van chống chảy ngược', obj: gVan, neo: [2.5, Y + 0.7, 0.4], tach: [0, 1.5, 0], chucNang: 'Giữ đường ống một chiều, độc lập.' },
      { so: 5, id: 'voi', ten: 'Vòi trên dây chuyền', obj: gVoi, neo: [6.4, 1.3, 0.6], tach: [1.6, 0, 0], chucNang: 'Giám sát hằng ngày: cảm quan, pH, clo dư.' },
    ],
    trangTri: [tt, gNuoc], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#29B6F6', 'Nước'], ['#EF5350', 'Vi sinh vật']],
    buoc: [
      { ten: 'Lọc và khử trùng nước liên tục', pha: [], bp: 'khutrung' },
      { ten: 'Đường ống một chiều có van chống chảy ngược', pha: [], bp: 'van' },
      { ten: 'Giám sát hằng ngày tại vòi trên dây chuyền', pha: [], bp: 'voi' },
    ],
  };
};
