/* Mô hình: HỒ HÓA XẢY RA TRONG MỘT KHOẢNG – bài D014, Cảnh 3.2. NGUỒN BÀI (Ratnayake và Jackson, tinh bột ngô nước dư): hạt nguyên đến 50 °C; hạt lớn trương trước và bắt đầu vỡ khoảng 55–60 °C; hạt nhỏ chỉ bắt đầu vỡ muộn hơn. Mốc vỡ của hạt nhỏ vẽ ở 65 °C là cách vẽ (bài không ghi đủ số). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['hat-lon-hat-nho-vo'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mL = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.25 }), mP = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.25 }), mNh = can(0xFFA726, { emissive: 0xE65100, emissiveIntensity: 0.35 }), mLK = can(0xB0BEC5), mSang = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.65 });
  var i, k;
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v, m2) { if (v + m2 === cu) return; cu = v + m2; c.clearRect(0, 0, 768, 128); c.fillStyle = m2 || mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; s.userData.viet(t); return s; }
  /* một gốc glucose vẽ thành đĩa sáu cạnh */
  function goc(g, p, mat, r) { var t = new T.Mesh(new T.CylinderGeometry(r || 0.27, r || 0.27, 0.16, 6), mat); t.rotation.x = Math.PI / 2; t.position.set(p[0], p[1], p[2]); g.add(t); return t; }
  function lk(g, a, b, mat, r) { var t = U.tube(a, b, r || 0.07, mat || mLK); g.add(t); return t; }
  function chuoi(g, ds, mat, r) { var ra = []; for (var q = 0; q < ds.length; q++) { ra.push(goc(g, ds[q], mat, r)); if (q) lk(g, ds[q - 1], ds[q]); } return ra; }
  /* điểm trên xoắn: 6 gốc mỗi vòng, trục ngang x */
  function xoan(q, x0, y, R, buoc) { var a = q * Math.PI / 3; return [x0 + q * buoc / 6, y + Math.sin(a) * R, Math.cos(a) * R]; }
  var gL = new T.Group(), gN = new T.Group(), gV = new T.Group(), gNK = new T.Group(), tt = new T.Group();
  function hat(g, p, r, nguong) { var m = can(0xFFE0B2, { transparent: true, opacity: 0.85 }); var s = U.sphere(r, m, p); g.add(s); var manh = []; for (var q = 0; q < 9; q++) { var d = U.sphere(r * 0.22, can(0xFFB74D), p); gV.add(d); manh.push(d); } return { s: s, m: m, p: p, r: r, ng: nguong, manh: manh }; }
  var ds = []; [[-3.8, 3.6, 0], [-1.7, 2.2, 0.5], [-2.0, 4.8, -0.4]].forEach(function (p, q) { ds.push(hat(gL, p, 0.8, 55 + q * 2.5)); });
  [[0.7, 4.6, 0], [1.9, 3.2, 0.4], [0.5, 2.2, -0.3], [2.4, 4.9, 0], [1.2, 1.4, 0.2]].forEach(function (p, q) { ds.push(hat(gN, p, 0.4, 65 + q * 1.5)); });
  var s = nhan('', 4.4, '#FFE082'); s.position.set(4.9, 5.4, 0); gNK.add(s);
  var ong = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 3.6, 20, 1, true), mo(0xFFFFFF, 0.2)); ong.position.set(4.9, 3.0, 0); gNK.add(ong); var cot = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 1, 14), can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 })); cot.geometry.translate(0, 0.5, 0); cot.position.set(4.9, 1.25, 0); gNK.add(cot);
  tt.add(U.box(14, 0.08, 4.8, can(0x1E262E), [0, 0.4, 0]));
  function capNhat(tg, e, val) {
    var C = val ? val.t : 40;
    ds.forEach(function (o, q) { var tr = sm((C - (o.ng - 6)) / 6), vo = sm((C - o.ng) / 8); var sc = 1 + 0.45 * tr; o.s.scale.setScalar(sc * (1 - 0.65 * vo)); o.m.opacity = 0.85 - 0.4 * tr; o.manh.forEach(function (d, k) { var a = k * 2.399963, y = 1 - 2 * (k + 0.5) / 9, rr = Math.sqrt(1 - y * y), R = o.r * (0.5 + 1.2 * vo); d.visible = vo > 0.05; d.position.set(o.p[0] + Math.cos(a) * rr * R, o.p[1] + y * R + Math.sin(tg * 2 + k) * 0.04, o.p[2] + Math.sin(a) * rr * R); }); });
    cot.scale.y = 0.2 + 3.1 * (C - 30) / 50; s.userData.viet(Math.round(C) + ' °C', '#FFE082');
  }
  capNhat(0, 0, { t: 40 });
  return {
    ten: 'Một khoảng nhiệt độ', camera: { pos: [2.4, 5.6, 16.2], target: [1.5, 3.1, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 't', nhan: 'Nhiệt độ nước', min: 30, max: 80, buoc: 1, mac: 40, don: ' °C' }],
    boPhan: [
      { so: 1, id: 'hatlon', ten: 'Hạt lớn', obj: gL, neo: [-4.8, 3.9, 0.3], tach: [-1.8, 0, 0], chucNang: 'Trương trước, bắt đầu vỡ khoảng 55–60 °C.' },
      { so: 2, id: 'hatnho', ten: 'Hạt nhỏ', obj: gN, neo: [1.9, 3.7, 0.6], tach: [1.0, 1.2, 1.0], chucNang: 'Bắt đầu vỡ muộn hơn.' },
      { so: 3, id: 'manh', ten: 'Mảnh hạt vỡ', obj: gV, neo: [-1.7, 1.2, 0.8], tach: [0, -0.8, 1.6], chucNang: 'Các hạt không đồng nhất nên không vỡ cùng lúc.' },
      { so: 4, id: 'nhiet', ten: 'Nhiệt độ', obj: gNK, neo: [5.4, 3.0, 0.2], tach: [1.4, 0, 0], chucNang: 'Mỗi loại tinh bột có khoảng riêng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFE0B2', 'Hạt'], ['#FFB74D', 'Mảnh']],
    buoc: [
      { ten: 'Đến 50 °C hạt còn nguyên', pha: [], bp: 'nhiet' },
      { ten: 'Hạt lớn trương và vỡ trước', pha: [], bp: 'hatlon' },
      { ten: 'Hạt nhỏ vỡ muộn hơn: nên là một khoảng', pha: [], bp: 'hatnho' },
    ],
  };
};
