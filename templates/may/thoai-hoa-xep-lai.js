/* Mô hình: THOÁI HÓA = CHUỖI ĐÃ HỒ HÓA LIÊN KẾT LẠI – bài D015, Cảnh 1.1. Xoắn kép và vị trí cặp là cách vẽ. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thoai-hoa-xep-lai'] = function (T, ctx) {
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
  var gC = nhom(), gLK = nhom(), gN = nhom(), tt = nhom(), C = [];
  for (k = 0; k < 6; k++) C.push(day(gC, 16, k % 2 ? mP : mL, 0.12));
  var lks = []; for (k = 0; k < 3; k++) for (i = 2; i < 16; i += 3) { var s = U.sphere(0.07, mSang, [-3.4 + i * 0.36 + (k - 1) * 0.4, 1.7 + k * 1.4, 0]); gLK.add(s); lks.push(s); }
  var nk = nhietKe(gN, 4.6, 0.8), s0 = chu(tt, '', 5.4, '#FFE082', [-0.4, 6.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.4, 0]));
  function capNhat(tg) {
    var u = (tg % 14) / 14, nong = 1 - sm((u - 0.3) / 0.2) + sm((u - 0.93) / 0.07), xep = sm((u - 0.5) / 0.3) * (1 - sm((u - 0.93) / 0.07));
    C.forEach(function (c, n) { var cap = Math.floor(n / 2), pha = (n % 2) * Math.PI; c.set(function (q) {
      var lon = [-3.2 + q * 0.34 + Math.sin(q * 0.8 + n * 2.1) * 0.7, 3.1 + Math.sin(q * 0.5 + n * 1.9) * 1.9 + Math.sin(tg * 2 + q + n) * 0.06 * (1 + nong), Math.cos(q * 0.7 + n) * 1.1];
      var tr = [-3.4 + q * 0.36 + (cap - 1) * 0.4, 1.7 + cap * 1.4 + Math.sin(q * 0.8 + pha) * 0.3, Math.cos(q * 0.8 + pha) * 0.3];
      return tron(lon, tr, xep); }); });
    lks.forEach(function (s) { s.visible = xep > 0.85; });
    nk(0.2 + 0.8 * nong); s0.userData.viet(u < 0.3 ? 'vừa nấu: lộn xộn' : u < 0.55 ? 'để nguội' : 'ghép lại: có trật tự');
  }
  capNhat(0);
  return {
    ten: 'Chuỗi ghép trở lại', camera: { pos: [1.2, 5.4, 13.8], target: [0.2, 3.2, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'chuoi', ten: 'Chuỗi tinh bột đã hồ hóa', obj: gC, neo: [-2.6, 4.6, 0.8], tach: [-1.4, 0.8, 0], chucNang: 'Đã tách rời trong lúc nấu rồi ghép trở lại.' },
      { so: 2, id: 'lienket', ten: 'Chỗ liên kết lại', obj: gLK, neo: [0.2, 3.1, 0.5], tach: [0, 0, 2.4], chucNang: 'Các phân tử liên kết lại thành cấu trúc có trật tự.' },
      { so: 3, id: 'nhiet', ten: 'Nhiệt độ', obj: gN, neo: [4.9, 3.4, 0.2], tach: [1.4, 0, 0], chucNang: 'Đun thì hồ hóa; nguội và để lâu thì thoái hóa.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Chuỗi'], ['#FFEB3B', 'Liên kết']],
    buoc: [
      { ten: 'Vừa hồ hóa: các chuỗi tách rời, lộn xộn', pha: [], bp: 'chuoi' },
      { ten: 'Hồ nguội dần', pha: [], bp: 'nhiet' },
      { ten: 'Chuỗi liên kết lại thành cấu trúc có trật tự', pha: [], bp: 'lienket' },
    ],
  };
};
