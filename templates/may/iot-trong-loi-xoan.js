/* Mô hình: IOT VÀO LÕI XOẮN AMYLOSE CHO MÀU XANH TÍM; AMYLOPECTIN GIỮ KÉM – bài D013, Cảnh 4.1 (thay "iot-amylose-amylopectin"). NGUỒN BÀI (Smith): amylose xoắn lõi rỗng giữ iot thành phức xanh tím; nhánh α-1,6 phá xoắn nên màu chỉ nâu đỏ kém đậm. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['iot-trong-loi-xoan'] = function (T, ctx) {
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
  var gX = new T.Group(), gI = new T.Group(), gP = new T.Group(), gM = new T.Group(), tt = new T.Group();
  var PA = []; for (k = 0; k < 19; k++) PA.push(xoan(k, -5.6, 4.4, 1.0, 1.7)); chuoi(gX, PA, mL, 0.28);
  var iot = []; var mI = can(0x7E57C2, { emissive: 0x4527A0, emissiveIntensity: 0.6 }); for (k = 0; k < 6; k++) { var s = U.sphere(0.26, mI, [0, 0, 0]); gI.add(s); iot.push(s); }
  for (var n = 0; n < 3; n++) { var x0 = -5.4 + n * 2.0; var ds = []; for (k = 0; k < 6; k++) ds.push(xoan(k, x0, 1.7, 0.6, 1.1)); chuoi(gP, ds, mP, 0.22); var br = [ds[3]]; for (i = 1; i <= 4; i++) br.push([ds[3][0] + i * 0.28, ds[3][1] - i * 0.12, ds[3][2] + i * 0.36]); chuoi(gP, br, mNh, 0.2); if (n) lk(gP, [x0 - 0.9, 1.7, 0.3], ds[0]); }
  var iot2 = []; for (k = 0; k < 4; k++) { var s2 = U.sphere(0.24, mI, [0, 0, 0]); gP.add(s2); iot2.push(s2); }
  function ong(y) { var o = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, 2.2, 32, 1, true), mo(0xCFE8F5, 0.22)); o.position.set(3.6, y, 0); gM.add(o); var m = mo(0xFFF3C4, 0.6), d = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 1.7, 32), m); d.position.set(3.6, y - 0.2, 0); gM.add(d); return m; }
  var m1 = ong(4.4), m2 = ong(1.7);
  var s1 = nhan('xanh tím', 2.6, '#B39DDB'); s1.position.set(5.6, 4.4, 0); gM.add(s1); var s3 = nhan('nâu đỏ nhạt', 3.0, '#FFAB91'); s3.position.set(5.7, 1.7, 0); gM.add(s3);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.4, 0]));
  var vang = new T.Color(0xFFF3C4), tim = new T.Color(0x311B92), nau = new T.Color(0xB5603C);
  function capNhat(tg) {
    var u = (tg % 14) / 14, f = sm((u - 0.2) / 0.35) * (1 - sm((u - 0.94) / 0.06));
    if (tg === 0) f = 1;
    iot.forEach(function (s, q) { var dich = -5.1 + q * 0.95; var x = -7.6 + (dich + 7.6) * Math.min(1, Math.max(0, f * 1.5 - q * 0.08)); s.position.set(x, 4.4 + Math.sin(tg * 3 + q) * 0.05, 0); });
    iot2.forEach(function (s, q) { var g2 = sm((u - 0.6) / 0.25); s.position.set(-4.9 + q * 1.7, 1.7 + (q % 2 ? (1 - g2) * 1.0 + Math.abs(Math.sin(tg * 2 + q)) * 0.7 : 0), 0); });
    m1.color.copy(vang).lerp(tim, f); m1.opacity = 0.35 + 0.5 * f; var g3 = sm((u - 0.6) / 0.3); m2.color.copy(vang).lerp(nau, tg === 0 ? 1 : g3); m2.opacity = 0.4 + 0.2 * g3;
  }
  capNhat(0);
  return {
    ten: 'Phản ứng với iot', camera: { pos: [1.6, 6.0, 15.4], target: [0, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'xoan', ten: 'Xoắn amylose', obj: gX, neo: [-4.8, 5.6, 0.6], tach: [-1.4, 1.0, 0], chucNang: 'Khoảng 6 glucose mỗi vòng, lõi rỗng.' },
      { so: 2, id: 'iot', ten: 'Iot trong lõi', obj: gI, neo: [-2.6, 4.4, 1.2], tach: [0, 0, 2.2], chucNang: 'Tạo phức amylose – iot màu xanh tím.' },
      { so: 3, id: 'amylopectin', ten: 'Amylopectin có nhánh', obj: gP, neo: [-3.4, 0.9, 1.4], tach: [-1.2, -0.6, 0], chucNang: 'Nhánh làm gián đoạn cấu trúc xoắn.' },
      { so: 4, id: 'mau', ten: 'Màu quan sát', obj: gM, neo: [4.4, 3.0, 0.3], tach: [1.8, 0, 0], chucNang: 'Amylopectin giữ iot kém nên màu nâu đỏ kém đậm.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#7E57C2', 'Iot'], ['#42A5F5', 'Amylose']],
    buoc: [
      { ten: 'Amylose cuộn xoắn, lõi rỗng', pha: [], bp: 'xoan' },
      { ten: 'Iot vào lõi tạo phức xanh tím', pha: [], bp: 'iot' },
      { ten: 'Nhánh α-1,6 làm gián đoạn xoắn', pha: [], bp: 'amylopectin' },
      { ten: 'Amylopectin chỉ cho màu nâu đỏ nhạt', pha: [], bp: 'mau' },
    ],
  };
};
