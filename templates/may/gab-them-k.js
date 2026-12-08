/* Mô hình: GAB = BET + K – bài D009, Cảnh 3.2.
   NGUỒN BÀI (Pantuso và cs. 2019; Giannakourou và cs. 2026, phương trình 3 và 4):
   BET: m = m0·c·aw / [(1 − aw)(1 − aw + c·aw)]; GAB: m = m0·C·K·aw / [(1 − K·aw)(1 − K·aw + C·K·aw)].
   GAB sửa BET bằng cách coi các phân tử từ lớp thứ hai trở đi ở một trạng thái giống nhau nhưng khác nước lỏng; mô tả tốt tới aw khoảng 0,8–0,9.
   Khi K = 1, GAB trở thành BET.
   Cách vẽ của album: C = 10 và K mặc định 0,8 lấy từ ví dụ của bài (Cảnh 4.2), không phải số đo của thực phẩm nào.
   Chiều cao trung bình của cột phân tử = m/m0 (số lớp trung bình) tính đúng theo hai công thức; cách xếp phân tử vào từng cột là cách vẽ. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['gab-them-k'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, i, j, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, W = 2 * Math.min(x, c.canvas.width - x) - 20; while (s > 30 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  function nhan(rong, cao, pos, g) {
    var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); sp.scale.set(rong, cao, 1); sp.position.set(pos[0], pos[1], pos[2]); sp.renderOrder = 9; g.add(sp);
    return function (s, mau) { if (s === cu) return; cu = s; c.clearRect(0, 0, 1024, 128); c.fillStyle = 'rgba(15,20,28,0.72)'; c.fillRect(8, 14, 1008, 100); c.fillStyle = mau || '#fff'; c.font = 'bold 58px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 512, 66); tex.needsUpdate = true; };
  }
  var C = 10, NX = 5, NZ = 4, N = NX * NZ, D = 0.78, CAO = 10, DY = 0.5;
  var matLop1 = can(0x1565C0, { emissive: 0x0D47A1, emissiveIntensity: 0.5 });
  var matLong = M.nuoc(0x81D4FA, 0.55);                                   /* BET: lớp trên như nước lỏng */
  var matGab = can(0x26A69A, { emissive: 0x00796B, emissiveIntensity: 0.35 }); /* GAB: trạng thái chung, khác nước lỏng */
  var gBM = new T.Group(), g1 = new T.Group(), gBet = new T.Group(), gGab = new T.Group(), gDo = new T.Group(), gChu = new T.Group(), tt = new T.Group();
  function nen(x0, mau) {
    gBM.add(U.box(NX * D + 0.5, 0.55, NZ * D + 0.5, can(0xB08968, { roughness: 0.85 }), [x0, 0.28, 0]));
    gBM.add(U.box(NX * D + 0.6, 0.06, NZ * D + 0.6, can(mau, { roughness: 0.6 }), [x0, 0.03, 0]));
    var o = [];
    for (i = 0; i < NX; i++) for (j = 0; j < NZ; j++) {
      var x = x0 + (i - (NX - 1) / 2) * D, z = (j - (NZ - 1) / 2) * D, cot = [];
      for (k = 0; k < CAO; k++) { var s = U.sphere(0.27, k === 0 ? matLop1 : (x0 < 0 ? matLong : matGab), [x, 0.85 + k * DY, z]); (k === 0 ? g1 : (x0 < 0 ? gBet : gGab)).add(s); cot.push(s); }
      o.push({ cot: cot, r: Math.abs(Math.sin(i * 12.9898 + j * 78.233 + x0) * 43758.5453) % 1 });
    }
    return o;
  }
  var XB = -3.0, XG = 3.0, oB = nen(XB, 0x546E7A), oG = nen(XG, 0x00695C);
  /* đồ thị nổi phía sau: hai đường m/m0 theo aw, khối đùn */
  var GX0 = -4.6, GW = 9.2, GY0 = 0.6, GH = 5.2, GZ = -3.2, YMAX = 10;
  gDo.add(U.box(GW + 0.6, GH + 0.6, 0.15, can(0x263238, { roughness: 0.8 }), [GX0 + GW / 2, GY0 + GH / 2, GZ - 0.15]));
  gDo.add(U.box(GW, 0.05, 0.05, can(0xCFD8DC), [GX0 + GW / 2, GY0, GZ]));
  gDo.add(U.box(0.05, GH, 0.05, can(0xCFD8DC), [GX0, GY0 + GH / 2, GZ]));
  [0.35, 0.8, 0.9].forEach(function (a) { gDo.add(U.box(0.03, GH, 0.03, can(a === 0.35 ? 0xFFE082 : 0x80CBC4), [GX0 + a * GW, GY0 + GH / 2, GZ])); });
  function mBET(a) { return C * a / ((1 - a) * (1 - a + C * a)); }
  function mGAB(a, K) { var ka = K * a; return C * ka / ((1 - ka) * (1 - ka + C * ka)); }
  function duongCong(f, mau) {
    var pts = []; for (var a = 0.01; a <= 0.951; a += 0.01) { var y = f(a); if (y > YMAX) { pts.push(new T.Vector3(GX0 + a * GW, GY0 + GH, GZ + 0.05)); break; } pts.push(new T.Vector3(GX0 + a * GW, GY0 + y / YMAX * GH, GZ + 0.05)); }
    var m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 120, 0.07, 10, false), can(mau, { emissive: mau, emissiveIntensity: 0.35 })); gDo.add(m); return m;
  }
  var dBet = duongCong(mBET, 0x81D4FA), dGab = null, kCu = -1;
  var chamB = U.sphere(0.17, can(0xFFFFFF, { emissive: 0x81D4FA, emissiveIntensity: 0.6 }), [0, 0, GZ + 0.1]), chamG = U.sphere(0.17, can(0xFFFFFF, { emissive: 0x26A69A, emissiveIntensity: 0.6 }), [0, 0, GZ + 0.1]); gDo.add(chamB); gDo.add(chamG);
  var chuB = nhan(4.4, 0.55, [XB, 6.3, 1.2], gChu), chuG = nhan(4.4, 0.55, [XG, 6.3, 1.2], gChu), chuV = nhan(7.5, 0.6, [0, 7.0, GZ], gChu);
  tt.add(U.box(16, 0.08, 10, can(0x1E262E), [0, -0.04, -0.5]));
  function xep(o, lop) {
    /* tổng số phân tử = lop·N; lớp 1 phủ theo phần vị trí đã có nước (1 − tỉ lệ trống của BET/GAB), phần còn lại chồng lên */
    var tong = Math.round(Math.min(lop, CAO * 0.95) * N), cao = o.map(function () { return 0; }), thuTu = o.map(function (_, n) { return n; }).sort(function (a, b) { return o[a].r - o[b].r; });
    for (k = 0; k < N && tong > 0; k++) { cao[thuTu[k]] = 1; tong--; }
    var vong = 0; while (tong > 0 && vong < 60) { for (k = 0; k < N && tong > 0; k++) { var q = thuTu[(k + vong * 3) % N]; if (cao[q] < CAO && (o[q].r + vong * 0.21) % 1 < 0.8) { cao[q]++; tong--; } } vong++; }
    return cao;
  }
  function capNhat(tg, e, val) {
    var a = (val ? val.aw : 50) / 100, K = (val ? val.k : 80) / 100;
    if (K !== kCu) { kCu = K; if (dGab) { gDo.remove(dGab); dGab.geometry.dispose(); } dGab = duongCong(function (x) { return mGAB(x, K); }, 0x26A69A); }
    var lb = mBET(a), lg = mGAB(a, K), cb = xep(oB, lb), cg = xep(oG, lg);
    oB.forEach(function (p, n) { p.cot.forEach(function (s, k) { s.visible = k < cb[n]; s.position.y = 0.85 + k * DY + Math.sin(tg * 2 + n + k) * 0.01 * k; }); });
    oG.forEach(function (p, n) { p.cot.forEach(function (s, k) { s.visible = k < cg[n]; s.position.y = 0.85 + k * DY + Math.sin(tg * 2 + n + k) * 0.01 * k; }); });
    chamB.position.set(GX0 + a * GW, GY0 + Math.min(lb, YMAX) / YMAX * GH, GZ + 0.12);
    chamG.position.set(GX0 + a * GW, GY0 + Math.min(lg, YMAX) / YMAX * GH, GZ + 0.12);
    function so(v) { return v > 99 ? '> 99' : v.toFixed(1).replace('.', ','); }
    chuB('BET (K = 1): m/m0 ≈ ' + so(lb) + ' lớp', '#B3E5FC');
    chuG('GAB (K = ' + K.toFixed(2).replace('.', ',') + '): m/m0 ≈ ' + so(lg) + ' lớp', '#A7FFEB');
    chuV(K >= 0.995 ? 'K = 1: GAB trở thành BET, hai đường trùng nhau' : a <= 0.35 ? 'aw thấp: hai mô hình gần nhau (BET khớp tốt dưới khoảng 0,35)' : a <= 0.9 ? 'aw cao: BET vút lên sớm, GAB còn dùng được tới khoảng 0,8–0,9' : 'vượt 0,9: cả hai mô hình đều ngoài vùng dùng tốt', K >= 0.995 ? '#FFE082' : a <= 0.35 ? '#A5D6A7' : a <= 0.9 ? '#80CBC4' : '#FF8A80');
  }
  capNhat(0, 0, { aw: 50, k: 80 });
  return {
    ten: 'GAB = BET + K', camera: { pos: [2.5, 7.6, 13.6], target: [0, 3.0, -1.0] }, khoangCachMax: 24,
    dieuKhien: [
      { id: 'aw', nhan: 'aw', min: 5, max: 92, buoc: 1, mac: 50, don: '', chu: function (v) { return (v / 100).toFixed(2).replace('.', ','); } },
      { id: 'k', nhan: 'K', min: 60, max: 100, buoc: 1, mac: 80, don: '', chu: function (v) { return (v / 100).toFixed(2).replace('.', ','); } },
    ],
    boPhan: [
      { so: 1, id: 'bemat', ten: 'Bề mặt hấp phụ', obj: gBM, neo: [0, 0.4, 2.2], tach: [0, -0.8, 0], chucNang: 'Cùng một bề mặt, cùng m0 và C cho cả hai mô hình.' },
      { so: 2, id: 'lop1', ten: 'Lớp thứ nhất (m0)', obj: g1, neo: [-4.9, 0.9, 1.6], tach: [0, 0, 1.4], chucNang: 'Nước vừa phủ kín một lớp ứng với m0.' },
      { so: 3, id: 'bet', ten: 'Lớp trên theo BET', obj: gBet, neo: [-3.0, 3.2, 0.6], tach: [-1.2, 0.6, 0], chucNang: 'BET là trường hợp K = 1 của GAB; ở aw cao số lớp vút lên sớm.' },
      { so: 4, id: 'gab', ten: 'Lớp trên theo GAB', obj: gGab, neo: [3.0, 2.6, 0.6], tach: [1.2, 0.6, 0], chucNang: 'Từ lớp thứ hai trở đi ở một trạng thái giống nhau nhưng khác nước lỏng.' },
      { so: 5, id: 'dothi', ten: 'Hai đường m/m0 theo aw', obj: gDo, neo: [-4.4, 5.6, GZ], tach: [0, 0, -1.4], chucNang: 'Tính đúng từ hai công thức với C = 10; vạch vàng ở 0,35, vạch xanh ở 0,8 và 0,9.' },
    ],
    trangTri: [tt, gChu], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#1565C0', 'Lớp thứ nhất'], ['#81D4FA', 'Lớp trên theo BET'], ['#26A69A', 'Lớp trên theo GAB']],
    buoc: [
      { ten: 'Lớp thứ nhất như nhau ở cả hai mô hình', pha: [], bp: 'lop1' },
      { ten: 'GAB thêm K cho các lớp từ thứ hai trở đi', pha: [], bp: 'gab' },
      { ten: 'GAB dùng tới aw 0,8–0,9; K = 1 thì trở về BET', pha: [], bp: 'dothi' },
    ],
  };
};
