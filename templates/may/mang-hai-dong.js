/* Mô hình: MÀNG CHIA DÒNG THÀNH PERMEATE VÀ RETENTATE – bài CNTP-Ngay01, Cảnh 3.1.
   NGUỒN BÀI (khẳng định của bài, LVVM 2011 tr.104–105): membrane tách các cấu tử có phân tử lượng khác nhau cùng tan trong pha lỏng hoặc hạt rắn rất nhỏ; dòng đi qua màng là permeate, dòng bị giữ lại là
   retentate; động lực là chênh lệch áp suất hai bên màng do bơm tạo ra; thiết bị luôn kín và chịu áp.
   Cách vẽ của album (không phải số đo): mô-đun hình ống cắt dọc, ống màng ở giữa; dòng vào chảy dọc trong ống màng (kiểu dòng ngang là cách vẽ, bài không nêu); cấu tử nhỏ và nước đi xuyên ra khoang ngoài,
   cấu tử lớn đi hết ống ra thành retentate. Thanh ΔP đổi tốc độ đi qua màng một cách định tính; không vẽ tắc màng (xem Cảnh 4.2). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['mang-hai-dong'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0xB0BEC5, { metalness: 0.7, roughness: 0.3 }), mLon = can(0xEF6C00, { emissive: 0xBF360C, emissiveIntensity: 0.35 }), mNho = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.45 }), mM = can(0x7E57C2);
  var X0 = -3.6, X1 = 3.6, Y = 2.5, RM = 0.72, RV = 1.45, i, k, j;
  var mang = new T.Group(), vao = new T.Group(), per = new T.Group(), ret = new T.Group(), bom = new T.Group(), tt = new T.Group();
  function ong(r, len, x, y, mt, g, ho) { var m = new T.Mesh(new T.CylinderGeometry(r, r, len, 48, 1, !!ho), mt); m.rotation.z = Math.PI / 2; m.position.set(x, y, 0); g.add(m); return m; }
  // vỏ chịu áp (kín) + hai đầu
  ong(RV, X1 - X0, 0, Y, mo(0xCFE8F5, 0.12), tt, true); ong(RV + 0.1, 0.24, X0, Y, mo(0x90A4AE, 0.45), tt); ong(RV + 0.1, 0.24, X1, Y, mo(0x90A4AE, 0.45), tt);
  // ống màng: các vòng mảnh tạo khe
  for (i = 0; i <= 44; i++) { var v = new T.Mesh(new T.TorusGeometry(RM, 0.035, 6, 48), mM); v.rotation.y = Math.PI / 2; v.position.set(X0 + 0.15 + i * (X1 - X0 - 0.3) / 44, Y, 0); mang.add(v); }
  for (i = 0; i < 10; i++) { var a = i * Math.PI / 5; mang.add(U.tube([X0 + 0.15, Y + Math.sin(a) * RM, Math.cos(a) * RM], [X1 - 0.15, Y + Math.sin(a) * RM, Math.cos(a) * RM], 0.025, mM)); }
  // đường ống: vào (trái), retentate (phải), permeate (đáy)
  ong(0.42, 1.5, X0 - 0.8, Y, mo(0xCFE8F5, 0.22), vao, true); ong(0.42, 1.5, X1 + 0.8, Y, mo(0xCFE8F5, 0.22), ret, true);
  per.add(U.tube([1.6, Y - RV, 0], [1.6, 0.55, 0], 0.3, mo(0xCFE8F5, 0.22))); var chau = new T.Mesh(new T.CylinderGeometry(1.0, 0.85, 0.5, 40, 1, true), mo(0x90CAF9, 0.35)); chau.position.set(1.6, 0.55, 0); per.add(chau);
  var bomT = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, 0.5, 32), can(0x1976D2, { metalness: 0.4 })); bomT.rotation.x = Math.PI / 2; bomT.position.set(X0 - 1.85, Y, 0); bom.add(bomT);
  var canh = new T.Group(); for (i = 0; i < 4; i++) { var c = U.box(0.1, 0.46, 0.06, mKim, [0, 0.2, 0]); var g = new T.Group(); g.add(c); g.rotation.z = i * Math.PI / 2; canh.add(g); } canh.position.set(X0 - 1.85, Y, 0.3); bom.add(canh);
  // đồng hồ áp suất hai bên màng
  function dongHo(x, y, mau, grp) { var d = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 1.1, 18), mo(0xFFFFFF, 0.16)); d.position.set(x, y, 0.9); grp.add(d); var m = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 1.1, 18), can(mau, { emissive: mau, emissiveIntensity: 0.5 })); m.geometry.translate(0, 0.55, 0); m.position.set(x, y - 0.55, 0.9); grp.add(m); return m; }
  var p1 = dongHo(-2.2, Y + RV + 0.75, 0xFF7043, bom), p2 = dongHo(-1.65, Y + RV + 0.75, 0x80CBC4, bom);
  var lon = [], nho = [], nhoG = [];
  for (k = 0; k < 34; k++) { var s = U.sphere(0.15, mLon, [0, 0, 0]); ret.add(s); lon.push(s); }
  for (k = 0; k < 70; k++) { var n = U.sphere(0.07, mNho, [0, 0, 0]); per.add(n); nho.push(n); }
  for (k = 0; k < 24; k++) { var q = U.sphere(0.07, mNho, [0, 0, 0]); vao.add(q); nhoG.push(q); }
  tt.add(U.box(12.5, 0.08, 4.2, can(0x1E262E), [-0.2, 0.2, 0]));
  var st = { t: null, q: 0, s: 0 };
  function capNhat(tg, e, val) {
    var dp = (val ? val.dp : 55) / 100, dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.s += dt * (0.35 + 0.9 * dp); st.q += dt * dp;
    for (k = 0; k < 34; k++) {
      var u = ((st.s * 0.11 + k / 34) % 1 + 1) % 1, a = k * 2.399963 + tg * 0.4, r = (RM - 0.2) * Math.sqrt((k * 0.618034) % 1), x = X0 - 1.45 + u * (X1 - X0 + 2.9), trongOng = x < X0 - 0.05 || x > X1 + 0.05;
      var rr = trongOng ? Math.min(r, 0.24) : r; lon[k].position.set(x, Y + Math.sin(a) * rr, Math.cos(a) * rr);
    }
    for (k = 0; k < 70; k++) {
      var w = ((st.q * 0.28 + (k * 0.618034) % 1) % 1 + 1) % 1, x0 = X0 + 0.5 + ((k * 0.754877) % 1) * (X1 - X0 - 1.0), an = Math.PI * (1.05 + 0.9 * ((k * 0.569) % 1)), px, py, pz;
      if (w < 0.35) { var f = w / 0.35, ra = 0.25 + (RV - 0.45) * f; px = x0; py = Y + Math.sin(an) * ra; pz = Math.cos(an) * ra; }
      else if (w < 0.7) { var g2 = (w - 0.35) / 0.35; px = x0 + (1.6 - x0) * g2; py = Y + Math.sin(an) * (RV - 0.2) * (1 - g2) - (RV - 0.2) * g2; pz = Math.cos(an) * (RV - 0.2) * (1 - g2); }
      else { var h = (w - 0.7) / 0.3; px = 1.6 + Math.sin(k) * 0.12 * (h > 0.7 ? 3 : 1); py = Y - RV + 0.1 - h * (Y - RV - 0.45); pz = Math.cos(k) * 0.12 * (h > 0.7 ? 3 : 1); }
      nho[k].visible = dp > 0.03 && (k / 70) < 0.25 + 0.75 * dp; nho[k].position.set(px, py, pz);
    }
    for (k = 0; k < 24; k++) { var u2 = ((st.s * 0.2 + k / 24) % 1 + 1) % 1; nhoG[k].position.set(X0 - 1.45 + u2 * 1.8, Y + Math.sin(k * 2.4) * 0.26, Math.cos(k * 2.4) * 0.26); }
    canh.rotation.z = -st.s * 5; p1.scale.y = Math.max(0.05, 0.25 + 0.75 * dp); p2.scale.y = 0.25;
  }
  capNhat(0, 0, { dp: 55 });
  return {
    ten: 'Màng: permeate và retentate', camera: { pos: [0.6, 5.4, 13.8], target: [-0.1, 2.35, 0] }, khoangCachMax: 21,
    dieuKhien: [{ id: 'dp', nhan: 'Chênh lệch áp suất qua màng', min: 0, max: 100, buoc: 1, mac: 55, don: '', chu: function (v) { return v < 4 ? 'bằng 0: không có dòng qua màng' : v < 40 ? 'nhỏ' : v < 75 ? 'vừa' : 'lớn'; } }],
    boPhan: [
      { so: 1, id: 'vao', ten: 'Dòng vào', obj: vao, neo: [X0 - 0.8, Y + 0.75, 0], tach: [-1.2, 0, 0], chucNang: 'Pha lỏng chứa các cấu tử cùng tan hoặc hạt rắn rất nhỏ.' },
      { so: 2, id: 'bom', ten: 'Bơm tạo chênh lệch áp suất', obj: bom, neo: [X0 - 2.2, Y - 0.95, 0], tach: [-1.6, 0.8, 0], chucNang: 'Động lực là chênh lệch áp suất hai bên màng do bơm tạo ra.' },
      { so: 3, id: 'mang', ten: 'Membrane (trong vỏ kín chịu áp)', obj: mang, neo: [-0.6, Y + RM + 0.25, 0.4], tach: [0, 1.9, 0], chucNang: 'Tách các cấu tử có phân tử lượng khác nhau; thiết bị luôn kín và chịu áp.' },
      { so: 4, id: 'permeate', ten: 'Permeate (đi qua màng)', obj: per, neo: [2.8, 0.75, 0.6], tach: [0.4, -0.2, 1.8], chucNang: 'Dòng đi qua màng.' },
      { so: 5, id: 'retentate', ten: 'Retentate (bị giữ lại)', obj: ret, neo: [X1 + 1.2, Y + 0.75, 0], tach: [1.4, 0, 0], chucNang: 'Dòng bị giữ lại.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF6C00', 'Cấu tử bị giữ'], ['#4FC3F7', 'Phần đi qua màng']],
    buoc: [
      { ten: 'Pha lỏng chứa nhiều cấu tử đi vào màng', pha: [], bp: 'vao' },
      { ten: 'Bơm tạo chênh lệch áp suất hai bên màng; thiết bị kín, chịu áp', pha: [], bp: 'bom' },
      { ten: 'Phần đi qua màng là permeate', pha: [], bp: 'permeate' },
      { ten: 'Phần bị giữ lại là retentate', pha: [], bp: 'retentate' },
    ],
  };
};
