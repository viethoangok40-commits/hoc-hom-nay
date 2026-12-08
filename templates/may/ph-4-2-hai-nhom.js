/* Mô hình: MỐC pH 4,2 VÀ NHIỆT ĐỘ THANH TRÙNG – bài CNTP-Ngay12, Cảnh 5.3 và 5.4. Nguồn: slide. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ph-4-2-hai-nhom'] = function (T, ctx) {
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
  var gThuoc = nhom(), gSP = nhom(), gNh = nhom(), tt = nhom();
  function xp(p) { return -5.5 + (p - 3.4) / 1.6 * 8.4; }
  gThuoc.add(U.box(4.2, 0.22, 0.5, can(0x26A69A, { emissive: 0x00796B, emissiveIntensity: 0.3 }), [-3.4, 1.2, 0])); gThuoc.add(U.box(4.2, 0.22, 0.5, can(0xFFA726, { emissive: 0xE65100, emissiveIntensity: 0.3 }), [0.8, 1.2, 0]));
  gThuoc.add(U.box(0.09, 1.5, 0.6, can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.8 }), [xp(4.2), 1.5, 0]));
  chu(tt, 'pH 4,2', 1.8, '#EF9A9A', [xp(4.2), 0.4, 0]); chu(tt, 'chua: pH dưới 4,2', 3.6, '#80CBC4', [-3.4, 0.4, 0.2]); chu(tt, 'ít chua: pH trên 4,2', 3.8, '#FFCC80', [0.9, 0.4, 0.2]);
  var RG = [[4.0, 4.5, 120], [3.8, 3.9, 110], [3.7, 4.2, 120], [4.2, 4.9, 100]], bar = U.box(1, 0.3, 0.55, can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.5 }), [0, 2.0, 0]); gSP.add(bar);
  var setT = nhietKe(gNh, 5.4, 0.5); gNh.add(U.box(0.6, 0.04, 0.2, can(0xFFEE58), [5.8, 2.714, 0])); chu(tt, '100 °C', 1.5, '#FFEE58', [7.0, 2.714, 0]);
  var t112 = U.box(0.6, 0.04, 0.2, can(0xFFEE58), [5.8, 3.229, 0]); gNh.add(t112); var l112 = chu(tt, '112 °C', 1.5, '#FFEE58', [7.0, 3.229, 0]);
  var s0 = chu(tt, '', 4.6, '#FFE082', [-0.6, 5.9, 0]), s1 = chu(tt, '', 4.6, '#B0BEC5', [-0.6, 5.3, 0]), s2 = chu(tt, '', 5.0, '#A5D6A7', [-0.6, 4.7, 0]), s3 = chu(tt, '', 5.0, '#EF9A9A', [-0.6, 4.1, 0]);
  var NM = ['nước cà chua', 'mơ đóng hộp', 'salad dầu giấm', 'cà chua cô đặc'], PH = ['pH 4,0–4,5', 'pH 3,8–3,9', 'pH 3,7–4,2', 'pH trên 4,2'], TD = ['thanh trùng 120 °C', 'thanh trùng 110 °C', 'thanh trùng 112–120 °C', 'thanh trùng 100 °C'], GC = ['nằm hai bên mốc 4,2', 'chua mà vẫn 110 °C', 'chua mà vẫn 112–120 °C', 'trên 4,2 mà chỉ 100 °C'];
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0, r = RG[s]; bar.scale.x = Math.max(0.1, xp(r[1]) - xp(r[0])); bar.position.x = (xp(r[0]) + xp(r[1])) / 2;
    setT((r[2] - 60) / 70); t112.visible = l112.visible = s === 2;
    s0.userData.viet(NM[s]); s1.userData.viet(PH[s]); s2.userData.viet(TD[s]); s3.userData.viet(GC[s]);
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'Mốc pH 4,2 và nhiệt độ thanh trùng', camera: { pos: [0.8, 3.6, 15.0], target: [0.8, 2.6, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Sản phẩm', min: 0, max: 3, buoc: 1, mac: 0, don: '', chu: function (v) { return ['nước cà chua', 'mơ đóng hộp', 'salad dầu giấm', 'cà chua cô đặc'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'thuoc', ten: 'Thước pH và mốc 4,2', obj: gThuoc, neo: [-1.3, 1.2, 0.8], tach: [-1.6, 0.8, 0], chucNang: 'Mốc pH 4,2 chia hai nhóm: pH trên 4,2 phải thanh trùng trên 100 °C (tiệt trùng), pH dưới 4,2 thanh trùng ở 75 đến 100 °C.' },
      { so: 2, id: 'sanpham', ten: 'Khoảng pH của sản phẩm', obj: gSP, neo: [-0.6, 2.0, 0.8], tach: [0, 1.0, 1.6], chucNang: 'Nước cà chua 4,0–4,5 thanh trùng 120 °C; mơ 3,8–3,9 ở 110 °C; salad trộn dầu giấm 3,7–4,2 ở 112–120 °C; cà chua cô đặc trên 4,2 chỉ 100 °C.' },
      { so: 3, id: 'nhiet', ten: 'Nhiệt kế thanh trùng', obj: gNh, neo: [5.4, 2.4, 0.6], tach: [1.6, 0.4, 0], chucNang: 'Vạch 100 °C là mốc phân hai nhóm; salad có thêm vạch 112 °C là đầu khoảng nhiệt độ.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#26A69A', 'Nhóm chua'], ['#FFA726', 'Nhóm ít chua']],
    buoc: [
      { ten: 'Mốc pH 4,2 chia hai nhóm: dưới 4,2 thanh trùng 75–100 °C, trên 4,2 phải trên 100 °C', pha: [], bp: 'thuoc' },
      { ten: 'Mơ, salad và nước cà chua lệch khỏi quy tắc: pH thấp mà vẫn cần 110–120 °C', pha: [], bp: 'sanpham' },
      { ten: 'Cà chua cô đặc pH trên 4,2 lại chỉ cần 100 °C: phân nhóm chỉ là gần đúng', pha: [], bp: 'nhiet' },
    ],
  };
};
