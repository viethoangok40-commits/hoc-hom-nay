/* Mô hình: EPIMER – CHỈ KHÁC Ở MỘT TÂM BẤT ĐỐI – bài D011, Cảnh 3.2. NGUỒN BÀI (LibreTexts): glucose và galactose là aldohexose giống nhau trừ ở C4. Thanh trượt lật nhóm OH ở C4 chỉ để so hai cấu trúc; phản ứng thật không đơn giản là xoay nhóm này. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['epimer-c4'] = function (T, ctx) {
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
  var gMach = new T.Group(), gOH = new T.Group(), gVong = new T.Group(), gTen = new T.Group(), tt = new T.Group();
  fischer(gMach, 0, 6.6, ['cho', 1, -1], 0.98);
  var duoi = new T.Group(); gMach.add(duoi);
  var y4 = 6.6 - 3 * 0.98; cau(gMach, [0, y4, 0], 0.3, mC); noi(gMach, [0, y4 + 0.98, 0], [0, y4, 0], 0.09); noi(gMach, [0, y4, 0], [0, y4 - 0.98, 0], 0.09);
  fischer(duoi, 0, y4 - 0.98, [1, 'ch2oh'], 0.98);
  var xoay = new T.Group(); xoay.position.set(0, y4, 0); gOH.add(xoay); oh(xoay, 0, 0, 0, 1); var h4 = new T.Group(); xoay.add(h4); hy(h4, 0, 0, 0, -1);
  var v = new T.Mesh(new T.TorusGeometry(1.35, 0.06, 10, 56), mSang); v.rotation.x = Math.PI / 2; v.position.set(0, y4, 0); gVong.add(v);
  var ten = nhan('', 4.4, '#FFE082'); ten.position.set(3.9, y4, 0); gTen.add(ten);
  tt.add(U.box(10, 0.08, 4.4, can(0x1E262E), [1.0, 0.25, 0]));
  function capNhat(tg, e, val) { var f = (val ? val.lat : 0) / 100; xoay.rotation.y = f * Math.PI; v.scale.setScalar(1 + 0.04 * Math.sin(tg * 3)); ten.userData.viet(f < 0.05 ? 'D-glucose' : f > 0.95 ? 'D-galactose' : 'đang đổi hướng', '#FFE082'); }
  capNhat(0, 0, { lat: 0 });
  return {
    ten: 'Epimer ở C4', camera: { pos: [2.4, 5.8, 14.6], target: [0.8, 3.8, 0] }, khoangCachMax: 24,
    dieuKhien: [{ id: 'lat', nhan: 'Hướng OH ở C4', min: 0, max: 100, buoc: 5, mac: 0, don: '', chu: function (v) { return v < 5 ? 'phải' : v > 95 ? 'trái' : 'đang đổi'; } }],
    boPhan: [
      { so: 1, id: 'mach', ten: 'Phần giống nhau', obj: gMach, neo: [-1.2, 5.6, 0.3], tach: [-1.6, 0, 0], chucNang: 'C1, C2, C3, C5, C6 như nhau.' },
      { so: 2, id: 'oh4', ten: 'Nhóm OH ở C4', obj: gOH, neo: [1.1, 3.9, 0.3], tach: [0, 0, 2.2], chucNang: 'Hướng của nhóm này đổi thì thành đường khác tên.' },
      { so: 3, id: 'vong', ten: 'Tâm bất đối C4', obj: gVong, neo: [-1.4, 3.6, 0.6], tach: [0, -1.0, 0], chucNang: 'Chỉ một tâm khác nhau: cặp epimer.' },
      { so: 4, id: 'ten', ten: 'Tên đường', obj: gTen, neo: [3.9, 4.2, 0.2], tach: [1.4, 0, 0], chucNang: 'Glucose hoặc galactose.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'C4'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Epimer chỉ khác nhau ở một tâm bất đối', pha: [], bp: 'vong' },
      { ten: 'Glucose và galactose chỉ khác ở C4', pha: [], bp: 'oh4' },
      { ten: 'Đổi hướng một nhóm OH là thành đường khác', pha: [], bp: 'ten' },
    ],
  };
};
