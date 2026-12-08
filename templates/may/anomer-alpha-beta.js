/* Mô hình: α VÀ β KHÁC HƯỚNG OH Ở CARBON ANOMER – bài D011, Cảnh 4.2. NGUỒN BÀI (LibreTexts; OpenStax): OH ở C1 hướng xuống là α, hướng lên là β; hai dạng chuyển qua lại vì vòng mở rồi đóng (mutarotation). Vòng vẽ phẳng kiểu Haworth, chỉ vẽ OH ở C1 và nhóm CH2OH để định hướng; các OH khác lược bỏ. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['anomer-alpha-beta'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mC = can(0x546E7A), mO = can(0xE53935), mH = can(0xF5F5F5), mLK = can(0xB0BEC5), mSang = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.55 });
  var i, k;
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v, m2) { if (v + m2 === cu) return; cu = v + m2; c.clearRect(0, 0, 768, 128); c.fillStyle = m2 || mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; s.userData.viet(t); return s; }
  function cau(g, p, r, m) { var s = U.sphere(r, m, p); g.add(s); return s; }
  function noi(g, a, b, r) { g.add(U.tube(a, b, r || 0.07, mLK)); }
  /* nhóm OH treo bên trái (-1) hoặc phải (+1) */
  function oh(g, x, y, z, ben) { var n = new T.Group(); n.position.set(x, y, z); noi(n, [0, 0, 0], [ben * 0.75, 0, 0]); cau(n, [ben * 0.82, 0, 0], 0.23, mO); cau(n, [ben * 1.12, 0.13, 0], 0.13, mH); g.add(n); return n; }
  function hy(g, x, y, z, ben) { noi(g, [x, y, z], [x + ben * 0.55, y, z], 0.05); cau(g, [x + ben * 0.62, y, z], 0.13, mH); }
  /* mạch Fischer: ds = mảng từ C1 xuống: 'cho' | 'ch2oh' | 'ceto' | +1 | -1 */
  function fischer(g, x, yTop, ds, dy, goc) {
    var cs = [], ohs = [];
    for (var q = 0; q < ds.length; q++) {
      var y = yTop - q * dy, d = ds[q], nhomC = goc || g;
      cs.push(cau(g, [x, y, 0], 0.27, mC));
      if (q) noi(g, [x, y + dy, 0], [x, y, 0], 0.09);
      if (d === 'cho') { noi(g, [x, y, 0], [x, y + 0.7, 0]); noi(g, [x + 0.1, y, 0], [x + 0.1, y + 0.7, 0], 0.05); cau(g, [x + 0.05, y + 0.78, 0], 0.23, mO); hy(g, x, y, 0, -1); ohs.push(null); }
      else if (d === 'ch2oh') { hy(g, x, y, 0, -1); ohs.push(oh(g, x, y, 0, 1)); }
      else if (d === 'ceto') { noi(g, [x, y + 0.08, 0], [x + 0.75, y + 0.08, 0], 0.06); noi(g, [x, y - 0.08, 0], [x + 0.75, y - 0.08, 0], 0.06); cau(g, [x + 0.85, y, 0], 0.23, mO); ohs.push(null); }
      else { hy(g, x, y, 0, -d); ohs.push(oh(g, x, y, 0, d)); }
    }
    return { c: cs, oh: ohs };
  }
  var gVong = new T.Group(), gC1 = new T.Group(), gOH = new T.Group(), gCH2 = new T.Group(), gTen = new T.Group(), tt = new T.Group();
  var Y = 3.2, P = [[2.4, 0, 0], [1.3, 0, 1.4], [-1.2, 0, 1.4], [-2.4, 0, 0], [-1.2, 0, -1.4], [1.3, 0, -1.4]].map(function (p) { return [p[0], Y, p[2]]; });
  /* P[0] = C1, P[5] = O, P[4] = C5 */
  var nut = P.map(function (p, q) { return cau(gVong, p, q === 5 ? 0.36 : 0.32, q === 5 ? mO : mC); });
  for (i = 0; i < 6; i++) if (i !== 5 && i !== 0) noi(gVong, P[i], P[(i + 1) % 6], 0.1);
  noi(gVong, P[0], P[1], 0.1); noi(gVong, P[4], P[5], 0.1);
  var cauMo = new T.Group(); gVong.add(cauMo); noi(cauMo, P[5], P[0], 0.1);
  noi(gCH2, P[4], [P[4][0], Y + 1.1, P[4][2]]); cau(gCH2, [P[4][0], Y + 1.2, P[4][2]], 0.26, mC); noi(gCH2, [P[4][0], Y + 1.2, P[4][2]], [P[4][0] - 0.7, Y + 1.5, P[4][2]]); cau(gCH2, [P[4][0] - 0.78, Y + 1.55, P[4][2]], 0.22, mO);
  var v = new T.Mesh(new T.TorusGeometry(0.55, 0.055, 8, 40), mSang); v.position.set(2.4, Y, 0); v.rotation.x = Math.PI / 2; gC1.add(v);
  var tay = new T.Group(); tay.position.set(2.4, Y, 0); gOH.add(tay); noi(tay, [0, 0, 0], [0, 1.25, 0]); cau(tay, [0, 1.35, 0], 0.27, mO); cau(tay, [0.28, 1.55, 0], 0.15, mH);
  var ten = nhan('', 5.0, '#FFE082'); ten.position.set(0, Y + 3.0, 0); gTen.add(ten);
  tt.add(U.box(10.5, 0.08, 5, can(0x1E262E), [0, 0.6, 0]));
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function capNhat(tg) {
    var u = (tg % 12) / 12;
    var mo1 = sm((u - 0.3) / 0.08) * (1 - sm((u - 0.5) / 0.08)), mo2 = sm((u - 0.8) / 0.08) * (1 - sm((u - 0.97) / 0.03));
    var beta = sm((u - 0.38) / 0.12) * (1 - sm((u - 0.86) / 0.1)), mohl = Math.max(mo1, mo2);
    tay.rotation.z = Math.PI * (1 - beta); cauMo.visible = mohl < 0.5;
    ten.userData.viet(mohl > 0.5 ? 'vòng mở: mạch thẳng' : beta > 0.5 ? 'β: OH ở C1 hướng lên' : 'α: OH ở C1 hướng xuống', mohl > 0.5 ? '#FF8A80' : '#FFE082');
    v.scale.setScalar(1 + 0.12 * Math.sin(tg * 3));
  }
  capNhat(0);
  return {
    ten: 'Anomer α và β', camera: { pos: [3.4, 6.8, 13.0], target: [0.2, 3.5, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'vong', ten: 'Vòng đường', obj: gVong, neo: [-2.6, 3.4, 0.6], tach: [-1.4, 0, 0], chucNang: 'Có thể mở rồi đóng lại.' },
      { so: 2, id: 'c1', ten: 'Carbon anomer C1', obj: gC1, neo: [2.9, 3.0, 0.6], tach: [1.6, 0, 0], chucNang: 'Vốn là carbon carbonyl ở mạch hở.' },
      { so: 3, id: 'oh1', ten: 'OH ở C1', obj: gOH, neo: [2.8, 2.0, 0.3], tach: [1.0, -0.8, 0.8], chucNang: 'Xuống là α, lên là β.' },
      { so: 4, id: 'ch2oh', ten: 'Nhóm CH2OH để định hướng', obj: gCH2, neo: [-1.9, 4.7, -1.2], tach: [-1.0, 1.0, -0.8], chucNang: 'Mốc để biết phía trên của vòng.' },
      { so: 5, id: 'dang', ten: 'Dạng hiện tại', obj: gTen, neo: [2.6, 6.2, 0], tach: [0, 1.0, 0], chucNang: 'Hai dạng liên tục chuyển qua lại: mutarotation.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Carbon anomer'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'C1 trở thành carbon anomer', pha: [], bp: 'c1' },
      { ten: 'α: OH hướng xuống; β: OH hướng lên', pha: [], bp: 'oh1' },
      { ten: 'Vòng mở rồi đóng nên hai dạng chuyển qua lại', pha: [], bp: 'vong' },
    ],
  };
};
