/* Mô hình: CÁC YẾU TỐ QUYẾT ĐỊNH HIỆU QUẢ TÁCH LY TÂM – bài CNTP-Ngay01, Cảnh 1.3.
   NGUỒN BÀI (khẳng định của bài, LVVM 2011 tr.86–87): độ nhớt pha lỏng càng lớn thì trở lực càng lớn, tách càng chậm; chênh lệch khối lượng riêng không nên thấp hơn 3%; nhiệt độ cao làm giảm độ nhớt
   (tách béo sữa thường khoảng 60 °C, nhưng nhiệt có thể làm biến đổi vitamin, protein); vận tốc và bán kính lớn thì tách tốt hơn nhưng thiết bị phải bền, đắt hơn; thời gian lưu dài tách tốt nhưng giảm năng suất.
   KIẾN THỨC NỀN (chỉ để vẽ đúng chiều): tốc độ giọt đi theo phương bán kính tăng theo chênh lệch khối lượng riêng và lực ly tâm, giảm theo độ nhớt (quan hệ kiểu Stokes).
   Cách vẽ của album: một khe tách nhìn từ bên; dòng vào bên trái, ra bên phải; giọt nặng đi dần ra thành (phía dưới). Giọt chạm thành trước cửa ra là tách được. Mọi tốc độ là định tính, không có số đo;
   không biểu diễn chênh lệch khối lượng riêng bằng thanh riêng. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['yeu-to-tach-ly-tam'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.7, roughness: 0.3 }), mBat = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.45 }), mThoat = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.45 });
  var X0 = -4.2, X1 = 3.6, YT = 3.6, YD = 1.2, i, k, N = 40;
  var khe = new T.Group(), giot = new T.Group(), thanh = new T.Group(), dem = new T.Group(), tt = new T.Group();
  khe.add(U.box(X1 - X0, 0.12, 1.5, mKim, [0, YT, 0])); khe.add(U.box(X1 - X0, YT - YD, 0.08, mo(0xCFE8F5, 0.1), [0, (YT + YD) / 2, -0.75]));
  var dich = U.box(X1 - X0, YT - YD - 0.12, 1.42, mo(0xE8C98A, 0.2), [0, (YT + YD) / 2, 0]); khe.add(dich);
  thanh.add(U.box(X1 - X0, 0.28, 1.5, can(0x546E7A, { metalness: 0.6 }), [0, YD - 0.12, 0]));
  // mũi tên dòng vào, dòng ra, và hướng lực ly tâm
  function mui(x, y, dx, dy, mau) { var m = can(mau, { emissive: mau, emissiveIntensity: 0.5 }), g = new T.Group(); g.add(U.tube([x, y, 0], [x + dx, y + dy, 0], 0.08, m)); var c = new T.Mesh(new T.ConeGeometry(0.2, 0.36, 16), m); c.position.set(x + dx, y + dy, 0); c.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; g.add(c); return g; }
  tt.add(mui(X0 - 1.1, 2.4, 0.75, 0, 0x4FC3F7)); tt.add(mui(X1 + 0.3, 2.4, 0.75, 0, 0x4FC3F7));
  var mLuc = mui(X0 - 0.55, YT + 0.1, 0, -1.0, 0x80DEEA); tt.add(mLuc);
  tt.add(U.box(12, 0.08, 4, can(0x1E262E), [0, 0.25, 0]));
  var hs = []; for (k = 0; k < N; k++) { var s = U.sphere(0.13, can(0xFFB74D, { emissive: 0xE65100, emissiveIntensity: 0.3 }), [0, 0, 0]); giot.add(s); hs.push(s); }
  var mGoc = hs[0].material;
  // cột tỷ lệ tách được
  var ong = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 3.0, 24), mo(0xFFFFFF, 0.14)); ong.position.set(4.95, 2.3, 0); dem.add(ong);
  var muc = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 3.0, 24), can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.55 })); muc.geometry.translate(0, 1.5, 0); muc.position.set(4.95, 0.8, 0); dem.add(muc);
  var st = { t: null, s: 0, muc: 0.4 };
  function capNhat(tg, e, val) {
    var nh = (val ? val.nhiet : 30) / 100, w = (val ? val.quay : 40) / 100, lu = (val ? val.luuluong : 50) / 100, nhot = val ? val.nhot / 100 : 0.5;
    var muy = (0.35 + 1.3 * nhot) * (1.25 - 0.75 * nh);                     // độ nhớt hiệu dụng: tăng theo nhớt, giảm khi gia nhiệt
    var vr = 0.16 + 1.5 * Math.pow(0.25 + w, 2) / muy * 0.62;                // tốc độ ra thành (định tính)
    var vx = 0.55 + 2.2 * lu;                                               // tốc độ dòng dọc khe: lưu lượng lớn thì thời gian lưu ngắn
    var dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.s += dt * vx;
    var D = X1 - X0, duoc = 0;
    for (k = 0; k < N; k++) {
      var y0 = YD + 0.22 + ((k * 0.754877) % 1) * (YT - YD - 0.45), roi = (y0 - YD - 0.14) / vr * vx;   // quãng dọc cần để chạm thành
      var ok = roi <= D; if (ok) duoc++;
      var x = ((st.s + k * D / N * 1.37) % D), y = Math.max(YD + 0.15, y0 - x / vx * vr);
      hs[k].position.set(X0 + x, y, ((k * 0.569) % 1 - 0.5) * 1.1);
      hs[k].material = y <= YD + 0.16 ? mBat : (!ok && x > D * 0.72 ? mThoat : mGoc);
    }
    st.muc += (duoc / N - st.muc) * 0.15; muc.scale.y = Math.max(0.001, st.muc);
    mLuc.scale.set(1, 0.55 + 0.9 * w, 1); mLuc.position.y = (YT + 0.1) * (1 - (0.55 + 0.9 * w));
    dich.material.opacity = 0.12 + 0.22 * Math.min(1, muy);
  }
  capNhat(0, 0, { nhiet: 30, quay: 40, luuluong: 50, nhot: 50 });
  function muc3(a, b, c) { return function (v) { return v < 34 ? a : v < 67 ? b : c; }; }
  return {
    ten: 'Yếu tố quyết định hiệu quả tách', camera: { pos: [1.2, 4.7, 14.8], target: [0.6, 2.25, 0] }, khoangCachMax: 21,
    dieuKhien: [
      { id: 'nhot', nhan: 'Độ nhớt', min: 0, max: 100, buoc: 1, mac: 50, don: '', chu: muc3('thấp', 'vừa', 'cao') },
      { id: 'nhiet', nhan: 'Gia nhiệt', min: 0, max: 100, buoc: 1, mac: 30, don: '', chu: muc3('ít', 'vừa', 'nhiều (coi chừng vitamin, protein)') },
      { id: 'quay', nhan: 'Vận tốc quay', min: 0, max: 100, buoc: 1, mac: 40, don: '', chu: muc3('thấp', 'vừa', 'cao (máy phải bền hơn)') },
      { id: 'luuluong', nhan: 'Lưu lượng vào', min: 0, max: 100, buoc: 1, mac: 50, don: '', chu: muc3('nhỏ: lưu lâu', 'vừa', 'lớn: lưu ngắn') }],
    boPhan: [
      { so: 1, id: 'khe', ten: 'Khe tách chứa pha lỏng', obj: khe, neo: [X0 + 0.4, YT + 0.45, 0], tach: [0, 0.9, 0], chucNang: 'Độ nhớt pha lỏng càng lớn thì trở lực càng lớn, tách càng chậm.' },
      { so: 2, id: 'giot', ten: 'Cấu tử cần tách', obj: giot, neo: [-1.0, 2.9, 0.8], tach: [0, 0, 2.0], chucNang: 'Chênh lệch khối lượng riêng không nên thấp hơn 3%.' },
      { so: 3, id: 'thanh', ten: 'Thành thu cấu tử đã tách', obj: thanh, neo: [1.8, YD - 0.45, 0.8], tach: [0, -0.7, 0], chucNang: 'Cấu tử tới được thành trong thời gian lưu thì tách được.' },
      { so: 4, id: 'hieuqua', ten: 'Tỷ lệ tách được (định tính)', obj: dem, neo: [4.4, 4.35, 0], tach: [0.9, 0, 0], chucNang: 'Đổi theo độ nhớt, nhiệt độ, vận tốc và thời gian lưu.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Đã chạm thành: tách được'], ['#EF5350', 'Sắp ra ngoài: chưa tách']],
    buoc: [
      { ten: 'Độ nhớt cao thì trở lực lớn, tách chậm', pha: [], bp: 'khe' },
      { ten: 'Gia nhiệt làm giảm độ nhớt nhưng có thể làm biến đổi vitamin, protein', pha: [], bp: 'khe' },
      { ten: 'Quay nhanh hơn thì lực lớn, tách tốt hơn nhưng máy phải bền và đắt hơn', pha: [], bp: 'giot' },
      { ten: 'Lưu lâu thì tách tốt nhưng năng suất giảm', pha: [], bp: 'hieuqua' },
    ],
  };
};
