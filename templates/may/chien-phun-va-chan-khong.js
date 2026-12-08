/* Mô hình: CHIÊN PHUN VÀ CHIÊN CHÂN KHÔNG – bài CNTP-Ngay15, Cảnh 3.3. Nguồn: giáo trình tr.261. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['chien-phun-va-chan-khong'] = function (T, ctx) {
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
  var gPhun = nhom(), gCK = nhom(), gDauP = nhom(), gOxy = nhom(), tt = nhom(), DR = [], OX = [], SP = [];
  gPhun.add(U.box(10, 0.14, 3, mo(0xB0BEC5, 0.55), [0, 2.0, 0])); [-3.6, -1.2, 1.2, 3.6].forEach(function (x) { gPhun.add(U.box(1.2, 0.8, 1.2, can(0xFFCC80), [x, 2.5, 0])); });
  gPhun.add(U.box(10, 0.2, 3.2, can(0x546E7A), [0, 4.9, 0])); [-4, -2, 0, 2, 4].forEach(function (x) { var c = new T.Mesh(new T.ConeGeometry(0.28, 0.6, 14), can(0x90A4AE, { metalness: 0.7 })); c.rotation.x = Math.PI; c.position.set(x, 4.4, 0); gPhun.add(c); });
  gPhun.add(U.box(10, 0.3, 3.2, can(0x455A64), [0, 0.5, 0])); gPhun.add(U.tube([5.2, 0.5, 0], [6.4, 0.5, 0], 0.15, can(0x78909C))); gPhun.add(U.tube([6.4, 0.5, 0], [6.4, 5.0, 0], 0.15, can(0x78909C))); gPhun.add(U.tube([6.4, 5.0, 0], [5.0, 5.0, 0], 0.15, can(0x78909C)));
  for (k = 0; k < 30; k++) { var d = U.sphere(0.1, can(0xFFC107, { emissive: 0xFF8F00, emissiveIntensity: 0.6 }), [0, 0, 0]); gDauP.add(d); DR.push(d); }
  var ch = new T.Mesh(new T.CylinderGeometry(2.8, 2.8, 4.6, 40, 1, true), mo(0xCFD8DC, 0.3)); ch.position.set(-0.8, 2.6, 0); gCK.add(ch); var np = new T.Mesh(new T.CylinderGeometry(2.8, 2.8, 0.16, 40), can(0x90A4AE, { metalness: 0.8 })); np.position.set(-0.8, 4.95, 0); gCK.add(np);
  gCK.add(U.box(5.2, 1.2, 0, mo(0xFFC107, 0.5), [-0.8, 1.2, 0])); var dau2 = new T.Mesh(new T.CylinderGeometry(2.7, 2.7, 1.2, 36), mo(0xFFC107, 0.5)); dau2.position.set(-0.8, 1.2, 0); gCK.add(dau2);
  var gio = new T.Mesh(new T.CylinderGeometry(1.2, 1.0, 0.9, 20, 1, true), mo(0xB0BEC5, 0.7)); gio.position.set(-0.8, 1.3, 0); gCK.add(gio);
  gCK.add(U.tube([-0.8, 5.0, 0], [-0.8, 5.8, 0], 0.15, can(0x78909C))); gCK.add(U.tube([-0.8, 5.8, 0], [5.6, 5.8, 0], 0.15, can(0x78909C))); gCK.add(U.tube([5.6, 5.8, 0], [5.6, 2.4, 0], 0.15, can(0x78909C))); gCK.add(U.box(2.0, 1.6, 1.6, can(0x546E7A), [5.6, 1.6, 0]));
  for (k = 0; k < 14; k++) { var o = U.sphere(0.09, can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), [0, 0, 0]); gOxy.add(o); OX.push(o); }
  var s0 = chu(tt, '', 4.4, '#FFE082', [0.4, 7.0, 0]), s1 = chu(tt, '', 4.8, '#A5D6A7', [0.4, 6.4, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0; gPhun.visible = gDauP.visible = !s; gCK.visible = !!s; gOxy.visible = !!s;
    DR.forEach(function (d, q) { var f = (tg * 0.8 + q / 30) % 1, x = -4 + (q % 5) * 2; d.position.set(x + 0.2 * Math.sin(q * 5), 4.2 - f * 3.5, 0.6 * Math.sin(q * 2.7)); });
    OX.forEach(function (o, q) { o.visible = q < 3; var a = q * 2.1 + tg * 0.5; o.position.set(-0.8 + 1.6 * Math.cos(a), 3.2 + 0.9 * Math.sin(a * 1.4), 1.2 * Math.sin(a)); });
    s0.userData.viet(s ? 'chiên chân không' : 'chiên phun'); s1.userData.viet(s ? 'ít oxy, nhiệt độ chiên giảm' : 'xối dầu nóng, tuần hoàn');
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Chiên phun và chiên chân không', camera: { pos: [1.0, 4.4, 17.0], target: [1.0, 3.2, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Kiểu chiên', min: 0, max: 1, buoc: 1, mac: 0, don: '', chu: function (v) { return Math.round(v) ? 'chiên chân không' : 'chiên phun'; } }],
    boPhan: [
      { so: 1, id: 'phun', ten: 'Thiết bị chiên phun', obj: gPhun, neo: [-4.0, 5.2, 1.0], tach: [-1.6, 0.8, 0], chucNang: 'Băng chuyền lưới tuần hoàn mang nguyên liệu, dưới nắp có nhiều vòi phun; dầu chảy qua lưới được thu hồi bên dưới, lọc, hiệu chỉnh nhiệt độ rồi bơm lại vòi phun.' },
      { so: 2, id: 'dauphun', ten: 'Dầu phun xối', obj: gDauP, neo: [0, 3.6, 1.2], tach: [0, -1.0, 1.6], chucNang: 'Shortening gia nhiệt ở thiết bị trao đổi nhiệt rồi phun xối lên nguyên liệu; dùng phổ biến cho snack rau trái.' },
      { so: 3, id: 'chankhong', ten: 'Buồng chiên chân không', obj: gCK, neo: [-0.8, 5.2, 1.4], tach: [1.6, 0.8, 0], chucNang: 'Cấu tạo giống chiên bề sâu gián đoạn nhưng phần trên buồng chiên nối với hệ thống tạo chân không; thường dùng chiên rau trái.' },
      { so: 4, id: 'oxy', ten: 'Oxy còn lại', obj: gOxy, neo: [-0.8, 3.4, 1.6], tach: [-1.6, -0.6, 0], chucNang: 'Trong chân không oxy ít tiếp xúc với chất béo nên hạn chế hư hỏng do oxy hóa.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFC107', 'Dầu'], ['#4FC3F7', 'Oxy']],
    buoc: [
      { ten: 'Chiên phun: vòi xối dầu nóng lên băng chuyền lưới, dầu được thu hồi, lọc và bơm lại', pha: [], bp: 'phun' },
      { ten: 'Chiên chân không: buồng chiên nối bơm chân không', pha: [], bp: 'chankhong' },
      { ten: 'Chân không ít oxy và nhiệt độ chiên giảm nên hợp với rau trái', pha: [], bp: 'oxy' },
    ],
  };
};
