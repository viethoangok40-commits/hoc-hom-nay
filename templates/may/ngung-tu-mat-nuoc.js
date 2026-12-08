/* Mô hình: NỐI HAI ĐƯỜNG ĐƠN LÀ PHẢN ỨNG MẤT NƯỚC – bài D012, Cảnh 1.2 (thay "ngung-tu-glycoside"). NGUỒN BÀI: OH ở C1 (hướng xuống) và H của OH ở C4 rời ra thành H2O; hai vòng nối qua một O; hai glucose nối α(1→4) là maltose. Vòng vẽ phẳng, lược các OH khác; không biểu diễn cơ chế trung gian. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ngung-tu-mat-nuoc'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mO = can(0xE53935), mH = can(0xF5F5F5), mLK = can(0xB0BEC5), mSang = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.6 });
  var i, k, Y = 3.0;
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v, m2) { if (v + m2 === cu) return; cu = v + m2; c.clearRect(0, 0, 768, 128); c.fillStyle = m2 || mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; s.userData.viet(t); return s; }
  function cau(g, p, r, m) { var s = U.sphere(r, m, p); g.add(s); return s; }
  function noi(g, a, b, r) { var t = U.tube(a, b, r || 0.09, mLK); g.add(t); return t; }
  /* vòng đường nhìn xiên: loai 6 = pyranose, 5 = furanose (fructose). Trả về vị trí C1/C2 bên phải và C4 bên trái. */
  function vong(g, x, mau, loai, y) {
    y = y === undefined ? Y : y;
    var n = new T.Group(); n.position.set(x, y, 0); g.add(n);
    var P = loai === 5 ? [[1.25, 0.15], [0.45, 1.05], [-0.95, 0.7], [-0.95, -0.7], [0.45, -1.05]] : [[1.45, 0], [0.75, 0.95], [-0.75, 0.95], [-1.45, 0], [-0.75, -0.95], [0.75, -0.95]];
    var iO = loai === 5 ? 4 : 5, mC = can(mau);
    P.forEach(function (p, q) { cau(n, [p[0], 0, p[1]], q === iO ? 0.3 : 0.27, q === iO ? mO : mC); noi(n, [p[0], 0, p[1]], [P[(q + 1) % P.length][0], 0, P[(q + 1) % P.length][1]]); });
    var t = P[loai === 5 ? 2 : 4]; noi(n, [t[0], 0, t[1]], [t[0], 0.8, t[1]], 0.07); cau(n, [t[0], 0.9, t[1]], 0.2, mC); cau(n, [t[0] - 0.4, 1.1, t[1]], 0.17, mO);
    return n;
  }
  /* nhóm OH treo thẳng lên (+1) hoặc xuống (-1) */
  function oh(g, x, y, huong) { var n = new T.Group(); n.position.set(x, y, 0); noi(n, [0, 0, 0], [0, huong * 0.75, 0], 0.07); cau(n, [0, huong * 0.85, 0], 0.22, mO); cau(n, [0.24, huong * 1.02, 0], 0.12, mH); g.add(n); return n; }
  function nuoc(g) { var n = new T.Group(); cau(n, [0, 0, 0], 0.28, mO); cau(n, [0.3, 0.2, 0], 0.17, mH); cau(n, [-0.3, 0.2, 0], 0.17, mH); g.add(n); return n; }
  var g1 = new T.Group(), g2 = new T.Group(), gRoi = new T.Group(), gNuoc = new T.Group(), gCau = new T.Group(), tt = new T.Group();
  var a = vong(g1, -2.55, 0x42A5F5, 6), b = vong(g2, 2.55, 0x66BB6A, 6);
  var oh1 = oh(gRoi, -1.1, Y, -1), o4 = new T.Group(); o4.position.set(1.1, Y, 0); gRoi.add(o4); noi(o4, [0, 0, 0], [0, -0.75, 0], 0.07); cau(o4, [0, -0.85, 0], 0.22, mO);
  var h4 = cau(gRoi, [0.85, Y - 1.02, 0], 0.12, mH);
  var w = nuoc(gNuoc);
  cau(gCau, [0, Y - 0.85, 0], 0.32, mO); noi(gCau, [-1.1, Y, 0], [0, Y - 0.85, 0], 0.11); noi(gCau, [0, Y - 0.85, 0], [1.1, Y, 0], 0.11);
  var s = nhan('', 4.8, '#FFE082'); s.position.set(0, Y + 2.4, 0); tt.add(s);
  tt.add(U.box(12, 0.08, 5, can(0x1E262E), [0, 0.8, 0]));
  function capNhat(tg) {
    var u = (tg % 14) / 14, gan = sm((u - 0.12) / 0.2), roi = sm((u - 0.42) / 0.22), noiL = u > 0.62;
    a.position.x = -2.55 - 0.9 * (1 - gan); b.position.x = 2.55 + 0.9 * (1 - gan);
    oh1.position.x = -1.1 - 0.9 * (1 - gan); o4.position.x = 1.1 + 0.9 * (1 - gan); h4.position.set(o4.position.x - 0.25, Y - 1.02, 0);
    oh1.visible = u < 0.42; h4.visible = u < 0.42; o4.visible = !noiL; gCau.visible = noiL;
    w.visible = u >= 0.42; w.position.set(0, Y - 1.2 - 0.4 * roi, 0.2 + 2.4 * roi); w.rotation.y = tg;
    s.userData.viet(u < 0.42 ? 'hai glucose tiến lại' : u < 0.62 ? 'một phân tử H2O rời ra' : 'maltose: α(1→4)', '#FFE082');
  }
  capNhat(0);
  return {
    ten: 'Ngưng tụ mất một nước', camera: { pos: [1.4, 8.0, 12.6], target: [0, 3.0, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'duong1', ten: 'Glucose thứ nhất', obj: g1, neo: [-4.0, 3.4, 0.9], tach: [-1.8, 0, 0], chucNang: 'OH ở C1 hướng xuống.' },
      { so: 2, id: 'duong2', ten: 'Glucose thứ hai', obj: g2, neo: [4.0, 3.4, 0.9], tach: [1.8, 0, 0], chucNang: 'Có OH ở C4.' },
      { so: 3, id: 'phanroi', ten: 'Phần sẽ rời ra', obj: gRoi, neo: [-1.6, 2.0, 0.3], tach: [0, -0.8, 1.2], chucNang: 'OH ở C1 và H của OH ở C4.' },
      { so: 4, id: 'nuoc', ten: 'Phân tử nước', obj: gNuoc, neo: [0.8, 1.6, 2.2], tach: [0, 0, 1.6], chucNang: 'Phản ứng nối là phản ứng mất nước.' },
      { so: 5, id: 'cau', ten: 'Cầu oxy mới', obj: gCau, neo: [0.3, 2.0, 0.3], tach: [0, -1.0, 0], chucNang: 'Liên kết glycoside C1 – C4.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#E53935', 'Oxy'], ['#F5F5F5', 'Hydro']],
    buoc: [
      { ten: 'Hai glucose dạng vòng, một có OH ở C1, một có OH ở C4', pha: [], bp: 'duong1' },
      { ten: 'OH ở C1 và H ở C4 là phần rời ra', pha: [], bp: 'phanroi' },
      { ten: 'H2O thoát ra, hai vòng nối qua oxy', pha: [], bp: 'nuoc' },
      { ten: 'Cầu oxy C1 – C4 là liên kết glycoside của maltose', pha: [], bp: 'cau' },
    ],
  };
};
