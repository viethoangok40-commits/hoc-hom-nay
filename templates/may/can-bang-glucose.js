/* Mô hình: CÂN BẰNG CỦA GLUCOSE TRONG NƯỚC – bài D011, Cảnh 4.3. NGUỒN BÀI (LibreTexts): khoảng 36% α, 64% β, dưới 0,02% mạch hở. Cách vẽ: 100 hạt trong bể, 36 hạt α và 64 hạt β; các hạt đổi dạng qua lại nhưng tỉ lệ giữ nguyên; mạch hở quá hiếm nên chỉ lóe một chấm trong lúc chuyển. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['can-bang-glucose'] = function (T, ctx) {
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
  var gA = new T.Group(), gB = new T.Group(), gMo = new T.Group(), gCot = new T.Group(), gBe = new T.Group(), tt = new T.Group();
  gBe.add(U.box(7.6, 4.2, 3.4, mo(0x4FC3F7, 0.07), [-1.6, 2.8, 0])); gBe.add(U.box(7.8, 0.14, 3.6, can(0x546E7A), [-1.6, 0.65, 0]));
  var mA = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.35 }), mB = can(0xFFA726, { emissive: 0xE65100, emissiveIntensity: 0.35 });
  var hat = []; for (k = 0; k < 100; k++) { var t = new T.Mesh(new T.CylinderGeometry(0.19, 0.19, 0.1, 6), k < 36 ? mA : mB); (k < 36 ? gA : gB).add(t); hat.push(t); }
  var mo1 = cau(gMo, [0, 0, 0], 0.2, mSang);
  function cot(x, h, mat, chu) { gCot.add(U.box(0.75, h, 0.75, mat, [x, 0.7 + h / 2, 0])); var s = nhan(chu, 2.2); s.position.set(x, 1.15 + h, 0.3); gCot.add(s); }
  cot(3.7, 3.6 * 0.36, mA, 'α 36%'); cot(4.9, 3.6 * 0.64, mB, 'β 64%'); cot(6.1, 0.03, mSang, '< 0,02%');
  tt.add(U.box(13.5, 0.08, 4.6, can(0x1E262E), [0.5, 0.45, 0]));
  function capNhat(tg) {
    var doi = Math.floor(tg / 1.2), pha = (tg / 1.2) % 1, ia = (doi * 7) % 36, ib = 36 + (doi * 11) % 64;
    hat.forEach(function (t, k) { var u = Math.abs(((k * 0.618034 + tg * 0.025 * (1 + (k % 3) * 0.4)) % 2) - 1), v = Math.abs(((k * 0.754877 + tg * 0.03) % 2) - 1), w = Math.abs(((k * 0.569 + tg * 0.018) % 2) - 1); t.position.set(-5.1 + u * 7.0, 0.95 + v * 3.7, -1.45 + w * 2.9); t.rotation.set(tg + k, k, 0); t.material = k < 36 ? mA : mB; });
    if (pha < 0.5) { hat[ia].material = mB; hat[ib].material = mA; }
    mo1.visible = pha < 0.12; mo1.position.copy(hat[ia].position);
  }
  capNhat(0);
  return {
    ten: 'Glucose ở cân bằng', camera: { pos: [1.8, 6.0, 15.2], target: [0.4, 2.6, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'alpha', ten: 'Dạng α (36 hạt)', obj: gA, neo: [-5.2, 4.2, 1.4], tach: [-1.8, 0, 0], chucNang: 'Khoảng 36% ở cân bằng.' },
      { so: 2, id: 'beta', ten: 'Dạng β (64 hạt)', obj: gB, neo: [1.6, 4.4, 1.4], tach: [0, 1.6, 0], chucNang: 'Khoảng 64% ở cân bằng.' },
      { so: 3, id: 'mach', ten: 'Mạch hở thoáng qua', obj: gMo, neo: [-1.6, 2.6, 1.6], tach: [0, 0, 2.4], chucNang: 'Dưới 0,02% nên rất hiếm.' },
      { so: 4, id: 'cot', ten: 'Tỉ lệ ở cân bằng', obj: gCot, neo: [6.2, 3.2, 0.3], tach: [1.5, 0, 0], chucNang: 'Hai dạng vòng chiếm gần hết.' },
      { so: 5, id: 'be', ten: 'Dung dịch nước', obj: gBe, neo: [-5.4, 1.2, 1.7], tach: [0, -1.0, 0], chucNang: 'Nơi glucose đổi dạng liên tục.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'α'], ['#FFA726', 'β']],
    buoc: [
      { ten: 'Khoảng 36% là α', pha: [], bp: 'alpha' },
      { ten: 'Khoảng 64% là β', pha: [], bp: 'beta' },
      { ten: 'Mạch hở dưới 0,02% dù sách hay vẽ', pha: [], bp: 'mach' },
    ],
  };
};
