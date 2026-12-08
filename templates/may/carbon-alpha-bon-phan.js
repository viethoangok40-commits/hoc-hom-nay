/* Mô hình: Cα GIỮ BỐN PHẦN, CHỈ R KHÁC NHAU – bài D017, Cảnh 1.2. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['carbon-alpha-bon-phan'] = function (T, ctx) {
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
  var mTr = can(0xFAFAFA), mO = can(0xE53935), mN = can(0x42A5F5, { emissive: 0x1565C0, emissiveIntensity: 0.3 }), mC = can(0x78909C), mR = can(0x66BB6A, { emissive: 0x2E7D32, emissiveIntensity: 0.3 });
  function nuocPT(g) { var w = nhom(); w.add(U.sphere(0.16, mO, [0, 0, 0])); w.add(U.sphere(0.09, mTr, [0.14, 0.11, 0])); w.add(U.sphere(0.09, mTr, [-0.14, 0.11, 0])); g.add(w); return w; }
  function dau(g, t, p, mau) { var s = chu(g, t, 0.9, mau, p); return s; }
  var gCa = nhom(), gNH = nhom(), gCO = nhom(), gH = nhom(), gR = nhom(), tt = nhom();
  gCa.add(U.sphere(0.5, mC, [0, 3.2, 0]));
  var D = { nh: [-1.6, -0.9, 0.7], co: [1.6, -0.9, 0.7], h: [0, -0.9, -1.7], r: [0, 1.9, 0.2] };
  function nhanh(g, p, mat) { var q = [p[0], 3.2 + p[1], p[2]]; g.add(U.tube([0, 3.2, 0], q, 0.09, mLK)); return q; }
  var q1 = nhanh(gNH, D.nh), q2 = nhanh(gCO, D.co), q3 = nhanh(gH, D.h), q4 = nhanh(gR, D.r);
  gNH.add(U.sphere(0.36, mN, q1)); gNH.add(U.sphere(0.2, mTr, [q1[0] - 0.45, q1[1] + 0.3, q1[2]])); gNH.add(U.sphere(0.2, mTr, [q1[0] - 0.4, q1[1] - 0.3, q1[2]]));
  gCO.add(U.sphere(0.34, mC, q2)); gCO.add(U.sphere(0.3, mO, [q2[0] + 0.7, q2[1] + 0.4, q2[2]])); gCO.add(U.sphere(0.3, mO, [q2[0] + 0.5, q2[1] - 0.6, q2[2]])); gCO.add(U.sphere(0.16, mTr, [q2[0] + 0.95, q2[1] - 0.8, q2[2]]));
  gH.add(U.sphere(0.2, mTr, q3));
  var RR = []; for (k = 0; k < 4; k++) { var r = nhom(); gR.add(r); RR.push(r); }
  RR[0].add(U.sphere(0.2, mTr, q4));
  RR[1].add(U.sphere(0.34, mR, q4)); RR[1].add(U.sphere(0.15, mTr, [q4[0] + 0.3, q4[1] + 0.35, q4[2]])); RR[1].add(U.sphere(0.15, mTr, [q4[0] - 0.3, q4[1] + 0.35, q4[2]])); RR[1].add(U.sphere(0.15, mTr, [q4[0], q4[1] + 0.35, q4[2] + 0.3]));
  RR[2].add(U.sphere(0.34, mR, q4)); RR[2].add(U.tube(q4, [q4[0], q4[1] + 0.7, q4[2]], 0.08, mLK)); RR[2].add(U.sphere(0.3, mO, [q4[0], q4[1] + 0.9, q4[2]])); RR[2].add(U.sphere(0.15, mTr, [q4[0] + 0.3, q4[1] + 1.2, q4[2]]));
  var pr = q4; for (k = 0; k < 4; k++) { var nx = [pr[0] + (k % 2 ? 0.45 : -0.45), pr[1] + 0.55, pr[2]]; RR[3].add(U.tube(pr, nx, 0.08, mLK)); RR[3].add(U.sphere(0.25, mR, nx)); pr = nx; } RR[3].add(U.sphere(0.32, mN, [pr[0], pr[1] + 0.4, pr[2]])); chu(RR[3], '+', 0.7, '#FFFFFF', [pr[0] + 0.5, pr[1] + 0.5, pr[2]]);
  chu(tt, 'nhóm amino –NH₂', 3.0, '#90CAF9', [-3.4, 1.7, 0.8]); chu(tt, 'nhóm carboxyl –COOH', 3.6, '#EF9A9A', [3.5, 1.7, 0.8]); chu(tt, 'hydro H', 1.8, '#FFFFFF', [0, 0.1, -0.8]); var s0 = chu(tt, '', 3.6, '#A5D6A7', [0, 6.1, 0.2]);
  tt.add(U.box(14, 0.08, 4.6, can(0x1E262E), [0, -0.2, 0]));
  function capNhat(tg, e, val) {
    var a = val ? Math.round(val.a) : 1; RR.forEach(function (r, k) { r.visible = k === a; });
    gCa.rotation.y = 0; s0.userData.viet('R: ' + ['H', 'CH₃', 'CH₂OH', 'chuỗi dài, đầu dương'][a]);
  }
  capNhat(0, 0, { a: 1 });
  return {
    ten: 'Carbon alpha và mạch bên R', camera: { pos: [0.8, 5.0, 11.4], target: [0, 3.0, 0] }, khoangCachMax: 26,
    dieuKhien: [{ id: 'a', nhan: 'Amino acid', min: 0, max: 3, buoc: 1, mac: 1, don: '', chu: function (v) { return ['glycine (R = H)', 'alanine (R = CH₃)', 'serine (R = CH₂OH)', 'lysine (R dài, đầu +)'][Math.round(v)]; } }],
    boPhan: [
      { so: 1, id: 'camino', ten: 'Nhóm amino (–NH₂)', obj: gNH, neo: [-2.4, 3.8, 0.8], tach: [-1.6, 0.4, 0], chucNang: 'Phần chung của mọi amino acid.' },
      { so: 2, id: 'ccarboxyl', ten: 'Nhóm carboxyl (–COOH)', obj: gCO, neo: [2.6, 3.8, 0.8], tach: [1.6, 0.4, 0], chucNang: 'Phần chung của mọi amino acid.' },
      { so: 3, id: 'hydro', ten: 'Nguyên tử hydro', obj: gH, neo: [0, 2.0, -1.2], tach: [0, -0.8, -1.6], chucNang: 'Phần chung thứ ba.' },
      { so: 4, id: 'r', ten: 'Mạch bên R', obj: gR, neo: [0, 5.8, 0.4], tach: [0, 1.6, 0], chucNang: 'Phần riêng; chỉ mạch bên R làm các amino acid khác nhau.' },
      { so: 5, id: 'calpha', ten: 'Carbon alpha (Cα)', obj: gCa, neo: [0.6, 3.5, 0.6], tach: [0, 0, 1.2], chucNang: 'Ở giữa mỗi amino acid, giữ bốn phần.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#42A5F5', 'Amino'], ['#E53935', 'Carboxyl'], ['#66BB6A', 'Mạch bên R']],
    buoc: [
      { ten: 'Carbon alpha nằm ở giữa', pha: [], bp: 'calpha' },
      { ten: 'Giữ nhóm amino, nhóm carboxyl và một hydro', pha: [], bp: 'camino' },
      { ten: 'Phần thứ tư là mạch bên R, khác nhau theo từng amino acid', pha: [], bp: 'r' },
    ],
  };
};
