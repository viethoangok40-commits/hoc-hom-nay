/* Mô hình: BIỂU HIỆN CỦA THOÁI HÓA – bài D015, Cảnh 1.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['dau-hieu-thoai-hoa'] = function (T, ctx) {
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
  var gCoc = nhom(), gGel = nhom(), gN = nhom(), gEp = nhom(), tt = nhom();
  var coc = new T.Mesh(new T.CylinderGeometry(2.1, 2.1, 3.8, 48, 1, true), mo(0xE1F5FE, 0.18)); coc.position.set(-1.0, 2.35, 0); gCoc.add(coc); var day2 = new T.Mesh(new T.CylinderGeometry(2.12, 2.12, 0.14, 48), mXam); day2.position.set(-1.0, 0.45, 0); gCoc.add(day2);
  var mg = can(0xFFF3E0, { transparent: true, opacity: 0.35, roughness: 0.6 }); var gel = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 48), mg); gel.geometry.translate(0, 0.5, 0); gel.position.set(-1.0, 0.55, 0); gGel.add(gel);
  var nuoc = new T.Mesh(new T.CylinderGeometry(2.03, 2.03, 1, 48), mo(0x29B6F6, 0.55)); nuoc.geometry.translate(0, 0.5, 0); nuoc.position.set(-1.0, 3.1, 0); gN.add(nuoc);
  var giot = []; for (k = 0; k < 14; k++) { var d = U.sphere(0.1, mW, [0, 0, 0]); gN.add(d); giot.push(d); }
  var can_ = U.box(0.25, 2.2, 0.25, mXam, [0, 1.35, 0]), dau = new T.Mesh(new T.CylinderGeometry(0.6, 0.6, 0.25, 32), mLK); dau.position.set(0, 0.12, 0); var ep = nhom(); ep.add(can_); ep.add(dau); ep.position.set(-1.0, 4, 0); gEp.add(ep);
  var s0 = chu(tt, '', 5.0, '#FFE082', [3.8, 3.4, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var d = (val ? val.d : 0) / 100, h = 2.9 - 0.55 * d, r = 2.03 - 0.28 * d;
    gel.scale.set(r, h, r); mg.opacity = 0.32 + 0.63 * d;
    nuoc.position.y = 0.55 + h; nuoc.scale.y = Math.max(0.001, 0.5 * d); nuoc.visible = d > 0.05;
    giot.forEach(function (g, i) { var a = i * 0.45, f = (tg * 0.3 + i / 14) % 1; g.visible = d > 0.2; g.position.set(-1.0 + Math.cos(a * 3) * (r + 0.16), 0.6 + h * (0.2 + 0.8 * f), Math.sin(a * 3) * (r + 0.16)); });
    var nhip = Math.max(0, Math.sin(tg * 1.6)), lun = (0.9 - 0.72 * d) * nhip;
    ep.position.y = 0.55 + h + 0.5 * d + 0.55 * (1 - nhip) - lun;
    s0.userData.viet(d < 0.1 ? 'gel mềm, trong' : d < 0.55 ? 'đặc, đục hơn' : 'cứng, tiết nước');
  }
  capNhat(0, 0, { d: 0 });
  return {
    ten: 'Dấu hiệu thoái hóa', camera: { pos: [1.8, 6.2, 12.6], target: [0.6, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'd', nhan: 'Thời gian cất', min: 0, max: 100, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 10 ? 'vừa nấu' : v < 55 ? 'cất một thời gian' : 'cất lâu'; } }],
    boPhan: [
      { so: 1, id: 'gel', ten: 'Gel tinh bột', obj: gGel, neo: [-2.8, 2.2, 1.0], tach: [-1.8, 0, 0], chucNang: 'Độ nhớt, độ đục tăng và gel hình thành.' },
      { so: 2, id: 'nuoc', ten: 'Nước tiết ra (tách nước)', obj: gN, neo: [0.8, 3.5, 1.0], tach: [1.8, 0.6, 0], chucNang: 'Gel đẩy chất lỏng ra ngoài (syneresis).' },
      { so: 3, id: 'dauep', ten: 'Đầu ép thử độ cứng', obj: gEp, neo: [-1.0, 5.2, 0.3], tach: [0, 1.4, 0], chucNang: 'Độ cứng tăng nên ép khó lún hơn.' },
      { so: 4, id: 'coc', ten: 'Cốc', obj: gCoc, neo: [-3.1, 1.0, 0.6], tach: [0, -0.6, 2.0], chucNang: 'Chứa mẫu.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFF3E0', 'Gel'], ['#29B6F6', 'Nước']],
    buoc: [
      { ten: 'Hồ đặc và đục hơn, tạo gel', pha: [], bp: 'gel' },
      { ten: 'Gel đẩy nước ra ngoài', pha: [], bp: 'nuoc' },
      { ten: 'Độ cứng tăng', pha: [], bp: 'dauep' },
    ],
  };
};
