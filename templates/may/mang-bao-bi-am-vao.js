/* Mô hình: NƯỚC ĐI QUA MÀNG BAO BÌ THEO CHÊNH LỆCH aw – bài D009, Cảnh 5.1.
   NGUỒN BÀI (Giannakourou và cs. 2026): Ws·dm/dt = (k/x)·A·p0·(aw,e − aw); nước đi theo chênh lệch áp suất hơi hai phía màng; aw bên trong gói tăng dần tới giới hạn a_c do người làm sản phẩm chọn.
   Cách vẽ của album (không phải số đo): gói bánh khô trong không khí ẩm; thanh trượt aw bên ngoài và độ thấm màng; aw bên trong tiến dần về aw ngoài theo hàm mũ (đúng dạng khi đường đẳng nhiệt gần
   thẳng); tốc độ thời gian nén lại, không có đơn vị. Vạch giới hạn 0,6 là mức bài nêu cho ổn định vi sinh của thực phẩm khô. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['mang-bao-bi-am-vao'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mH = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.6 }), mM = can(0xB0BEC5, { metalness: 0.5 });
  var i, k, XG = -1.2, W = 5.0, H = 3.6, D = 2.4, Y = 0.9;
  var gMang = new T.Group(), gBanh = new T.Group(), gNgoai = new T.Group(), gQua = new T.Group(), gAw = new T.Group(), tt = new T.Group();
  gMang.add(U.box(W, H, D, mo(0xB3E5FC, 0.09), [XG, Y + H / 2, 0]));
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (p) { gMang.add(U.tube([XG + p[0] * W / 2, Y, p[1] * D / 2], [XG + p[0] * W / 2, Y + H, p[1] * D / 2], 0.05, mM)); gMang.add(U.tube([XG - W / 2, Y + (p[0] > 0 ? H : 0), p[1] * D / 2], [XG + W / 2, Y + (p[0] > 0 ? H : 0), p[1] * D / 2], 0.05, mM)); });
  for (i = 0; i < 18; i++) gMang.add(U.box(W / 20, 0.14, 0.05, mM, [XG - W / 2 + 0.2 + i * (W - 0.4) / 17, Y + H + 0.1, 0]));
  var banh = []; for (k = 0; k < 5; k++) { var m = can(0xD9A441, { roughness: 0.9 }); var b = new T.Mesh(new T.CylinderGeometry(0.95, 0.95, 0.3, 36), m); b.position.set(XG - 0.9 + (k % 3) * 0.85 + (k > 2 ? 0.45 : 0), Y + 0.35 + (k > 2 ? 0.34 : 0), (k % 2 ? 0.35 : -0.3)); gBanh.add(b); banh.push(m); }
  var trong = []; for (k = 0; k < 60; k++) { var s = U.sphere(0.085, mH, [0, 0, 0]); gBanh.add(s); trong.push(s); }
  var ngoai = []; for (k = 0; k < 90; k++) { var s2 = U.sphere(0.085, mH, [0, 0, 0]); gNgoai.add(s2); ngoai.push(s2); }
  var qua = []; for (k = 0; k < 24; k++) { var s3 = U.sphere(0.11, can(0xFFFFFF, { emissive: 0x4FC3F7, emissiveIntensity: 0.9 }), [0, 0, 0]); gQua.add(s3); qua.push(s3); }
  var XC = 4.9;
  var ong = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 4.0, 24, 1, true), mo(0xFFFFFF, 0.16)); ong.position.set(XC, Y + 2.0, 0); gAw.add(ong);
  var matC = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.55 }); var cot = new T.Mesh(new T.CylinderGeometry(0.23, 0.23, 4.0, 24), matC); cot.geometry.translate(0, 2.0, 0); cot.position.set(XC, Y, 0); gAw.add(cot);
  function vach(v, mau) { var r = new T.Mesh(new T.TorusGeometry(0.44, 0.04, 8, 32), can(mau, { emissive: mau, emissiveIntensity: 0.8 })); r.rotation.x = Math.PI / 2; r.position.set(XC, Y + 4.0 * v, 0); gAw.add(r); return r; }
  vach(0.6, 0xFFEB3B); var vNgoai = vach(0.75, 0x4FC3F7);
  var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
  var nh = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); nh.scale.set(4.4, 0.73, 1); nh.position.set(XC - 0.4, Y + 4.7, 0.3); gAw.add(nh);
  function viet(s, m) { if (s === cu) return; cu = s; c.clearRect(0, 0, 768, 128); c.fillStyle = m; c.font = 'bold 60px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 384, 66); tex.needsUpdate = true; }
  tt.add(U.box(13, 0.1, 5.4, can(0x1E262E), [0.2, Y - 0.35, 0]));
  var st = { t: null, a: 0.2, cho: 0, q: 0 };
  function capNhat(tg, e, val) {
    var ae = (val ? val.ae : 75) / 100, k2 = (val ? val.tham : 50) / 100, dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg;
    var chenh = ae - st.a; st.a += chenh * Math.min(1, dt * 0.35 * k2); st.q += dt * Math.max(0, chenh) * k2;
    if (Math.abs(ae - st.a) < 0.012 && k2 > 0) { st.cho += dt; if (st.cho > 2.5) { st.a = 0.2; st.cho = 0; } }
    cot.scale.y = Math.max(0.02, st.a); matC.color.setHex(st.a < 0.6 ? 0x66BB6A : 0xEF5350); matC.emissive.setHex(st.a < 0.6 ? 0x2E7D32 : 0xB71C1C);
    vNgoai.position.y = Y + 4.0 * ae;
    viet('aw trong gói ' + st.a.toFixed(2).replace('.', ','), st.a < 0.6 ? '#A5D6A7' : '#FF8A80');
    var nt = Math.round(60 * st.a); trong.forEach(function (s, q) { s.visible = q < nt; s.position.set(XG - W / 2 + 0.3 + ((q * 0.618034) % 1) * (W - 0.6) + Math.sin(tg * 1.3 + q) * 0.08, Y + 1.2 + ((q * 0.754877) % 1) * (H - 1.4) + Math.cos(tg + q) * 0.08, -D / 2 + 0.25 + ((q * 0.569) % 1) * (D - 0.5)); });
    var nn = Math.round(90 * ae); ngoai.forEach(function (s, q) { s.visible = q < nn; var ben = q % 3, u = (q * 0.618034) % 1, v = (q * 0.754877) % 1, w = (q * 0.569) % 1, p; if (ben === 0) p = [XG - W / 2 - 0.4 - u * 1.5, Y + 0.2 + v * (H + 0.4), -1.4 + w * 2.8]; else if (ben === 1) p = [XG - W / 2 + u * W, Y + H + 0.45 + v * 1.1, -1.4 + w * 2.8]; else p = [XG + W / 2 + 0.35 + u * 1.2, Y + 0.2 + v * (H + 0.4), -1.4 + w * 2.8]; s.position.set(p[0] + Math.sin(tg * 1.5 + q) * 0.12, p[1] + Math.cos(tg * 1.2 + q * 2) * 0.1, p[2]); });
    var dong = Math.max(0, chenh) * k2; qua.forEach(function (s, q) { var f = (st.q * 0.9 + q / 24) % 1; s.visible = q < Math.ceil(dong * 55); var ben = q % 3, v = (q * 0.754877) % 1; if (ben === 0) s.position.set(XG - W / 2 - 0.6 + f * 1.2, Y + 1.0 + v * 2.2, (q % 5 - 2) * 0.4); else if (ben === 1) s.position.set(XG - 1.8 + v * 3.6, Y + H + 0.6 - f * 1.2, (q % 5 - 2) * 0.4); else s.position.set(XG + W / 2 + 0.6 - f * 1.2, Y + 1.0 + v * 2.2, (q % 5 - 2) * 0.4); });
  }
  capNhat(0, 0, { ae: 75, tham: 50 });
  return {
    ten: 'Ẩm qua màng bao bì', camera: { pos: [1.4, 6.4, 15.6], target: [0.6, 3.0, 0] }, khoangCachMax: 24,
    dieuKhien: [
      { id: 'ae', nhan: 'aw không khí bên ngoài', min: 20, max: 95, buoc: 1, mac: 75, don: '', chu: function (v) { return (v / 100).toFixed(2).replace('.', ','); } },
      { id: 'tham', nhan: 'Độ thấm của màng', min: 0, max: 100, buoc: 1, mac: 50, don: '', chu: function (v) { return v < 5 ? 'không thấm' : v < 40 ? 'thấp' : v < 70 ? 'vừa' : 'cao'; } }],
    boPhan: [
      { so: 1, id: 'mang', ten: 'Màng bao bì (diện tích A)', obj: gMang, neo: [XG - W / 2, Y + H, D / 2], tach: [0, 1.8, 0], chucNang: 'Độ thấm k/x quyết định nước qua nhanh hay chậm.' },
      { so: 2, id: 'banh', ten: 'Thực phẩm khô và không khí trong gói', obj: gBanh, neo: [XG + 1.4, Y + 0.5, D / 2], tach: [0, 0, 2.8], chucNang: 'aw của thực phẩm cũng là RH bên trong gói.' },
      { so: 3, id: 'ngoai', ten: 'Không khí ẩm bên ngoài', obj: gNgoai, neo: [XG - W / 2 - 1.6, Y + 2.6, 0.8], tach: [-1.6, 0, 0], chucNang: 'Có aw cân bằng với RH bên ngoài.' },
      { so: 4, id: 'qua', ten: 'Nước đang đi qua màng', obj: gQua, neo: [XG, Y + H + 0.2, 0.6], tach: [0, 0.8, 2.0], chucNang: 'Dòng tỷ lệ với chênh lệch aw hai phía.' },
      { so: 5, id: 'awtrong', ten: 'aw trong gói và giới hạn', obj: gAw, neo: [XC + 0.5, Y + 2.4, 0.3], tach: [1.5, 0, 0], chucNang: 'Hết hạn khi chạm giới hạn do người làm sản phẩm chọn.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFEB3B', 'Mức 0,6'], ['#4FC3F7', 'Nước, aw ngoài']],
    buoc: [
      { ten: 'Nước đi qua màng theo chênh lệch aw hai phía', pha: [], bp: 'qua' },
      { ten: 'aw trong gói tăng dần, chậm lại khi chênh lệch nhỏ', pha: [], bp: 'awtrong' },
      { ten: 'Màng thấm ít hơn thì lâu chạm giới hạn hơn', pha: [], bp: 'mang' },
    ],
  };
};
