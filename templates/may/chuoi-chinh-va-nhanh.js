/* Mô hình: AMYLOPECTIN CÓ CHUỖI CHÍNH α-1,4 VÀ NHÁNH α-1,6 – bài D013, Cảnh 3.1 (thay "amylose-amylopectin-nhanh"). NGUỒN BÀI (OpenStax; Smith): điểm nhánh khoảng mỗi 25–30 đơn vị. Khoảng cách nhánh trong hình vẽ NGẮN LẠI để nhìn được. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['chuoi-chinh-va-nhanh'] = function (T, ctx) {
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
  var gAm = new T.Group(), gCh = new T.Group(), gNh = new T.Group(), gLap = new T.Group(), tt = new T.Group();
  var PA = []; for (i = 0; i < 14; i++) PA.push([-5.4 + i * 0.8, 5.4, 0]); chuoi(gAm, PA, mL, 0.28);
  var sa = nhan('amylose', 2.6, '#90CAF9'); sa.position.set(-5.4, 6.1, 0); gAm.add(sa);
  var PC = []; for (i = 0; i < 14; i++) PC.push([-5.4 + i * 0.8, 2.2, 0]); chuoi(gCh, PC, mP, 0.28);
  var sc = nhan('amylopectin', 3.2, '#A5D6A7'); sc.position.set(-5.2, 1.4, 0.4); gCh.add(sc);
  function nhanh(g, c) { var ds = [PC[c]]; for (var q = 1; q <= 5; q++) ds.push([PC[c][0] + q * 0.52, 2.2 + q * 0.42, 0]); lk(g, ds[0], ds[1], mSang, 0.1); for (q = 1; q <= 5; q++) { goc(g, ds[q], mNh, 0.28); if (q > 1) lk(g, ds[q - 1], ds[q]); } }
  var n1 = new T.Group(); gNh.add(n1); nhanh(n1, 3); var s16 = nhan('α-1,6', 2.0, '#FFE082'); s16.position.set(PC[3][0] - 0.5, 2.85, 0.2); gNh.add(s16);
  var n2 = new T.Group(), n3 = new T.Group(); gLap.add(n2); gLap.add(n3); nhanh(n2, 7); nhanh(n3, 11);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.8, 0]));
  function capNhat(tg) { var u = (tg % 14) / 14; if (tg === 0) u = 0.99; n1.visible = u > 0.25; s16.visible = n1.visible; n2.visible = u > 0.5; n3.visible = u > 0.7; n1.scale.setScalar(1); }
  capNhat(0);
  return {
    ten: 'Chuỗi chính và nhánh', camera: { pos: [0.8, 6.0, 15.0], target: [0, 3.4, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'amylose', ten: 'Amylose: không nhánh', obj: gAm, neo: [1.0, 5.9, 0.2], tach: [0, 1.4, 0], chucNang: 'Chỉ có α-1,4.' },
      { so: 2, id: 'chuoi', ten: 'Chuỗi chính α-1,4', obj: gCh, neo: [4.2, 2.2, 0.3], tach: [1.4, -0.6, 0], chucNang: 'Cùng khung với amylose.' },
      { so: 3, id: 'nhanh', ten: 'Nhánh nối bằng α-1,6', obj: gNh, neo: [-1.6, 3.9, 0.3], tach: [0, 0.8, 1.6], chucNang: 'Gắn tại điểm nhánh.' },
      { so: 4, id: 'lap', ten: 'Điểm nhánh lặp lại', obj: gLap, neo: [3.0, 4.2, 0.3], tach: [1.2, 1.0, 0], chucNang: 'Khoảng mỗi 25–30 đơn vị.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Chuỗi chính'], ['#FFA726', 'Nhánh']],
    buoc: [
      { ten: 'Amylose: chuỗi α-1,4 không nhánh', pha: [], bp: 'amylose' },
      { ten: 'Amylopectin có cùng chuỗi chính α-1,4', pha: [], bp: 'chuoi' },
      { ten: 'Nhánh gắn bằng α-1,6', pha: [], bp: 'nhanh' },
      { ten: 'Điểm nhánh lặp mỗi 25–30 đơn vị', pha: [], bp: 'lap' },
    ],
  };
};
