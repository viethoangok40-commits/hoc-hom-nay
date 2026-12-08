/* Mô hình: NƯỚNG NHẬN NHIỆT BA CÁCH – bài CNTP-Ngay15, Cảnh 4.2. Nguồn: giáo trình tr.262–263. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ba-co-che-nhan-nhiet-nuong'] = function (T, ctx) {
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
  var gLo = nhom(), gBX = nhom(), gDL = nhom(), gDN = nhom(), gBanh = nhom(), gNh = nhom(), tt = nhom(), BX = [], DL = [];
  gLo.add(U.box(0.5, 4.2, 4.0, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.6 }), [-4.6, 2.5, 0])); gLo.add(U.box(9.6, 0.3, 4.0, can(0x546E7A), [0, 4.6, 0])); gLo.add(U.box(9.6, 0.2, 4.0, can(0x546E7A), [0, 0.4, 0]));
  gDN.add(U.box(4.4, 0.16, 3.0, can(0x90A4AE, { metalness: 0.7, emissive: 0xFF6F00, emissiveIntensity: 0.0 }), [0.6, 1.0, 0])); var khay = gDN.children[0];
  var vo = U.box(2.6, 1.3, 2.2, can(0xD7A86E), [0.6, 1.8, 0]); gBanh.add(vo); var loi = U.box(1.4, 0.6, 1.0, can(0xFFE0B2, { emissive: 0xFF6F00, emissiveIntensity: 0.0 }), [0.6, 1.8, 0]); gBanh.add(loi);
  for (k = 0; k < 6; k++) { var b = U.sphere(0.12, can(0xFF5252, { emissive: 0xFF1744, emissiveIntensity: 0.9 }), [0, 0, 0]); gBX.add(b); BX.push(b); }
  for (k = 0; k < 8; k++) { var d = U.sphere(0.11, can(0xFFAB40, { emissive: 0xFF6D00, emissiveIntensity: 0.7 }), [0, 0, 0]); gDL.add(d); DL.push(d); }
  var setS = nhietKe(gNh, 6.0, 0.5), setC = nhietKe(gNh, 8.0, 0.5);
  gNh.add(U.box(0.7, 0.04, 0.2, can(0xFFEE58), [7.0, 1.7, 0])); chu(tt, '100 °C', 1.5, '#FFEE58', [7.0, 2.0, 0]); chu(tt, 'bề mặt 110–240 °C', 2.8, '#FFAB91', [6.0, 0.2, 0]); chu(tt, 'tâm', 1.0, '#FFF59D', [8.0, 0.2, 0]);
  var s0 = chu(tt, '', 4.6, '#FFE082', [1.0, 6.2, 0]), s1 = chu(tt, '', 4.6, '#A5D6A7', [1.0, 5.6, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.1, 0]));
  function capNhat(tg, e, val) {
    var t = val ? val.t : 6, fs = 0.96 * sm(t / 3), fc = 0.38 * (1 - Math.exp(-t / 4));
    BX.forEach(function (b, q) { var f = (tg * 0.8 + q / 6) % 1; b.position.set(-4.2 + f * 3.4, 1.4 + q * 0.28, 0.9 * Math.sin(q * 2.3)); });
    DL.forEach(function (d, q) { var a = tg * 0.9 + q * 0.8; d.position.set(0.6 + 2.1 * Math.cos(a), 3.6 + 0.3 * Math.sin(a), 1.2 * Math.sin(a + q)); });
    khay.material.emissiveIntensity = 0.6 * fs; vo.material.color.setRGB(0.84 - 0.25 * fs, 0.66 - 0.3 * fs, 0.43 - 0.28 * fs); loi.material.emissiveIntensity = 0.5 * fc / 0.38;
    setS(fs); setC(fc);
    s0.userData.viet('bề mặt: bức xạ, đối lưu, dẫn nhiệt'); s1.userData.viet('bên trong: dẫn nhiệt chậm, tâm ≤ 100 °C');
  }
  capNhat(0, 0, { t: 6 });
  return {
    ten: 'Bề mặt nhận nhiệt ba cách, tâm tăng chậm', camera: { pos: [3.0, 4.4, 16.4], target: [3.0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 't', nhan: 'Thời gian nướng', min: 0, max: 10, buoc: 0.5, mac: 6, don: '', chu: function (v) { return 'thời điểm ' + Math.round(v * 10) / 10; } }],
    boPhan: [
      { so: 1, id: 'thanh', ten: 'Thành lò nóng (bức xạ)', obj: gLo, neo: [-4.6, 4.8, 1.2], tach: [-1.6, 0.8, 0], chucNang: 'Bức xạ nhiệt từ thành thiết bị; nguyên liệu hấp thu rồi chuyển thành nhiệt.' },
      { so: 2, id: 'doiluu', ten: 'Không khí nóng (đối lưu)', obj: gDL, neo: [0.6, 4.2, 1.4], tach: [0, 1.0, 1.6], chucNang: 'Đối lưu do dòng không khí nóng chuyển động, thường dùng quạt thổi.' },
      { so: 3, id: 'khay', ten: 'Khay (dẫn nhiệt)', obj: gDN, neo: [0.6, 0.8, 1.8], tach: [0, -1.0, 1.6], chucNang: 'Dẫn nhiệt do bề mặt nguyên liệu tiếp xúc với bề mặt khay.' },
      { so: 4, id: 'banh', ten: 'Miếng bánh', obj: gBanh, neo: [0.6, 2.7, 1.2], tach: [1.6, 0.8, 0], chucNang: 'Vào bên trong nhiệt đi chủ yếu bằng dẫn nhiệt, độ dẫn nhiệt của thực phẩm rất thấp nên nhiệt vào tâm chậm; tâm không thể vượt 100 °C.' },
      { so: 5, id: 'nhiet', ten: 'Hai nhiệt kế', obj: gNh, neo: [7.0, 3.6, 0.6], tach: [1.6, 0.4, 0], chucNang: 'Bề mặt đạt xấp xỉ nhiệt độ không khí nóng trong lò (110–240 °C); tâm không vượt 100 °C ở áp suất khí quyển.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FF5252', 'Bức xạ'], ['#FFAB40', 'Không khí nóng']],
    buoc: [
      { ten: 'Bề mặt nhận nhiệt từ thành lò (bức xạ), không khí nóng (đối lưu) và khay (dẫn nhiệt)', pha: [], bp: 'doiluu' },
      { ten: 'Vào trong chủ yếu dẫn nhiệt và rất chậm', pha: [], bp: 'banh' },
      { ten: 'Bề mặt lên 110–240 °C còn tâm không vượt 100 °C', pha: [], bp: 'nhiet' },
    ],
  };
};
