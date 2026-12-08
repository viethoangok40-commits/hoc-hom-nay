/* Mô hình: BET – NƯỚC HẤP PHỤ NHIỀU LỚP TRÊN BỀ MẶT – bài D009, Cảnh 3.1.
   NGUỒN BÀI (Pantuso và cs. 2019; Giannakourou và cs. 2026): BET (1938) mở rộng thuyết đơn lớp của Langmuir sang nhiều lớp; chỉ khớp tốt ở áp suất tương đối dưới khoảng 0,35 (một nghiên cứu bột cá
   thấy dùng được dưới aw 0,65).
   KIẾN THỨC NỀN (giả thiết của mô hình BET, để vẽ đúng): phân tử xếp thành cột trên từng vị trí hấp phụ, lớp trên chỉ nằm trên lớp dưới.
   Cách vẽ của album (không phải số đo): lưới 7×5 vị trí; thanh trượt aw; số phân tử tăng theo dạng công thức BET với C = 10 (CHỌN ĐỂ VẼ, không phải số của thực phẩm nào); vượt vùng khớp thì có cảnh báo. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bet-nhieu-lop'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  var LOP = [can(0x1565C0, { emissive: 0x0D47A1, emissiveIntensity: 0.5 }), can(0x1E88E5, { emissive: 0x1565C0, emissiveIntensity: 0.45 }), can(0x42A5F5, { emissive: 0x1E88E5, emissiveIntensity: 0.4 }), can(0x81D4FA, { emissive: 0x29B6F6, emissiveIntensity: 0.4 }), can(0xB3E5FC, { emissive: 0x4FC3F7, emissiveIntensity: 0.4 }), can(0xE1F5FE, { emissive: 0x81D4FA, emissiveIntensity: 0.4 })];
  var i, j, k, NX = 7, NZ = 5, N = NX * NZ, D = 0.9, CAO = 6;
  var gBM = new T.Group(), gVT = new T.Group(), g1 = new T.Group(), gTren = new T.Group(), gHoi = new T.Group(), gNhan = new T.Group(), tt = new T.Group();
  gBM.add(U.box(NX * D + 0.5, 0.7, NZ * D + 0.5, can(0xB08968, { roughness: 0.85 }), [0, 0.65, 0]));
  var o = []; for (i = 0; i < NX; i++) for (j = 0; j < NZ; j++) { var x = (i - (NX - 1) / 2) * D, z = (j - (NZ - 1) / 2) * D; var v = new T.Mesh(new T.TorusGeometry(0.27, 0.055, 8, 28), can(0xFFB74D, { emissive: 0xE65100, emissiveIntensity: 0.4 })); v.rotation.x = Math.PI / 2; v.position.set(x, 1.03, z); gVT.add(v); var cot = []; for (k = 0; k < CAO; k++) { var s = U.sphere(0.33, LOP[k], [x, 1.35 + k * 0.58, z]); (k === 0 ? g1 : gTren).add(s); cot.push(s); } o.push({ x: x, z: z, cot: cot, r: Math.abs(Math.sin((i * 12.9898 + j * 78.233)) * 43758.5453) % 1 }); }
  var thuTu = o.map(function (_, n) { return n; }).sort(function (a, b) { return o[a].r - o[b].r; });
  var hoi = []; for (k = 0; k < 40; k++) { var h = U.sphere(0.12, LOP[3], [0, 0, 0]); gHoi.add(h); hoi.push(h); }
  var cv = document.createElement('canvas'); cv.width = 1280; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
  var nh = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); nh.scale.set(6.0, 0.6, 1); nh.position.set(0.6, 5.7, 0); gNhan.add(nh);
  function viet(s, m) { if (s === cu) return; cu = s; c.clearRect(0, 0, 1280, 128); c.fillStyle = m; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 640, 66); tex.needsUpdate = true; }
  tt.add(U.box(10, 0.08, 7, can(0x1E262E), [0, 0.2, 0]));
  /* BET: tỷ lệ vị trí còn trống và phân bố chiều cao cột */
  function capNhat(tg, e, val) {
    var a = (val ? val.aw : 25) / 100, C = 10;
    var tong = C * a / ((1 - a) * (1 - a + C * a)), trong = (1 - a) / (1 - a + C * a), phu = 1 - trong;
    var soPhu = Math.round(phu * N), conLai = Math.max(0, Math.round(Math.min(tong, 4.2) * N) - soPhu), cao = o.map(function () { return 0; });
    for (k = 0; k < soPhu; k++) cao[thuTu[k]] = 1;
    var vong = 0; while (conLai > 0 && vong < 8) { for (k = 0; k < soPhu && conLai > 0; k++) { var q = thuTu[k]; if (cao[q] < CAO && o[(q * 7 + vong * 3) % N].r < Math.pow(a, 0.5) + 0.15) { cao[q]++; conLai--; } } vong++; }
    o.forEach(function (p, n) { p.cot.forEach(function (s, k) { s.visible = k < cao[n]; s.position.y = 1.35 + k * 0.58 + Math.sin(tg * 2 + n + k * 2) * 0.012 * (k + 1); }); });
    hoi.forEach(function (h, k) { h.visible = k < Math.round(6 + 34 * a); var an = k * 2.399963 + tg * (0.3 + (k % 5) * 0.07); h.position.set(Math.cos(an) * (1.2 + (k % 7) * 0.4), 4.6 + Math.sin(tg * 0.8 + k) * 0.5, Math.sin(an) * (0.8 + (k % 4) * 0.4)); });
    viet(a <= 0.35 ? 'vùng BET thường khớp tốt (dưới khoảng 0,35)' : a <= 0.65 ? 'cẩn thận: tùy sản phẩm (bột cá: tới 0,65)' : 'ngoài vùng BET: đừng ngoại suy', a <= 0.35 ? '#A5D6A7' : a <= 0.65 ? '#FFE082' : '#FF8A80');
  }
  capNhat(0, 0, { aw: 25 });
  return {
    ten: 'BET: hấp phụ nhiều lớp', camera: { pos: [5.0, 7.4, 12.2], target: [0, 2.7, 0] }, khoangCachMax: 21,
    dieuKhien: [{ id: 'aw', nhan: 'aw', min: 2, max: 80, buoc: 1, mac: 25, don: '', chu: function (v) { return (v / 100).toFixed(2).replace('.', ','); } }],
    boPhan: [
      { so: 1, id: 'bemat', ten: 'Bề mặt chất rắn', obj: gBM, neo: [-3.2, 0.7, 2.4], tach: [0, -1.0, 0], chucNang: 'Nơi nước hấp phụ.' },
      { so: 2, id: 'vitri', ten: 'Vị trí hấp phụ', obj: gVT, neo: [3.0, 1.05, 2.1], tach: [1.8, 0, 0.8], chucNang: 'Chỗ phân tử nước bám trực tiếp.' },
      { so: 3, id: 'lop1', ten: 'Lớp thứ nhất', obj: g1, neo: [-2.7, 1.4, 1.9], tach: [-1.8, 0, 0.8], chucNang: 'Thuyết đơn lớp của Langmuir dừng ở đây.' },
      { so: 4, id: 'nhieulop', ten: 'Các lớp phía trên', obj: gTren, neo: [0, 3.0, 0], tach: [0, 1.6, 0], chucNang: 'BET mở rộng sang hấp phụ nhiều lớp.' },
      { so: 5, id: 'hoi', ten: 'Hơi nước', obj: gHoi, neo: [2.6, 4.7, 0.8], tach: [1.6, 0.8, 0], chucNang: 'aw càng cao thì hấp phụ càng nhiều.' },
      { so: 6, id: 'vung', ten: 'Vùng áp dụng', obj: gNhan, neo: [-3.0, 5.7, 0], tach: [0, 1.2, 0], chucNang: 'BET chỉ khớp ở aw thấp.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#1565C0', 'Lớp sát bề mặt'], ['#B3E5FC', 'Các lớp ngoài']],
    buoc: [
      { ten: 'Nước bám lên các vị trí trên bề mặt', pha: [], bp: 'lop1' },
      { ten: 'BET cho phép chồng nhiều lớp', pha: [], bp: 'nhieulop' },
      { ten: 'Mô hình chỉ khớp tốt ở aw thấp', pha: [], bp: 'vung' },
    ],
  };
};
