/* Trò chơi ôn tập: "Đấu trường ôn tập" ở trang chủ và "Nhiệm vụ bất ngờ" khi đang đọc bài.
   Nguồn câu hỏi là nhiem-vu.json do bộ dựng sinh từ chính các bài (không bịa câu, không bịa đáp án). Lấy phần ĐÃ HỌC trên máy này
   (theo tiến độ album3:<mã>); chưa đủ thì lấy mọi bài và nói rõ. Câu sai quay lại sớm, câu đúng giãn dần 1, 3, 7, 21 ngày. */
(function () {
  'use strict';
  var dataNode = document.getElementById('data'); if (!dataNode) return;
  var laBai = !!document.getElementById('view'), GOC = laBai ? '../' : '';
  var KHO = 'hhn-nv', NGAY = 864e5, GIAN = [0, 1, 3, 7, 21];
  function doc(k, md) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? md : v; } catch (e) { return md; } }
  function ghi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  var P = doc(KHO, {}); P.muc = P.muc || {}; P.sao = P.sao || 0;
  function homNay() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function ghiKQ(key, dung) {
    var m = P.muc[key] || { hop: 0 }; m.hop = dung ? Math.min(GIAN.length - 1, m.hop + 1) : 0; m.han = homNay() + GIAN[m.hop] * NGAY; m.sai = !dung; P.muc[key] = m;
    if (dung) P.sao++;
    var h = homNay(); if (P.ngayChoi !== h) { P.chuoi = P.ngayChoi === h - NGAY ? (P.chuoi || 0) + 1 : 1; P.ngayChoi = h; }
    ghi(KHO, P);
  }
  function el(t, c, txt) { var n = document.createElement(t); if (c) n.className = c; if (txt != null) n.textContent = txt; return n; }
  function nut(txt, c) { var b = el('button', c || '', txt); b.type = 'button'; return b; }
  function html(n, s) { n.innerHTML = s; [].forEach.call(n.querySelectorAll('a'), function (a) { a.replaceWith(document.createTextNode(a.textContent)); }); return n; }
  function chu(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent.trim(); }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var NH = null, ANH = {}; // ngân hàng; ảnh mô hình có thật
  function taiNH() {
    if (NH) return Promise.resolve(NH);
    return fetch(GOC + 'nhiem-vu.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { NH = d.bai || []; return NH; });
  }
  function phanDaHoc() {
    var q = [], mh = [], soBai = 0;
    NH.forEach(function (b) {
      var seen = (doc('album3:' + b.code, {}) || {}).seen || {}, ch = {};
      Object.keys(seen).forEach(function (k) { var m = k.match(/^c(\d+):/); if (m) ch[m[1]] = 1; });
      if (!Object.keys(ch).length) return; soBai++;
      b.quiz.forEach(function (x) { if (ch[x.c]) q.push({ b: b, x: x }); });
      b.mh.forEach(function (x) { if (ch[x.c]) mh.push({ b: b, x: x }); });
    });
    var tatCa = q.length < 5;
    if (tatCa) { q = []; mh = []; NH.forEach(function (b) { b.quiz.forEach(function (x) { q.push({ b: b, x: x }); }); b.mh.forEach(function (x) { mh.push({ b: b, x: x }); }); }); }
    else if (mh.length < 1) { NH.forEach(function (b) { if ((doc('album3:' + b.code, {}) || {}).seen) b.mh.forEach(function (x) { mh.push({ b: b, x: x }); }); }); }
    return { q: q, mh: mh, soBai: soBai, tatCa: tatCa };
  }
  function uuTien(ds, khoa, n) { // đến hạn và từng sai trước, rồi câu chưa gặp, cuối cùng câu chưa đến hạn
    var h = homNay();
    return tron(ds).map(function (it) { var m = P.muc[khoa(it)]; return { it: it, d: !m ? 1 : m.han <= h ? (m.sai ? 0 : 0.5) : 2 }; }).sort(function (a, b) { return a.d - b.d; }).slice(0, n).map(function (z) { return z.it; });
  }

  /* ---------- các trò: mỗi trò là hàm (than, xong(dungHet)) ---------- */
  function nguon(than, b) { var a = el('a', 'tc-nguon', 'Xem lại trong bài: ' + chu(b.ten)); a.href = GOC + b.f; a.target = '_blank'; a.rel = 'noopener'; than.appendChild(a); }
  function phanHoi(than, dung, noiDung) { var p = el('div', 'tc-ph ' + (dung ? 'dung' : 'sai')); p.setAttribute('role', 'status'); p.appendChild(el('b', null, dung ? 'Chính xác! +1 ★' : 'Chưa đúng')); if (noiDung) p.appendChild(html(el('div'), noiDung)); than.appendChild(p); }
  function chonMot(than, lua, dap, khiChon) {
    var o = el('div', 'tc-chon'), xongRoi = false;
    lua.forEach(function (t, k) { var b = nut('', 'tc-o'); b.appendChild(el('i', null, String(k + 1))); b.appendChild(html(el('span'), t)); b.addEventListener('click', function () { if (xongRoi) return; xongRoi = true; o.children[dap].classList.add('dung'); if (k !== dap) b.classList.add('sai'); khiChon(k === dap); }); o.appendChild(b); });
    than.appendChild(o);
  }
  function troNhanh(kho) {
    var it = uuTien(kho.q, function (z) { return z.b.code + ':' + z.x.id; }, 1)[0]; if (!it) return null;
    return { ten: 'Trả lời nhanh', ve: function (than, xong) {
      than.appendChild(html(el('h3'), it.x.q));
      chonMot(than, it.x.o, it.x.a, function (d) { ghiKQ(it.b.code + ':' + it.x.id, d); phanHoi(than, d, it.x.v); nguon(than, it.b); xong(d); });
    } };
  }
  function bpHopLe(m) { var ten = {}, cn = {}; return m.x.bp.filter(function (p) { var a = chu(p[0]), c = chu(p[1]); if (!a || c.length < 8 || ten[a] || cn[c]) return false; ten[a] = cn[c] = 1; return true; }); }
  function troGhep(kho) {
    var ds = kho.mh.filter(function (m) { return bpHopLe(m).length >= 3; }); if (!ds.length) return null;
    var m = uuTien(ds, function (z) { return 'ghep:' + z.x.id; }, 1)[0], cap = tron(bpHopLe(m)).slice(0, 4);
    return { ten: 'Ghép đôi', ve: function (than, xong) {
      than.appendChild(el('h3', null, 'Ghép mỗi bộ phận với chức năng của nó: ' + (m.x.ten || chu(m.b.ten))));
      var l = el('div', 'tc-ghep'), trai = el('div'), phai = el('div'), chon = null, con = cap.length, sai = 0;
      cap.forEach(function (p, i) { var b = nut(chu(p[0]), 'tc-o'); b.setAttribute('data-i', i); b.addEventListener('click', function () { [].forEach.call(trai.children, function (x) { x.classList.remove('dang'); }); chon = b; b.classList.add('dang'); }); trai.appendChild(b); });
      tron(cap.map(function (p, i) { return { p: p, i: i }; })).forEach(function (z) {
        var ten = chu(z.p[0]), cn = chu(z.p[1]).split(ten).join('…');
        var b = nut(cn, 'tc-o'); b.addEventListener('click', function () {
          if (!chon || b.disabled) return;
          if (+chon.getAttribute('data-i') === z.i) { chon.classList.remove('dang'); chon.classList.add('dung'); b.classList.add('dung'); chon.disabled = b.disabled = true; chon = null; if (--con === 0) { ghiKQ('ghep:' + m.x.id, !sai); phanHoi(than, !sai, sai ? 'Bạn ghép nhầm ' + sai + ' lần. Trò này sẽ quay lại sớm.' : ''); nguon(than, m.b); xong(!sai); } }
          else { sai++; b.classList.add('rung'); setTimeout(function () { b.classList.remove('rung'); }, 400); }
        }); phai.appendChild(b);
      });
      l.appendChild(trai); l.appendChild(phai); than.appendChild(l);
    } };
  }
  function troXep(kho) {
    var ds = kho.mh.filter(function (m) { return m.x.buoc.length >= 3 && m.x.buoc.length <= 6; }); if (!ds.length) return null;
    var m = uuTien(ds, function (z) { return 'xep:' + z.x.id; }, 1)[0];
    var buoc = m.x.buoc.map(function (s) { return chu(String(s)).split(/\s*Vì sao:/)[0]; });
    return { ten: 'Sắp đúng thứ tự', ve: function (than, xong) {
      than.appendChild(el('h3', null, 'Bấm các bước theo đúng thứ tự: ' + (m.x.ten || chu(m.b.ten))));
      var o = el('div', 'tc-xep'), tiep = 0, sai = 0;
      var tu = tron(buoc.map(function (s, i) { return { s: s, i: i }; })); if (tu.every(function (z, k) { return z.i === k; })) tu.reverse();
      tu.forEach(function (z) { var b = nut('', 'tc-o'); b.appendChild(el('i', null, '?')); b.appendChild(el('span', null, z.s)); b.addEventListener('click', function () {
        if (z.i === tiep) { tiep++; b.classList.add('dung'); b.firstChild.textContent = String(tiep); b.disabled = true; b.style.order = tiep - 10; if (tiep === buoc.length) { ghiKQ('xep:' + m.x.id, !sai); phanHoi(than, !sai, sai ? 'Bạn bấm nhầm ' + sai + ' lần.' : ''); nguon(than, m.b); xong(!sai); } }
        else { sai++; b.classList.add('rung'); setTimeout(function () { b.classList.remove('rung'); }, 400); } }); o.appendChild(b); });
      than.appendChild(o);
    } };
  }
  function troHinh(kho) {
    var co = kho.mh.filter(function (m) { return m.x.ten && ANH[m.x.id]; }); if (!co.length) return null;
    var m = uuTien(co, function (z) { return 'hinh:' + z.x.id; }, 1)[0];
    var khac = [], thay = {}; thay[m.x.ten] = 1;
    tron(NH.reduce(function (a, b) { return a.concat(b.mh); }, [])).forEach(function (x) { if (khac.length < 3 && x.ten && !thay[x.ten]) { thay[x.ten] = 1; khac.push(x.ten); } });
    if (khac.length < 3) return null;
    var lua = tron([m.x.ten].concat(khac));
    return { ten: 'Nhìn hình đoán mô hình', ve: function (than, xong) {
      var im = new Image(); im.className = 'tc-anh'; im.alt = 'Ảnh chụp một mô hình 3D trong bài đã học'; im.src = GOC + 'may/anh/' + m.x.id + '.jpg'; than.appendChild(im);
      than.appendChild(el('h3', null, 'Đây là mô hình gì?'));
      chonMot(than, lua, lua.indexOf(m.x.ten), function (d) { ghiKQ('hinh:' + m.x.id, d); phanHoi(than, d, ''); nguon(than, m.b); xong(d); });
    } };
  }
  function layAnh() { return fetch(GOC + 'may/anh/danh-sach.json').then(function (r) { return r.ok ? r.json() : []; }).then(function (a) { a.forEach(function (i) { ANH[i] = 1; }); }).catch(function () { }); }

  /* ---------- hộp chơi ---------- */
  var mo = null;
  function choi(soVong, tieuDe) {
    if (mo) return;
    taiNH().then(layAnh).then(function () {
      var kho = phanDaHoc(), loai = tron([troHinh, troGhep, troXep]), vong = [];
      for (var i = 0; i < soVong; i++) { // một nửa là trắc nghiệm, xen các trò khác
        var f = i % 2 === 0 && soVong > 1 ? troNhanh : loai[Math.floor(i / 2) % loai.length];
        if (soVong === 1) f = Math.random() < 0.4 ? troNhanh : loai[0];
        var t = f(kho) || troNhanh(kho); if (t) vong.push(t);
      }
      if (!vong.length) return;
      var truoc = document.activeElement, nen = el('div', 'tc-nen'), hop = el('div', 'tc-hop'); mo = nen;
      hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-modal', 'true'); hop.setAttribute('aria-label', tieuDe);
      var dau = el('div', 'tc-dau'), ten = el('div'), thoat = nut('Đóng (Esc)', 'tc-dong'); ten.appendChild(el('small', null, tieuDe)); var tenTro = el('b'); ten.appendChild(tenTro); dau.appendChild(ten); dau.appendChild(thoat);
      var than = el('div', 'tc-than'), chan = el('div', 'tc-chan'), ghiChu = el('span', null, kho.tatCa ? 'Máy này chưa có đủ tiến độ nên lấy từ mọi bài.' : 'Lấy từ ' + kho.soBai + ' bài bạn đã mở trên máy này.'), tiep = nut('Tiếp →', 'tc-tiep'); chan.appendChild(ghiChu); chan.appendChild(tiep);
      hop.appendChild(dau); hop.appendChild(than); hop.appendChild(chan); nen.appendChild(hop); document.body.appendChild(nen);
      var k = 0, dung = 0;
      function dong() { document.removeEventListener('keydown', phim, true); nen.remove(); mo = null; if (truoc && truoc.focus) truoc.focus(); document.dispatchEvent(new CustomEvent('tc-dong')); }
      function ve() {
        than.textContent = ''; tiep.hidden = true; tenTro.textContent = vong[k].ten + (vong.length > 1 ? ' · ' + (k + 1) + '/' + vong.length : '');
        vong[k].ve(than, function (d) { if (d) dung++; tiep.hidden = false; tiep.textContent = k < vong.length - 1 ? 'Tiếp → (Enter)' : vong.length > 1 ? 'Xem kết quả' : 'Quay lại học'; tiep.focus({ preventScroll: true }); });
        var b = than.querySelector('button'); if (b) b.focus({ preventScroll: true });
      }
      tiep.addEventListener('click', function () {
        if (k < vong.length - 1) { k++; ve(); return; }
        if (vong.length === 1 || k >= vong.length) { dong(); return; }
        k++; than.textContent = ''; tenTro.textContent = 'Kết quả';
        than.appendChild(el('div', 'tc-diem', dung + '/' + vong.length)); than.appendChild(el('p', 'tc-giua', 'Tổng cộng ' + P.sao + ' ★ · ' + (P.chuoi || 1) + ' ngày liên tiếp có chơi. Câu làm sai sẽ quay lại sớm.')); tiep.textContent = 'Đóng';
      });
      thoat.addEventListener('click', dong);
      function phim(e) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); dong(); return; }
        if (/^[1-6]$/.test(e.key)) { var o = than.querySelectorAll('.tc-chon .tc-o')[+e.key - 1]; if (o) o.click(); }
        if (e.ctrlKey || e.metaKey || e.altKey) return; // giữ phím tắt trình duyệt
        if (e.key.length === 1 && e.key !== ' ' || /^Arrow/.test(e.key)) e.preventDefault();
        if (e.key === 'Tab') { var f = [].filter.call(hop.querySelectorAll('button,a'), function (x) { return !x.disabled && !x.hidden; }); if (f.length) { var i = f.indexOf(document.activeElement); i = (i + (e.shiftKey ? -1 : 1) + f.length) % f.length; f[i].focus(); e.preventDefault(); } }
        e.stopPropagation(); // không để phím lọt xuống bài (mũi tên, phím số của quiz)
      }
      document.addEventListener('keydown', phim, true);
      ve();
    }).catch(function () { });
  }
  window.HHN_TRO_CHOI = { choi: choi };

  /* ---------- trang chủ: thẻ Đấu trường ôn tập ---------- */
  if (!laBai) {
    var trai = document.querySelector('.gdm-trai'); if (!trai) return;
    var the = el('section', 'tc-the'), canOn = Object.keys(P.muc).filter(function (k) { return P.muc[k].han <= homNay(); }).length;
    the.appendChild(el('h2', null, 'Đấu trường ôn tập'));
    the.appendChild(el('p', null, 'Trả lời nhanh, ghép đôi, sắp thứ tự, nhìn hình đoán: lấy từ những gì bạn đã học.'));
    var so = el('div', 'tc-so');[[P.sao + ' ★', 'sao đã có'], [String(P.ngayChoi >= homNay() - NGAY ? P.chuoi || 0 : 0), 'ngày liên tiếp'], [String(canOn), 'mục đến hạn']].forEach(function (s) { var d = el('div'); d.appendChild(el('b', null, s[0])); d.appendChild(el('span', null, s[1])); so.appendChild(d); }); the.appendChild(so);
    var b = nut('Vào chơi 6 lượt', 'tc-vao'); b.addEventListener('click', function () { choi(6, 'Đấu trường ôn tập'); }); the.appendChild(b);
    trai.insertBefore(the, trai.querySelector('.gdm-chan'));
    document.addEventListener('tc-dong', function () { location.reload(); });
    return;
  }

  /* ---------- trang bài: nhiệm vụ bất ngờ (thông báo ở góc, không chặn việc đọc) ---------- */
  var CAI = 'hhn-nv-tat', dem = 0, nguong = 3 + Math.floor(Math.random() * 3), lanCuoi = 0, daThay = {}, bao = null;
  function boBao() { if (bao) { bao.remove(); bao = null; } }
  function moiNhiemVu() {
    if (bao || mo || document.querySelector('.may') || doc(CAI, 0) === homNay()) return;
    bao = el('aside', 'tc-bao'); bao.setAttribute('role', 'status');
    bao.appendChild(el('b', null, '⚡ Nhiệm vụ bất ngờ'));
    bao.appendChild(el('p', null, 'Một thử thách ngắn từ những gì bạn đã học. Làm luôn chứ?'));
    var h = el('div'), c = nut('Nhận nhiệm vụ', 'tc-vao'), s = nut('Để sau'), t = nut('Tắt hôm nay');
    c.addEventListener('click', function () { boBao(); choi(1, 'Nhiệm vụ bất ngờ'); }); s.addEventListener('click', boBao); t.addEventListener('click', function () { ghi(CAI, homNay()); boBao(); });
    h.appendChild(c); h.appendChild(s); h.appendChild(t); bao.appendChild(h); document.body.appendChild(bao); lanCuoi = Date.now();
  }
  addEventListener('hashchange', function () {
    var m = (location.hash || '').match(/^#\/?c\d+(\/\d+)?/); if (!m || daThay[m[0]]) return; daThay[m[0]] = 1;
    if (++dem >= nguong && Date.now() - lanCuoi > 120000) { dem = 0; nguong = 3 + Math.floor(Math.random() * 4); setTimeout(moiNhiemVu, 1200); }
  });
})();
