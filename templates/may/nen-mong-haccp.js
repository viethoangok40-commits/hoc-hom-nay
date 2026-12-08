/* Mô hình: HACCP ĐỨNG TRÊN NỀN CHƯƠNG TRÌNH TIÊN QUYẾT – bài CNTP-Ngay04, Cảnh 3.1 (thay hoạt hình 2D "q4-thap-haccp-prp").
   NGUỒN BÀI (slide 05/11 và 12/11): PRP là nền, gồm GMP và SSOP; HACCP đặt lên trên; muốn xây dựng HACCP trước tiên phải có GMP và SSOP. Slide 3.1 liệt kê bảy PRP, hình tháp rút gọn chỉ GMP, SSOP.
   Cách vẽ của album: công trình xây từng phần: móng đất, hai khối nền GMP và SSOP, khối HACCP. Thanh trượt "rút nền" cho thấy vì sao không bỏ nền được (hình ảnh minh họa, không phải phát biểu của slide). */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['nen-mong-haccp'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.6 }, o || {})); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var i, k;
  var gNen = new T.Group(), gGMP = new T.Group(), gSSOP = new T.Group(), gHACCP = new T.Group(), tt = new T.Group();
  function nhan(t, w) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = '#FFFFFF'; c.font = 'bold 74px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 384, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); return s; }
  gNen.add(U.box(9.6, 0.6, 4.2, can(0x6D4C41), [0, 0.5, 0])); var sp = nhan('PRP: chương trình tiên quyết', 6.4); sp.position.set(0, 0.62, 2.35); gNen.add(sp);
  function khoi(g, x, mau, ten) {
    var n = new T.Group(); n.position.x = x;
    n.add(U.box(3.9, 2.0, 3.0, can(mau), [0, 1.9, 0])); for (i = 0; i < 4; i++) n.add(U.box(3.94, 0.05, 3.04, can(0xECEFF1), [0, 1.15 + i * 0.5, 0]));
    var s = nhan(ten, 4.2); s.position.set(0, 1.9, 1.65); n.add(s); g.add(n); return n;
  }
  var a = khoi(gGMP, -2.2, 0x00796B, 'GMP'), b = khoi(gSSOP, 2.2, 0x1565C0, 'SSOP');
  var dinh = new T.Group(); gHACCP.add(dinh);
  dinh.add(U.box(8.6, 1.5, 3.2, can(0xEF6C00), [0, 0.75, 0])); var h = new T.Shape(); h.moveTo(-4.5, 0); h.lineTo(4.5, 0); h.lineTo(0, 1.6); h.lineTo(-4.5, 0); var mai = new T.Mesh(new T.ExtrudeGeometry(h, { depth: 3.4, bevelEnabled: false }), can(0xBF360C)); mai.position.set(0, 1.5, -1.7); dinh.add(mai);
  var sh = nhan('HACCP', 4.8); sh.position.set(0, 0.75, 1.75); dinh.add(sh);
  tt.add(U.box(12, 0.1, 6, can(0x1E262E), [0, 0.12, 0]));
  function capNhat(tg, e, val) {
    var rut = (val ? val.rut : 0) / 100, u = (tg % 12) / 12;
    var d1 = sm((u - 0.05) / 0.2), d2 = sm((u - 0.3) / 0.2), d3 = sm((u - 0.6) / 0.22);
    if (tg === 0) { d1 = d2 = d3 = 1; }
    a.position.y = (1 - d1) * 4.5; b.position.y = (1 - d2) * 4.5; a.position.x = -2.2 - rut * 3.4;
    dinh.position.set(-rut * 1.0, 2.9 + (1 - d3) * 4.0 - sm((rut - 0.45) / 0.4) * 1.1, 0); dinh.rotation.z = sm((rut - 0.4) / 0.45) * 0.3;
    a.visible = d1 > 0.01; b.visible = d2 > 0.01; dinh.visible = d3 > 0.01;
  }
  capNhat(0, 0, { rut: 0 });
  return {
    ten: 'Nền PRP và HACCP', camera: { pos: [3.8, 7.0, 17.0], target: [0, 2.3, 0] }, khoangCachMax: 25,
    dieuKhien: [{ id: 'rut', nhan: 'Thử rút khối GMP', min: 0, max: 100, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 20 ? 'nền đủ' : v < 60 ? 'nền đang thiếu' : 'thiếu nền: không đứng được'; } }],
    boPhan: [
      { so: 1, id: 'prp', ten: 'Nền PRP', obj: gNen, neo: [-4.7, 0.6, 2.1], tach: [0, -1.0, 0], chucNang: 'Điều kiện và hoạt động cơ bản để duy trì an toàn thực phẩm.' },
      { so: 2, id: 'gmp', ten: 'GMP', obj: gGMP, neo: [-4.2, 2.6, 1.6], tach: [-2.0, 0, 0], chucNang: 'Thực hành sản xuất tốt.' },
      { so: 3, id: 'ssop', ten: 'SSOP', obj: gSSOP, neo: [4.2, 2.6, 1.6], tach: [2.0, 0, 0], chucNang: 'Quy phạm vệ sinh.' },
      { so: 4, id: 'haccp', ten: 'HACCP', obj: gHACCP, neo: [2.6, 5.4, 1.5], tach: [0, 2.0, 0], chucNang: 'Xây trên PRP, không thay PRP.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#00796B', 'GMP'], ['#1565C0', 'SSOP']],
    buoc: [
      { ten: 'Nền là PRP, chương trình tiên quyết', pha: [], bp: 'prp' },
      { ten: 'PRP gồm GMP và SSOP', pha: [], bp: 'gmp' },
      { ten: 'HACCP đặt lên trên: phải có GMP và SSOP trước', pha: [], bp: 'haccp' },
    ],
  };
};
