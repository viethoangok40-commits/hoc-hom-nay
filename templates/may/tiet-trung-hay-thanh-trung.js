/* Mô hình: TIỆT TRÙNG DIỆT TOÀN BỘ, THANH TRÙNG DIỆT VI SINH VẬT GÂY BỆNH – bài CNTP-Ngay05, Cảnh 3.1.
   NGUỒN BÀI (LVVM tr.231–233): tiệt trùng diệt toàn bộ vi sinh vật (tế bào sinh dưỡng, bào tử), sản phẩm vô trùng nhưng tổn thất dinh dưỡng, cảm quan; thanh trùng chỉ diệt vi sinh vật gây bệnh, chế độ nhẹ
   hơn, còn nhóm chịu nhiệt, sinh bào tử; vô trùng công nghiệp: không có vi sinh vật gây bệnh, vi sinh vật không gây bệnh còn rất ít, bảo quản tối thiểu 6 tháng.
   Cách vẽ của album (không phải số đo): ba hộp cắt mở: ban đầu, sau thanh trùng, sau tiệt trùng. Màu nội dung sậm dần để gợi tổn thất; không có nhiệt độ, thời gian. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['tiet-trung-hay-thanh-trung'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mKim = can(0xB0BEC5, { metalness: 0.85, roughness: 0.25 }), mBenh = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.45 }), mThg = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.4 }), mBT = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.45 });
  var i, k, XS = [-4.6, 0, 4.6], R = 1.75, H = 3.2;
  var gDau = new T.Group(), gTT = new T.Group(), gTi = new T.Group(), gBenh = new T.Group(), gBT = new T.Group(), tt = new T.Group();
  function nhan(t, w) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = '#FFFFFF'; c.font = 'bold 64px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, t, 384, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); return s; }
  var ruot = [], vs = [];
  [[gDau, 'ban đầu'], [gTT, 'sau thanh trùng'], [gTi, 'sau tiệt trùng']].forEach(function (c, n) {
    var x = XS[n], g = c[0];
    var vo = new T.Mesh(new T.CylinderGeometry(R, R, H, 48, 1, true, Math.PI * 0.3, Math.PI * 1.4), can(0xB0BEC5, { metalness: 0.85, roughness: 0.25, side: T.DoubleSide })); vo.position.set(x, 0.6 + H / 2, 0); g.add(vo);
    var day = new T.Mesh(new T.CylinderGeometry(R, R, 0.14, 48), mKim); day.position.set(x, 0.6, 0); g.add(day);
    var vanh = new T.Mesh(new T.TorusGeometry(R, 0.07, 8, 56), mKim); vanh.rotation.x = Math.PI / 2; vanh.position.set(x, 0.6 + H, 0); g.add(vanh);
    var m = mo(0xF2B84B, 0.22), d = new T.Mesh(new T.CylinderGeometry(R - 0.07, R - 0.07, H - 0.4, 48), m); d.position.set(x, 0.65 + (H - 0.4) / 2, 0); g.add(d); ruot.push(m);
    var s = nhan(c[1], 3.8); s.position.set(x, 0.6 + H + 0.65, 0); g.add(s);
    for (k = 0; k < 27; k++) {
      var loai = k % 3, a = k * 2.399963, r = (R - 0.35) * Math.sqrt((k + 0.5) / 27), p = [x + Math.cos(a) * r, 0.95 + ((k * 0.754877) % 1) * (H - 1.0), Math.sin(a) * r], o;
      if (loai === 0) { o = new T.Group(); var t = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.3, 14), mBenh); o.add(t); o.add(U.sphere(0.13, mBenh, [0, 0.15, 0])); o.add(U.sphere(0.13, mBenh, [0, -0.15, 0])); gBenh.add(o); }
      else if (loai === 1) { o = U.sphere(0.17, mThg, [0, 0, 0]); g.add(o); }
      else { o = new T.Group(); o.add(U.sphere(0.14, mBT, [0, 0, 0])); var v = new T.Mesh(new T.TorusGeometry(0.19, 0.035, 6, 20), mBT); o.add(v); gBT.add(o); }
      vs.push({ o: o, p: p, hop: n, loai: loai, k: k });
    }
  });
  tt.add(U.box(14.5, 0.1, 4.6, can(0x1E262E), [0, 0.45, 0]));
  function capNhat(tg) {
    var u = (tg % 14) / 14, nong = sm((u - 0.15) / 0.5) * (1 - sm((u - 0.94) / 0.06));
    vs.forEach(function (v) {
      var song = true;
      if (v.hop === 1) song = v.loai === 0 ? nong < 0.4 + (v.k % 5) * 0.1 : v.loai === 1 ? (v.k % 9 === 1 || nong < 0.5) : true;
      if (v.hop === 2) song = nong < 0.3 + (v.k % 9) * 0.07;
      v.o.visible = song;
      v.o.position.set(v.p[0] + Math.sin(tg * 1.4 + v.k) * 0.12, v.p[1] + Math.cos(tg * 1.1 + v.k * 2) * 0.1, v.p[2] + Math.sin(tg + v.k * 3) * 0.1);
      v.o.rotation.z = Math.sin(tg * 0.8 + v.k);
    });
    ruot[1].color.setHex(0xF2B84B).lerp(new T.Color(0xB07A28), 0.3 * nong); ruot[2].color.setHex(0xF2B84B).lerp(new T.Color(0x6D4C20), 0.85 * nong); ruot[2].opacity = 0.22 + 0.14 * nong;
  }
  capNhat(0);
  return {
    ten: 'Thanh trùng và tiệt trùng', camera: { pos: [0.6, 7.0, 15.4], target: [0, 2.5, 0] }, khoangCachMax: 23,
    boPhan: [
      { so: 1, id: 'bandau', ten: 'Sản phẩm ban đầu', obj: gDau, neo: [XS[0] - 1.7, 2.8, 0.5], tach: [-1.4, 0, 0], chucNang: 'Có nhiều loại vi sinh vật.' },
      { so: 2, id: 'thanhtrung', ten: 'Thanh trùng', obj: gTT, neo: [XS[1], 0.75, 1.9], tach: [0, 0, 1.8], chucNang: 'Diệt vi sinh vật gây bệnh; chế độ nhẹ hơn nên ít tổn thất.' },
      { so: 3, id: 'tiettrung', ten: 'Tiệt trùng', obj: gTi, neo: [XS[2] + 1.7, 2.8, 0.5], tach: [1.4, 0, 0], chucNang: 'Diệt toàn bộ, đổi lại tổn thất dinh dưỡng và cảm quan.' },
      { so: 4, id: 'gaybenh', ten: 'Vi sinh vật gây bệnh', obj: gBenh, neo: [XS[0] + 0.6, 3.2, 1.4], tach: [0, 1.6, 1.0], chucNang: 'Đối tượng bắt buộc phải diệt.' },
      { so: 5, id: 'baotu', ten: 'Bào tử, nhóm chịu nhiệt', obj: gBT, neo: [XS[1] + 1.0, 3.3, 1.2], tach: [0, 2.0, -0.6], chucNang: 'Có thể vẫn còn sau thanh trùng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#EF5350', 'Gây bệnh'], ['#AB47BC', 'Bào tử']],
    buoc: [
      { ten: 'Tiệt trùng tiêu diệt toàn bộ vi sinh vật', pha: [], bp: 'tiettrung' },
      { ten: 'Thanh trùng chỉ diệt vi sinh vật gây bệnh', pha: [], bp: 'thanhtrung' },
      { ten: 'Sau thanh trùng vẫn còn vi sinh vật, nhất là bào tử', pha: [], bp: 'baotu' },
    ],
  };
};
