/* Mô hình: HẠ aw XUỐNG GẦN M0 LÀM CHẬM PHẢN ỨNG NHƯNG CÓ CÁI GIÁ – bài D010, Cảnh 2.3.
   NGUỒN BÀI: thanh aw 0,68 chứa đường khử, protein và hạt (lipid không bão hòa); ở 0,68 cả oxy hóa lipid và Maillard ở vùng nhanh (Cảnh 2.1);
   hạ gần vùng M0 (dưới 0,50) làm cả hai chậm nhưng thanh giòn hơn, mất độ dẻo (D009); quyết định dựa trên cả kết cấu lẫn hạn dùng, phải đo hạn dùng thật.
   Cách vẽ của album: hai đồng hồ chỉ "nhanh/chậm" định tính, không có số; độ uốn, vết nứt, màu nâu và cân đòn là hình minh họa. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['thanh-aw-danh-doi'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u, k;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.55 }, o || {})); }
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, W = 2 * Math.min(x, c.canvas.width - x) - 20; while (s > 30 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  function nhan(rong, cao, pos, g, nen) {
    var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = '';
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); sp.scale.set(rong, cao, 1); sp.position.set(pos[0], pos[1], pos[2]); sp.renderOrder = 9; g.add(sp);
    return function (s, mau) { if (s === cu) return; cu = s; c.clearRect(0, 0, 1024, 128); c.fillStyle = nen || 'rgba(15,20,28,0.72)'; c.fillRect(8, 14, 1008, 100); c.fillStyle = mau || '#fff'; c.font = 'bold 58px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, s, 512, 66); tex.needsUpdate = true; };
  }
  var gThanh = new T.Group(), gDo = new T.Group(), gEp = new T.Group(), gCan = new T.Group(), gChu = new T.Group(), tt = new T.Group();
  /* bàn thử uốn: đế và hai gối đỡ */
  tt.add(U.box(20, 0.08, 12, can(0x1E262E), [0, -0.25, 0]));
  gEp.add(U.box(6.4, 0.3, 2.4, can(0x546E7A, { metalness: 0.4, roughness: 0.4 }), [-3.2, 0.15, 0.6]));
  [-5.1, -1.3].forEach(function (x) { gEp.add(U.cyl(0.22, 1.9, M.inox(), [x, 0.75, 0.6], 'z')); gEp.add(U.box(0.5, 0.6, 1.8, can(0x455A64), [x, 0.3, 0.6])); });
  /* trục ép phía trên giữa thanh */
  gEp.add(U.box(0.24, 4.2, 0.24, M.inox(), [-6.0, 2.4, -0.3]));
  gEp.add(U.box(3.2, 0.24, 0.24, M.inox(), [-4.5, 4.4, -0.3]));
  var tayEp = new T.Group(); tayEp.add(U.box(0.24, 2.7, 0.24, M.inox(), [0, 1.35, 0])); tayEp.add(U.cyl(0.2, 1.9, can(0xB0BEC5, { metalness: 0.6, roughness: 0.25 }), [0, 0, 0], 'z'));
  tayEp.position.set(-3.2, 1.62, 0.6); gEp.add(tayEp);
  /* thanh: hai nửa quay quanh điểm giữa để thấy uốn dẻo hay gãy giòn */
  var mNen = can(0xE6C48E, { roughness: 0.85 }), mHat = can(0x8D5A2B, { roughness: 0.6 }), mRo = can(0xF5E6C8, { roughness: 0.9 });
  var nuaT = new T.Group(), nuaP = new T.Group();
  [[nuaT, -1], [nuaP, 1]].forEach(function (q) {
    var g = q[0], s = q[1];
    g.add(U.box(2.15, 0.5, 1.2, mNen, [s * 1.08, 0, 0]));
    for (k = 0; k < 7; k++) { var h = U.sphere(0.13 + (k % 3) * 0.03, mHat, [s * (0.25 + (k * 0.29) % 1.8), 0.22 + (k % 2) * 0.04, -0.45 + ((k * 0.37) % 0.9)]); h.scale.set(1.3, 0.7, 1); g.add(h); }
    for (k = 0; k < 10; k++) g.add(U.sphere(0.04, mRo, [s * (0.1 + (k * 0.21) % 2.0), 0.26, -0.5 + ((k * 0.53) % 1.0)]));
    g.position.set(-3.2, 1.22, 0.6); gThanh.add(g);
  });
  var nut = U.box(0.05, 0.6, 1.3, can(0xFFF59D, { emissive: 0xFFEB3B, emissiveIntensity: 1 }), [-3.2, 1.22, 0.6]); nut.visible = false; gThanh.add(nut);
  /* bọt "ôi" từ hạt và đốm nâu: chỉ chiều hướng */
  var bot = [];
  for (k = 0; k < 14; k++) { var b = U.sphere(0.08, can(0xFFB74D, { emissive: 0xFF9800, emissiveIntensity: 0.6, transparent: true, opacity: 0.8 }), [0, 0, 0]); b.castShadow = false; gThanh.add(b); bot.push(b); }
  /* hai đồng hồ tốc độ (định tính) */
  function dongHo(x, ten) {
    var g = new T.Group(); g.position.set(x, 3.0, -1.8);
    g.add(U.cyl(1.15, 0.3, can(0x263238, { metalness: 0.5, roughness: 0.35 }), [0, 0, 0], 'z'));
    g.add(U.torus(1.15, 0.07, M.inox(), [0, 0, 0.16]));
    var cv = document.createElement('canvas'); cv.width = cv.height = 256; var c = cv.getContext('2d');
    c.lineWidth = 26; [['#43A047', Math.PI, Math.PI * 1.5], ['#E53935', Math.PI * 1.5, Math.PI * 2]].forEach(function (a) { c.strokeStyle = a[0]; c.beginPath(); c.arc(128, 150, 92, a[1], a[2]); c.stroke(); });
    c.fillStyle = '#fff'; c.font = 'bold 30px Segoe UI, Arial'; c.textAlign = 'center'; c.fillText('chậm', 62, 200); c.fillText('nhanh', 196, 200);
    var mat = new T.Mesh(new T.CircleGeometry(1.05, 48), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true })); mat.position.z = 0.17; g.add(mat);
    var kim = new T.Group(); kim.add(U.box(0.07, 0.9, 0.05, can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.5 }), [0, 0.45, 0])); kim.add(U.sphere(0.1, M.inox(), [0, 0, 0])); kim.position.set(0, -0.18, 0.22); g.add(kim);
    g.add(U.box(0.3, 1.8, 0.3, can(0x37474F), [0, -2.0, 0]));
    nhan(2.6, 0.4, [x, 4.5, -1.6], gChu, 'rgba(38,50,56,0.9)')(ten, '#FFE082');
    gDo.add(g); return kim;
  }
  var kimO = dongHo(1.4, 'Oxy hóa lipid'), kimM = dongHo(4.2, 'Maillard (nâu hóa)');
  /* cân đòn: hạn dùng – kết cấu */
  gCan.position.set(2.8, 0, 2.6);
  gCan.add(U.cyl(0.5, 0.2, can(0x5D4037), [0, 0.1, 0]));
  gCan.add(U.box(0.18, 1.6, 0.18, can(0x8D6E63), [0, 0.9, 0]));
  var don = new T.Group(); don.position.set(0, 1.75, 0); gCan.add(don);
  don.add(U.box(4.2, 0.12, 0.16, M.inox(), [0, 0, 0]));
  var dia = [];
  [-2, 2].forEach(function (x) { var d = new T.Group(); d.position.set(x, 0, 0); d.add(U.tube([0, 0, 0], [0, -0.8, 0], 0.02, M.inox())); d.add(U.cyl(0.6, 0.06, can(0xB0BEC5, { metalness: 0.7, roughness: 0.25 }), [0, -0.82, 0])); don.add(d); dia.push(d); });
  var chuDiaT = nhan(1.9, 0.36, [0.8, 0.55, 3.4], gChu), chuDiaP = nhan(1.9, 0.36, [4.8, 0.55, 3.4], gChu);
  chuDiaT('Hạn dùng', '#B3E5FC'); chuDiaP('Kết cấu dẻo', '#FFCC80');
  var chuAw = nhan(3.0, 0.5, [-3.2, 3.2, 0.6], gChu, 'rgba(0,30,20,0.92)'), chuTren = nhan(10.5, 0.6, [-0.6, 5.9, -2.5], gChu);
  var DAI = 18, pha = 0, cNen = new T.Color(), cTuoi = new T.Color().fromArray(U.rgb(0xE6C48E)), cNau = new T.Color().fromArray(U.rgb(0xB07A3E));
  function capNhat(tg) {
    var u = (tg % DAI) / DAI, p = u < 1 / 3 ? 0 : u < 2 / 3 ? 1 : 2, v = (u * 3) % 1; pha = p;
    var ep = Math.sin(Math.min(1, v * 1.6) * Math.PI);
    var nhanh = p === 0 ? 1 : p === 1 ? Math.max(0, 1 - v * 3) : 0;
    kimO.rotation.z = U.lerp(1.15, -0.95, nhanh) + Math.sin(tg * 9) * 0.03 * nhanh; kimM.rotation.z = U.lerp(1.15, -0.85, nhanh) + Math.sin(tg * 7) * 0.03 * nhanh;
    cNen.copy(cTuoi).lerp(cNau, p === 0 ? v * 0.7 : 0.7); mNen.color.copy(cNen);
    var gay = p >= 1 && (p === 2 || v > 0.45);
    if (p === 0) { tayEp.position.y = 1.62 - ep * 0.25; nuaT.rotation.z = -ep * 0.12; nuaP.rotation.z = ep * 0.12; nuaT.position.x = -3.2; nuaP.position.x = -3.2; nuaT.position.y = nuaP.position.y = 1.22 - ep * 0.12; }
    else if (!gay) { var e2 = Math.min(1, v / 0.45); tayEp.position.y = 1.62 - e2 * 0.12; nuaT.rotation.z = -e2 * 0.03; nuaP.rotation.z = e2 * 0.03; nuaT.position.x = nuaP.position.x = -3.2; nuaT.position.y = nuaP.position.y = 1.22; }
    else { var e3 = p === 2 ? 1 : Math.min(1, (v - 0.45) / 0.2); tayEp.position.y = 1.5 - e3 * 0.35; nuaT.rotation.z = -e3 * 0.42; nuaP.rotation.z = e3 * 0.42; nuaT.position.x = -3.2 - e3 * 0.12; nuaP.position.x = -3.2 + e3 * 0.12; nuaT.position.y = nuaP.position.y = 1.22 - e3 * 0.25; }
    nut.visible = p === 1 && v > 0.42 && v < 0.6;
    bot.forEach(function (b, i) { var w = (tg * 0.35 + i * 0.137) % 1; b.visible = nhanh > 0.2; b.position.set(-3.2 + (((i * 0.61) % 1) - 0.5) * 3.8, 1.55 + w * 1.4, 0.6 + (((i * 0.37) % 1) - 0.5) * 1.0); b.scale.setScalar(Math.max(0.01, (1 - w) * nhanh)); });
    var nghieng = p === 2 ? Math.sin(tg * 1.4) * 0.16 : p === 1 ? -0.16 : 0.16;
    don.rotation.z = nghieng; dia.forEach(function (d) { d.rotation.z = -nghieng; });
    chuAw(p === 0 ? 'aw 0,68' : 'aw < 0,50 (gần M0)', p === 0 ? '#FFE082' : '#80DEEA');
    chuTren(p === 0 ? 'aw 0,68: oxy hóa lipid và Maillard đều nhanh, thanh dẻo' : p === 1 ? 'Hạ aw gần M0: hai phản ứng chậm, nhưng thanh giòn, gãy' : 'Cân cả hạn dùng lẫn kết cấu, rồi đo hạn dùng thật', p === 0 ? '#FFCC80' : p === 1 ? '#80DEEA' : '#C5E1A5');
  }
  capNhat(2);
  return {
    ten: 'Hạ aw: chậm phản ứng nhưng giòn', camera: { pos: [1.2, 7.4, 16.4], target: [-0.6, 2.6, 0.2] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'thanh', ten: 'Thanh aw 0,68', obj: gThanh, neo: [-4.6, 2.4, 1.3], tach: [0, 0.8, 1.2], chucNang: 'Chứa đường khử, protein và hạt (lipid không bão hòa); aw 0,68 là vùng ẩm trung bình.' },
      { so: 2, id: 'dongho', ten: 'Tốc độ oxy hóa lipid và Maillard', obj: gDo, neo: [2.8, 4.2, -1.6], tach: [0, 0.6, -0.8], chucNang: 'Ở aw 0,68 cả hai ở vùng nhanh; hạ gần M0 thì cả hai chậm.' },
      { so: 3, id: 'ep', ten: 'Thử uốn thanh', obj: gEp, neo: [-6.0, 4.2, -0.3], tach: [-1.0, 0, -0.6], chucNang: 'Cho thấy thanh còn dẻo hay đã giòn.' },
      { so: 4, id: 'can', ten: 'Cân hạn dùng – kết cấu', obj: gCan, neo: [2.8, 2.3, 2.6], tach: [1.0, 0, 1.0], chucNang: 'Chọn aw đích là bài toán đánh đổi giữa hạn dùng và kết cấu.' },
    ],
    trangTri: [tt, gChu], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    buocHienTai: function () { return pha; },
    chuThichMau: [['#E6C48E', 'Thanh'], ['#8D5A2B', 'Hạt'], ['#FF9800', 'Phản ứng đang nhanh'], ['#43A047', 'Vùng chậm']],
    buoc: [
      { ten: 'aw 0,68: oxy hóa lipid và Maillard đều nhanh', pha: [], bp: 'dongho' },
      { ten: 'Hạ aw gần M0: hai phản ứng chậm, thanh giòn hơn', pha: [], bp: 'ep' },
      { ten: 'Quyết định theo cả kết cấu lẫn hạn dùng, rồi đo thật', pha: [], bp: 'can' },
    ],
  };
};
