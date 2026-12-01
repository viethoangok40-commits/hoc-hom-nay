/* Mô hình: LIÊN KẾT HYDRO TRONG NƯỚC LỎNG LIÊN TỤC NỐI RỒI ĐỨT – bài D006, Cảnh 3.2 (thay hoạt hình 2D "lien-ket-hydro").
   NGUỒN BÀI (OpenStax Biology 2e, Hình 2.13; Kuna): H (δ+) của phân tử này hút O (δ−) của phân tử kia; trượt ra xa thì đứt; gặp phân tử khác thì tạo liên kết mới; một phân tử nối được tối đa 4.
   Cách vẽ của album: một phân tử A đứng giữa, B trượt đi, C đến thay; cuối vòng có bốn láng giềng theo bốn hướng gần tứ diện (góc tứ diện là kiến thức nền). Thời gian và độ dài không theo tỷ lệ thật. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['lien-ket-hydro-dong'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.05, roughness: 0.42 }, o || {})); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  var mO = can(0xE53935), mH = can(0xF5F5F5), mCH = can(0xB0BEC5), mLK = can(0xFFEB3B, { emissive: 0xFBC02D, emissiveIntensity: 0.8 });
  var V = function (x, y, z) { return new T.Vector3(x, y, z); };
  var UP = V(0, 1, 0), HOH = 104.5 * Math.PI / 180, DH = 0.78;
  /* Phân tử nước: O ở gốc, hai H theo hai hướng cho trước */
  function nuoc(g, h1, h2) {
    var m = new T.Group(); m.add(U.sphere(0.46, mO, [0, 0, 0]));
    [h1, h2].forEach(function (d) { var p = d.clone().normalize().multiplyScalar(DH); m.add(U.sphere(0.25, mH, [p.x, p.y, p.z])); m.add(U.tube([0, 0, 0], [p.x, p.y, p.z], 0.07, mCH)); });
    g.add(m); return { nhom: m, h: [h1.clone().normalize().multiplyScalar(DH), h2.clone().normalize().multiplyScalar(DH)] };
  }
  /* hướng thứ hai tạo góc 104,5° với hướng thứ nhất, nghiêng về phía "ve" */
  function kia(d, ve) { var a = d.clone().normalize(), p = ve.clone().sub(a.clone().multiplyScalar(ve.dot(a))).normalize(); return a.multiplyScalar(Math.cos(HOH)).add(p.multiplyScalar(Math.sin(HOH))); }
  /* nét đứt giữa hai điểm */
  function netDut(g) { var a = [], i; for (i = 0; i < 7; i++) { var s = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, 1, 8), mLK); g.add(s); a.push(s); } return { set: function (p, q, hien) { var d = q.clone().sub(p), L = d.length(), n = d.clone().normalize(); a.forEach(function (s, i) { s.visible = hien; s.position.copy(p).addScaledVector(d, (i + 0.5) / 7); s.quaternion.setFromUnitVectors(UP, n); s.scale.set(1, L / 7 * 0.55, 1); }); } }; }
  var gA = new T.Group(), gB = new T.Group(), gC = new T.Group(), gLK = new T.Group(), gB4 = new T.Group(), tt = new T.Group();
  var C0 = V(0, 2.8, 0), D = 2.35;
  /* bốn hướng tứ diện quanh A: hai hướng A cho H, hai hướng A nhận */
  var t1 = V(1, 0.15, 0.55).normalize(), t2 = kia(t1, V(-1, 0.4, 0.35)).normalize();
  var giua = t1.clone().add(t2).normalize().negate(), vg = t1.clone().cross(t2).normalize();
  var n1 = giua.clone().multiplyScalar(Math.cos(54.75 * Math.PI / 180)).addScaledVector(vg, Math.sin(54.75 * Math.PI / 180));
  var n2 = giua.clone().multiplyScalar(Math.cos(54.75 * Math.PI / 180)).addScaledVector(vg, -Math.sin(54.75 * Math.PI / 180));
  var A = nuoc(gA, t1, t2); A.nhom.position.copy(C0);
  /* B nhận H thứ nhất của A; C nhận H thứ hai */
  var B = nuoc(gB, t1.clone().add(V(0, 0.9, 0)), t1.clone().add(V(0, -0.6, 0.7)));
  var C = nuoc(gC, t2.clone().add(V(0, 0.9, 0)), t2.clone().add(V(-0.5, -0.6, 0.6)));
  /* hai phân tử cho H vào O của A */
  function cho(n) { var d1 = n.clone().negate(), E = nuoc(gB4, d1, kia(d1, V(0.3, 1, 0.4))); E.nhom.position.copy(C0).addScaledVector(n, D); return E; }
  var E1 = cho(n1), E2 = cho(n2);
  var lAB = netDut(gLK), lAC = netDut(gLK), lE1 = netDut(gLK), lE2 = netDut(gLK);
  tt.add(U.box(11, 0.08, 7, can(0x1E262E), [0, -0.35, 0]));
  function dauH(E, i) { return E.nhom.position.clone().add(E.h[i]); }
  function oGan(pos, huong) { return pos.clone().addScaledVector(huong, -0.5); }
  var pA = V(0, 0, 0);
  function capNhat(tg) {
    var u = (tg % 14) / 14;
    /* B: gắn (0–0,22) → trượt xa (0,22–0,4) → ở xa → quay về ở pha bốn liên kết (0,72–0,82) */
    var xa = sm((u - 0.2) / 0.16) * (1 - sm((u - 0.68) / 0.12));
    B.nhom.position.copy(C0).addScaledVector(t1, D + 1.9 * xa); B.nhom.position.y += 1.0 * xa; B.nhom.position.z += 0.8 * xa;
    var den = sm((u - 0.4) / 0.18);
    C.nhom.position.copy(C0).addScaledVector(t2, D + 1.5 * (1 - den)); C.nhom.position.y += 0.4 * (1 - den); C.nhom.position.z -= 0.8 * (1 - den);
    C.nhom.visible = den > 0.2;
    var bon = sm((u - 0.7) / 0.1);
    gB4.visible = bon > 0.01;
    E1.nhom.position.copy(C0).addScaledVector(n1, D + 2.2 * (1 - bon)); E2.nhom.position.copy(C0).addScaledVector(n2, D + 2.2 * (1 - bon));
    A.nhom.position.copy(C0); A.nhom.position.y += Math.sin(tg * 2.3) * 0.04;
    pA.copy(A.nhom.position);
    lAB.set(pA.clone().add(A.h[0]).addScaledVector(t1, 0.28), oGan(B.nhom.position, t1), xa < 0.28);
    lAC.set(pA.clone().add(A.h[1]).addScaledVector(t2, 0.28), oGan(C.nhom.position, t2), den > 0.82);
    lE1.set(dauH(E1, 0).addScaledVector(n1, -0.27), pA.clone().addScaledVector(n1, 0.5), bon > 0.85);
    lE2.set(dauH(E2, 0).addScaledVector(n2, -0.27), pA.clone().addScaledVector(n2, 0.5), bon > 0.85);
  }
  capNhat(0);
  return {
    ten: 'Liên kết hydro: nối rồi đứt', camera: { pos: [1.2, 5.0, 12.4], target: [0.2, 2.7, 0] }, khoangCachMax: 19,
    boPhan: [
      { so: 1, id: 'pta', ten: 'Phân tử nước đang xét', obj: gA, neo: [0, 3.35, 0.4], tach: [0, 0, 1.4], chucNang: 'O mang δ−, hai H mang δ+.' },
      { so: 2, id: 'ptb', ten: 'Láng giềng trượt đi', obj: gB, neo: [2.5, 3.6, 1.0], tach: [1.5, 0, 0], chucNang: 'Trượt ra xa thì liên kết hydro đứt.' },
      { so: 3, id: 'ptc', ten: 'Láng giềng mới', obj: gC, neo: [-2.6, 3.5, 0.6], tach: [-1.5, 0, 0], chucNang: 'Gặp phân tử khác thì tạo liên kết hydro mới.' },
      { so: 4, id: 'lk', ten: 'Liên kết hydro (nét đứt)', obj: gLK, neo: [1.1, 2.9, 0.7], tach: [0, 0.9, 0], chucNang: 'H (δ+) của phân tử này hút O (δ−) của phân tử kia.' },
      { so: 5, id: 'bonlk', ten: 'Đủ bốn liên kết', obj: gB4, neo: [0.2, 0.7, 1.2], tach: [0, -1.0, 0], chucNang: 'Một phân tử nối được với tối đa 4 phân tử khác.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#E53935', 'Oxy (δ−)'], ['#FFEB3B', 'Liên kết hydro']],
    buoc: [
      { ten: 'Hai phân tử nối bằng liên kết hydro', pha: [], bp: 'lk' },
      { ten: 'Phân tử trượt ra xa nên liên kết đứt', pha: [], bp: 'ptb' },
      { ten: 'Gặp phân tử khác thì tạo liên kết mới', pha: [], bp: 'ptc' },
      { ten: 'Một phân tử nối được tối đa 4 phân tử khác', pha: [], bp: 'bonlk' },
    ],
  };
};
