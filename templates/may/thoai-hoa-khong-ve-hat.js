/* Mô hình: TRẬT TỰ MỚI KHÁC HẠT GỐC – bài D015, Cảnh 1.2. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thoai-hoa-khong-ve-hat'] = function (T, ctx) {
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
  var gG = nhom(), gH = nhom(), gT = nhom(), gMT = nhom(), tt = nhom();
  function cum(g, x, y, z, mat, nghieng) { var c = nhom(); for (var s = 0; s < 2; s++) { var pr = null; for (var q = 0; q < 8; q++) { var a = q * 0.8 + s * Math.PI, p = [Math.cos(a) * 0.16, -0.5 + q * 0.14, Math.sin(a) * 0.16]; c.add(U.sphere(0.08, mat, p)); if (pr) c.add(U.tube(pr, p, 0.035, mat)); pr = p; } } c.position.set(x, y, z); c.rotation.z = nghieng || 0; g.add(c); }
  function vo(g, x, r) { var s = U.sphere(r, mo(0xFFE0B2, 0.14), [x, 3.1, 0]); g.add(s); }
  vo(gG, -4.2, 1.75); [[-0.8, 0.55], [0, 0.55], [0.8, 0.55], [-0.8, -0.55], [0, -0.55], [0.8, -0.55]].forEach(function (p) { cum(gG, -4.2 + p[0], 3.1 + p[1], 0, mP); });
  var H = []; for (k = 0; k < 7; k++) H.push(day(gH, 11, mL, 0.09));
  var T2 = []; for (k = 0; k < 6; k++) T2.push(day(gT, 11, mL, 0.09)); cum(gMT, 3.7, 3.6, 0.2, mNh, 0.5); cum(gMT, 4.9, 2.4, -0.2, mNh, -0.6);
  chu(tt, 'hạt gốc', 3.0, '#A5D6A7', [-4.2, 5.4, 0]); chu(tt, 'hồ chín', 3.0, '#90CAF9', [0, 5.4, 0]); chu(tt, 'để lâu', 3.0, '#FFCC80', [4.3, 5.4, 0]);
  var x1 = chu(tt, '✖ không quay lại', 3.6, '#EF9A9A', [0.1, 0.8, 1.0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.25, 0]));
  function capNhat(tg) {
    function roi(ds, x0) { ds.forEach(function (c, n) { c.set(function (q) { return [x0 + Math.sin(q * 0.55 + n * 2.4) * 1.1 + (q - 5) * 0.07 * Math.cos(n), 3.1 + Math.cos(q * 0.45 + n * 1.3) * 1.0 + (q - 5) * 0.1 * Math.sin(n * 2) + Math.sin(tg * 2 + n + q) * 0.03, Math.sin(q * 0.7 + n) * 0.7]; }); }); }
    roi(H, 0); roi(T2, 4.3); x1.visible = Math.sin(tg * 2) > -0.5;
  }
  capNhat(0);
  return {
    ten: 'Không trở lại hạt sống', camera: { pos: [0.8, 5.0, 14.6], target: [0, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'hatgoc', ten: 'Hạt tinh bột gốc', obj: gG, neo: [-4.9, 4.2, 0.8], tach: [-1.4, 0, 0], chucNang: 'Có trật tự và bền hơn.' },
      { so: 2, id: 'hochin', ten: 'Hồ chín', obj: gH, neo: [0, 4.2, 0.9], tach: [0, 1.2, 1.4], chucNang: 'Đã mất trật tự khi hồ hóa; hồ hóa không thuận nghịch.' },
      { so: 3, id: 'chuoilau', ten: 'Hồ để lâu', obj: gT, neo: [3.4, 1.9, 0.8], tach: [1.6, -0.4, 0], chucNang: 'Chỉ một phần trật tự tinh thể của amylopectin được khôi phục.' },
      { so: 4, id: 'cumb', ten: 'Tinh thể mới kiểu B', obj: gMT, neo: [4.9, 3.1, 0.4], tach: [1.0, 1.0, 1.8], chucNang: 'Kém trật tự và kém bền hơn tinh thể trong hạt gốc.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Trật tự gốc'], ['#FFA726', 'Trật tự mới']],
    buoc: [
      { ten: 'Hạt gốc có cấu trúc trật tự', pha: [], bp: 'hatgoc' },
      { ten: 'Hồ hóa phá trật tự và không thuận nghịch', pha: [], bp: 'hochin' },
      { ten: 'Để lâu chỉ khôi phục một phần, dạng kiểu B', pha: [], bp: 'cumb' },
    ],
  };
};
