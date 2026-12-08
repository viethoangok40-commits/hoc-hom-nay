/* Mô hình: LACTOSE = GALACTOSE + GLUCOSE, β-1,4 – bài D012, Cảnh 2.2. NGUỒN BÀI (LibreTexts): liên kết β-1,4; thủy phân bằng acid hoặc lactase cho glucose và galactose; ngọt khoảng một phần sáu sucrose. Vòng phẳng; cầu β vẽ phía trên. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['lactose-beta-1-4'] = function (T, ctx) {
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
  var g1 = new T.Group(), g2 = new T.Group(), gCau = new T.Group(), gTD = new T.Group(), tt = new T.Group();
  vong(g1, -2.55, 0xAB47BC, 6); vong(g2, 2.55, 0x42A5F5, 6);
  var h = 1, x2 = 1.1;
  cau(gCau, [0, Y + h * 0.85, 0], 0.32, mO); noi(gCau, [-1.1, Y, 0], [0, Y + h * 0.85, 0], 0.11); noi(gCau, [0, Y + h * 0.85, 0], [x2, Y, 0], 0.11);
  var kn = nhan('β-1,4', 3.0, '#FFE082'); kn.position.set(0, Y + h * 1.75, 0.5); gCau.add(kn);
  var tu = oh(gTD, 4, Y, -1);
  var s1 = nhan('galactose', 3.0); s1.position.set(-2.7, Y - 1.7, 1.2); g1.add(s1); var s2 = nhan('glucose', 3.0); s2.position.set(2.7, Y - 1.7, 1.2); g2.add(s2);
  tu.visible = true;
  tt.add(U.box(12, 0.08, 5, can(0x1E262E), [0, 0.8, 0]));
  var nhom = new T.Group();
  function capNhat(tg) { gCau.children[0].scale.setScalar(1 + 0.12 * Math.sin(tg * 3)); tu.scale.y = 1 + 0.1 * Math.sin(tg * 4); }
  capNhat(0);
  return {
    ten: 'Lactose', camera: { pos: [1.4, 8.0, 12.6], target: [0, 3.0, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'duong1', ten: 'Galactose', obj: g1, neo: [-3.8, 3.4, 0.9], tach: [-1.8, 0, 0], chucNang: 'Góp C1.' },
      { so: 2, id: 'duong2', ten: 'Glucose', obj: g2, neo: [3.8, 3.4, 0.9], tach: [1.8, 0, 0], chucNang: 'Góp C4.' },
      { so: 3, id: 'cau', ten: 'Liên kết β-1,4', obj: gCau, neo: [0, 3.9, 0.4], tach: [0, 1.2, 1.2], chucNang: 'Hướng cầu khác maltose.' },
      { so: 4, id: 'tudo', ten: 'OH ở C1 còn tự do', obj: gTD, neo: [4.1, 2.0, 0.3], tach: [1.2, -0.8, 0], chucNang: 'Carbon anomer của glucose chưa dùng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Kiểu nối'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Một galactose và một glucose', pha: [], bp: 'duong1' },
      { ten: 'Nối bằng liên kết β-1,4', pha: [], bp: 'cau' },
      { ten: 'Thủy phân bằng acid hoặc lactase cho hai đường đơn', pha: [], bp: 'duong2' },
    ],
  };
};
