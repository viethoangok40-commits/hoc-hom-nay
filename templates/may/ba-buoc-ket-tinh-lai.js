/* Mô hình: TẠO MẦM, LỚN LÊN, HOÀN THIỆN – bài D015, Cảnh 2.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ba-buoc-ket-tinh-lai'] = function (T, ctx) {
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
  var gM = nhom(), gL = nhom(), gC = nhom(), gT = nhom(), tt = nhom(), R = [];
  for (k = 0; k < 24; k++) { var g = k < 4 ? gM : gL; R.push({ c: day(g, 7, k < 4 ? mNh : mP, 0.12), k: k }); }
  var H = []; for (k = 0; k < 40; k++) { var s = U.sphere(0.06, mSang, [0, 0, 0]); gC.add(s); H.push(s); }
  var thuTu = [8, 9, 14, 15, 2, 3, 20, 21, 7, 10, 13, 16, 1, 4, 19, 22, 0, 5, 6, 11, 12, 17, 18, 23];
  function oDich(i) { var o = thuTu[i], cot = o % 6, hang = Math.floor(o / 6); return [-1.25 + cot * 0.5, 3.2, (hang - 1.5) * 0.5]; }
  [[-2.4, 3.6, mNh], [0.75, 1.9, mP], [2.65, 1.9, mL]].forEach(function (d) { gT.add(U.box(d[1] - 0.06, 0.24, 0.3, d[2], [d[0], 0.7, 1.6])); });
  var kim = U.box(0.12, 0.7, 0.5, mSang, [0, 0.75, 1.6]); gT.add(kim); var s0 = chu(tt, '', 5.4, '#FFE082', [0, 6.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg) {
    var u = (tg % 16) / 16, h = 1 - sm((u - 0.95) / 0.05);
    R.forEach(function (o) { var i = o.k, f = i < 4 ? sm((u - 0.3 - i * 0.035) / 0.1) : sm((u - 0.5 - (i - 4) * 0.01) / 0.08); f *= h; var th = sm((u - 0.78) / 0.14) * h, d = oDich(i);
      var lech = (rnd(i + 3) - 0.5) * 0.5 * (1 - th), nghieng = (rnd(i + 7) - 0.5) * 0.22 * (1 - th);
      var a = i * 2.399963 + tg * 0.5, lon = [Math.cos(a) * (2.6 + rnd(i) * 2), 3.2 + Math.sin(a * 1.4) * 1.7, Math.sin(a) * 1.8];
      o.c.set(function (q) { var xa = [lon[0] + Math.sin(q + tg * 2 + i) * 0.2, lon[1] + (q - 3) * 0.22, lon[2] + Math.cos(q * 0.8 + i) * 0.2]; var tr = [d[0] + (q - 3) * nghieng * 0.3, d[1] + (q - 3) * 0.24 + lech, d[2]]; return tron(xa, tr, f); }); });
    H.forEach(function (s, k) { var d = oDich(Math.floor(k / 2)); s.visible = u > 0.5 + k * 0.007 && u < 0.95; s.position.set(d[0] + 0.25, d[1] + (k % 2 ? 0.4 : -0.4), d[2]); });
    kim.position.x = -4.2 + 7.8 * u; s0.userData.viet(u < 0.45 ? '1. tạo mầm (chậm)' : u < 0.78 ? '2. tinh thể lớn lên' : '3. hoàn thiện');
  }
  capNhat(0);
  return {
    ten: 'Ba bước kết tinh lại', camera: { pos: [3.6, 6.8, 11.8], target: [0, 2.9, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'mam', ten: 'Mầm tinh thể', obj: gM, neo: [0, 4.0, 0.4], tach: [0, 1.8, 0], chucNang: 'Các phân tử bắt đầu tương tác hoặc quấn vào nhau; bước chậm, giới hạn tốc độ.' },
      { so: 2, id: 'lon', ten: 'Phần lớn thêm', obj: gL, neo: [1.4, 2.6, 1.0], tach: [1.8, 0, 0], chucNang: 'Tinh thể lớn lên từ mầm.' },
      { so: 3, id: 'hydro', ten: 'Liên kết hydro', obj: gC, neo: [-1.0, 3.6, 1.0], tach: [-1.8, 0.4, 0.6], chucNang: 'Lan rộng ra từ các mầm.' },
      { so: 4, id: 'thoigian', ten: 'Ba đoạn thời gian', obj: gT, neo: [-3.6, 0.9, 1.8], tach: [0, -0.5, 1.4], chucNang: 'Tạo mầm là bước giới hạn tốc độ chung.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFA726', 'Mầm'], ['#66BB6A', 'Lớn thêm'], ['#FFEB3B', 'Liên kết hydro']],
    buoc: [
      { ten: 'Tạo mầm: bước chậm nhất', pha: [], bp: 'mam' },
      { ten: 'Lớn lên: liên kết hydro lan từ mầm', pha: [], bp: 'lon' },
      { ten: 'Hoàn thiện: sắp xếp lại cho hoàn chỉnh', pha: [], bp: 'thoigian' },
    ],
  };
};
