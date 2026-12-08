/* Mô hình: GIÁN ĐOẠN LÀM TỪNG MẺ, LIÊN TỤC LƯU NGẮN – bài CNTP-Ngay10, Cảnh 5.2.
   NGUỒN BÀI: liên tục và cường độ bốc hơi lớn thì thời gian ngắn; kéo dài làm giảm chất lượng; gián đoạn nạp cả mẻ, giữ đến khi đạt nồng độ rồi tháo.
   Cách vẽ của album (không phải số đo): hai thiết bị cạnh nhau; một phần tử dịch được đánh dấu để thấy thời gian nó nằm trong máy; màu sậm dần theo thời gian chịu nhiệt. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['gian-doan-va-lien-tuc'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.15, roughness: 0.45 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mDau = can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.7 });
  var i, k, XA = -4.0, XB = 3.4;
  var gMe = new T.Group(), gLT = new T.Group(), gDauA = new T.Group(), gDauB = new T.Group(), gDH = new T.Group(), tt = new T.Group();
  var th = new T.Mesh(new T.CylinderGeometry(2.1, 2.1, 3.2, 48, 1, true), mo(0xCFE8F5, 0.13)); th.position.set(XA, 2.4, 0); gMe.add(th); var day = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 0.3, 48), can(0xE64A19, { emissive: 0xBF360C, emissiveIntensity: 0.35 })); day.position.set(XA, 0.65, 0); gMe.add(day);
  var mA = mo(0xFFCC80, 0.4), dA = new T.Mesh(new T.CylinderGeometry(2.02, 2.02, 1, 48), mA); dA.geometry.translate(0, 0.5, 0); dA.position.set(XA, 0.82, 0); gMe.add(dA);
  var ong = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 3.4, 32, 1, true), mo(0xCFE8F5, 0.2)); ong.position.set(XB, 2.7, 0); gLT.add(ong); var vo = new T.Mesh(new T.CylinderGeometry(0.85, 0.85, 2.7, 32, 1, true), mo(0xFF7043, 0.2)); vo.position.set(XB, 2.7, 0); gLT.add(vo);
  gLT.add(U.tube([XB - 2.1, 0.8, 0], [XB, 0.8, 0], 0.17, mKim)); gLT.add(U.tube([XB, 0.8, 0], [XB, 1.0, 0], 0.17, mKim)); gLT.add(U.tube([XB, 4.4, 0], [XB, 4.75, 0], 0.17, mKim)); gLT.add(U.tube([XB, 4.75, 0], [XB + 2.2, 4.75, 0], 0.17, mKim));
  var lt = []; for (k = 0; k < 34; k++) { var s = U.sphere(0.14, can(0xFFCC80), [0, 0, 0]); gLT.add(s); lt.push(s); }
  var me = []; for (k = 0; k < 34; k++) { var s2 = U.sphere(0.13, can(0xFF8F00, { emissive: 0xE65100, emissiveIntensity: 0.3 }), [0, 0, 0]); gMe.add(s2); me.push(s2); }
  var dauA = U.sphere(0.27, mDau, [0, 0, 0]), dauB = U.sphere(0.27, mDau.clone(), [0, 0, 0]); gDauA.add(dauA); gDauB.add(dauB);
  function nhan(w) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v) { if (v === cu) return; cu = v; c.clearRect(0, 0, 768, 128); c.fillStyle = '#FFE082'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; return s; }
  var nA = nhan(3.8), nB = nhan(3.8); nA.position.set(XA, 5.3, 0); nB.position.set(XB - 0.4, 5.7, 0); gDH.add(nA); gDH.add(nB);
  tt.add(U.box(13.5, 0.1, 5, can(0x1E262E), [-0.2, 0.35, 0]));
  var nhat = new T.Color(0xFFE0B2), sam = new T.Color(0x6D3A12);
  function duongB(u) { if (u < 0.15) return [XB - 2.1 + u / 0.15 * 2.1, 0.8]; if (u < 0.8) return [XB, 0.8 + (u - 0.15) / 0.65 * 3.95]; return [XB + (u - 0.8) / 0.2 * 2.2, 4.75]; }
  function capNhat(tg) {
    var u = (tg % 20) / 20, nap = Math.min(1, u / 0.1), thao = Math.max(0, (u - 0.88) / 0.12), muc = 2.7 * nap * (1 - 0.45 * Math.min(1, Math.max(0, (u - 0.1) / 0.78))) * (1 - thao);
    dA.scale.y = Math.max(0.02, muc); mA.color.copy(nhat).lerp(sam, Math.min(1, u / 0.88));
    me.forEach(function (s, k) { var a = k * 2.399963 + tg * 0.8, r = 1.85 * Math.sqrt(((k * 0.618) % 1) * 0.95 + 0.04); s.visible = muc > 0.15; s.position.set(XA + Math.cos(a) * r, 0.95 + ((k * 0.754877) % 1) * Math.max(0.05, muc - 0.2), Math.sin(a) * r); });
    dauA.visible = muc > 0.15; dauA.position.set(XA + Math.cos(tg * 1.3) * 1.2, 0.95 + muc * (0.4 + 0.3 * Math.sin(tg * 1.7)), Math.sin(tg * 1.3) * 1.2);
    lt.forEach(function (s, k) { var f = (tg * 0.2 + k / 34) % 1, p = duongB(f); s.position.set(p[0] + Math.sin(k * 2.4) * 0.2, p[1] + Math.cos(k * 2.4) * (p[1] === 0.8 || p[1] === 4.75 ? 0.05 : 0), Math.cos(k * 3.1) * 0.22); s.material.color.copy(nhat).lerp(sam, f * 0.2); });
    var fb = (tg * 0.2) % 1, pb = duongB(fb); dauB.position.set(pb[0], pb[1], 0.35);
    nA.userData.viet('trong máy: ' + Math.floor(Math.min(u, 0.9) * 20)); nB.userData.viet('trong máy: ' + Math.floor(fb * 5));
  }
  capNhat(0);
  return {
    ten: 'Gián đoạn và liên tục', camera: { pos: [0.8, 6.8, 16.0], target: [-0.2, 2.9, 0] }, khoangCachMax: 24,
    boPhan: [
      { so: 1, id: 'me', ten: 'Gián đoạn: từng mẻ', obj: gMe, neo: [XA - 2.1, 3.4, 0.6], tach: [-1.8, 0, 0], chucNang: 'Nạp cả mẻ, giữ đến khi đạt nồng độ rồi tháo.' },
      { so: 2, id: 'lientuc', ten: 'Liên tục', obj: gLT, neo: [XB + 0.9, 3.4, 0.6], tach: [1.8, 0, 0], chucNang: 'Dịch chỉ lưu trong máy thời gian ngắn.' },
      { so: 3, id: 'dau1', ten: 'Một phần dịch trong mẻ', obj: gDauA, neo: [XA + 1.4, 1.2, 1.4], tach: [0, 1.4, 2.2], chucNang: 'Chịu nhiệt suốt cả mẻ.' },
      { so: 4, id: 'dau2', ten: 'Một phần dịch đi liên tục', obj: gDauB, neo: [XB - 0.8, 1.3, 0.6], tach: [0, 0, 2.4], chucNang: 'Ra khỏi máy sớm nên ít chịu nhiệt hơn.' },
      { so: 5, id: 'thoigian', ten: 'Thời gian chịu nhiệt (tương đối)', obj: gDH, neo: [-1.2, 5.6, 0], tach: [0, 1.4, 0], chucNang: 'Kéo dài làm giảm chất lượng.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFE0B2', 'Mới vào'], ['#6D3A12', 'Chịu nhiệt lâu']],
    buoc: [
      { ten: 'Gián đoạn: nạp mẻ, cô đến đạt rồi tháo', pha: [], bp: 'me' },
      { ten: 'Liên tục: dịch đi qua, lưu ngắn', pha: [], bp: 'lientuc' },
      { ten: 'Chịu nhiệt càng lâu chất lượng càng giảm', pha: [], bp: 'thoigian' },
    ],
  };
};
