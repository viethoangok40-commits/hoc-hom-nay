/* Mô hình: ỨNG SUẤT LÊN THÀNH TẾ BÀO – bài CNTP-Ngay18, Cảnh 2.2. Nguồn: giáo trình tr.282. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ung-suat-thanh-te-bao'] = function (T, ctx) {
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
  var gTB = nhom(), gDa = nhom(), gKhi = nhom(), gRach = nhom(), tt = nhom(), CR = [];
  var vo = new T.Mesh(new T.SphereGeometry(2.2, 40, 28), can(0x66BB6A, { transparent: true, opacity: 0.35, depthWrite: false, emissive: 0x2E7D32, emissiveIntensity: 0.1 })); vo.position.set(0, 3.2, 0); gTB.add(vo);
  var da = new T.Mesh(new T.SphereGeometry(1, 36, 24), can(0xE1F5FE, { emissive: 0x81D4FA, emissiveIntensity: 0.4 })); da.position.set(0, 3.2, 0); gDa.add(da);
  var kh = new T.Mesh(new T.SphereGeometry(0.9, 24, 18), mo(0xFFFFFF, 0.5)); kh.position.set(0.9, 3.9, 0.4); gKhi.add(kh);
  for (k = 0; k < 6; k++) { var a = k * 1.05, c = U.tube([Math.cos(a) * 1.9, 3.2 + Math.sin(a) * 1.9, 0.5], [Math.cos(a) * 2.5, 3.2 + Math.sin(a) * 2.5, 0.8], 0.05, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.9 })); gRach.add(c); CR.push(c); }
  var s0 = chu(tt, '', 4.6, '#FFE082', [0, 6.6, 0]), s1 = chu(tt, '', 4.8, '#A5D6A7', [0, 6.0, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var kq = val ? Math.round(val.k) : 0, u = (tg % 8) / 8, f = sm(u / 0.5), r0 = [2.0, 1.8, 1.55][kq], rd = r0 * (1 + 0.029 * f), nhet = rd > 2.12, sc = nhet ? 1 + (rd - 2.12) * 0.9 : 1;
    da.scale.setScalar(Math.min(rd, 2.3)); vo.scale.setScalar(sc); vo.material.color.setHex(nhet && f > 0.8 ? 0xEF5350 : 0x66BB6A); vo.material.emissive.setHex(nhet && f > 0.8 ? 0xB71C1C : 0x2E7D32); vo.material.emissiveIntensity = nhet && f > 0.8 ? 0.6 : 0.1;
    kh.visible = kq > 0; kh.scale.setScalar(kq === 1 ? 0.5 : 1.0 - 0.2 * f); CR.forEach(function (c) { c.visible = nhet && f > 0.9; });
    s0.userData.viet(['tế bào đầy nước', 'tế bào còn ít khí', 'tế bào còn nhiều khí'][kq]); s1.userData.viet(nhet && f > 0.8 ? 'đá nở: ứng suất làm rách thành' : f > 0.5 ? 'đá nở vào chỗ trống' : 'nước bắt đầu kết tinh');
  }
  capNhat(0, 0, { k: 0 });
  return {
    ten: 'Đá nở tạo ứng suất lên thành tế bào', camera: { pos: [0.4, 4.0, 11.6], target: [0, 3.2, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'k', nhan: 'Độ đầy nước của tế bào', min: 0, max: 2, buoc: 1, mac: 0, don: '', chu: function (v) { return ['đầy nước', 'còn ít khí', 'còn nhiều khí'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'thanh', ten: 'Thành tế bào', obj: gTB, neo: [-2.2, 4.6, 1.2], tach: [-1.6, 0.8, 0], chucNang: 'Ứng suất do nước tăng thể tích khi kết tinh có thể phá vỡ cấu trúc thành tế bào.' },
      { so: 2, id: 'da', ten: 'Đá hình thành trong tế bào', obj: gDa, neo: [0, 3.2, 1.8], tach: [0, -1.0, 1.6], chucNang: 'Nước thành đá nở khoảng 9%; nếu tế bào đã đầy nước thì phần nở thêm không có chỗ để đi.' },
      { so: 3, id: 'khi', ten: 'Khoảng khí', obj: gKhi, neo: [0.9, 4.2, 1.0], tach: [1.6, 0.8, 0], chucNang: 'Khoảng khí nhận phần đá nở thêm nên thành tế bào ít bị đẩy (ý ở Cảnh 1.3).' },
      { so: 4, id: 'rach', ten: 'Chỗ thành rách', obj: gRach, neo: [2.0, 3.8, 1.0], tach: [1.6, -0.6, 0], chucNang: 'Khi ứng suất vượt sức chịu thành bị rách, dịch trong tế bào có thể thoát ra (kiến thức thêm).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Thành tế bào'], ['#E1F5FE', 'Đá']],
    buoc: [
      { ten: 'Nước trong tế bào kết tinh thành đá và nở ra', pha: [], bp: 'da' },
      { ten: 'Tế bào đầy nước thì đá nở đẩy lên thành tế bào, tạo ứng suất', pha: [], bp: 'thanh' },
      { ten: 'Ứng suất vượt sức chịu thì thành tế bào bị phá vỡ', pha: [], bp: 'rach' },
    ],
  };
};
