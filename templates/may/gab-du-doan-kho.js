/* Mô hình: GAB DỰ ĐOÁN ĐỘ ẨM CÂN BẰNG KHI aw TRONG GÓI ĐỔI – bài D009, Cảnh 4.2.
   NGUỒN BÀI (ví dụ giải, số giả định của bài): M0 = 0,06 g/g; C = 10; K = 0,8; M = M0·C·K·aw / [(1 − K·aw)(1 − K·aw + C·K·aw)].
   aw 0,50 → M ≈ 0,087 g/g; aw 0,70 → M ≈ 0,126 g/g; kho 70% RH, bao bì giữ aw trong gói 0,50; mẫu chuyển 0,50 → 0,70 hút thêm 0,039 g/g = 3,9 g trên 100 g chất khô.
   Cách vẽ của album: số trên màn cân tính đúng theo công thức ở aw đang chọn; chiều cao cột nước tỉ lệ với M; gói, kho, cân là hình minh họa. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['gab-du-doan-kho'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, W = 2 * Math.min(x, c.canvas.width - x) - 20; while (s > 30 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  function nhan(rong, cao, pos, g, nen) {
    var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); sp.scale.set(rong, cao, 1); sp.position.set(pos[0], pos[1], pos[2]); sp.renderOrder = 9; g.add(sp);
    return function (s, mau) { if (s === cu) return; cu = s; c.clearRect(0, 0, 1024, 128); c.fillStyle = nen || 'rgba(15,20,28,0.72)'; c.fillRect(8, 14, 1008, 100); c.fillStyle = mau || '#fff'; c.font = 'bold 58px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 512, 66); tex.needsUpdate = true; };
  }
  var M0 = 0.06, C = 10, K = 0.8;
  function gab(a) { var ka = K * a; return M0 * C * ka / ((1 - ka) * (1 - ka + C * ka)); }
  var gKho = new T.Group(), gGoi = new T.Group(), gMau = new T.Group(), gCan = new T.Group(), gCot = new T.Group(), gHoi = new T.Group(), gChu = new T.Group(), tt = new T.Group();
  /* kho: sàn, hai vách, kệ */
  gKho.add(U.box(14, 0.2, 9, can(0x5D6D7E, { roughness: 0.9 }), [0, -0.1, 0]));
  gKho.add(U.box(14, 7, 0.2, can(0x455A64, { roughness: 0.9 }), [0, 3.4, -4.4]));
  gKho.add(U.box(0.2, 7, 9, can(0x4E5D6C, { roughness: 0.9 }), [-6.9, 3.4, 0]));
  gKho.add(U.box(6.4, 0.18, 2.6, can(0x8D6E63, { roughness: 0.8 }), [-2.6, 1.6, -0.6]));
  [[-5.6, -1.7], [0.4, -1.7], [-5.6, 0.5], [0.4, 0.5]].forEach(function (p) { gKho.add(U.box(0.16, 1.6, 0.16, can(0x6D4C41), [p[0], 0.8, p[1]])); });
  /* biển RH của kho */
  var bien = nhan(3.4, 0.6, [-4.3, 5.9, -4.2], gKho, 'rgba(38,50,56,0.92)'); bien('Kho: không khí 70% RH', '#FFE082');
  /* gói: túi phồng nhẹ, nửa trong suốt để thấy mẫu */
  var goi = U.lathe([[0.01, 0], [1.25, 0.08], [1.45, 0.6], [1.5, 1.6], [1.4, 2.3], [1.0, 2.6], [0.01, 2.65]], M.kinh({ opacity: 0.32, transparent: true, side: T.DoubleSide, depthWrite: false, color: 0xC8E6C9 }), 48, [-2.6, 1.7, -0.6]);
  goi.scale.z = 0.62; goi.castShadow = false; gGoi.add(goi);
  gGoi.add(U.box(2.4, 0.22, 0.5, can(0x9E9E9E, { metalness: 0.4, roughness: 0.3 }), [-2.6, 4.38, -0.6]));
  /* mẫu (bột) trong gói, đặt trên cân nhỏ */
  gCan.add(U.box(2.2, 0.35, 1.5, can(0xECEFF1, { roughness: 0.3 }), [-2.6, 1.95, -0.6]));
  gCan.add(U.box(1.7, 0.06, 1.2, can(0xB0BEC5, { metalness: 0.7, roughness: 0.2 }), [-2.6, 2.16, -0.6]));
  var manHinh = nhan(2.2, 0.42, [-2.6, 1.92, 0.25], gCan, 'rgba(0,30,20,0.95)');
  var bot = U.lathe([[0, 0.75], [0.35, 0.7], [0.7, 0.4], [0.85, 0.05], [0, 0.05]], can(0xF3E5AB, { roughness: 1 }), 40, [-2.6, 2.15, -0.6]); gMau.add(bot);
  /* phân tử hơi đi qua màng gói */
  var mH = can(0xE53935, { roughness: 0.3 }), mHh = can(0xF5F5F5, { roughness: 0.3 }), hoi = [];
  for (k = 0; k < 22; k++) { var pt = new T.Group(); pt.add(U.sphere(0.11, mH, [0, 0, 0])); pt.add(U.sphere(0.065, mHh, [0.11, 0.065, 0])); pt.add(U.sphere(0.065, mHh, [-0.11, 0.065, 0])); gHoi.add(pt); hoi.push({ g: pt, p: (k * 0.618) % 1, y: 2.4 + (k % 6) * 0.35 }); }
  /* cột nước bên phải: g nước trên 100 g chất khô, tỉ lệ đúng */
  var CX = 3.6, CZ = -0.6, CS = 0.3; /* 1 g/100 g = 0,3 đơn vị cao */
  gCot.add(U.cyl(0.65, 15 * CS + 0.3, M.kinh({ opacity: 0.22, transparent: true, depthWrite: false }), [CX, 0.15 + (15 * CS + 0.3) / 2, CZ], null, true));
  gCot.add(U.cyl(0.85, 0.15, can(0x37474F), [CX, 0.07, CZ]));
  var nuoc = U.cyl(0.6, 1, M.nuoc(0x29B6F6, 0.8), [CX, 0.15, CZ]); nuoc.geometry.translate(0, 0.5, 0); gCot.add(nuoc);
  function vach(v, mau, chu) { gCot.add(U.box(1.7, 0.05, 0.05, can(mau, { emissive: mau, emissiveIntensity: 0.6 }), [CX + 0.3, 0.15 + v * CS, CZ + 0.62])); nhan(2.6, 0.42, [CX + 2.4, 0.15 + v * CS, CZ + 0.62], gCot)(chu, '#' + mau.toString(16)); }
  vach(gab(0.5) * 100, 0xFFE082, 'aw 0,50: 8,7 g'); vach(gab(0.7) * 100, 0xFF8A65, 'aw 0,70: 12,6 g');
  var chuCot = nhan(3.6, 0.48, [CX, 5.4, CZ], gChu), chuTren = nhan(8.2, 0.6, [0, 6.8, -2.5], gChu);
  tt.add(U.box(18, 0.06, 12, can(0x1E262E), [0, -0.25, 0]));
  function capNhat(tg, e, val) {
    var a = (val ? val.aw : 50) / 100, m = gab(a), g100 = m * 100;
    nuoc.scale.y = Math.max(0.001, g100 * CS);
    bot.scale.set(1 + m * 1.2, 1 + m * 1.6, 1 + m * 1.2);
    manHinh('M = ' + m.toFixed(3).replace('.', ',') + ' g/g', '#69F0AE');
    chuCot(g100.toFixed(1).replace('.', ',') + ' g nước / 100 g chất khô', '#B3E5FC');
    var them = (gab(0.7) - gab(0.5)) * 100;
    chuTren(a < 0.505 ? 'Bao bì giữ aw trong gói ở ' + a.toFixed(2).replace('.', ',') + ': M = ' + m.toFixed(3).replace('.', ',') + ' g/g' : a < 0.695 ? 'aw trong gói đang lên: mẫu hút thêm nước theo đường GAB' : 'aw 0,70 (bằng RH kho): hút thêm ' + them.toFixed(1).replace('.', ',') + ' g / 100 g chất khô so với aw 0,50', a < 0.505 ? '#FFE082' : a < 0.695 ? '#B3E5FC' : '#FF8A65');
    hoi.forEach(function (h, i) { var p = (h.p + tg * 0.12) % 1, vao = i < Math.round(4 + 18 * Math.max(0, (0.7 - a) / 0.4)); h.g.visible = vao; h.g.position.set(U.lerp(1.6, -2.0, p), h.y + Math.sin(tg + i) * 0.15, -0.6 + Math.sin(i * 1.7) * 0.7); h.g.rotation.set(tg + i, tg * 0.6, 0); });
  }
  capNhat(0, 0, { aw: 50 });
  return {
    ten: 'GAB dự đoán độ ẩm trong gói', camera: { pos: [3.2, 6.6, 13.2], target: [0, 2.6, -0.6] }, khoangCachMax: 24,
    dieuKhien: [{ id: 'aw', nhan: 'aw trong gói', min: 30, max: 80, buoc: 1, mac: 50, don: '', chu: function (v) { return (v / 100).toFixed(2).replace('.', ','); } }],
    boPhan: [
      { so: 1, id: 'kho', ten: 'Kho 70% RH', obj: gKho, neo: [-6.0, 5.0, -3.8], tach: [-0.8, 0, -0.8], chucNang: 'Không khí kho 70% RH (đề bài).' },
      { so: 2, id: 'goi', ten: 'Bao bì', obj: gGoi, neo: [-1.1, 3.6, -0.3], tach: [0, 1.6, 0], chucNang: 'Làm aw bên trong chỉ đạt 0,50 (đề bài).' },
      { so: 3, id: 'mau', ten: 'Mẫu trong gói', obj: gMau, neo: [-3.4, 2.7, -0.4], tach: [0, 0.9, 1.0], chucNang: 'Độ ẩm cân bằng theo GAB với M0 = 0,06; C = 10; K = 0,8.' },
      { so: 4, id: 'can', ten: 'Màn số M', obj: gCan, neo: [-1.4, 1.9, 0.3], tach: [0, -0.6, 1.0], chucNang: 'M tính theo công thức GAB ở aw đang chọn.' },
      { so: 5, id: 'cot', ten: 'Cột nước trên 100 g chất khô', obj: gCot, neo: [CX, 4.6, CZ + 0.7], tach: [1.4, 0, 0], chucNang: 'Hai vạch: 8,7 g ở aw 0,50 và 12,6 g ở aw 0,70; chênh 3,9 g.' },
      { so: 6, id: 'hoi', ten: 'Hơi nước qua bao bì', obj: gHoi, neo: [0.4, 3.6, 0.4], tach: [0, 0.8, 1.0], chucNang: 'Khi aw trong gói dâng lên phía RH kho, mẫu hút thêm nước.' },
    ],
    trangTri: [tt, gChu], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#F3E5AB', 'Mẫu'], ['#29B6F6', 'Nước theo GAB'], ['#FFE082', 'Mức aw 0,50'], ['#FF8A65', 'Mức aw 0,70']],
    buoc: [
      { ten: 'Bao bì giữ aw 0,50: M ≈ 0,087 g/g', pha: [], bp: 'can' },
      { ten: 'aw lên 0,70: M ≈ 0,126 g/g', pha: [], bp: 'mau' },
      { ten: 'Hút thêm 0,039 g/g, tức 3,9 g trên 100 g chất khô', pha: [], bp: 'cot' },
    ],
  };
};
