(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const fmt = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const P = window.PRODUCTS, S = window.STORE, FB = window.FEEDBACKS;
  const stars = '★★★★★';

  /* ---------- Filtros / catálogo ---------- */
  const FILTERS = [
    ['all', 'Todos'], ['Anéis', 'Anéis'], ['Colares', 'Colares'], ['Brincos', 'Brincos'],
    ['Pulseiras', 'Pulseiras'], ['prata', 'Prata Inox'], ['dourado', 'Dourado Inox'],
  ];
  let current = 'all';

  const match = p => current === 'all' || p.categoria === current || p.metal === current;

  function renderFilters() {
    $('#filters').innerHTML = FILTERS.map(([k, l]) =>
      `<button class="chip ${k === current ? 'on' : ''}" data-f="${k}">${l}</button>`).join('');
    $('#catGrid').innerHTML = FILTERS.filter(f => f[0] !== 'all').map(([k, l]) => {
      const sample = P.find(p => p.categoria === k || p.metal === k);
      return `<div class="cat ${k === current ? 'on' : ''}" data-f="${k}">
        <div class="ico"><img src="${sample.img}" alt="${l}" loading="lazy"></div><span>${l}</span></div>`;
    }).join('');
    document.querySelectorAll('nav a[data-f]').forEach(a => a.classList.toggle('on', a.dataset.f === current));
    const lbl = FILTERS.find(f => f[0] === current)[1];
    $('#catTitle').innerHTML = current === 'all' ? 'Nosso <span>catálogo</span>' : `<span>${lbl}</span>`;
  }

  function renderGrid() {
    const list = P.filter(match);
    $('#grid').innerHTML = list.length ? list.map(p => `
      <article class="card">
        <div class="ph" data-zoom="${p.img}">
          <span class="tag ${p.metal}">${p.metal === 'prata' ? 'Prata Inox' : 'Dourado Inox'}</span>
          <img src="${p.img}" alt="${p.nome}" loading="lazy">
        </div>
        <div class="info">
          <span class="cat-l">${p.categoria}</span>
          <h3>${p.nome}</h3>
          <span class="stars">${stars}</span>
          <div class="price">${fmt(p.preco)}<small>Aço inoxidável hipoalergênico</small></div>
          <button class="add" data-add="${p.id}">Adicionar ao carrinho</button>
        </div>
      </article>`).join('') : '<p class="empty">Nenhuma peça nesta categoria ainda.</p>';
  }

  function setFilter(f, scroll) {
    current = f; renderFilters(); renderGrid();
    if (scroll) $('#catalogo').scrollIntoView({ behavior: 'smooth' });
  }

  document.addEventListener('click', e => {
    const f = e.target.closest('[data-f]');
    if (f) {
      e.preventDefault();
      setFilter(f.dataset.f, f.matches('.cat, nav a'));
      $('#nav').classList.remove('on');
      return;
    }
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(+add.dataset.add); return; }
    const z = e.target.closest('[data-zoom]');
    if (z) { $('#lightbox img').src = z.dataset.zoom; $('#lightbox').classList.add('on'); }
  });
  $('#lightbox').onclick = () => $('#lightbox').classList.remove('on');
  $('#burger').onclick = () => $('#nav').classList.toggle('on');

  /* ---------- Carrinho ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('roque-cart') || '[]'); } catch (e) {}
  cart = cart.filter(i => P.some(p => p.id === i.id));
  const save = () => localStorage.setItem('roque-cart', JSON.stringify(cart));

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1800);
  }
  function addToCart(id) {
    const it = cart.find(i => i.id === id);
    it ? it.q++ : cart.push({ id, q: 1 });
    save(); renderCart(); toast('Adicionado ao carrinho ✓');
  }
  function openCart(on) {
    $('#drawer').classList.toggle('on', on); $('#overlay').classList.toggle('on', on);
  }
  $('#openCart').onclick = () => openCart(true);
  $('#closeCart').onclick = $('#overlay').onclick = () => openCart(false);

  function renderCart() {
    const total = cart.reduce((s, i) => s + P.find(p => p.id === i.id).preco * i.q, 0);
    const count = cart.reduce((s, i) => s + i.q, 0);
    $('#cartCount').textContent = count;
    $('#cartTotalTop').textContent = fmt(total);
    $('#cartTotal').textContent = fmt(total);
    $('#finish').setAttribute('aria-disabled', count ? 'false' : 'true');
    $('#finish').href = count ? waUrl(orderMsg()) : '#';
    $('#items').innerHTML = count ? cart.map(i => {
      const p = P.find(x => x.id === i.id);
      return `<div class="item">
        <img src="${p.img}" alt="">
        <div><h4>${p.nome}</h4><div class="p">${fmt(p.preco * i.q)}</div>
          <div class="qty"><button data-q="${p.id}" data-d="-1">−</button><span>${i.q}</span><button data-q="${p.id}" data-d="1">+</button></div></div>
        <button class="rm" data-rm="${p.id}" aria-label="Remover">🗑</button></div>`;
    }).join('') : '<p class="cart-empty">Seu carrinho está vazio.<br>Escolha suas joias no catálogo 💎</p>';
  }
  $('#items').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
    if (q) {
      const it = cart.find(i => i.id === +q.dataset.q); it.q += +q.dataset.d;
      if (it.q <= 0) cart = cart.filter(i => i !== it);
    } else if (r) cart = cart.filter(i => i.id !== +r.dataset.rm);
    save(); renderCart();
  });

  /* ---------- WhatsApp ---------- */
  function waUrl(text) { return S.whatsapp ? `https://api.whatsapp.com/send?phone=${S.whatsapp}&text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`; }
  document.querySelectorAll('.waLink').forEach(a =>
    a.href = waUrl('Olá! Vim pelo site da Roque Bijoux e gostaria de mais informações.'));

  function orderMsg() {
    let total = 0;
    const lines = cart.map(i => {
      const p = P.find(x => x.id === i.id); total += p.preco * i.q;
      return `• ${i.q}x ${p.nome} (${p.metal === 'prata' ? 'Prata' : 'Dourado'} Inox) — ${fmt(p.preco * i.q)}`;
    });
    return `Olá! Gostaria de finalizar o pedido abaixo, feito pelo site da Roque Bijoux:\n\n${lines.join('\n')}\n\n*Total: ${fmt(total)}*\n\nPode me passar as formas de pagamento e entrega?`;
  }
  $('#finish').addEventListener('click', e => { if (!cart.length) e.preventDefault(); });

  /* ---------- Feedbacks ---------- */
  $('#pgrid').innerHTML = FB.map(f => `<div class="pcard"><span class="stars">${stars}</span>
    <h3>${f.titulo}</h3><p>${f.texto}</p><b>${f.nome}</b></div>`).join('');

  let si = 0;
  $('#slides').innerHTML = FB.map(f => `<div class="slide"><p>${f.texto}</p>
    <div class="who"><div class="av">${f.nome[0]}</div><b>${f.nome}</b></div></div>`).join('');
  $('#dots').innerHTML = FB.map((_, i) => `<i data-i="${i}"></i>`).join('');
  function show(i) {
    si = (i + FB.length) % FB.length;
    document.querySelectorAll('.slide').forEach((s, k) => s.classList.toggle('on', k === si));
    document.querySelectorAll('#dots i').forEach((d, k) => d.classList.toggle('on', k === si));
  }
  $('#prev').onclick = () => show(si - 1);
  $('#next').onclick = () => show(si + 1);
  $('#dots').onclick = e => e.target.dataset.i && show(+e.target.dataset.i);
  setInterval(() => show(si + 1), 7000);

  renderFilters(); renderGrid(); renderCart(); show(0);
})();
