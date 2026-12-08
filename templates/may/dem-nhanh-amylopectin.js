/* Mô hình: SỐ NHÁNH ≈ SỐ GỐC / KHOẢNG CÁCH NHÁNH – bài D013, Cảnh 3.2. NGUỒN BÀI (Smith): nhiều nghìn đơn vị, điểm nhánh khoảng mỗi 25–30; ví dụ giả định 10.000 gốc cho khoảng 400 (25) hoặc 333 (30). Mỗi chấm sáng tượng trưng 10 nhánh. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['dem-nhanh-amylopectin'] = function (T, ctx) {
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
  var gCay = new T.Group(), gDiem = new T.Group(), gSo = new T.Group(), tt = new T.Group();
  var diem = [], dau = [[0, 0.8, 0, 0, 1, 0]];
  var hang = [[-2.0, 0.7, 0]];
  function moc(x, y, z, goc_, dai, cap, pha) { var x2 = x + Math.sin(goc_) * dai * Math.cos(pha), y2 = y + Math.cos(goc_) * dai, z2 = z + Math.sin(goc_) * dai * Math.sin(pha); lk(gCay, [x, y, z], [x2, y2, z2], mP, 0.04 + cap * 0.02); for (var q = 1; q < 6; q++) { var f = q / 6; var t = new T.Mesh(new T.CylinderGeometry(0.11 + cap * 0.012, 0.11 + cap * 0.012, 0.07, 6), mP); t.rotation.x = Math.PI / 2; t.position.set(x + (x2 - x) * f, y + (y2 - y) * f, z + (z2 - z) * f); gCay.add(t); } if (cap > 0) { var mx = x + (x2 - x) * 0.55, my = y + (y2 - y) * 0.55, mz = z + (z2 - z) * 0.55; diem.push([mx, my, mz]); moc(mx, my, mz, goc_ + 0.75, dai * 0.72, cap - 1, pha + 1.9); diem.push([x2, y2, z2]); moc(x2, y2, z2, goc_ - 0.55, dai * 0.75, cap - 1, pha + 3.7); } }
  moc(-1.6, 0.8, 0, 0.05, 2.7, 4, 0.3);
  var cham = diem.slice(0, 40).map(function (p) { var s = U.sphere(0.13, mSang, p); gDiem.add(s); return s; });
  var s1 = nhan('', 5.4, '#FFE082'), s2 = nhan('', 5.4, '#ECEFF1'); s1.position.set(2.8, 4.0, 0); s2.position.set(2.8, 3.0, 0); gSo.add(s1); gSo.add(s2);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.6, 0]));
  function capNhat(tg, e, val) { var kc = val ? Math.round(val.kc) : 25, so = Math.round(10000 / kc), hien = Math.min(cham.length, Math.round(so / 10)); cham.forEach(function (c, q) { c.visible = q < hien; c.scale.setScalar(1 + 0.2 * Math.sin(tg * 3 + q)); }); s1.userData.viet('≈ ' + so + ' nhánh', '#FFE082'); s2.userData.viet('10.000 gốc ÷ ' + kc, '#ECEFF1'); }
  capNhat(0, 0, { kc: 25 });
  return {
    ten: 'Đếm nhánh', camera: { pos: [2.4, 5.4, 14.0], target: [0.4, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'kc', nhan: 'Khoảng cách giữa hai nhánh', min: 25, max: 30, buoc: 1, mac: 25, don: ' gốc' }],
    boPhan: [
      { so: 1, id: 'cay', ten: 'Phân tử amylopectin (một phần)', obj: gCay, neo: [-3.6, 3.6, 0.3], tach: [-1.8, 0, 0], chucNang: 'Có thể chứa nhiều nghìn glucose.' },
      { so: 2, id: 'diem', ten: 'Điểm nhánh', obj: gDiem, neo: [-1.4, 4.4, 0.6], tach: [0, 1.2, 1.4], chucNang: 'Khoảng mỗi 25–30 đơn vị.' },
      { so: 3, id: 'so', ten: 'Số nhánh ước tính', obj: gSo, neo: [2.8, 4.7, 0.2], tach: [1.6, 0, 0], chucNang: 'Ví dụ giả định 10.000 gốc.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Chuỗi'], ['#FFEB3B', 'Điểm nhánh']],
    buoc: [
      { ten: 'Phân tử rất lớn, hàng nghìn glucose', pha: [], bp: 'cay' },
      { ten: 'Điểm nhánh khoảng mỗi 25–30 đơn vị', pha: [], bp: 'diem' },
      { ten: 'Nên có hàng trăm nhánh', pha: [], bp: 'so' },
    ],
  };
};
