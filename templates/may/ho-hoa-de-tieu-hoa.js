/* Mô hình: HỒ HÓA VÀ TIÊU HÓA – bài D014, Cảnh 4.3. Nguồn: Teng và cộng sự. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ho-hoa-de-tieu-hoa'] = function (T, ctx) {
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
  var gHat = nhom(), gEnz = nhom(), gBar = nhom(), tt = nhom(), E = [], BR = [];
  var hat = new T.Mesh(new T.SphereGeometry(1.8, 36, 24), can(0xFFF8E1, { transparent: true, opacity: 0.6 })); hat.position.set(-3.0, 3.0, 0); gHat.add(hat); var tt1 = new T.Mesh(new T.SphereGeometry(1, 28, 20), can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.4 })); tt1.position.set(-3.0, 3.0, 0); gHat.add(tt1);
  for (k = 0; k < 14; k++) { var e2 = U.sphere(0.2, can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.5 }), [0, 0, 0]); gEnz.add(e2); E.push(e2); }
  [['RDS', 0xEF5350, 2.4], ['SDS', 0xFFB74D, 3.4], ['RS', 0x66BB6A, 4.4]].forEach(function (b, q) { gBar.add(U.box(0.7, 3.4, 0.7, mo(0xFFFFFF, 0.15), [b[2] + 1.6, 2.2, 0])); var bar = U.box(0.56, 1, 0.56, can(b[1], { emissive: b[1], emissiveIntensity: 0.4 }), [b[2] + 1.6, 0.5, 0]); bar.geometry.translate(0, 0.5, 0); gBar.add(bar); BR.push(bar); chu(tt, b[0], 1.2, '#CFD8DC', [b[2] + 1.6, 4.3, 0]); });
  var s0 = chu(tt, '', 4.0, '#FFE082', [0.8, 6.2, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [0.8, 5.6, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var t = val ? Math.round(val.t) : 0, f = t / 5, tk = 1.0 - 0.9 * f;
    tt1.scale.setScalar(Math.max(0.1, tk)); hat.scale.setScalar(1 + 0.12 * f); E.forEach(function (e2, q) { var a = tg * 0.8 + q * 0.9, r = 2.0 + 0.5 * Math.sin(q) - 0.7 * f * (q % 2); e2.position.set(-3.0 + Math.cos(a) * r, 3.0 + Math.sin(a * 1.3) * r * 0.8, Math.sin(a * 0.7 + q) * 0.8); e2.scale.setScalar(0.7 + 0.8 * f); });
    BR[0].scale.y = 0.4 + 2.4 * (0.15 + 0.7 * f); BR[1].scale.y = 0.4 + 2.4 * (0.45 - 0.25 * f); BR[2].scale.y = 0.4 + 2.4 * (0.4 - 0.3 * f);
    s0.userData.viet('gia nhiệt ' + Math.round(60 + t * 3.2) + ' °C'); s1.userData.viet(f < 0.3 ? 'còn nhiều tinh thể: tiêu hóa chậm' : f > 0.7 ? 'ít tinh thể: RDS cao, dễ tiêu' : 'tinh thể giảm, RDS tăng dần');
  }
  capNhat(0, 0, { t: 0 });
  return {
    ten: 'Hồ hóa nhiều thì phần tiêu hóa nhanh tăng', camera: { pos: [1.4, 4.4, 14.0], target: [1.2, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 't', nhan: 'Nhiệt độ gia nhiệt', min: 0, max: 5, buoc: 1, mac: 0, don: '', chu: function (v) { return Math.round(60 + Math.round(v) * 3.2) + ' °C'; } }],
    boPhan: [
      { so: 1, id: 'hat', ten: 'Hạt tinh bột và phần tinh thể', obj: gHat, neo: [-3.0, 5.0, 1.2], tach: [-1.6, 0.8, 0], chucNang: 'Hồ hóa phá tinh thể nên hạt dễ bị amylase tấn công hơn.' },
      { so: 2, id: 'enzyme', ten: 'Enzyme amylase', obj: gEnz, neo: [-3.0, 1.4, 1.2], tach: [0, -0.8, 1.6], chucNang: 'Tinh bột sau hồ hóa trở nên dễ bị amylase tấn công.' },
      { so: 3, id: 'thanh', ten: 'Ba thanh RDS, SDS, RS', obj: gBar, neo: [4.6, 4.4, 0.8], tach: [1.6, 0.4, 0], chucNang: 'Khi nhiệt độ tăng, phần tinh bột tiêu hóa nhanh (RDS) tăng, phần tiêu hóa chậm (SDS) và kháng (RS) giảm; RDS tương quan nghịch với độ tinh thể tương đối và ΔH.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'RDS'], ['#FFB74D', 'SDS'], ['#66BB6A', 'RS']],
    buoc: [
      { ten: 'Gia nhiệt tăng thì phần tinh thể trong hạt thu nhỏ', pha: [], bp: 'hat' },
      { ten: 'Hạt đã hồ hóa dễ bị amylase tấn công hơn', pha: [], bp: 'enzyme' },
      { ten: 'RDS tăng, SDS và RS giảm (tương quan trên sáu điểm, chưa phải nhân quả)', pha: [], bp: 'thanh' },
    ],
  };
};
