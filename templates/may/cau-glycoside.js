/* Mô hình: LIÊN KẾT GLYCOSIDE LÀ CẦU C–O–C – bài D012, Cảnh 1.1. NGUỒN BÀI (LibreTexts): carbon anomer của một đường dạng vòng phản ứng với một OH của đường thứ hai; đường đôi C12H22O11. Vòng vẽ phẳng, lược phần lớn OH. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['cau-glycoside'] = function (T, ctx) {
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
  var g1 = new T.Group(), g2 = new T.Group(), gC = new T.Group(), gO = new T.Group(), tt = new T.Group();
  vong(g1, -2.55, 0x42A5F5, 6); vong(g2, 2.55, 0x66BB6A, 6);
  cau(gO, [0, Y - 0.45, 0], 0.36, mO); noi(gO, [-1.1, Y, 0], [0, Y - 0.45, 0], 0.12); noi(gO, [0, Y - 0.45, 0], [1.1, Y, 0], 0.12);
  var v = new T.Mesh(new T.TorusGeometry(0.55, 0.06, 8, 40), mSang); v.rotation.x = Math.PI / 2; v.position.set(-1.1, Y, 0); gC.add(v);
  var s = nhan('C–O–C', 2.6, '#FFE082'); s.position.set(0, Y - 1.35, 0.6); gO.add(s); var ct = nhan('C12H22O11', 3.0, '#B3E5FC'); ct.position.set(0, Y + 2.4, 0); tt.add(ct);
  tt.add(U.box(12, 0.08, 5, can(0x1E262E), [0, 0.8, 0]));
  function capNhat(tg) { v.scale.setScalar(1 + 0.15 * Math.sin(tg * 3)); }
  capNhat(0);
  return {
    ten: 'Liên kết glycoside', camera: { pos: [1.4, 8.0, 12.6], target: [0, 3.0, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'duong1', ten: 'Đường thứ nhất', obj: g1, neo: [-3.6, 3.4, 0.9], tach: [-2.0, 0, 0], chucNang: 'Góp carbon anomer.' },
      { so: 2, id: 'duong2', ten: 'Đường thứ hai', obj: g2, neo: [3.6, 3.4, 0.9], tach: [2.0, 0, 0], chucNang: 'Góp một nhóm OH.' },
      { so: 3, id: 'canomer', ten: 'Carbon anomer', obj: gC, neo: [-1.1, 3.6, 0.2], tach: [-0.4, 1.4, 0], chucNang: 'C1 của glucose, từng là nhóm aldehyde.' },
      { so: 4, id: 'cauo', ten: 'Cầu oxy', obj: gO, neo: [0, 2.4, 0.4], tach: [0, -1.0, 1.4], chucNang: 'Liên kết carbon – oxy – carbon.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Carbon anomer'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Carbon anomer của đường thứ nhất tham gia', pha: [], bp: 'canomer' },
      { ten: 'Nối với một nhóm OH của đường thứ hai qua oxy', pha: [], bp: 'cauo' },
      { ten: 'Hai đường đơn thành một đường đôi', pha: [], bp: 'duong2' },
    ],
  };
};
