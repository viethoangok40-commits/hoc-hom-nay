/* Mô hình: AMYLOSE LÀ CHUỖI KHÔNG NHÁNH, CHỈ α-1,4 – bài D013, Cảnh 2.1. NGUỒN BÀI: mọi liên kết là α-1,4 như trong maltose; mỗi đơn vị trừ hai đầu có hai chỗ nối. Chuỗi vẽ trải phẳng để đếm liên kết (thực tế cuộn xoắn, xem mô hình kế). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['amylose-chuoi-alpha14'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mL = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.25 }), mP = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.25 }), mNh = can(0xFFA726, { emissive: 0xE65100, emissiveIntensity: 0.35 }), mLK = can(0xB0BEC5), mSang = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.65 });
  var i, k;
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v, m2) { if (v + m2 === cu) return; cu = v + m2; c.clearRect(0, 0, 768, 128); c.fillStyle = m2 || mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; s.userData.viet(t); return s; }
  /* một gốc glucose vẽ thành đĩa sáu cạnh */
  function goc(g, p, mat, r) { var t = new T.Mesh(new T.CylinderGeometry(r || 0.27, r || 0.27, 0.16, 6), mat); t.rotation.x = Math.PI / 2; t.position.set(p[0], p[1], p[2]); g.add(t); return t; }
  function lk(g, a, b, mat, r) { var t = U.tube(a, b, r || 0.07, mat || mLK); g.add(t); return t; }
  function chuoi(g, ds, mat, r) { var ra = []; for (var q = 0; q < ds.length; q++) { ra.push(goc(g, ds[q], mat, r)); if (q) lk(g, ds[q - 1], ds[q]); } return ra; }
  /* điểm trên xoắn: 6 gốc mỗi vòng, trục ngang x */
  function xoan(q, x0, y, R, buoc) { var a = q * Math.PI / 3; return [x0 + q * buoc / 6, y + Math.sin(a) * R, Math.cos(a) * R]; }
  var gC = new T.Group(), gLK = new T.Group(), gD = new T.Group(), gG = new T.Group(), tt = new T.Group();
  var P = []; for (i = 0; i < 9; i++) P.push([-5.0 + i * 1.25, 3.0, 0]);
  P.forEach(function (p, q) { goc(q === 0 || q === 8 ? gD : gC, p, mL, 0.42); if (q) { lk(gLK, P[q - 1], p, mSang, 0.08); } });
  var s = nhan('α-1,4', 2.2, '#FFE082'); s.position.set(-4.4, 2.2, 0.3); gLK.add(s);
  var vm = new T.Mesh(new T.TorusGeometry(1.15, 0.05, 8, 56), mo(0xFFFFFF, 0.7)); vm.scale.y = 0.55; vm.position.set(-0.625, 3.0, 0); gG.add(vm); var sm2 = nhan('giống maltose', 3.0); sm2.position.set(-0.6, 4.1, 0); gG.add(sm2);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 1.6, 0]));
  var con = new T.Mesh(new T.SphereGeometry(0.17, 16, 12), mSang); gLK.add(con);
  function capNhat(tg) { var u = (tg * 0.12) % 1; con.position.set(-5.0 + u * 10, 3.0 + 0.55, 0); }
  capNhat(0);
  return {
    ten: 'Amylose: chỉ α-1,4', camera: { pos: [0.6, 5.0, 13.8], target: [0, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'chuoi', ten: 'Gốc glucose trong chuỗi', obj: gC, neo: [1.25, 3.5, 0.2], tach: [0, 1.4, 0], chucNang: 'Mỗi gốc giữa chuỗi có hai chỗ nối.' },
      { so: 2, id: 'lienket', ten: 'Liên kết α-1,4', obj: gLK, neo: [-3.1, 2.9, 0.2], tach: [0, -1.2, 0], chucNang: 'Kiểu nối duy nhất trong amylose.' },
      { so: 3, id: 'dau', ten: 'Hai đầu chuỗi', obj: gD, neo: [5.0, 3.5, 0.2], tach: [1.2, 0, 0], chucNang: 'Chỉ có một chỗ nối.' },
      { so: 4, id: 'maltose', ten: 'Một đoạn giống maltose', obj: gG, neo: [0.6, 3.5, 0.2], tach: [0, 0, 1.6], chucNang: 'Cầu C–O–C từ C1 đơn vị trước đến C4 đơn vị sau.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Glucose'], ['#FFEB3B', 'α-1,4']],
    buoc: [
      { ten: 'Chuỗi glucose không phân nhánh', pha: [], bp: 'chuoi' },
      { ten: 'Chỉ có liên kết α-1,4', pha: [], bp: 'lienket' },
      { ten: 'Giống liên kết trong maltose', pha: [], bp: 'maltose' },
    ],
  };
};
