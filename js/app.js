/* =========================================================
   Lily Korean Cosmetics — app.js  (jQuery)
   ========================================================= */
(function ($) {
  "use strict";

  /* ---------- helpers ---------- */
  const FREE_SHIP = 300000;
  const PAGE = 12;
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const money = n => new Intl.NumberFormat("uz-UZ").format(n).replace(/,/g, " ") + " so‘m";
  const price = p => Math.round(p.price * (100 - p.discount) / 100);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const byId = id => PRODUCTS.find(p => p.id == id);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  const CATEGORIES = ["Serum", "SPF", "Toner", "Krem", "Niqob", "Yuz yuvish", "Soch parvarishi"];
  const DESCRIPTIONS = {
    "Serum": "Teriga chuqur ta’sir qiluvchi yengil konsentrat. Yuvingandan va tonerdan so‘ng, kremdan oldin qo‘llang.",
    "SPF": "Kunduzgi parvarishning so‘nggi bosqichi: teringizni quyosh nuridan himoya qiladi. Tashqariga chiqishdan oldin suring.",
    "Toner": "Yuvingandan keyin terini yumshatib, keyingi parvarish vositalariga tayyorlaydi. Paxta yoki kaft yordamida qo‘llang.",
    "Krem": "Namlikni saqlab, terini yumshoq va elastik qiladi. Serumdan keyin, ertalab va kechqurun ishlating.",
    "Niqob": "Haftasiga 1–3 marta qo‘llaniladigan intensiv parvarish. Ko‘rsatmadagi vaqtdan keyin yuvib tashlang yoki olib tashlang.",
    "Yuz yuvish": "Terini mayin tozalaydi. Ertalab va kechqurun nam yuzga surib, ko‘pirtiring va iliq suv bilan yuving.",
    "Soch parvarishi": "Sochlar va bosh terisi uchun kundalik parvarish. Nam sochlarga qo‘llab, yaxshilab chayqang."
  };

  let cart = load("lilyCart", {});
  let wish = load("lilyWish", []);
  let state = { cat: "Barchasi", q: "", sort: "popular", visible: PAGE };
  const qty = {};

  /* ---------- product list ---------- */
  function getList() {
    const q = state.q.toLowerCase();
    let list = PRODUCTS.filter(p => {
      const inCat = state.cat === "Barchasi" ? true : state.cat === "wish" ? wish.includes(p.id) : p.category === state.cat;
      return inCat && (`${p.brand} ${p.name} ${p.category}`).toLowerCase().includes(q);
    });
    if (state.sort === "low") list.sort((a, b) => price(a) - price(b));
    if (state.sort === "high") list.sort((a, b) => price(b) - price(a));
    if (state.sort === "discount") list.sort((a, b) => b.discount - a.discount);
    return list;
  }

  function photo(p) {
    return `<img src="${esc(p.image)}" alt="${esc(p.brand + " " + p.name)}" loading="lazy" referrerpolicy="no-referrer" draggable="false">`;
  }

  function cardHTML(p, i) {
    const n = qty[p.id] || 1, on = wish.includes(p.id);
    return `<article class="card" data-id="${p.id}" style="--i:${i}">
      <div class="card-photo" data-quick="${p.id}">
        ${photo(p)}
        <span class="tag-off">-${p.discount}%</span>${p.verified ? '<span class="tag-top">TOP</span>' : ""}
        <button class="wish ${on ? "on" : ""}" data-wish="${p.id}" aria-label="Sevimlilarga" aria-pressed="${on}"><svg viewBox="0 0 24 24"><path stroke-linejoin="round" d="M12 20.500s-7.500-4.600-9.200-9.400C1.700 7.700 3.900 4.500 7.200 4.500c2 0 3.700 1.100 4.800 2.900 1.100-1.800 2.800-2.900 4.800-2.900 3.300 0 5.500 3.200 4.400 6.600-1.700 4.800-9.200 9.400-9.200 9.400Z"/></svg></button>
        <span class="quick-hint">Tezkor ko‘rish</span>
      </div>
      <div class="card-brand">${esc(p.brand)}</div>
      <div class="card-name">${esc(p.name)}</div>
      <div class="price-line"><span class="new-price">${money(price(p))}</span><span class="old-price">${money(p.price)}</span></div>
      <div class="quantity-row">
        <div class="qty"><button class="qty-change" data-id="${p.id}" data-delta="-1" aria-label="Kamaytirish">−</button><span id="qty-${p.id}">${n}</span><button class="qty-change" data-id="${p.id}" data-delta="1" aria-label="Ko‘paytirish">+</button></div>
        <span class="line-total" id="line-${p.id}">${money(price(p) * n)}</span>
      </div>
      <button class="add-btn" data-add="${p.id}">Savatchaga qo‘shish +</button>
    </article>`;
  }

  function bindImages($scope) {
    $scope.find(".card-photo img, .quick-photo img").each(function () {
      const img = this, $ph = $(img).parent();
      const ok = () => $ph.addClass("loaded");
      const fail = () => $ph.addClass("loaded").html('<div class="photo-pending"><span>♡</span><b>Rasm yuklanmadi</b><small>Internet yoki rasm manbasini tekshiring</small></div>');
      if (img.complete) { img.naturalWidth ? ok() : fail(); }
      else $(img).on("load", ok).on("error", fail);
    });
  }

  function renderProducts(animate) {
    const list = getList(), shown = list.slice(0, state.visible);
    const draw = () => {
      $("#productGrid").html(shown.map(cardHTML).join("")).removeClass("leaving");
      bindImages($("#productGrid"));
      initTilt();
    };
    if (animate && !REDUCED) { $("#productGrid").addClass("leaving"); setTimeout(draw, 200); } else draw();
    $("#emptyState").prop("hidden", list.length !== 0);
    $("#loadMore").toggle(list.length > state.visible);
    $("#catalogCount").text(list.length + " ta mahsulot");
  }

  function renderCategories() {
    const all = [["Barchasi", PRODUCTS.length]].concat(CATEGORIES.map(c => [c, PRODUCTS.filter(p => p.category === c).length]));
    let html = all.map(([c, n]) => `<button class="category ${state.cat === c ? "active" : ""}" data-category="${c}">${c} <em>${n}</em></button>`).join("");
    html += `<button class="category ${state.cat === "wish" ? "active" : ""}" data-category="wish">♡ Sevimlilar <em id="wishCount">${wish.length}</em></button>`;
    $("#categoryRow").html(html);
  }

  /* ---------- 3D tilt (desktop only) ---------- */
  function initTilt() {
    if (REDUCED || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    $("#productGrid .card").on("mousemove", function (e) {
      const r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $(this).addClass("tilting").css("transform", `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-6px)`);
    }).on("mouseleave", function () { $(this).removeClass("tilting").css("transform", ""); });
  }

  /* ---------- wishlist ---------- */
  function updateWishUI() {
    $("#wishDot").text(wish.length).prop("hidden", !wish.length);
    $("#wishCount").text(wish.length);
  }
  function toggleWish(id, $btn) {
    const i = wish.indexOf(id);
    if (i > -1) wish.splice(i, 1); else wish.push(id);
    save("lilyWish", wish);
    const on = wish.includes(id);
    $(`[data-wish="${id}"]`).toggleClass("on", on).attr("aria-pressed", on).removeClass("pop");
    if ($btn) { void $btn[0].offsetWidth; $btn.addClass("pop"); }
    updateWishUI();
    toast(on ? "Sevimlilarga qo‘shildi ♡" : "Sevimlilardan olib tashlandi");
    if (state.cat === "wish") renderProducts(true);
  }

  /* ---------- cart ---------- */
  function persist() { save("lilyCart", cart); renderCart(); }
  function cartTotals() {
    let count = 0, total = 0;
    Object.keys(cart).forEach(id => { const p = byId(id); if (p && cart[id] > 0) { count += cart[id]; total += price(p) * cart[id]; } });
    return { count, total };
  }
  function renderCart() {
    const ids = Object.keys(cart).filter(id => cart[id] > 0 && byId(id));
    const { count, total } = cartTotals();
    $("#cartCount").text(count); $("#drawerCount").text("(" + count + ")");
    if (!ids.length) {
      $("#cartItems").html('<div class="cart-empty"><span>♡</span>Savatchangiz hozircha bo‘sh</div>');
    } else {
      $("#cartItems").html(ids.map(id => {
        const p = byId(id);
        return `<div class="cart-item"><div class="cart-thumb"><img src="${esc(p.image)}" alt="" onerror="this.parentNode.textContent='♡'"></div>
          <div><b>${esc(p.brand)} — ${esc(p.name)}</b><small>${money(price(p))}</small>
          <div class="qty"><button class="cart-qty" data-id="${id}" data-delta="-1" aria-label="Kamaytirish">−</button><span>${cart[id]}</span><button class="cart-qty" data-id="${id}" data-delta="1" aria-label="Ko‘paytirish">+</button></div></div>
          <button class="remove-item" data-remove="${id}" aria-label="O‘chirish">×</button></div>`;
      }).join(""));
    }
    $("#cartTotal").text(money(total));
    const left = FREE_SHIP - total, pct = Math.min(100, total / FREE_SHIP * 100);
    $("#shipFill").css("width", pct + "%");
    $("#shipBar").toggleClass("done", left <= 0 && total > 0);
    $("#shipText").html(total === 0 ? "Bepul yetkazib berish uchun <b>300 000 so‘m</b>lik xarid qiling"
      : left > 0 ? `Bepul yetkazib berishgacha yana <b>${money(left)}</b>` : "🎉 Tabriklaymiz! Yetkazib berish <b>bepul</b>");
  }
  function bump() {
    $("#cartCount,#openCart").removeClass("bump"); void $("#cartCount")[0].offsetWidth; $("#cartCount,#openCart").addClass("bump");
  }
  function flyToCart($from) {
    if (REDUCED || !$from || !$from.length) return;
    const src = $from[0].getBoundingClientRect(), dst = document.getElementById("openCart").getBoundingClientRect();
    const $f = $('<img class="fly" alt="">').attr("src", $from.attr("src")).css({ left: src.left, top: src.top, width: src.width, height: src.height }).appendTo("body");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const dx = dst.left + dst.width / 2 - (src.left + src.width / 2), dy = dst.top + dst.height / 2 - (src.top + src.height / 2);
      $f.css({ transform: `translate(${dx}px,${dy}px) scale(.12)`, opacity: .2 });
    }));
    setTimeout(() => { $f.remove(); bump(); }, 880);
  }
  function addToCart(id, n, $btn) {
    cart[id] = (cart[id] || 0) + n;
    persist();
    const $img = $btn.closest(".card, .quick-card").find(".card-photo img, .quick-photo img").first();
    flyToCart($img);
    if (REDUCED) bump();
    $btn.addClass("added").text("Qo‘shildi ✓");
    setTimeout(() => $btn.removeClass("added").text("Savatchaga qo‘shish +"), 1400);
    toast("Mahsulot savatchaga qo‘shildi ♡");
  }

  /* ---------- panels ---------- */
  function openCart() { $("#overlay").addClass("show"); $("#cartDrawer").addClass("open"); $("body").addClass("lock"); }
  function closePanels() {
    $("#overlay").removeClass("show"); $("#cartDrawer").removeClass("open");
    $("#checkoutModal,#quickModal").removeClass("show"); $("body").removeClass("lock");
  }
  let toastT;
  function toast(msg) {
    $("#toast").text(msg).addClass("show"); clearTimeout(toastT);
    toastT = setTimeout(() => $("#toast").removeClass("show"), 1800);
  }

  /* ---------- quick view ---------- */
  function openQuick(id) {
    const p = byId(id), n = qty[id] || 1, on = wish.includes(p.id);
    $("#quickCard").html(`<button class="close-btn modal-close" data-close aria-label="Yopish">×</button>
      <div class="quick-photo" data-id="${p.id}">${photo(p)}<span class="tag-off">-${p.discount}%</span></div>
      <div class="quick-info" data-id="${p.id}">
        <span class="cat-pill">${esc(p.category).toUpperCase()}</span>
        <h3>${esc(p.name)}</h3><div class="card-brand">${esc(p.brand)}</div>
        <div class="price-line"><span class="new-price">${money(price(p))}</span><span class="old-price">${money(p.price)}</span></div>
        <p class="desc">${DESCRIPTIONS[p.category]}</p>
        <div class="quick-actions">
          <div class="qty"><button class="q-minus" aria-label="Kamaytirish">−</button><span class="q-val">${n}</span><button class="q-plus" aria-label="Ko‘paytirish">+</button></div>
          <button class="add-btn q-add" data-id="${p.id}">Savatchaga qo‘shish +</button>
          <button class="wish ${on ? "on" : ""}" style="position:static" data-wish="${p.id}" aria-label="Sevimlilarga"><svg viewBox="0 0 24 24"><path stroke-linejoin="round" d="M12 20.500s-7.500-4.600-9.200-9.400C1.700 7.700 3.900 4.500 7.200 4.500c2 0 3.700 1.100 4.800 2.900 1.100-1.800 2.800-2.900 4.800-2.900 3.300 0 5.500 3.200 4.400 6.600-1.700 4.800-9.200 9.400-9.200 9.400Z"/></svg></button>
        </div>
      </div>`);
    bindImages($("#quickCard"));
    $("#quickModal").addClass("show"); $("body").addClass("lock");
  }

  /* ---------- hero extras ---------- */
  function buildPetals() {
    if (REDUCED) return;
    const n = window.innerWidth < 760 ? 8 : 16, h = [];
    for (let i = 0; i < n; i++) {
      const s = 9 + Math.random() * 14;
      h.push(`<i class="petal" style="left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 14}s"></i>`);
    }
    $("#petals").html(h.join(""));
  }
  function countUp() {
    $(".count").each(function () {
      const el = $(this), to = +el.data("to");
      if (REDUCED) return el.text(to);
      $({ v: 0 }).delay(900).animate({ v: to }, { duration: 1400, easing: "swing", step: v => el.text(Math.round(v)) });
    });
  }
  function heroParallax() {
    if (REDUCED || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const $h = $("#home"), $layers = $("#heroVisual .layer");
    $h.on("mousemove", e => {
      const r = $h[0].getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $layers.each(function () { const d = +$(this).data("depth"); this.style.transform = `translate(${(x * d).toFixed(1)}px,${(y * d).toFixed(1)}px)`; });
    }).on("mouseleave", () => $layers.css("transform", ""));
  }

  /* ---------- scroll behaviour ---------- */
  function onScroll() {
    const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    $("#progress").css("transform", `scaleX(${max > 0 ? y / max : 0})`);
    $("#header").toggleClass("scrolled", y > 30);
    $("#toTop").toggleClass("show", y > 700);
    const st = document.getElementById("stickyTools");
    if (st) $(st).toggleClass("stuck", st.getBoundingClientRect().top <= 67);
    // active nav
    let cur = "home";
    ["home", "store", "catalog", "delivery"].forEach(id => {
      const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= window.innerHeight * .4) cur = id;
    });
    $("#nav a").each(function () { $(this).toggleClass("active", $(this).attr("href") === "#" + cur); });
  }

  function addRipple(e) {
    const $b = $(this), r = this.getBoundingClientRect(), s = Math.max(r.width, r.height);
    $('<span class="ripple"></span>').css({ width: s, height: s, left: e.clientX - r.left - s / 2, top: e.clientY - r.top - s / 2 }).appendTo($b);
    setTimeout(() => $b.find(".ripple").first().remove(), 700);
  }

  /* ---------- init ---------- */
  $(function () {
    // brands marquee
    const brands = [...new Set(PRODUCTS.map(p => p.brand))];
    $("#brandsTrack").html(brands.concat(brands).map(b => `<span>${esc(b)}</span>`).join(""));

    renderCategories(); renderProducts(false); renderCart(); updateWishUI();
    buildPetals(); countUp(); heroParallax();

    // reveal on scroll
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));

    $(window).on("scroll resize", onScroll); onScroll();

    // filters
    let st;
    $("#searchInput").on("input", function () {
      clearTimeout(st); $("#clearSearch").prop("hidden", !this.value);
      st = setTimeout(() => { state.q = $("#searchInput").val().trim(); state.visible = PAGE; renderProducts(true); }, 180);
    });
    $("#clearSearch").on("click", function () { $("#searchInput").val("").trigger("input").focus(); });
    $("#sortSelect").on("change", function () { state.sort = this.value; renderProducts(true); });
    $("#categoryRow").on("click", ".category", function () {
      state.cat = $(this).data("category"); state.visible = PAGE;
      $(".category").removeClass("active"); $(this).addClass("active");
      renderProducts(true);
    });
    $("#loadMore").on("click", function () {
      const before = state.visible; state.visible += PAGE;
      const list = getList().slice(before, state.visible);
      $("#productGrid").append(list.map((p, i) => cardHTML(p, i)).join(""));
      bindImages($("#productGrid")); initTilt();
      $(this).toggle(getList().length > state.visible);
    });
    $("#productGrid").on("animationend", ".card", function (e) { if (e.target === this) $(this).addClass("in"); });
    $("#closeNote").on("click", () => $("#catalogNote").slideUp(250));

    // product interactions
    $("#productGrid").on("click", ".qty-change", function () {
      const id = $(this).data("id"), p = byId(id);
      qty[id] = Math.max(1, (qty[id] || 1) + Number($(this).data("delta")));
      $("#qty-" + id).text(qty[id]); $("#line-" + id).text(money(price(p) * qty[id]));
    });
    $("#productGrid").on("click", "[data-add]", function () { const id = $(this).data("add"); addToCart(id, qty[id] || 1, $(this)); });
    $(document).on("click", "[data-wish]", function (e) { e.stopPropagation(); toggleWish(+$(this).data("wish"), $(this)); });
    $("#productGrid").on("click", "[data-quick]", function (e) { if ($(e.target).closest(".wish").length) return; openQuick($(this).data("quick")); });

    // quick modal
    $("#quickModal").on("click", function (e) { if (e.target === this || $(e.target).is("[data-close]")) closePanels(); });
    $("#quickModal").on("click", ".q-plus,.q-minus", function () {
      const id = $(this).closest(".quick-info").data("id"), d = $(this).hasClass("q-plus") ? 1 : -1;
      qty[id] = Math.max(1, (qty[id] || 1) + d); $(this).siblings(".q-val").text(qty[id]);
    });
    $("#quickModal").on("click", ".q-add", function () { const id = $(this).data("id"); addToCart(id, qty[id] || 1, $(this)); });

    // cart
    $("#cartItems").on("click", ".cart-qty", function () {
      const id = $(this).data("id"); cart[id] = Math.max(0, (cart[id] || 0) + Number($(this).data("delta")));
      if (!cart[id]) delete cart[id]; persist();
    });
    $("#cartItems").on("click", "[data-remove]", function () { delete cart[$(this).data("remove")]; persist(); });
    $("#openCart").on("click", openCart);
    $("#closeCart,#overlay").on("click", closePanels);
    $("#wishOpen").on("click", function () {
      state.cat = "wish"; state.visible = PAGE; renderCategories(); renderProducts(true);
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      if (!wish.length) toast("Sevimlilar hozircha bo‘sh — ♡ belgisini bosing");
    });
    $("#checkoutBtn").on("click", function () {
      if (!cartTotals().count) { toast("Savatcha bo‘sh"); return; }
      $("#checkoutFormWrap").show(); $("#successBox").prop("hidden", true);
      $("#checkoutModal").addClass("show");
    });
    $("#closeCheckout").on("click", () => $("#checkoutModal").removeClass("show"));
    $("#checkoutModal").on("click", function (e) { if (e.target === this) $(this).removeClass("show"); });
    $("#checkoutForm").on("submit", function (e) {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(this).entries()), { total } = cartTotals();
      const orders = load("lilyOrders", []);
      orders.push({ customer: data, items: cart, total, createdAt: new Date().toISOString() });
      save("lilyOrders", orders);
      cart = {}; persist(); this.reset();
      $("#checkoutFormWrap").hide(); $("#successBox").prop("hidden", false);
      setTimeout(closePanels, 2600);
    });

    // nav & misc
    $("#searchFocus").on("click", function () {
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => $("#searchInput").trigger("focus"), 600);
    });
    $("#menuToggle").on("click", function () { $(this).toggleClass("open"); $("#nav").toggleClass("open"); });
    $("#nav a").on("click", () => { $("#nav").removeClass("open"); $("#menuToggle").removeClass("open"); });
    $("#toTop").on("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    $(document).on("keydown", e => { if (e.key === "Escape") closePanels(); });
    $(document).on("click", ".primary-btn,.add-btn,.checkout-btn", addRipple);
  });
})(jQuery);
