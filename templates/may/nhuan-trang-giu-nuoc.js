/* Mô hình: NHUẬN TRÀNG CẦN CÒN LẠI VÀ GIỮ NƯỚC – bài D016, Cảnh 3.4. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['nhuan-trang-giu-nuoc'] = function (T, ctx) {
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
  var mW = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), mDo = can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 }), mTim = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.35 }), mNau = can(0xC68E52), mKem = can(0xFFE0B2), mXam = can(0x607D8B);
  var UP = new T.Vector3(0, 1, 0), _v = new T.Vector3();
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  /* chuỗi hạt động: set(fn(q) -> [x,y,z]) đặt lại hạt và các đoạn nối */
  function day(g, n, mat, r) { var d = [], l = [], q; for (q = 0; q < n; q++) { var s = U.sphere(r || 0.13, mat, [0, 0, 0]); g.add(s); d.push(s); } for (q = 1; q < n; q++) { var t = new T.Mesh(new T.CylinderGeometry((r || 0.13) * 0.45, (r || 0.13) * 0.45, 1, 8), mat); g.add(t); l.push(t); } return { d: d, set: function (fn) { var q; for (q = 0; q < n; q++) { var p = fn(q); d[q].position.set(p[0], p[1], p[2]); } for (q = 0; q < l.length; q++) { var a = d[q].position, b = d[q + 1].position; _v.subVectors(b, a); var L = _v.length() || 0.001; l[q].position.copy(a).addScaledVector(_v, 0.5); l[q].scale.set(1, L, 1); l[q].quaternion.setFromUnitVectors(UP, _v.normalize()); } } }; }
  function tron(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
  function nhietKe(g, x, y) { var o = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 3.4, 20, 1, true), mo(0xFFFFFF, 0.22)); o.position.set(x, y + 1.9, 0); g.add(o); var c = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 1, 14), mDo); c.geometry.translate(0, 0.5, 0); c.position.set(x, y + 0.3, 0); g.add(c); g.add(U.sphere(0.32, mDo, [x, y + 0.2, 0])); return function (f) { c.scale.y = 0.2 + 3.0 * f; }; }
  function chu(g, t, w, mau, p) { var s = nhan(t, w, mau); s.position.set(p[0], p[1], p[2]); g.add(s); return s; }
  function nhom() { return new T.Group(); }
  var gO = nhom(), gX = nhom(), gN = nhom(), gP = nhom(), tt = nhom();
  var ong = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, 11, 36, 1, true), mo(0xEF9A9A, 0.14)); ong.rotation.z = Math.PI / 2; ong.position.set(0, 2.8, 0); gO.add(ong);
  var phan = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 1, 24), can(0x8D6E63)); phan.geometry.rotateZ(Math.PI / 2); phan.position.set(3.6, 2.8, 0); gP.add(phan);
  var P = []; for (k = 0; k < 14; k++) { var b = U.box(0.28, 0.2, 0.2, mNh, [0, 0, 0]); gX.add(b); P.push(b); } var W = []; for (k = 0; k < 40; k++) { var d = U.sphere(0.09, mW, [0, 0, 0]); gN.add(d); W.push(d); }
  var s0 = chu(tt, '', 5.0, '#FFE082', [0, 5.6, 0]), s1 = chu(tt, '', 5.0, '#90CAF9', [0, 0.9, 0.8]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg, e, val) {
    var l = val ? Math.round(val.l) : 0, giu = [1, 1, 0, 0.1][l], nuoc = [0.9, 1, 0.25, 0.3][l], nhieu = [1, 1, 0.1, 0.5][l];
    P.forEach(function (b, k) { b.visible = k < 14 * Math.max(0.1, giu) && (l !== 2 || k < 2); var f = ((tg * 0.15 + k / 14) % 1); b.position.set(-4.8 + f * 8.0, 2.8 + Math.sin(k * 2.1) * 0.8, Math.cos(k * 1.4) * 0.7); b.rotation.set(k, tg + k, 0); });
    W.forEach(function (d, k) { var tr = k < 40 * nuoc; d.visible = tr; var f = ((tg * 0.15 + (k % 14) / 14) % 1); d.position.set(-4.8 + f * 8.0 + Math.sin(k * 3.1) * 0.35, 2.8 + Math.sin((k % 14) * 2.1) * 0.8 + Math.cos(k) * 0.3, Math.cos((k % 14) * 1.4) * 0.7 + Math.sin(k) * 0.2); });
    phan.scale.set(1.6 + nuoc * 0.6, 0.85 + nuoc * 0.25, 0.85 + nuoc * 0.25); phan.material.color.setRGB(0.55 - 0.1 * nuoc, 0.43 - 0.1 * nuoc, 0.38 - 0.12 * nuoc);
    s0.userData.viet(['hạt cám thô: còn lại, cọ thành ruột', 'gel psyllium: không lên men, giữ nước', 'inulin: lên men hết, sinh khí', 'hạt mịn: không đủ sức cọ'][l]); s1.userData.viet(['phân giữ nước, dễ đi', 'phân giữ nước, dễ đi', 'không nhuận tràng', 'có thể gây táo bón'][l], l < 2 ? '#A5D6A7' : '#EF9A9A');
  }
  capNhat(0, 0, { l: 0 });
  return {
    ten: 'Chất xơ nào làm phân giữ nước', camera: { pos: [0.8, 4.4, 13.8], target: [0, 2.8, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'l', nhan: 'Loại chất xơ', min: 0, max: 3, buoc: 1, mac: 0, don: '', chu: function (v) { return ['cám lúa mì hạt thô', 'psyllium (gel)', 'inulin (lên men nhanh)', 'cám nghiền mịn'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'xo', ten: 'Chất xơ còn lại trong ruột', obj: gX, neo: [-3.2, 3.9, 0.6], tach: [-1.4, 1.2, 0], chucNang: 'Phải chống được lên men thì mới còn đó để giữ nước.' },
      { so: 2, id: 'nuoc', ten: 'Nước trong phân', obj: gN, neo: [0.4, 3.9, 0.8], tach: [0, 1.2, 1.8], chucNang: 'Phân cứng chứa từ 72% nước trở xuống, bình thường khoảng 75%, mềm 76%.' },
      { so: 3, id: 'phan', ten: 'Phân', obj: gP, neo: [3.8, 4.0, 0.6], tach: [1.6, 0.6, 0], chucNang: 'Chênh vài phần trăm nước đã đổi độ cứng.' },
      { so: 4, id: 'ruot', ten: 'Ruột già', obj: gO, neo: [-5.2, 4.2, 0.4], tach: [-1.6, 0, 0], chucNang: 'Hạt cám thô cọ thành ruột, kích thích tiết nước và nhầy.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFA726', 'Chất xơ'], ['#4FC3F7', 'Nước']],
    buoc: [
      { ten: 'Chất xơ vào ruột già', pha: [], bp: 'ruot' },
      { ten: 'Chất không bị lên men hết còn lại và giữ nước', pha: [], bp: 'xo' },
      { ten: 'Phân giữ nước nên mềm, dễ đi', pha: [], bp: 'phan' },
    ],
  };
};
