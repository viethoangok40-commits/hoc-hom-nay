/* Mô hình: ÍT NƯỚC HOẶC NHIỀU ĐƯỜNG THÌ NHIỆT ĐỘ HỒ HÓA CAO HƠN – bài D014, Cảnh 4.1. NGUỒN BÀI (Chiodetti; bách khoa thực phẩm): nước thấp thì hạt chưa hydrat hóa đủ, cần nhiệt cao hơn, có thể chưa hoàn tất; đường làm tăng nhiệt độ hồ hóa, có thể vì giữ nước (một giả thuyết). Mức tăng không có số. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['it-nuoc-nhieu-duong'] = function (T, ctx) {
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
  var gHat = new T.Group(), gN = new T.Group(), gD = new T.Group(), gNK = new T.Group(), tt = new T.Group();
  var hat = []; [[-3.4, 2.6], [-1.2, 3.8], [1.0, 2.4], [-0.9, 1.5], [1.2, 4.6]].forEach(function (p) { var m = can(0xFFE0B2, { transparent: true, opacity: 0.85 }); var s = U.sphere(0.75, m, [p[0], p[1], 0]); gHat.add(s); hat.push({ s: s, m: m, p: p }); });
  var w = []; for (k = 0; k < 130; k++) { var d = U.sphere(0.085, can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), [0, 0, 0]); gN.add(d); w.push(d); }
  var dg = []; for (k = 0; k < 22; k++) { var b = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 0.12, 6), mSang); gD.add(b); dg.push(b); }
  var ong = new T.Mesh(new T.CylinderGeometry(0.26, 0.26, 3.8, 20, 1, true), mo(0xFFFFFF, 0.2)); ong.position.set(4.4, 2.9, 0); gNK.add(ong); var cot = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 1, 14), can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 })); cot.geometry.translate(0, 0.5, 0); cot.position.set(4.4, 1.05, 0); gNK.add(cot); var s = nhan('nhiệt độ cần', 3.2); s.position.set(4.6, 5.4, 0); gNK.add(s);
  tt.add(U.box(14, 0.08, 4.8, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var nuoc = (val ? val.nuoc : 100) / 100, dgg = (val ? val.duong : 0) / 100;
    var can_ = Math.min(1, 0.4 + 0.4 * (1 - nuoc) + 0.25 * dgg), muc = nuoc * (1 - 0.5 * dgg);
    cot.scale.y = 3.5 * can_;
    hat.forEach(function (h) { h.s.scale.setScalar(1 + 0.35 * muc); h.m.opacity = 0.9 - 0.4 * muc; });
    var so = Math.round(20 + 110 * nuoc), soD = Math.round(22 * dgg);
    dg.forEach(function (b, k) { b.visible = k < soD; b.position.set(-4.4 + ((k * 0.618) % 1) * 6.8, 1.0 + ((k * 0.754) % 1) * 4.2, ((k * 0.569) % 1 - 0.5) * 2.0); b.rotation.set(1.2, tg * 0.4 + k, 0); });
    w.forEach(function (d, k) { d.visible = k < so; if (soD && k < soD * 3) { var b = dg[Math.floor(k / 3)], a = k * 2.1 + tg; d.position.set(b.position.x + Math.cos(a) * 0.34, b.position.y + Math.sin(a) * 0.34, b.position.z); } else d.position.set(-4.6 + ((k * 0.381966) % 1) * 7.2 + Math.sin(tg + k) * 0.1, 0.8 + ((k * 0.754877) % 1) * 4.6, ((k * 0.569) % 1 - 0.5) * 2.4); });
  }
  capNhat(0, 0, { nuoc: 100, duong: 0 });
  return {
    ten: 'Thiếu nước, thêm đường', camera: { pos: [2.2, 5.6, 16.0], target: [1.1, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'nuoc', nhan: 'Lượng nước', min: 10, max: 100, buoc: 1, mac: 100, don: '', chu: function (v) { return v < 40 ? 'ít' : v < 75 ? 'vừa' : 'dư'; } }, { id: 'duong', nhan: 'Đường', min: 0, max: 100, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 5 ? 'không' : v < 55 ? 'ít' : 'nhiều'; } }],
    boPhan: [
      { so: 1, id: 'hat', ten: 'Hạt tinh bột', obj: gHat, neo: [-4.0, 3.4, 0.8], tach: [-1.8, 0, 0], chucNang: 'Thiếu nước thì chưa hydrat hóa đủ, còn giữ cấu trúc.' },
      { so: 2, id: 'nuoc', ten: 'Nước sẵn có', obj: gN, neo: [-2.2, 5.2, 1.0], tach: [0, 1.4, 1.2], chucNang: 'Ít nước thì hồ hóa có thể chưa hoàn tất.' },
      { so: 3, id: 'duong', ten: 'Đường', obj: gD, neo: [1.6, 1.2, 1.2], tach: [0, -0.6, 2.4], chucNang: 'Có thể giữ nước nên tinh bột còn ít nước hơn.' },
      { so: 4, id: 'nhiet', ten: 'Nhiệt độ hồ hóa', obj: gNK, neo: [4.9, 3.0, 0.2], tach: [1.4, 0, 0], chucNang: 'Cao hơn khi ít nước hoặc nhiều đường.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Nước'], ['#FFEB3B', 'Đường']],
    buoc: [
      { ten: 'Ít nước thì hạt không hydrat hóa đủ', pha: [], bp: 'nuoc' },
      { ten: 'Cần nhiệt độ cao hơn', pha: [], bp: 'nhiet' },
      { ten: 'Đường cũng làm tăng nhiệt độ hồ hóa', pha: [], bp: 'duong' },
    ],
  };
};
