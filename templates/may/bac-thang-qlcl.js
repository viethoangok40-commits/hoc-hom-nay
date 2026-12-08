/* Mô hình: NĂM BẬC PHƯƠNG THỨC QUẢN LÝ CHẤT LƯỢNG – bài CNTP-Ngay02, Cảnh 2.1 (thay hoạt hình 2D "q2-bac-thang-qlcl").
   NGUỒN BÀI (slide 05/11 của cô): kiểm tra (loại bỏ sản phẩm không đạt) → kiểm soát (4M) → đảm bảo (tạo niềm tin cho khách hàng) → TQC (con người chủ đạo) → TQM (bảo đảm lợi ích mọi bên liên quan).
   Giới hạn như bài: buổi 1 chỉ có bốn giai đoạn (không có TQC); số "5 yếu tố 4M" chưa khớp.
   Cách vẽ của album: mỗi bậc đặt một cảnh nhỏ gợi đúng ý chính của bậc (rổ loại bỏ; bốn khối 4M; tấm khiên cho khách hàng; nhóm người; vòng các bên liên quan). Chiều cao bậc không phải số đo. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['bac-thang-qlcl'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  var mKim = can(0xB0BEC5, { metalness: 0.75, roughness: 0.3 }), mNguoi = can(0xFFCC80), mDo = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.35 }), mXanh = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.35 });
  var i, k, W = 2.7, tt = new T.Group(), g = [0, 1, 2, 3, 4].map(function () { return new T.Group(); }), vatDong = [];
  function nhan(chu, w) { var cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = '#FFFFFF'; c.font = 'bold 68px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, chu, 256, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 4, 1); return s; }
  var MAU = [0x455A64, 0x00695C, 0x2E7D32, 0x558B2F, 0x9E7D0A], TEN = ['Kiểm tra', 'Kiểm soát', 'Đảm bảo', 'TQC', 'TQM'];
  function X(n) { return -5.6 + n * 2.8; }
  function H(n) { return 0.8 + n * 0.72; }
  for (i = 0; i < 5; i++) { g[i].add(U.box(W, H(i), 2.4, can(MAU[i]), [X(i), H(i) / 2 + 0.1, 0])); var s = nhan(TEN[i], 2.6); s.position.set(X(i), Math.max(0.5, H(i) - 0.3), 1.3); g[i].add(s); }
  function nguoi(gr, x, y, z, mat) { var n = new T.Group(); n.add(U.sphere(0.17, mNguoi, [0, 0.66, 0])); var th = new T.Mesh(new T.CylinderGeometry(0.1, 0.22, 0.46, 16), mat); th.position.y = 0.27; n.add(th); n.position.set(x, y, z); gr.add(n); return n; }
  /* 1: sản phẩm và rổ loại bỏ */
  var y0 = H(0) + 0.1; for (k = 0; k < 4; k++) g[0].add(U.box(0.34, 0.34, 0.34, k === 2 ? mDo : mXanh, [X(0) - 0.75 + k * 0.4, y0 + 0.17, -0.45]));
  var ro = new T.Mesh(new T.CylinderGeometry(0.46, 0.36, 0.55, 24, 1, true), can(0x8D6E63, { side: T.DoubleSide })); ro.position.set(X(0) + 0.55, y0 + 0.28, 0.4); g[0].add(ro);
  var roi = U.box(0.3, 0.3, 0.3, mDo, [0, 0, 0]); g[0].add(roi); vatDong.push(function (tg) { var f = (tg * 0.45) % 1; roi.position.set(X(0) + 0.05 + 0.5 * f, y0 + 0.2 + Math.sin(Math.PI * f) * 0.9, -0.45 + 0.85 * f); roi.rotation.set(f * 4, f * 3, 0); });
  /* 2: bốn khối 4M quay */
  var y1 = H(1) + 0.1, bon = [0x42A5F5, 0xAB47BC, 0xFFB74D, 0x26A69A].map(function (c, n) { var b = U.box(0.48, 0.48, 0.48, can(c, { emissive: c, emissiveIntensity: 0.2 }), [0, 0, 0]); g[1].add(b); return b; });
  vatDong.push(function (tg) { bon.forEach(function (b, n) { var a = tg * 0.7 + n * Math.PI / 2; b.position.set(X(1) + Math.cos(a) * 0.72, y1 + 0.5, Math.sin(a) * 0.72); b.rotation.y = -a; }); });
  /* 3: tấm khiên trước khách hàng */
  var y2 = H(2) + 0.1; nguoi(g[2], X(2) + 0.65, y2, 0, can(0x1E88E5));
  var hk = new T.Shape(); hk.moveTo(0, 0.65); hk.lineTo(0.55, 0.42); hk.lineTo(0.45, -0.25); hk.lineTo(0, -0.65); hk.lineTo(-0.45, -0.25); hk.lineTo(-0.55, 0.42); hk.lineTo(0, 0.65);
  var khien = new T.Mesh(new T.ExtrudeGeometry(hk, { depth: 0.16, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 }), can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.4, metalness: 0.5 })); khien.position.set(X(2) - 0.35, y2 + 0.75, -0.08); g[2].add(khien);
  vatDong.push(function (tg) { khien.rotation.y = Math.sin(tg * 1.2) * 0.45; });
  /* 4: con người chủ đạo */
  var y3 = H(3) + 0.1, doi = []; for (k = 0; k < 6; k++) { var a = k / 6 * Math.PI * 2; doi.push(nguoi(g[3], X(3) + Math.cos(a) * 0.75, y3, Math.sin(a) * 0.65, k % 2 ? mXanh : can(0xFFB74D))); }
  vatDong.push(function (tg) { doi.forEach(function (n, k) { n.position.y = y3 + Math.max(0, Math.sin(tg * 2 + k)) * 0.14; }); });
  /* 5: vòng các bên liên quan quanh tâm */
  var y4 = H(4) + 0.1, tam = U.sphere(0.3, can(0xFFD54F, { emissive: 0xFFA000, emissiveIntensity: 0.6 }), [X(4), y4 + 0.75, 0]); g[4].add(tam);
  var ben = new T.Group(); ben.position.set(X(4), y4 + 0.1, 0); g[4].add(ben);
  for (k = 0; k < 5; k++) { var a2 = k / 5 * Math.PI * 2; nguoi(ben, Math.cos(a2) * 1.0, 0, Math.sin(a2) * 0.9, can([0x42A5F5, 0xAB47BC, 0x26A69A, 0xEF5350, 0x8D6E63][k])); ben.add(U.tube([0, 0.65, 0], [Math.cos(a2) * 0.78, 0.55, Math.sin(a2) * 0.7], 0.025, mKim)); }
  var vien = new T.Mesh(new T.TorusGeometry(1.32, 0.07, 10, 60), can(0xFFD54F, { emissive: 0xFFA000, emissiveIntensity: 0.6 })); vien.rotation.x = Math.PI / 2; vien.position.set(X(4), y4 + 0.06, 0); g[4].add(vien);
  vatDong.push(function (tg) { ben.rotation.y = tg * 0.35; });
  tt.add(U.box(15, 0.1, 4, can(0x1E262E), [0, 0.03, 0]));
  function capNhat(tg) { vatDong.forEach(function (f) { f(tg); }); }
  capNhat(0);
  return {
    ten: 'Năm bậc quản lý chất lượng', camera: { pos: [2.2, 8.6, 20.0], target: [1.35, 2.5, 0] }, khoangCachMax: 28,
    boPhan: [
      { so: 1, id: 'bac1', ten: 'Kiểm tra chất lượng', obj: g[0], neo: [X(0), H(0) + 1.5, 0], tach: [-1.6, 0, 0], chucNang: 'Loại bỏ sản phẩm không đạt yêu cầu.' },
      { so: 2, id: 'bac2', ten: 'Kiểm soát chất lượng', obj: g[1], neo: [X(1), H(1) + 1.6, 0], tach: [-0.8, 0, 0], chucNang: 'Kiểm soát các yếu tố cơ bản 4M.' },
      { so: 3, id: 'bac3', ten: 'Đảm bảo chất lượng', obj: g[2], neo: [X(2), H(2) + 1.9, 0], tach: [0, 1.2, 0], chucNang: 'Xây hệ thống để tạo niềm tin cho khách hàng.' },
      { so: 4, id: 'bac4', ten: 'TQC', obj: g[3], neo: [X(3), H(3) + 1.6, 0], tach: [0.8, 0.8, 0], chucNang: 'Con người đóng vai trò chủ đạo.' },
      { so: 5, id: 'bac5', ten: 'TQM', obj: g[4], neo: [X(4), H(4) + 1.7, 0], tach: [1.6, 0.4, 0], chucNang: 'Quản lý toàn diện, bảo đảm lợi ích mọi bên liên quan.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Không đạt'], ['#FFD54F', 'Lợi ích các bên']],
    buoc: [
      { ten: 'Bậc 1, kiểm tra: loại bỏ sản phẩm không đạt', pha: [], bp: 'bac1' },
      { ten: 'Bậc 2, kiểm soát: kiểm soát các yếu tố 4M', pha: [], bp: 'bac2' },
      { ten: 'Bậc 3, đảm bảo: tạo niềm tin cho khách hàng', pha: [], bp: 'bac3' },
      { ten: 'Bậc 4, TQC: con người chủ đạo', pha: [], bp: 'bac4' },
      { ten: 'Bậc 5, TQM: bảo đảm lợi ích mọi bên liên quan', pha: [], bp: 'bac5' },
    ],
  };
};
