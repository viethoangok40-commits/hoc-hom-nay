/* Mô hình: BA PHƯƠNG PHÁP CÔ ĐẶC – bài CNTP-Ngay10, Cảnh 1.2 (thay hoạt hình q10-ba-phuong-phap).
   NGUỒN BÀI (khẳng định của bài, slide Chương 7): bốc hơi nước tiến hành ở trạng thái sôi (dịch đặc dần); kết tinh dung môi làm lạnh dưới điểm đóng băng, nước thành đá được tách ra nên nồng độ tăng;
   thẩm thấu nghịch dựa trên chênh lệch nồng độ hai bên màng bán thấm. Dùng áp suất đẩy nước qua màng là kiến thức thêm (bài ghi).
   KIẾN THỨC NỀN (đã tra): nước đóng băng trước thành tinh thể đá gần như tinh khiết, chất tan ở lại phần dịch (Deshpande 1984, "Freeze concentration of fruit juices"; IFT "Getting a Fix on Freeze Concentration");
   thẩm thấu ngược dùng áp suất lớn hơn áp suất thẩm thấu để nước qua màng, chất tan bị giữ lại.
   Cách vẽ của album (không phải số đo): ba bình; SỐ hạt chất tan trong mỗi bình KHÔNG đổi, mức dịch hạ khi nước ra nên hạt dày lên (nồng độ tăng); không có nhiệt độ, áp suất, hiệu suất. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['co-dac-ba-phuong-phap'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mKim = can(0xB0BEC5, { metalness: 0.7, roughness: 0.3 }), mTan = can(0xFF8A65, { emissive: 0xD84315, emissiveIntensity: 0.45 }), mHoi = can(0xE1F5FE, { emissive: 0x81D4FA, emissiveIntensity: 0.6 }), mDa = can(0xB3E5FC, { transparent: true, opacity: 0.95, roughness: 0.12, emissive: 0x29B6F6, emissiveIntensity: 0.42 }), mNuoc = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.45 });
  var X = [-3.9, 0, 3.9], R = 1.35, Y0 = 0.75, H = 2.5, NT = 34, k, i;
  var bh = new T.Group(), kt = new T.Group(), tn = new T.Group(), tt = new T.Group();
  function binh(g, x) {
    var s = new T.Mesh(new T.CylinderGeometry(R, R, 3.2, 48, 1, true), mo(0xCFE8F5, 0.15)); s.position.set(x, Y0 + 1.6, 0); g.add(s);
    var d = new T.Mesh(new T.CylinderGeometry(R + 0.07, R + 0.07, 0.12, 48), mKim); d.position.set(x, Y0 - 0.06, 0); g.add(d);
    var v = new T.Mesh(new T.TorusGeometry(R + 0.03, 0.05, 8, 48), mKim); v.rotation.x = Math.PI / 2; v.position.set(x, Y0 + 3.2, 0); g.add(v);
  }
  function dich(g, x) { var m = new T.Mesh(new T.CylinderGeometry(R - 0.05, R - 0.05, 1, 48), mo(0xFFCC66, 0.26)); m.geometry.translate(0, 0.5, 0); m.position.set(x, Y0, 0); g.add(m); return m; }
  function hat(g) { var a = []; for (k = 0; k < NT; k++) { var s = U.sphere(0.095, mTan, [0, 0, 0]); g.add(s); a.push(s); } return a; }
  function datHat(a, x, cao, tg, xa, xb) { for (k = 0; k < NT; k++) { var rr = (R - 0.2) * Math.sqrt((k * 0.618034) % 1), an = k * 2.399963; var px = Math.cos(an) * rr, pz = Math.sin(an) * rr; if (xa !== undefined) px = xa + ((px + R) / (2 * R)) * (xb - xa); a[k].position.set(x + px + Math.sin(tg * 2 + k) * 0.05, Y0 + 0.14 + ((k * 0.754877) % 1) * Math.max(0.1, cao - 0.28) + Math.cos(tg * 1.7 + k * 2) * 0.04, pz); } }
  // 1. bốc hơi: nồi đun, bếp, bọt và hơi
  binh(bh, X[0]); var d1 = dich(bh, X[0]), h1 = hat(bh);
  var bep = can(0x5D4037, { emissive: 0xFF3D00, emissiveIntensity: 0.9 }); bh.add(U.box(2.9, 0.18, 2.2, bep, [X[0], Y0 - 0.26, 0]));
  var bot = [], hoi = []; for (k = 0; k < 18; k++) { var b = U.sphere(0.09, mo(0xFFFFFF, 0.55), [0, 0, 0]); bh.add(b); bot.push(b); } for (k = 0; k < 30; k++) { var v = U.sphere(0.08, mHoi, [0, 0, 0]); bh.add(v); hoi.push(v); }
  // 2. kết tinh dung môi: áo lạnh, tinh thể đá nổi lên trên và được vớt ra
  binh(kt, X[1]); var d2 = dich(kt, X[1]), h2 = hat(kt);
  [0.55, 1.15].forEach(function (y) { var ong = new T.Mesh(new T.TorusGeometry(R + 0.12, 0.09, 10, 56), can(0x1E88E5, { emissive: 0x0D47A1, emissiveIntensity: 0.55 })); ong.rotation.x = Math.PI / 2; ong.position.set(X[1], Y0 + y, 0); kt.add(ong); });
  var da = []; for (k = 0; k < 22; k++) { var c = new T.Mesh(new T.OctahedronGeometry(0.32 + 0.1 * ((k * 0.31) % 1)), mDa); c.rotation.set(k, k * 1.7, k * 0.6); kt.add(c); da.push(c); }
  // 3. thẩm thấu nghịch: bình ngăn đôi bởi màng; pittông ép ngăn dịch, nước qua màng sang phải
  binh(tn, X[2]); var mang = new T.Group();
  for (i = 0; i < 13; i++) mang.add(U.box(0.11, 0.13, 2 * R - 0.35, can(0x8E7CC3), [X[2] + 0.32, Y0 + 0.1 + i * 0.22, 0])); tn.add(mang);
  var d3 = new T.Mesh(new T.BoxGeometry(1.55, 1, 1.8), mo(0xFFCC66, 0.28)); d3.geometry.translate(0, 0.5, 0); d3.position.set(X[2] - 0.5, Y0, 0); tn.add(d3);
  var d3n = new T.Mesh(new T.BoxGeometry(0.72, 1, 1.7), mo(0x4FC3F7, 0.35)); d3n.geometry.translate(0, 0.5, 0); d3n.position.set(X[2] + 0.74, Y0, 0); tn.add(d3n);
  var h3 = hat(tn), pit = new T.Group(); pit.add(U.box(1.55, 0.2, 1.8, mKim, [0, 0.1, 0])); pit.add(U.tube([0, 0.2, 0], [0, 1.2, 0], 0.13, mKim)); var mt = new T.Mesh(new T.ConeGeometry(0.27, 0.42, 18), can(0xFF7043, { emissive: 0xD84315, emissiveIntensity: 0.6 })); mt.rotation.x = Math.PI; mt.position.y = 1.6; pit.add(mt); pit.position.set(X[2] - 0.5, 3, 0); tn.add(pit);
  var qua = []; for (k = 0; k < 18; k++) { var w = U.sphere(0.065, mNuoc, [0, 0, 0]); tn.add(w); qua.push(w); }
  tt.add(U.box(13, 0.1, 4.4, can(0x1E262E), [0, 0.28, 0]));
  function capNhat(tg) {
    var u = (tg % 18) / 18, tien = u < 0.82 ? sm(u / 0.82) : 1 - sm((u - 0.9) / 0.1);
    var cao = H - 1.2 * tien;
    d1.scale.y = cao; datHat(h1, X[0], cao, tg * 1.6);
    for (k = 0; k < 18; k++) { var f = (tg * 0.9 + k / 18) % 1, an = k * 2.399963, rr = 0.9 * Math.sqrt((k * 0.618) % 1); bot[k].position.set(X[0] + Math.cos(an) * rr, Y0 + 0.1 + f * (cao - 0.15), Math.sin(an) * rr); bot[k].scale.setScalar(0.5 + f); }
    for (k = 0; k < 30; k++) { var g = (tg * 0.45 + k / 30) % 1, a2 = k * 2.399963, r2 = 1.0 * Math.sqrt((k * 0.618) % 1); hoi[k].position.set(X[0] + Math.cos(a2) * r2 * (1 + g * 0.4), Y0 + cao + 0.1 + g * (3.9 - cao), Math.sin(a2) * r2); hoi[k].scale.setScalar(1 - 0.6 * g); }
    // đá lớn dần rồi nổi lên trên mặt dịch, bị tách ra
    d2.scale.y = cao; datHat(h2, X[1], cao, tg * 0.45);
    for (k = 0; k < 22; k++) {
      var p = sm((tien - k / 26) / 0.18), a3 = k * 2.399963, r3 = 1.05 * Math.sqrt((k * 0.618) % 1);
      da[k].visible = p > 0.03; da[k].scale.setScalar(Math.max(0.001, p));
      da[k].position.set(X[1] + Math.cos(a3) * r3, Y0 + cao + 0.12 + 0.2 * (k % 4) * 0.9, Math.sin(a3) * r3);
    }
    var c3 = H - 1.2 * tien;
    d3.scale.y = c3; d3n.scale.y = 0.35 + 1.5 * tien; pit.position.y = Y0 + c3 + 0.02;
    for (k = 0; k < NT; k++) h3[k].position.set(X[2] - 1.15 + ((k * 0.618) % 1) * 1.28 + Math.sin(tg * 2 + k) * 0.03, Y0 + 0.14 + ((k * 0.754877) % 1) * Math.max(0.1, c3 - 0.3), (((k * 0.569) % 1) - 0.5) * 1.6);
    for (k = 0; k < 18; k++) { var s2 = (tg * 0.55 + k / 18) % 1, yk = Y0 + 0.2 + 0.22 * (k % 6); qua[k].visible = u < 0.82 && yk < Y0 + c3; qua[k].position.set(X[2] - 0.35 + s2 * 1.15, yk, (((k * 0.569) % 1) - 0.5) * 1.4); }
  }
  capNhat(0);
  return {
    ten: 'Ba phương pháp cô đặc', camera: { pos: [0.8, 5.2, 14.8], target: [0, 2.25, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'bochoi', ten: 'Bốc hơi nước', obj: bh, neo: [X[0] - 1.2, 4.4, 0], tach: [-1.2, 0, 0], chucNang: 'Dịch sôi, nước bay hơi đi nên dịch đặc dần.' },
      { so: 2, id: 'ketinh', ten: 'Kết tinh dung môi (cô đặc lạnh)', obj: kt, neo: [X[1] - 0.6, 4.4, 0], tach: [0, 1.1, 0], chucNang: 'Làm lạnh dưới điểm đóng băng, nước thành đá được tách ra nên nồng độ tăng.' },
      { so: 3, id: 'thamthau', ten: 'Thẩm thấu nghịch', obj: tn, neo: [X[2] + 0.9, 4.4, 0], tach: [1.2, 0, 0], chucNang: 'Nước qua màng bán thấm, chất tan ở lại (dùng áp suất là kiến thức thêm).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FF8A65', 'Chất tan (số hạt không đổi)'], ['#4FC3F7', 'Nước được tách ra']],
    buoc: [
      { ten: 'Bốc hơi nước: dịch sôi, nước bay hơi nên dịch đặc dần', pha: [], bp: 'bochoi' },
      { ten: 'Kết tinh dung môi: nước thành đá được tách ra', pha: [], bp: 'ketinh' },
      { ten: 'Thẩm thấu nghịch: nước qua màng, chất tan ở lại', pha: [], bp: 'thamthau' },
    ],
  };
};
