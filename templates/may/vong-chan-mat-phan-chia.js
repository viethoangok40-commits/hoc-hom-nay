/* Mô hình: VÒNG CHẶN VÀ MẶT PHÂN CHIA LỎNG–LỎNG – bài CNTP-Ngay01, Cảnh 1.2.
   NGUỒN BÀI (khẳng định của bài, LVVM 2011 tr.80–83): trong ly tâm lỏng–lỏng, chất lỏng nặng ra sát thành, chất lỏng nhẹ ở gần tâm; giữa hai lớp là mặt phân chia pha; để phân định mặt phân chia,
   thiết bị có vòng chặn (ring dam) hay dĩa trọng lực (gravity disc).
   KIẾN THỨC NỀN (đã tra; tài liệu máy ly tâm đĩa Alfa Laval, hướng dẫn gravity disc): hai pha lỏng tràn ra ở phía gần trục qua hai cửa riêng; đổi kích thước vòng/đĩa của cửa pha nặng làm mặt phân chia
   dịch ra hoặc vào: mép tràn pha nặng càng xa trục thì mặt phân chia càng xa trục.
   Cách vẽ của album (không phải số đo): bát ly tâm cắt bỏ một phần để nhìn vào trong; không vẽ chồng đĩa; vị trí mặt phân chia theo thanh trượt là định tính. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['vong-chan-mat-phan-chia'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.1, roughness: 0.5 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.5, roughness: 0.35, side: T.DoubleSide, transparent: true, opacity: 0.55, depthWrite: false }), mNang = can(0x1E88E5, { emissive: 0x0D47A1, emissiveIntensity: 0.35 }), mNhe = can(0xFFCA28, { emissive: 0xFF8F00, emissiveIntensity: 0.35 }), mVong = can(0xEF5350, { emissive: 0xB71C1C, emissiveIntensity: 0.5, side: T.DoubleSide });
  var R = 3.0, Y = 0.9, H = 2.6, A0 = Math.PI * 0.3, AL = Math.PI * 1.4, i, k;
  var bat = new T.Group(), nang = new T.Group(), nhe = new T.Group(), mat = new T.Group(), vong = new T.Group(), tt = new T.Group();
  function vo(r, h, y, mt) { var m = new T.Mesh(new T.CylinderGeometry(r, r, h, 72, 1, true, A0, AL), mt); m.position.y = y; return m; }
  function vanh(r1, r2, y, mt) { var m = new T.Mesh(new T.RingGeometry(r1, r2, 72, 1, A0 - Math.PI / 2, AL), mt); m.rotation.x = -Math.PI / 2; m.position.y = y; return m; }
  bat.add(vo(R, H, Y + H / 2, mKim)); var day = new T.Mesh(new T.CylinderGeometry(R, R, 0.16, 72), can(0x455A64, { metalness: 0.55 })); day.position.y = Y - 0.08; bat.add(day);
  [Y + 0.05, Y + H].forEach(function (y) { var v = new T.Mesh(new T.TorusGeometry(R, 0.07, 8, 96, AL), can(0xCFD8DC, { metalness: 0.7 })); v.rotation.x = -Math.PI / 2; v.rotation.z = A0 - Math.PI / 2; v.position.y = y; bat.add(v); });
  // ống nạp ở tâm
  tt.add(U.tube([0, Y + 0.25, 0], [0, Y + H + 1.2, 0], 0.17, can(0xCFD8DC, { metalness: 0.6 })));
  tt.add(U.box(8.5, 0.08, 7, can(0x1E262E), [0, 0.45, 0]));
  // khối pha nặng (vành ngoài) và pha nhẹ (vành trong), dựng lại theo bán kính mặt phân chia
  var lopN = [], lopL = [];
  function khoi(grp, mt, arr) { for (var j = 0; j < 2; j++) { var m = vo(1, H - 0.35, Y + (H - 0.35) / 2 + 0.02, mt); grp.add(m); arr.push(m); var n = vanh(0.5, 1, Y + H - 0.32, mt); grp.add(n); arr.push(n); } }
  khoi(nang, mo(0x1E88E5, 0.3), lopN); khoi(nhe, mo(0xFFCA28, 0.36), lopL);
  var mi = vo(1, H - 0.25, Y + (H - 0.25) / 2 + 0.02, mo(0xFFFFFF, 0.28)); mat.add(mi);
  var vi = new T.Mesh(new T.TorusGeometry(1, 0.045, 8, 96, AL), can(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.8 })); vi.rotation.x = -Math.PI / 2; vi.rotation.z = A0 - Math.PI / 2; vi.position.y = Y + H - 0.2; mat.add(vi);
  // vòng chặn (mép tràn pha nặng) và cửa pha nhẹ
  var ring = vanh(1, 1.22, Y + H + 0.16, mVong); vong.add(ring);
  var cuaNhe = new T.Mesh(new T.TorusGeometry(0.62, 0.07, 8, 48), can(0xFFE082, { emissive: 0xFFB300, emissiveIntensity: 0.4 })); cuaNhe.rotation.x = Math.PI / 2; cuaNhe.position.y = Y + H + 0.16; tt.add(cuaNhe);
  var dN = [], dL = [];
  for (k = 0; k < 46; k++) { var a = U.sphere(0.1, mNang, [0, 0, 0]); nang.add(a); dN.push(a); var b = U.sphere(0.1, mNhe, [0, 0, 0]); nhe.add(b); dL.push(b); }
  var raN = [], raL = [];
  for (k = 0; k < 14; k++) { var c = U.sphere(0.09, mNang, [0, 0, 0]); nang.add(c); raN.push(c); var d = U.sphere(0.09, mNhe, [0, 0, 0]); nhe.add(d); raL.push(d); }
  var st = { ri: 1.9 };
  function banKinh(r) { return A0 + ((r % 1) * AL); }
  function capNhat(tg, e, val) {
    var v = val ? val.vc : 50, dich = 1.45 + 1.1 * (v / 100); st.ri += (dich - st.ri) * 0.08; var ri = st.ri, rv = 0.78 + 0.62 * (v / 100);
    [[lopN, R - 0.06, ri + 0.03], [lopL, ri - 0.03, 0.55]].forEach(function (p) {
      var arr = p[0], ng = p[1], tr = p[2];
      arr[0].scale.set(ng, 1, ng); arr[2].scale.set(tr, 1, tr);
      [arr[1], arr[3]].forEach(function (m) { if (m.userData.r !== Math.round(ri * 100)) { m.geometry.dispose(); m.geometry = new T.RingGeometry(tr, ng, 72, 1, A0 - Math.PI / 2, AL); m.userData.r = Math.round(ri * 100); } });
    });
    mi.scale.set(ri, 1, ri); vi.scale.set(ri, ri, 1);
    if (ring.userData.r !== Math.round(rv * 100)) { ring.geometry.dispose(); ring.geometry = new T.RingGeometry(rv, rv + 0.22, 72, 1, A0 - Math.PI / 2, AL); ring.userData.r = Math.round(rv * 100); }
    for (k = 0; k < 46; k++) {
      var an = banKinh(k * 0.618034) + Math.sin(tg * 0.9 + k) * 0.04, h = Y + 0.2 + ((k * 0.754877) % 1) * (H - 0.75);
      var rn = ri + 0.18 + (R - ri - 0.34) * ((k * 0.569) % 1), rl = 0.62 + (ri - 0.8) * ((k * 0.431) % 1);
      dN[k].position.set(Math.sin(an) * rn, h, Math.cos(an) * rn); dL[k].position.set(Math.sin(an) * rl, h + 0.06, Math.cos(an) * rl);
    }
    for (k = 0; k < 14; k++) {
      var u = (tg * 0.35 + k / 14) % 1, a2 = banKinh(k * 0.0714 + 0.03);
      var rr = u < 0.5 ? ri + 0.25 + (rv - ri - 0.25) * 0 : 0; var r1 = u < 0.45 ? (ri + 0.3) - (ri + 0.3 - rv - 0.12) * (u / 0.45) : rv + 0.12 + (u - 0.45) * 4.2; var y1 = u < 0.45 ? Y + H - 0.3 + 0.55 * (u / 0.45) : Y + H + 0.25 + 0.3 * Math.sin((u - 0.45) * 5);
      raN[k].position.set(Math.sin(a2) * r1, y1 + rr, Math.cos(a2) * r1);
      var u2 = (u + 0.5) % 1, r2 = u2 < 0.6 ? 0.9 - 0.45 * (u2 / 0.6) : 0.45, y2 = Y + H - 0.35 + u2 * 1.35;
      raL[k].position.set(Math.sin(a2 + 0.2) * r2, y2, Math.cos(a2 + 0.2) * r2);
    }
  }
  capNhat(0, 0, { vc: 50 });
  return {
    ten: 'Vòng chặn định mặt phân chia', camera: { pos: [0.4, 8.6, 10.6], target: [0, 2.1, 0] }, khoangCachMax: 19,
    dieuKhien: [{ id: 'vc', nhan: 'Mép vòng chặn (cửa pha nặng)', min: 0, max: 100, buoc: 1, mac: 50, don: '', chu: function (v) { return v < 34 ? 'gần trục → mặt phân chia vào trong' : v < 67 ? 'ở giữa' : 'xa trục → mặt phân chia ra ngoài'; } }],
    boPhan: [
      { so: 1, id: 'bat', ten: 'Bát ly tâm (cắt để nhìn)', obj: bat, neo: [-R - 0.1, Y + H, 0], tach: [0, -0.5, 0], chucNang: 'Quay để hai chất lỏng không tan vào nhau tách thành hai lớp.' },
      { so: 2, id: 'nang', ten: 'Chất lỏng nặng (sát thành)', obj: nang, neo: [2.5, Y + 1.6, 1.4], tach: [0, 1.0, 0], chucNang: 'Ra sát thành.' },
      { so: 3, id: 'nhe', ten: 'Chất lỏng nhẹ (gần tâm)', obj: nhe, neo: [0.7, Y + 2.0, 1.0], tach: [0, 2.0, 0], chucNang: 'Ở gần tâm.' },
      { so: 4, id: 'matpc', ten: 'Mặt phân chia pha', obj: mat, neo: [-1.6, Y + H + 0.4, 1.4], tach: [0, 3.0, 0], chucNang: 'Nằm giữa hai lớp chất lỏng.' },
      { so: 5, id: 'vongchan', ten: 'Vòng chặn / dĩa trọng lực', obj: vong, neo: [1.5, Y + H + 0.9, -0.6], tach: [0, 3.8, 0], chucNang: 'Dùng để phân định mặt phân chia pha.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#1E88E5', 'Chất lỏng nặng'], ['#FFCA28', 'Chất lỏng nhẹ']],
    buoc: [
      { ten: 'Chất lỏng nặng ra sát thành, chất lỏng nhẹ ở gần tâm', pha: [], bp: 'nang' },
      { ten: 'Giữa hai lớp là mặt phân chia pha', pha: [], bp: 'matpc' },
      { ten: 'Vòng chặn hay dĩa trọng lực phân định mặt phân chia', pha: [], bp: 'vongchan' },
    ],
  };
};
