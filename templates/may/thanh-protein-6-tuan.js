/* Mô hình: BA THANH PROTEIN SAU 6 TUẦN Ở 37 °C (Dietrich và cs., 2025) – bài D010, Cảnh 5.2.
   NGUỒN BÀI: độ cứng tăng 7,2 lần (đậu Hà Lan), 5,4 lần (whey), 4,4 lần (gạo); nhóm sulfhydryl tự do mất 57% (đậu Hà Lan), 44% (whey), thanh gạo oxy hóa tối thiểu (bài không ghi số);
   glycation 6,9% (đậu Hà Lan), 7,7% (whey), 2,1% (gạo); sau 42 ngày mất ẩm khoảng 22% (đậu Hà Lan), 33% (whey), 12% (gạo không dầu); aw của thanh whey cũng giảm.
   Cách vẽ của album: chiều cao cột tỉ lệ đúng với số của bài trong từng chỉ tiêu (mỗi chỉ tiêu một thang riêng); thanh, máy ép, giọt nước là hình minh họa. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thanh-protein-6-tuan'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.55 }, o || {})); }
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, W = 2 * Math.min(x, c.canvas.width - x) - 20; while (s > 30 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  function nhan(rong, cao, pos, g, nen) {
    var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); sp.scale.set(rong, cao, 1); sp.position.set(pos[0], pos[1], pos[2]); sp.renderOrder = 9; g.add(sp);
    var f = function (s, mau) { if (s === cu) return; cu = s; c.clearRect(0, 0, 1024, 128); c.fillStyle = nen || 'rgba(15,20,28,0.72)'; c.fillRect(8, 14, 1008, 100); c.fillStyle = mau || '#fff'; c.font = 'bold 58px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 512, 66); tex.needsUpdate = true; };
    f.sp = sp; return f;
  }
  var LOAI = [['Đậu Hà Lan', 0xB9C27A], ['Whey', 0xF1E3C0], ['Gạo', 0xE8E2D4]];
  /* số của bài; null = bài không ghi số */
  var CHI = [
    { ten: 'Độ cứng tăng (lần)', v: [7.2, 5.4, 4.4], mau: 0xEF5350, chu: function (v) { return v.toFixed(1).replace('.', ',') + ' lần'; } },
    { ten: 'Nhóm SH tự do mất (%)', v: [57, 44, null], mau: 0x7E57C2, chu: function (v) { return v + '%'; } },
    { ten: 'Glycation do Maillard (%)', v: [6.9, 7.7, 2.1], mau: 0xA1887F, chu: function (v) { return v.toFixed(1).replace('.', ',') + '%'; } },
    { ten: 'Mất ẩm sau 42 ngày (%)', v: [22, 33, 12], mau: 0x29B6F6, chu: function (v) { return 'khoảng ' + v + '%'; } },
  ];
  var gThanh = new T.Group(), gEp = new T.Group(), gCot = new T.Group(), gNuoc = new T.Group(), gChu = new T.Group(), tt = new T.Group();
  tt.add(U.box(20, 0.08, 12, can(0x1E262E), [0, -0.25, 0]));
  tt.add(U.box(12, 0.35, 3.0, can(0x5D4037, { roughness: 0.7 }), [0, 0.15, 1.4]));
  var X = [-3.6, 0, 3.6], cot = [], soCot = [], ep = [], giot = [], mTh = [];
  LOAI.forEach(function (l, i) {
    var x = X[i], g = new T.Group(), m = can(l[1], { roughness: 0.85 }); mTh.push(m);
    g.add(U.box(1.8, 0.5, 0.9, m, [0, 0, 0]));
    for (k = 0; k < 8; k++) g.add(U.sphere(0.05, can(0xFFFFFF, { roughness: 0.9 }), [-0.7 + (k * 0.2), 0.26, -0.3 + (k % 3) * 0.3]));
    g.position.set(x, 0.58, 1.6); gThanh.add(g);
    nhan(2.0, 0.38, [x, 0.6, 3.05], gChu)(l[0], '#FFF59D');
    /* máy ép đo độ cứng */
    gEp.add(U.box(0.18, 2.6, 0.18, M.inox(), [x + 1.2, 1.6, 1.6]));
    gEp.add(U.box(1.4, 0.2, 0.3, M.inox(), [x + 0.6, 2.85, 1.6]));
    var pit = new T.Group(); pit.add(U.cyl(0.12, 1.2, M.inox(), [0, 0.6, 0])); pit.add(U.cyl(0.3, 0.12, can(0xB0BEC5, { metalness: 0.6, roughness: 0.3 }), [0, 0, 0]));
    pit.position.set(x, 1.6, 1.6); gEp.add(pit); ep.push(pit);
    /* cột số phía sau */
    var vo = U.cyl(0.62, 3.6, M.kinh({ opacity: 0.18, transparent: true, depthWrite: false }), [x, 2.1, -1.6], null, true); vo.castShadow = false; gCot.add(vo);
    gCot.add(U.cyl(0.8, 0.2, can(0x37474F), [x, 0.2, -1.6]));
    var c = U.cyl(0.55, 1, can(0xEF5350, { emissive: 0xEF5350, emissiveIntensity: 0.06, roughness: 0.35 }), [x, 0.3, -1.6]); c.geometry.translate(0, 0.5, 0); c.scale.y = 0.01; gCot.add(c); cot.push(c);
    soCot.push(nhan(2.2, 0.42, [x, 2.4, -1.6], gChu, 'rgba(10,14,20,0.88)'));
    /* giọt nước thoát ra */
    for (k = 0; k < 10; k++) { var d = U.sphere(0.08, M.nuoc(0x4FC3F7, 0.85), [0, 0, 0]); d.castShadow = false; d.visible = false; gNuoc.add(d); giot.push({ m: d, i: i, k: k }); }
  });
  var chuChi = nhan(6.0, 0.55, [0, 4.7, -1.6], gChu, 'rgba(38,50,56,0.92)'), chuTren = nhan(12.0, 0.6, [0, 5.7, -2.6], gChu);
  var DAI = 24, pha = 0, H = 3.2, nau = new T.Color().fromArray(U.rgb(0x8D6E63)), goc = LOAI.map(function (l) { return new T.Color().fromArray(U.rgb(l[1])); });
  function capNhat(tg) {
    var t = tg % DAI, p = Math.floor(t / 6), v = (t % 6) / 6, C = CHI[p]; pha = p;
    var mx = Math.max.apply(null, C.v.filter(function (x) { return x != null; })), lo = Math.min(1, v * 2.5);
    cot.forEach(function (c, i) {
      var val = C.v[i], h = val == null ? 0.15 : val / mx * H;
      c.scale.y = Math.max(0.01, U.lerp(0.01, h, U.ease(lo)));
      var q = U.rgb(C.mau); c.material.color.setRGB(q[0], q[1], q[2]); c.material.emissive.setRGB(q[0], q[1], q[2]); c.material.opacity = val == null ? 0.35 : 1; c.material.transparent = val == null;
      var f = soCot[i]; f(val == null ? 'tối thiểu (không ghi số)' : C.chu(val), val == null ? '#B0BEC5' : '#' + C.mau.toString(16)); f.sp.position.y = 0.3 + c.scale.y + 0.4;
    });
    ep.forEach(function (pt, i) { var e = p === 0 ? Math.max(0, Math.sin(v * Math.PI * 3 - i * 0.6)) : 0; pt.position.y = 1.6 - e * 0.68; });
    mTh.forEach(function (m, i) { m.color.copy(goc[i]).lerp(nau, p === 2 ? lo * CHI[2].v[i] / 7.7 * 0.6 : 0); });
    giot.forEach(function (g) { var n = Math.round(CHI[3].v[g.i] / 33 * 10), on = p === 3 && g.k < n, w = (tg * 0.5 + g.k * 0.1) % 1; g.m.visible = on; if (on) { g.m.position.set(X[g.i] + ((g.k * 0.37) % 1 - 0.5) * 1.6, 0.9 + w * 1.6, 1.6 + ((g.k * 0.61) % 1 - 0.5) * 0.7); g.m.scale.setScalar(1 - w * 0.7); } });
    chuChi(C.ten, '#' + C.mau.toString(16));
    chuTren(p === 0 ? 'Sau 6 tuần ở 37 °C, cả ba thanh cứng lên 4–7 lần' : p === 1 ? 'Đậu Hà Lan, whey bị oxy hóa protein; gạo tối thiểu' : p === 2 ? 'Whey glycation cao nhất: nhiều lysine dễ Maillard' : 'Whey mất ẩm nhiều nhất và aw giảm, mà vẫn cứng lên', '#FFFFFF');
  }
  capNhat(5);
  return {
    ten: 'Ba thanh protein sau 6 tuần', camera: { pos: [0.4, 7.4, 16.2], target: [0, 2.4, -0.2] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'thanh', ten: 'Ba thanh protein', obj: gThanh, neo: [-3.6, 1.1, 2.1], tach: [0, 0.5, 1.2], chucNang: 'Đậu Hà Lan, whey và gạo, bảo quản 42 ngày ở 37 °C.' },
      { so: 2, id: 'ep', ten: 'Đo độ cứng', obj: gEp, neo: [4.8, 2.9, 1.6], tach: [0, 1.0, 0], chucNang: 'Độ cứng tăng 7,2 lần (đậu Hà Lan), 5,4 lần (whey), 4,4 lần (gạo).' },
      { so: 3, id: 'cot', ten: 'Cột số theo chỉ tiêu', obj: gCot, neo: [-3.6, 3.9, -1.2], tach: [0, 0, -1.2], chucNang: 'Mỗi chỉ tiêu một thang; chiều cao tỉ lệ với số của bài.' },
      { so: 4, id: 'nuoc', ten: 'Ẩm thoát ra', obj: gNuoc, neo: [0, 2.6, 1.6], tach: [0, 0.8, 0.6], chucNang: 'Mất ẩm khoảng 22% (đậu Hà Lan), 33% (whey), 12% (gạo không dầu).' },
    ],
    trangTri: [tt, gChu], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function () { return pha; },
    chuThichMau: [['#EF5350', 'Độ cứng'], ['#7E57C2', 'Mất nhóm SH'], ['#A1887F', 'Glycation'], ['#29B6F6', 'Mất ẩm']],
    buoc: [
      { ten: 'Độ cứng tăng 7,2 / 5,4 / 4,4 lần', pha: [], bp: 'ep' },
      { ten: 'Nhóm SH tự do mất 57% và 44%; gạo oxy hóa tối thiểu', pha: [], bp: 'cot' },
      { ten: 'Glycation 6,9% / 7,7% / 2,1%', pha: [], bp: 'thanh' },
      { ten: 'Mất ẩm khoảng 22% / 33% / 12%; aw thanh whey giảm', pha: [], bp: 'nuoc' },
    ],
  };
};
