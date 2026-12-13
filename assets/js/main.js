(function(){
  var C = window.BEEVINA || {checkout:{}};
  // menu điện thoại
  var m = document.querySelector('.menu'), n = document.querySelector('.nav');
  if (m && n) m.addEventListener('click', function(){ var o = n.classList.toggle('open'); m.setAttribute('aria-expanded', o); });
  // năm ở chân trang
  document.querySelectorAll('[data-year]').forEach(function(e){ e.textContent = new Date().getFullYear(); });
  // nút mua gói BeeCAF
  document.querySelectorAll('[data-checkout]').forEach(function(a){
    var url = C.checkout && C.checkout[a.dataset.checkout];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.href = 'lien-he.html?goi=' + a.dataset.checkout; a.textContent = 'Đăng ký mua sớm'; }
  });
  // nút cài tiện ích
  document.querySelectorAll('[data-store]').forEach(function(a){
    var url = C[a.dataset.store];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('aria-disabled'); }
  });
  // liên kết Zalo, Facebook
  document.querySelectorAll('[data-zalo]').forEach(function(a){ if (C.zalo) a.href = 'https://zalo.me/' + C.zalo.replace(/\D/g,''); else a.remove(); });
  document.querySelectorAll('[data-facebook]').forEach(function(a){ if (C.facebook) a.href = C.facebook; else a.remove(); });
  // bật/tắt phần giao tận nhà
  if (C.dropship) document.querySelectorAll('[data-dropship]').forEach(function(e){ e.hidden = false; });
  // gửi form đăng ký: tới formEndpoint nếu có, nếu không thì mở email soạn sẵn
  function send(form, data, subject){
    data.danhsach = form.dataset.list || ''; data.trang = location.pathname; data.luc = new Date().toISOString();
    if (C.formEndpoint) {
      fetch(C.formEndpoint, {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body: JSON.stringify(data)})
        .then(function(){ var ok = form.querySelector('.form-ok'); if (ok) ok.hidden = false; else form.innerHTML = '<p style="margin:0;font-weight:700">Cảm ơn bạn đã đăng ký!</p>'; });
    } else {
      var body = Object.keys(data).map(function(k){ return k + ': ' + data[k]; }).join('\n');
      location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }
  }
  document.querySelectorAll('form.signup').forEach(function(f){
    f.addEventListener('submit', function(e){ e.preventDefault(); var v = f.querySelector('input').value.trim(); if (v) send(f, {email:v}, 'Đăng ký nhận tin BEEVINA'); });
  });
  var wf = document.querySelector('form.waitlist-form');
  if (wf) wf.addEventListener('submit', function(e){ e.preventDefault(); send(wf, {email: wf.email.value, ytuong: wf.ytuong.value, gia: wf.gia.value}, 'Đăng ký dùng thử sớm'); });
  var wl = document.getElementById('waitlist');
  if (wl) fetch('data/y-tuong.json').then(function(r){ return r.json(); }).then(function(list){
    list = list.filter(function(x){ return x.hien !== false; });
    wl.innerHTML = list.map(function(x){ return '<div class="card prod"><div class="thumb">' + x.bieutuong + '</div><h3>' + x.ten + '</h3><p>' + x.mota + '</p><div class="row"><span></span><a class="btn sm" href="#" data-y="' + x.ma + '">Tôi muốn dùng</a></div></div>'; }).join('');
    if (wf) wf.ytuong.innerHTML = list.map(function(x){ return '<option value="' + x.ma + '">' + x.ten + '</option>'; }).join('') + '<option value="khac">Ý tưởng khác</option>';
    wl.addEventListener('click', function(e){ var b = e.target.closest('[data-y]'); if (!b) return; e.preventDefault(); wf.ytuong.value = b.dataset.y; wf.scrollIntoView({behavior:'smooth'}); wf.email.focus({preventScroll:true}); });
  });
  // form liên hệ: chọn sẵn gói khi đi từ bảng giá
  var lf = document.getElementById('lien-he-form');
  if (lf) {
    var g = new URLSearchParams(location.search).get('goi');
    if (g && lf.chude) { lf.chude.value = 'mua-' + g; }
    lf.addEventListener('submit', function(e){
      e.preventDefault();
      var s = lf.chude.options[lf.chude.selectedIndex].text;
      var body = 'Họ tên: ' + lf.ten.value + '\nĐiện thoại/Zalo: ' + lf.sdt.value + '\n\n' + lf.noidung.value;
      location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('[beevina.net] ' + s) + '&body=' + encodeURIComponent(body);
    });
  }
  // cửa hàng
  var box = document.getElementById('shop'); if (!box) return;
  var limit = +box.dataset.limit || 0, state = {cat:'all', q:''};
  function esc(s){ return String(s||'').replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function vnd(x){ return x ? Number(x).toLocaleString('vi-VN') + 'đ' : ''; }
  function action(p){
    if (p.loai === 'phan-mem') return '<a class="btn sm" href="' + esc(p.link) + '">Xem chi tiết</a>';
    if (p.loai === 'affiliate') return p.link ? '<a class="btn sm" href="' + esc(p.link) + '" target="_blank" rel="sponsored noopener">Xem giá tại ' + esc(p.san || 'đối tác') + '</a>' : '<span class="btn sm" aria-disabled="true">Sắp có</span>';
    var msg = 'Tôi muốn đặt: ' + p.ten + ' (mã ' + p.ma + ')';
    var href = C.zalo ? 'https://zalo.me/' + C.zalo.replace(/\D/g,'') : 'lien-he.html?sp=' + encodeURIComponent(p.ma);
    return '<a class="btn sm dark" href="' + href + '" title="' + esc(msg) + '">Đặt hàng</a>';
  }
  var KIND = {'phan-mem':'BEEVINA','affiliate':'Đối tác','dropship':'Giao tận nhà'};
  function render(list){
    var cats = {};
    var items = list.filter(function(p){
      cats[p.danhmuc] = 1;
      if (state.cat !== 'all' && p.danhmuc !== state.cat) return false;
      if (state.q && (p.ten + ' ' + p.mota).toLowerCase().indexOf(state.q) < 0) return false;
      if (p.loai === 'dropship' && !C.dropship) return false;
      return p.hien !== false;
    });
    if (limit) items = items.filter(function(p){ return p.noibat; }).slice(0, limit);
    var f = document.getElementById('shop-filters');
    if (f && !f.dataset.done) {
      f.dataset.done = 1;
      Object.keys(cats).forEach(function(c){ var b = document.createElement('button'); b.className = 'chip'; b.dataset.cat = c; b.textContent = c; b.setAttribute('aria-pressed','false'); f.insertBefore(b, f.querySelector('.search')); });
      f.addEventListener('click', function(e){ var b = e.target.closest('.chip'); if (!b) return; f.querySelectorAll('.chip').forEach(function(x){ x.setAttribute('aria-pressed', x === b); }); state.cat = b.dataset.cat; render(list); });
      var s = f.querySelector('.search'); if (s) s.addEventListener('input', function(){ state.q = s.value.trim().toLowerCase(); render(list); });
    }
    box.innerHTML = items.length ? items.map(function(p){
      var thumb = p.anh ? '<img src="' + esc(p.anh) + '" alt="' + esc(p.ten) + '" loading="lazy">' : esc(p.bieutuong || '📦');
      var price = p.gia ? '<span class="price">' + (p.loai === 'phan-mem' ? 'Từ ' : '') + vnd(p.gia) + '</span>' : (p.loai === 'phan-mem' ? '<span class="price">Miễn phí</span>' : '<span></span>');
      return '<div class="card prod"><div class="thumb">' + thumb + '</div><span class="tag">' + esc(p.danhmuc) + ' · <span class="kind">' + KIND[p.loai] + '</span></span><h3>' + esc(p.ten) + '</h3><p>' + esc(p.mota) + '</p><div class="row">' + price + action(p) + '</div></div>';
    }).join('') : '<p class="empty">Chưa có sản phẩm phù hợp.</p>';
  }
  fetch(box.dataset.src || 'data/san-pham.json').then(function(r){ return r.json(); }).then(render)
    .catch(function(){ box.innerHTML = '<p class="empty">Không tải được danh sách sản phẩm.</p>'; });
})();
