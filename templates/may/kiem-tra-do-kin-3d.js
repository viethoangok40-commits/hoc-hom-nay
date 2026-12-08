/* Mô hình: KIỂM TRA ĐỘ KÍN BẰNG HÚT CHÂN KHÔNG – bài CNTP-Ngay12, Cảnh 3.4. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['kiem-tra-do-kin-3d'] = function (T, ctx) {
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
  var gBinh = nhom(), gHop = nhom(), gBot = nhom(), gBom = nhom(), tt = nhom(), B = [];
  var bell = new T.Mesh(new T.CylinderGeometry(3.2, 3.2, 5.0, 40, 1, true), mo(0xE3F2FD, 0.2)); bell.position.set(-1, 3.0, 0); gBinh.add(bell);
  var top = new T.Mesh(new T.CylinderGeometry(3.2, 3.2, 0.14, 40), mo(0xE3F2FD, 0.45)); top.position.set(-1, 5.5, 0); gBinh.add(top);
  var nuoc = new T.Mesh(new T.CylinderGeometry(3.1, 3.1, 3.4, 40), mo(0x4FC3F7, 0.35)); nuoc.position.set(-1, 2.15, 0); gBinh.add(nuoc);
  var hop = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, 1.6, 32), can(0xB0BEC5, { metalness: 0.85, roughness: 0.3 })); hop.position.set(-1, 1.2, 0); gHop.add(hop);
  var rim = new T.Mesh(new T.TorusGeometry(1.1, 0.07, 8, 32), can(0x90A4AE, { metalness: 0.9 })); rim.rotation.x = Math.PI / 2; rim.position.set(-1, 2.0, 0); gHop.add(rim);
  for (k = 0; k < 12; k++) { var b = U.sphere(0.12, mo(0xFFFFFF, 0.75), [0, 0, 0]); gBot.add(b); B.push(b); }
  gBom.add(U.box(2.0, 1.4, 1.4, can(0x546E7A), [6.2, 1.0, 0])); gBom.add(U.tube([-1, 5.6, 0], [-1, 6.2, 0], 0.12, can(0x78909C))); gBom.add(U.tube([-1, 6.2, 0], [6.2, 6.2, 0], 0.12, can(0x78909C))); gBom.add(U.tube([6.2, 6.2, 0], [6.2, 1.7, 0], 0.12, can(0x78909C)));
  var gau = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.1, 28), can(0xECEFF1)); gau.rotation.x = Math.PI / 2; gau.position.set(6.2, 1.1, 0.75); gBom.add(gau);
  var kim = U.box(0.05, 0.4, 0.04, can(0xE53935), [6.2, 1.1, 0.82]); kim.geometry.translate(0, 0.2, 0); gBom.add(kim);
  chu(tt, 'bơm chân không', 3.0, '#CFD8DC', [6.2, 2.5, 0]); chu(tt, 'hút tới 500 torr', 3.4, '#FFE082', [6.2, 3.1, 0]);
  var s0 = chu(tt, '', 5.0, '#FFE082', [-1, 7.2, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [-1, 6.6, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var s = val ? Math.round(val.s) : 1; kim.rotation.z = -Math.PI * 0.85 * Math.min(1, (tg % 9) / 3);
    B.forEach(function (b, q) {
      if (s === 1) { var f = (tg * 0.8 + q / 12) % 1; b.visible = true; b.position.set(-0.1 + 0.05 * Math.sin(q * 3), 2.0 + f * 1.8, 0.05 * Math.cos(q)); b.scale.setScalar(0.7 + 0.5 * f); }
      else if (s === 2 && q < 3) { var c = Math.floor(tg * 0.5 + q / 3), f2 = (tg * 0.5 + q / 3) % 1, a = rnd(c * 3 + q) * 6.28; b.visible = f2 < 0.8; b.position.set(-1 + 0.95 * Math.cos(a), 1.5 + f2 * 2.3, 0.95 * Math.sin(a)); b.scale.setScalar(0.8); }
      else b.visible = false;
    });
    s0.userData.viet(['hộp kín: không có bọt', 'hở: bọt đều, cùng chỗ', 'bọt lẻ tẻ: chưa là hở'][s]); s1.userData.viet('nước 40–45 °C ngập hộp');
  }
  capNhat(0, 0, { s: 1 });
  return {
    ten: 'Kiểm tra độ kín bằng hút chân không', camera: { pos: [1.6, 4.4, 15.2], target: [1.6, 3.2, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 's', nhan: 'Kết quả quan sát', min: 0, max: 2, buoc: 1, mac: 1, don: '', chu: function (v) { return ['hộp kín', 'hộp hở', 'bọt lẻ tẻ'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'binh', ten: 'Bình chân không và nước', obj: gBinh, neo: [-1, 4.2, 3.0], tach: [-1.6, 0.6, 0], chucNang: 'Cho 1–3 hộp vào bình thủy tinh của máy, rót nước vừa sôi 15 phút đã làm nguội đến 40–45 °C cho ngập hộp, đậy kín.' },
      { so: 2, id: 'hop', ten: 'Hộp cần kiểm tra', obj: gHop, neo: [-1, 2.0, 1.4], tach: [-1.6, -0.6, 0], chucNang: 'Chùi kỹ hộp bằng khăn tẩm xăng, nhất là mối ghép.' },
      { so: 3, id: 'bot', ten: 'Bọt khí', obj: gBot, neo: [-0.1, 3.4, 0.8], tach: [1.6, 0.6, 0], chucNang: 'Bọt phun ra hàng loạt hoặc đều đặn ở cùng một chỗ là hở; bọt lẻ tẻ không phải dấu hiệu hở.' },
      { so: 4, id: 'bom', ten: 'Bơm chân không', obj: gBom, neo: [6.2, 1.8, 0.8], tach: [1.6, 0.4, 0], chucNang: 'Hút tới độ chân không 500 torr (phương pháp trọng tài, dùng cho bao bì sắt và thủy tinh).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFFFFF', 'Bọt khí'], ['#4FC3F7', 'Nước']],
    buoc: [
      { ten: 'Chùi hộp, đặt vào bình và rót nước 40–45 °C cho ngập hộp', pha: [], bp: 'binh' },
      { ten: 'Hút chân không tới 500 torr', pha: [], bp: 'bom' },
      { ten: 'Bọt phun đều ở cùng một chỗ là hở; bọt lẻ tẻ không phải dấu hiệu hở', pha: [], bp: 'bot' },
    ],
  };
};
