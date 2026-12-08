/* Mô hình: ĐỘ NHỚT VÀ GEL – bài D016, Cảnh 2.2. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['do-nhot-va-gel'] = function (T, ctx) {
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
  var gCo = nhom(), gCh = nhom(), gBi = nhom(), gW = nhom(), tt = nhom(), C = [];
  gCo.add(new T.Mesh(new T.CylinderGeometry(2.3, 2.1, 5.4, 40, 1, true), mo(0xE1F5FE, 0.18))).position.set(0, 3.1, 0); var nu = new T.Mesh(new T.CylinderGeometry(2.2, 2.05, 4.6, 40), mo(0x4FC3F7, 0.25)); nu.position.set(0, 2.9, 0); gW.add(nu);
  for (k = 0; k < 14; k++) C.push(day(gCh, 9, mP, 0.1)); var bi = U.sphere(0.42, mDo, [0, 5, 0]); gBi.add(bi);
  var s0 = chu(tt, '', 4.8, '#FFE082', [4.4, 4.5, 0]), s1 = chu(tt, '', 4.0, '#90CAF9', [4.4, 3.3, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var l = val ? Math.round(val.l) : 0, so = [0, 8, 14][l], tocDo = [3.2, 1.2, 0.35][l], t = (tg * tocDo * 0.5) % 1;
    C.forEach(function (c, n) { c.visible = n < so; c.set(function (q) { var gel = l === 2, x, y, z; if (gel) { var rx = (n % 7 - 3) * 0.5, ry = (Math.floor(n / 7)) * 2 + 1.6; x = rx + (q - 4) * 0.28 * (n % 2 ? 1 : -1) * 0.8 + Math.sin(q) * 0.12; y = ry + Math.sin(q * 0.9 + n) * 0.35 + (q - 4) * 0.15 * (n % 3 - 1); z = Math.cos(q * 0.7 + n) * 0.5; } else { x = Math.sin(q * 0.7 + n * 2.3 + tg * 0.4) * 1.4; y = 1.2 + 3 * rnd(n + 1) + Math.cos(q * 0.6 + n) * 0.5; z = Math.cos(q * 0.8 + n) * 1.1; } return [x, y, z]; }); });
    bi.position.set(Math.sin(t * 7) * 0.2 * l, 5.0 - 3.9 * t, 0);
    s0.userData.viet(['nước: bi rơi nhanh', 'đặc hơn: bi rơi chậm', 'gel: bi rơi rất chậm'][l]); s1.userData.viet(['', 'tăng độ nhớt', 'mạng chuỗi giữ nước'][l], '#90CAF9');
  }
  capNhat(0, 0, { l: 0 });
  return {
    ten: 'Độ nhớt và gel', camera: { pos: [1.4, 4.6, 12.6], target: [1.0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'l', nhan: 'Loại dung dịch', min: 0, max: 2, buoc: 1, mac: 0, don: '', chu: function (v) { return ['nước thường', 'chuỗi tan làm đặc', 'chuỗi tạo gel'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'chuoi', ten: 'Chuỗi chất xơ tan', obj: gCh, neo: [-2.4, 3.8, 0.8], tach: [-1.8, 0.4, 0], chucNang: 'Chuỗi dài đã tan trải ra trong nước làm dung dịch đặc lên; một số đan thành gel.' },
      { so: 2, id: 'nuoc', ten: 'Nước', obj: gW, neo: [2.0, 1.2, 1.2], tach: [1.6, -0.4, 1.2], chucNang: 'Trong gel, mạng chuỗi giữ nước bên trong nên khối không chảy tự do.' },
      { so: 3, id: 'bi', ten: 'Viên bi thử', obj: gBi, neo: [0.8, 5.3, 0.6], tach: [0, 1.6, 0], chucNang: 'Chỉ để thấy chất lỏng cưỡng lại việc chảy ra sao (ẩn dụ của album).' },
      { so: 4, id: 'coc', ten: 'Cốc', obj: gCo, neo: [-2.6, 5.6, 0.4], tach: [-1.2, 1.0, 0], chucNang: 'Chứa dung dịch.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Chuỗi'], ['#4FC3F7', 'Nước'], ['#E53935', 'Bi thử']],
    buoc: [
      { ten: 'Chuỗi tan và dài làm nước đặc lên', pha: [], bp: 'chuoi' },
      { ten: 'Một số chuỗi còn đan thành mạng gel', pha: [], bp: 'nuoc' },
      { ten: 'Gel giữ nước nên không chảy tự do', pha: [], bp: 'bi' },
    ],
  };
};
