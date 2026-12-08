/* Mô hình: TRUY XUẤT VÀ THU HỒI – bài CNTP-Ngay16, Cảnh 4.4. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['truy-xuat-thu-hoi'] = function (T, ctx) {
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
  var gNL = nhom(), gTX = nhom(), gTP = nhom(), gNM = nhom(), tt = nhom(), NL = [], TP = [], LN = [];
  var MAP = [[0, 1], [1, 2], [2]];
  [-2.4, 0, 2.4].forEach(function (z, q) { var b = U.box(1.8, 1.2, 1.6, can(0x66BB6A), [-5.4, 1.2, z]); gNL.add(b); NL.push(b); chu(tt, 'lô ' + 'ABC'[q], 1.2, '#CFD8DC', [-5.4, 2.3, z]); var t = U.box(1.8, 1.2, 1.6, can(0x66BB6A), [5.4, 1.2, z]); gTP.add(t); TP.push(t); chu(tt, 'thành phẩm ' + (q + 1), 2.2, '#CFD8DC', [5.4, 2.3, z]); });
  gNM.add(U.box(3.4, 2.2, 5.6, mo(0x90A4AE, 0.5), [0, 1.5, 0])); chu(tt, 'nhà máy', 1.8, '#CFD8DC', [0, 3.0, 0]);
  MAP.forEach(function (ls, p) { ls.forEach(function (l) { var t = U.tube([-4.5, 1.2, [-2.4, 0, 2.4][l]], [4.5, 1.2, [-2.4, 0, 2.4][p]], 0.05, can(0xB0BEC5)); gTX.add(t); LN.push({ t: t, l: l, p: p }); }); });
  var s0 = chu(tt, '', 4.6, '#FFE082', [0, 5.2, 0]), s1 = chu(tt, '', 4.8, '#A5D6A7', [0, 4.6, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 1, nBad = 0;
    NL.forEach(function (b, q) { b.material.color.setHex(q === s ? 0xEF5350 : 0x66BB6A); });
    TP.forEach(function (b, p) { var bad = MAP[p].indexOf(s) >= 0; if (bad) nBad++; b.material.color.setHex(bad ? 0xEF5350 : 0x66BB6A); b.material.emissive.setHex(bad ? 0xB71C1C : 0x000000); b.material.emissiveIntensity = bad ? 0.5 + 0.3 * Math.sin(tg * 4) : 0; });
    LN.forEach(function (o) { var on = o.l === s; o.t.material.color.setHex(on ? 0xEF5350 : 0x607D8B); o.t.material.emissive.setHex(on ? 0xB71C1C : 0x000000); o.t.material.emissiveIntensity = on ? 0.6 : 0; });
    s0.userData.viet('nguyên liệu lô ' + 'ABC'[s] + ' bị lỗi'); s1.userData.viet('thu hồi ' + nBad + ' / 3 lô thành phẩm');
  }
  capNhat(0, 0, { s: 1 });
  return {
    ten: 'Truy xuất nguồn gốc để thu hồi đúng lô', camera: { pos: [0.4, 5.6, 16.0], target: [0, 2.4, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Lô nguyên liệu bị lỗi', min: 0, max: 2, buoc: 1, mac: 1, don: '', chu: function (v) { return ['lô A', 'lô B', 'lô C'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'nguyenlieu', ten: 'Các lô nguyên liệu', obj: gNL, neo: [-5.4, 2.0, 2.6], tach: [-1.6, 0.8, 0], chucNang: 'Mỗi lô nguyên liệu có một mã để biết đi vào sản phẩm nào.' },
      { so: 2, id: 'truyxuat', ten: 'Đường truy xuất', obj: gTX, neo: [0, 1.4, 1.6], tach: [0, -1.0, 1.6], chucNang: 'Điều 8.3 hệ thống truy xuất nguồn gốc: cho biết lô nào dùng nguyên liệu nào và đi tới đâu (kiến thức thêm).' },
      { so: 3, id: 'thanhpham', ten: 'Các lô thành phẩm', obj: gTP, neo: [5.4, 2.0, 2.6], tach: [1.6, 0.8, 0], chucNang: 'Điều 8.9.5 rút lại hoặc thu hồi sản phẩm: thu đúng lô bị ảnh hưởng thay vì thu tất cả (kiến thức thêm).' },
      { so: 4, id: 'nhamay', ten: 'Nhà máy', obj: gNM, neo: [0, 2.8, 1.6], tach: [0, 1.0, 1.6], chucNang: 'Điều 8.4 chuẩn bị và ứng phó tình huống khẩn cấp là yêu cầu thêm quanh HACCP.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Lô bình thường'], ['#EF5350', 'Lô bị lỗi hoặc thu hồi']],
    buoc: [
      { ten: 'Mỗi lô nguyên liệu vào nhà máy được truy xuất theo mã', pha: [], bp: 'nguyenlieu' },
      { ten: 'Đường truy xuất nối lô nguyên liệu với các lô thành phẩm đã dùng nó', pha: [], bp: 'truyxuat' },
      { ten: 'Lô nguyên liệu lỗi chỉ kéo theo các lô thành phẩm liên quan phải thu hồi', pha: [], bp: 'thanhpham' },
    ],
  };
};
