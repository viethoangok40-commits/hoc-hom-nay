/* Mô hình: THỦY PHÂN SUCROSE RA ĐƯỜNG NGHỊCH ĐẢO – bài D012, Cảnh 4.1. NGUỒN BÀI (LibreTexts): acid loãng hoặc invertase thủy phân sucrose thành glucose và fructose tỉ lệ mol 1:1; hỗn hợp quay mặt phẳng ánh sáng phân cực ngược chiều sucrose. Góc quay vẽ ngược chiều, không đúng số đo. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['nghich-dao-sucrose'] = function (T, ctx) {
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
  var g1 = new T.Group(), g2 = new T.Group(), gCau = new T.Group(), gNuoc = new T.Group(), gXT = new T.Group(), gAS = new T.Group(), tt = new T.Group();
  var a = vong(g1, -2.55, 0x42A5F5, 6), b = vong(g2, 2.55, 0xFFA726, 5);
  cau(gCau, [0, Y - 0.75, 0], 0.3, mO); noi(gCau, [-1.1, Y, 0], [0, Y - 0.75, 0], 0.1); noi(gCau, [0, Y - 0.75, 0], [1.55, Y, 0], 0.1);
  var w = nuoc(gNuoc);
  var keo = new T.Mesh(new T.TorusKnotGeometry(0.34, 0.12, 60, 10), can(0x26C6DA, { emissive: 0x00838F, emissiveIntensity: 0.4 })); gXT.add(keo);
  var kim = new T.Group(); kim.add(U.box(0.12, 1.7, 0.08, mSang, [0, 0, 0])); kim.position.set(0, Y + 2.7, 0); gAS.add(kim); var vg = new T.Mesh(new T.TorusGeometry(1.0, 0.05, 8, 48), mLK); vg.position.set(0, Y + 2.7, 0); gAS.add(vg);
  var s = nhan('', 5.2, '#FFE082'); s.position.set(-3.4, Y + 2.4, 0); tt.add(s);
  tt.add(U.box(12, 0.08, 5, can(0x1E262E), [0, 0.8, 0]));
  function capNhat(tg) {
    var u = (tg % 14) / 14, toi = sm((u - 0.1) / 0.3), tach = sm((u - 0.45) / 0.3) * (1 - sm((u - 0.94) / 0.06));
    w.position.set(0, Y + 2.0 - 2.4 * toi, 1.8 * (1 - toi)); w.visible = u < 0.45;
    gCau.visible = tach < 0.05; a.position.x = -2.55 - 1.0 * tach; b.position.x = 2.55 + 1.0 * tach;
    keo.position.set(0, Y + 0.4 + 1.0 * (u > 0.75 ? 1 : 0), -1.2); keo.rotation.set(tg, tg * 1.3, 0);
    kim.rotation.z = 0.8 - 1.6 * tach;
    s.userData.viet(u < 0.45 ? 'sucrose + H2O' : 'glucose + fructose (1:1)', '#FFE082');
  }
  capNhat(0);
  return {
    ten: 'Đường nghịch đảo', camera: { pos: [1.4, 7.8, 13.8], target: [0, 3.4, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'glucose', ten: 'Glucose', obj: g1, neo: [-3.8, 3.4, 0.9], tach: [-1.6, 0, 0], chucNang: 'Một trong hai sản phẩm.' },
      { so: 2, id: 'fructose', ten: 'Fructose', obj: g2, neo: [3.7, 3.4, 0.9], tach: [1.6, 0, 0], chucNang: 'Sản phẩm còn lại, tỉ lệ mol 1:1.' },
      { so: 3, id: 'cau', ten: 'Cầu glycoside', obj: gCau, neo: [0, 2.2, 0.4], tach: [0, -0.8, 1.2], chucNang: 'Bị cắt khi thủy phân.' },
      { so: 4, id: 'nuoc', ten: 'Nước', obj: gNuoc, neo: [0.4, 4.6, 1.6], tach: [0, 1.0, 1.0], chucNang: 'Được thêm vào liên kết.' },
      { so: 5, id: 'xuctac', ten: 'Acid loãng hoặc invertase', obj: gXT, neo: [-0.8, 3.7, -1.2], tach: [-1.0, 1.0, -1.2], chucNang: 'Xúc tác thủy phân.' },
      { so: 6, id: 'quay', ten: 'Chiều quay ánh sáng phân cực', obj: gAS, neo: [1.0, 6.2, 0], tach: [0, 1.2, 0], chucNang: 'Đảo chiều nên gọi là đường nghịch đảo.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Glucose'], ['#FFA726', 'Fructose']],
    buoc: [
      { ten: 'Thêm nước với acid loãng hoặc invertase', pha: [], bp: 'nuoc' },
      { ten: 'Sucrose tách thành glucose và fructose 1:1', pha: [], bp: 'glucose' },
      { ten: 'Chiều quay ánh sáng đảo ngược: đường nghịch đảo', pha: [], bp: 'quay' },
    ],
  };
};
