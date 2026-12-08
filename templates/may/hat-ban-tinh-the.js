/* Mô hình: HẠT TINH BỘT BÁN TINH THỂ – bài D014, Cảnh 1.1. NGUỒN BÀI (Ratnayake và Jackson 2006): vùng tinh thể xen kẽ vùng vô định hình. Các lớp đồng tâm là cách vẽ để thấy xen kẽ, không đúng tỉ lệ. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['hat-ban-tinh-the'] = function (T, ctx) {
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
  var gTT = new T.Group(), gVDH = new T.Group(), gVo = new T.Group(), gNoi = new T.Group(), tt = new T.Group();
  var C = [0, 3.2, 0], r;
  [0.5, 1.3, 2.1].forEach(function (r) { var s = new T.Mesh(new T.SphereGeometry(r, 48, 24, 0, Math.PI), can(0x42A5F5, { side: T.DoubleSide, emissive: 0x1565C0, emissiveIntensity: 0.2 })); s.rotation.y = Math.PI; s.position.set(0, 3.2, 0); gTT.add(s); });
  [0.9, 1.7].forEach(function (r) { var s = new T.Mesh(new T.SphereGeometry(r, 48, 24, 0, Math.PI), can(0xFFCC80, { side: T.DoubleSide, transparent: true, opacity: 0.85 })); s.rotation.y = Math.PI; s.position.set(0, 3.2, 0); gVDH.add(s); });
  [[0.5, 0x42A5F5], [0.9, 0xFFCC80], [1.3, 0x42A5F5], [1.7, 0xFFCC80], [2.1, 0x42A5F5], [2.5, 0xFFCC80]].forEach(function (c, q, a) { var trong = q ? a[q - 1][0] : 0.05; var m = new T.Mesh(new T.RingGeometry(trong, c[0], 64), can(c[1], { side: T.DoubleSide, emissive: c[1], emissiveIntensity: 0.15 })); m.position.set(0, 3.2, 0.01); (c[1] === 0x42A5F5 ? gTT : gVDH).add(m); });
  var vo = new T.Mesh(new T.SphereGeometry(2.6, 48, 24), mo(0xFFF3E0, 0.1)); vo.position.set(0, 3.2, 0); gVo.add(vo);
  var s1 = nhan('tinh thể', 2.6, '#90CAF9'); s1.position.set(-3.9, 4.4, 0.3); gTT.add(s1); var s2 = nhan('vô định hình', 3.0, '#FFE0B2'); s2.position.set(-3.9, 2.2, 0.3); gVDH.add(s2);
  var w = []; for (k = 0; k < 30; k++) { var d = U.sphere(0.09, can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), [0, 0, 0]); gNoi.add(d); w.push(d); }
  tt.add(U.box(14, 0.08, 4.8, can(0x1E262E), [0, 0.4, 0]));
  function capNhat(tg) { w.forEach(function (d, k) { var a = k * 2.399963 + tg * 0.3, r = 2.9 + 0.5 * Math.sin(tg + k); d.position.set(Math.cos(a) * r, 3.2 + Math.sin(a) * r, Math.sin(k) * 0.8); }); }
  capNhat(0);
  return {
    ten: 'Hạt tinh bột bán tinh thể', camera: { pos: [2.2, 5.0, 12.8], target: [-0.4, 3.2, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'tinhthe', ten: 'Vùng tinh thể', obj: gTT, neo: [-1.5, 4.6, 0.4], tach: [-1.2, 1.0, 1.2], chucNang: 'Nơi các chuỗi xếp trật tự.' },
      { so: 2, id: 'vdh', ten: 'Vùng vô định hình', obj: gVDH, neo: [-1.5, 2.2, 0.4], tach: [-1.4, -0.8, 1.6], chucNang: 'Xen kẽ giữa các vùng tinh thể.' },
      { so: 3, id: 'hat', ten: 'Hạt tinh bột', obj: gVo, neo: [2.0, 5.0, 0.6], tach: [2.0, 1.0, 0], chucNang: 'Vật liệu bán tinh thể.' },
      { so: 4, id: 'nuoc', ten: 'Nước xung quanh', obj: gNoi, neo: [2.8, 1.6, 0.6], tach: [1.8, -0.6, 0], chucNang: 'Bài hỏi điều gì xảy ra khi có nước và nhiệt.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Tinh thể'], ['#FFCC80', 'Vô định hình']],
    buoc: [
      { ten: 'Hạt tinh bột là vật liệu bán tinh thể', pha: [], bp: 'hat' },
      { ten: 'Vùng tinh thể chứa chuỗi xếp trật tự', pha: [], bp: 'tinhthe' },
      { ten: 'Xen kẽ vùng vô định hình', pha: [], bp: 'vdh' },
    ],
  };
};
