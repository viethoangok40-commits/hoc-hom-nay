/* Mô hình: LIÊN KẾT ION, Na NHƯỜNG ELECTRON CHO Cl – bài D006, Cảnh 2.1 (thay hoạt hình 2D nacl-chuyen-electron).
   NGUỒN BÀI: OpenStax Biology 2e mục 2.1, Hình 2.11: Na có 1 electron lớp ngoài, Cl có 7; Na nhường, Cl nhận để đạt octet; thành Na⁺, Cl⁻ hút nhau; các ion xếp xen kẽ thành tinh thể.
   Cách vẽ của album (không phải số đo): chỉ vẽ lớp ngoài cùng, dạng vành electron quay; bán kính, khoảng cách, đường bay của electron và mẩu tinh thể 3×3×3 là minh họa. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['lien-ket-ion-nacl'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u, PI = U.PI;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.15, roughness: 0.28 }, o || {})); }
  var mNa = can(0x9B6BF2, { emissive: 0x3B1A8F, emissiveIntensity: 0.35 }), mCl = can(0x3FC46A, { emissive: 0x0F5A24, emissiveIntensity: 0.35 });
  var mE = can(0xFFD23F, { emissive: 0xFFA000, emissiveIntensity: 1.0 }), mV = can(0x9FB6D6, { transparent: true, opacity: 0.5 });
  var XNa = -2.35, XCl = 2.35, RV = 1.25, i;
  function nguyenTu(mat, r) { var g = new T.Group(); g.add(U.sphere(r, mat, [0, 0, 0])); var v = new T.Group(); [0, PI / 2.6, -PI / 2.6].forEach(function (a, k) { var t = U.torus(RV, k ? 0.008 : 0.022, mV, [0, 0, 0], 'z'); t.rotation.x = a; v.add(t); }); var vo = U.sphere(RV, M.nuoc(0x86B8FF, 0.06), [0, 0, 0]); vo.castShadow = false; v.add(vo); g.add(v); return g; }
  function dau(t) { var cv = document.createElement('canvas'); cv.width = 256; cv.height = 112; var g = cv.getContext('2d'); g.font = '800 68px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 9; g.strokeStyle = 'rgba(5,8,20,.85)'; g.strokeText(t, 128, 58); g.fillStyle = '#fff'; vuaChu(g, t, 128, 58); var tx = new T.CanvasTexture(cv), sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false })); sp.scale.set(1.05, 0.46, 1); return sp; }
  var na = new T.Group(), cl = new T.Group(), naN = nguyenTu(mNa, 0.5), clN = nguyenTu(mCl, 0.68); na.add(naN); cl.add(clN);
  var tNa = [dau('Na'), dau('Na⁺')], tCl = [dau('Cl'), dau('Cl⁻')]; tNa.forEach(function (s) { naN.add(s); }); tCl.forEach(function (s) { clN.add(s); });
  var eCl = []; for (i = 0; i < 7; i++) { var e = U.sphere(0.13, mE, [0, 0, 0]); clN.add(e); eCl.push(e); }
  var el = new T.Group(), eDi = U.sphere(0.17, mE, [0, 0, 0]); el.add(eDi);
  var vet = []; for (i = 0; i < 14; i++) { var s = U.sphere(0.07, mE, [0, 0, 0]); s.castShadow = false; el.add(s); vet.push(s); }
  // tinh thể 3×3×3: ion xen kẽ
  var tinh = new T.Group(), a = 1.12;
  for (var x = -1; x <= 1; x++) for (var y = -1; y <= 1; y++) for (var z = -1; z <= 1; z++) {
    var laNa = (x + y + z + 3) % 2 === 1; tinh.add(U.sphere(laNa ? 0.34 : 0.5, laNa ? mNa : mCl, [x * a, y * a, z * a]));
    if (x < 1) tinh.add(U.tube([x * a, y * a, z * a], [(x + 1) * a, y * a, z * a], 0.035, mV)); if (y < 1) tinh.add(U.tube([x * a, y * a, z * a], [x * a, (y + 1) * a, z * a], 0.035, mV)); if (z < 1) tinh.add(U.tube([x * a, y * a, z * a], [x * a, y * a, (z + 1) * a], 0.035, mV));
  }
  var tt = new T.Group(); tt.add(U.box(9.4, 0.07, 4.6, can(0x1B232C), [0, -2.34, 0]));
  var DAI = 4.5, TONG = DAI * 4 + 2;
  function sm(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  function tren(cx, goc) { return new T.Vector3(cx + Math.cos(goc) * RV, Math.sin(goc) * RV, 0); }
  function capNhat(tg) {
    var u = tg % TONG, bay = sm((u - DAI) / 3.2), hut = sm((u - DAI * 2 - 1) / 2.5), kt = sm((u - DAI * 3) / 2);
    var xNa = XNa + hut * 0.95, xCl = XCl - hut * 0.95, thu = Math.max(0.001, 1 - kt);
    naN.position.set(xNa, 0, 0); clN.position.set(xCl, 0, 0); naN.scale.setScalar(thu); clN.scale.setScalar(thu);
    tNa[0].position.set(0, -1.65, 0); tNa[1].position.set(0, -1.65, 0); tCl[0].position.set(0, -1.65, 0); tCl[1].position.set(0, -1.65, 0);
    tNa[0].visible = bay < 0.6; tNa[1].visible = bay >= 0.6; tCl[0].visible = bay < 0.9; tCl[1].visible = bay >= 0.9;
    var q = tg * 0.8;
    for (var i = 0; i < 7; i++) { var g = q + i * PI * 2 / 8; eCl[i].position.set(Math.cos(g) * RV, Math.sin(g) * RV, 0); }
    // electron của Na: quay quanh Na → bay theo cung sang chỗ trống của Cl → quay cùng Cl
    var tu = tren(xNa, q), den = tren(xCl, q + 7 * PI * 2 / 8), p = tu.clone().lerp(den, bay); p.y += Math.sin(PI * bay) * 1.5; p.z += Math.sin(PI * bay) * 0.7;
    eDi.position.copy(p); eDi.scale.setScalar(thu * (1 + 0.7 * Math.sin(PI * bay)));
    for (i = 0; i < vet.length; i++) { var b = Math.max(0, bay - (i + 1) * 0.028), v = tren(xNa, q).lerp(tren(xCl, q + 7 * PI * 2 / 8), b); v.y += Math.sin(PI * b) * 1.5; v.z += Math.sin(PI * b) * 0.7; vet[i].position.copy(v); vet[i].scale.setScalar(bay > 0.02 && bay < 0.98 ? Math.max(0.001, (1 - i / 15) * thu) : 0.001); }
    tinh.visible = kt > 0.01; tinh.scale.setScalar(Math.max(0.001, kt)); tinh.rotation.y = tg * 0.35; tinh.rotation.x = 0.18;
  }
  capNhat(DAI + 1.4);
  tt.add(tinh);
  return {
    ten: 'Na nhường electron cho Cl: liên kết ion', camera: { pos: [1.4, 2.0, 11.0], target: [0, -0.1, 0] }, khoangCachMax: 18,
    boPhan: [
      { so: 1, id: 'natri', ten: 'Natri', obj: na, neo: [XNa, 1.4, 0.2], tach: [-0.9, 0, 0], chucNang: 'Nhường một electron.' },
      { so: 2, id: 'clo', ten: 'Clo', obj: cl, neo: [XCl, 1.4, 0.2], tach: [0.9, 0, 0], chucNang: 'Nhận một electron.' },
      { so: 3, id: 'electron', ten: 'Electron chuyển đi', obj: el, neo: [0, 1.9, 0.6], tach: [0, 1.1, 0.5], chucNang: 'Chuyển hẳn từ natri sang clo.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function (tg) { return Math.min(3, Math.floor((tg % TONG) / DAI)); },
    chuThichMau: [['#FFD23F', 'Electron lớp ngoài'], ['#9B6BF2', 'Natri (xanh lá: clo)']],
    buoc: [
      { ten: 'Hai nguyên tử riêng', pha: [], bp: 'natri' },
      { ten: 'Electron của Na chuyển sang Cl', pha: [], bp: 'electron' },
      { ten: 'Thành Na⁺ và Cl⁻, hút nhau', pha: [], bp: 'clo' },
      { ten: 'Các ion xếp xen kẽ thành tinh thể', pha: [], bp: 'clo' },
    ],
  };
};
