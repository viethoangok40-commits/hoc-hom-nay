/* Mô hình: LỌC CHÂN KHÔNG ÁP SUẤT KHÔNG ĐỔI – BÃ DÀY DẦN, TỐC ĐỘ LỌC GIẢM – bài CNTP-Ngay03, Cảnh 5.1.
   NGUỒN BÀI (ghi chú lớp; LVVM tr.91–94): động lực lọc là ΔP = P₁ − P₂ hai bên vách; trên vách là áp khí quyển, bơm chân không giữ P₂ thấp ổn định nên ΔP gần như cố định; ΔP không đổi thì bã dày dần,
   trở lực tăng, tốc độ lọc giảm dần.
   Cách vẽ của album (không phải số đo): phễu có vách ngăn trên bình hút; đường tốc độ giảm chỉ vẽ định tính; cột "ΔP" đứng yên, cột "tốc độ lọc" thấp dần khi lớp bã cao lên. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['loc-chan-khong'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mHat = can(0x8D6E63, { emissive: 0x3E2723, emissiveIntensity: 0.4 }), mLoc = can(0xF6C453, { emissive: 0xF9A825, emissiveIntensity: 0.55 }), mKhi = can(0x80DEEA, { emissive: 0x26C6DA, emissiveIntensity: 0.6 });
  var X = -1.4, YV = 4.0, R = 1.75, i, k;
  var gPheu = new T.Group(), gHP = new T.Group(), gBa = new T.Group(), gVach = new T.Group(), gBinh = new T.Group(), gBom = new T.Group(), gCot = new T.Group(), tt = new T.Group();
  var thanP = new T.Mesh(new T.CylinderGeometry(R, R, 2.4, 48, 1, true), mo(0xCFE8F5, 0.12)); thanP.position.set(X, YV + 1.2, 0); gPheu.add(thanP);
  var mieng = new T.Mesh(new T.TorusGeometry(R, 0.06, 8, 64), mKim); mieng.rotation.x = Math.PI / 2; mieng.position.set(X, YV + 2.4, 0); gPheu.add(mieng);
  var non = new T.Mesh(new T.CylinderGeometry(R, 0.28, 0.75, 48, 1, true), mo(0xCFE8F5, 0.2)); non.position.set(X, YV - 0.45, 0); gPheu.add(non);
  gPheu.add(U.tube([X, YV - 0.8, 0], [X, 2.85, 0], 0.2, mo(0xCFE8F5, 0.3)));
  for (i = -7; i <= 7; i++) { var w = Math.sqrt(Math.max(0.05, R * R - (i * 0.23) * (i * 0.23))) - 0.05; gVach.add(U.tube([X - w, YV, i * 0.23], [X + w, YV, i * 0.23], 0.035, mKim)); }
  var vanhV = new T.Mesh(new T.TorusGeometry(R + 0.04, 0.09, 8, 64), mKim); vanhV.rotation.x = Math.PI / 2; vanhV.position.set(X, YV, 0); gVach.add(vanhV);
  var huyen = new T.Mesh(new T.CylinderGeometry(R - 0.05, R - 0.05, 1, 48), mo(0xE8B070, 0.2)); huyen.geometry.translate(0, 0.5, 0); huyen.position.set(X, YV, 0); gHP.add(huyen);
  var hp = []; for (k = 0; k < 60; k++) { var s = U.sphere(0.075, mHat, [0, 0, 0]); gHP.add(s); var a = k * 2.399963, r = (R - 0.2) * Math.sqrt((k + 0.5) / 60); hp.push({ m: s, x: X + Math.cos(a) * r, z: Math.sin(a) * r, f: (k * 0.754877) % 1 }); }
  var ba = new T.Mesh(new T.CylinderGeometry(R - 0.07, R - 0.07, 1, 48), can(0x8D6E63, { roughness: 0.95 })); ba.geometry.translate(0, 0.5, 0); ba.position.set(X, YV + 0.04, 0); gBa.add(ba);
  var binh = new T.Mesh(new T.CylinderGeometry(1.55, 1.75, 2.6, 48, 1, true), mo(0xCFE8F5, 0.14)); binh.position.set(X, 1.6, 0); gBinh.add(binh);
  var nap = new T.Mesh(new T.CylinderGeometry(1.58, 1.58, 0.14, 48), mo(0x90A4AE, 0.55)); nap.position.set(X, 2.95, 0); gBinh.add(nap);
  var dl = new T.Mesh(new T.CylinderGeometry(1.6, 1.68, 1, 48), mo(0xF6C453, 0.5)); dl.geometry.translate(0, 0.5, 0); dl.position.set(X, 0.32, 0); gBinh.add(dl);
  var giot = []; for (k = 0; k < 14; k++) { var g = U.sphere(0.09, mLoc, [0, 0, 0]); gBinh.add(g); giot.push(g); }
  gBom.add(U.tube([X + 1.6, 2.5, 0], [2.0, 2.5, 0], 0.13, mo(0xE0F7FA, 0.4))); gBom.add(U.box(1.25, 1.1, 1.1, can(0x1976D2, { metalness: 0.4 }), [2.55, 2.45, 0]));
  var quat = new T.Group(); for (i = 0; i < 3; i++) { var g2 = new T.Group(); g2.add(U.box(0.11, 0.42, 0.05, mKim, [0, 0.2, 0])); g2.rotation.z = i * Math.PI * 2 / 3; quat.add(g2); } quat.position.set(2.55, 2.45, 0.6); gBom.add(quat);
  var khi = []; for (k = 0; k < 10; k++) { var q = U.sphere(0.06, mKhi, [0, 0, 0]); gBom.add(q); khi.push(q); }
  function cot(x, mau) { var o = new T.Mesh(new T.CylinderGeometry(0.25, 0.25, 2.8, 24), mo(0xFFFFFF, 0.13)); o.position.set(x, 1.75, 0); gCot.add(o); var m = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 2.8, 24), can(mau, { emissive: mau, emissiveIntensity: 0.45 })); m.geometry.translate(0, 1.4, 0); m.position.set(x, 0.35, 0); gCot.add(m); return m; }
  var cP = cot(4.1, 0x7E57C2), cV = cot(4.85, 0x66BB6A);
  tt.add(U.box(9.8, 0.1, 4.4, can(0x1E262E), [0.9, 0.2, 0]));
  function capNhat(tg) {
    var u = (tg % 18) / 18, t = Math.min(1, u / 0.92);
    /* ΔP không đổi: thể tích lọc tăng theo căn bậc hai của thời gian (định tính) */
    var V = Math.sqrt(0.04 + t) - 0.2, Vm = Math.sqrt(1.04) - 0.2, f = V / Vm, toc = 0.2 / Math.sqrt(0.04 + t);
    ba.scale.y = 0.04 + 0.72 * f;
    var cao = 2.0 - 1.1 * f; huyen.position.y = YV + 0.04 + ba.scale.y; huyen.scale.y = Math.max(0.05, cao - ba.scale.y * 0.4);
    hp.forEach(function (h, k) { var v = (h.f + 1 - (tg * 0.12 * toc) % 1) % 1; h.m.position.set(h.x, huyen.position.y + v * (huyen.scale.y - 0.08), h.z); });
    dl.scale.y = 0.05 + 1.5 * f;
    giot.forEach(function (g, k) { var v = (tg * 0.75 + k / 14) % 1; g.visible = k < 1 + Math.round(13 * toc); g.position.set(X + Math.sin(k * 2) * 0.05, 2.8 - v * (2.8 - 0.35 - dl.scale.y), 0.04 * Math.cos(k)); });
    khi.forEach(function (q, k) { var v = (tg * 0.6 + k / 10) % 1; q.position.set(X + 1.65 + v * (1.9 - X - 1.65), 2.5, 0); });
    quat.rotation.z = -tg * 6; cP.scale.y = 0.72; cV.scale.y = Math.max(0.05, toc);
  }
  capNhat(0);
  return {
    ten: 'Lọc chân không', camera: { pos: [1.9, 7.2, 14.4], target: [1.0, 3.1, 0] }, khoangCachMax: 22,
    boPhan: [
      { so: 1, id: 'huyenphu', ten: 'Huyền phù (trên: áp khí quyển P₁)', obj: gHP, neo: [X - 1.5, YV + 2.0, 0.8], tach: [-1.6, 1.0, 0], chucNang: 'Chỉ dịch đi qua vách, hạt rắn bị giữ lại.' },
      { so: 2, id: 'vach', ten: 'Vách ngăn', obj: gVach, neo: [X - 1.85, YV, 0.7], tach: [-2.4, 0, 0], chucNang: 'Chênh áp hai bên vách là động lực lọc.' },
      { so: 3, id: 'ba', ten: 'Lớp bã dày dần', obj: gBa, neo: [X + 1.3, YV + 0.35, 1.3], tach: [0, 0.5, 2.4], chucNang: 'Bã dày làm trở lực tăng.' },
      { so: 4, id: 'binh', ten: 'Bình hứng dịch lọc (P₂ thấp)', obj: gBinh, neo: [X - 1.7, 1.2, 0.9], tach: [-2.0, -0.2, 0], chucNang: 'Dịch lọc chảy vào bình.' },
      { so: 5, id: 'bom', ten: 'Bơm chân không', obj: gBom, neo: [2.55, 3.3, 0.6], tach: [0.5, 1.2, 0], chucNang: 'Giữ P₂ thấp ổn định nên ΔP gần như cố định.' },
      { so: 6, id: 'cot', ten: 'ΔP giữ nguyên, tốc độ lọc giảm', obj: gCot, neo: [4.85, 0.5, 0.5], tach: [1.2, 0, 0], chucNang: 'Cột tím: ΔP. Cột xanh: tốc độ lọc (định tính).' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#7E57C2', 'Chênh áp ΔP'], ['#66BB6A', 'Tốc độ lọc']],
    buoc: [
      { ten: 'Bơm chân không giữ áp phía dưới vách thấp ổn định', pha: [], bp: 'bom' },
      { ten: 'Chênh áp gần như không đổi đẩy dịch qua vách', pha: [], bp: 'vach' },
      { ten: 'Bã dày dần nên trở lực tăng, tốc độ lọc giảm', pha: [], bp: 'ba' },
      { ten: 'Muốn tốc độ lọc không đổi thì phải tăng chênh áp dần', pha: [], bp: 'cot' },
    ],
  };
};
