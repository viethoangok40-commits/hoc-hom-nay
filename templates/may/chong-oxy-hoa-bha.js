/* Mô hình: CHẤT CHỐNG OXY HÓA VÀ CÁCH CHUẨN BỊ CÙNG QUYẾT ĐỊNH HẠN DÙNG – bài D010, Cảnh 3.2.
   NGUỒN BÀI (Labuza 1971): thực phẩm ẩm trung bình kiểu giải hấp oxy hóa nhanh hơn 3–6 lần so với hấp phụ; ngay có chất chống oxy hóa, loại giải hấp chỉ bền dưới 3 tháng; thêm BHA vào loại hấp phụ có
   thể cho hạn khoảng một năm.
   KIẾN THỨC NỀN (chỉ để vẽ): chất chống oxy hóa phenol như BHA nhường H cho gốc tự do để cắt chuỗi.
   Cách vẽ của album: ba thanh thời gian 0–12 tháng đúng theo hai mốc của bài; phần trên là một chuỗi gốc tự do bị BHA chặn. Mốc "giải hấp có chất chống oxy hóa" vẽ ở 3 tháng với chữ "dưới 3". */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['chong-oxy-hoa-bha'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  var mGoc = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.55 }), mLip = can(0xFFE082), mHong = can(0x8D6E63), mBHA = can(0x26C6DA, { emissive: 0x00838F, emissiveIntensity: 0.45 }), mX = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.9 });
  var i, k, Y = 4.6;
  var gChuoi = new T.Group(), gGoc = new T.Group(), gBHA = new T.Group(), gGH = new T.Group(), gHP = new T.Group(), gTruc = new T.Group(), tt = new T.Group();
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau || '#ECEFF1'; c.font = 'bold 66px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 512, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 8, 1); return s; }
  var lip = [];
  for (i = 0; i < 11; i++) { var g = new T.Group(); var m = can(0xFFE082); g.add(U.sphere(0.26, m, [0, 0, 0])); g.add(U.tube([0, 0, 0], [0.12, -0.5, 0], 0.07, m)); g.add(U.tube([0.12, -0.5, 0], [-0.08, -0.95, 0], 0.07, m)); g.position.set(-4.8 + i * 0.96, Y, 0); gChuoi.add(g); lip.push(m); }
  var goc = U.sphere(0.2, mGoc, [0, 0, 0]); gGoc.add(goc); var tia = []; for (k = 0; k < 5; k++) { var t = new T.Mesh(new T.OctahedronGeometry(0.09), mX); gGoc.add(t); tia.push(t); }
  var bha = new T.Group(); var vong = new T.Mesh(new T.TorusGeometry(0.34, 0.1, 10, 6), mBHA); bha.add(vong); bha.add(U.sphere(0.14, can(0xFFFFFF), [-0.45, 0.2, 0])); gBHA.add(bha);
  var X0 = -3.6, DV = 0.7;
  function thanh(g, y, thang, mau, ten) { var m = U.box(thang * DV, 0.55, 0.8, can(mau, { emissive: mau, emissiveIntensity: 0.25 }), [X0 + thang * DV / 2, y, 0]); g.add(m); var s = nhan(ten, 4.4); s.position.set(X0 + 3.4, y + 0.55, 0.5); g.add(s); return m; }
  var t1 = thanh(gGH, 2.35, 3, 0xFF8A65, 'giải hấp + chống oxy hóa: dưới 3 tháng'), t2 = thanh(gHP, 1.0, 12, 0x66BB6A, 'hấp phụ + BHA: khoảng một năm');
  gTruc.add(U.tube([X0, 0.45, 0.6], [X0 + 12 * DV + 0.2, 0.45, 0.6], 0.04, can(0xECEFF1))); [0, 3, 6, 9, 12].forEach(function (v) { gTruc.add(U.box(0.05, 0.2, 0.05, can(0xECEFF1), [X0 + v * DV, 0.45, 0.6])); var s = nhan(v + ' th', 2.2); s.position.set(X0 + v * DV, 0.12, 0.8); gTruc.add(s); });
  var kim = U.box(0.07, 2.4, 0.9, can(0xFFFFFF, { transparent: true, opacity: 0.6 }), [X0, 1.6, 0]); gTruc.add(kim);
  tt.add(U.box(12.5, 0.08, 3.4, can(0x1E262E), [0, -0.2, 0]));
  function capNhat(tg) {
    var u = (tg % 12) / 12, chan = 6, p = Math.min(chan, u * 11);
    var coBHA = u > 0.35;
    lip.forEach(function (m, i) { var hong = i < p && i < chan; m.color.setHex(hong ? 0x8D6E63 : 0xFFE082); });
    goc.visible = p < chan - 0.05; goc.position.set(-4.8 + p * 0.96, Y + 0.45 + Math.abs(Math.sin(p * Math.PI)) * 0.4, 0);
    tia.forEach(function (t, k) { t.visible = goc.visible; var a = tg * 5 + k * 1.3; t.position.set(goc.position.x + Math.cos(a) * 0.38, goc.position.y + Math.sin(a) * 0.38, 0); });
    var xuong = Math.min(1, Math.max(0, (u - 0.2) / 0.3)); bha.visible = coBHA || u > 0.2; bha.position.set(-4.8 + chan * 0.96, Y + 2.0 - 1.5 * xuong, 0); bha.rotation.z = tg;
    var thang = u * 12.5; kim.position.x = X0 + Math.min(12, thang) * DV;
    t1.material.emissiveIntensity = thang > 3 ? 0.05 : 0.45; t2.material.emissiveIntensity = thang > 12 ? 0.05 : 0.35;
  }
  capNhat(0);
  return {
    ten: 'Chống oxy hóa và hạn dùng', camera: { pos: [0.9, 6.3, 17.4], target: [0.3, 2.5, 0] }, khoangCachMax: 25,
    boPhan: [
      { so: 1, id: 'chuoi', ten: 'Lipid không bão hòa', obj: gChuoi, neo: [-4.8, Y + 0.4, 0.3], tach: [-1.4, 0.8, 0], chucNang: 'Bị oxy hóa theo chuỗi.' },
      { so: 2, id: 'goc', ten: 'Gốc tự do lan truyền', obj: gGoc, neo: [-2.0, Y + 1.0, 0.3], tach: [0, 1.4, 0], chucNang: 'Mỗi bước làm hỏng thêm một phân tử.' },
      { so: 3, id: 'bha', ten: 'Chất chống oxy hóa (như BHA)', obj: gBHA, neo: [1.5, Y + 0.9, 0.4], tach: [1.4, 1.2, 0], chucNang: 'Cắt chuỗi phản ứng.' },
      { so: 4, id: 'giaihap', ten: 'Chuẩn bị theo giải hấp', obj: gGH, neo: [X0 + 0.5, 2.35, 0.5], tach: [-1.6, 0.4, 0], chucNang: 'Chất xúc tác linh động hơn nên vẫn bền dưới 3 tháng.' },
      { so: 5, id: 'happhu', ten: 'Chuẩn bị theo hấp phụ', obj: gHP, neo: [X0 + 8.0, 1.0, 0.5], tach: [1.6, -0.2, 0], chucNang: 'Thêm BHA có thể bền khoảng một năm.' },
      { so: 6, id: 'truc', ten: 'Thời gian bảo quản', obj: gTruc, neo: [X0, 0.5, 0.8], tach: [0, -0.8, 0.8], chucNang: 'Thang tháng theo hai mốc của bài.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Gốc tự do'], ['#26C6DA', 'Chất chống oxy hóa']],
    buoc: [
      { ten: 'Chất chống oxy hóa cắt chuỗi gốc tự do', pha: [], bp: 'bha' },
      { ten: 'Sản phẩm giải hấp vẫn chỉ bền dưới 3 tháng', pha: [], bp: 'giaihap' },
      { ten: 'Sản phẩm hấp phụ thêm BHA có thể bền khoảng một năm', pha: [], bp: 'happhu' },
    ],
  };
};
