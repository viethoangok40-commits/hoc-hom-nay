/* Mô hình: MAILLARD CÓ ĐỈNH VÌ HAI LỰC NGƯỢC NHAU – bài D010, Cảnh 2.2.
   NGUỒN BÀI: lực tăng: nước làm môi trường để đường khử và nhóm amin di chuyển gặp nhau; lực giảm: aw cao thì chất phản ứng bị pha loãng, và phản ứng tạo ra nước nên nước nhiều ức chế sản phẩm
   (Labuza 1971). Tổng hai lực là đường có đỉnh.
   Cách vẽ của album (không phải số đo): hộp phản ứng chứa hai loại phân tử; thanh aw đổi lượng nước, độ linh động và thể tích pha loãng; hai cột lực và cột tổng (tích hai lực, chỉ để ra dạng có đỉnh). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['maillard-hai-luc'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mD = can(0xFFB300, { emissive: 0xE65100, emissiveIntensity: 0.35 }), mA = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.35 }), mNau = can(0x6D4C41, { emissive: 0x3E2723, emissiveIntensity: 0.4 }), mH = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.4 });
  var i, k, X = -2.8;
  var gHop = new T.Group(), gDuong = new T.Group(), gAmin = new T.Group(), gNuoc = new T.Group(), gNau = new T.Group(), gL1 = new T.Group(), gL2 = new T.Group(), gTong = new T.Group(), tt = new T.Group();
  gHop.add(U.box(6.4, 0.14, 3.4, can(0x546E7A), [X, 0.65, 0])); gHop.add(U.box(6.4, 4.0, 0.06, mo(0xCFE8F5, 0.08), [X, 2.7, -1.7])); gHop.add(U.box(0.07, 4.0, 3.4, mo(0xCFE8F5, 0.2), [X - 3.2, 2.7, 0])); gHop.add(U.box(0.07, 4.0, 3.4, mo(0xCFE8F5, 0.2), [X + 3.2, 2.7, 0]));
  var duong = [], amin = [], nuoc = [], nau = [];
  for (k = 0; k < 11; k++) { var s = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.2, 6), mD); gDuong.add(s); duong.push(s); var a = new T.Mesh(new T.OctahedronGeometry(0.26), mA); gAmin.add(a); amin.push(a); }
  for (k = 0; k < 90; k++) { var h = U.sphere(0.085, mH, [0, 0, 0]); gNuoc.add(h); nuoc.push(h); }
  for (k = 0; k < 12; k++) { var g = new T.Group(); g.add(U.sphere(0.24, mNau, [0, 0, 0])); g.add(U.sphere(0.18, mNau, [0.3, 0.12, 0])); gNau.add(g); nau.push(g); }
  function cot(g, x, mau, ten) { var o = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 3.6, 24, 1, true), mo(0xFFFFFF, 0.13)); o.position.set(x, 2.5, 0); g.add(o); var m = new T.Mesh(new T.CylinderGeometry(0.23, 0.23, 3.6, 24), can(mau, { emissive: mau, emissiveIntensity: 0.5 })); m.geometry.translate(0, 1.8, 0); m.position.set(x, 0.7, 0); g.add(m); var cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = '#ECEFF1'; c.font = 'bold 64px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, ten, 256, 66); var sp = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); sp.scale.set(1.9, 0.48, 1); sp.position.set(x, 0.2, 0.9); g.add(sp); return m; }
  var c1 = cot(gL1, 2.2, 0x29B6F6, 'gặp nhau'), c2 = cot(gL2, 3.8, 0xEF5350, 'bị cản'), c3 = cot(gTong, 5.6, 0xFFA726, 'tốc độ');
  tt.add(U.box(13.5, 0.08, 5, can(0x1E262E), [0.2, 0.4, 0]));
  var st = { t: null, s: 0, n: 0 };
  function capNhat(tg, e, val) {
    var aw = (val ? val.aw : 50) / 100;
    var tang = 1 / (1 + Math.exp(-(aw - 0.4) * 11)), can_ = 1 / (1 + Math.exp(-(aw - 0.75) * 11)), toc = Math.min(1, tang * (1 - can_) * 1.45);
    var dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.s += dt * (0.1 + 1.6 * tang); st.n += dt * toc;
    var cao = 1.2 + 2.6 * aw, rong = 0.55 + 0.45 * aw;
    [[duong, 0], [amin, 5]].forEach(function (c) { c[0].forEach(function (m, k) { var q = k + c[1], u = Math.abs(((q * 0.618034 + st.s * 0.13 * (1 + (q % 3) * 0.3)) % 2) - 1), v = Math.abs(((q * 0.754877 + st.s * 0.17) % 2) - 1), w = Math.abs(((q * 0.569 + st.s * 0.09) % 2) - 1); m.position.set(X - 3.0 * rong + u * 6.0 * rong, 0.95 + v * cao, -1.45 + w * 2.9); m.rotation.set(tg * 0.5 + q, q, 0); }); });
    var so = Math.round(90 * aw); nuoc.forEach(function (h, k) { h.visible = k < so; h.position.set(X - 3.0 + ((k * 0.381966) % 1) * 6.0 + Math.sin(tg * 1.4 + k) * 0.1, 0.85 + ((k * 0.754877) % 1) * cao, -1.5 + ((k * 0.569) % 1) * 3.0); });
    var sn = Math.round(12 * toc); nau.forEach(function (g, k) { var v = (st.n * 0.3 + k / 12) % 1; g.visible = k < sn; g.position.set(X - 2.6 + ((k * 0.618) % 1) * 5.2, 0.95 + (1 - v) * 1.2, -1.1 + ((k * 0.381) % 1) * 2.2); g.rotation.y = tg + k; });
    c1.scale.y = Math.max(0.02, tang); c2.scale.y = Math.max(0.02, can_); c3.scale.y = Math.max(0.02, toc);
  }
  capNhat(0, 0, { aw: 50 });
  return {
    ten: 'Maillard: hai lực ngược nhau', camera: { pos: [1.4, 6.4, 14.4], target: [0.3, 2.5, 0] }, khoangCachMax: 22,
    dieuKhien: [{ id: 'aw', nhan: 'aw', min: 5, max: 98, buoc: 1, mac: 50, don: '', chu: function (v) { return (v / 100).toFixed(2).replace('.', ','); } }],
    boPhan: [
      { so: 1, id: 'hop', ten: 'Môi trường phản ứng', obj: gHop, neo: [X - 3.2, 4.4, 0.8], tach: [-1.4, 0.6, 0], chucNang: 'Nơi các chất phản ứng nằm.' },
      { so: 2, id: 'duong', ten: 'Đường khử', obj: gDuong, neo: [X - 1.6, 1.8, 1.4], tach: [0, 0, 2.6], chucNang: 'Một trong hai chất phản ứng.' },
      { so: 3, id: 'amin', ten: 'Nhóm amin', obj: gAmin, neo: [X + 1.6, 2.4, 1.4], tach: [0, 1.6, 2.0], chucNang: 'Chất phản ứng còn lại.' },
      { so: 4, id: 'nuoc', ten: 'Nước', obj: gNuoc, neo: [X + 2.4, 3.6, 1.0], tach: [0, 2.4, 0], chucNang: 'Vừa là môi trường, vừa pha loãng và ức chế.' },
      { so: 5, id: 'nau', ten: 'Sản phẩm màu nâu', obj: gNau, neo: [X - 0.4, 1.0, 1.6], tach: [0, -0.4, 3.4], chucNang: 'Phản ứng cũng tạo ra nước.' },
      { so: 6, id: 'lucgap', ten: 'Lực tăng: dễ gặp nhau', obj: gL1, neo: [2.2, 4.4, 0.3], tach: [0, 1.4, 0], chucNang: 'Thắng ở vùng aw thấp.' },
      { so: 7, id: 'luccan', ten: 'Lực giảm: pha loãng, ức chế', obj: gL2, neo: [3.8, 3.6, 0.4], tach: [0.5, 1.6, 0], chucNang: 'Mạnh ở aw cao.' },
      { so: 8, id: 'tong', ten: 'Tốc độ nâu hóa', obj: gTong, neo: [5.9, 2.4, 0.3], tach: [1.5, 0, 0], chucNang: 'Tổng hai lực cho đường có đỉnh.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFB300', 'Đường khử'], ['#66BB6A', 'Nhóm amin']],
    buoc: [
      { ten: 'Nước nhiều hơn giúp chất phản ứng gặp nhau', pha: [], bp: 'lucgap' },
      { ten: 'aw cao thì pha loãng và nước ức chế sản phẩm', pha: [], bp: 'luccan' },
      { ten: 'Hai lực cộng lại cho tốc độ có đỉnh', pha: [], bp: 'tong' },
    ],
  };
};
