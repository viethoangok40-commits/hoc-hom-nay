/* Mô hình: BẢN ĐỒ ỔN ĐỊNH – MỖI LOẠI PHẢN ỨNG HỎNG MỘT ĐƯỜNG RIÊNG THEO aw – bài D010, Cảnh 2.1 (thay "ban-do-on-dinh").
   NGUỒN BÀI (Labuza 1971; ngưỡng vi sinh theo D008): vi sinh vật phẳng ở aw thấp rồi tăng mạnh; enzyme hoạt tính thấp ngay ở aw thấp và tăng; Maillard có đỉnh ở vùng ẩm trung bình rồi giảm; oxy hóa
   lipid thấp quanh M0, tăng ở vùng ẩm trung bình đạt cực đại.
   Giới hạn như bài: định tính, không có số trên trục đứng, hình và vị trí đỉnh chỉ minh họa xu hướng, không so vị trí đỉnh giữa các đường. Bốn đường đặt ở bốn lớp trước sau để không đè nhau. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ban-do-on-dinh-3d'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var X0 = -5.5, X1 = 5.5, Y = 0.8, i, k;
  var gTruc = new T.Group(), gVS = new T.Group(), gEnz = new T.Group(), gMai = new T.Group(), gLip = new T.Group(), gChon = new T.Group(), tt = new T.Group();
  function X(a) { return X0 + (X1 - X0) * a; }
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau || '#ECEFF1'; c.font = 'bold 66px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 384, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); return s; }
  gTruc.add(U.tube([X0, Y, 2.0], [X1 + 0.4, Y, 2.0], 0.05, can(0xECEFF1))); [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (a) { gTruc.add(U.box(0.05, 0.22, 0.05, can(0xECEFF1), [X(a), Y, 2.0])); var s = nhan(String(a).replace('.', ','), 2.0); s.position.set(X(a), Y - 0.42, 2.2); gTruc.add(s); });
  var s1 = nhan('aw', 1.8, '#FFE082'); s1.position.set(X1 + 0.9, Y, 2.0); gTruc.add(s1);
  gTruc.add(U.box(0.05, 4.2, 4.0, mo(0xFFD54F, 0.16), [X(0.25), Y + 2.1, 0])); var s2 = nhan('M0', 1.8, '#FFE082'); s2.position.set(X(0.25), Y + 4.5, 0); gTruc.add(s2);
  gTruc.add(U.box(X(0.85) - X(0.6), 0.05, 4.0, mo(0xB0BEC5, 0.28), [(X(0.6) + X(0.85)) / 2, Y - 0.02, 0])); var s3 = nhan('ẩm trung bình', 3.4); s3.position.set((X(0.6) + X(0.85)) / 2, Y + 4.5, -1.6); gTruc.add(s3);
  function g01(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var DS = [
    { g: gVS, z: 1.5, mau: 0xEF5350, ten: 'vi sinh vật', f: function (a) { return 0.05 + 3.4 * g01((a - 0.6) / 0.38); } },
    { g: gEnz, z: 0.5, mau: 0x66BB6A, ten: 'enzyme', f: function (a) { return 0.25 * g01(a / 0.15) + 2.7 * Math.pow(a, 3); } },
    { g: gMai, z: -0.5, mau: 0xFFA726, ten: 'Maillard', f: function (a) { return 0.05 + 3.0 * Math.exp(-Math.pow((a - 0.68) / 0.17, 2)) * g01((a - 0.15) / 0.2); } },
    { g: gLip, z: -1.5, mau: 0xAB47BC, ten: 'oxy hóa lipid', f: function (a) { return 0.35 + 0.5 * Math.pow(Math.max(0, 0.25 - a) / 0.25, 2) + 2.3 * Math.exp(-Math.pow((a - 0.76) / 0.2, 2)); } }];
  var cham = [];
  DS.forEach(function (d) {
    var m = can(d.mau, { emissive: d.mau, emissiveIntensity: 0.35 });
    for (i = 0; i < 44; i++) { var a = i / 44, b = (i + 1) / 44; d.g.add(U.tube([X(a), Y + d.f(a), d.z], [X(b), Y + d.f(b), d.z], 0.085, m)); d.g.add(U.sphere(0.085, m, [X(b), Y + d.f(b), d.z])); if (i % 2 === 0) d.g.add(U.box(0.12, Math.max(0.02, d.f(a)), 0.05, mo(d.mau, 0.16), [X(a), Y + d.f(a) / 2, d.z])); }
    var s = nhan(d.ten, 3.4, '#' + d.mau.toString(16)); s.position.set(X1 + 1.5, Y + d.f(1), d.z); d.g.add(s);
    var c = U.sphere(0.22, can(0xFFFFFF, { emissive: d.mau, emissiveIntensity: 0.9 }), [0, 0, d.z]); gChon.add(c); cham.push(c);
  });
  var tam = U.box(0.06, 4.0, 3.6, mo(0x4FC3F7, 0.22), [0, Y + 2.0, 0]); gChon.add(tam);
  tt.add(U.box(15.5, 0.08, 5.2, can(0x1E262E), [0.8, Y - 0.12, 0]));
  function capNhat(tg, e, val) {
    var a = (val ? val.aw : 65) / 100; tam.position.x = X(a);
    cham.forEach(function (c, k) { c.position.set(X(a), Y + DS[k].f(a) + Math.sin(tg * 3 + k) * 0.04, DS[k].z); });
  }
  capNhat(0, 0, { aw: 65 });
  return {
    ten: 'Bản đồ ổn định theo aw', camera: { pos: [-4.6, 7.2, 15.2], target: [0.8, 2.4, 0] }, khoangCachMax: 24,
    dieuKhien: [{ id: 'aw', nhan: 'aw đang xét', min: 2, max: 98, buoc: 1, mac: 65, don: '', chu: function (v) { return (v / 100).toFixed(2).replace('.', ','); } }],
    boPhan: [
      { so: 1, id: 'truc', ten: 'Trục aw, vạch M0, vùng ẩm trung bình', obj: gTruc, neo: [X(0.25), Y + 3.9, 1.9], tach: [0, 0, 1.6], chucNang: 'Trục đứng chỉ là tốc độ phản ứng, không có số.' },
      { so: 2, id: 'vsv', ten: 'Vi sinh vật', obj: gVS, neo: [X(0.9), Y + 3.0, 1.5], tach: [0, 0, 2.0], chucNang: 'Phẳng ở aw thấp, tăng mạnh từ vùng ẩm trung bình.' },
      { so: 3, id: 'enzyme', ten: 'Enzyme', obj: gEnz, neo: [X(0.35), Y + 0.4, 0.5], tach: [0, 0.6, 0.8], chucNang: 'Có hoạt tính thấp ngay ở aw thấp và tăng theo aw.' },
      { so: 4, id: 'maillard', ten: 'Maillard', obj: gMai, neo: [X(0.68), Y + 3.1, -0.5], tach: [0, 1.0, -0.8], chucNang: 'Đạt đỉnh ở aw trung bình rồi giảm.' },
      { so: 5, id: 'lipid', ten: 'Oxy hóa lipid', obj: gLip, neo: [X(0.1), Y + 0.7, -1.5], tach: [0, 0.6, -2.0], chucNang: 'Thấp quanh M0, đạt cực đại ở vùng ẩm trung bình.' },
      { so: 6, id: 'chon', ten: 'Mặt cắt tại một aw', obj: gChon, neo: [X(0.65), Y + 4.0, 1.7], tach: [0, 1.0, 0.8], chucNang: 'Cùng một aw, mỗi phản ứng ở một mức khác nhau.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Vi sinh vật'], ['#FFA726', 'Maillard']],
    buoc: [
      { ten: 'Trục aw, vạch M0 và vùng ẩm trung bình', pha: [], bp: 'truc' },
      { ten: 'Vi sinh vật tăng mạnh từ vùng ẩm trung bình', pha: [], bp: 'vsv' },
      { ten: 'Enzyme hoạt động cả ở aw thấp', pha: [], bp: 'enzyme' },
      { ten: 'Maillard đạt đỉnh rồi giảm', pha: [], bp: 'maillard' },
      { ten: 'Oxy hóa lipid tăng ở vùng ẩm trung bình', pha: [], bp: 'lipid' },
    ],
  };
};
