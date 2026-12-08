/* Mô hình: VẠCH 0,85 VÀ DẢI NGƯỠNG CỦA C. botulinum – bài D008, Cảnh 4.2.
   NGUỒN BÀI (FDA): 0,85 là ngưỡng an toàn cho mầm bệnh, dựa trên aw tối thiểu để S. aureus phát triển; nấm men, nấm mốc mọc được ở aw thấp hơn; đồ hộp aw thành phẩm kiểm soát ở 0,85 trở xuống nằm ngoài
   phạm vi 21 CFR phần 108, 113, 114; C. botulinum aw tối thiểu khoảng 0,93, tùy đặc tính sản phẩm có thể tới 0,96. Ngưỡng là khi các yếu tố khác thuận lợi.
   Cách vẽ của album: một thước aw từ 0,80 đến 1,00 dựng ngang, vị trí vạch đúng tỷ lệ; thanh trượt đặt aw của mẫu. Vùng nấm men, nấm mốc không vẽ mốc vì bài không cho số. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thuoc-do-nguong-aw'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var i, k, X0 = -6, X1 = 6, Y = 1.0;
  function X(a) { return X0 + (X1 - X0) * (a - 0.8) / 0.2; }
  var gThuoc = new T.Group(), gVach = new T.Group(), gDai = new T.Group(), gMau = new T.Group(), gKQ = new T.Group(), tt = new T.Group();
  function nhan(w, h, mau, co) { var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv); var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 8, 1); var cu = ''; s.userData.viet = function (t, m) { if (t + m === cu) return; cu = t + m; c.clearRect(0, 0, 1024, 128); c.fillStyle = m || mau; c.font = 'bold ' + (co || 70) + 'px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 512, 66); tex.needsUpdate = true; }; if (h) s.userData.viet(h, mau); return s; }
  gThuoc.add(U.box(X1 - X0 + 0.5, 0.5, 1.4, can(0x455A64), [0, Y, 0]));
  for (i = 0; i <= 20; i++) { var a = 0.8 + i * 0.01; gThuoc.add(U.box(0.045, 0.04, i % 5 ? 0.35 : 0.8, can(0xECEFF1), [X(a), Y + 0.27, 0.3])); if (i % 5 === 0) { var s = nhan(2.6, a.toFixed(2).replace('.', ','), '#ECEFF1', 84); s.position.set(X(a), Y - 0.62, 0.85); gThuoc.add(s); } }
  gVach.add(U.box(0.12, 3.0, 1.5, can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.55, transparent: true, opacity: 0.85 }), [X(0.85), Y + 1.75, 0]));
  var nv = nhan(5.0, '0,85: vạch mầm bệnh', '#FF8A80'); nv.position.set(X(0.85), Y + 3.75, 0); gVach.add(nv);
  gDai.add(U.box(X(0.96) - X(0.93), 2.1, 1.5, mo(0xFFB300, 0.42), [(X(0.93) + X(0.96)) / 2, Y + 1.3, 0])); [0.93, 0.96].forEach(function (a) { gDai.add(U.box(0.08, 2.1, 1.52, can(0xFFB300, { emissive: 0xFF8F00, emissiveIntensity: 0.7 }), [X(a), Y + 1.3, 0])); });
  var nd = nhan(6.0, 'C. botulinum: dải 0,93–0,96', '#FFD54F'); nd.position.set(X(0.945) - 1.5, Y + 2.75, 0.2); gDai.add(nd);
  var moc = new T.Group(); gMau.add(moc);
  var kh = new T.Mesh(new T.ConeGeometry(0.34, 0.75, 24), can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.7 })); kh.rotation.x = Math.PI; kh.position.y = Y + 1.15; moc.add(kh);
  var cau = U.sphere(0.3, can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.7 }), [0, Y + 1.8, 0]); moc.add(cau);
  var nm = nhan(4.2, '', '#B3E5FC'); nm.position.set(0, Y + 4.55, 0.2); moc.add(nm);
  var kq1 = nhan(11, '', '#FFFFFF', 54), kq2 = nhan(11, '', '#FFFFFF', 54); kq1.position.set(0, Y - 1.5, 1.2); kq2.position.set(0, Y - 2.15, 1.2); gKQ.add(kq1); gKQ.add(kq2);
  tt.add(U.box(14.5, 0.08, 3.6, can(0x1E262E), [0, Y - 0.35, -0.2]));
  var st = { x: X(0.9) };
  function capNhat(tg, e, val) {
    var a = (val ? val.aw : 90) / 100;
    st.x += (X(a) - st.x) * 0.2; moc.position.x = st.x; cau.position.y = Y + 1.8 + Math.sin(tg * 3) * 0.07;
    nm.userData.viet('mẫu: aw ' + a.toFixed(2).replace('.', ','));
    kq1.userData.viet(a <= 0.85 ? 'Ở mức 0,85 trở xuống: theo vạch an toàn mầm bệnh' : a < 0.93 ? 'Trên 0,85: vượt vạch mầm bệnh' : a <= 0.96 ? 'Trong dải ngưỡng của C. botulinum: không kết luận an toàn' : 'Trên dải ngưỡng của C. botulinum', a <= 0.85 ? '#A5D6A7' : a < 0.93 ? '#FFCC80' : '#FF8A80');
    kq2.userData.viet(a <= 0.85 ? '(nấm men, nấm mốc vẫn có thể mọc ở aw thấp)' : 'pH, nhiệt độ, chất bảo quản cùng tác động', '#CFD8DC');
  }
  capNhat(0, 0, { aw: 90 });
  return {
    ten: 'Vạch 0,85 và dải ngưỡng', camera: { pos: [0, 5.2, 18.0], target: [0, 2.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'aw', nhan: 'aw của mẫu (phần trăm của 1)', min: 80, max: 99, buoc: 1, mac: 90, don: '', chu: function (v) { return (v / 100).toFixed(2).replace('.', ','); } }],
    boPhan: [
      { so: 1, id: 'thuoc', ten: 'Thước aw 0,80–1,00', obj: gThuoc, neo: [X0 + 0.3, Y + 0.35, 0.8], tach: [0, -0.5, 1.4], chucNang: 'Vị trí các mốc đúng theo tỷ lệ.' },
      { so: 2, id: 'vach', ten: 'Vạch 0,85', obj: gVach, neo: [X(0.85), Y + 3.2, 0.8], tach: [-1.0, 0.8, 0], chucNang: 'Ngưỡng an toàn cho mầm bệnh, dựa trên S. aureus.' },
      { so: 3, id: 'dai', ten: 'Dải 0,93–0,96', obj: gDai, neo: [X(0.96), Y + 1.6, 0.8], tach: [1.2, 0.5, 0], chucNang: 'aw tối thiểu của C. botulinum tùy đặc tính sản phẩm.' },
      { so: 4, id: 'mau', ten: 'Mẫu đang xét', obj: gMau, neo: [X(0.9), Y + 1.8, 0.4], tach: [0, 1.4, 1.0], chucNang: 'Kéo thanh để đặt aw của mẫu.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Vạch 0,85'], ['#FFB300', 'Dải C. botulinum']],
    buoc: [
      { ten: '0,85 là ngưỡng an toàn cho mầm bệnh', pha: [], bp: 'vach' },
      { ten: 'C. botulinum: aw tối thiểu là một dải 0,93 đến 0,96', pha: [], bp: 'dai' },
      { ten: 'pH, nhiệt độ, chất bảo quản cùng tác động lên ngưỡng', pha: [], bp: 'mau' },
    ],
  };
};
