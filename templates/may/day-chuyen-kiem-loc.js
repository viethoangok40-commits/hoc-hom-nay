/* Mô hình: KIỂM TRA CHỈ PHÂN LOẠI, KHÔNG LÀM CHẤT LƯỢNG TỐT LÊN – bài CNTP-Ngay02, Cảnh 2.4.
   NGUỒN BÀI (slide "Những quan niệm sai"): kiểm tra chỉ phân loại, sàng lọc sản phẩm, bản thân nó không cải tiến chất lượng; chất lượng cần "nhập thân" vào sản phẩm từ nghiên cứu, thiết kế.
   Cách vẽ của album (không phải số đo): dây chuyền sản xuất → trạm kiểm tra → hai ngả đạt / loại. Thanh trượt "đưa chất lượng vào từ thiết kế" làm tỷ lệ lỗi NGAY TỪ ĐẦU giảm; số chai và tỷ lệ chỉ để
   minh họa, không dùng con số 60–70% của slide (slide không kèm nguồn). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['day-chuyen-kiem-loc'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mDat = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.4 }), mLoi = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.45 }), mChua = can(0xB0BEC5);
  var i, k, N = 22, YB = 1.5;
  var gTK = new T.Group(), gSX = new T.Group(), gKT = new T.Group(), gDat = new T.Group(), gLoai = new T.Group(), gSP = new T.Group(), tt = new T.Group();
  /* bàn thiết kế ở đầu chuyền */
  gTK.add(U.box(1.9, 0.14, 1.7, can(0x5D4037), [-7.0, 1.5, 0])); [[-0.8, -0.7], [0.8, -0.7], [-0.8, 0.7], [0.8, 0.7]].forEach(function (p) { gTK.add(U.tube([-7.0 + p[0], 0.2, p[1]], [-7.0 + p[0], 1.5, p[1]], 0.08, mKim)); });
  var ban = U.box(1.5, 0.05, 1.2, can(0x1565C0, { emissive: 0x0D47A1, emissiveIntensity: 0.3 }), [-7.0, 1.6, 0]); gTK.add(ban);
  for (i = 0; i < 5; i++) gTK.add(U.box(1.2 - i * 0.12, 0.02, 0.05, can(0xFFFFFF), [-7.0, 1.64, -0.4 + i * 0.2]));
  /* máy sản xuất */
  gSX.add(U.box(1.7, 2.3, 1.9, mo(0x78909C, 0.55), [-4.5, YB + 1.35, 0])); var banh = new T.Mesh(new T.TorusGeometry(0.5, 0.13, 10, 24), mKim); banh.position.set(-4.5, YB + 1.9, 1.0); gSX.add(banh);
  /* băng tải chính và hai ngả */
  tt.add(U.box(8.4, 0.2, 1.2, can(0x37474F), [-1.1, YB - 0.1, 0])); for (i = 0; i < 12; i++) { var cl = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 1.3, 16), mKim); cl.rotation.x = Math.PI / 2; cl.position.set(-5.1 + i * 0.73, YB - 0.28, 0); tt.add(cl); }
  [-4.6, -1.2, 2.4].forEach(function (x) { tt.add(U.tube([x, 0.15, 0.4], [x, YB - 0.25, 0.4], 0.1, mKim)); });
  gDat.add(U.box(3.6, 0.2, 1.2, can(0x2E7D32), [4.9, YB - 0.1, 0]));
  gDat.add(U.box(1.7, 0.9, 1.7, mo(0x66BB6A, 0.22), [7.4, YB - 0.2, 0]));
  var doc = U.box(3.0, 0.14, 1.0, can(0xC62828), [3.5, YB - 0.65, 2.0]); doc.rotation.x = 0.28; gLoai.add(doc);
  gLoai.add(U.box(2.0, 0.9, 1.6, mo(0xEF5350, 0.22), [3.5, 0.65, 3.4]));
  /* trạm kiểm tra: khung, đầu đọc, tay gạt */
  gKT.add(U.tube([2.3, 0.2, -0.85], [2.3, 4.0, -0.85], 0.11, mKim)); gKT.add(U.tube([2.3, 4.0, -0.85], [2.3, 4.0, 0], 0.11, mKim));
  gKT.add(U.box(0.8, 0.5, 0.8, can(0x263238), [2.3, 3.75, 0]));
  var tia = new T.Mesh(new T.CylinderGeometry(0.05, 0.42, 1.5, 24, 1, true), mo(0xFFEB3B, 0.3)); tia.position.set(2.3, 2.75, 0); gKT.add(tia);
  var gat = new T.Group(); gat.add(U.box(0.14, 0.4, 1.3, can(0xFFB300), [0, 0, 0.65])); gat.position.set(2.95, YB + 0.35, -0.75); gKT.add(gat);
  var sp = []; for (k = 0; k < N; k++) {
    var g = new T.Group(); var th = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 0.62, 20), mChua); th.position.y = 0.31; var co = new T.Mesh(new T.CylinderGeometry(0.1, 0.18, 0.26, 16), mChua); co.position.y = 0.75; var nap = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.12, 14), mKim); nap.position.y = 0.94;
    g.add(th); g.add(co); g.add(nap); gSP.add(g); sp.push({ g: g, th: th, co: co, nap: nap, h: (k * 0.618034) % 1 });
  }
  tt.add(U.box(17.5, 0.08, 7, can(0x1E262E), [0, 0.1, 0.9]));
  function capNhat(tg, e, val) {
    var tk = (val ? val.tk : 0) / 100, tyLoi = 0.45 - 0.38 * tk;
    sp.forEach(function (o, k) {
      var u = (tg * 0.055 + k / N) % 1, x = -4.4 + u * 12.6, loi = o.h < tyLoi, y = YB, z = 0;
      if (x > 2.7) {
        if (loi) { var f = Math.min(1, (x - 2.7) / 2.6); z = 3.4 * f; y = YB - 1.0 * f; x = 2.7 + 0.8 * Math.min(1, f * 1.5); }
        else if (x > 7.4) { y = YB - 0.55; x = 7.4 + Math.sin(k) * 0.4; z = Math.cos(k * 2) * 0.45; }
      }
      o.g.position.set(x, y, z); o.g.visible = u > 0.01;
      var daKiem = o.g.position.x > 2.3 || z > 0, m = daKiem ? (loi ? mLoi : mDat) : mChua;
      o.th.material = m; o.co.material = m; o.nap.rotation.z = loi ? 0.55 : 0; o.nap.position.x = loi ? 0.07 : 0;
    });
    var coLoi = sp.some(function (o) { var p = o.g.position; return o.h < tyLoi && p.x > 2.4 && p.x < 3.2 && p.z < 1.0; });
    gat.rotation.y = coLoi ? 0.55 : 0; banh.rotation.z = -tg * 2; ban.material.emissiveIntensity = 0.2 + 0.9 * tk;
  }
  capNhat(0, 0, { tk: 0 });
  return {
    ten: 'Kiểm tra chỉ sàng lọc', camera: { pos: [2.6, 9.4, 17.4], target: [0.3, 1.6, 0.8] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'tk', nhan: 'Đưa chất lượng vào từ thiết kế', min: 0, max: 100, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 25 ? 'gần như không: lỗi làm ra nhiều' : v < 70 ? 'một phần' : 'nhiều: lỗi giảm ngay từ đầu'; } }],
    boPhan: [
      { so: 1, id: 'thietke', ten: 'Nghiên cứu, thiết kế', obj: gTK, neo: [-7.6, 1.8, 0.6], tach: [-1.2, 0.8, 0], chucNang: 'Nơi chất lượng cần được "nhập thân" vào sản phẩm.' },
      { so: 2, id: 'sanxuat', ten: 'Sản xuất', obj: gSX, neo: [-4.5, 4.0, 0.9], tach: [0, 1.6, 0], chucNang: 'Làm ra cả sản phẩm đạt lẫn không đạt.' },
      { so: 3, id: 'sanpham', ten: 'Sản phẩm', obj: gSP, neo: [-1.3, 2.7, 0.3], tach: [0, 1.2, 1.2], chucNang: 'Qua trạm kiểm tra vẫn là chính nó.' },
      { so: 4, id: 'kiemtra', ten: 'Trạm kiểm tra', obj: gKT, neo: [2.3, 4.4, 0], tach: [0, 1.4, -0.8], chucNang: 'Chỉ phân loại, sàng lọc.' },
      { so: 5, id: 'dat', ten: 'Ngả đạt', obj: gDat, neo: [7.4, 2.0, 0.8], tach: [1.4, 0, 0], chucNang: 'Sản phẩm đạt yêu cầu đi tiếp.' },
      { so: 6, id: 'loai', ten: 'Ngả loại', obj: gLoai, neo: [4.6, 1.2, 3.6], tach: [0, 0, 1.8], chucNang: 'Sản phẩm không đạt bị loại; lỗi đã làm ra rồi.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Đạt'], ['#EF5350', 'Không đạt']],
    buoc: [
      { ten: 'Kiểm tra chỉ phân loại, sàng lọc sản phẩm', pha: [], bp: 'kiemtra' },
      { ten: 'Loại hàng lỗi không làm chất lượng tốt lên', pha: [], bp: 'loai' },
      { ten: 'Chất lượng phải được đưa vào từ nghiên cứu, thiết kế', pha: [], bp: 'thietke' },
    ],
  };
};
