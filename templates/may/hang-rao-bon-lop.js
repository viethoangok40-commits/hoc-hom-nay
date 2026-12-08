/* Mô hình: HIỆU ỨNG HÀNG RÀO – NHIỀU RÀO THẤP CÓ THỂ CHẶN NHƯ MỘT RÀO CAO – bài D010, Cảnh 4.2 (thay "hang-rao").
   NGUỒN BÀI (Leistner 2000): một rào lớn tương ứng một yếu tố cường độ lớn; rào aw, pH, nhiệt độ, chất bảo quản mỗi rào đánh vào đích khác; phối hợp nhiều rào nhỏ có thể thay một rào lớn và theo giả
   thuyết còn hiệp đồng.
   Giới hạn như bài: ẩn dụ, không có số; độ cao rào không theo đơn vị. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['hang-rao-bon-lop'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mVK = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.4 });
  var i, k, ZA = -2.2, ZB = 2.0;
  var gLon = new T.Group(), g1 = new T.Group(), g2 = new T.Group(), g3 = new T.Group(), g4 = new T.Group(), gVS = new T.Group(), tt = new T.Group();
  function nhan(t, w) { var cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = '#FFFFFF'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 256, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 4, 1); return s; }
  tt.add(U.box(14, 0.2, 3.0, can(0x37474F), [0, 0.4, ZA])); tt.add(U.box(14, 0.2, 3.0, can(0x455A64), [0, 0.4, ZB]));
  gLon.add(U.box(0.5, 3.6, 3.0, can(0x8D6E63), [1.0, 2.3, ZA])); var sl = nhan('một rào cao', 3.2); sl.position.set(1.0, 4.6, ZA); gLon.add(sl);
  var RAO = [[g1, -2.2, 0x29B6F6, 'aw'], [g2, -0.1, 0xFFCA28, 'pH'], [g3, 2.0, 0xEF5350, 'nhiệt độ'], [g4, 4.1, 0xAB47BC, 'chất bảo quản']];
  var rao = RAO.map(function (r) { var n = new T.Group(); n.position.set(r[1], 0.5, ZB); n.add(U.box(0.3, 1.25, 3.0, can(r[2]), [0, 0.62, 0])); var s = nhan(r[3], 2.7); s.position.set(0, 1.75, 1.0); n.add(s); r[0].add(n); return n; });
  var vk = []; for (k = 0; k < 30; k++) { var g = new T.Group(); var th = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 0.36, 14), mVK.clone()); th.rotation.z = Math.PI / 2; g.add(th); g.add(U.sphere(0.15, th.material, [-0.18, 0, 0])); g.add(U.sphere(0.15, th.material, [0.18, 0, 0])); gVS.add(g); vk.push({ g: g, m: th.material, tren: k < 14, f: (k * 0.618034) % 1, z: ((k * 0.754877) % 1 - 0.5) * 2.2, lui: (k * 0.569) % 1 }); }
  tt.add(U.box(16, 0.08, 8, can(0x1E262E), [0, 0.22, 0]));
  function capNhat(tg) {
    var u = (tg % 18) / 18;
    var len = [0, 1, 2, 3].map(function (n) { return tg === 0 ? 1 : sm((u - 0.12 - n * 0.17) / 0.08); });
    rao.forEach(function (r, n) { r.scale.y = Math.max(0.02, len[n]); r.visible = len[n] > 0.02; });
    var soRao = len.filter(function (v) { return v > 0.6; }).length;
    vk.forEach(function (o, k) {
      var f = (tg * 0.09 + o.f) % 1, x, y = 0.68, song = 1;
      if (o.tren) { x = -6.5 + f * 8.4; if (x > 0.45) { x = 0.45 - o.lui * 0.8; } o.g.position.set(x, y + Math.abs(Math.sin(tg * 3 + k)) * 0.08, ZA + o.z); }
      else {
        x = -6.5 + f * 13;
        /* qua được rào hay không: càng nhiều rào càng ít con qua */
        var qua = o.lui; var dung = 99;
        for (i = 0; i < 4; i++) if (len[i] > 0.6 && x > RAO[i][1] - 0.35 && qua < 0.28 + i * 0.24) { dung = RAO[i][1] - 0.35; song = 0.4; break; }
        var nhay = 0; for (i = 0; i < 4; i++) { var d = Math.abs(x - RAO[i][1]); if (d < 0.75 && len[i] > 0.5 && dung === 99) nhay = Math.max(nhay, Math.cos(d / 0.75 * Math.PI / 2) * 1.6); }
        x = Math.min(x, dung);
        if (soRao === 4 && x > RAO[3][1]) { x = RAO[3][1] - 0.45; song = 0.4; nhay = 0; }
        o.g.position.set(x, y + nhay, ZB + o.z);
      }
      o.m.color.setHex(song < 1 ? 0x78909C : 0x66BB6A); o.m.emissiveIntensity = song < 1 ? 0.05 : 0.4; o.g.rotation.z = song < 1 ? 0.5 : 0;
    });
  }
  capNhat(0);
  return {
    ten: 'Hiệu ứng hàng rào', camera: { pos: [0.6, 9.6, 14.4], target: [0, 1.6, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'lon', ten: 'Một rào cao', obj: gLon, neo: [1.0, 4.0, ZA + 1.4], tach: [0, 1.4, -1.0], chucNang: 'Một yếu tố bảo quản cường độ lớn.' },
      { so: 2, id: 'aw', ten: 'Rào aw', obj: g1, neo: [-2.2, 1.7, ZB + 1.5], tach: [-1.0, 0, 1.4], chucNang: 'Một rào bảo quản ở mức vừa.' },
      { so: 3, id: 'ph', ten: 'Rào pH', obj: g2, neo: [-0.1, 1.7, ZB - 1.4], tach: [0, 1.6, 0], chucNang: 'Đánh vào đích khác của tế bào.' },
      { so: 4, id: 'nhietdo', ten: 'Rào nhiệt độ', obj: g3, neo: [2.0, 1.7, ZB + 1.5], tach: [0.6, 0, 1.4], chucNang: 'Một trong các rào quan trọng.' },
      { so: 5, id: 'baoquan', ten: 'Rào chất bảo quản', obj: g4, neo: [4.1, 1.7, ZB - 1.4], tach: [1.4, 0.8, 0], chucNang: 'Đủ các rào thấp thì vi sinh vật cũng bị chặn.' },
      { so: 6, id: 'vsv', ten: 'Vi sinh vật', obj: gVS, neo: [-5.4, 1.2, ZB], tach: [-1.6, 1.0, 0], chucNang: 'Phải vượt lần lượt từng rào.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Còn đi tiếp'], ['#78909C', 'Bị chặn']],
    buoc: [
      { ten: 'Đường sau: một rào cao chặn vi sinh vật', pha: [], bp: 'lon' },
      { ten: 'Đường trước thêm rào aw mức vừa', pha: [], bp: 'aw' },
      { ten: 'Thêm rào pH', pha: [], bp: 'ph' },
      { ten: 'Thêm rào nhiệt độ', pha: [], bp: 'nhietdo' },
      { ten: 'Thêm chất bảo quản: đủ bốn rào thì cũng bị chặn', pha: [], bp: 'baoquan' },
    ],
  };
};
