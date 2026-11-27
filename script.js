(function () {
  'use strict';

  /* ---------- Data ---------- */
  var MENU = [
    { id: 1,  name: 'Aloo Tikki Burger',        cat: 'Burgers',  price: 99,  veg: true,  rating: 4.2, time: 15, pop: 88, emoji: '🍔', desc: 'Crisp potato patty, mint mayo, onion rings.' },
    { id: 2,  name: 'Paneer Zinger Burger',     cat: 'Burgers',  price: 159, veg: true,  rating: 4.4, time: 18, pop: 92, emoji: '🍔', desc: 'Crumbed paneer slab, peri-peri sauce, slaw.' },
    { id: 3,  name: 'Smoky Chicken Burger',     cat: 'Burgers',  price: 189, veg: false, rating: 4.5, time: 20, pop: 95, emoji: '🍔', desc: 'Grilled chicken, smoked cheddar, pickled onion.' },
    { id: 4,  name: 'Double Cheese Smash',      cat: 'Burgers',  price: 219, veg: false, rating: 4.6, time: 22, pop: 97, emoji: '🍔', desc: 'Two smashed patties, American cheese, house sauce.' },
    { id: 5,  name: 'Margherita Pizza',         cat: 'Pizza',    price: 249, veg: true,  rating: 4.3, time: 25, pop: 90, emoji: '🍕', desc: 'Tomato, mozzarella and basil on a thin crust.' },
    { id: 6,  name: 'Farmhouse Veggie Pizza',   cat: 'Pizza',    price: 329, veg: true,  rating: 4.4, time: 28, pop: 84, emoji: '🍕', desc: 'Capsicum, mushroom, sweet corn and olives.' },
    { id: 7,  name: 'Pepperoni Feast Pizza',    cat: 'Pizza',    price: 399, veg: false, rating: 4.6, time: 28, pop: 93, emoji: '🍕', desc: 'Double pepperoni, mozzarella, chilli flakes.' },
    { id: 8,  name: 'Hyderabadi Chicken Biryani', cat: 'Biryani', price: 279, veg: false, rating: 4.7, time: 35, pop: 99, emoji: '🍛', desc: 'Dum-cooked basmati, bone-in chicken, raita.' },
    { id: 9,  name: 'Veg Dum Biryani',          cat: 'Biryani',  price: 219, veg: true,  rating: 4.3, time: 32, pop: 80, emoji: '🍛', desc: 'Seasonal vegetables, saffron rice, burani raita.' },
    { id: 10, name: 'Egg Fried Rice',           cat: 'Biryani',  price: 169, veg: false, rating: 4.1, time: 20, pop: 70, emoji: '🍚', desc: 'Wok-tossed rice with egg, spring onion and soy.' },
    { id: 11, name: 'Paneer Tikka Roll',        cat: 'Rolls',    price: 139, veg: true,  rating: 4.4, time: 15, pop: 86, emoji: '🌯', desc: 'Tandoori paneer, onion, mint chutney, rumali roti.' },
    { id: 12, name: 'Chicken Kathi Roll',       cat: 'Rolls',    price: 169, veg: false, rating: 4.5, time: 17, pop: 91, emoji: '🌯', desc: 'Spiced chicken, egg-wash paratha, lachha onion.' },
    { id: 13, name: 'Egg Roll',                 cat: 'Rolls',    price: 109, veg: false, rating: 4.2, time: 12, pop: 76, emoji: '🌯', desc: 'Double egg, onion and green chilli in a flaky paratha.' },
    { id: 14, name: 'Gulab Jamun (2 pcs)',      cat: 'Desserts', price: 79,  veg: true,  rating: 4.6, time: 10, pop: 85, emoji: '🍮', desc: 'Warm khoya dumplings in cardamom syrup.' },
    { id: 15, name: 'Chocolate Brownie',        cat: 'Desserts', price: 129, veg: true,  rating: 4.5, time: 10, pop: 82, emoji: '🍫', desc: 'Fudgy walnut brownie with chocolate sauce.' },
    { id: 16, name: 'Rasmalai (2 pcs)',         cat: 'Desserts', price: 99,  veg: true,  rating: 4.7, time: 10, pop: 87, emoji: '🍨', desc: 'Soft paneer discs in chilled saffron milk.' },
    { id: 17, name: 'Masala Chaas',             cat: 'Drinks',   price: 49,  veg: true,  rating: 4.3, time: 5,  pop: 74, emoji: '🥛', desc: 'Spiced buttermilk with roasted cumin and mint.' },
    { id: 18, name: 'Cold Coffee',              cat: 'Drinks',   price: 119, veg: true,  rating: 4.4, time: 8,  pop: 83, emoji: '☕', desc: 'Blended iced coffee with a scoop of vanilla.' },
    { id: 19, name: 'Fresh Lime Soda',          cat: 'Drinks',   price: 69,  veg: true,  rating: 4.2, time: 5,  pop: 72, emoji: '🍋', desc: 'Sweet, salted or mixed. Served over ice.' }
  ];
  var CATS = ['All', 'Burgers', 'Pizza', 'Biryani', 'Rolls', 'Desserts', 'Drinks'];
  var HUES = { Burgers: 28, Pizza: 8, Biryani: 42, Rolls: 95, Desserts: 330, Drinks: 200 };
  var COUPONS = {
    FOOD20:    { min: 299, label: '20% off up to ₹100', calc: function (s) { return Math.min(Math.round(s * 0.2), 100); } },
    WELCOME50: { min: 199, label: '₹50 off',            calc: function () { return 50; } }
  };
  var FREE_DELIVERY_AT = 499, DELIVERY_FEE = 39, GST = 0.05;

  var byId = {};
  MENU.forEach(function (m) { byId[m.id] = m; });

  /* ---------- State ---------- */
  var state = { cat: 'All', q: '', veg: false, sort: 'popular', cart: {}, coupon: null };
  var lastFocus = null;

  /* ---------- Helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function money(n) { return '₹' + Number(n).toLocaleString('en-IN'); }
  function store(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  /* ---------- Totals ---------- */
  function totals() {
    var sub = 0, n = 0, id;
    for (id in state.cart) {
      if (byId[id]) { sub += byId[id].price * state.cart[id]; n += state.cart[id]; }
    }
    var disc = 0, needMore = 0;
    if (state.coupon && COUPONS[state.coupon]) {
      var c = COUPONS[state.coupon];
      if (sub >= c.min) disc = Math.min(c.calc(sub), sub);
      else needMore = c.min - sub;
    }
    var after = sub - disc;
    var delivery = sub === 0 ? 0 : (after >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE);
    var tax = Math.round(after * GST);
    return { sub: sub, n: n, disc: disc, needMore: needMore, delivery: delivery, tax: tax, total: after + delivery + tax };
  }

  /* ---------- Cart actions ---------- */
  function setQty(id, q) {
    if (q <= 0) delete state.cart[id]; else state.cart[id] = Math.min(q, 20);
    store('foodkart.cart', state.cart);
    store('foodkart.coupon', state.coupon);
    renderSlot(id);
    renderCart();
    renderCount();
  }

  /* ---------- Menu rendering ---------- */
  function visibleItems() {
    var q = state.q.trim().toLowerCase();
    var list = MENU.filter(function (m) {
      if (state.cat !== 'All' && m.cat !== state.cat) return false;
      if (state.veg && !m.veg) return false;
      if (q && (m.name + ' ' + m.desc + ' ' + m.cat).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    list.sort(function (a, b) {
      if (state.sort === 'rating') return b.rating - a.rating || b.pop - a.pop;
      if (state.sort === 'low') return a.price - b.price;
      if (state.sort === 'high') return b.price - a.price;
      return b.pop - a.pop;
    });
    return list;
  }

  function slotNode(id) {
    var qty = state.cart[id] || 0, wrap = el('div');
    if (!qty) {
      var add = el('button', 'btn add', 'Add');
      add.type = 'button';
      add.dataset.act = 'inc'; add.dataset.id = id;
      add.setAttribute('aria-label', 'Add ' + byId[id].name + ' to cart');
      wrap.appendChild(add);
    } else {
      wrap.className = 'stepper';
      var minus = el('button', '', '−'); minus.type = 'button'; minus.dataset.act = 'dec'; minus.dataset.id = id; minus.setAttribute('aria-label', 'Remove one ' + byId[id].name);
      var plus = el('button', '', '+'); plus.type = 'button'; plus.dataset.act = 'inc'; plus.dataset.id = id; plus.setAttribute('aria-label', 'Add one more ' + byId[id].name);
      wrap.appendChild(minus); wrap.appendChild(el('span', '', String(qty))); wrap.appendChild(plus);
    }
    return wrap;
  }

  function renderSlot(id) {
    var slot = document.querySelector('[data-slot="' + id + '"]');
    if (!slot) return;
    var hadFocus = slot.contains(document.activeElement);
    var act = hadFocus ? document.activeElement.dataset.act : null;
    slot.textContent = '';
    slot.appendChild(slotNode(id));
    if (hadFocus) {
      var target = slot.querySelector('[data-act="' + act + '"]') || slot.querySelector('button');
      if (target) target.focus();
    }
  }

  function renderMenu() {
    var grid = $('#menu'), list = visibleItems();
    grid.textContent = '';
    list.forEach(function (m) {
      var card = el('article', 'card');
      var tile = el('div', 'tile', m.emoji);
      tile.style.setProperty('--h', HUES[m.cat]);
      tile.setAttribute('aria-hidden', 'true');
      var dot = el('span', 'dot' + (m.veg ? '' : ' nonveg'));
      tile.appendChild(dot);
      var body = el('div', 'card-body');
      body.appendChild(el('h3', '', m.name));
      body.appendChild(el('p', 'desc', m.desc));
      var meta = el('div', 'meta-line');
      meta.appendChild(el('span', '', '★ ' + m.rating.toFixed(1)));
      meta.appendChild(el('span', '', m.time + ' min'));
      meta.appendChild(el('span', '', m.veg ? 'Veg' : 'Non-veg'));
      body.appendChild(meta);
      var foot = el('div', 'card-foot');
      foot.appendChild(el('span', 'price', money(m.price)));
      var slot = el('div'); slot.dataset.slot = m.id;
      slot.appendChild(slotNode(m.id));
      foot.appendChild(slot);
      body.appendChild(foot);
      card.appendChild(tile); card.appendChild(body);
      grid.appendChild(card);
    });
    $('#empty').hidden = list.length > 0;
    var label = state.cat === 'All' ? 'dishes' : state.cat.toLowerCase();
    $('#resultInfo').textContent = list.length ? 'Showing ' + list.length + ' ' + label + (state.veg ? ' (veg only)' : '') : '';
  }

  function renderChips() {
    var box = $('#chips');
    box.textContent = '';
    CATS.forEach(function (c) {
      var b = el('button', 'chip', c);
      b.type = 'button';
      b.dataset.cat = c;
      b.setAttribute('aria-pressed', String(state.cat === c));
      box.appendChild(b);
    });
  }

  function renderCount() {
    var t = totals(), badge = $('#cartCount');
    badge.textContent = t.n;
    badge.classList.remove('bump');
    void badge.offsetWidth;
    if (t.n) badge.classList.add('bump');
  }

  /* ---------- Cart rendering ---------- */
  function row(label, value, cls) {
    var d = el('div', cls || ''), dt = el('dt', '', label), dd = el('dd', '', value);
    d.appendChild(dt); d.appendChild(dd);
    return d;
  }

  function renderCart() {
    var t = totals(), list = $('#cartList'), ids = Object.keys(state.cart).filter(function (id) { return byId[id]; });
    list.textContent = '';
    $('#cartEmpty').hidden = ids.length > 0;
    $('#cartFoot').hidden = ids.length === 0;

    ids.forEach(function (id) {
      var m = byId[id], qty = state.cart[id], li = el('li', 'cart-item');
      var thumb = el('div', 'thumb', m.emoji); thumb.style.setProperty('--h', HUES[m.cat]); thumb.setAttribute('aria-hidden', 'true');
      var info = el('div');
      info.appendChild(el('div', 'name', m.name));
      info.appendChild(el('div', 'sub', money(m.price) + ' each'));
      var right = el('div', 'line-total');
      right.appendChild(el('span', '', money(m.price * qty)));
      var st = el('div', 'stepper');
      var minus = el('button', '', '−'); minus.type = 'button'; minus.dataset.act = 'dec'; minus.dataset.id = id; minus.setAttribute('aria-label', 'Remove one ' + m.name);
      var plus = el('button', '', '+'); plus.type = 'button'; plus.dataset.act = 'inc'; plus.dataset.id = id; plus.setAttribute('aria-label', 'Add one more ' + m.name);
      st.appendChild(minus); st.appendChild(el('span', '', String(qty))); st.appendChild(plus);
      right.appendChild(st);
      li.appendChild(thumb); li.appendChild(info); li.appendChild(right);
      list.appendChild(li);
    });

    var bill = $('#bill');
    bill.textContent = '';
    bill.appendChild(row('Subtotal', money(t.sub)));
    if (t.disc) bill.appendChild(row('Coupon ' + state.coupon, '− ' + money(t.disc)));
    bill.appendChild(row('Delivery', t.delivery ? money(t.delivery) : 'Free'));
    bill.appendChild(row('GST (5%)', money(t.tax)));
    bill.appendChild(row('Total', money(t.total), 'total'));

    var msg = $('#couponMsg');
    msg.className = 'coupon-msg';
    if (state.coupon && t.disc) { msg.textContent = state.coupon + ' applied: ' + COUPONS[state.coupon].label + '.'; msg.classList.add('ok'); }
    else if (state.coupon && t.needMore) { msg.textContent = 'Add ' + money(t.needMore) + ' more to use ' + state.coupon + '.'; }
    else if (!state.coupon && t.sub > 0 && t.sub - 0 < FREE_DELIVERY_AT) { msg.textContent = 'Add ' + money(FREE_DELIVERY_AT - t.sub) + ' more for free delivery.'; }
    else msg.textContent = '';

    $('#checkoutTotal').textContent = money(t.total);
  }

  /* ---------- Drawer & views ---------- */
  function setView(name) {
    ['Cart', 'Checkout', 'Done'].forEach(function (v) { $('#view' + v).hidden = (v !== name); });
    $('#drawerTitle').textContent = name === 'Cart' ? 'Your cart' : name === 'Checkout' ? 'Checkout' : 'Thank you';
  }
  function openDrawer() {
    lastFocus = document.activeElement;
    if ($('#viewDone').hidden === false) setView('Cart');
    renderCart();
    $('#drawer').classList.add('open');
    $('#drawer').setAttribute('aria-hidden', 'false');
    $('#overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { $('#closeDrawer').focus(); }, 50);
  }
  function closeDrawer() {
    $('#drawer').classList.remove('open');
    $('#drawer').setAttribute('aria-hidden', 'true');
    $('#overlay').classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- Checkout ---------- */
  function setError(fieldId, msg) {
    var p = document.querySelector('[data-err="' + fieldId + '"]'), f = $('#' + fieldId).closest('.field');
    p.textContent = msg;
    f.classList.toggle('invalid', !!msg);
  }

  function placeOrder(form) {
    var name = form.name.value.trim(), phone = form.phone.value.replace(/[\s-]/g, ''), address = form.address.value.trim();
    var bad = null;
    setError('fName', name.length < 2 ? 'Enter your full name.' : '');
    setError('fPhone', /^[6-9]\d{9}$/.test(phone) ? '' : 'Enter a 10-digit mobile number starting with 6 to 9.');
    setError('fAddress', address.length < 10 ? 'Enter the full address, including area and landmark.' : '');
    if (name.length < 2) bad = bad || 'fName';
    if (!/^[6-9]\d{9}$/.test(phone)) bad = bad || 'fPhone';
    if (address.length < 10) bad = bad || 'fAddress';
    if (bad) { $('#' + bad).focus(); return; }

    var t = totals();
    if (!t.n) { setView('Cart'); return; }
    var items = Object.keys(state.cart).filter(function (id) { return byId[id]; }).map(function (id) {
      return { name: byId[id].name, qty: state.cart[id], amount: byId[id].price * state.cart[id] };
    });
    var longest = Math.max.apply(null, Object.keys(state.cart).map(function (id) { return byId[id] ? byId[id].time : 0; }));
    var orderId = 'FK' + Date.now().toString(36).slice(-5).toUpperCase();
    var eta = (longest + 10) + '–' + (longest + 20) + ' min';
    var pay = form.pay.value;

    $('#doneTitle').textContent = 'Thanks, ' + name.split(' ')[0] + '.';
    $('#doneEta').textContent = 'Estimated arrival in ' + eta + '.';
    var meta = $('#doneMeta'); meta.textContent = '';
    meta.appendChild(row('Order ID', orderId));
    meta.appendChild(row('Phone', phone));
    meta.appendChild(row('Deliver to', address));
    meta.appendChild(row('Payment', pay));
    var ul = $('#doneItems'); ul.textContent = '';
    items.forEach(function (i) {
      var li = el('li'); li.appendChild(el('span', '', i.qty + ' × ' + i.name)); li.appendChild(el('span', '', money(i.amount)));
      ul.appendChild(li);
    });
    $('#doneTotal').textContent = 'Total ' + money(t.total);

    state.cart = {}; state.coupon = null;
    store('foodkart.cart', state.cart); store('foodkart.coupon', null);
    form.reset();
    renderMenu(); renderCart(); renderCount();
    setView('Done');
  }

  /* ---------- Theme ---------- */
  function applyTheme(t) { if (t) document.documentElement.setAttribute('data-theme', t); }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme');
    if (!cur) cur = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    store('foodkart.theme', next);
  }

  /* ---------- Events ---------- */
  function onQtyClick(e) {
    var b = e.target.closest('button[data-act]');
    if (!b) return;
    var id = b.dataset.id, cur = state.cart[id] || 0;
    if (b.dataset.act === 'inc') {
      setQty(id, cur + 1);
      if (cur === 0) toast(byId[id].name + ' added');
    } else setQty(id, cur - 1);
  }

  function init() {
    var savedCart = load('foodkart.cart', {});
    Object.keys(savedCart).forEach(function (id) { if (byId[id] && savedCart[id] > 0) state.cart[id] = savedCart[id]; });
    var sc = load('foodkart.coupon', null);
    state.coupon = sc && COUPONS[sc] ? sc : null;
    applyTheme(load('foodkart.theme', null));

    renderChips(); renderMenu(); renderCart(); renderCount();
    $('#cartCount').classList.remove('bump');

    $('#chips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.cat = b.dataset.cat; renderChips(); renderMenu();
    });
    $('#search').addEventListener('input', function (e) { state.q = e.target.value; renderMenu(); });
    $('#vegOnly').addEventListener('change', function (e) { state.veg = e.target.checked; renderMenu(); });
    $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; renderMenu(); });
    $('#clearFilters').addEventListener('click', function () {
      state.cat = 'All'; state.q = ''; state.veg = false;
      $('#search').value = ''; $('#vegOnly').checked = false;
      renderChips(); renderMenu();
    });

    $('#menu').addEventListener('click', onQtyClick);
    $('#cartList').addEventListener('click', onQtyClick);

    $('#cartBtn').addEventListener('click', function () { setView('Cart'); openDrawer(); });
    $('#closeDrawer').addEventListener('click', closeDrawer);
    $('#overlay').addEventListener('click', closeDrawer);
    document.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#drawer').classList.contains('open')) closeDrawer(); });
    $('#themeBtn').addEventListener('click', toggleTheme);

    $('#couponForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var code = $('#couponInput').value.trim().toUpperCase(), msg = $('#couponMsg');
      if (!code) return;
      if (!COUPONS[code]) { msg.className = 'coupon-msg bad'; msg.textContent = 'That code is not valid. Try FOOD20 or WELCOME50.'; return; }
      state.coupon = code; store('foodkart.coupon', code);
      $('#couponInput').value = '';
      renderCart();
    });

    $('#toCheckout').addEventListener('click', function () {
      if (!totals().n) return;
      renderCart(); setView('Checkout'); $('#fName').focus();
    });
    $('#backToCart').addEventListener('click', function () { setView('Cart'); });
    $('#checkoutForm').addEventListener('submit', function (e) { e.preventDefault(); placeOrder(e.target); });
  }

  init();
})();
