/* Mô hình: MỐI NGUY VẬT LÝ THEO NGUỒN – bài CNTP-Ngay11, Cảnh 4.2. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['di-vat-theo-nguon'] = function (T, ctx) {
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
  var gSP = nhom(), gDV = nhom(), gRao = nhom(), gBC = nhom(), tt = nhom();
  gBC.add(U.box(13, 0.3, 2.6, can(0x546E7A), [0, 0.5, 0])); for (k = 0; k < 14; k++) gBC.add(U.box(0.14, 0.34, 2.64, can(0x37474F), [-6 + k * 0.93, 0.52, 0]));
  var sp = []; for (k = 0; k < 4; k++) { var b = U.box(1.4, 0.9, 1.4, can(0xFFCC80), [0, 1.15, 0]); gSP.add(b); sp.push(b); }
  function dv(i) { var g = nhom(); if (i === 0) { g.add(new T.Mesh(new T.ConeGeometry(0.25, 0.8, 4), mo(0xB3E5FC, 0.7))); } else if (i === 1) { g.add(U.box(0.5, 0.5, 0.5, can(0xB0BEC5, { metalness: 0.8 }), [0, 0, 0])); } else if (i === 2) { for (var q = 0; q < 5; q++) g.add(U.sphere(0.1, can(0xD7CCC8), [q * 0.12 - 0.25, (q % 2) * 0.1, 0])); } else if (i === 3) { g.add(U.tube([-0.5, 0, 0], [0.5, 0.3, 0], 0.03, can(0x3E2723))); } else if (i === 4) { g.add(U.sphere(0.2, can(0x3E2723), [0, 0, 0])); [-1, 1].forEach(function (s) { for (var q = 0; q < 3; q++) g.add(U.tube([0, 0, 0], [s * 0.4, (q - 1) * 0.25, 0], 0.025, can(0x3E2723))); }); } else { var r = new T.Mesh(new T.TorusGeometry(0.28, 0.07, 10, 24), can(0xFFD54F, { metalness: 0.9 })); g.add(r); } gDV.add(g); return g; }
  var nguonDV = [[0, 2], [1, 5], [2, 4], [3, 1], [4, 0], [5, 3]]; var DV = []; for (k = 0; k < 6; k++) DV.push(dv(k < 4 ? [2, 0, 4, 1][k] : [3, 5][k - 4]));
  var rao = [['kiểm tra nguyên liệu', 0x66BB6A], ['bảo hộ, airshower', 0x42A5F5], ['đèn, lưới, bẫy', 0xAB47BC], ['bảo trì, che chắn', 0xFFA726], ['dụng cụ phù hợp', 0xEF5350], ['kiểm tra trần, sàn', 0x26C6DA]], R = [];
  rao.forEach(function (d, i) { var g = U.box(0.18, 2.6, 2.2, can(d[1], { transparent: true, opacity: 0.6, emissive: d[1], emissiveIntensity: 0.1 }), [-3 + 0.0, 1.9, 0]); gRao.add(g); R.push(g); });
  var ng = [[-5.0, 4.8], [-3.0, 5.4], [-0.8, 5.0], [1.6, 5.4], [3.6, 4.8], [5.4, 5.2]]; var nl = []; ng.forEach(function (p, i) { var t = chu(gDV, ['nguyên liệu', 'con người', 'côn trùng', 'thiết bị', 'dụng cụ vệ sinh', 'nhà xưởng'][i], 2.3, '#CFD8DC', [p[0], p[1], 0]); nl.push(t); });
  var s0 = chu(tt, '', 4.8, '#FFE082', [0, 0.1, 1.8]), s1 = chu(tt, '', 4.8, '#A5D6A7', [0, -0.5, 1.8]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, -0.2, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0, loai = ['hạt cát sạn', 'tóc, chỉ may', 'côn trùng', 'mảnh kim loại', 'dị vật rơi từ dụng cụ', 'mảnh trần, sàn'];
    sp.forEach(function (b, k) { b.position.x = -5.4 + ((tg * 0.6 + k * 3.2) % 12.8); });
    DV.forEach(function (g, k) { var on = k === s; g.visible = on; var f = ((tg * 0.45 + k * 0.17) % 1); var x0 = ng[s][0], t = f; g.position.set(x0 + (sp[0].position.x - x0) * 0 + (0.2 - x0) * 0, 4.2 - 2.8 * f, 0); var blocked = f > 0.55; g.position.x = ng[s][0] * (1 - f) + 0.0 * f; g.rotation.z = tg * 2 + k; });
    R.forEach(function (r, i) { r.visible = i === s; r.position.x = ng[s][0] * 0.4 - 0.5; r.scale.set(1, 1, 1); r.position.y = 3.2 - (1 - Math.sin(tg * 2) * 0.1); });
    s0.userData.viet('nguồn: ' + ['nguyên liệu', 'con người', 'côn trùng', 'thiết bị', 'dụng cụ vệ sinh', 'nhà xưởng'][s]); s1.userData.viet('chặn: ' + rao[s][0], '#A5D6A7');
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Dị vật theo nguồn và cách chặn', camera: { pos: [0.8, 4.8, 15.6], target: [0, 2.6, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Nguồn dị vật', min: 0, max: 5, buoc: 1, mac: 0, don: '', chu: function (v) { return ['nguyên liệu', 'con người', 'côn trùng', 'thiết bị', 'dụng cụ vệ sinh', 'nhà xưởng'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'sanpham', ten: 'Sản phẩm trên băng chuyền', obj: gSP, neo: [0, 1.8, 0.8], tach: [0, -0.8, 1.6], chucNang: 'Đối tượng cần bảo vệ khỏi mối nguy vật lý.' },
      { so: 2, id: 'divat', ten: 'Dị vật', obj: gDV, neo: [0.4, 4.2, 0.6], tach: [0, 1.6, 0], chucNang: 'Thủy tinh, kim loại, cát sạn, tóc, chỉ may, côn trùng, trang sức; có thể nhìn hoặc sờ thấy.' },
      { so: 3, id: 'rao', ten: 'Biện pháp chặn theo nguồn', obj: gRao, neo: [-3.0, 3.4, 1.0], tach: [-1.6, 0.8, 0], chucNang: 'Nguyên liệu: kiểm soát trước sản xuất; con người: bảo hộ, vệ sinh cá nhân, airshower; côn trùng: đèn, cửa, rèm, lưới, bẫy; thiết bị: bảo trì, che chắn; dụng cụ: dùng đồ phù hợp; nhà xưởng: kiểm tra trần, sàn, tường.' },
      { so: 4, id: 'bangchuyen', ten: 'Băng chuyền', obj: gBC, neo: [-5.4, 1.0, 0.6], tach: [-1.6, -0.6, 0], chucNang: 'Đường sản phẩm đi qua.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFCC80', 'Sản phẩm'], ['#B3E5FC', 'Dị vật']],
    buoc: [
      { ten: 'Dị vật có nhiều loại và nhiều nguồn', pha: [], bp: 'divat' },
      { ten: 'Phòng ngừa chia theo nguồn: nguyên liệu, con người, côn trùng, thiết bị, dụng cụ vệ sinh, nhà xưởng', pha: [], bp: 'rao' },
      { ten: 'Mỗi nguồn có biện pháp riêng để dị vật không rơi vào sản phẩm', pha: [], bp: 'sanpham' },
    ],
  };
};
