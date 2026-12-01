/* Mô hình: NƯỚC BỊ NHỐT CHẢY RA KHI CẤU TRÚC HỎNG – bài D007, Cảnh 1.2 (thay hoạt hình 2D "nuoc-bi-nhot").
   NGUỒN BÀI (Kuna): nước bị nhốt nằm bất động trong mao quản hoặc tế bào; cắt hay làm tổn thương mô thì được giải phóng, chảy tự do. Lớp bám sát thành không bị lấy ra khi cắt.
   Cách vẽ của album (như giới hạn của bài): một tế bào lý tưởng hình hộp cắt mở mặt trước; vị trí lớp nước bám thành là cách vẽ để phân biệt, không phải phép đo; không có số đo. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['te-bao-nuoc-bi-nhot'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mThanh = can(0x7CB342), mSat = can(0x1565C0, { emissive: 0x0D47A1, emissiveIntensity: 0.5 }), mNuoc = can(0x4FC3F7, { transparent: true, opacity: 0.45, emissive: 0x0277BD, emissiveIntensity: 0.25 }), mGiot = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.55 }), mKim = can(0xCFD8DC, { metalness: 0.85, roughness: 0.2 });
  var W = 4.6, H = 3.0, D = 2.2, Y = 1.0, t = 0.24, i, k;
  var gThanh = new T.Group(), gNhot = new T.Group(), gSat = new T.Group(), gDao = new T.Group(), gChay = new T.Group(), tt = new T.Group();
  gThanh.add(U.box(W, t, D, mThanh, [0, Y, 0])); gThanh.add(U.box(t, H, D, mThanh, [-W / 2, Y + H / 2, 0])); gThanh.add(U.box(W, t, D, mThanh, [0, Y + H, 0]));
  gThanh.add(U.box(W, H, 0.1, can(0x558B2F), [0, Y + H / 2, -D / 2]));
  /* thành phải: hai nửa, nửa dưới là chỗ bị rạch */
  var tren = U.box(t, H * 0.55, D, mThanh, [W / 2, Y + H * 0.725, 0]); gThanh.add(tren);
  var manh = new T.Group(); manh.position.set(W / 2, Y, 0); manh.add(U.box(t, H * 0.45, D, mThanh, [0, H * 0.225, 0])); gThanh.add(manh);
  /* nước trong tế bào: khối nước hạ mực */
  var nuoc = new T.Mesh(new T.BoxGeometry(W - 0.7, 1, D - 0.4), mNuoc); nuoc.geometry.translate(0, 0.5, 0); nuoc.position.set(0, Y + 0.3, 0); gNhot.add(nuoc);
  var bong = []; for (k = 0; k < 22; k++) { var b = U.sphere(0.09, mGiot, [0, 0, 0]); gNhot.add(b); bong.push(b); }
  /* lớp sát thành */
  for (i = 0; i < 17; i++) { var x = -W / 2 + 0.28 + i * (W - 0.56) / 16; gSat.add(U.sphere(0.11, mSat, [x, Y + 0.22, 0.95])); gSat.add(U.sphere(0.11, mSat, [x, Y + H - 0.22, 0.95])); }
  for (i = 1; i < 10; i++) { gSat.add(U.sphere(0.11, mSat, [-W / 2 + 0.24, Y + 0.22 + i * (H - 0.44) / 10, 0.95])); if (i > 4) gSat.add(U.sphere(0.11, mSat, [W / 2 - 0.24, Y + 0.22 + i * (H - 0.44) / 10, 0.95])); }
  /* dao */
  var luoi = U.box(0.1, 1.7, D + 0.3, mKim, [0, 0, 0]); gDao.add(luoi); gDao.add(U.box(0.28, 1.1, 0.4, can(0x5D4037), [0, 1.4, 0]));
  /* nước chảy ra khay */
  var vung = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, 0.14, 40), mNuoc); vung.position.set(W / 2 + 1.8, 0.5, 0); gChay.add(vung);
  var giot = []; for (k = 0; k < 26; k++) { var g = U.sphere(0.12, mGiot, [0, 0, 0]); gChay.add(g); giot.push(g); }
  tt.add(U.box(3.4, 0.12, 2.9, mKim, [W / 2 + 1.8, 0.36, 0])); tt.add(U.box(11.5, 0.08, 4.6, can(0x1E262E), [0.9, 0.24, 0]));
  function capNhat(tg) {
    var u = (tg % 16) / 16;
    var ha = sm((u - 0.22) / 0.2) * (1 - sm((u - 0.5) / 0.1)), vo = sm((u - 0.38) / 0.08) * (1 - sm((u - 0.95) / 0.05)), chay = sm((u - 0.42) / 0.38) * (1 - sm((u - 0.95) / 0.05));
    gDao.children[0].position.set(W / 2 + 0.2, 6.0 - 3.9 * ha, 0); gDao.children[1].position.set(W / 2 + 0.2, 7.4 - 3.9 * ha, 0);
    manh.rotation.z = -1.35 * vo;
    nuoc.scale.y = (H - 0.6) * (1 - 0.68 * chay);
    bong.forEach(function (b, k) { b.position.set(-W / 2 + 0.55 + ((k * 0.618034) % 1) * (W - 1.1) + Math.sin(tg + k) * 0.08 + (vo > 0.5 && u < 0.82 ? 0.15 : 0), Y + 0.4 + ((k * 0.754877) % 1) * Math.max(0.1, nuoc.scale.y - 0.25), (k % 5 - 2) * 0.32); });
    var dang = vo > 0.6 && u < 0.82;
    giot.forEach(function (g, k) { var f = (tg * 0.55 + k / 26) % 1; g.visible = dang; g.position.set(W / 2 - 0.2 + f * 1.9, Y + 0.62 - 1.15 * f * f, (k % 7 - 3) * 0.18); });
    vung.scale.set(Math.max(0.02, chay), 1, Math.max(0.02, chay)); vung.visible = chay > 0.03;
  }
  capNhat(0);
  return {
    ten: 'Nước bị nhốt trong tế bào', camera: { pos: [2.2, 5.6, 13.6], target: [1.4, 2.5, 0] }, khoangCachMax: 21,
    boPhan: [
      { so: 1, id: 'thanh', ten: 'Thành tế bào', obj: gThanh, neo: [-W / 2, Y + H + 0.35, 0.9], tach: [-1.0, 0.8, 0], chucNang: 'Cấu trúc đang giam nước.' },
      { so: 2, id: 'nhot', ten: 'Nước bị nhốt', obj: gNhot, neo: [-0.6, Y + 1.3, 1.2], tach: [0, 0, 2.0], chucNang: 'Không bị hút chặt; chỉ bị giam trong cấu trúc.' },
      { so: 3, id: 'sat', ten: 'Lớp nước bám sát thành', obj: gSat, neo: [-1.5, Y - 0.05, 1.2], tach: [0, -0.2, 2.8], chucNang: 'Dính vào thành nên cắt không lấy ra được.' },
      { so: 4, id: 'dao', ten: 'Tác động cơ học (dao)', obj: gDao, neo: [W / 2 + 0.4, 4.9, 0.8], tach: [1.0, 1.0, 0], chucNang: 'Làm hỏng cấu trúc đang giam nước.' },
      { so: 5, id: 'chay', ten: 'Nước chảy ra', obj: gChay, neo: [W / 2 + 2.4, 0.85, 1.0], tach: [1.4, 0, 0], chucNang: 'Xử sự như nước tự do khi đã thoát khỏi cấu trúc.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#4FC3F7', 'Nước bị nhốt'], ['#1565C0', 'Lớp bám sát thành']],
    buoc: [
      { ten: 'Tế bào nguyên: nước chứa kín bên trong', pha: [], bp: 'nhot' },
      { ten: 'Dao hạ xuống thành tế bào', pha: [], bp: 'dao' },
      { ten: 'Thành vỡ, nước bị nhốt chảy ra', pha: [], bp: 'chay' },
      { ten: 'Lớp sát thành vẫn còn', pha: [], bp: 'sat' },
    ],
  };
};
