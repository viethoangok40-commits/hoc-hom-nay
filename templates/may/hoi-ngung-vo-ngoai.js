/* Mô hình: HƠI NGƯNG Ở THÀNH VỎ TRONG VÀ NƯỚC NGƯNG PHẢI THÁO – bài CNTP-Ngay09, Cảnh 2.3.
   NGUỒN BÀI (slide chỉ có chú thích; nguyên lý chung của nồi hai vỏ do bài ghi): hơi vào phòng hơi gặp thành vỏ trong lạnh hơn thì ngưng, nhả nhiệt hóa hơi; nước ngưng đọng đáy phải tháo qua van 6;
   hơi cách ly nguyên liệu; van an toàn 7 và áp kế 8; nước ngưng không thải nhanh làm truyền nhiệt kém.
   Cách vẽ của album (không phải số đo): mặt cắt phóng to một phần nồi; thanh trượt mở van tháo; đóng van thì nước ngưng dâng che bề mặt. */
(window.HHN_MAY_LIB = window.HHN_MAY_LIB || {})['hoi-ngung-vo-ngoai'] = function (T, ctx) {
  'use strict';
  var M = ctx.mat, U = ctx.u;
  function can(x, o) { return M.son(x, Object.assign({ metalness: 0.2, roughness: 0.4 }, o || {})); }
  function mo(x, op) { return can(x, { transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide }); }
  var mKim = can(0x90A4AE, { metalness: 0.75, roughness: 0.3 }), mHoi = can(0xFFFFFF, { transparent: true, opacity: 0.75, emissive: 0xFFFFFF, emissiveIntensity: 0.25 }), mNuoc = can(0x29B6F6, { emissive: 0x0277BD, emissiveIntensity: 0.45 }), mNhiet = can(0xFF7043, { emissive: 0xE64A19, emissiveIntensity: 0.9 });
  var i, k;
  var gTrong = new T.Group(), gNgoai = new T.Group(), gHoi = new T.Group(), gNgung = new T.Group(), gVan = new T.Group(), gAn = new T.Group(), gNL = new T.Group(), tt = new T.Group();
  var CY = 4.0, R1 = 2.2, R2 = 3.1;
  function bat(r, mat) { return new T.Mesh(new T.SphereGeometry(r, 56, 28, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat); }
  var t1 = bat(R1, mo(0xB0BEC5, 0.42)); t1.position.y = CY; gTrong.add(t1); var v1 = new T.Mesh(new T.TorusGeometry(R1, 0.1, 8, 72), mKim); v1.rotation.x = Math.PI / 2; v1.position.y = CY; gTrong.add(v1);
  var t2 = bat(R2, mo(0x78909C, 0.2)); t2.position.y = CY; gNgoai.add(t2); var v2 = new T.Mesh(new T.RingGeometry(R1, R2, 72), can(0x607D8B, { side: T.DoubleSide, metalness: 0.7 })); v2.rotation.x = -Math.PI / 2; v2.position.y = CY; gNgoai.add(v2);
  var sup = new T.Mesh(new T.SphereGeometry(R1 - 0.08, 48, 24, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), mo(0xE8A33D, 0.6)); sup.position.y = CY; gNL.add(sup);
  var mieng = []; for (k = 0; k < 20; k++) { var b = U.box(0.28, 0.2, 0.28, can(0x7CB342), [0, 0, 0]); gNL.add(b); mieng.push(b); }
  gHoi.add(U.tube([-5.2, 3.2, 0], [-2.85, 3.2, 0], 0.24, mKim));
  var hoi = []; for (k = 0; k < 46; k++) { var h = U.sphere(0.13, mHoi, [0, 0, 0]); gHoi.add(h); hoi.push(h); }
  var nhiet = []; for (k = 0; k < 16; k++) { var q = new T.Mesh(new T.ConeGeometry(0.1, 0.34, 12), mNhiet); gTrong.add(q); nhiet.push(q); }
  var vung = new T.Mesh(new T.SphereGeometry(R2 - 0.06, 56, 14, 0, Math.PI * 2, Math.PI * 0.9, Math.PI * 0.1), mo(0x29B6F6, 0.75)); vung.position.y = CY; gNgung.add(vung);
  var roi = []; for (k = 0; k < 18; k++) { var d = U.sphere(0.09, mNuoc, [0, 0, 0]); gNgung.add(d); roi.push(d); }
  gVan.add(U.tube([0, CY - R2 + 0.05, 0], [0, 0.35, 0], 0.17, mKim)); var tay = U.box(1.0, 0.16, 0.16, can(0xE53935), [0, 0.62, 0.3]); gVan.add(tay);
  var thoat = []; for (k = 0; k < 10; k++) { var d2 = U.sphere(0.1, mNuoc, [0, 0, 0]); gVan.add(d2); thoat.push(d2); }
  gAn.add(U.tube([2.9, 3.4, 0], [4.2, 3.4, 0], 0.1, mKim)); var mat = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.18, 32), can(0xECEFF1)); mat.rotation.x = Math.PI / 2; mat.position.set(4.3, 3.9, 0); gAn.add(mat); var kg = new T.Group(); kg.add(U.box(0.06, 0.38, 0.03, can(0xD32F2F), [0, 0.17, 0])); kg.position.set(4.3, 3.9, 0.12); gAn.add(kg); gAn.add(U.tube([3.4, 3.4, 0], [3.4, 4.4, 0], 0.09, mKim)); gAn.add(U.sphere(0.2, can(0xFFB300), [3.4, 4.55, 0]));
  tt.add(U.box(11, 0.1, 6, can(0x1E262E), [0, 0.1, 0]));
  var st = { muc: 0.2, t: null };
  function capNhat(tg, e, val) {
    var van = (val ? val.van : 100) / 100, dt = st.t === null ? 0 : Math.max(0, tg - st.t); st.t = tg;
    st.muc += dt * (0.12 - 0.5 * van); st.muc = Math.max(0.05, Math.min(1, st.muc));
    if (tg === 0) st.muc = van > 0.5 ? 0.15 : 0.7;
    var goc = Math.PI * (0.96 - 0.24 * st.muc);
    vung.geometry.dispose(); vung.geometry = new T.SphereGeometry(R2 - 0.06, 56, 14, 0, Math.PI * 2, goc, Math.PI - goc);
    hoi.forEach(function (h, k) { var u = (tg * 0.22 + k / 46) % 1, a = k * 2.399963, th = Math.PI * (0.55 + 0.3 * ((k * 0.618) % 1)); var r = (R1 + R2) / 2 + Math.sin(u * 6 + k) * 0.18; var x = Math.sin(th) * Math.cos(a) * r, y = CY + Math.cos(th) * r, z = Math.sin(th) * Math.sin(a) * r; var f = Math.min(1, u * 2.5); h.position.set(-2.85 + (x + 2.85) * f, 3.2 + (y - 3.2) * f, z * f); h.scale.setScalar(u > 0.8 ? Math.max(0.2, (1 - u) * 5) : 1); });
    roi.forEach(function (d, k) { var u = (tg * 0.35 + k / 18) % 1, a = k * 2.1, th = Math.PI * (0.62 + 0.3 * u); d.position.set(Math.sin(th) * Math.cos(a) * (R1 + 0.12), CY + Math.cos(th) * (R1 + 0.12) - u * 0.5, Math.sin(th) * Math.sin(a) * (R1 + 0.12)); });
    var hieu = 1 - st.muc * 0.8;
    nhiet.forEach(function (q, k) { var a = k * Math.PI * 2 / 8, th = Math.PI * (k < 8 ? 0.64 : 0.8), r = R1 - 0.05 - 0.22 * ((tg * 0.9 + k / 16) % 1); q.visible = k / 16 < hieu; q.position.set(Math.sin(th) * Math.cos(a) * r, CY + Math.cos(th) * r, Math.sin(th) * Math.sin(a) * r); q.lookAt(0, CY, 0); q.rotateX(Math.PI / 2); });
    mieng.forEach(function (b, k) { var a = k * 2.4 + tg * 0.2, r = 1.5 * Math.sqrt((k + 0.5) / 20); b.position.set(Math.cos(a) * r, CY - 1.4 + (k % 4) * 0.18 + Math.sin(tg + k) * 0.05, Math.sin(a) * r); b.rotation.set(k, a, 0); });
    thoat.forEach(function (d, k) { var u = (tg * 0.9 + k / 10) % 1; d.visible = van > 0.05 && k / 10 < van; d.position.set(0, 0.55 - u * 0.4, 0.05 + u * 0.8); });
    tay.rotation.z = (1 - van) * Math.PI / 2; kg.rotation.z = -0.6 + Math.sin(tg * 2) * 0.04;
  }
  capNhat(0, 0, { van: 100 });
  return {
    ten: 'Hơi ngưng và nước ngưng', camera: { pos: [2.0, 6.8, 13.0], target: [0, 2.7, 0] }, khoangCachMax: 21,
    dieuKhien: [{ id: 'van', nhan: 'Mở van tháo nước ngưng', min: 0, max: 100, buoc: 1, mac: 100, don: '', chu: function (v) { return v < 20 ? 'đóng: nước dâng, truyền nhiệt kém' : v < 70 ? 'mở một phần' : 'mở: thải kịp'; } }],
    boPhan: [
      { so: 1, id: 'votrong', ten: 'Thành vỏ trong', obj: gTrong, neo: [-1.9, CY + 0.3, 1.1], tach: [0, 2.0, 0], chucNang: 'Hơi ngưng ở đây, nhiệt qua thành đun nguyên liệu.' },
      { so: 2, id: 'vongoai', ten: 'Vỏ ngoài (phòng hơi)', obj: gNgoai, neo: [-2.6, 2.2, 1.4], tach: [-2.2, -0.2, 0], chucNang: 'Hơi nằm cách ly nguyên liệu nên không pha loãng.' },
      { so: 3, id: 'hoi', ten: 'Hơi nước cấp vào', obj: gHoi, neo: [-5.0, 3.55, 0], tach: [-1.6, 0.6, 0], chucNang: 'Nhả nhiệt hóa hơi khi ngưng.' },
      { so: 4, id: 'nuocngung', ten: 'Nước ngưng đọng đáy', obj: gNgung, neo: [1.4, CY - R2 + 0.4, 1.5], tach: [0, -0.4, 2.8], chucNang: 'Không thải nhanh thì bề mặt truyền nhiệt kém hiệu quả.' },
      { so: 5, id: 'van6', ten: 'Van tháo nước ngưng (6)', obj: gVan, neo: [0.6, 0.65, 0.5], tach: [1.6, -0.2, 1.0], chucNang: 'Tháo nước ngưng ra.' },
      { so: 6, id: 'antoan', ten: 'Van an toàn (7) và áp kế (8)', obj: gAn, neo: [4.9, 4.1, 0], tach: [1.6, 0.6, 0], chucNang: 'Cho biết và giới hạn áp suất hơi.' },
      { so: 7, id: 'nl', ten: 'Nguyên liệu và nước chần', obj: gNL, neo: [1.0, CY - 0.7, 1.4], tach: [0, 2.8, 1.6], chucNang: 'Được đun qua thành, không tiếp xúc hơi.' },
    ],
    trangTri: [tt], capNhat: capNhat, omega: 0,
    hat: { sinh: function (S, i) { S.song[i] = 0; S.s[i] = 0; }, buoc: function (S, i) { S.song[i] = 0; S.s[i] = 0; } },
    chuThichMau: [['#FFFFFF', 'Hơi'], ['#29B6F6', 'Nước ngưng']],
    buoc: [
      { ten: 'Hơi gặp thành vỏ trong thì ngưng và nhả nhiệt', pha: [], bp: 'votrong' },
      { ten: 'Nước ngưng đọng ở đáy phải tháo qua van', pha: [], bp: 'van6' },
      { ten: 'Áp kế và van an toàn giữ an toàn', pha: [], bp: 'antoan' },
    ],
  };
};
