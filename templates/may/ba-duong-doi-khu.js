/* Mô hình: AI LÀ ĐƯỜNG KHỬ – bài D012, Cảnh 3.2 (thay "phan-biet-duong-khu"). NGUỒN BÀI (LibreTexts): maltose, lactose còn C1 tự do ở glucose bên phải; sucrose dùng cả C1 glucose và C2 fructose nên không khử. Vòng thu gọn, không vẽ cấu hình đầy đủ. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ba-duong-doi-khu'] = function (T, ctx) {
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
  var gM = new T.Group(), gL = new T.Group(), gS = new T.Group(), gTD = new T.Group(), tt = new T.Group();
  function cap(g, z, m1, m2, l2, ten, khu) {
    var n = new T.Group(); n.position.set(0, 0, z); g.add(n);
    vong(n, -2.2, m1, 6); vong(n, 1.9, m2, l2);
    cau(n, [-0.05, Y - 0.6, 0], 0.26, mO); noi(n, [-0.75, Y, 0], [-0.05, Y - 0.6, 0]); noi(n, [-0.05, Y - 0.6, 0], [l2 === 5 ? 0.95 : 0.45, Y, 0]);
    var s = nhan(ten, 3.6, khu ? '#A5D6A7' : '#FF8A80'); s.position.set(-5.4, Y, 0); n.add(s);
  }
  cap(gM, -3.0, 0x42A5F5, 0x42A5F5, 6, 'maltose: khử', true); cap(gL, 0, 0xAB47BC, 0x42A5F5, 6, 'lactose: khử', true); cap(gS, 3.0, 0x42A5F5, 0xFFA726, 5, 'sucrose: không', false);
  [-3.0, 0].forEach(function (z) { var v = new T.Mesh(new T.TorusGeometry(0.55, 0.07, 8, 40), mSang); v.rotation.x = Math.PI / 2; v.position.set(3.35, Y, z); gTD.add(v); });
  tt.add(U.box(13, 0.08, 9.6, can(0x1E262E), [-0.8, 1.9, 0]));
  function capNhat(tg) { gTD.children.forEach(function (v, q) { v.scale.setScalar(1 + 0.18 * Math.sin(tg * 3 + q)); }); }
  capNhat(0);
  return {
    ten: 'Đường đôi nào khử', camera: { pos: [1.0, 13.4, 12.4], target: [-0.8, 2.6, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'maltose', ten: 'Maltose', obj: gM, neo: [-2.2, 3.4, -3.9], tach: [0, 0.6, -1.8], chucNang: 'Còn một carbon anomer tự do.' },
      { so: 2, id: 'lactose', ten: 'Lactose', obj: gL, neo: [-2.2, 3.4, 0.9], tach: [0, 1.4, 0], chucNang: 'Còn một carbon anomer tự do.' },
      { so: 3, id: 'sucrose', ten: 'Sucrose', obj: gS, neo: [-2.2, 3.4, 3.9], tach: [0, 0.6, 1.8], chucNang: 'Cả hai carbon anomer đã dùng.' },
      { so: 4, id: 'tudo', ten: 'Carbon anomer còn tự do', obj: gTD, neo: [3.5, 3.3, 0], tach: [2.0, 0.6, 0], chucNang: 'Dấu hiệu của đường khử.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Anomer tự do'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Maltose: C1 của glucose bên phải còn tự do', pha: [], bp: 'maltose' },
      { ten: 'Lactose cũng còn C1 tự do', pha: [], bp: 'lactose' },
      { ten: 'Sucrose: cả hai carbon anomer đã nằm trong cầu', pha: [], bp: 'sucrose' },
      { ten: 'Còn carbon anomer tự do là đường khử', pha: [], bp: 'tudo' },
    ],
  };
};
