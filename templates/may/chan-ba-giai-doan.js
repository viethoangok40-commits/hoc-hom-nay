/* Mô hình: CHẦN QUA BA GIAI ĐOẠN – bài CNTP-Ngay05, Cảnh 1.1.
   NGUỒN BÀI (khẳng định của bài, LVVM 2011 tr.222): chần là xử lý nguyên liệu ở nhiệt độ cao bằng nước nóng (nhúng vào nước) hoặc hơi nước;
   ba giai đoạn: gia nhiệt đến nhiệt độ chần, giữ ở nhiệt độ chần trong thời gian xác định, làm nguội nhanh (hoặc chuyển nhanh sang công đoạn tiếp theo).
   Cách vẽ của album (không phải số đo, không phải một máy cụ thể trong sách): máng ba ngăn có băng lưới, chia hai ngăn nước nóng và một ngăn nước lạnh để thấy ba giai đoạn;
   đường nhiệt độ phía sau là định tính, không có trục số; độ dài các ngăn không phải tỉ lệ thời gian. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['chan-ba-giai-doan'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u, i, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mInox = can(0xB7C2CC, { metalness: 0.75, roughness: 0.32 }), mNong = mo(0xFF8A3D, 0.26), mGiu = mo(0xFF6A2A, 0.3), mLanh = mo(0x3FA9F5, 0.34);
  var mRau = can(0xF57C00, { roughness: 0.7 }), mRau2 = can(0x7CB342, { roughness: 0.7 }), mBang = can(0x566370, { metalness: 0.6 });
  var g1 = new T.Group(), g2 = new T.Group(), g3 = new T.Group(), bang = new T.Group(), rau = new T.Group(), duong = new T.Group(), tt = new T.Group();
  var D = 2.2, X = [-5.1, -1.7, 1.7, 5.1];
  function ngan(g, a, b, m) {
    var w = b - a - 0.12, x = (a + b) / 2;
    g.add(U.box(w, 0.12, D, mInox, [x, 0.06, 0])); g.add(U.box(w, 1.5, 0.08, mInox, [x, 0.8, -D / 2]));
    g.add(U.box(w, 1.5, 0.05, mo(0xCFE8F5, 0.1), [x, 0.8, D / 2])); g.add(U.box(0.08, 1.2, D, mInox, [a + 0.08, 0.66, 0])); g.add(U.box(0.08, 1.2, D, mInox, [b - 0.08, 0.66, 0]));
    var n = U.box(w - 0.14, 0.9, D - 0.14, m, [x, 0.6, 0]); n.castShadow = false; g.add(n);
    g.add(U.box(w, 0.07, 0.09, mInox, [x, 1.55, D / 2]));
  }
  ngan(g1, X[0], X[1], mNong); ngan(g2, X[1], X[2], mGiu); ngan(g3, X[2], X[3], mLanh);
  // đường đi của băng: vào trên miệng máng → nhúng chìm → vượt vách → chìm → ra
  var diem = [[-6.0, 2.15], [-4.9, 2.0], [-4.3, 0.5], [-2.5, 0.5], [-1.7, 1.75], [-0.9, 0.5], [0.9, 0.5], [1.7, 1.75], [2.5, 0.5], [4.4, 0.5], [5.2, 2.0], [6.2, 2.15]];
  var cc = new T.CatmullRomCurve3(diem.map(function (p) { return new T.Vector3(p[0], p[1], 0); }), false, 'catmullrom', 0.25);
  [-0.8, 0.8].forEach(function (z) { var pts = cc.getPoints(90).map(function (p) { return new T.Vector3(p.x, p.y - 0.22, z); }); bang.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 160, 0.05, 8, false), mBang)); });
  for (i = 0; i <= 46; i++) { var p = cc.getPointAt(i / 46); bang.add(U.tube([p.x, p.y - 0.22, -0.8], [p.x, p.y - 0.22, 0.8], 0.025, mBang)); }
  // miếng nguyên liệu: khối cà rốt và đoạn đậu
  var mieng = [];
  for (i = 0; i < 12; i++) {
    var nhom = new T.Group();
    for (k = 0; k < 4; k++) {
      var m;
      if (k % 2) { m = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 0.42, 12), mRau2); m.rotation.set(Math.PI / 2, 0, 0.5 * k + i); }
      else { m = new T.Mesh(new T.BoxGeometry(0.25, 0.22, 0.25), mRau); m.rotation.set(0.3 * i, 0.7 * k + i, 0.2); }
      m.position.set(((k * 0.37 + i * 0.21) % 1 - 0.5) * 0.3, (k % 2) * 0.1, (k - 1.5) * 0.34); m.castShadow = true; nhom.add(m);
    }
    rau.add(nhom); mieng.push(nhom);
  }
  // đường nhiệt độ định tính dựng sau máng: tăng – giữ – giảm nhanh
  var nhiet = [[-5.0, 2.7], [-4.0, 3.15], [-2.9, 3.85], [-1.7, 4.25], [-0.6, 4.28], [0.6, 4.28], [1.7, 4.25], [2.35, 3.35], [3.1, 2.9], [5.0, 2.72]];
  var cn = new T.CatmullRomCurve3(nhiet.map(function (q) { return new T.Vector3(q[0], q[1], -1.35); }), false, 'catmullrom', 0.3);
  [[0, 0.36, 0xFF9800], [0.36, 0.64, 0xF4511E], [0.64, 1, 0x29B6F6]].forEach(function (d) {
    var pts = []; for (k = 0; k <= 40; k++) pts.push(cn.getPoint(d[0] + (d[1] - d[0]) * k / 40));
    duong.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 80, 0.085, 12, false), can(d[2], { emissive: d[2], emissiveIntensity: 0.45 })));
  });
  var cham = U.sphere(0.2, can(0xFFF176, { emissive: 0xFFD600, emissiveIntensity: 0.9 }), [0, 0, 0]); duong.add(cham);
  duong.add(U.tube([-5.2, 2.5, -1.35], [5.3, 2.5, -1.35], 0.03, mBang)); duong.add(U.tube([-5.2, 2.5, -1.35], [-5.2, 4.7, -1.35], 0.03, mBang));
  [X[1], X[2]].forEach(function (x) { for (k = 0; k < 9; k++) duong.add(U.box(0.035, 0.12, 0.035, mBang, [x, 2.62 + k * 0.25, -1.35])); });
  function chu(t, x, y, z, w) { var cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; var g = cv.getContext('2d'); g.font = '700 44px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = 'rgba(5,8,20,.85)'; g.strokeText(t, 256, 50); g.fillStyle = '#fff'; vuaChu(g, t, 256, 50); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w * 96 / 512, 1); s.position.set(x, y, z); return s; }
  tt.add(chu('Nhiệt độ (định tính)', -3.9, 4.95, -1.35, 3.0));
  // hơi bốc trên hai ngăn nóng
  var hoi = []; for (i = 0; i < 14; i++) { var h = U.sphere(0.12, mo(0xFFFFFF, 0.16), [0, 0, 0]); h.castShadow = false; tt.add(h); hoi.push(h); }
  tt.add(U.box(12.6, 0.08, 3.6, can(0x1E262E), [0, -0.05, -0.15]));
  var DAI = 15;
  function phaX(x) { return x < X[1] ? 0 : x < X[2] ? 1 : 2; }
  var uCham = 0;
  function capNhat(tg) {
    var u0 = (tg / DAI) % 1;
    for (var i = 0; i < mieng.length; i++) { var u = (u0 + i / mieng.length) % 1, p = cc.getPointAt(u); mieng[i].position.set(p.x, p.y - 0.03 + Math.sin(tg * 3 + i) * 0.03, 0); }
    var pc = cc.getPointAt(u0); uCham = pc.x;
    // chấm vàng trên đường nhiệt độ đứng cùng vị trí ngang với nhóm miếng đầu
    var x = Math.max(-5.0, Math.min(5.0, pc.x)), lo = 0, hi = 1; for (var s = 0; s < 22; s++) { var mid = (lo + hi) / 2; if (cn.getPoint(mid).x < x) lo = mid; else hi = mid; }
    cham.position.copy(cn.getPoint((lo + hi) / 2));
    for (i = 0; i < hoi.length; i++) { var v = (tg * 0.28 + i * 0.137) % 1; hoi[i].position.set(-4.7 + ((i * 0.618) % 1) * 6.0, 1.15 + v * 1.1, ((i * 0.43) % 1 - 0.5) * 1.5); hoi[i].scale.setScalar(Math.max(0.01, (1 - v) * 1.3)); }
  }
  capNhat(DAI * 0.5);
  return {
    ten: 'Chần: gia nhiệt, giữ nhiệt, làm nguội nhanh', camera: { pos: [2.2, 6.4, 15.6], target: [0, 2.0, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'gianhiet', ten: 'Giai đoạn 1: gia nhiệt', obj: g1, neo: [-3.4, 0.5, D / 2 + 0.1], tach: [-1.2, 0, 0.4], chucNang: 'Gia nhiệt nguyên liệu đến nhiệt độ chần.' },
      { so: 2, id: 'giunhiet', ten: 'Giai đoạn 2: giữ nhiệt', obj: g2, neo: [0, 0.5, D / 2 + 0.1], tach: [0, 0, 1.4], chucNang: 'Giữ ở nhiệt độ chần trong thời gian xác định.' },
      { so: 3, id: 'lamnguoi', ten: 'Giai đoạn 3: làm nguội nhanh', obj: g3, neo: [3.4, 0.5, D / 2 + 0.1], tach: [1.2, 0, 0.4], chucNang: 'Làm nguội nhanh hoặc chuyển nhanh sang công đoạn tiếp.' },
      { so: 4, id: 'nguyenlieu', ten: 'Nguyên liệu rau quả', obj: rau, neo: [-5.2, 2.5, 0.6], tach: [0, 0.9, 0.9], chucNang: 'Nguyên liệu được nhúng trong nước.' },
      { so: 5, id: 'duongnhiet', ten: 'Đường nhiệt độ theo giai đoạn', obj: duong, neo: [0, 4.55, -1.35], tach: [0, 0.9, -0.5], chucNang: 'Tăng, giữ ngang rồi giảm nhanh.' },
    ],
    trangTri: [tt, bang], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function () { return phaX(uCham); },
    chuThichMau: [['#FF8A3D', 'Nước nóng'], ['#3FA9F5', 'Nước lạnh làm nguội'], ['#FFD600', 'Vị trí đang xét trên đường nhiệt độ']],
    buoc: [
      { ten: 'Gia nhiệt: nguyên liệu nóng lên đến nhiệt độ chần', pha: [], bp: 'gianhiet' },
      { ten: 'Giữ nhiệt: ở nhiệt độ chần trong thời gian xác định', pha: [], bp: 'giunhiet' },
      { ten: 'Làm nguội nhanh, hoặc chuyển nhanh sang công đoạn tiếp', pha: [], bp: 'lamnguoi' },
    ],
  };
};
