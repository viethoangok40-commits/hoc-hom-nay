/* Mô hình: NƯỚC BAY ĐI, CHẤT KHÔ Ở LẠI NÊN NỒNG ĐỘ TĂNG – bài CNTP-Ngay10, Cảnh 1.1.
   NGUỒN BÀI (slide Chương 7): cô đặc bằng nhiệt làm bay hơi nước để tăng nồng độ chất khô; lợi ích: chất tan tăng, bảo quản lâu hơn, bớt chi phí vận chuyển, bao gói, dự trữ bán thành phẩm.
   Cách vẽ của album (không phải số đo): nồi đun; số hạt chất khô giữ nguyên, mực nước hạ; thùng chứa bên phải cho thấy cùng lượng chất khô cần ít thùng hơn. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['co-dac-tang-nong-do'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.15, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mKho = can(0xFF8F00, { emissive: 0xE65100, emissiveIntensity: 0.4 }), mHoi = can(0xE1F5FE, { transparent: true, opacity: 0.7, emissive: 0xB3E5FC, emissiveIntensity: 0.4 });
  var i, k, X = -2.6, Y = 1.1, H = 3.2;
  var gNoi = new T.Group(), gDich = new T.Group(), gKho = new T.Group(), gHoi = new T.Group(), gNhiet = new T.Group(), gThung = new T.Group(), tt = new T.Group();
  var th = new T.Mesh(new T.CylinderGeometry(2.1, 2.1, H + 0.4, 48, 1, true), mo(0xCFE8F5, 0.13)); th.position.set(X, Y + (H + 0.4) / 2, 0); gNoi.add(th);
  var day = new T.Mesh(new T.CylinderGeometry(2.18, 2.18, 0.18, 48), mKim); day.position.set(X, Y - 0.09, 0); gNoi.add(day);
  var vanh = new T.Mesh(new T.TorusGeometry(2.1, 0.07, 8, 64), mKim); vanh.rotation.x = Math.PI / 2; vanh.position.set(X, Y + H + 0.4, 0); gNoi.add(vanh);
  var mD = mo(0xFFE0B2, 0.3), dich = new T.Mesh(new T.CylinderGeometry(2.04, 2.04, 1, 48), mD); dich.geometry.translate(0, 0.5, 0); dich.position.set(X, Y, 0); gDich.add(dich);
  var kho = []; for (k = 0; k < 40; k++) { var s = U.sphere(0.13, mKho, [0, 0, 0]); gKho.add(s); kho.push(s); }
  var hoi = []; for (k = 0; k < 40; k++) { var h = U.sphere(0.12, mHoi, [0, 0, 0]); gHoi.add(h); hoi.push(h); }
  var lua = []; for (k = 0; k < 11; k++) { var c = new T.Mesh(new T.ConeGeometry(0.2, 0.6, 16), can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.95 })); var a = k * Math.PI * 2 / 11; c.position.set(X + Math.cos(a) * (k ? 1.2 : 0), 0.55, Math.sin(a) * (k ? 1.2 : 0)); gNhiet.add(c); lua.push(c); }
  var thung = []; for (i = 0; i < 6; i++) { var t = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 1.15, 28), can(0x1E88E5)); t.position.set(2.4 + (i % 3) * 1.15, 0.9 + Math.floor(i / 3) * 1.22, 0); gThung.add(t); thung.push(t); var nap = new T.Mesh(new T.TorusGeometry(0.5, 0.05, 8, 28), mKim); nap.rotation.x = Math.PI / 2; nap.position.set(0, 0.55, 0); t.add(nap); }
  var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var cx = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
  var nh = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); nh.scale.set(3.9, 0.65, 1); nh.position.set(2.7, 3.9, 0.2); gThung.add(nh);
  function viet(s) { if (s === cu) return; cu = s; cx.clearRect(0, 0, 768, 128); cx.fillStyle = '#FFE082'; cx.font = 'bold 60px Segoe UI, Arial'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; vuaChu(cx, s, 384, 66); tex.needsUpdate = true; }
  tt.add(U.box(11.5, 0.1, 5, can(0x1E262E), [0.2, 0.15, 0]));
  function capNhat(tg, e, val) {
    var bay = (val ? val.bay : 0) / 100, muc = H * (1 - 0.65 * bay);
    dich.scale.y = muc; mD.color.setHex(0xFFE0B2).lerp(new T.Color(0xB5651D), bay); mD.opacity = 0.28 + 0.25 * bay;
    kho.forEach(function (s, k) { var a = k * 2.399963 + tg * 0.25, r = 1.8 * Math.sqrt((k + 0.5) / 40); s.position.set(X + Math.cos(a) * r, Y + 0.18 + ((k * 0.754877) % 1) * (muc - 0.35) + Math.sin(tg * 2 + k) * 0.05, Math.sin(a) * r); });
    hoi.forEach(function (h, k) { var u = (tg * 0.28 + k / 40) % 1, a = k * 2.1, r = 1.6 * ((k * 0.618) % 1); h.position.set(X + Math.cos(a) * r + u * 0.4, Y + muc + u * 2.6, Math.sin(a) * r); h.scale.setScalar(0.6 + u); });
    lua.forEach(function (c, k) { c.scale.y = 0.8 + 0.35 * Math.abs(Math.sin(tg * 7 + k)); });
    var so = Math.round(6 - 4 * bay); thung.forEach(function (t, i) { t.visible = i < so; }); viet('cùng chất khô: ' + so + ' thùng');
  }
  capNhat(0, 0, { bay: 0 });
  return {
    ten: 'Cô đặc: nồng độ tăng', camera: { pos: [1.2, 6.4, 14.2], target: [0.2, 2.6, 0] }, khoangCachMax: 22,
    dieuKhien: [{ id: 'bay', nhan: 'Lượng nước đã bay hơi', min: 0, max: 100, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 10 ? 'chưa cô' : v < 60 ? 'đang cô' : 'đã đặc nhiều'; } }],
    boPhan: [
      { so: 1, id: 'noi', ten: 'Nồi cô đặc', obj: gNoi, neo: [X - 2.1, Y + 3.2, 0.6], tach: [-1.6, 0, 0], chucNang: 'Nơi đun làm bay hơi nước.' },
      { so: 2, id: 'nhiet', ten: 'Nguồn nhiệt', obj: gNhiet, neo: [X - 1.8, 0.5, 1.2], tach: [0, -0.8, 1.2], chucNang: 'Cô đặc bằng nhiệt.' },
      { so: 3, id: 'dich', ten: 'Nước trong dịch', obj: gDich, neo: [X + 1.9, Y + 0.9, 1.0], tach: [0, 0, 2.8], chucNang: 'Giảm dần khi bay hơi.' },
      { so: 4, id: 'chatkho', ten: 'Chất khô ở lại', obj: gKho, neo: [X - 1.2, Y + 0.5, 1.6], tach: [-1.0, 0, 2.0], chucNang: 'Số lượng không đổi nên nồng độ tăng.' },
      { so: 5, id: 'hoi', ten: 'Hơi nước bốc đi', obj: gHoi, neo: [X + 1.0, Y + H + 1.4, 0.4], tach: [0, 1.6, 0], chucNang: 'Phần được lấy khỏi sản phẩm.' },
      { so: 6, id: 'thung', ten: 'Vận chuyển, bao gói', obj: gThung, neo: [4.8, 2.2, 0.6], tach: [1.6, 0, 0], chucNang: 'Bớt chi phí vận chuyển, bao gói; bảo quản lâu hơn.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FF8F00', 'Chất khô'], ['#E1F5FE', 'Hơi nước']],
    buoc: [
      { ten: 'Đun làm bay hơi nước trong thực phẩm', pha: [], bp: 'hoi' },
      { ten: 'Chất khô ở lại nên nồng độ tăng', pha: [], bp: 'chatkho' },
      { ten: 'Bớt thể tích: đỡ chi phí vận chuyển, bao gói', pha: [], bp: 'thung' },
    ],
  };
};
