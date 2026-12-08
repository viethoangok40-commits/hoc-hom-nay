/* Mô hình: GIỚI HẠN TỚI HẠN – bài CNTP-Ngay13, Cảnh 3.1. Nguồn: Codex 19.8. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['gioi-han-toi-han-3d'] = function (T, ctx) {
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
  var gDong = nhom(), gGH = nhom(), gBC = nhom(), gSP = nhom(), tt = nhom(), PS = [];
  function ang(v) { return 5 * Math.PI / 4 - v / 10 * 1.5 * Math.PI; }
  var dia = new T.Mesh(new T.CylinderGeometry(2.3, 2.3, 0.3, 40), can(0xECEFF1)); dia.rotation.x = Math.PI / 2; dia.position.set(-3.6, 3.6, 0); gDong.add(dia);
  var zr = new T.Mesh(new T.TorusGeometry(1.8, 0.14, 8, 36, 0.9 * Math.PI), can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.4 })); zr.position.set(-3.6, 3.6, 0.2); zr.rotation.z = 0.35 * Math.PI; gDong.add(zr);
  var zg = new T.Mesh(new T.TorusGeometry(1.8, 0.14, 8, 36, 0.6 * Math.PI), can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.4 })); zg.position.set(-3.6, 3.6, 0.2); zg.rotation.z = -Math.PI / 4; gDong.add(zg);
  var kim = U.box(1.6, 0.1, 0.1, can(0x263238), [0, 0, 0]); kim.geometry.translate(0.8, 0, 0); var kg = nhom(); kg.position.set(-3.6, 3.6, 0.35); kg.add(kim); kg.add(U.sphere(0.16, can(0x263238), [0, 0, 0])); gDong.add(kg);
  var vgh = U.box(0.1, 0.9, 0.12, can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.9 }), [0, 0, 0]); vgh.geometry.translate(0, 1.5, 0); vgh.position.set(-3.6, 3.6, 0.3); vgh.rotation.z = ang(6) - Math.PI / 2; gGH.add(vgh); chu(tt, 'giới hạn tới hạn', 2.8, '#FFEE58', [-0.4, 5.9, 0]);
  gBC.add(U.box(9, 0.25, 2.0, can(0x546E7A), [3.2, 0.5, 0])); for (k = 0; k < 4; k++) { var p = U.box(1.1, 0.9, 1.1, can(0x66BB6A), [0, 1.1, 0]); gSP.add(p); PS.push(p); }
  var s0 = chu(tt, '', 4.6, '#FFE082', [1.6, 4.8, 0]), s1 = chu(tt, '', 5.0, '#A5D6A7', [1.6, 4.2, 0]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, 0.3, 0]));
  function capNhat(tg, e, val) {
    var v = val ? val.v : 7, ok = v >= 6; kg.rotation.z = ang(v);
    PS.forEach(function (p, q) { p.position.x = -0.3 + ((tg * 0.7 + q * 2.2) % 8.8); p.material.color.setHex(ok ? 0x66BB6A : 0xEF5350); p.material.emissive.setHex(ok ? 0x000000 : 0xB71C1C); p.material.emissiveIntensity = ok ? 0 : 0.5; });
    s0.userData.viet(ok ? 'trong giới hạn' : 'vượt giới hạn', ok ? '#A5D6A7' : '#EF9A9A'); s1.userData.viet(ok ? 'đo hoặc quan sát được' : 'có thể đã làm ra thực phẩm không an toàn', ok ? '#A5D6A7' : '#EF9A9A');
  }
  capNhat(0, 0, { v: 7 });
  return {
    ten: 'Giới hạn tới hạn: vượt là có thể không an toàn', camera: { pos: [0.8, 4.6, 14.6], target: [1.0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'v', nhan: 'Giá trị đo', min: 0, max: 10, buoc: 0.5, mac: 7, don: '', chu: function (v) { return v >= 6 ? 'trong giới hạn' : 'vượt giới hạn'; } }],
    boPhan: [
      { so: 1, id: 'dongho', ten: 'Đồng hồ đo', obj: gDong, neo: [-3.6, 3.6, 1.0], tach: [-1.6, 0.8, 0], chucNang: 'Giới hạn tới hạn phải đo được hoặc quan sát được: nhiệt độ, thời gian, độ ẩm, pH, aw, clo hữu hiệu, thời gian tiếp xúc, tốc độ băng tải, độ nhớt, độ dẫn điện, lưu lượng.' },
      { so: 2, id: 'vach', ten: 'Vạch giới hạn tới hạn', obj: gGH, neo: [-3.6, 5.2, 0.8], tach: [0, 1.0, 1.6], chucNang: 'Ranh giới giữa chấp nhận và không chấp nhận, không phải mức cố gắng đạt; phải được xác nhận giá trị cho từng CCP.' },
      { so: 3, id: 'sanpham', ten: 'Sản phẩm trên băng chuyền', obj: gSP, neo: [3.0, 1.9, 0.8], tach: [1.6, 0.8, 0], chucNang: 'Sai lệch so với giới hạn tới hạn cho thấy có khả năng đã sản xuất ra thực phẩm không an toàn.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#66BB6A', 'Trong giới hạn'], ['#EF5350', 'Vượt giới hạn']],
    buoc: [
      { ten: 'Giới hạn tới hạn là tiêu chí đo hoặc quan sát được gắn với biện pháp kiểm soát tại CCP', pha: [], bp: 'dongho' },
      { ten: 'Vạch giới hạn là ranh giới chấp nhận hay không', pha: [], bp: 'vach' },
      { ten: 'Vượt giới hạn nghĩa là có khả năng đã làm ra thực phẩm không an toàn', pha: [], bp: 'sanpham' },
    ],
  };
};
