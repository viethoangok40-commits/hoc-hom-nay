/* Mô hình: NHIỆT TRỞ CỦA THÀNH BAO BÌ – bài CNTP-Ngay14, Cảnh 1.1. Nguồn: giáo trình Lê Mỹ Hồng, bảng 4.9. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['nhiet-tro-thanh-bao-bi'] = function (T, ctx) {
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
  var gThanh = nhom(), gNhiet = nhom(), gTP = nhom(), tt = nhom(), H = [];
  var tay = U.box(0.12, 3.6, 2.4, can(0xB0BEC5, { metalness: 0.85, roughness: 0.3 }), [0, 2.4, 0]), tk = U.box(1.2, 3.6, 2.4, mo(0xB3E5FC, 0.55), [0, 2.4, 0]); gThanh.add(tay); gThanh.add(tk);
  gTP.add(U.box(3.2, 3.6, 2.4, can(0xFFCC80), [2.4, 2.4, 0]));
  for (k = 0; k < 10; k++) { var h = U.sphere(0.13, can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.9 }), [0, 0, 0]); gNhiet.add(h); H.push(h); }
  var s0 = chu(tt, '', 5.0, '#FFE082', [0.8, 5.6, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [0.8, 5.05, 0]), s2 = chu(tt, '', 5.0, '#EF9A9A', [0.8, 4.5, 0]);
  chu(tt, 'môi trường nóng', 2.6, '#FFAB91', [-3.0, 0.3, 1.5]); chu(tt, 'thực phẩm', 2.0, '#FFE0B2', [2.4, 0.3, 1.5]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0, v = s ? 0.12 : 0.9;
    tay.visible = !s; tk.visible = !!s; tk.position.x = 0;
    H.forEach(function (h, q) { var f = (tg * v + q / 10) % 1, x = -3.2 + f * 4.6; if (s && x > -0.6) { x = -0.6 + (x + 0.6) * 0.15; } h.position.set(x, 1.2 + (q % 5) * 0.55, 0.4 * Math.sin(q * 2)); });
    s0.userData.viet(s ? 'thủy tinh: dày 2–6 mm' : 'sắt tây: dày 0,24–0,26 mm'); s1.userData.viet(s ? 'λ 0,6–0,9 W/m·°C' : 'λ 46–52 W/m·°C'); s2.userData.viet(s ? 'nhiệt trở lớn, t₁ dài' : 'nhiệt trở nhỏ');
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Nhiệt trở của thành sắt tây và thủy tinh', camera: { pos: [0.8, 4.0, 13.4], target: [0.8, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Vật liệu thành hộp', min: 0, max: 1, buoc: 1, mac: 0, don: '', chu: function (v) { return Math.round(v) ? 'thủy tinh' : 'sắt tây'; } }],
    boPhan: [
      { so: 1, id: 'thanh', ten: 'Thành bao bì', obj: gThanh, neo: [0, 4.4, 1.4], tach: [-1.6, 0.8, 0], chucNang: 'Nhiệt phải vượt qua nhiệt trở của thành bao bì, bằng độ dày chia hệ số dẫn nhiệt của vật liệu.' },
      { so: 2, id: 'nhiet', ten: 'Dòng nhiệt', obj: gNhiet, neo: [-1.6, 2.4, 0.8], tach: [-1.6, 0.4, 0], chucNang: 'Nhiệt truyền dần từ môi trường qua bao bì vào lớp sản phẩm ngoài rồi mới vào tâm hộp.' },
      { so: 3, id: 'thucpham', ten: 'Thực phẩm trong hộp', obj: gTP, neo: [2.4, 4.4, 1.4], tach: [1.6, 0.8, 0], chucNang: 'Khu vực trung tâm hộp không nóng ngay tới nhiệt độ thanh trùng; khoảng thời gian này là thời gian truyền nhiệt t₁.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FF7043', 'Dòng nhiệt'], ['#FFCC80', 'Thực phẩm']],
    buoc: [
      { ten: 'Nhiệt từ môi trường phải qua thành bao bì', pha: [], bp: 'nhiet' },
      { ten: 'Sắt tây mỏng và dẫn nhiệt tốt nên nhiệt trở nhỏ', pha: [], bp: 'thanh' },
      { ten: 'Thủy tinh dày hơn và dẫn nhiệt kém hơn nên nhiệt trở lớn, thời gian truyền nhiệt dài', pha: [], bp: 'thucpham' },
    ],
  };
};
