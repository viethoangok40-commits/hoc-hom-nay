/* Mô hình: CÁCH LÀM RA SẢN PHẨM QUYẾT ĐỊNH NÓ NẰM TRÊN NHÁNH NÀO – bài D009, Cảnh 2.3.
   NGUỒN BÀI (Labuza 1971, báo cáo NASA): thực phẩm làm bằng cách thêm chất giữ ẩm đến aw cần thiết (giải hấp) chứa nhiều ẩm hơn thực phẩm sấy rồi cho hút ẩm lại tới cùng aw (hấp phụ); thực phẩm ẩm trung
   bình kiểu giải hấp bị oxy hóa lipid nhanh hơn 3–6 lần vì chất xúc tác linh động hơn.
   Cách vẽ của album (không phải số đo): hai dây chuyền cùng ra đích "cùng aw"; số hạt nước nhiều hơn ở sản phẩm giải hấp; giọt béo sậm màu dần, bên giải hấp nhanh hơn rõ rệt (tốc độ chỉ minh họa trong
   khoảng "3–6 lần"). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['hai-cach-lam-cung-aw'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mH = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.6 }), mAm = can(0xCE93D8, { emissive: 0x6A1B9A, emissiveIntensity: 0.35 }), mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mXT = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.85 });
  var i, k, XP = 3.2, ZG = -2.1, ZH = 2.1;
  var gGH = new T.Group(), gHP = new T.Group(), gPG = new T.Group(), gPH = new T.Group(), gBeo = new T.Group(), tt = new T.Group();
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 512, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 8, 1); return s; }
  [ZG, ZH].forEach(function (z) { tt.add(U.box(9.6, 0.16, 2.3, can(0x37474F), [-1.4, 0.5, z])); });
  /* hàng sau: phối chất giữ ẩm */
  var boon = new T.Mesh(new T.CylinderGeometry(1.1, 0.9, 1.5, 36, 1, true), mo(0xCFE8F5, 0.22)); boon.position.set(-4.3, 1.45, ZG); gGH.add(boon);
  var khuay = new T.Group(); khuay.add(U.box(1.5, 0.12, 0.12, mKim, [0, 0, 0])); khuay.add(U.box(0.12, 0.12, 1.5, mKim, [0, 0, 0])); khuay.position.set(-4.3, 1.1, ZG); gGH.add(khuay); gGH.add(U.tube([-4.3, 1.1, ZG], [-4.3, 2.8, ZG], 0.07, mKim));
  var chat = []; for (k = 0; k < 12; k++) { var s = U.box(0.18, 0.18, 0.18, mAm, [0, 0, 0]); gGH.add(s); chat.push(s); }
  var n1 = nhan('thêm chất giữ ẩm đến aw cần', 5.2, '#E1BEE7'); n1.position.set(-3.6, 3.25, ZG); gGH.add(n1);
  /* hàng trước: sấy rồi cho hút ẩm lại */
  gHP.add(U.box(2.0, 1.6, 1.8, mo(0xFF8A65, 0.25), [-4.4, 1.4, ZH])); var nung = can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.8 }); for (i = 0; i < 3; i++) gHP.add(U.tube([-5.3, 2.05, ZH - 0.5 + i * 0.5], [-3.5, 2.05, ZH - 0.5 + i * 0.5], 0.06, nung));
  gHP.add(U.box(2.0, 1.6, 1.8, mo(0x4FC3F7, 0.16), [-1.4, 1.4, ZH])); var am = []; for (k = 0; k < 14; k++) { var d = U.sphere(0.09, mH, [0, 0, 0]); gHP.add(d); am.push(d); }
  var n2 = nhan('sấy khô rồi cho hút ẩm lại', 5.0, '#FFCCBC'); n2.position.set(-3.0, 3.1, ZH + 0.5); gHP.add(n2);
  var SP = [{ g: gPG, z: ZG, nuoc: 40, toc: 1.0 }, { g: gPH, z: ZH, nuoc: 18, toc: 0.25 }].map(function (o) {
    o.g.add(U.box(2.5, 1.5, 1.7, can(0xD7A86E, { transparent: true, opacity: 0.42, depthWrite: false }), [XP, 1.35, o.z]));
    var h = []; for (var q = 0; q < o.nuoc; q++) { var s = U.sphere(0.1, mH, [0, 0, 0]); o.g.add(s); h.push(s); }
    var beo = []; for (var q2 = 0; q2 < 8; q2++) { var m = can(0xFFE082); var b = U.sphere(0.2, m, [XP - 0.85 + (q2 % 4) * 0.57, 1.0 + Math.floor(q2 / 4) * 0.65, o.z + 0.5]); gBeo.add(b); beo.push(m); }
    var xt = []; for (var q3 = 0; q3 < 5; q3++) { var x = new T.Mesh(new T.OctahedronGeometry(0.13), mXT); o.g.add(x); xt.push(x); }
    return { h: h, beo: beo, xt: xt, z: o.z, toc: o.toc };
  });
  var n3 = nhan('cùng aw', 3.4, '#FFD54F'); n3.position.set(XP + 2.5, 1.5, 0); tt.add(n3);
  tt.add(U.box(13.5, 0.08, 7.4, can(0x1E262E), [-0.2, 0.3, 0]));
  function capNhat(tg) {
    var u = (tg % 16) / 16;
    khuay.rotation.y = tg * 3;
    chat.forEach(function (s, k) { var v = (tg * 0.35 + k / 12) % 1, a = k * 2.4 + tg; s.position.set(-4.3 + Math.cos(a) * 0.55 * v, 3.0 - v * 1.9, ZG + Math.sin(a) * 0.55 * v); s.rotation.set(a, a, 0); });
    am.forEach(function (d, k) { var v = (tg * 0.4 + k / 14) % 1; d.position.set(-2.2 + ((k * 0.618) % 1) * 1.6, 2.2 - v * 1.4, ZH - 0.6 + ((k * 0.754) % 1) * 1.2); });
    SP.forEach(function (o) {
      o.h.forEach(function (s, k) { s.position.set(XP - 1.05 + ((k * 0.618034) % 1) * 2.1 + Math.sin(tg * 1.4 + k) * 0.07, 0.8 + ((k * 0.754877) % 1) * 1.1, o.z - 0.65 + ((k * 0.569) % 1) * 1.3); });
      var oxy = sm((u - 0.08) / 0.84 * (o.toc === 1 ? 2.2 : 0.55));
      o.beo.forEach(function (m, k) { var f = Math.max(0, Math.min(1, oxy * 1.6 - k * 0.075)); m.color.setHex(0xFFE082).lerp(new T.Color(0x6D4C41), f); });
      o.xt.forEach(function (x, k) { var a = tg * (o.toc === 1 ? 1.8 : 0.4) + k * 1.3; x.position.set(XP + Math.cos(a) * 1.0, 1.35 + Math.sin(a * 1.4 + k) * 0.5, o.z + Math.sin(a) * 0.6); x.rotation.y = a; });
    });
  }
  capNhat(0);
  return {
    ten: 'Cùng aw, hai cách làm', camera: { pos: [3.6, 9.8, 14.4], target: [0, 1.5, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'giaihap', ten: 'Cách 1: thêm chất giữ ẩm (giải hấp)', obj: gGH, neo: [-5.3, 2.2, ZG], tach: [-1.4, 0.8, 0], chucNang: 'Sản phẩm đi theo nhánh giải hấp.' },
      { so: 2, id: 'happhu', ten: 'Cách 2: sấy rồi hút ẩm lại (hấp phụ)', obj: gHP, neo: [-5.4, 1.0, ZH + 1.0], tach: [-1.4, 0, 1.0], chucNang: 'Sản phẩm đi theo nhánh hấp phụ.' },
      { so: 3, id: 'spgh', ten: 'Sản phẩm giải hấp: nhiều ẩm hơn', obj: gPG, neo: [XP + 1.3, 2.25, ZG], tach: [1.6, 0.6, 0], chucNang: 'Cùng aw nhưng chứa nhiều nước hơn.' },
      { so: 4, id: 'sphp', ten: 'Sản phẩm hấp phụ: ít ẩm hơn', obj: gPH, neo: [XP + 1.3, 0.8, ZH + 0.9], tach: [1.6, 0, 1.0], chucNang: 'Cùng aw mà ít nước hơn.' },
      { so: 5, id: 'lipid', ten: 'Oxy hóa lipid', obj: gBeo, neo: [XP - 0.9, 2.0, ZH + 0.9], tach: [0, 1.4, 0], chucNang: 'Bên giải hấp nhanh hơn 3–6 lần theo báo cáo.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Nước'], ['#FFEB3B', 'Chất xúc tác']],
    buoc: [
      { ten: 'Hai cách làm cùng đạt một aw', pha: [], bp: 'giaihap' },
      { ten: 'Sản phẩm theo giải hấp chứa nhiều ẩm hơn', pha: [], bp: 'spgh' },
      { ten: 'Oxy hóa lipid ở đó nhanh hơn, nên phải ghi rõ nhánh', pha: [], bp: 'lipid' },
    ],
  };
};
