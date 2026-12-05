/* Mô hình: CẶN BÁM TRÊN BỀ MẶT TRAO ĐỔI NHIỆT GÂY QUÁ NHIỆT CỤC BỘ – bài CNTP-Ngay10, Cảnh 1.4.
   NGUỒN BÀI (slide): chất phân tử lớn (pectin, tinh bột, protein, chất chát) có thể lắng thành cặn trên bề mặt trao đổi nhiệt gây gia nhiệt cục bộ và cháy; đường cháy hoặc Maillard làm sẫm màu;
   enzyme, vitamin bị phân hủy, mất hoạt tính hoặc oxy hóa.
   Cách vẽ của album (không phải số đo): một đoạn ống đun cắt mở, hơi nóng ngoài ống, dịch chảy trong; theo thời gian cặn dày lên ở một chỗ, chỗ đó đỏ rồi cháy sẫm. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['can-bam-chay-ong'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.2, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mHoi = can(0xFFFFFF, { transparent: true, opacity: 0.55, emissive: 0xFFCCBC, emissiveIntensity: 0.4 }), mPT = can(0xA1887F), mVit = can(0xFFEE58, { emissive: 0xFBC02D, emissiveIntensity: 0.55 });
  var i, k, Y = 2.7, R = 1.5, L = 10;
  var gOng = new T.Group(), gCan = new T.Group(), gNong = new T.Group(), gDich = new T.Group(), gVit = new T.Group(), gHoi = new T.Group(), tt = new T.Group();
  var ong = new T.Mesh(new T.CylinderGeometry(R, R, L, 56, 1, true, Math.PI * 0.55, Math.PI * 1.5), can(0x90A4AE, { metalness: 0.6, roughness: 0.35, side: T.DoubleSide, transparent: true, opacity: 0.3, depthWrite: false })); ong.rotation.z = Math.PI / 2; ong.rotation.x = 0; ong.position.y = Y; gOng.add(ong);
  var duoi = []; for (i = 0; i < 26; i++) { var x = -L / 2 + 0.2 + i * (L - 0.4) / 25; var m = can(0x8D6E63, { roughness: 0.9 }); var b = U.sphere(0.36, m, [x, Y - R + 0.12, ((i * 0.618) % 1 - 0.5) * 0.9]); gCan.add(b); duoi.push({ b: b, m: m, x: x }); }
  var vet = new T.Mesh(new T.CylinderGeometry(R + 0.04, R + 0.04, 2.4, 40, 1, true, 0, Math.PI), mo(0xFF3D00, 0.2)); vet.rotation.z = Math.PI / 2; vet.rotation.y = 0; vet.position.set(1.0, Y, 0); gNong.add(vet);
  var lon = []; for (k = 0; k < 40; k++) { var s = U.sphere(0.12, mPT, [0, 0, 0]); gDich.add(s); lon.push(s); }
  var vit = []; for (k = 0; k < 24; k++) { var m2 = mVit.clone(); var v = new T.Mesh(new T.OctahedronGeometry(0.13), m2); gVit.add(v); vit.push({ v: v, m: m2 }); }
  var hoi = []; for (k = 0; k < 36; k++) { var h = U.sphere(0.12, mHoi, [0, 0, 0]); gHoi.add(h); hoi.push(h); }
  tt.add(U.box(12.5, 0.1, 5, can(0x1E262E), [0, 0.25, 0]));
  function capNhat(tg) {
    var u = (tg % 16) / 16, c = sm(u / 0.8) * (1 - sm((u - 0.95) / 0.05));
    duoi.forEach(function (o) { var g = Math.max(0, 1 - Math.abs(o.x - 1.0) / 2.4); var s = Math.max(0.02, c * (0.25 + 0.9 * g)); o.b.scale.set(s, s * 0.7, s); var chay = sm((c * g - 0.35) / 0.45); o.m.color.setHex(0xBCAAA4).lerp(new T.Color(0x1B0F0A), chay); o.m.emissive.setHex(0xFF3D00); o.m.emissiveIntensity = chay * 0.35; });
    vet.material.opacity = 0.05 + 0.4 * c;
    lon.forEach(function (s, k) { var f = (tg * 0.09 + k / 40) % 1, x = -L / 2 + f * L; var y = Y + ((k * 0.754877) % 1 - 0.5) * 2.0, z = ((k * 0.569) % 1 - 0.5) * 1.6; var hut = Math.max(0, 1 - Math.abs(x - 1.0) / 2.0) * c * (k % 3 === 0 ? 1 : 0); s.position.set(x, y + (Y - R + 0.5 - y) * hut, z); });
    vit.forEach(function (o, k) { var f = (tg * 0.09 + k / 24) % 1, x = -L / 2 + f * L; o.v.position.set(x, Y + 0.2 + ((k * 0.618) % 1 - 0.5) * 1.6, ((k * 0.381) % 1 - 0.5) * 1.5); o.v.rotation.set(tg + k, tg, 0); var mat_ = sm((x - 0.3) / 2.5) * c; o.v.scale.setScalar(Math.max(0.15, 1 - 0.85 * mat_)); o.m.color.setHex(0xFFEE58).lerp(new T.Color(0x6D4C41), mat_); });
    hoi.forEach(function (h, k) { var f = (tg * 0.2 + k / 36) % 1; h.position.set(-L / 2 + 0.5 + ((k * 0.618) % 1) * (L - 1), Y - R - 0.85 + f * 0.65, ((k * 0.754) % 1 - 0.5) * 2.2); });
  }
  capNhat(0);
  return {
    ten: 'Cặn bám và cháy', camera: { pos: [1.6, 6.2, 13.4], target: [0, 2.5, 0] }, khoangCachMax: 21,
    boPhan: [
      { so: 1, id: 'ong', ten: 'Bề mặt trao đổi nhiệt', obj: gOng, neo: [-4.6, Y + R, 0], tach: [0, 2.0, -1.0], chucNang: 'Truyền nhiệt từ hơi vào dịch.' },
      { so: 2, id: 'phantulon', ten: 'Pectin, tinh bột, protein, chất chát', obj: gDich, neo: [-3.0, Y + 0.4, 1.2], tach: [0, 0.4, 2.8], chucNang: 'Chất phân tử lớn có thể lắng xuống.' },
      { so: 3, id: 'can', ten: 'Cặn bám rồi cháy', obj: gCan, neo: [1.0, Y - R + 0.35, 1.0], tach: [0, -1.0, 2.0], chucNang: 'Gây gia nhiệt cục bộ, cháy sản phẩm, sẫm màu.' },
      { so: 4, id: 'nong', ten: 'Vùng quá nhiệt cục bộ', obj: gNong, neo: [2.2, Y - 0.2, 1.5], tach: [1.6, 0, 1.4], chucNang: 'Nơi đường dễ caramel hóa, Maillard.' },
      { so: 5, id: 'vitamin', ten: 'Enzyme, vitamin', obj: gVit, neo: [4.0, Y + 0.8, 0.9], tach: [1.8, 1.0, 0], chucNang: 'Bị phân hủy, mất hoạt tính hoặc oxy hóa.' },
      { so: 6, id: 'hoi', ten: 'Hơi cấp nhiệt', obj: gHoi, neo: [-4.0, Y - R - 0.5, 1.0], tach: [0, -0.9, 0], chucNang: 'Nguồn nhiệt bên ngoài.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#A1887F', 'Phân tử lớn'], ['#FFEE58', 'Enzyme, vitamin']],
    buoc: [
      { ten: 'Chất phân tử lớn lắng thành cặn trên bề mặt', pha: [], bp: 'phantulon' },
      { ten: 'Chỗ có cặn bị gia nhiệt cục bộ và cháy', pha: [], bp: 'can' },
      { ten: 'Sản phẩm sẫm màu, enzyme và vitamin hao hụt', pha: [], bp: 'vitamin' },
    ],
  };
};
