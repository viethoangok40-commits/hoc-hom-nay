/* Mô hình: PRP, OPRP VÀ CCP – bài CNTP-Ngay16, Cảnh 3.1 đến 3.3. Nguồn: FSA và NQA. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['prp-oprp-ccp-3d'] = function (T, ctx) {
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
  var gPRP = nhom(), gOP = nhom(), gCCP = nhom(), gBC = nhom(), gMN = nhom(), tt = nhom(), HZ = [];
  var hall = U.box(14, 4.4, 4.0, mo(0x80CBC4, 0.14), [0, 2.4, 0]); gPRP.add(hall); [-7, 7].forEach(function (x) { gPRP.add(U.box(0.12, 4.4, 4.0, can(0x26A69A, { emissive: 0x00796B, emissiveIntensity: 0.2 }), [x, 2.4, 0])); }); gPRP.add(U.box(14, 0.12, 4.0, can(0x26A69A, { emissive: 0x00796B, emissiveIntensity: 0.2 }), [0, 4.6, 0]));
  gBC.add(U.box(13, 0.25, 1.8, can(0x546E7A), [0, 0.6, 0]));
  function cong(g, x, c) { [-0.9, 0.9].forEach(function (d) { g.add(U.box(0.2, 2.4, 0.3, can(c, { emissive: c, emissiveIntensity: 0.3 }), [x + d, 1.9, 0])); }); g.add(U.box(2.0, 0.25, 0.3, can(c, { emissive: c, emissiveIntensity: 0.3 }), [x, 3.2, 0])); }
  cong(gOP, -2.0, 0xFFA726); cong(gCCP, 2.8, 0xEF5350);
  var mat = U.sphere(0.28, can(0xFFE082, { emissive: 0xFFC107, emissiveIntensity: 0.6 }), [-2.0, 3.8, 0.0]); gOP.add(mat); var dong = U.box(0.7, 0.7, 0.2, can(0xECEFF1), [2.8, 3.9, 0]); gCCP.add(dong); var kim = U.box(0.4, 0.06, 0.06, can(0xE53935), [2.8, 3.9, 0.15]); gCCP.add(kim);
  for (k = 0; k < 10; k++) { var h = U.sphere(0.17, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.6 }), [0, 1.0, 0]); gMN.add(h); HZ.push(h); }
  var s0 = chu(tt, '', 4.0, '#FFE082', [0, 6.6, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [0, 6.0, 0]), s2 = chu(tt, '', 5.0, '#B0BEC5', [0, 5.4, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 0;
    hall.material.opacity = s === 0 ? 0.32 : 0.1; gOP.scale.setScalar(s === 1 ? 1.1 : 1); gCCP.scale.setScalar(s === 2 ? 1.1 : 1);
    gOP.children.forEach(function (c) { if (c.material && c.material.emissiveIntensity != null) c.material.emissiveIntensity = s === 1 ? 0.9 : 0.15; }); gCCP.children.forEach(function (c) { if (c.material && c.material.emissiveIntensity != null) c.material.emissiveIntensity = s === 2 ? 0.9 : 0.15; });
    HZ.forEach(function (h, q) { var f = (tg * 0.2 + q / 10) % 1, x = -6.4 + 12.8 * f; h.position.set(x, 1.0 + 0.1 * Math.sin(q + tg * 3), 0.5 * Math.sin(q * 2)); h.scale.setScalar(s === 1 && x > -2 ? 0.55 : s === 2 && x > 2.8 ? 0.2 : 1); });
    kim.rotation.z = Math.sin(tg * 1.5) * 0.8;
    s0.userData.viet(['PRP: nền vệ sinh chung', 'OPRP: biện pháp vận hành', 'CCP: điểm kiểm soát tới hạn'][s]);
    s1.userData.viet(['không riêng mối nguy nào', 'cho một mối nguy đáng kể', 'cho một mối nguy đáng kể'][s]);
    s2.userData.viet(['không có tiêu chí', 'tiêu chí hành động: đo hoặc quan sát', 'giới hạn tới hạn đo được'][s]);
  }
  capNhat(0, 0, { s: 0 });
  return {
    ten: 'PRP, OPRP và CCP trên cùng một dây chuyền', camera: { pos: [0.4, 4.8, 17.2], target: [0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Lớp kiểm soát', min: 0, max: 2, buoc: 1, mac: 0, don: '', chu: function (v) { return ['PRP', 'OPRP', 'CCP'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'prp', ten: 'PRP (nhà xưởng bao quanh)', obj: gPRP, neo: [-6.6, 4.8, 1.8], tach: [-1.6, 0.8, 0], chucNang: 'PRP tạo môi trường cho thực phẩm an toàn, không đặc hiệu cho mối nguy nào, không có tiêu chí; thuộc điều 8.2.' },
      { so: 2, id: 'oprp', ten: 'OPRP', obj: gOP, neo: [-2.0, 3.6, 1.0], tach: [0, 1.0, 1.6], chucNang: 'Biện pháp kiểm soát phân tích mối nguy chọn ra cho một mối nguy đáng kể, được theo dõi bằng tiêu chí hành động đo hoặc quan sát.' },
      { so: 3, id: 'ccp', ten: 'CCP', obj: gCCP, neo: [2.8, 3.6, 1.0], tach: [1.6, 0.8, 0], chucNang: 'Kiểm soát mối nguy đáng kể với giới hạn tới hạn đo được; khi mất kiểm soát sản phẩm được xử lý theo cách định sẵn.' },
      { so: 4, id: 'bangchuyen', ten: 'Dây chuyền', obj: gBC, neo: [-6.0, 0.6, 1.2], tach: [-1.6, -0.6, 0], chucNang: 'Đường đi của sản phẩm và mối nguy.' },
      { so: 5, id: 'mongu', ten: 'Hạt mối nguy', obj: gMN, neo: [0, 1.6, 1.0], tach: [0, -0.6, 1.6], chucNang: 'Mối nguy đi theo dây chuyền qua các lớp kiểm soát.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#26A69A', 'PRP'], ['#FFA726', 'OPRP'], ['#EF5350', 'CCP']],
    buoc: [
      { ten: 'PRP bao quanh cả dây chuyền, không riêng mối nguy nào và không có tiêu chí', pha: [], bp: 'prp' },
      { ten: 'OPRP kiểm soát một mối nguy đáng kể bằng tiêu chí hành động đo hoặc quan sát', pha: [], bp: 'oprp' },
      { ten: 'CCP có giới hạn tới hạn đo được và cách xử lý sản phẩm định sẵn khi mất kiểm soát', pha: [], bp: 'ccp' },
    ],
  };
};
