/* Mô hình: KIỂM TRA XÁC NHẬN (VERIFICATION) KHÁC XÁC NHẬN GIÁ TRỊ SỬ DỤNG (VALIDATION) – bài CNTP-Ngay02, Cảnh 3.3.
   NGUỒN BÀI (TCVN ISO 9000:2015 điều 3.8.12, 3.8.13; ví dụ GIẢ ĐỊNH của album): đọc nhật ký nhiệt độ thanh trùng mỗi ngày là verification; làm thí nghiệm chứng minh chế độ đó đủ diệt vi sinh vật mục tiêu
   là validation; nhật ký đẹp không chứng minh chế độ đủ mạnh.
   Cách vẽ của album (không phải số đo): bên trái là nồi thanh trùng và nhật ký; bên phải là hai đĩa cấy trước và sau chế độ. Thanh trượt cho chế độ "đủ mạnh" hay "không đủ": nhật ký vẫn đẹp như nhau. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['xac-nhan-hai-kieu'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mVSV = can(0xF9A825, { emissive: 0xE65100, emissiveIntensity: 0.4 });
  var i, k;
  var gNoi = new T.Group(), gSo = new T.Group(), gTruoc = new T.Group(), gSau = new T.Group(), tt = new T.Group();
  var XN = -4.6;
  var noi = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, 2.2, 48, 1, true), mo(0x90A4AE, 0.3)); noi.position.set(XN, 1.5, 0); gNoi.add(noi);
  var nuoc = new T.Mesh(new T.CylinderGeometry(1.43, 1.43, 1.7, 48), mo(0xFF8A65, 0.22)); nuoc.position.set(XN, 1.3, 0); gNoi.add(nuoc);
  var day = new T.Mesh(new T.CylinderGeometry(1.55, 1.55, 0.14, 48), mKim); day.position.set(XN, 0.35, 0); gNoi.add(day);
  [[-0.7, -0.4], [0.1, 0.5], [0.8, -0.2], [-0.2, -0.7]].forEach(function (p) { var c = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.9, 20), can(0xFFD54F, { transparent: true, opacity: 0.75 })); c.position.set(XN + p[0], 1.05, p[1]); gNoi.add(c); var n = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 0.16, 16), mKim); n.position.set(XN + p[0], 1.58, p[1]); gNoi.add(n); });
  gNoi.add(U.tube([XN + 0.9, 1.0, 0.5], [XN + 1.1, 3.6, 0.5], 0.07, mKim)); var mat = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.16, 32), can(0xECEFF1)); mat.rotation.x = Math.PI / 2; mat.position.set(XN + 1.1, 3.85, 0.5); gNoi.add(mat); var kim = U.box(0.045, 0.27, 0.03, can(0xD32F2F), [0, 0.11, 0]); var kg = new T.Group(); kg.add(kim); kg.position.set(XN + 1.1, 3.85, 0.61); gNoi.add(kg);
  /* nhật ký vẽ bằng canvas: đường nhiệt độ đều đặn trên mức đặt */
  var cv = document.createElement('canvas'); cv.width = 512; cv.height = 640; var c2 = cv.getContext('2d'), tex = new T.CanvasTexture(cv);
  function veSo(n) {
    c2.fillStyle = '#FAFAF5'; c2.fillRect(0, 0, 512, 640); c2.fillStyle = '#263238'; c2.font = 'bold 44px Segoe UI, Arial'; vuaChu(c2, 'Nhật ký nhiệt độ', 70, 62);
    c2.strokeStyle = '#CFD8DC'; c2.lineWidth = 2; for (i = 0; i < 9; i++) { c2.beginPath(); c2.moveTo(34, 100 + i * 62); c2.lineTo(478, 100 + i * 62); c2.stroke(); }
    c2.font = 'bold 36px Segoe UI, Arial'; for (i = 0; i < n; i++) { c2.fillStyle = '#37474F'; vuaChu(c2, 'Mẻ ' + (i + 1), 60, 142 + i * 62); vuaChu(c2, 'đạt mức đặt', 190, 142 + i * 62); c2.fillStyle = '#2E7D32'; vuaChu(c2, '✓', 420, 142 + i * 62); }
    tex.needsUpdate = true;
  }
  var trang = new T.Mesh(new T.PlaneGeometry(2.0, 2.5), new T.MeshBasicMaterial({ map: tex })); trang.position.set(-1.5, 2.3, 0.35); trang.rotation.x = -0.18; gSo.add(trang); gSo.add(U.box(2.16, 2.66, 0.08, can(0x6D4C41), [-1.5, 2.3, 0.27])); gSo.children[1].rotation.x = -0.18;
  function dia(g, x, y) {
    var d = new T.Mesh(new T.CylinderGeometry(1.15, 1.15, 0.16, 48), can(0xFFE0B2, { transparent: true, opacity: 0.85 })); d.position.set(x, y, 0.4); g.add(d);
    var v = new T.Mesh(new T.CylinderGeometry(1.22, 1.22, 0.34, 48, 1, true), mo(0xCFE8F5, 0.3)); v.position.set(x, y + 0.08, 0.4); g.add(v);
    var kl = []; for (k = 0; k < 40; k++) { var a = k * 2.399963, r = 1.0 * Math.sqrt((k + 0.5) / 40); var s = U.sphere(0.075 + (k % 3) * 0.02, mVSV, [x + Math.cos(a) * r, y + 0.13, 0.4 + Math.sin(a) * r]); s.scale.y = 0.55; g.add(s); kl.push(s); }
    g.add(U.tube([x, 0.2, 0.4], [x, y - 0.1, 0.4], 0.12, mKim)); return kl;
  }
  dia(gTruoc, 1.9, 1.6); var klSau = dia(gSau, 5.0, 1.6);
  var mui = U.tube([3.25, 1.8, 0.4], [3.65, 1.8, 0.4], 0.07, can(0x80DEEA, { emissive: 0x26C6DA, emissiveIntensity: 0.6 })); tt.add(mui); var dau = new T.Mesh(new T.ConeGeometry(0.18, 0.34, 16), mui.material); dau.rotation.z = -Math.PI / 2; dau.position.set(3.76, 1.8, 0.4); tt.add(dau);
  tt.add(U.box(13.5, 0.1, 5, can(0x1E262E), [0, 0.2, 0.2]));
  var nCu = -1;
  function capNhat(tg, e, val) {
    var du = val ? Math.round(val.du) : 0, u = (tg % 12) / 12, n = Math.min(8, 2 + Math.floor(u * 9));
    if (n !== nCu) { nCu = n; veSo(n); }
    kg.rotation.z = -0.9 + Math.sin(tg * 1.7) * 0.05;
    var con = du ? 0 : 17, chay = Math.min(1, Math.max(0, (u - 0.25) / 0.35));
    klSau.forEach(function (s, k) { var hien = k < Math.round(40 - (40 - con) * chay); s.visible = hien; });
    nuoc.material.opacity = 0.18 + 0.08 * Math.sin(tg * 3);
  }
  veSo(4); capNhat(0, 0, { du: 0 });
  return {
    ten: 'Verification và validation', camera: { pos: [0.8, 5.8, 15.6], target: [0.2, 2.15, 0] }, khoangCachMax: 23,
    dieuKhien: [{ id: 'du', nhan: 'Chế độ thanh trùng đang dùng', min: 0, max: 1, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 0.5 ? 'không đủ mạnh (giả định)' : 'đủ mạnh (giả định)'; } }],
    boPhan: [
      { so: 1, id: 'noi', ten: 'Nồi thanh trùng đang chạy', obj: gNoi, neo: [XN - 1.5, 2.7, 0.6], tach: [-1.6, 0, 0], chucNang: 'Quá trình đang được thực hiện hằng ngày.' },
      { so: 2, id: 'nhatky', ten: 'Đọc nhật ký: verification', obj: gSo, neo: [-1.5, 3.75, 0.4], tach: [0, 1.4, 0.8], chucNang: 'Xác nhận yêu cầu ĐÃ được thực hiện.' },
      { so: 3, id: 'truoc', ten: 'Vi sinh vật trước chế độ', obj: gTruoc, neo: [1.2, 0.8, 1.6], tach: [0, -0.2, 2.2], chucNang: 'Mốc ban đầu của thí nghiệm.' },
      { so: 4, id: 'sau', ten: 'Sau chế độ: validation', obj: gSau, neo: [5.5, 0.8, 1.6], tach: [1.8, 0, 0], chucNang: 'Chứng minh chế độ có thật sự đủ cho mục đích dự định.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#F9A825', 'Khuẩn lạc (minh họa)'], ['#2E7D32', 'Dấu đạt trong nhật ký']],
    buoc: [
      { ten: 'Đọc nhật ký nhiệt độ mỗi ngày là verification', pha: [], bp: 'nhatky' },
      { ten: 'Thí nghiệm chứng minh chế độ đủ diệt vi sinh vật mục tiêu là validation', pha: [], bp: 'sau' },
      { ten: 'Nhật ký đẹp không chứng minh chế độ đủ mạnh', pha: [], bp: 'noi' },
    ],
  };
};
