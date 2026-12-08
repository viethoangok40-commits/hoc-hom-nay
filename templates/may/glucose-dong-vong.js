/* Mô hình: GLUCOSE ĐÓNG VÒNG – bài D011, Cảnh 4.1 (thay hoạt hình 2D dong-vong-glucose).
   NGUỒN BÀI: LibreTexts 15.4 (Riverland), Biology LibreTexts 3.1.2, OpenStax Biology 2e 3.2: nhóm aldehyde ở C1 phản ứng với OH ở C5, vòng sáu cạnh gồm C1–C5 và một O; OH mới ở C1 hướng xuống là α, hướng lên là β.
   Cách vẽ của album (không phải số đo): quả cầu và que; mạch uốn từ thẳng sang vòng phẳng (không vẽ cấu dạng ghế); không vẽ H và các OH ở C2, C3, C4; độ dài liên kết, góc và đường chuyển động là minh họa. Thanh trượt chỉ để xem dạng α hoặc β. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['glucose-dong-vong'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u, PI = U.PI;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.15, roughness: 0.3 }, o || {})); }
  var mC = can(0x7C8796), mC1 = can(0xFF8A3D, { emissive: 0x8A3A00, emissiveIntensity: 0.45 }), mO = can(0xE5484D), mO5 = can(0xFF5C93, { emissive: 0x7A0F3A, emissiveIntensity: 0.5 }), mQ = can(0xC4CCD6), mNet = can(0xFFD23F, { emissive: 0xFFA000, emissiveIntensity: 0.9 });
  function nhan(t) { var cv = document.createElement('canvas'); cv.width = 160; cv.height = 96; var g = cv.getContext('2d'); g.font = '800 56px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = 'rgba(5,8,20,.9)'; g.strokeText(t, 80, 50); g.fillStyle = '#fff'; vuaChu(g, t, 80, 50); var sp = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); sp.scale.set(0.62, 0.37, 1); return sp; }
  var V = function (a) { return new T.Vector3(a[0], a[1], a[2]); };
  // vị trí mạch hở (zigzag nằm ngang) và vị trí vòng (lục giác trong mặt phẳng nghiêng x–z): thứ tự C1..C6, O5
  var HO = [[-3.5, 0.15, 0], [-2.3, -0.35, 0], [-1.1, 0.15, 0], [0.1, -0.35, 0], [1.3, 0.15, 0], [2.5, -0.35, 0]];
  function luc(g, r) { return [Math.cos(g) * r, 0, Math.sin(g) * r * 0.9]; }
  var R = 1.75, VG = [luc(0, R), luc(PI / 3, R), luc(2 * PI / 3, R), luc(PI, R), luc(4 * PI / 3, R), [luc(4 * PI / 3, R)[0] - 0.75, 1.05, luc(4 * PI / 3, R)[2] - 0.55]];
  var O5_HO = [1.3, 1.35, 0], O5_VG = luc(5 * PI / 3, R), O1_HO = [-4.4, 0.85, 0];
  var c1 = new T.Group(), o5 = new T.Group(), c6 = new T.Group(), vong = new T.Group(), qc = [];
  function bong(g, mat, r, ten) { var m = U.sphere(r, mat, [0, 0, 0]); g.add(m); var s = ten ? nhan(ten) : null; if (s) g.add(s); return { m: m, s: s, p: new T.Vector3() }; }
  var C = [bong(c1, mC1, 0.4, 'C1'), bong(vong, mC, 0.36, 'C2'), bong(vong, mC, 0.36, 'C3'), bong(vong, mC, 0.36, 'C4'), bong(vong, mC, 0.36, 'C5'), bong(c6, mC, 0.36, 'C6')];
  var A5 = bong(o5, mO5, 0.34, 'O'), A1 = bong(c1, mO, 0.3, 'OH');
  // nhãn đổi theo trạng thái: mạch hở thì C5 mang OH, C1 là aldehyde (=O); đóng vòng thì oxy C5 vào vòng, oxy C1 thành OH
  var A5oh = nhan('OH'), A1o = nhan('O'); o5.add(A5oh); c1.add(A1o);
  var OH6 = bong(c6, mO, 0.27, 'OH');
  function que(g, mat, r) { var m = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 14), mat); m.castShadow = true; g.add(m); return { m: m, r: r || 0.085 }; }
  var Y = new T.Vector3(0, 1, 0);
  function dat(q, a, b, ty) { var d = b.clone().sub(a), L = d.length() * (ty == null ? 1 : ty); if (L < 0.02) { q.m.visible = false; return; } q.m.visible = true; q.m.position.copy(a.clone().addScaledVector(d.clone().normalize(), L / 2)); q.m.scale.set(q.r, L, q.r); q.m.quaternion.setFromUnitVectors(Y, d.normalize()); }
  var lk = [que(vong, mQ), que(vong, mQ), que(vong, mQ), que(vong, mQ)], lk56 = que(c6, mQ), lk5O = que(o5, mQ), lkO1 = que(o5, mNet, 0.1), lkOH1 = que(c1, mQ), lkOH1b = que(c1, mQ, 0.05), lk6O = que(c6, mQ);
  var net = []; for (var i = 0; i < 7; i++) { var s = U.sphere(0.07, mNet, [0, 0, 0]); o5.add(s); net.push(s); }
  var tt = new T.Group(); tt.add(U.box(10.2, 0.07, 4.6, can(0x1B232C), [-0.4, -2.34, 0]));
  var DAI = 4.5, TONG = DAI * 4 + 1;
  function sm(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  function dua(o, p) { o.p.copy(p); o.m.position.copy(p); if (o.s) o.s.position.set(p.x, p.y + 0.62, p.z); }
  function capNhat(tg, e, val) {
    var u = tg % TONG, toi = sm((u - DAI) / 3.4), dong = sm((u - DAI * 2) / 3), xong = sm((u - DAI * 2 - 2.2) / 1.2), anomer = sm((u - DAI * 3) / 1.2);
    var uon = toi * 0.72 + dong * 0.28; // mạch cuộn dần lại để O5 tới được C1
    for (var i = 0; i < 6; i++) { var p = V(HO[i]).lerp(V(VG[i]), uon); p.y += Math.sin(PI * uon) * 0.25 * ((i % 2) ? -1 : 1); dua(C[i], p); }
    dua(A5, V(O5_HO).lerp(V(O5_VG), uon));
    var beta = val ? val.dang > 0.5 : false;
    var p1 = C[0].p, oHo = V(O1_HO).lerp(p1.clone().add(new T.Vector3(1.05, 0.55, 0.2)), uon), dich = p1.clone().add(new T.Vector3(0.55, beta ? 1.15 : -1.15, 0.1));
    dua(A1, oHo.lerp(dich, anomer));
    A1.s.position.y = A1.p.y + (A1.p.y < p1.y ? -0.55 : 0.6);
    A5oh.position.copy(A5.s.position); A5oh.visible = xong < 0.5; A5.s.visible = !A5oh.visible; A1o.position.copy(A1.s.position); A1o.visible = xong < 0.5; A1.s.visible = !A1o.visible;
    for (i = 0; i < 4; i++) dat(lk[i], C[i].p, C[i + 1].p);
    dat(lk56, C[4].p, C[5].p); dat(lk5O, C[4].p, A5.p); dat(lk6O, C[5].p, C[5].p.clone().add(new T.Vector3(-0.7, 0.62, -0.2)));
    dua(OH6, C[5].p.clone().add(new T.Vector3(-0.7, 0.62, -0.2))); OH6.s.position.y = OH6.p.y + 0.52;
    dat(lkOH1, p1, A1.p); // aldehyde: nét đôi C1=O, mất dần khi vòng khép
    var lech = new T.Vector3(0.16, 0.1, 0); if (xong < 0.5) dat(lkOH1b, p1.clone().add(lech), A1.p.clone().add(lech)); else lkOH1b.m.visible = false;
    dat(lkO1, A5.p, C[0].p, xong); lkO1.m.visible = xong > 0.05;
    for (i = 0; i < net.length; i++) { var t = (i + 1) / (net.length + 1); net[i].position.copy(A5.p).lerp(C[0].p, t); net[i].visible = toi > 0.15 && xong < 0.95 && t > xong; net[i].scale.setScalar(0.8 + 0.4 * Math.max(0, Math.sin(tg * 6 - i))); }
  }
  capNhat(TONG - 1.2);
  return {
    ten: 'Glucose đóng vòng', camera: { pos: [0.8, 4.6, 10.2], target: [-0.5, 0.05, 0] }, khoangCachMax: 18,
    dieuKhien: [{ id: 'dang', nhan: 'Dạng ở C1', min: 0, max: 1, buoc: 1, mac: 0, chu: function (v) { return v > 0.5 ? 'β (OH hướng lên)' : 'α (OH hướng xuống)'; } }],
    boPhan: [
      { so: 1, id: 'c1', ten: 'Carbon C1 và nhóm ở C1', obj: c1, neo: [1.75, 0.35, 0.2], tach: [1.1, 0, 0], chucNang: 'Nhóm aldehyde ở C1; khi đóng vòng thành carbon anomer.' },
      { so: 2, id: 'o5', ten: 'Oxy của OH ở C5', obj: o5, neo: [0.9, -0.1, -1.5], tach: [0.5, 0.9, -0.6], chucNang: 'Tấn công C1 và nằm trong vòng.' },
      { so: 3, id: 'vong', ten: 'Carbon C2 đến C5', obj: vong, neo: [-0.9, -0.15, 1.4], tach: [-0.4, -0.1, 0.9], chucNang: 'Cùng C1 và oxy tạo vòng sáu cạnh.' },
      { so: 4, id: 'c6', ten: 'Carbon C6', obj: c6, neo: [-1.8, 1.45, -1.6], tach: [-1.0, 0.8, -0.3], chucNang: 'Nằm ngoài vòng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function (tg) { return Math.min(3, Math.floor((tg % TONG) / DAI)); },
    chuThichMau: [['#FF8A3D', 'C1'], ['#FF5C93', 'Oxy từ OH ở C5']],
    buoc: [
      { ten: 'Glucose mạch hở', pha: [], bp: 'c1' },
      { ten: 'Oxy ở C5 tiến tới C1', pha: [], bp: 'o5' },
      { ten: 'Vòng sáu cạnh khép kín', pha: [], bp: 'vong' },
      { ten: 'OH mới ở C1: α hoặc β', pha: [], bp: 'c1' },
    ],
  };
};
