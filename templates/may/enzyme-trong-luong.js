/* Mô hình: CẮT PHẦN TIÊU HÓA ĐƯỢC RỒI CÂN PHẦN CÒN LẠI – bài D016, Cảnh 4.1. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['enzyme-trong-luong'] = function (T, ctx) {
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
  var gM = nhom(), gE = nhom(), gL = nhom(), gC = nhom(), tt = nhom();
  var bm = new T.Mesh(new T.CylinderGeometry(1.2, 0.9, 2.2, 24, 1, true), mo(0xE1F5FE, 0.25)); bm.position.set(-4.4, 1.6, 0); gM.add(bm); var dt = new T.Mesh(new T.CylinderGeometry(1.1, 0.85, 1.5, 24), mo(0xFFE0B2, 0.5)); dt.position.set(-4.4, 1.3, 0); gM.add(dt);
  var X = []; for (k = 0; k < 24; k++) { var c = U.box(0.22, 0.22, 0.22, k < 9 ? mP : k < 15 ? mDo : k < 20 ? mXam : mKem, [0, 0, 0]); gM.add(c); X.push(c); }
  var phe = new T.Mesh(new T.CylinderGeometry(1.0, 0.25, 1.6, 24, 1, true), mo(0xBBDEFB, 0.4)); phe.position.set(0.2, 2.4, 0); gL.add(phe); var gi = new T.Mesh(new T.CylinderGeometry(0.95, 0.95, 0.04, 24), mo(0xFFFFFF, 0.8)); gi.position.set(0.2, 2.2, 0); gL.add(gi);
  var can_ = U.box(3.0, 0.3, 2.0, mXam, [4.6, 0.55, 0]); gC.add(can_); var dia = new T.Mesh(new T.CylinderGeometry(0.9, 0.9, 0.1, 24), mLK); dia.position.set(4.6, 0.8, 0); gC.add(dia); var cs = [];
  for (k = 0; k < 6; k++) { var c2 = U.box(0.2, 0.2, 0.2, k < 3 ? mP : k < 5 ? mDo : mXam, [0, 0, 0]); gC.add(c2); cs.push(c2); }
  var EN = []; for (k = 0; k < 8; k++) { var e = new T.Mesh(new T.TorusGeometry(0.2, 0.09, 10, 20, 4.7), mTim); gE.add(e); EN.push(e); }
  chu(tt, '4 giờ, 37 °C', 3.0, '#FFE082', [-4.4, 3.5, 0]); chu(tt, 'lọc, rửa, sấy', 3.0, '#B3E5FC', [0.2, 4.2, 0]); chu(tt, 'cân cặn', 2.2, '#ECEFF1', [4.6, 2.9, 0]); var s0 = chu(tt, '', 5.6, '#FFE082', [0, 6.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.2, 0]));
  function capNhat(tg) {
    var u = (tg % 18) / 18, h = 1 - sm((u - 0.95) / 0.05), cat = sm((u - 0.1) / 0.25) * h, pr = sm((u - 0.38) / 0.12) * h, loc = sm((u - 0.55) / 0.15) * h, can = sm((u - 0.78) / 0.1) * h, tru = sm((u - 0.88) / 0.07) * h;
    X.forEach(function (c, k) { var tinhbot = k < 9, proteinK = k >= 9 && k < 15, a = k * 2.4;
      var o = [-4.4 + Math.cos(a) * 0.5, 0.9 + (k % 4) * 0.28, Math.sin(a) * 0.5 * 0.8];
      var an = tinhbot ? cat : 0; if (proteinK) an = pr * 0.6 + pr * 0.4 * 0; var toLoc = [0.2 + Math.cos(a) * 0.3, 2.3 + (k % 3) * 0.05, Math.sin(a) * 0.3], toCan = [4.6 + (k - 15) * 0.25 - 0.4, 0.95, 0.2 * Math.sin(k)];
      c.visible = !(tinhbot && cat > 0.9) && !(proteinK && pr > 0.9 && k < 12);
      var p = tron(o, toLoc, loc); if (k >= 15) p = tron(p, toCan, can); c.position.set(p[0], p[1] + Math.sin(tg * 2 + k) * 0.03, p[2]); });
    cs.forEach(function (c, k) { c.visible = can > 0.9 && tru < 0.5 || (k >= 3 && tru < 0.9 && can > 0.9); c.position.set(4.6 + (k - 2.5) * 0.28, 0.95 + 0.0, 0.6 * (k % 2 ? 1 : -1)); });
    cs.forEach(function (c, k) { c.visible = can > 0.9 && (k < 3 || tru < 0.5); });
    EN.forEach(function (e, k) { var a = tg * 1.5 + k; e.visible = cat < 0.95 || (pr > 0.05 && pr < 0.95); e.position.set(-4.4 + Math.cos(a) * 1.0, 1.0 + (k % 3) * 0.5, Math.sin(a) * 0.8); e.rotation.y = -a; e.material = (u > 0.38 ? mDo : mTim); });
    s0.userData.viet(u < 0.35 ? '1. enzyme cắt tinh bột' : u < 0.55 ? '2. protease cắt protein' : u < 0.78 ? '3. lọc, rửa, sấy phần không tan' : tru < 0.5 ? '4. cân cặn' : '5. trừ protein và tro');
  }
  capNhat(0);
  return {
    ten: 'Phương pháp enzyme–trọng lượng', camera: { pos: [0.6, 5.0, 14.8], target: [0, 2.6, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'mau', ten: 'Mẫu thực phẩm', obj: gM, neo: [-4.4, 3.3, 0.8], tach: [-1.6, 0.6, 0], chucNang: 'Ủ 4 giờ ở 37 °C với hai enzyme cắt tinh bột thành đường nhỏ, rồi xử lý bằng protease.' },
      { so: 2, id: 'enzyme', ten: 'Enzyme', obj: gE, neo: [-2.6, 2.6, 1.0], tach: [-0.8, 1.0, 1.6], chucNang: 'Bắt chước enzyme tiêu hóa của ruột non.' },
      { so: 3, id: 'loc', ten: 'Lọc, rửa, sấy', obj: gL, neo: [0.2, 3.4, 0.8], tach: [0, 1.2, 0], chucNang: 'Phần không tan được lọc, rửa, sấy.' },
      { so: 4, id: 'can', ten: 'Cân cặn', obj: gC, neo: [4.6, 2.2, 0.6], tach: [1.6, 0.4, 0], chucNang: 'Cân phần còn lại rồi trừ protein và tro có trong cặn.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Chất xơ'], ['#E53935', 'Protein'], ['#607D8B', 'Tro']],
    buoc: [
      { ten: 'Ủ mẫu 4 giờ ở 37 °C với enzyme cắt tinh bột', pha: [], bp: 'mau' },
      { ten: 'Xử lý bằng protease', pha: [], bp: 'enzyme' },
      { ten: 'Lọc, rửa, sấy phần không tan', pha: [], bp: 'loc' },
      { ten: 'Cân cặn rồi trừ protein và tro', pha: [], bp: 'can' },
    ],
  };
};
