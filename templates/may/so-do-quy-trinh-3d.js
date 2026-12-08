/* Mô hình: SƠ ĐỒ QUY TRÌNH VÀ ĐẦU VÀO – bài CNTP-Ngay13, Cảnh 1.3. Nguồn: Codex 19.4 và 19.5. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['so-do-quy-trinh-3d'] = function (T, ctx) {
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
  var gCD = nhom(), gDV = nhom(), gLam = nhom(), gNg = nhom(), tt = nhom(), ST = [-6, -3, 0, 3, 6], IN = [], P = [];
  gCD.add(U.box(15, 0.2, 1.6, can(0x546E7A), [0, 0.9, 0]));
  ST.forEach(function (x, q) { gCD.add(U.box(1.8, 1.6, 1.8, can(0x78909C), [x, 1.9, 0])); chu(tt, 'công đoạn ' + (q + 1), 2.0, '#CFD8DC', [x, 3.05, 0]); });
  gLam.add(U.tube([3, 2.9, 0], [3, 3.9, 0], 0.07, can(0xFFB74D))); gLam.add(U.tube([3, 3.9, 0], [0, 3.9, 0], 0.07, can(0xFFB74D))); gLam.add(U.tube([0, 3.9, 0], [0, 2.9, 0], 0.07, can(0xFFB74D))); chu(tt, 'làm lại (rework)', 2.6, '#FFCC80', [1.5, 4.35, 0]);
  var DVn = [['nguyên liệu', 0xA5D6A7, -6], ['nước', 0x4FC3F7, -3], ['không khí', 0xE0E0E0, 0], ['vật liệu tiếp xúc', 0xFFD54F, 3]];
  DVn.forEach(function (d, q) { var g = nhom(); var b = U.sphere(0.4, can(d[1], { emissive: d[1], emissiveIntensity: 0.4 }), [d[2], 6.0, 0]); g.add(b); var r = new T.Mesh(new T.TorusGeometry(0.6, 0.06, 8, 28), can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.8 })); r.position.set(d[2], 6.0, 0); g.add(r); var f = U.sphere(0.14, can(d[1], { emissive: d[1], emissiveIntensity: 0.5 }), [d[2], 5, 0]); g.add(f); gDV.add(g); IN.push({ b: b, r: r, f: f, x: d[2] }); chu(tt, d[0], 2.2, '#CFD8DC', [d[2], 6.85, 0]); });
  var nguoi = new T.Mesh(new T.CapsuleGeometry(0.28, 0.7, 6, 12), can(0x42A5F5)); gNg.add(nguoi); var dau = U.sphere(0.24, can(0xFFCC80), [0, 0.8, 0]); gNg.add(dau);
  var s0 = chu(tt, '', 4.6, '#FFE082', [0, 8.0, 0]), s1 = chu(tt, '', 5.4, '#EF9A9A', [0, 7.5, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.7, 0]));
  function capNhat(tg, e, val) {
    var d = val ? Math.round(val.d) : 2;
    IN.forEach(function (o, q) { var on = q < d; o.r.visible = !on; o.b.material.emissiveIntensity = on ? 0.6 : 0.0; o.b.material.opacity = 1; o.b.scale.setScalar(on ? 1 : 0.7); o.f.visible = on; o.f.position.y = 5.5 - ((tg * 0.8 + q * 0.25) % 1) * 3.2; });
    var u = (tg * 0.12) % 1, px = -7 + 14 * (u < 0.5 ? u * 2 : 2 - u * 2); gNg.position.set(px, 1.3, 1.6);
    s0.userData.viet('đầu vào đã vẽ: ' + d + ' / 4'); s1.userData.viet(d < 4 ? 'đầu vào thiếu: dễ bỏ sót mối nguy' : 'sơ đồ đủ đầu vào');
  }
  capNhat(0, 0, { d: 2 });
  return {
    ten: 'Sơ đồ quy trình đủ công đoạn và đầu vào', camera: { pos: [0.4, 5.4, 17.2], target: [0, 3.6, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'd', nhan: 'Đầu vào đã vẽ trên sơ đồ', min: 0, max: 4, buoc: 1, mac: 2, don: '', chu: function (v) { return Math.round(v) + ' / 4 đầu vào'; } }],
    boPhan: [
      { so: 1, id: 'congdoan', ten: 'Các công đoạn', obj: gCD, neo: [-3.0, 3.2, 1.0], tach: [-1.6, 0.8, 0], chucNang: 'Sơ đồ phải bao gồm mọi công đoạn sản xuất một sản phẩm cụ thể.' },
      { so: 2, id: 'lamlai', ten: 'Phần làm lại (rework)', obj: gLam, neo: [1.5, 4.0, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Sơ đồ có cả phần làm lại nếu có.' },
      { so: 3, id: 'daovao', ten: 'Các đầu vào', obj: gDV, neo: [-1.5, 6.0, 0.8], tach: [0, 1.0, 1.6], chucNang: 'Nên thể hiện mọi đầu vào gồm nguyên liệu, vật liệu tiếp xúc thực phẩm, nước và không khí khi liên quan.' },
      { so: 4, id: 'nguoi', ten: 'Người xác nhận tại chỗ', obj: gNg, neo: [-4.0, 2.2, 1.8], tach: [-1.6, 0.4, 0], chucNang: 'Người hiểu đủ về quá trình chế biến so sánh sơ đồ với thực tế ở mọi giai đoạn và mọi giờ vận hành; sai thì sửa sơ đồ.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFD54F', 'Đầu vào'], ['#EF5350', 'Đầu vào thiếu']],
    buoc: [
      { ten: 'Sơ đồ có mọi công đoạn và phần làm lại', pha: [], bp: 'congdoan' },
      { ten: 'Sơ đồ thể hiện mọi đầu vào: nguyên liệu, vật liệu tiếp xúc, nước, không khí', pha: [], bp: 'daovao' },
      { ten: 'Người hiểu quá trình đi dọc dây chuyền so sơ đồ ở mọi giờ vận hành, sai thì sửa', pha: [], bp: 'nguoi' },
    ],
  };
};
