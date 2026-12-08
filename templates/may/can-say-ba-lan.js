/* Mô hình: TÍNH ĐỘ ẨM TỪ BA LẦN CÂN – bài D007, Cảnh 4.1.
   NGUỒN BÀI (số GIẢ ĐỊNH của album, không phải thí nghiệm thật): cốc khô 25,0000 g; cốc + mẫu ướt 28,0000 g; sau sấy đến khối lượng không đổi cốc + mẫu khô 25,6360 g. m = 3,0000 g; chất khô 0,6360 g;
   nước 2,3640 g; cơ sở ướt 78,80%; cơ sở khô ≈ 3,717 g/g.
   Cách vẽ của album: cân phân tích có lồng kính; bên phải là hai khối so phần nước và phần chất khô theo đúng tỷ lệ 2,3640 : 0,6360. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['can-say-ba-lan'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mKim = can(0xCFD8DC, { metalness: 0.85, roughness: 0.25 }), mNhom = can(0xB0BEC5, { metalness: 0.9, roughness: 0.35 });
  var XC = -1.6, i;
  var gCan = new T.Group(), gCoc = new T.Group(), gMau = new T.Group(), gSo = new T.Group(), gCot = new T.Group(), tt = new T.Group();
  gCan.add(U.box(4.2, 1.05, 3.0, can(0x455A64), [XC, 0.72, 0])); var dia = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 0.1, 48), mKim); dia.position.set(XC, 1.42, 0); gCan.add(dia);
  [[-1.9, -1.35], [1.9, -1.35], [-1.9, 1.35], [1.9, 1.35]].forEach(function (p) { gCan.add(U.tube([XC + p[0], 1.25, p[1]], [XC + p[0], 4.1, p[1]], 0.045, mKim)); });
  gCan.add(U.box(4.0, 2.8, 0.04, mo(0xCFE8F5, 0.07), [XC, 2.65, -1.35])); gCan.add(U.box(3.95, 0.07, 2.85, mo(0xCFE8F5, 0.16), [XC, 4.1, 0]));
  var thanCoc = new T.Mesh(new T.CylinderGeometry(0.9, 0.76, 0.72, 40, 1, true), can(0xB0BEC5, { metalness: 0.9, roughness: 0.35, side: T.DoubleSide, transparent: true, opacity: 0.62 })); thanCoc.position.y = 0.36;
  var dayCoc = new T.Mesh(new T.CylinderGeometry(0.76, 0.76, 0.06, 40), mNhom); dayCoc.position.y = 0.03;
  var cocG = new T.Group(); cocG.add(thanCoc); cocG.add(dayCoc); cocG.position.set(XC, 1.48, 0); gCoc.add(cocG);
  var mauMat = can(0xE0C48A);
  var mau = new T.Mesh(new T.CylinderGeometry(0.7, 0.7, 1, 36), mauMat); mau.geometry.translate(0, 0.5, 0); mau.position.set(XC, 1.55, 0); gMau.add(mau);
  var hoi = []; for (i = 0; i < 14; i++) { var h = U.sphere(0.075, can(0x81D4FA, { emissive: 0x4FC3F7, emissiveIntensity: 0.7 }), [0, 0, 0]); gMau.add(h); hoi.push(h); }
  /* tủ sấy riêng: mẫu được lấy khỏi cân, sấy trong tủ rồi đặt lại */
  var XT = 1.35;
  tt.add(U.box(2.5, 0.14, 2.2, mKim, [XT, 1.35, 0])); tt.add(U.box(2.5, 0.14, 2.2, mKim, [XT, 3.35, 0])); tt.add(U.box(2.5, 2.0, 0.08, can(0x37474F), [XT, 2.35, -1.1]));
  [-1.22, 1.22].forEach(function (dx) { tt.add(U.box(0.08, 2.0, 2.2, mo(0x90A4AE, 0.28), [XT + dx, 2.35, 0])); }); tt.add(U.box(1.6, 1.1, 1.4, can(0x455A64), [XT, 0.74, 0]));
  var nung = can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.2 });
  [-0.5, 0, 0.5].forEach(function (z) { tt.add(U.tube([XT - 1.0, 3.18, z], [XT + 1.0, 3.18, z], 0.06, nung)); });
  /* mặt số vẽ bằng canvas */
  var cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; var c2 = cv.getContext('2d'), tex = new T.CanvasTexture(cv), chuCu = '';
  var manHinh = new T.Mesh(new T.PlaneGeometry(2.7, 0.68), new T.MeshBasicMaterial({ map: tex })); manHinh.position.set(XC, 0.72, 1.52); gSo.add(manHinh);
  function viet(s) { if (s === chuCu) return; chuCu = s; c2.fillStyle = '#04221c'; c2.fillRect(0, 0, 512, 128); c2.fillStyle = '#5CF0B0'; c2.font = 'bold 78px Consolas, monospace'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; vuaChu(c2, s, 256, 68); tex.needsUpdate = true; }
  var HT = 3.4, hKho = HT * 0.636 / 3.0, hN = HT - hKho;
  gCot.add(U.box(1.1, hKho, 1.1, can(0xE0C48A), [3.4, 0.2 + hKho / 2, 0]));
  var nuocCot = U.box(1.1, hN, 1.1, can(0x29B6F6, { transparent: true, opacity: 0.85, emissive: 0x0277BD, emissiveIntensity: 0.35 }), [3.4, 0.2 + hKho + hN / 2 + 0.05, 0]); gCot.add(nuocCot);
  tt.add(U.box(10.5, 0.1, 4.6, can(0x1E262E), [0.4, 0.12, 0]));
  function capNhat(tg) {
    var u = (tg % 20) / 20;
    var coMau = u >= 0.3, say = sm((u - 0.55) / 0.28);
    gMau.visible = coMau;
    /* đi vào tủ (0,45–0,53), sấy, trở lại cân (0,86–0,93) */
    var di = sm((u - 0.45) / 0.08) * (1 - sm((u - 0.86) / 0.07)), dx = (XT - XC) * di, dy = Math.sin(Math.PI * di) * 1.2;
    cocG.position.set(XC + dx, 1.48 + dy - 0.04 * di, 0); mau.position.set(XC + dx, 1.55 + dy - 0.04 * di, 0);
    nung.emissiveIntensity = 0.15 + 0.9 * (di > 0.95 ? 1 : 0);
    mau.scale.y = 0.5 - 0.34 * say; mauMat.color.setHex(0xE0C48A).lerp(new T.Color(0x9C7B4A), say);
    hoi.forEach(function (h, k) { var v = (tg * 0.55 + k / 14) % 1; h.visible = say > 0.02 && say < 0.98; h.position.set(XT + Math.sin(k * 2.4) * 0.55, 1.85 + v * 1.15, Math.cos(k * 1.9) * 0.5); });
    viet(u < 0.3 ? '25,0000 g' : u < 0.45 ? '28,0000 g' : u < 0.93 ? '0,0000 g' : '25,6360 g');
    var tach = sm((u - 0.94) / 0.04); nuocCot.position.y = 0.2 + hKho + hN / 2 + 0.05 + 0.35 * tach;
  }
  capNhat(0);
  return {
    ten: 'Ba lần cân ra độ ẩm', camera: { pos: [1.2, 5.4, 13.4], target: [0.6, 2.15, 0] }, khoangCachMax: 20,
    boPhan: [
      { so: 1, id: 'can', ten: 'Cân phân tích (tủ sấy bên cạnh)', obj: gCan, neo: [XC - 2.1, 4.1, 1.3], tach: [-1.6, 0, 0], chucNang: 'Cân ba lần cho ra mẫu, chất khô và nước.' },
      { so: 2, id: 'coc', ten: 'Cốc nhôm đã sấy khô: 25,0000 g', obj: gCoc, neo: [XC - 0.95, 2.1, 0.6], tach: [0, 1.6, 0], chucNang: 'Khối lượng cốc rỗng để trừ.' },
      { so: 3, id: 'mau', ten: 'Mẫu bã đậu nành', obj: gMau, neo: [XC + 0.6, 2.35, 0.5], tach: [0, 2.6, 0], chucNang: 'Ướt: 3,0000 g; khô: 0,6360 g.' },
      { so: 4, id: 'so', ten: 'Số đọc trên cân', obj: gSo, neo: [XC + 1.5, 0.65, 1.6], tach: [0, 0, 1.6], chucNang: '25,0000 → 28,0000 → 25,6360 g.' },
      { so: 5, id: 'phan', ten: 'Nước 2,3640 g và chất khô 0,6360 g', obj: gCot, neo: [4.0, 2.7, 0.6], tach: [1.4, 0, 0], chucNang: 'Cơ sở ướt 78,80%; cơ sở khô khoảng 3,717 g/g.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#29B6F6', 'Nước'], ['#E0C48A', 'Chất khô']],
    buoc: [
      { ten: 'Cân cốc nhôm đã sấy khô', pha: [], bp: 'coc' },
      { ten: 'Cân cốc cùng mẫu ướt rồi trừ cốc ra khối lượng mẫu', pha: [], bp: 'mau' },
      { ten: 'Sấy đến khối lượng không đổi rồi cân lại, ra chất khô', pha: [], bp: 'so' },
      { ten: 'Phần mất là nước: chia cho mẫu ướt hoặc chia cho chất khô', pha: [], bp: 'phan' },
    ],
  };
};
