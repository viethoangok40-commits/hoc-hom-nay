/* Mô hình: BA GIAI ĐOẠN THANH TRÙNG – bài CNTP-Ngay12, Cảnh 5.1. Nguồn: slide. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['ba-giai-doan-thanh-trung'] = function (T, ctx) {
  'use strict';
  function vuaChu(c, t, x, y) { var f = c.font, m = /(\d+)px/.exec(f), s = m ? +m[1] : 0, cw = c.canvas.width, W = c.textAlign === 'center' ? 2 * Math.min(x, cw - x) - 20 : (c.textAlign === 'right' || c.textAlign === 'end' ? x - 8 : cw - x - 8); while (s > 36 && c.measureText(t).width > W) { s -= 2; c.font = f.replace(/\d+px/, s + 'px'); } c.fillText(t, x, y, W); c.font = f; }
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mL = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.25 }), mP = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.25 }), mNh = can(0xFFA726, { emissive: 0xE65100, emissiveIntensity: 0.35 }), mLK = can(0xB0BEC5), mSang = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.65 });
  var i, k;
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function nhan(t, w, mau) { var cv = document.createElement('canvas'); cv.width = 768; cv.height = 128; var c = cv.getContext('2d'), tex = new T.CanvasTexture(cv), cu = null; var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false })); s.scale.set(w, w / 6, 1); s.userData.viet = function (v, m2) { if (v + m2 === cu) return; cu = v + m2; c.clearRect(0, 0, 768, 128); c.fillStyle = m2 || mau || '#ECEFF1'; c.font = 'bold 62px Segoe UI, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; vuaChu(c, v, 384, 66); tex.needsUpdate = true; }; s.userData.viet(t); return s; }
  /* một gốc glucose vẽ thành đĩa sáu cạnh */
  function goc(g, p, mat, r) { var t = new T.Mesh(new T.CylinderGeometry(r || 0.27, r || 0.27, 0.16, 6), mat); t.rotation.x = Math.PI / 2; t.position.set(p[0], p[1], p[2]); g.add(t); return t; }
  function lk(g, a, b, mat, r) { var t = U.tube(a, b, r || 0.07, mat || mLK); g.add(t); return t; }
  function chuoi(g, ds, mat, r) { var ra = []; for (var q = 0; q < ds.length; q++) { ra.push(goc(g, ds[q], mat, r)); if (q) lk(g, ds[q - 1], ds[q]); } return ra; }
  /* điểm trên xoắn: 6 gốc mỗi vòng, trục ngang x */
  function xoan(q, x0, y, R, buoc) { var a = q * Math.PI / 3; return [x0 + q * buoc / 6, y + Math.sin(a) * R, Math.cos(a) * R]; }
  var mW = can(0x4FC3F7, { emissive: 0x0277BD, emissiveIntensity: 0.5 }), mDo = can(0xE53935, { emissive: 0xB71C1C, emissiveIntensity: 0.5 }), mTim = can(0xAB47BC, { emissive: 0x6A1B9A, emissiveIntensity: 0.35 }), mNau = can(0xC68E52), mKem = can(0xFFE0B2), mXam = can(0x607D8B);
  var UP = new T.Vector3(0, 1, 0), _v = new T.Vector3();
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  /* chuỗi hạt động: set(fn(q) -> [x,y,z]) đặt lại hạt và các đoạn nối */
  function day(g, n, mat, r) { var d = [], l = [], q; for (q = 0; q < n; q++) { var s = U.sphere(r || 0.13, mat, [0, 0, 0]); g.add(s); d.push(s); } for (q = 1; q < n; q++) { var t = new T.Mesh(new T.CylinderGeometry((r || 0.13) * 0.45, (r || 0.13) * 0.45, 1, 8), mat); g.add(t); l.push(t); } return { d: d, set: function (fn) { var q; for (q = 0; q < n; q++) { var p = fn(q); d[q].position.set(p[0], p[1], p[2]); } for (q = 0; q < l.length; q++) { var a = d[q].position, b = d[q + 1].position; _v.subVectors(b, a); var L = _v.length() || 0.001; l[q].position.copy(a).addScaledVector(_v, 0.5); l[q].scale.set(1, L, 1); l[q].quaternion.setFromUnitVectors(UP, _v.normalize()); } } }; }
  function tron(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
  function nhietKe(g, x, y) { var o = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 3.4, 20, 1, true), mo(0xFFFFFF, 0.22)); o.position.set(x, y + 1.9, 0); g.add(o); var c = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 1, 14), mDo); c.geometry.translate(0, 0.5, 0); c.position.set(x, y + 0.3, 0); g.add(c); g.add(U.sphere(0.32, mDo, [x, y + 0.2, 0])); return function (f) { c.scale.y = 0.2 + 3.0 * f; }; }
  function chu(g, t, w, mau, p) { var s = nhan(t, w, mau); s.position.set(p[0], p[1], p[2]); g.add(s); return s; }
  function nhom() { return new T.Group(); }
  var gRet = nhom(), gNh = nhom(), gAs = nhom(), gHop = nhom(), tt = nhom();
  var rt = new T.Mesh(new T.CylinderGeometry(2.0, 2.0, 7.4, 36), can(0xFF7043, { transparent: true, opacity: 0.28, depthWrite: false, side: T.DoubleSide, emissive: 0xFF5722, emissiveIntensity: 0.0 })); rt.rotation.z = Math.PI / 2; rt.position.set(-2.8, 2.9, 0); gRet.add(rt);
  [-1.2, 1.0].forEach(function (x) { var d = new T.Mesh(new T.CylinderGeometry(2.05, 2.05, 0.2, 36), can(0x607D8B, { metalness: 0.7 })); d.rotation.z = Math.PI / 2; d.position.set(-2.8 + (x < 0 ? -3.7 : 3.7), 2.9, 0); gRet.add(d); });
  var hs = []; [-4.5, -2.8, -1.1].forEach(function (x) { var h = new T.Mesh(new T.CylinderGeometry(0.6, 0.6, 1.1, 24), can(0xB0BEC5, { metalness: 0.85, roughness: 0.3 })); h.position.set(x, 2.9, 0); gHop.add(h); });
  var tam = U.sphere(0.28, can(0xFFEB3B, { emissive: 0xFFEB3B, emissiveIntensity: 0.8 }), [-2.8, 2.9, 0.62]); gHop.add(tam);
  var setR = nhietKe(gNh, 3.4, 0.9), setC = nhietKe(gNh, 5.4, 0.9);
  chu(tt, 'trong thiết bị', 2.3, '#FFAB91', [3.4, 0.6, 0]); chu(tt, 'tâm hộp', 1.8, '#FFF59D', [5.4, 0.6, 0]);
  gAs.add(U.box(0.5, 3.4, 0.5, mo(0xFFFFFF, 0.2), [7.4, 2.4, 0])); var bar = U.box(0.38, 1, 0.38, can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.5 }), [7.4, 0.8, 0]); bar.geometry.translate(0, 0.5, 0); gAs.add(bar); chu(tt, 'áp suất', 1.6, '#90CAF9', [7.4, 0.6, 0]);
  var C = [chu(tt, '', 3.0, '#546E7A', [-4.2, 6.2, 0]), chu(tt, '', 3.0, '#546E7A', [-0.9, 6.2, 0]), chu(tt, '', 3.0, '#546E7A', [2.4, 6.2, 0])], CT = ['A nâng nhiệt', 'B giữ nhiệt', 'C hạ nhiệt'], CM = ['#FFAB91', '#FFF59D', '#81D4FA'];
  var s0 = chu(tt, '', 4.6, '#B0BEC5', [1.6, 5.4, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.5, 0]));
  function capNhat(tg) {
    var u = (tg % 16) / 16, fr = sm(u / 0.2) * (1 - sm((u - 0.68) / 0.2)), fc = sm(u / 0.45) * (1 - sm((u - 0.74) / 0.22)), st = u < 0.28 ? 0 : u < 0.68 ? 1 : 2;
    setR(fr); setC(fc); bar.scale.y = 0.2 + 3.0 * fr; rt.material.emissiveIntensity = 0.7 * fr; tam.material.emissiveIntensity = 0.2 + 1.0 * fc;
    C.forEach(function (c, q) { c.userData.viet(CT[q], q === st ? CM[q] : '#546E7A'); });
    s0.userData.viet(['thiết bị nóng trước', 'giữ ở nhiệt độ thanh trùng', 'giảm nhiệt độ và áp suất'][st]);
  }
  capNhat(0);
  return {
    ten: 'Ba giai đoạn thanh trùng: nâng, giữ, hạ nhiệt', camera: { pos: [1.8, 4.4, 16.2], target: [1.8, 3.0, 0] }, khoangCachMax: 26,
    boPhan: [
      { so: 1, id: 'retort', ten: 'Thiết bị thanh trùng (retort)', obj: gRet, neo: [-2.8, 5.0, 1.4], tach: [-1.6, 0.8, 0], chucNang: 'Gia nhiệt đồ hộp đã ghép mí; nhiệt độ trong thiết bị tăng nhanh rồi nằm ngang trên đồ thị slide 50.' },
      { so: 2, id: 'hop', ten: 'Đồ hộp và tâm hộp', obj: gHop, neo: [-2.8, 2.9, 1.4], tach: [0, -1.0, 1.6], chucNang: 'Nhiệt độ ở tâm hộp tăng chậm hơn nhiệt độ trong thiết bị.' },
      { so: 3, id: 'nhiet', ten: 'Hai nhiệt kế', obj: gNh, neo: [4.4, 3.0, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Cột trái: nhiệt độ trong thiết bị; cột phải: nhiệt độ tâm hộp.' },
      { so: 4, id: 'apsuat', ten: 'Cột áp suất', obj: gAs, neo: [7.4, 2.4, 0.8], tach: [1.6, 0.4, 0], chucNang: 'Giai đoạn 3 giảm nhiệt độ và áp suất trong thiết bị hay làm nguội ở bể làm nguội bên ngoài.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FF7043', 'Nhiệt độ'], ['#42A5F5', 'Áp suất']],
    buoc: [
      { ten: 'Giai đoạn 1: nâng nhiệt độ của đồ hộp lên đến nhiệt độ thanh trùng', pha: [], bp: 'retort' },
      { ten: 'Giai đoạn 2: giữ ở nhiệt độ thanh trùng trong một thời gian nhất định', pha: [], bp: 'nhiet' },
      { ten: 'Giai đoạn 3: giảm nhiệt độ và áp suất trong thiết bị hay làm nguội ở bể ngoài', pha: [], bp: 'apsuat' },
    ],
  };
};
