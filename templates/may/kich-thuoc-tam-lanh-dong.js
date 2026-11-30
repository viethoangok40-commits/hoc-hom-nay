/* Mô hình: KÍCH THƯỚC, HÌNH DẠNG VÀ LÚC TÂM ĐÓNG BĂNG – bài CNTP-Ngay18, Cảnh 3.1.
   NGUỒN BÀI: Lê Văn Việt Mẫn và cs. (2011), mục 2.1.21, tr.283 (kích thước nhỏ thì tâm đạt nhiệt độ mong muốn nhanh; hình dạng cân đối thì nhiệt đồng đều hơn). Nhiệt đi từ tâm ra mặt: giải thích trong bài.
   Cách vẽ của album (KHÔNG phải lời giải truyền nhiệt, không phải số đo): mặt đông tiến vào đều với cùng một tốc độ từ mọi phía; vì vậy chỉ đọc THỨ TỰ ai đông trước, không đọc tỉ lệ thời gian. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['kich-thuoc-tam-lanh-dong'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, PI = U.PI, i;
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var CHUA = [214, 99, 78], DONG = [196, 232, 250], MEP = [255, 255, 255], PX = 110; // điểm ảnh trên một đơn vị
  // miếng cắt đôi: mặt cắt (đa giác x,y) ở phía trước, đùn ra sau; mặt cắt vẽ bằng canvas theo khoảng cách tới bề mặt ngoài
  function mieng(poly, cx, sau) {
    var g = new T.Group(); g.position.set(cx, -0.75, 0);
    var xs = poly.map(function (p) { return p[0]; }), ys = poly.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y1 = Math.max.apply(null, ys);
    var sh = new T.Shape(poly.map(function (p) { return new T.Vector2(p[0], p[1]); }));
    var vo = M.son(0xB4503F, { roughness: 0.7 });
    var than = U.bong(new T.Mesh(new T.ExtrudeGeometry(sh, { depth: sau, bevelEnabled: false }), vo)); than.position.z = -sau; g.add(than);
    var W = Math.ceil((x1 - x0) * PX), H = Math.ceil(y1 * PX), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c2 = cv.getContext('2d'), kc = new Float32Array(W * H), trong = new Uint8Array(W * H), dMax = 0, tam = [0, 0];
    for (var py = 0; py < H; py++) for (var px = 0; px < W; px++) {
      var x = x0 + (px + 0.5) / PX, y = y1 - (py + 0.5) / PX, vao = false, d = 1e9;
      for (var a = 0, b = poly.length - 1; a < poly.length; b = a++) {
        var A = poly[a], B = poly[b];
        if ((A[1] > y) !== (B[1] > y) && x < (B[0] - A[0]) * (y - A[1]) / (B[1] - A[1]) + A[0]) vao = !vao;
        var dx = B[0] - A[0], dy = B[1] - A[1], t = Math.max(0, Math.min(1, ((x - A[0]) * dx + (y - A[1]) * dy) / (dx * dx + dy * dy)));
        d = Math.min(d, Math.hypot(x - A[0] - t * dx, y - A[1] - t * dy));
      }
      var q = py * W + px; if (vao) { trong[q] = 1; kc[q] = d; if (d > dMax) { dMax = d; tam = [x, y]; } }
    }
    var img = c2.createImageData(W, H), tex = new T.CanvasTexture(cv); tex.encoding = T.sRGBEncoding;
    var geo = new T.ShapeGeometry(sh), uv = geo.attributes.uv, pos = geo.attributes.position;
    for (var k = 0; k < pos.count; k++) uv.setXY(k, (pos.getX(k) - x0) / (x1 - x0), pos.getY(k) / y1);
    var mat = new T.Mesh(geo, new T.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18, roughness: 0.65, metalness: 0 })); mat.position.z = 0.006; g.add(mat);
    var cu = -1;
    function ve(sauDong) {
      var key = Math.round(sauDong * 120); if (key === cu) return; cu = key;
      var D = img.data;
      for (var q = 0; q < W * H; q++) {
        var m = q * 4; if (!trong[q]) { D[m + 3] = 255; D[m] = 180; D[m + 1] = 80; D[m + 2] = 63; continue; }
        var d = kc[q], c = d < sauDong ? DONG : CHUA, vien = sauDong > 0.02 && sauDong < dMax && Math.abs(d - sauDong) < 0.022;
        if (vien) c = MEP;
        var hoa = !vien && d < sauDong ? ((q * 7 + Math.floor(q / W) * 13) % 29 < 3 ? 22 : 0) : 0;
        D[m] = Math.min(255, c[0] + hoa); D[m + 1] = Math.min(255, c[1] + hoa); D[m + 2] = Math.min(255, c[2] + hoa); D[m + 3] = 255;
      }
      c2.putImageData(img, 0, 0); tex.needsUpdate = true;
    }
    // đầu đo tâm: đỏ khi chưa đông, xanh khi mặt đông tới tâm
    var mChua = M.son(0xFFB02E, { emissive: ctx.lin(0xC77700), emissiveIntensity: 0.9 }), mDaDong = M.son(0x35E08B, { emissive: ctx.lin(0x11A862), emissiveIntensity: 1.0 });
    var nut = U.sphere(0.085, mChua, [tam[0], tam[1], 0.07]); g.add(nut);
    var kim = U.cyl(0.018, 0.55, M.inox(), [tam[0], tam[1], 0.34], 'z'); g.add(kim);
    return { g: g, ve: ve, dMax: dMax, tam: [cx + tam[0], -0.75 + tam[1]], nut: nut, xong: function (v) { nut.material = v ? mDaDong : mChua; nut.scale.setScalar(v ? 1.25 : 1); } };
  }
  var nho = mieng([[-0.55, 0], [0.55, 0], [0.55, 1.1], [-0.55, 1.1]], -3.55, 1.0);
  var lon = mieng([[-1.15, 0], [1.15, 0], [1.15, 2.3], [-1.15, 2.3]], -0.9, 1.5);
  var lech = mieng([[-1.35, 0], [1.75, 0], [1.75, 0.62], [0.35, 0.72], [0.05, 2.0], [-1.35, 2.0]], 2.7, 1.2);
  var ds = [nho, lon, lech], DMAX = Math.max(nho.dMax, lon.dMax, lech.dMax);
  // dòng nhiệt rời bề mặt ra môi trường lạnh (mũi tên cam đi ra)
  var nhiet = new T.Group(), mui = [], mN = M.son(0xFF9A3C, { emissive: ctx.lin(0xC75F00), emissiveIntensity: 0.8 });
  function themMui(x, y, huong) { var a = new T.Group(), dau = U.cone(0.1, 0.004, 0.2, mN, [0.14, 0, 0], 'y', false, 14); dau.rotation.z = -PI / 2; a.add(U.cyl(0.035, 0.28, mN, [-0.08, 0, 0], 'x')); a.add(dau); a.rotation.z = huong; nhiet.add(a); mui.push({ a: a, x: x, y: y, h: huong }); }
  [[-3.55, 1.1], [-0.9, 2.3], [2.0, 2.0]].forEach(function (p) { themMui(p[0] - 0.25, p[1] - 0.75, PI / 2); themMui(p[0] + 0.25, p[1] - 0.75, PI / 2); });
  [[-4.1, 0.55, PI], [-3.0, 0.55, 0], [-2.05, 0.9, PI], [-2.05, 1.7, PI], [0.25, 0.9, 0], [0.25, 1.7, 0], [1.35, 1.0, PI], [4.45, 0.3, 0]].forEach(function (p) { themMui(p[0], p[1] - 0.75, p[2]); });
  var tt = new T.Group(); tt.add(U.box(11.2, 0.1, 3.4, M.son(0x1B232C), [0, -0.81, -0.5])); tt.add(U.box(11.2, 3.9, 0.08, M.son(0x14202C, { roughness: 0.95 }), [0, 1.1, -2.2]));
  var DAI = 4.4, TONG = DAI * 3 + 1.4;
  function capNhat(tg) {
    var u = tg % TONG, q = Math.max(0, u - DAI * 0.75), sau = Math.min(DMAX * 1.04, q / (DAI * 2.1) * DMAX);
    ds.forEach(function (m) { m.ve(sau); m.xong(sau >= m.dMax * 0.99); });
    mui.forEach(function (m, k) { var p = (tg * 0.75 + k * 0.137) % 1, r = 0.12 + 0.34 * p; m.a.position.set(m.x + Math.cos(m.h) * r, m.y + Math.sin(m.h) * r, -0.12); m.a.scale.setScalar(0.35 + 0.75 * Math.sin(p * PI)); });
  }
  capNhat(DAI * 0.75 + DAI * 2.1 * nho.dMax / DMAX + 0.25);
  var gNho = new T.Group(); gNho.add(nho.g); var gLon = new T.Group(); gLon.add(lon.g); var gLech = new T.Group(); gLech.add(lech.g);
  // thời điểm đổi bước: miếng nhỏ xong → bước 3
  var T3 = DAI * 0.75 + DAI * 2.1 * nho.dMax / DMAX;
  return {
    ten: 'Kích thước, hình dạng và lúc tâm đóng băng', camera: { pos: [2.8, 3.3, 13.4], target: [0.1, 0.15, -0.3] }, khoangCachMax: 20,
    boPhan: [
      { so: 1, id: 'nho', ten: 'Miếng nhỏ', obj: gNho, neo: [-4.0, 0.3, 0.1], tach: [-0.7, 0, 0.5], chucNang: 'Tâm đông sớm.' },
      { so: 2, id: 'lon', ten: 'Miếng lớn', obj: gLon, neo: [-1.9, 1.45, 0.1], tach: [0, 0.6, 0.6], chucNang: 'Tâm đông muộn.' },
      { so: 3, id: 'lech', ten: 'Miếng không cân đối', obj: gLech, neo: [4.3, -0.2, 0.1], tach: [0.8, 0, 0.5], chucNang: 'Đông không đều.' },
      { so: 4, id: 'nhiet', ten: 'Nhiệt rời bề mặt', obj: nhiet, neo: [-0.5, 2.0, 0], tach: [0, 0.8, 0], chucNang: 'Đi ra môi trường lạnh.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function (tg) { var u = tg % TONG; return u < DAI * 0.9 ? 0 : u < T3 + 2.2 ? 1 : 2; },
    chuThichMau: [['#C4E8FA', 'Phần đã đông (cách vẽ)'], ['#D6634E', 'Phần chưa đông']],
    buoc: [
      { ten: 'Nhiệt đi ra từ bề mặt', pha: [], bp: 'nhiet' },
      { ten: 'Tâm miếng nhỏ đông trước', pha: [], bp: 'nho' },
      { ten: 'Miếng lớn muộn hơn, miếng lệch không đều', pha: [], bp: 'lech' },
    ],
  };
};
