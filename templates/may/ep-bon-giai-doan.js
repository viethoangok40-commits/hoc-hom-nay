/* Mô hình: ÉP BỐN GIAI ĐOẠN – bài CNTP-Ngay03, Cảnh 3.1 (thay hoạt hình q3-ep-bon-giai-doan).
   NGUỒN BÀI (khẳng định của bài, slide 12): tăng nhẹ áp suất để dịch tiếp tục tự chảy; khi dịch tự chảy gần hết thì tăng dần; sắp hết dịch thì tăng cao nhất 150–200 at để ép nốt;
   sau đó hạ về áp suất khí quyển để phục hồi độ xốp của khối nguyên liệu rồi lại tăng dần.
   Cách vẽ của album (không phải số đo): lồng ép trụ có khe, pittông ép từ trên; khối nguyên liệu là các miếng có khe hở (độ xốp) co lại khi ép và nở một phần khi hạ áp; giọt dịch chảy qua khe xuống khay;
   cột áp suất có vạch 150–200 at, thời gian và độ dốc từng giai đoạn là minh họa. Không biểu diễn tốc độ tăng áp. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ep-bon-giai-doan'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mKim = can(0xB0BEC5, { metalness: 0.7, roughness: 0.3 }), mSon = can(0x546E7A, { metalness: 0.5 }), mDich = can(0xFFB300, { emissive: 0xE65100, emissiveIntensity: 0.35 });
  var R = 1.45, Y0 = 1.25, H = 2.5, i, k;
  var pit = new T.Group(), khoi = new T.Group(), long = new T.Group(), dich = new T.Group(), apG = new T.Group(), tt = new T.Group();
  // lồng ép: các thanh đứng có khe + hai vành
  for (i = 0; i < 28; i++) { var a = i * Math.PI * 2 / 28; if (Math.sin(a) > 0.72) continue; long.add(U.tube([Math.cos(a) * (R + 0.05), Y0 - 0.05, Math.sin(a) * (R + 0.05)], [Math.cos(a) * (R + 0.05), Y0 + H + 0.15, Math.sin(a) * (R + 0.05)], 0.045, mKim)); }
  [Y0 - 0.05, Y0 + H * 0.5, Y0 + H + 0.15].forEach(function (y) { var v = new T.Mesh(new T.TorusGeometry(R + 0.06, 0.07, 8, 56), mSon); v.rotation.x = Math.PI / 2; v.position.y = y; long.add(v); });
  var day = new T.Mesh(new T.CylinderGeometry(R + 0.12, R + 0.12, 0.2, 48), mSon); day.position.y = Y0 - 0.16; long.add(day);
  // khối nguyên liệu: các miếng thịt quả có khe hở
  var mieng = [], MAU = [0xD9A05B, 0xC98B47, 0xE0B06A];
  for (k = 0; k < 150; k++) { var r = (R - 0.22) * Math.sqrt((k * 0.618034) % 1), b = k * 2.399963, f = (k * 0.754877) % 1; var s = U.sphere(0.19 + 0.05 * ((k * 0.31) % 1), can(MAU[k % 3]), [0, 0, 0]); khoi.add(s); mieng.push({ m: s, x: Math.cos(b) * r, z: Math.sin(b) * r, f: f }); }
  // pittông + cần
  var dau = new T.Mesh(new T.CylinderGeometry(R - 0.03, R - 0.03, 0.28, 48), mKim); pit.add(dau);
  var canP = new T.Mesh(new T.CylinderGeometry(0.26, 0.26, 1.9, 24), mSon); canP.position.y = 1.05; pit.add(canP);
  var xa = new T.Mesh(new T.BoxGeometry(1.3, 0.3, 0.6), mSon); xa.position.y = 2.1; pit.add(xa);
  // khay hứng và giọt dịch
  var khay = new T.Mesh(new T.CylinderGeometry(R + 0.65, R + 0.5, 0.35, 48, 1, true), mo(0xCFD8DC, 0.35)); khay.position.y = 0.55; tt.add(khay);
  var dayKhay = new T.Mesh(new T.CylinderGeometry(R + 0.5, R + 0.5, 0.06, 48), mSon); dayKhay.position.y = 0.36; tt.add(dayKhay);
  var muc = new T.Mesh(new T.CylinderGeometry(R + 0.5, R + 0.48, 1, 48), mo(0xFFB300, 0.55)); muc.geometry.translate(0, 0.5, 0); muc.position.y = 0.39; dich.add(muc);
  var giot = []; for (k = 0; k < 36; k++) { var g = U.sphere(0.075, mDich, [0, 0, 0]); dich.add(g); giot.push(g); }
  // cột áp suất bên phải, vạch cao nhất 150–200 at và vạch khí quyển
  var ong = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 3.4, 24), mo(0xFFFFFF, 0.16)); ong.position.set(3.15, 2.2, 0); apG.add(ong);
  var cot = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 3.4, 24), can(0xFF7043, { emissive: 0xD84315, emissiveIntensity: 0.55 })); cot.geometry.translate(0, 1.7, 0); cot.position.set(3.15, 0.5, 0); apG.add(cot);
  var daiMax = new T.Mesh(new T.CylinderGeometry(0.31, 0.31, 0.5, 28, 1, true), mo(0xFFEB3B, 0.45)); daiMax.position.set(3.15, 0.5 + 3.4 * 0.89, 0); apG.add(daiMax);
  var vk = new T.Mesh(new T.TorusGeometry(0.31, 0.035, 8, 28), can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.7 })); vk.rotation.x = Math.PI / 2; vk.position.set(3.15, 0.62, 0); apG.add(vk);
  var den = []; for (i = 0; i < 4; i++) { var d = U.sphere(0.13, can(0x90CAF9, { emissive: 0x1565C0, emissiveIntensity: 0.1 }), [-3.3, 3.5 - i * 0.55, 0]); d.material = d.material.clone(); apG.add(d); den.push(d); }
  tt.add(U.box(10, 0.1, 4.4, can(0x1E262E), [0, 0.2, 0]));
  var CK = 20;                                                       // một mẻ: 4 giai đoạn + tăng lại
  function trangThai(t) {
    // [giai đoạn 0..3, áp suất 0..1, độ nén 0..1, dịch đã ra 0..1, tốc độ chảy]
    if (t < 4) { var u = sm(t / 1.5); return [0, 0.04 + 0.2 * u, 0.22 * sm(t / 4), 0.28 * (t / 4), 0.55]; }
    if (t < 9) { var v = (t - 4) / 5; return [1, 0.24 + 0.36 * v, 0.22 + 0.34 * v, 0.28 + 0.36 * v, 0.85]; }
    if (t < 13) { var w = sm((t - 9) / 1.6); return [2, 0.6 + 0.31 * w, 0.56 + 0.32 * w, 0.64 + 0.24 * sm((t - 9) / 4), 0.75 - 0.5 * sm((t - 9) / 4)]; }
    if (t < 16) { var x = sm((t - 13) / 1.2); return [3, 0.91 - 0.88 * x, 0.88 - 0.3 * x, 0.88, 0]; }
    var y = (t - 16) / 4; return [3, 0.03 + 0.75 * sm(y), 0.58 + 0.36 * sm(y), 0.88 + 0.1 * y, 0.4 * (1 - y)];
  }
  var st = { t: null, q: 0 };
  function capNhat(tg) {
    var t = tg % CK, s = trangThai(t), gd = s[0], p = s[1], nen = s[2], ra = s[3], toc = s[4];
    var dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg; st.q += dt * toc;
    var cao = H * (1 - 0.48 * nen);
    mieng.forEach(function (o) { o.m.position.set(o.x * (1 + 0.04 * nen), Y0 + 0.14 + o.f * (cao - 0.28), o.z * (1 + 0.04 * nen)); o.m.scale.set(1 + 0.2 * nen, 1 - 0.45 * nen, 1 + 0.2 * nen); });
    pit.position.y = Y0 + cao + 0.12 + (gd === 3 && t < 16 ? 0.28 * sm((t - 13) / 1.2) : 0);
    for (k = 0; k < 36; k++) {
      var u = ((st.q * 0.9 + k / 36) % 1 + 1) % 1, a = k * 2.399963, hien = toc > 0.03 && (k / 36) < toc;
      var rr = R + 0.12 + 0.28 * Math.min(1, u * 2.2); giot[k].visible = hien;
      giot[k].position.set(Math.cos(a) * rr, Y0 + 0.25 + ((k * 0.569) % 1) * cao * 0.7 * (1 - sm(u * 1.4)) - sm((u - 0.45) / 0.55) * 0.85, Math.sin(a) * rr);
    }
    muc.scale.y = Math.max(0.001, 0.3 * ra);
    cot.scale.y = Math.max(0.02, p);
    den.forEach(function (d, j) { d.material.emissiveIntensity = j === gd ? 1.2 : 0.08; d.scale.setScalar(j === gd ? 1.35 : 1); });
  }
  capNhat(0);
  return {
    ten: 'Ép bốn giai đoạn', camera: { pos: [1.3, 5.2, 14.4], target: [0, 2.75, 0] }, khoangCachMax: 21,
    boPhan: [
      { so: 1, id: 'pittong', ten: 'Pittông ép', obj: pit, neo: [-1.6, 4.6, 0], tach: [0, 1.4, 0], chucNang: 'Tạo áp suất lên khối nguyên liệu; mức áp thay đổi theo từng giai đoạn.' },
      { so: 2, id: 'khoi', ten: 'Khối nguyên liệu', obj: khoi, neo: [-1.7, 2.2, 0.9], tach: [-1.6, 0, 1.0], chucNang: 'Bị nén thì dịch thoát ra; hạ áp để phục hồi độ xốp rồi lại tăng dần.' },
      { so: 3, id: 'long', ten: 'Lồng ép có khe', obj: long, neo: [1.7, 3.3, 0.4], tach: [1.5, 0, 0], chucNang: 'Giữ khối nguyên liệu, cho dịch chảy qua khe.' },
      { so: 4, id: 'dich', ten: 'Dịch ép', obj: dich, neo: [1.9, 0.75, 1.0], tach: [0, -0.1, 1.7], chucNang: 'Dịch chảy ra và được hứng phía dưới.' },
      { so: 5, id: 'ap', ten: 'Mức áp suất (150–200 at cao nhất)', obj: apG, neo: [3.2, 4.2, 0], tach: [1.5, 0, 0], chucNang: 'Dải vàng: cao nhất 150–200 at; vòng xanh: áp suất khí quyển. Bốn đèn bên trái là bốn giai đoạn.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFB300', 'Dịch ép'], ['#FF7043', 'Mức áp suất']],
    buoc: [
      { ten: 'Giai đoạn 1: tăng nhẹ áp suất để dịch tiếp tục tự chảy', pha: [], bp: 'pittong' },
      { ten: 'Giai đoạn 2: dịch tự chảy gần hết nên tăng dần áp suất', pha: [], bp: 'khoi' },
      { ten: 'Giai đoạn 3: tăng cao nhất 150–200 at để ép nốt', pha: [], bp: 'ap' },
      { ten: 'Giai đoạn 4: hạ về áp suất khí quyển để phục hồi độ xốp', pha: [], bp: 'khoi' },
    ],
  };
};
