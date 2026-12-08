/* Mô hình: ĐƯỜNG KHỬ CÒN CARBON ANOMER TỰ DO – bài D012, Cảnh 3.1. NGUỒN BÀI (LibreTexts): carbon anomer chưa nằm trong liên kết glycoside; tự do thì vòng mở được thành nhóm aldehyde và dạng α, β chuyển qua lại. Phần nối với Maillard là album nối từ hai nguồn (Cần kiểm tra). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['duong-khu-vong-mo'] = function (T, ctx) {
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
  var gV = new T.Group(), gC1 = new T.Group(), gOH = new T.Group(), gCHO = new T.Group(), tt = new T.Group();
  vong(gV, -0.4, 0x42A5F5, 6);
  var v = new T.Mesh(new T.TorusGeometry(0.58, 0.06, 8, 40), mSang); v.rotation.x = Math.PI / 2; v.position.set(1.05, Y, 0); gC1.add(v);
  var tay = oh(gOH, 1.05, Y, -1);
  noi(gCHO, [1.05, Y, 0], [2.3, Y + 0.7, 0], 0.08); noi(gCHO, [1.05, Y + 0.15, 0], [2.3, Y + 0.85, 0], 0.05); cau(gCHO, [2.4, Y + 0.85, 0], 0.24, mO); noi(gCHO, [1.05, Y, 0], [1.9, Y - 0.6, 0], 0.06); cau(gCHO, [1.95, Y - 0.65, 0], 0.14, mH);
  var s = nhan('', 5.2, '#FFE082'); s.position.set(0.3, Y + 2.5, 0); tt.add(s);
  tt.add(U.box(12, 0.08, 5, can(0x1E262E), [0, 0.8, 0]));
  function capNhat(tg) {
    var u = (tg % 9) / 9, mo_ = u > 0.45 && u < 0.72, beta = u >= 0.72;
    gCHO.visible = mo_; tay.visible = !mo_; tay.rotation.z = beta ? Math.PI : 0;
    s.userData.viet(mo_ ? 'vòng mở: nhóm aldehyde' : beta ? 'đóng lại: dạng β' : 'dạng vòng α', mo_ ? '#FF8A80' : '#FFE082');
    v.scale.setScalar(1 + 0.15 * Math.sin(tg * 3));
  }
  capNhat(0);
  return {
    ten: 'Đường khử', camera: { pos: [1.4, 8.0, 12.6], target: [0, 3.0, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'vong', ten: 'Vòng đường', obj: gV, neo: [-1.8, 3.4, 0.9], tach: [-1.8, 0, 0], chucNang: 'Mở được khi carbon anomer còn tự do.' },
      { so: 2, id: 'c1', ten: 'Carbon anomer tự do', obj: gC1, neo: [1.2, 3.6, 0.3], tach: [0, 1.4, 0], chucNang: 'Chưa nằm trong liên kết glycoside.' },
      { so: 3, id: 'oh', ten: 'OH ở C1', obj: gOH, neo: [1.3, 1.9, 0.3], tach: [0.6, -1.0, 0.8], chucNang: 'Đổi hướng giữa α và β.' },
      { so: 4, id: 'cho', ten: 'Nhóm aldehyde khi mở vòng', obj: gCHO, neo: [2.6, 3.9, 0.3], tach: [1.6, 0.4, 0], chucNang: 'Đặc trưng của đường khử.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Carbon anomer'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Đường khử còn một carbon anomer tự do', pha: [], bp: 'c1' },
      { ten: 'Vòng mở được thành nhóm aldehyde', pha: [], bp: 'cho' },
      { ten: 'Dạng α và β chuyển qua lại', pha: [], bp: 'oh' },
    ],
  };
};
