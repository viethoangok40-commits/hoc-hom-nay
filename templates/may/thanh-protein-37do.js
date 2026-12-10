/* Mô hình: ĐIỀU KIỆN THÍ NGHIỆM CỦA DIETRICH VÀ CS. (2025) – bài D010, Cảnh 5.1.
   NGUỒN BÀI: ba thanh protein (đậu Hà Lan, whey, gạo); bảo quản trong túi Ziploc ở 37 °C để làm già nhanh; kiểm tra ở 7, 14, 20 và 42 ngày;
   đo oxy hóa protein (huỳnh quang tryptophan, nhóm sulfhydryl tự do, carbonyl), oxy hóa lipid (peroxide, TBARS), glycation do Maillard (khối phổ), kết tụ protein và vi cấu trúc.
   Cách vẽ của album: tủ ủ, túi, kệ, ray thời gian và các khối máy đo là hình minh họa, không phải thiết bị thật của nghiên cứu. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thanh-protein-37do'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.55 }, o || {})); }
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, W = 2 * Math.min(x, c.canvas.width - x) - 20; while (s > 30 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  function nhan(rong, cao, pos, g, nen) {
    var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); sp.scale.set(rong, cao, 1); sp.position.set(pos[0], pos[1], pos[2]); sp.renderOrder = 9; g.add(sp);
    return function (s, mau) { if (s === cu) return; cu = s; c.clearRect(0, 0, 1024, 128); c.fillStyle = nen || 'rgba(15,20,28,0.72)'; c.fillRect(8, 14, 1008, 100); c.fillStyle = mau || '#fff'; c.font = 'bold 58px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 512, 66); tex.needsUpdate = true; };
  }
  var gThanh = new T.Group(), gTui = new T.Group(), gTu = new T.Group(), gNgay = new T.Group(), gDo = new T.Group(), gChu = new T.Group(), tt = new T.Group();
  tt.add(U.box(22, 0.08, 12, can(0x1E262E), [0, -0.25, 0]));
  /* tủ ủ: thân, cửa kính, đèn nhiệt */
  var TX = -4.2;
  gTu.add(U.box(6.2, 0.3, 3.4, can(0xCFD8DC, { metalness: 0.3, roughness: 0.4 }), [TX, 0.15, 0]));
  gTu.add(U.box(6.2, 0.3, 3.4, can(0xCFD8DC, { metalness: 0.3, roughness: 0.4 }), [TX, 4.65, 0]));
  gTu.add(U.box(0.3, 4.2, 3.4, can(0xB0BEC5, { metalness: 0.3, roughness: 0.4 }), [TX - 2.95, 2.4, 0]));
  gTu.add(U.box(0.3, 4.2, 3.4, can(0xB0BEC5, { metalness: 0.3, roughness: 0.4 }), [TX + 2.95, 2.4, 0]));
  gTu.add(U.box(6.2, 4.2, 0.2, can(0x90A4AE, { roughness: 0.6 }), [TX, 2.4, -1.6]));
  var den = U.box(5.2, 0.12, 0.3, can(0xFF7043, { emissive: 0xFF5722, emissiveIntensity: 0.2 }), [TX, 4.4, -1.2]); gTu.add(den);
  gTu.add(U.box(5.6, 0.1, 3.0, M.inox(), [TX, 1.6, 0]));
  var cua = new T.Group(); cua.position.set(TX - 2.95, 2.4, 1.72);
  cua.add(U.box(5.9, 4.1, 0.08, M.kinh({ opacity: 0.25, transparent: true, depthWrite: false, color: 0xE0F7FA }), [2.95, 0, 0]));
  cua.add(U.box(0.12, 1.2, 0.16, M.inox(), [5.6, 0, 0.1])); gTu.add(cua);
  var nhiet = nhan(2.6, 0.5, [TX, 5.35, 1.0], gChu, 'rgba(60,10,0,0.9)');
  /* ba thanh trên kệ, mỗi thanh trong một túi */
  var LOAI = [['Đậu Hà Lan', 0xB9C27A], ['Whey', 0xF1E3C0], ['Gạo', 0xE8E2D4]], thanh = [], tui = [];
  LOAI.forEach(function (l, i) {
    var x = TX - 1.8 + i * 1.8, g = new T.Group();
    g.add(U.box(1.2, 0.36, 0.6, can(l[1], { roughness: 0.85 }), [0, 0, 0]));
    for (k = 0; k < 6; k++) g.add(U.sphere(0.05, can(0xFFFFFF, { roughness: 0.9 }), [-0.45 + (k * 0.19), 0.19, -0.2 + (k % 3) * 0.2]));
    g.position.set(x, 1.85, 0.2); gThanh.add(g); thanh.push({ g: g, x: x });
    var b = U.box(1.5, 0.7, 0.95, M.kinh({ opacity: 0.28, transparent: true, depthWrite: false, color: 0xE3F2FD }), [x, 1.95, 0.2]); b.castShadow = false; gTui.add(b);
    gTui.add(U.box(1.52, 0.08, 0.2, can(0x1E88E5, { roughness: 0.4 }), [x, 2.32, 0.2]));
    tui.push(b);
    nhan(1.7, 0.34, [x, 1.15, 1.2], gChu)(l[0], '#FFF59D');
  });
  /* ray thời gian: 0 → 42 ngày, bốn mốc kiểm tra */
  var RX0 = -6.8, RX1 = 6.4, NGAY = [7, 14, 20, 42];
  function xNgay(d) { return RX0 + (RX1 - RX0) * d / 42; }
  gNgay.add(U.cyl(0.07, RX1 - RX0, M.inox(), [(RX0 + RX1) / 2, 0.25, 3.3], 'x'));
  NGAY.forEach(function (d) { gNgay.add(U.cyl(0.18, 0.4, can(0x26A69A, { emissive: 0x26A69A, emissiveIntensity: 0.4 }), [xNgay(d), 0.45, 3.3])); nhan(1.2, 0.34, [xNgay(d), 1.0, 3.3], gChu)(d + ' ngày', '#80CBC4'); });
  var con = U.sphere(0.24, can(0xFFD54F, { emissive: 0xFFC107, emissiveIntensity: 0.9 }), [RX0, 0.5, 3.3]); gNgay.add(con);
  var chuNgay = nhan(2.4, 0.46, [RX0, 1.6, 3.3], gChu, 'rgba(40,30,0,0.9)');
  /* bàn đo: năm nhóm phép đo */
  var DO = [['Oxy hóa protein', 0x7E57C2, 'tryptophan, SH, carbonyl'], ['Oxy hóa lipid', 0xFFA726, 'peroxide, TBARS'], ['Glycation', 0xA1887F, 'khối phổ'], ['Kết tụ protein', 0x42A5F5, ''], ['Vi cấu trúc', 0x66BB6A, '']], may = [];
  gDo.add(U.box(9.0, 0.3, 2.4, can(0x5D4037, { roughness: 0.7 }), [3.6, 1.2, -0.6]));
  [[-0.7, -1.6], [7.9, -1.6], [-0.7, 0.4], [7.9, 0.4]].forEach(function (p) { gDo.add(U.box(0.2, 1.1, 0.2, can(0x4E342E), [p[0], 0.55, p[1]])); });
  DO.forEach(function (d, i) {
    var x = -0.2 + i * 1.95, g = new T.Group(); g.position.set(x, 1.35, -0.8);
    g.add(U.box(1.5, 1.2, 1.3, can(0x37474F, { metalness: 0.4, roughness: 0.4 }), [0, 0.6, 0]));
    var man = U.box(1.1, 0.45, 0.05, can(d[1], { emissive: d[1], emissiveIntensity: 0.15 }), [0, 0.8, 0.66]); g.add(man);
    g.add(U.box(0.6, 0.12, 0.5, M.inox(), [0, 1.26, 0.1]));
    gDo.add(g); may.push(man);
    nhan(1.9, 0.36, [x, 3.15, -0.8], gChu)(d[0], '#' + d[1].toString(16));
    if (d[2]) nhan(1.9, 0.3, [x, 2.78, -0.8], gChu)(d[2], '#CFD8DC');
  });
  /* mẩu mẫu lấy ra ở mỗi mốc, bay từ túi sang bàn đo */
  var mau = [];
  for (k = 0; k < 3; k++) { var m = U.box(0.35, 0.2, 0.3, can(LOAI[k][1], { roughness: 0.85 }), [0, 0, 0]); m.visible = false; gThanh.add(m); mau.push(m); }
  var chuTren = nhan(11.5, 0.6, [0, 6.3, -2.5], gChu);
  var DAI = 24, pha = 0;
  function capNhat(tg) {
    var t = tg % DAI, p = t < 3 ? 0 : t < 6 ? 1 : t < 18 ? 2 : 3; pha = p;
    var mo = p === 0 ? 1 : p === 1 ? Math.max(0, 1 - (t - 3) / 1.2) : 0;
    cua.rotation.y = -mo * 1.25;
    tui.forEach(function (b) { b.material.opacity = p === 0 ? 0.28 * Math.min(1, t / 2.5) : 0.28; });
    var dc = p === 0 ? 24 : p === 1 ? U.lerp(24, 37, Math.min(1, (t - 3) / 2.5)) : 37;
    nhiet(dc.toFixed(0) + ' °C', dc > 36.5 ? '#FF8A65' : '#FFFFFF');
    den.material.emissiveIntensity = p === 0 ? 0.15 : 0.6 + Math.sin(tg * 4) * 0.2;
    var d = p < 2 ? 0 : p === 2 ? Math.min(42, (t - 6) / 11 * 42) : 42;
    con.position.x = xNgay(d); chuNgay('Ngày ' + Math.floor(d), '#FFE082');
    /* mẫu: sau mỗi mốc 1,2 s bay từ túi tới máy đo đầu */
    var gan = -1; NGAY.forEach(function (n, i) { if (d >= n) gan = i; });
    var tm = gan < 0 ? 99 : (t - 6) - NGAY[gan] / 42 * 11;
    mau.forEach(function (m, i) {
      var u = p === 2 && tm < 1.4 ? tm / 1.4 : -1; m.visible = u >= 0;
      if (u >= 0) { var e = U.ease(u); m.position.set(U.lerp(thanh[i].x, -0.2 + i * 0.5, e), 1.95 + Math.sin(e * Math.PI) * 2.2, U.lerp(0.2, -0.2, e)); m.rotation.y = e * 3; }
    });
    may.forEach(function (mm, i) { var on = p === 3 && (t - 18) > i * 0.9; mm.material.emissiveIntensity = on ? 0.9 + Math.sin(tg * 5 + i) * 0.15 : p === 2 && tm < 1.4 ? 0.4 : 0.15; });
    chuTren(p === 0 ? 'Ba thanh protein: đậu Hà Lan, whey, gạo' : p === 1 ? 'Túi Ziploc ở 37 °C: bảo quản tăng tốc' : p === 2 ? 'Lấy mẫu kiểm tra ở ngày 7, 14, 20 và 42' : 'Đo oxy hóa, glycation, kết tụ và vi cấu trúc', p === 1 ? '#FF8A65' : p === 2 ? '#80CBC4' : '#FFFFFF');
  }
  capNhat(1);
  return {
    ten: 'Thanh protein ở 37 °C: thiết kế thí nghiệm', camera: { pos: [-0.4, 8.2, 18.8], target: [-0.5, 2.3, 0.4] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'thanh', ten: 'Ba thanh protein', obj: gThanh, neo: [TX, 2.4, 0.6], tach: [0, 0.6, 1.2], chucNang: 'Thanh đậu Hà Lan, whey và gạo.' },
      { so: 2, id: 'tui', ten: 'Túi Ziploc', obj: gTui, neo: [TX + 1.8, 2.5, 0.6], tach: [0, 1.0, 0.6], chucNang: 'Mỗi thanh được bảo quản trong túi Ziploc.' },
      { so: 3, id: 'tu', ten: 'Tủ ủ 37 °C', obj: gTu, neo: [TX - 2.6, 4.6, 1.2], tach: [-1.2, 0, -0.6], chucNang: 'Giữ 37 °C để làm già nhanh (bảo quản tăng tốc).' },
      { so: 4, id: 'ngay', ten: 'Mốc kiểm tra', obj: gNgay, neo: [xNgay(20), 0.6, 3.3], tach: [0, 0, 1.2], chucNang: 'Kiểm tra ở 7, 14, 20 và 42 ngày.' },
      { so: 5, id: 'do', ten: 'Các phép đo', obj: gDo, neo: [3.6, 2.8, -0.2], tach: [1.0, 0, -1.0], chucNang: 'Oxy hóa protein, oxy hóa lipid, glycation do Maillard, kết tụ protein và vi cấu trúc.' },
    ],
    trangTri: [tt, gChu], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function () { return pha; },
    chuThichMau: [['#B9C27A', 'Đậu Hà Lan'], ['#F1E3C0', 'Whey'], ['#E8E2D4', 'Gạo'], ['#FFC107', 'Ngày đang xét']],
    buoc: [
      { ten: 'Ba thanh protein: đậu Hà Lan, whey, gạo', pha: [], bp: 'thanh' },
      { ten: 'Túi Ziploc ở 37 °C để làm già nhanh', pha: [], bp: 'tu' },
      { ten: 'Kiểm tra ở 7, 14, 20 và 42 ngày', pha: [], bp: 'ngay' },
      { ten: 'Đo oxy hóa protein và lipid, glycation, kết tụ, vi cấu trúc', pha: [], bp: 'do' },
    ],
  };
};
