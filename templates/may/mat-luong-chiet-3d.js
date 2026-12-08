/* Mô hình: MẤT LƯỠNG CHIẾT – bài D014, Cảnh 1.3. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['mat-luong-chiet-3d'] = function (T, ctx) {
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
  var gHat = nhom(), gCheo = nhom(), gKinh = nhom(), tt = nhom();
  var hat = new T.Mesh(new T.SphereGeometry(1.6, 40, 28), can(0xFFF8E1, { transparent: true, opacity: 0.85 })); hat.position.set(0, 3.2, 0); gHat.add(hat);
  var cr = nhom(); var m1 = U.box(3.6, 0.28, 0.1, can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 1.0, transparent: true }), [0, 0, 0]), m2b = U.box(0.28, 3.6, 0.1, can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 1.0, transparent: true }), [0, 0, 0]); cr.add(m1); cr.add(m2b); cr.position.set(0, 3.2, 1.7); cr.rotation.z = Math.PI / 4; gCheo.add(cr);
  var kinh = new T.Mesh(new T.CylinderGeometry(3.4, 3.4, 0.12, 40), mo(0x263238, 0.35)); kinh.rotation.x = Math.PI / 2; kinh.position.set(0, 3.2, -0.1); gKinh.add(kinh);
  var s0 = chu(tt, '', 4.4, '#FFE082', [0, 6.5, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [0, 5.9, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var h = val ? val.h : 0, sc = 1 + 0.5 * sm(h); hat.scale.setScalar(sc); cr.scale.setScalar(sc); var on = 1 - sm((h - 0.1) / 0.8); m1.material.opacity = on; m2b.material.opacity = on; cr.visible = on > 0.02; hat.material.color.setHex(h > 0.6 ? 0xFFE0B2 : 0xFFF8E1);
    s0.userData.viet(h < 0.05 ? 'hạt nguyên' : h > 0.95 ? 'hạt đã hồ hóa' : 'đang hồ hóa'); s1.userData.viet(on > 0.5 ? 'còn lưỡng chiết: trật tự tinh thể còn' : on > 0.02 ? 'lưỡng chiết mờ dần' : 'mất lưỡng chiết: trật tự đã mất');
  }
  capNhat(0, 0, { h: 0 });
  return {
    ten: 'Mất lưỡng chiết khi hạt hồ hóa', camera: { pos: [0.4, 4.2, 11.0], target: [0, 3.2, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'h', nhan: 'Mức hồ hóa', min: 0, max: 1, buoc: 0.05, mac: 0, don: '', chu: function (v) { return v < 0.05 ? 'hạt nguyên' : v > 0.95 ? 'đã hồ hóa' : 'đang hồ hóa'; } }],
    boPhan: [
      { so: 1, id: 'hat', ten: 'Hạt tinh bột', obj: gHat, neo: [-1.8, 4.6, 1.2], tach: [-1.6, 0.8, 0], chucNang: 'Hạt không tan trong nước lạnh; khi nung nóng trong nước, hạt hấp thụ nước và trương lên.' },
      { so: 2, id: 'cheo', ten: 'Chữ thập sáng (lưỡng chiết)', obj: gCheo, neo: [0, 3.2, 1.8], tach: [1.6, 0.8, 0], chucNang: 'Tính lưỡng chiết biến mất khi trật tự tinh thể bị phá, một chỉ báo rõ ràng của hồ hóa.' },
      { so: 3, id: 'kinh', ten: 'Trường nhìn kính hiển vi', obj: gKinh, neo: [3.2, 3.2, 0.4], tach: [1.6, -0.6, 0], chucNang: 'Quan sát dưới kính hiển vi; nhiệt độ mất lưỡng chiết được gọi là nhiệt độ hồ hóa.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFFFFF', 'Lưỡng chiết'], ['#FFF8E1', 'Hạt']],
    buoc: [
      { ten: 'Hạt tinh bột nguyên còn lưỡng chiết', pha: [], bp: 'cheo' },
      { ten: 'Nung nóng trong nước thì hạt trương lên', pha: [], bp: 'hat' },
      { ten: 'Trật tự tinh thể bị phá nên lưỡng chiết biến mất', pha: [], bp: 'kinh' },
    ],
  };
};
