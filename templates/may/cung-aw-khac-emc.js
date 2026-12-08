/* Mô hình: CÙNG aw NHƯNG KHÁC LƯỢNG NƯỚC – bài D009, Cảnh 1.3.
   NGUỒN BÀI: "Cùng aw nhưng hai thực phẩm khác nhau có EMC khác nhau: bơ đậu phộng 15% và sữa bột 8% cùng aw 0,70 (FDA, 1984).
   Đừng dùng đường của sản phẩm này cho sản phẩm khác." "Mỗi thực phẩm một đường, mỗi đường một nhiệt độ."
   Cách vẽ của album (không phải số đo): bình kín giữ không khí ở aw 0,70; hai đĩa mẫu; hai ống đong bên cạnh dâng tới 15 và 8 (tỉ lệ chiều cao đúng 15:8);
   tốc độ dâng và số phân tử hơi là cách vẽ, không phải động học thật. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['cung-aw-khac-emc'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, W = 2 * Math.min(x, c.canvas.width - x) - 20; while (s > 30 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  function nhan(rong, cao, pos, g) {
    var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); sp.scale.set(rong, cao, 1); sp.position.set(pos[0], pos[1], pos[2]); sp.renderOrder = 9; g.add(sp);
    return function (s, mau) { if (s === cu) return; cu = s; c.clearRect(0, 0, 1024, 128); c.fillStyle = 'rgba(15,20,28,0.72)'; c.fillRect(8, 14, 1008, 100); c.fillStyle = mau || '#fff'; c.font = 'bold 60px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 512, 66); tex.needsUpdate = true; };
  }
  var gBinh = new T.Group(), gAm = new T.Group(), gBo = new T.Group(), gSua = new T.Group(), gOngBo = new T.Group(), gOngSua = new T.Group(), gHoi = new T.Group(), gChu = new T.Group(), tt = new T.Group();
  /* bình kín: đế + chuông thủy tinh */
  gBinh.add(U.cyl(5.4, 0.5, can(0x37474F, { roughness: 0.7 }), [0, 0.25, 0], null, false, 64));
  gBinh.add(U.torus(5.15, 0.12, can(0x90A4AE, { metalness: 0.5, roughness: 0.3 }), [0, 0.55, 0], 'y'));
  var chuong = U.lathe([[5.1, 0.55], [5.1, 3.6], [4.6, 5.0], [3.2, 5.9], [1.0, 6.25], [0.0, 6.3]], M.kinh({ opacity: 0.2, transparent: true, side: T.DoubleSide, depthWrite: false }), 72);
  chuong.castShadow = false; gBinh.add(chuong);
  gBinh.add(U.sphere(0.35, can(0x90A4AE, { metalness: 0.6, roughness: 0.25 }), [0, 6.55, 0]));
  /* ẩm kế trên vách sau */
  gAm.add(U.cyl(0.85, 0.22, can(0xECEFF1), [0, 3.0, -4.3], 'z'));
  gAm.add(U.torus(0.85, 0.08, can(0xB0BEC5, { metalness: 0.6, roughness: 0.25 }), [0, 3.0, -4.18]));
  var kim = U.box(0.07, 0.7, 0.04, can(0xD32F2F), [0, 0, 0]); kim.geometry.translate(0, 0.3, 0); kim.position.set(0, 3.0, -4.15); kim.rotation.z = -0.55; gAm.add(kim);
  gAm.add(U.cyl(0.08, 1.0, can(0x607D8B), [0, 1.9, -4.3])); gAm.add(U.box(0.6, 0.12, 0.6, can(0x607D8B), [0, 1.4, -4.3]));
  /* hai đĩa mẫu */
  function dia(x, g) { g.add(U.cyl(1.35, 0.14, can(0xE0E0E0, { roughness: 0.25 }), [x, 0.62, 0.6], null, false, 48)); g.add(U.torus(1.32, 0.08, can(0xCFD8DC, { roughness: 0.25 }), [x, 0.7, 0.6], 'y')); }
  dia(-2.1, gBo); dia(2.1, gSua);
  var bo = U.lathe([[0, 1.45], [0.55, 1.38], [0.95, 1.1], [1.1, 0.8], [1.05, 0.7], [0, 0.7]], can(0xA0642B, { roughness: 0.35 }), 48, [-2.1, 0, 0.6]); gBo.add(bo);
  for (k = 0; k < 3; k++) gBo.add(U.torus(0.85 - k * 0.25, 0.05, can(0x8D5524, { roughness: 0.35 }), [-2.1, 0.98 + k * 0.17, 0.6], 'y'));
  var sua = U.lathe([[0, 1.55], [0.35, 1.5], [0.85, 1.15], [1.15, 0.78], [1.15, 0.7], [0, 0.7]], can(0xFFF8E1, { roughness: 0.95 }), 48, [2.1, 0, 0.6]); gSua.add(sua);
  for (k = 0; k < 26; k++) { var a = k * 2.399963, r = 0.3 + (k % 7) * 0.12; gSua.add(U.sphere(0.07, can(0xFFFDE7, { roughness: 1 }), [2.1 + Math.cos(a) * r, 0.78 + (1.15 - r) * 0.62 + 0.03, 0.6 + Math.sin(a) * r])); }
  /* hai ống đong: chiều cao nước tỉ lệ 15:8 */
  var H15 = 3.3, SCALE = H15 / 15;
  function ong(x, g) {
    g.add(U.cyl(0.42, 3.9, M.kinh({ opacity: 0.25, transparent: true, depthWrite: false }), [x, 0.5 + 1.95, -1.6], null, true));
    g.add(U.cyl(0.55, 0.1, can(0x455A64), [x, 0.55, -1.6]));
    for (var v = 0; v <= 15; v += 5) g.add(U.box(0.28, 0.03, 0.03, can(0xFFFFFF), [x + 0.38, 0.6 + v * SCALE, -1.25]));
    var nuoc = U.cyl(0.38, 1, M.nuoc(0x29B6F6, 0.75), [x, 0.6, -1.6]); nuoc.geometry.translate(0, 0.5, 0); nuoc.scale.y = 0.001; g.add(nuoc);
    var mat = U.cyl(0.39, 0.04, can(0x81D4FA, { emissive: 0x29B6F6, emissiveIntensity: 0.6 }), [x, 0.6, -1.6]); g.add(mat);
    return { nuoc: nuoc, mat: mat };
  }
  var oBo = ong(-2.1, gOngBo), oSua = ong(2.1, gOngSua);
  /* phân tử hơi nước trong bình */
  var matH = can(0xE53935, { roughness: 0.3 }), matHh = can(0xF5F5F5, { roughness: 0.3 }), hoi = [];
  for (k = 0; k < 26; k++) { var pt = new T.Group(); pt.add(U.sphere(0.1, matH, [0, 0, 0])); pt.add(U.sphere(0.07, matHh, [0.12, 0.07, 0])); pt.add(U.sphere(0.07, matHh, [-0.12, 0.07, 0])); gHoi.add(pt); hoi.push({ g: pt, ben: k % 2, pha: (k * 0.6180339) % 1 }); }
  var chuAw = nhan(5.2, 0.62, [0, 7.3, -1.0], gChu), chuBo = nhan(4.0, 0.5, [-2.6, 5.4, -1.6], gChu), chuSua = nhan(4.0, 0.5, [2.6, 5.4, -1.6], gChu);
  tt.add(U.box(16, 0.1, 11, can(0x1E262E), [0, -0.05, 0]));
  var TCB = 9; /* giây mô phỏng tới cân bằng (cách vẽ) */
  function tienDo(tg) { var u = Math.min(1, tg / TCB); return 1 - Math.pow(1 - u, 2.2); }
  function capNhat(tg) {
    var u = tienDo(tg), vBo = 15 * u, vSua = 8 * Math.min(1, u * 1.15);
    oBo.nuoc.scale.y = Math.max(0.001, vBo * SCALE); oBo.mat.position.y = 0.6 + vBo * SCALE;
    oSua.nuoc.scale.y = Math.max(0.001, vSua * SCALE); oSua.mat.position.y = 0.6 + vSua * SCALE;
    var dang = u < 0.999;
    hoi.forEach(function (h, i) {
      var x0 = h.ben ? 2.1 : -2.1, p = (h.pha + tg * 0.18) % 1, an = i * 2.399963 + tg * 0.5;
      var bay = dang && (i % 3 === 0);
      var ry = bay ? U.lerp(4.8, 1.2, p) : 3.2 + Math.sin(tg * 0.7 + i) * 1.3;
      var rr = bay ? U.lerp(2.2, 0.3, p) : 1.4 + (i % 5) * 0.55;
      h.g.position.set((bay ? x0 : 0) + Math.cos(an) * rr, ry, 0.4 + Math.sin(an) * rr * 0.8);
      h.g.rotation.set(tg + i, tg * 0.7 + i, 0); h.g.visible = !(bay && p > 0.95);
    });
    chuAw('aw trong bình: 0,70 (cả hai mẫu)', '#FFE082');
    chuBo('bơ đậu phộng: ' + vBo.toFixed(1).replace('.', ',') + '%' + (dang ? '' : ' (cân bằng)'), '#FFCC80');
    chuSua('sữa bột: ' + vSua.toFixed(1).replace('.', ',') + '%' + (dang ? '' : ' (cân bằng)'), '#FFF9C4');
  }
  capNhat(0);
  return {
    ten: 'Cùng aw 0,70, khác độ ẩm', camera: { pos: [7.0, 9.0, 17.0], target: [0, 3.0, 0] }, khoangCachMax: 28,
    boPhan: [
      { so: 1, id: 'binh', ten: 'Bình kín', obj: gBinh, neo: [-4.6, 5.0, 1.5], tach: [0, 1.5, 0], chucNang: 'Hai mẫu cùng ở một không khí, nên cùng đi tới một aw: 0,70.' },
      { so: 2, id: 'amke', ten: 'Đồng hồ aw', obj: gAm, neo: [0.9, 3.7, -4.2], tach: [0, 0.8, -1.0], chucNang: 'Chỉ aw 0,70 chung cho cả hai mẫu.' },
      { so: 3, id: 'bo', ten: 'Bơ đậu phộng', obj: gBo, neo: [-3.2, 1.4, 1.4], tach: [-1.2, 0, 1.0], chucNang: 'Ở aw 0,70 có độ ẩm 15% (FDA, 1984).' },
      { so: 4, id: 'sua', ten: 'Sữa bột', obj: gSua, neo: [3.2, 1.5, 1.4], tach: [1.2, 0, 1.0], chucNang: 'Ở aw 0,70 có độ ẩm 8% (FDA, 1984).' },
      { so: 5, id: 'ongbo', ten: 'Lượng nước của bơ đậu phộng', obj: gOngBo, neo: [-2.1, 4.3, -1.6], tach: [-0.8, 0, -0.8], chucNang: 'Cột dâng tới 15: nhiều nước hơn ở cùng aw.' },
      { so: 6, id: 'ongsua', ten: 'Lượng nước của sữa bột', obj: gOngSua, neo: [2.1, 4.3, -1.6], tach: [0.8, 0, -0.8], chucNang: 'Cột dâng tới 8: ít nước hơn ở cùng aw.' },
      { so: 7, id: 'hoi', ten: 'Hơi nước trong bình', obj: gHoi, neo: [0.2, 5.2, 1.0], tach: [0, 1.0, 1.2], chucNang: 'Mẫu hút hơi nước cho tới khi cân bằng với không khí trong bình.' },
    ],
    trangTri: [tt, gChu], capNhat: capNhat, omega: 0,
    buocHienTai: function (tg) { var u = tienDo(tg); return tg < 0.4 ? 0 : (u < 0.999 ? 1 : 2); },
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#A0642B', 'Bơ đậu phộng'], ['#FFF8E1', 'Sữa bột'], ['#29B6F6', 'Lượng nước đã hút']],
    buoc: [
      { ten: 'Hai thực phẩm cùng ở không khí aw 0,70', pha: [], bp: 'binh' },
      { ten: 'Mỗi mẫu hút nước tới cân bằng', pha: [], bp: 'hoi' },
      { ten: 'Cùng aw 0,70: bơ đậu phộng 15%, sữa bột 8%', pha: [], bp: 'ongbo' },
    ],
  };
};
