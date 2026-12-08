/* Mô hình: HỒ HÓA KHÔNG CẮT ĐỨT CHUỖI – bài D014, Cảnh 2.3. NGUỒN BÀI (Ratnayake và Jackson): đo HPSEC ở 35–90 °C, thời gian lưu của đỉnh amylopectin và amylose không đổi. So với thủy phân bằng amylase (D013). Hai đỉnh vẽ định tính. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ho-hoa-khong-cat-chuoi'] = function (T, ctx) {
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
  var gTr = new T.Group(), gC = new T.Group(), gPho = new T.Group(), gNK = new T.Group(), tt = new T.Group();
  var chains = []; for (var c = 0; c < 4; c++) { var ds = []; for (k = 0; k < 14; k++) ds.push(U.sphere(0.13, mP, [0, 0, 0])); ds.forEach(function (d) { gC.add(d); }); var day = []; for (k = 0; k < 13; k++) { var t = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 1, 8), mP); gC.add(t); day.push(t); } chains.push({ ds: ds, day: day, c: c }); }
  var s0 = nhan('', 3.4, '#FFE082'); s0.position.set(-3.2, 6.2, 0); gTr.add(s0);
  function dinh(x, h) { for (i = -6; i <= 6; i++) { var v = Math.exp(-i * i / 9); gPho.add(U.box(0.12, h * v, 0.5, mL, [x + i * 0.12, 1.0 + h * v / 2, 0])); } }
  dinh(2.6, 3.0); dinh(5.0, 1.8); gPho.add(U.box(4.8, 0.06, 0.6, mLK, [3.9, 0.98, 0]));
  var s1 = nhan('amylopectin', 2.4); s1.position.set(2.6, 4.4, 0); gPho.add(s1); var s2 = nhan('amylose', 2.0); s2.position.set(5.0, 3.2, 0); gPho.add(s2); var s3 = nhan('thời gian lưu không đổi', 4.8, '#A5D6A7'); s3.position.set(3.4, 0.6, 1.0); gPho.add(s3);
  var ong = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 3.6, 20, 1, true), mo(0xFFFFFF, 0.2)); ong.position.set(-6.2, 3.0, 0); gNK.add(ong); var cot = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, 1, 14), can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 })); cot.geometry.translate(0, 0.5, 0); cot.position.set(-6.2, 1.25, 0); gNK.add(cot); gNK.add(U.sphere(0.34, can(0xE53935), [-6.2, 1.15, 0]));
  tt.add(U.box(14, 0.08, 4.8, can(0x1E262E), [0, 0.1, 0]));
  var UP = new T.Vector3(0, 1, 0), v = new T.Vector3();
  function capNhat(tg) {
    var u = (tg % 14) / 14, nd = sm(u / 0.85) * (1 - sm((u - 0.94) / 0.06)), C = 35 + 55 * nd;
    chains.forEach(function (o) { o.ds.forEach(function (d, k) { var x0 = -4.9 + k * 0.26, y0 = 1.8 + o.c * 1.0; var x1 = -3.2 + Math.cos(k * 0.55 + o.c * 2) * (1.0 + k * 0.05) + Math.sin(k * 0.3) * 0.5, y1 = 3.2 + Math.sin(k * 0.7 + o.c) * 1.5 + (o.c - 1.5) * 0.25; d.position.set(x0 + (x1 - x0) * nd, y0 + (y1 - y0) * nd, Math.sin(k * 0.9 + o.c) * 0.8 * nd); }); o.day.forEach(function (t, k) { var a = o.ds[k].position, b = o.ds[k + 1].position; v.subVectors(b, a); var L = v.length(); t.position.copy(a).addScaledVector(v, 0.5); t.scale.set(1, L, 1); t.quaternion.setFromUnitVectors(UP, v.normalize()); }); });
    cot.scale.y = 0.4 + 2.9 * nd; s0.userData.viet(Math.round(C) + ' °C: chuỗi vẫn nguyên', '#FFE082');
  }
  capNhat(0);
  return {
    ten: 'Không cắt chuỗi', camera: { pos: [1.4, 5.6, 18.6], target: [0.3, 2.8, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'chuoi', ten: 'Các chuỗi tinh bột', obj: gC, neo: [-2.2, 4.6, 0.8], tach: [0, 1.6, 0], chucNang: 'Mất trật tự nhưng không đứt.' },
      { so: 2, id: 'nhiet', ten: 'Nhiệt độ 35–90 °C', obj: gNK, neo: [-6.2, 4.9, 0.2], tach: [-1.2, 0, 0], chucNang: 'Các mức đã thử trong nghiên cứu.' },
      { so: 3, id: 'pho', ten: 'Hai đỉnh HPSEC', obj: gPho, neo: [3.9, 2.4, 0.6], tach: [1.8, 0, 0], chucNang: 'Vị trí đỉnh giữ nguyên giữa các mức.' },
      { so: 4, id: 'ten', ten: 'Hồ hóa không phải thủy phân', obj: gTr, neo: [-3.2, 5.7, 0.2], tach: [0, 1.2, 0], chucNang: 'Phá trật tự chứ không cắt chuỗi.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Chuỗi'], ['#42A5F5', 'Đỉnh đo']],
    buoc: [
      { ten: 'Gia nhiệt làm chuỗi mất trật tự', pha: [], bp: 'chuoi' },
      { ten: 'Vị trí đỉnh amylopectin và amylose không đổi', pha: [], bp: 'pho' },
      { ten: 'Hồ hóa không cắt đứt chuỗi', pha: [], bp: 'ten' },
    ],
  };
};
