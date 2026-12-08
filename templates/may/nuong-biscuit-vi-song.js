/* Mô hình: NƯỚNG BISCUIT KẾT HỢP VI SÓNG – bài CNTP-Ngay15, Cảnh 5.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['nuong-biscuit-vi-song'] = function (T, ctx) {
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
  var gLo = nhom(), gVS = nhom(), gBanh = nhom(), gAm = nhom(), gNuoc = nhom(), tt = nhom(), NU = [];
  gLo.add(U.box(5.4, 3.0, 3.4, mo(0xB0BEC5, 0.28), [-4.0, 2.0, 0])); gLo.add(U.box(4.8, 0.14, 3.2, can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.7 }), [-4.0, 3.3, 0]));
  gVS.add(U.box(5.4, 3.0, 3.4, mo(0xCE93D8, 0.28), [3.6, 2.0, 0])); gVS.add(U.box(1.2, 0.8, 0.8, can(0x7B1FA2, { emissive: 0x4A148C, emissiveIntensity: 0.5 }), [3.6, 3.6, 0]));
  var bs = U.box(1.8, 0.28, 1.4, can(0xD7A86E), [-4.0, 1.0, 0]); gBanh.add(bs);
  gAm.add(U.box(0.6, 3.4, 0.6, mo(0xFFFFFF, 0.2), [0, 2.2, 3.0])); var bar = U.box(0.46, 1, 0.46, can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), [0, 0.5, 3.0]); bar.geometry.translate(0, 0.5, 0); gAm.add(bar);
  gAm.add(U.box(0.9, 0.04, 0.2, can(0xFFEE58), [0, 0.5 + 0.2 + 3.0 * 0.5 * 0.0 + 0.0, 3.0]));
  for (k = 0; k < 10; k++) { var n = U.sphere(0.1, mo(0x81D4FA, 0.8), [0, 0, 0]); gNuoc.add(n); NU.push(n); }
  var s0 = chu(tt, '', 4.4, '#FFE082', [0, 6.0, 0]), s1 = chu(tt, '', 4.8, '#A5D6A7', [0, 5.4, 0]), s2 = chu(tt, '', 3.0, '#81D4FA', [0, 4.7, 3.0]);
  chu(tt, 'nướng truyền thống', 3.0, '#FFAB91', [-4.0, 4.0, 0.8]); chu(tt, 'vi sóng', 2.0, '#CE93D8', [3.6, 4.0, 0.8]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0, am = s === 0 ? 0.9 : s === 1 ? 0.55 : 0.18;
    gBanh.position.x = s === 0 ? 0 : 7.6; bar.scale.y = 0.2 + 3.0 * am; bar.material.color.setHex(0x4FC3F7);
    NU.forEach(function (n, q) { var f = (tg * 0.8 + q / 10) % 1; n.visible = s < 2; n.position.set((s === 0 ? -4.0 : 3.6) + 0.8 * Math.cos(q * 2.4), 1.4 + f * (s === 1 ? 2.6 : 1.4), 0.5 * Math.sin(q * 3)); n.scale.setScalar(s === 1 ? 1.4 : 0.9); });
    s0.userData.viet(['nướng truyền thống', 'vi sóng 15–20 giây', 'xong: giữ nguyên màu'][s]); s1.userData.viet(['tới độ ẩm 10%', 'giảm ẩm xuống khoảng 2%', 'độ ẩm khoảng 2%'][s]); s2.userData.viet(['ẩm 10%', 'ẩm → 2%', 'ẩm 2%'][s]);
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Nướng biscuit kết hợp vi sóng', camera: { pos: [0, 4.4, 17.0], target: [0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Giai đoạn', min: 0, max: 2, buoc: 1, mac: 0, don: '', chu: function (v) { return ['nướng truyền thống', 'vi sóng 15–20 giây', 'sau vi sóng'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'lo', ten: 'Lò nướng truyền thống', obj: gLo, neo: [-4.0, 3.8, 1.2], tach: [-1.6, 0.8, 0], chucNang: 'Giai đoạn đầu nướng truyền thống tới độ ẩm 10%.' },
      { so: 2, id: 'visong', ten: 'Buồng vi sóng', obj: gVS, neo: [3.6, 3.8, 1.2], tach: [1.6, 0.8, 0], chucNang: 'Giai đoạn sau nướng vi sóng rất nhanh, chỉ khoảng 15–20 giây, để giảm độ ẩm mà không làm thay đổi màu sản phẩm.' },
      { so: 3, id: 'banh', ten: 'Bánh biscuit', obj: gBanh, neo: [0, 1.6, 1.2], tach: [0, -1.0, 1.6], chucNang: 'Độ ẩm biscuit sau nướng phải xấp xỉ 2%; vừa tiết kiệm năng lượng vừa cải thiện chất lượng.' },
      { so: 4, id: 'am', ten: 'Thanh độ ẩm', obj: gAm, neo: [0, 3.8, 3.4], tach: [1.6, 0.4, 0], chucNang: 'Độ ẩm tụt từ 10% xuống khoảng 2%.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#81D4FA', 'Hơi nước']],
    buoc: [
      { ten: 'Nướng truyền thống tới độ ẩm 10%', pha: [], bp: 'lo' },
      { ten: 'Chuyển sang vi sóng 15–20 giây', pha: [], bp: 'visong' },
      { ten: 'Độ ẩm xuống khoảng 2% mà màu không đổi, tiết kiệm năng lượng', pha: [], bp: 'am' },
    ],
  };
};
