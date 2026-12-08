/* Mô hình: D HAY L DO OH Ở TÂM BẤT ĐỐI XA NHÓM CARBONYL NHẤT – bài D011, Cảnh 3.3. NGUỒN BÀI (LibreTexts): OH ở tâm đó sang phải là D, sang trái là L; glucose D vì OH ở C5 sang phải; D/L không dự đoán chiều quay ánh sáng phân cực. L-glucose vẽ là ảnh gương toàn bộ của D-glucose (kiến thức nền). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['duong-d-hay-l'] = function (T, ctx) {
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
  var gD = new T.Group(), gL = new T.Group(), gGuong = new T.Group(), gC5 = new T.Group(), tt = new T.Group();
  fischer(gD, -3.0, 6.4, ['cho', 1, -1, 1, 1, 'ch2oh'], 0.95); fischer(gL, 3.0, 6.4, ['cho', -1, 1, -1, -1, 'ch2oh'], 0.95);
  gGuong.add(U.box(0.05, 6.4, 2.4, mo(0xB3E5FC, 0.22), [0, 3.9, 0]));
  var y5 = 6.4 - 4 * 0.95, v1 = new T.Mesh(new T.TorusGeometry(0.62, 0.06, 8, 40), mSang), v2 = v1.clone(); v1.position.set(-2.2, y5, 0.1); v2.position.set(2.2, y5, 0.1); gC5.add(v1); gC5.add(v2);
  var s1 = nhan('D: OH sang phải', 4.0, '#A5D6A7'); s1.position.set(-3.0, 0.75, 0.4); gD.add(s1); var s2 = nhan('L: OH sang trái', 4.0, '#FF8A80'); s2.position.set(3.0, 0.75, 0.4); gL.add(s2);
  tt.add(U.box(12, 0.08, 3.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg) { v1.scale.setScalar(1 + 0.14 * Math.sin(tg * 3)); v2.scale.copy(v1.scale); }
  capNhat(0);
  return {
    ten: 'Đường D và đường L', camera: { pos: [0.8, 4.8, 15.4], target: [0, 3.8, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'd', ten: 'D-glucose', obj: gD, neo: [-4.1, 5.4, 0.3], tach: [-1.6, 0, 0], chucNang: 'OH ở C5 sang phải.' },
      { so: 2, id: 'l', ten: 'L-glucose (ảnh gương)', obj: gL, neo: [4.1, 5.4, 0.3], tach: [1.6, 0, 0], chucNang: 'OH ở tâm bất đối xa nhất sang trái.' },
      { so: 3, id: 'guong', ten: 'Mặt gương', obj: gGuong, neo: [0, 6.9, 0.3], tach: [0, 1.2, 0], chucNang: 'Hai dạng đối xứng qua gương.' },
      { so: 4, id: 'c5', ten: 'Tâm bất đối xa nhất (C5)', obj: gC5, neo: [-1.5, 2.6, 0.3], tach: [0, 0, 1.8], chucNang: 'Quyết định chữ D hay L, không cho biết chiều quay ánh sáng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'C5'], ['#E53935', 'Oxy']],
    buoc: [
      { ten: 'Nhìn tâm bất đối xa nhóm carbonyl nhất', pha: [], bp: 'c5' },
      { ten: 'OH sang phải là D, sang trái là L', pha: [], bp: 'd' },
      { ten: 'D hay L không cho biết chiều quay ánh sáng phân cực', pha: [], bp: 'l' },
    ],
  };
};
