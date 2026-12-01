/* Mô hình: LẮNG RỒI GẠN – bài CNTP-Ngay03, Cảnh 4.3.
   NGUỒN BÀI (diễn đạt của bài cũ, chưa phải lời cô): lắng chỉ tách cặn ở đáy và dịch trong ở trên ngay tại chỗ, khuấy thì cặn lơ lửng trở lại; gạn là rút lớp dịch trong phía trên ra mà không khuấy cặn.
   Cách vẽ của album (không phải số đo): bể lắng và ống xi phông đặt miệng trong lớp trong, phía trên cặn. Thanh trượt "khuấy bể" cho thấy cặn lơ lửng trở lại và dịch rút ra bị đục.
   Ống xi phông là một cách gạn do album chọn để vẽ; bài không nêu dụng cụ. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['lang-roi-gan'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mCan = can(0x8D6E63, { emissive: 0x3E2723, emissiveIntensity: 0.4 });
  var XB = -2.2, XT = 3.4, Y = 1.5, H = 3.0, R = 2.2, i, k;
  var gBe = new T.Group(), gCan = new T.Group(), gTrong = new T.Group(), gOng = new T.Group(), gThu = new T.Group(), gKhuay = new T.Group(), tt = new T.Group();
  var be = new T.Mesh(new T.CylinderGeometry(R, R, H + 0.4, 48, 1, true), mo(0xCFE8F5, 0.11)); be.position.set(XB, Y + (H + 0.4) / 2, 0); gBe.add(be);
  var day = new T.Mesh(new T.CylinderGeometry(R + 0.07, R + 0.07, 0.14, 48), mKim); day.position.set(XB, Y - 0.07, 0); gBe.add(day);
  var mieng = new T.Mesh(new T.TorusGeometry(R, 0.06, 8, 64), mKim); mieng.rotation.x = Math.PI / 2; mieng.position.set(XB, Y + H + 0.4, 0); gBe.add(mieng);
  tt.add(U.box(1.6, Y - 0.2, 1.6, can(0x37474F), [XB, (Y - 0.2) / 2 + 0.05, 0]));
  var dich = new T.Mesh(new T.CylinderGeometry(R - 0.05, R - 0.05, 1, 48), mo(0xF6C453, 0.22)); dich.geometry.translate(0, 0.5, 0); dich.position.set(XB, Y, 0); gTrong.add(dich);
  var hat = []; for (k = 0; k < 150; k++) { var s = U.sphere(0.085, mCan, [0, 0, 0]); gCan.add(s); var a = k * 2.399963, r = (R - 0.25) * Math.sqrt((k + 0.5) / 150); hat.push({ m: s, a: a, r: r, thap: Y + 0.1 + ((k * 0.754877) % 1) * 0.55, cao: Y + 0.2 + ((k * 0.569) % 1) * (H - 0.4) }); }
  /* ống xi phông: miệng hút trong lớp trong, vắt qua miệng bể sang bình thu */
  var duong = [[XB + 1.2, Y + 1.15, 0.4], [XB + 1.2, Y + H + 0.9, 0.4], [XB + R + 0.5, Y + H + 0.9, 0.4], [XB + R + 0.7, Y + 0.6, 0.4], [XT, Y + 0.2, 0.2]];
  var mOng = mo(0xE0F7FA, 0.38); for (i = 0; i < duong.length - 1; i++) { gOng.add(U.tube(duong[i], duong[i + 1], 0.12, mOng)); gOng.add(U.sphere(0.13, mOng, duong[i + 1])); }
  var chay = []; for (k = 0; k < 26; k++) { var g = U.sphere(0.08, can(0xF6C453, { emissive: 0xF9A825, emissiveIntensity: 0.6 }), [0, 0, 0]); gOng.add(g); chay.push(g); }
  var binh = new T.Mesh(new T.CylinderGeometry(1.15, 1.0, 1.9, 40, 1, true), mo(0xCFE8F5, 0.18)); binh.position.set(XT, 1.05, 0); gThu.add(binh);
  var thuM = mo(0xF6C453, 0.55), thu = new T.Mesh(new T.CylinderGeometry(1.03, 0.98, 1, 40), thuM); thu.geometry.translate(0, 0.5, 0); thu.position.set(XT, 0.14, 0); gThu.add(thu);
  var vanTruc = U.tube([XB - 0.6, Y + H + 1.3, 0], [XB - 0.6, Y + 0.5, 0], 0.07, mKim); gKhuay.add(vanTruc);
  var canhQ = new T.Group(); canhQ.add(U.box(1.9, 0.28, 0.09, mKim, [0, 0, 0])); canhQ.add(U.box(0.09, 0.28, 1.9, mKim, [0, 0, 0])); canhQ.position.set(XB - 0.6, Y + 0.5, 0); gKhuay.add(canhQ);
  tt.add(U.box(11.5, 0.08, 5.2, can(0x1E262E), [0.3, 0.04, 0]));
  var st = { t: null, goc: 0, loan: 0 };
  function capNhat(tg, e, val) {
    var kh = (val ? val.khuay : 0) / 100, dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.goc += dt * 7 * kh; st.loan += (kh - st.loan) * 0.1;
    var u = (tg % 16) / 16, lang = sm(u / 0.38), hut = sm((u - 0.46) / 0.42);
    var muc = H * (1 - 0.5 * hut);
    dich.scale.y = muc; canhQ.rotation.y = st.goc; gKhuay.visible = kh > 0.02;
    var lo = Math.max(1 - lang, st.loan);
    hat.forEach(function (h, k) { var a = h.a + st.goc * 0.5; var y = h.thap + (Math.min(h.cao, Y + muc - 0.1) - h.thap) * lo; h.m.position.set(XB + Math.cos(a) * h.r, y + Math.sin(tg * 2 + k) * 0.04 * lo, Math.sin(a) * h.r); });
    var dang = u > 0.46 && u < 0.9;
    chay.forEach(function (g, k) { var f = ((tg * 0.3 + k / 26) % 1) * (duong.length - 1), j = Math.floor(f), v = f - j, p = duong[j], q = duong[j + 1]; g.visible = dang; g.position.set(p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v, p[2] + (q[2] - p[2]) * v); g.material.color.setHex(st.loan > 0.35 ? 0x8D6E63 : 0xF6C453); g.material.emissive.setHex(st.loan > 0.35 ? 0x5D4037 : 0xF9A825); });
    thu.scale.y = 0.02 + 1.3 * hut; thuM.color.setHex(0xF6C453).lerp(new T.Color(0x8D6E63), Math.min(1, st.loan * 1.2));
  }
  capNhat(0, 0, { khuay: 0 });
  return {
    ten: 'Lắng rồi gạn', camera: { pos: [0.7, 6.9, 14.6], target: [-0.3, 2.6, 0] }, khoangCachMax: 21,
    dieuKhien: [{ id: 'khuay', nhan: 'Khuấy bể', min: 0, max: 100, buoc: 1, mac: 0, don: '', chu: function (v) { return v < 5 ? 'để yên' : v < 45 ? 'khuấy nhẹ' : 'khuấy mạnh: cặn lơ lửng, dịch đục'; } }],
    boPhan: [
      { so: 1, id: 'be', ten: 'Bể lắng', obj: gBe, neo: [XB - R, Y + H + 0.2, 0], tach: [-1.4, 0, 0], chucNang: 'Nơi hai pha tách ra tại chỗ.' },
      { so: 2, id: 'can', ten: 'Cặn', obj: gCan, neo: [XB - 1.2, Y + 0.25, 2.0], tach: [0, -0.2, 2.6], chucNang: 'Lắng xuống đáy; khuấy thì lơ lửng trở lại.' },
      { so: 3, id: 'trong', ten: 'Lớp dịch phía trên', obj: gTrong, neo: [XB - 1.5, Y + 1.9, 1.6], tach: [-1.8, 0.8, 0], chucNang: 'Trong dần khi cặn lắng.' },
      { so: 4, id: 'gan', ten: 'Gạn: rút lớp trong', obj: gOng, neo: [XB + R + 0.55, Y + H + 1.2, 0.4], tach: [0.9, 1.1, 0], chucNang: 'Rút dịch trong ra mà không khuấy cặn.' },
      { so: 5, id: 'thu', ten: 'Sản phẩm thu được', obj: gThu, neo: [XT + 1.2, 1.7, 0.6], tach: [1.6, 0, 0], chucNang: 'Chưa lấy lớp trong ra thì chưa xong.' },
      { so: 6, id: 'khuay', ten: 'Khuấy (điều không nên)', obj: gKhuay, neo: [XB - 0.6, Y + H + 1.55, 0], tach: [0, 1.3, 0], chucNang: 'Làm cặn trở lại trong dịch.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#8D6E63', 'Cặn'], ['#F6C453', 'Dịch trong']],
    buoc: [
      { ten: 'Lắng chỉ tách cặn đáy và dịch trong ngay tại chỗ', pha: [], bp: 'can' },
      { ten: 'Gạn rút lớp dịch trong ra mà không khuấy cặn', pha: [], bp: 'gan' },
      { ten: 'Chưa lấy lớp trong ra thì chưa có sản phẩm', pha: [], bp: 'thu' },
    ],
  };
};
