/* Mô hình: BÁNH XE PDCA LĂN LÊN DỐC, MỖI BẬC ĐƯỢC CHÊM GIỮ – bài CNTP-Ngay02, Cảnh 1.3 (thay hoạt hình 2D "q2-pdca-bac-thang").
   NGUỒN BÀI (slide của cô): xuất phát từ hiện trạng; mỗi vòng PDCA xong thì kết quả được tiêu chuẩn hóa và giữ lại; vòng kế tiếp nâng lên bậc cao hơn: hiện trạng → chuẩn quốc gia → chuẩn quốc tế.
   Liên hệ của album trong bài: tiêu chuẩn hóa ở bước A giữ mức mới để vòng sau không tụt xuống (vẽ thành cái chêm sau bánh xe).
   Giới hạn như bài: định tính, không trục thời gian hay đơn vị chất lượng; ba mức là của slide cô. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['pdca-leo-doc'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var gB1 = new T.Group(), gXe = new T.Group(), gB2 = new T.Group(), gB3 = new T.Group(), gChem = new T.Group(), tt = new T.Group(), i, k;
  function nhan(chu, w, mau) { var cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; var c = cv.getContext('2d'); c.fillStyle = mau || '#ECEFF1'; c.font = 'bold 66px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, chu, 512, 66); var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false })); s.scale.set(w, w / 8, 1); return s; }
  var BAC = [{ x0: -6.2, x1: -2.6, y: 0.8, g: gB1, mau: 0x546E7A, chu: 'Hiện trạng' }, { x0: -1.2, x1: 2.0, y: 2.1, g: gB2, mau: 0x00897B, chu: 'Chuẩn quốc gia' }, { x0: 3.4, x1: 6.4, y: 3.4, g: gB3, mau: 0x43A047, chu: 'Chuẩn quốc tế' }];
  BAC.forEach(function (b) { var w = b.x1 - b.x0; b.g.add(U.box(w, b.y - 0.1, 2.4, can(b.mau), [(b.x0 + b.x1) / 2, (b.y - 0.1) / 2 + 0.1, 0])); var s = nhan(b.chu, 3.6); s.position.set((b.x0 + b.x1) / 2, 0.55, 1.35); b.g.add(s); });
  /* hai đoạn dốc */
  function doc(a, b, g) { var dx = b.x0 - a.x1, dy = b.y - a.y, L = Math.hypot(dx, dy), m = U.box(L, 0.16, 2.4, can(0xB0BEC5, { metalness: 0.6 }), [(a.x1 + b.x0) / 2, (a.y + b.y) / 2 - 0.08, 0]); m.rotation.z = Math.atan2(dy, dx); g.add(m); }
  doc(BAC[0], BAC[1], gB2); doc(BAC[1], BAC[2], gB3);
  /* bánh xe bốn phần P D C A */
  var R = 1.05, xe = new T.Group(), quay = new T.Group(); gXe.add(xe); xe.add(quay);
  var MAU = [0x1E88E5, 0xFDD835, 0xFB8C00, 0x8E24AA], CHU = ['P', 'D', 'C', 'A'], phan = [], chuS = [];
  for (k = 0; k < 4; k++) {
    var m = can(MAU[k], { emissive: MAU[k], emissiveIntensity: 0.15, side: T.DoubleSide });
    var s = new T.Mesh(new T.CylinderGeometry(R, R, 0.62, 28, 1, false, k * Math.PI / 2, Math.PI / 2 - 0.05), m); s.rotation.x = Math.PI / 2; quay.add(s); phan.push(m);
  }
  quay.add(new T.Mesh(new T.TorusGeometry(R, 0.07, 10, 60), can(0xECEFF1, { metalness: 0.7 })));
  for (k = 0; k < 4; k++) { var c = nhan(CHU[k], 4.0, '#FFFFFF'); xe.add(c); chuS.push(c); }
  /* chêm giữ ở mép mỗi bậc đã đạt */
  var chem = [BAC[1], BAC[2]].map(function (b) { var h = new T.Shape(); h.moveTo(0, 0); h.lineTo(0.75, 0); h.lineTo(0.75, 0.55); h.lineTo(0, 0); var e = new T.ExtrudeGeometry(h, { depth: 2.0, bevelEnabled: false }); var m = new T.Mesh(e, can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.4 })); m.position.set(b.x0 - 0.05, b.y, -1.0); gChem.add(m); return m; });
  tt.add(U.box(14.5, 0.1, 4, can(0x1E262E), [0.1, 0.03, 0]));
  /* đường tâm bánh: bậc 1 → dốc → bậc 2 → dốc → bậc 3 */
  var P = [[-4.6, 0.8], [-2.75, 0.8], [-1.05, 2.1], [0.4, 2.1], [1.85, 2.1], [3.55, 3.4], [5.0, 3.4]];
  var dai = [0]; for (i = 1; i < P.length; i++) dai.push(dai[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  function taiS(s) { for (i = 1; i < P.length; i++) if (s <= dai[i] || i === P.length - 1) { var f = Math.max(0, Math.min(1, (s - dai[i - 1]) / (dai[i] - dai[i - 1]))); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; } return P[0]; }
  function capNhat(tg) {
    var u = (tg % 22) / 22;
    var s = dai[3] * sm((u - 0.2) / 0.28) + (dai[6] - dai[3]) * sm((u - 0.62) / 0.28);
    var p = taiS(s), y = p[1] + R + 0.07;
    xe.position.set(p[0], y, 0);
    /* khi đứng yên trên bậc: bốn pha lần lượt sáng; khi leo: bánh lăn */
    var dung = (u < 0.2) || (u > 0.48 && u < 0.62) || u > 0.9, pha = dung ? Math.floor(((tg * 1.3) % 4)) : -1;
    quay.rotation.z = -s / R;
    for (k = 0; k < 4; k++) {
      phan[k].emissiveIntensity = pha === k ? 0.85 : 0.12;
      var a = quay.rotation.z + k * Math.PI / 2 + Math.PI / 4;
      chuS[k].position.set(Math.sin(a) * R * 0.58, -Math.cos(a) * R * 0.58, 0.55);
    }
    chem[0].visible = u > 0.48; chem[1].visible = u > 0.9;
  }
  capNhat(0);
  return {
    ten: 'PDCA: leo bậc và giữ bậc', camera: { pos: [0.8, 6.4, 17.0], target: [0.2, 2.6, 0] }, khoangCachMax: 25,
    boPhan: [
      { so: 1, id: 'hientrang', ten: 'Hiện trạng', obj: gB1, neo: [-5.6, 1.0, 1.2], tach: [-1.4, 0, 0], chucNang: 'Điểm xuất phát của tổ chức.' },
      { so: 2, id: 'banhxe', ten: 'Vòng P–D–C–A', obj: gXe, neo: [-4.6, 3.2, 0.5], tach: [0, 1.6, 0], chucNang: 'Lập kế hoạch, thực hiện, kiểm tra, xử lý.' },
      { so: 3, id: 'quocgia', ten: 'Bậc chuẩn quốc gia', obj: gB2, neo: [1.2, 2.2, 1.2], tach: [0, -0.3, 1.8], chucNang: 'Mức mới sau một vòng cải tiến.' },
      { so: 4, id: 'quocte', ten: 'Bậc chuẩn quốc tế', obj: gB3, neo: [5.8, 3.5, 1.2], tach: [1.6, 0, 0], chucNang: 'Vòng PDCA lặp lại nâng lên bậc cao hơn.' },
      { so: 5, id: 'chem', ten: 'Tiêu chuẩn hóa giữ mức mới', obj: gChem, neo: [-0.9, 2.75, 1.1], tach: [0, 1.4, 1.2], chucNang: 'Giữ lại kết quả để vòng sau không tụt xuống.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#1E88E5', 'P: kế hoạch'], ['#E53935', 'Chêm: tiêu chuẩn hóa']],
    buoc: [
      { ten: 'Xuất phát từ hiện trạng', pha: [], bp: 'hientrang' },
      { ten: 'Một vòng PDCA: lập kế hoạch, thực hiện, kiểm tra, xử lý', pha: [], bp: 'banhxe' },
      { ten: 'Kết quả được tiêu chuẩn hóa và giữ ở bậc chuẩn quốc gia', pha: [], bp: 'chem' },
      { ten: 'Vòng PDCA lặp lại nâng lên chuẩn quốc tế', pha: [], bp: 'quocte' },
    ],
  };
};
