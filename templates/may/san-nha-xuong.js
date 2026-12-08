/* Mô hình: SÀN NHÀ XƯỞNG THEO GMP – bài CNTP-Ngay04, Cảnh 4.1.
   NGUỒN BÀI (slide mục 3.3.1): sàn nhẵn và không xốp; có độ dốc và thoát nước; kháng hóa chất; xây liền mạch; bền; chống trượt; không chỗ ẩn náu cho động vật gây hại.
   Cách vẽ của album (không phải số đo): hai ô sàn đặt cạnh nhau: ô đạt (dốc về rãnh, liền mạch) và ô không đạt (phẳng, có khe nứt); nước đổ xuống, một ô thoát hết, ô kia đọng và giữ bẩn. Độ dốc phóng đại. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['san-nha-xuong'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.35 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mSan = can(0x90A4AE), mXau = can(0x8D8274, { roughness: 0.95 }), mNuoc = can(0x29B6F6, { emissive: 0x0277BD, emissiveIntensity: 0.4 }), mBan = can(0x5D4037), mKim = can(0x37474F, { metalness: 0.7 });
  var i, k;
  var gDoc = new T.Group(), gRanh = new T.Group(), gNuoc = new T.Group(), gXau = new T.Group(), gTuong = new T.Group(), tt = new T.Group();
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau; c.font = 'bold 66px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 384, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); return s; }
  var doc = U.box(5.2, 0.4, 4.4, mSan, [-3.3, 1.35, -0.3]); doc.rotation.x = 0.17; gDoc.add(doc);
  var s1 = nhan('đạt: dốc, liền mạch', 3.8, '#A5D6A7'); s1.position.set(-2.3, 3.5, -2.4); gDoc.add(s1);
  gRanh.add(U.box(5.2, 0.5, 0.7, mKim, [-3.3, 0.55, 2.3])); for (i = 0; i < 17; i++) gRanh.add(U.box(0.1, 0.08, 0.72, can(0xCFD8DC, { metalness: 0.8 }), [-5.75 + i * 0.31, 0.84, 2.3]));
  gTuong.add(U.box(5.2, 1.6, 0.25, mo(0xECEFF1, 0.55), [-3.3, 2.5, -2.55])); var cong = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 5.2, 16, 1, false, 0, Math.PI / 2), can(0xB0BEC5)); cong.rotation.z = Math.PI / 2; cong.position.set(-3.3, 1.9, -2.28); gTuong.add(cong);
  gXau.add(U.box(5.2, 0.4, 4.4, mXau, [3.3, 1.0, -0.3]));
  [[1.8, -1.2, 1.9, 0.5], [4.2, 0.4, 1.5, -0.7], [3.0, 1.1, 1.1, 0.2]].forEach(function (c) { var kh = U.box(c[2], 0.05, 0.1, can(0x1B1B1B), [c[0], 1.22, c[1]]); kh.rotation.y = c[3]; gXau.add(kh); });
  var s2 = nhan('không đạt: phẳng, nứt', 4.0, '#FF8A80'); s2.position.set(2.3, 3.5, -2.4); gXau.add(s2);
  var vung = [[2.2, 0.6, 0.9], [4.4, -0.6, 0.7], [3.4, 1.2, 0.55]].map(function (p) { var v = new T.Mesh(new T.CylinderGeometry(p[2], p[2], 0.06, 28), mo(0x4FC3F7, 0.65)); v.position.set(p[0], 1.24, p[1]); gXau.add(v); return v; });
  var ban = []; for (k = 0; k < 18; k++) { var b = U.sphere(0.08, mBan, [1.6 + ((k * 0.618) % 1) * 3.4, 1.28, -1.8 + ((k * 0.754) % 1) * 3.0]); gXau.add(b); ban.push(b); }
  var giot = []; for (k = 0; k < 70; k++) { var d = U.sphere(0.085, mNuoc, [0, 0, 0]); gNuoc.add(d); giot.push(d); }
  tt.add(U.box(13.5, 0.1, 6.6, can(0x1E262E), [0, 0.22, 0]));
  function capNhat(tg) {
    giot.forEach(function (d, k) {
      var u = (tg * 0.28 + k / 70) % 1, x = -5.5 + ((k * 0.618034) % 1) * 4.4;
      if (u < 0.2) d.position.set(x, 3.4 - u / 0.2 * 1.4, -1.5);
      else if (u < 0.85) { var f = (u - 0.2) / 0.65, z = -1.5 + f * 3.8; d.position.set(x, 1.62 - (z + 0.3) * 0.17 + (z > 1.9 ? -(z - 1.9) : 0), z); }
      else d.position.set(x - (u - 0.85) * 8, 0.75, 2.3);
    });
    var day = 0.5 + 0.5 * Math.min(1, (tg % 12) / 8); vung.forEach(function (v) { v.scale.set(day, 1, day); });
  }
  capNhat(0);
  return {
    ten: 'Sàn nhà xưởng', camera: { pos: [1.4, 8.4, 13.6], target: [0, 1.5, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'sandoc', ten: 'Sàn nhẵn, không xốp, có độ dốc', obj: gDoc, neo: [-5.9, 1.7, 0.6], tach: [-1.8, 0, 0], chucNang: 'Dễ vệ sinh, kháng hóa chất, bền, chống trượt.' },
      { so: 2, id: 'ranh', ten: 'Thoát nước', obj: gRanh, neo: [-1.2, 0.95, 2.6], tach: [0, 0, 2.0], chucNang: 'Nước chảy về rãnh, không đọng.' },
      { so: 3, id: 'chantuong', ten: 'Chân tường liền mạch', obj: gTuong, neo: [-5.9, 2.9, -2.4], tach: [0, 1.6, -0.6], chucNang: 'Không chỗ ẩn náu cho động vật gây hại, dễ khử trùng.' },
      { so: 4, id: 'sanxau', ten: 'Sàn không đạt', obj: gXau, neo: [5.9, 1.3, 0.8], tach: [1.8, 0, 0], chucNang: 'Khe nứt và chỗ đọng nước giữ bẩn.' },
      { so: 5, id: 'nuoc', ten: 'Nước rửa sàn', obj: gNuoc, neo: [-3.3, 2.6, -1.4], tach: [0, 1.4, 0.8], chucNang: 'Phải thoát được hết.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#29B6F6', 'Nước'], ['#5D4037', 'Chất bẩn']],
    buoc: [
      { ten: 'Sàn nhẵn, không xốp, liền mạch, bền, chống trượt', pha: [], bp: 'sandoc' },
      { ten: 'Có độ dốc và thoát nước', pha: [], bp: 'ranh' },
      { ten: 'Sàn phẳng, nứt thì đọng nước và giữ bẩn', pha: [], bp: 'sanxau' },
    ],
  };
};
