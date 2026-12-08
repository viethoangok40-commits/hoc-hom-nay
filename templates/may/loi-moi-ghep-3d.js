/* Mô hình: BA LỖI MỐI GHÉP – bài CNTP-Ngay12, Cảnh 3.3. Nguồn: slide 29. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['loi-moi-ghep-3d'] = function (T, ctx) {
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
  var gThan = nhom(), gNapL = nhom(), gCon = nhom(), gLoi = nhom(), tt = nhom();
  var mK = can(0xB0BEC5, { metalness: 0.85, roughness: 0.3 }), mK2 = can(0x90A4AE, { metalness: 0.85, roughness: 0.3 }), mRed = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.6 });
  gThan.add(U.box(0.2, 3.0, 1.8, mK, [-1.2, 1.5, 0])); gThan.add(U.box(0.9, 0.14, 1.8, mK, [-0.7, 3.0, 0]));
  gNapL.add(U.box(3.2, 0.14, 1.8, mK2, [0.4, 3.3, 0]));
  var cur = U.box(0.14, 0.58, 1.8, mK2, [-0.1, 3.01, 0]); gNapL.add(cur);
  var hook = U.box(0.9, 0.12, 1.8, mK2, [-0.55, 2.76, 0]); gNapL.add(hook);
  var ro = new T.Mesh(new T.CylinderGeometry(0.75, 0.75, 1.6, 32), can(0x78909C, { metalness: 0.8 })); ro.rotation.x = Math.PI / 2; gCon.add(ro);
  var ron = new T.Group(); gCon.add(ron); for (k = 0; k < 10; k++) { var a = k * 0.62, d = U.sphere(0.07, can(0x263238), [0, 0, 0]); d.position.set(-Math.cos(a) * 0.3 - 0.45, Math.sin(a) * 0.5, 0.7 * Math.sin(k * 3)); ron.add(d); }
  var mui = U.tube([2.9, 2.9, 0], [1.6, 2.9, 0], 0.06, can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.6 })); gCon.add(mui);
  var dau = new T.Mesh(new T.ConeGeometry(0.16, 0.4, 12), can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.6 })); dau.rotation.z = Math.PI / 2; dau.position.set(1.6, 2.9, 0); gCon.add(dau);
  var xuoc = []; for (k = 0; k < 3; k++) { var xc = U.tube([-0.03, 2.8 + k * 0.15, -0.8], [-0.03, 2.8 + k * 0.15, 0.8], 0.025, mRed); gLoi.add(xc); xuoc.push(xc); }
  var le = U.box(0.55, 0.12, 1.8, mRed, [0.3, 3.15, 0]); gLoi.add(le);
  var ma = U.box(0.9, 0.12, 1.8, mo(0xEF5350, 0.45), [-0.55, 2.76, 0]); gLoi.add(ma);
  var L = [chu(tt, '', 3.6, '#FFE082', [0.5, 6.7, 0]), chu(tt, '', 4.8, '#EF9A9A', [0.5, 6.1, 0]), chu(tt, '', 4.8, '#EF9A9A', [0.5, 5.6, 0]), chu(tt, '', 4.8, '#A5D6A7', [0.5, 5.0, 0]), chu(tt, '', 4.8, '#A5D6A7', [0.5, 4.5, 0])];
  var TX = [['lỗi: xước', 'nguyên nhân: rãnh con', 'lăn bị rỗ', 'sửa: mài bóng rãnh', 'hoặc thay con lăn mới'], ['lỗi: le mí', 'nguyên nhân: sức ép của', 'mâm hoặc con lăn quá lớn', 'sửa: giảm mức ép', ''], ['lỗi: không móc', 'nguyên nhân: vành nắp', 'quá ngắn hoặc vành thân rộng', 'sửa: giảm sâu vành nắp,', 'giảm rộng vành thân']];
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, -0.1, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0, ep = s === 1 ? 0.35 : 0.8, d = s === 2 ? 0.22 : 0.58;
    cur.scale.y = d / 0.58; cur.position.y = 3.3 - d / 2; hook.visible = s !== 2;
    gCon.position.x = ep + 0.1 * Math.sin(tg * 4) * (s === 1 ? 1 : 0.3); ro.rotation.y = tg * 3; ron.visible = s === 0; ron.rotation.z = tg * 3; mui.scale.x = s === 1 ? 1.5 : 1; mui.position.x = s === 1 ? -0.5 : 0;
    xuoc.forEach(function (x) { x.visible = s === 0; }); le.visible = s === 1; ma.visible = s === 2;
    for (i = 0; i < 5; i++) L[i].userData.viet(TX[s][i]);
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Ba lỗi mối ghép và cách sửa', camera: { pos: [0.6, 3.8, 9.4], target: [0.5, 3.4, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Lỗi mối ghép', min: 0, max: 2, buoc: 1, mac: 0, don: '', chu: function (v) { return ['xước', 'le mí', 'không móc'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'than', ten: 'Thân hộp và vành thân', obj: gThan, neo: [-1.2, 1.6, 1.0], tach: [-1.6, 0.6, 0], chucNang: 'Vành thân hộp nằm dưới mép nắp; vành thân hộp quá rộng làm mối ghép không móc.' },
      { so: 2, id: 'nap', ten: 'Nắp và vành nắp', obj: gNapL, neo: [0.4, 3.6, 1.0], tach: [1.6, 0.8, 0], chucNang: 'Vành nắp cuộn móc vào vành thân; vành nắp quá ngắn làm mối ghép không móc, sửa bằng giảm chiều sâu của vành nắp.' },
      { so: 3, id: 'conlan', ten: 'Con lăn', obj: gCon, neo: [1.6, 3.6, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Rãnh con lăn bị rỗ gây xước; sức ép quá lớn gây le mí. Ép càng mạnh không có nghĩa là càng kín.' },
      { so: 4, id: 'loi', ten: 'Chỗ lỗi (màu đỏ)', obj: gLoi, neo: [-0.2, 2.4, 1.0], tach: [-1.6, -0.6, 0], chucNang: 'Xước, le mí hoặc không móc; mỗi lỗi có một cách sửa ở máy.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Chỗ lỗi'], ['#FFEB3B', 'Lực ép']],
    buoc: [
      { ten: 'Mối ghép do vành nắp cuộn móc vào vành thân hộp', pha: [], bp: 'nap' },
      { ten: 'Xước do rãnh con lăn rỗ, le mí do ép quá lớn, không móc do vành quá ngắn hoặc quá rộng', pha: [], bp: 'loi' },
      { ten: 'Mỗi lỗi sửa ở máy: mài hoặc thay con lăn, giảm mức ép, giảm vành nắp hoặc vành thân', pha: [], bp: 'conlan' },
    ],
  };
};
