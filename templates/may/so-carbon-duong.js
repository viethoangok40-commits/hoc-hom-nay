/* Mô hình: TÊN ĐƯỜNG ĐƠN THEO SỐ CARBON – bài D011, Cảnh 2.1. NGUỒN BÀI (OpenStax Biology 2e): đường đơn thường 3–7 carbon; 3 triose, 5 pentose, 6 hexose; glucose, galactose, fructose là hexose. Tên 4 và 7 carbon (tetrose, heptose) là kiến thức nền. Mạch vẽ thẳng kiểu aldose, chỉ để đếm carbon, không biểu diễn cấu hình. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['so-carbon-duong'] = function (T, ctx) {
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
  var gMach = new T.Group(), gDau = new T.Group(), gSo = new T.Group(), gTen = new T.Group(), tt = new T.Group();
  var cac = [];
  for (k = 3; k <= 7; k++) { var g = new T.Group(), ds = ['cho']; for (i = 1; i < k - 1; i++) ds.push(i % 2 ? 1 : -1); ds.push('ch2oh'); fischer(g, 0, 6.6, ds, 0.9); gMach.add(g); cac.push(g); }
  var TEN = ['triose', 'tetrose', 'pentose', 'hexose', 'heptose'];
  var so = []; for (i = 0; i < 7; i++) { var s = nhan('C' + (i + 1), 2.0, '#B3E5FC'); s.position.set(-2.1, 6.6 - i * 0.9, 0); gSo.add(s); so.push(s); }
  var ten = nhan('', 5.0, '#FFE082'); ten.position.set(3.6, 4.2, 0); gTen.add(ten);
  gDau.add(U.box(1.7, 0.06, 0.4, mSang, [0.1, 7.75, 0]));
  tt.add(U.box(10, 0.08, 4, can(0x1E262E), [0.8, 0.4, 0]));
  function capNhat(tg, e, val) { var n = val ? Math.round(val.n) : 6; cac.forEach(function (g, q) { g.visible = q === n - 3; g.rotation.y = Math.sin(tg * 0.6) * 0.5; }); so.forEach(function (s, q) { s.visible = q < n; }); ten.userData.viet(n + ' carbon: ' + TEN[n - 3]); }
  capNhat(0, 0, { n: 6 });
  return {
    ten: 'Số carbon và tên đường', camera: { pos: [1.6, 4.8, 15.4], target: [0.5, 4.0, 0] }, khoangCachMax: 24,
    dieuKhien: [{ id: 'n', nhan: 'Số carbon', min: 3, max: 7, buoc: 1, mac: 6, don: '' }],
    boPhan: [
      { so: 1, id: 'mach', ten: 'Mạch carbon', obj: gMach, neo: [0.9, 5.7, 0.4], tach: [1.6, 0, 0], chucNang: 'Đường đơn thường có từ 3 đến 7 carbon.' },
      { so: 2, id: 'dau', ten: 'Đầu mạch', obj: gDau, neo: [0.2, 7.8, 0.2], tach: [0, 1.0, 0], chucNang: 'Đếm carbon bắt đầu từ đây.' },
      { so: 3, id: 'dem', ten: 'Số thứ tự carbon', obj: gSo, neo: [-2.4, 6.0, 0.2], tach: [-1.4, 0, 0], chucNang: 'Kéo thanh để đổi số carbon.' },
      { so: 4, id: 'ten', ten: 'Tên theo số carbon', obj: gTen, neo: [3.6, 4.8, 0.2], tach: [1.4, 0.4, 0], chucNang: 'Glucose, galactose, fructose là hexose.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#546E7A', 'Carbon'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Đường đơn thường có 3 đến 7 carbon', pha: [], bp: 'mach' },
      { ten: 'Tên theo số carbon: triose, pentose, hexose', pha: [], bp: 'ten' },
      { ten: 'Glucose, galactose, fructose đều là hexose', pha: [], bp: 'dem' },
    ],
  };
};
