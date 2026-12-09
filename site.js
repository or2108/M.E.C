/* ==========================================================================
   M.E.C — Shared shell & interactions
   Header/footer injection, cart, quick view, accessibility, WhatsApp forms.
   ========================================================================== */
(function () {
  "use strict";

  var WA_NUMBER = "972544410760";
  var CART_KEY = "mec-cart-v1";
  var A11Y_KEY = "mec-a11y-v1";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function money(n) { return "₪" + Number(n || 0).toLocaleString("he-IL"); }
  function waLink(text) { return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text); }
  function getProduct(id) {
    var list = window.products || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function productSrc(p) { return "images/products/" + p.image; }
  function icon(name, cls) { return '<i class="' + (cls || "fas") + " fa-" + name + '" aria-hidden="true"></i>'; }

  /* ---------- WhatsApp text ---------- */
  var WA_GENERAL = "היי שירלי, הגעתי דרך האתר ואשמח לייעוץ אישי.";

  /* ---------- bidi: keep numeric ranges (09:00–19:00, 4–6) in reading order ---------- */
  function isolateRanges(root) {
    var host = root || document.body;
    if (!host) return;
    var re = /\d+(?::\d+)?\s*–\s*\d+(?::\d+)?/g;
    var walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || node.nodeValue.indexOf("–") === -1) return NodeFilter.FILTER_REJECT;
        var parent = node.parentNode;
        if (!parent) return NodeFilter.FILTER_REJECT;
        var tag = parent.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "OPTION" || tag === "BDI") {
          return NodeFilter.FILTER_REJECT;
        }
        re.lastIndex = 0;
        return re.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var text = node.nodeValue;
      var frag = document.createDocumentFragment();
      var last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var b = document.createElement("bdi");
        b.setAttribute("dir", "ltr");
        b.textContent = m[0];
        frag.appendChild(b);
        last = m.index + m[0].length;
      }
      if (!frag.childNodes.length) return;
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });
  }

  /* ---------- header ---------- */
  var NAV = [
    { href: "index.html", label: "הבית", num: "01" },
    { href: "about.html", label: "אודות", num: "02" },
    { href: "treatments.html", label: "טיפולים", num: "03" },
    { href: "pricing.html", label: "מחירון", num: "04" },
    { href: "shop.html", label: "חנות", num: "05" },
    { href: "contact.html", label: "צור קשר", num: "06" }
  ];

  var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  function isCurrent(href) { return href === current; }

  var brandMark =
    '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">' +
    '<circle cx="20" cy="20" r="18.6" stroke="currentColor" stroke-width="1.1"/>' +
    '<path d="M11.5 26.5V13.5L20 21.2l8.5-7.7v13" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<circle cx="20" cy="31.2" r="1.15" fill="currentColor"/>' +
    "</svg>";

  function brandHTML() {
    return (
      '<a class="brand" href="index.html" aria-label="M.E.C – שירלי ימין, חזרה לדף הבית">' +
      '<span class="brand__mark">' + brandMark + "</span>" +
      '<span class="brand__text">' +
      '<span class="brand__name">M.E.C</span>' +
      '<span class="brand__sub">Medical Esthetic · Shirley Yamin</span>' +
      "</span></a>"
    );
  }

  var headerHTML =
    '<div class="site-header" id="siteHeader">' +
    '<div class="topbar"><div class="shell topbar__inner">' +
    '<span class="topbar__note">' + icon("circle", "fas") + "טיפול אישי אחד-על-אחד · ללא צוות מתחלף</span>" +
    '<span class="topbar__group">' +
    '<a href="tel:0544410760">054-441-0760</a>' +
    '<span class="sep" aria-hidden="true">|</span>' +
    '<span>שדרות מנחם בגין 56, כפר יונה</span>' +
    '<span class="sep" aria-hidden="true">|</span>' +
    "<span>א׳–ה׳ <bdi dir=\"ltr\">09:00–19:00</bdi></span>" +
    "</span>" +
    "</div></div>" +
    '<header class="site-header__bar"><div class="shell header-inner">' +
    brandHTML() +
    '<nav class="nav-desktop" aria-label="ניווט ראשי">' +
    NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (isCurrent(n.href) ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
    }).join("") +
    "</nav>" +
    '<div class="header-actions">' +
    '<a class="btn btn--sm" href="booking.html">' + icon("calendar-check", "far") + "קביעת תור</a>" +
    '<button class="icon-btn" type="button" data-cart-open aria-label="פתיחת סל הקניות" aria-haspopup="dialog">' +
    icon("bag-shopping") + '<span class="cart-count" data-cart-count aria-hidden="true">0</span>' +
    "</button>" +
    '<button class="menu-trigger" type="button" data-menu-open aria-label="פתיחת תפריט" aria-expanded="false" aria-controls="drawer">' +
    "<span></span><span></span><span></span></button>" +
    "</div>" +
    "</div></header>" +
    "</div>";

  /* ---------- drawer ---------- */
  var drawerHTML =
    '<div class="drawer" id="drawer" aria-hidden="true">' +
    '<div class="drawer__veil" data-menu-close></div>' +
    '<aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="תפריט ניווט">' +
    '<div class="drawer__top">' + brandHTML() +
    '<button class="icon-btn" type="button" data-menu-close aria-label="סגירת התפריט">' + icon("xmark") + "</button>" +
    "</div>" +
    '<nav class="drawer__nav" aria-label="ניווט נייד">' +
    NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (isCurrent(n.href) ? ' aria-current="page"' : "") + "><span>" + n.num + "</span>" + n.label + "</a>";
    }).join("") +
    "</nav>" +
    '<div class="drawer__foot">' +
    '<a href="https://maps.google.com/?q=' + encodeURIComponent("שדרות מנחם בגין 56, כפר יונה") + '" target="_blank" rel="noopener">' + icon("location-dot") + "שדרות מנחם בגין 56, כפר יונה</a>" +
    '<a href="tel:0544410760">' + icon("phone") + "054-441-0760</a>" +
    '<a class="btn btn--wa btn--sm" style="margin-block-start:8px" href="' + waLink(WA_GENERAL) + '" target="_blank" rel="noopener">' + icon("whatsapp", "fab") + "שיחה בוואטסאפ</a>" +
    '<div class="drawer__social">' +
    '<a href="https://www.instagram.com/shirleyyamin/" target="_blank" rel="noopener" aria-label="אינסטגרם">' + icon("instagram", "fab") + "</a>" +
    '<a href="https://www.facebook.com/100063582759844/" target="_blank" rel="noopener" aria-label="פייסבוק">' + icon("facebook-f", "fab") + "</a>" +
    '<a href="https://www.tiktok.com/@shirley.y" target="_blank" rel="noopener" aria-label="טיקטוק">' + icon("tiktok", "fab") + "</a>" +
    "</div>" +
    "</div>" +
    "</aside></div>";

  /* ---------- cart ---------- */
  var cartHTML =
    '<div class="cart" id="cart" aria-hidden="true">' +
    '<div class="cart__veil" data-cart-close></div>' +
    '<aside class="cart__panel" role="dialog" aria-modal="true" aria-labelledby="cartTitle">' +
    '<div class="cart__head"><h2 id="cartTitle">סל הקניות</h2>' +
    '<button class="icon-btn" type="button" data-cart-close aria-label="סגירת הסל">' + icon("xmark") + "</button></div>" +
    '<div class="cart__body" id="cartBody"></div>' +
    '<div class="cart__foot" id="cartFoot"></div>' +
    "</aside></div>";

  /* ---------- quick view ---------- */
  var quickHTML =
    '<div class="modal" id="quickView" aria-hidden="true">' +
    '<div class="modal__veil" data-quick-close></div>' +
    '<div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="qvName">' +
    '<button class="modal__close" type="button" data-quick-close aria-label="סגירה">' + icon("xmark") + "</button>" +
    '<div class="quickview" id="qvInner"></div>' +
    "</div></div>";

  /* ---------- floating + a11y ---------- */
  var floatHTML =
    '<a class="float-wa" href="' + waLink(WA_GENERAL) + '" target="_blank" rel="noopener" aria-label="שיחה בוואטסאפ">' +
    icon("whatsapp", "fab") + "<span>דברי איתי</span></a>" +
    '<button class="a11y-fab" type="button" data-a11y-open aria-label="פתיחת תפריט נגישות" aria-haspopup="dialog">' + icon("universal-access") + "</button>";

  var a11yHTML =
    '<div class="a11y" id="a11yPanel" aria-hidden="true">' +
    '<div class="a11y__veil" data-a11y-close></div>' +
    '<div class="a11y__panel" role="dialog" aria-modal="true" aria-labelledby="a11yTitle">' +
    '<div class="a11y__head"><h2 id="a11yTitle">התאמות נגישות</h2>' +
    '<button class="icon-btn" type="button" data-a11y-close aria-label="סגירה">' + icon("xmark") + "</button></div>" +
    '<div class="a11y__font" role="group" aria-label="גודל טקסט">' +
    '<span class="meta-label" style="margin-inline-end:6px">גודל טקסט</span>' +
    '<button type="button" data-a11y-font="100" aria-pressed="true">רגיל</button>' +
    '<button type="button" data-a11y-font="112" aria-pressed="false">מוגדל</button>' +
    '<button type="button" data-a11y-font="125" aria-pressed="false">גדול</button>' +
    "</div>" +
    '<div class="a11y__grid">' +
    '<button class="a11y__opt" type="button" data-a11y-toggle="contrast" aria-pressed="false"><span>ניגודיות גבוהה</span>' + icon("circle-half-stroke") + "</button>" +
    '<button class="a11y__opt" type="button" data-a11y-toggle="grayscale" aria-pressed="false"><span>גווני אפור</span>' + icon("droplet") + "</button>" +
    '<button class="a11y__opt" type="button" data-a11y-toggle="links" aria-pressed="false"><span>הדגשת קישורים</span>' + icon("link") + "</button>" +
    '<button class="a11y__opt" type="button" data-a11y-toggle="readable" aria-pressed="false"><span>גופן קריא</span>' + icon("font") + "</button>" +
    "</div>" +
    '<p class="a11y__note">ההגדרות נשמרות בדפדפן שלך ומחילות על כל עמודי האתר. נתקלת בבעיית נגישות? כתבי לי בוואטסאפ ואטפל בזה אישית.</p>' +
    '<button class="a11y__reset" type="button" data-a11y-reset>איפוס הגדרות</button>' +
    "</div></div>";

  var footerHTML =
    '<footer class="footer" role="contentinfo"><div class="shell">' +
    '<div class="footer__top">' +
    '<div class="footer__brand">' + brandHTML() +
    "<p>קליניקה פרטית לקוסמטיקה רפואית בכפר יונה. מעל 20 שנה של אבחון מדויק, פרוטוקולים מבוססי מדע וטיפול אישי שניתן כולו על ידי שירלי ימין.</p>" +
    '<div class="footer__social">' +
    '<a href="https://www.instagram.com/shirleyyamin/" target="_blank" rel="noopener" aria-label="אינסטגרם">' + icon("instagram", "fab") + "</a>" +
    '<a href="https://www.facebook.com/100063582759844/" target="_blank" rel="noopener" aria-label="פייסבוק">' + icon("facebook-f", "fab") + "</a>" +
    '<a href="https://www.tiktok.com/@shirley.y" target="_blank" rel="noopener" aria-label="טיקטוק">' + icon("tiktok", "fab") + "</a>" +
    "</div></div>" +
    "<div><h3>ניווט</h3><div class=\"footer__links\">" +
    NAV.map(function (n) { return '<a href="' + n.href + '">' + n.label + "</a>"; }).join("") +
    "</div></div>" +
    "<div><h3>הקליניקה</h3><div class=\"footer__links\">" +
    '<a href="treatments.html">תפריט טיפולים</a>' +
    '<a href="pricing.html">מחירון</a>' +
    '<a href="shop.html">חנות מוצרים</a>' +
    '<a href="booking.html">קביעת תור</a>' +
    '<a href="contact.html">מיקום ושעות</a>' +
    "</div></div>" +
    "<div><h3>יצירת קשר</h3><ul class=\"footer__contact\">" +
    "<li>" + icon("location-dot") + "<span>שדרות מנחם בגין 56,<br>כפר יונה · בתיאום מראש</span></li>" +
    '<li>' + icon("phone") + '<a href="tel:0544410760" dir="ltr">054-441-0760</a></li>' +
    '<li>' + icon("whatsapp", "fab") + '<a href="' + waLink(WA_GENERAL) + '" target="_blank" rel="noopener">וואטסאפ אישי</a></li>' +
    "<li>" + icon("clock", "far") + "<span>א׳–ה׳ <bdi dir=\"ltr\">09:00–19:00</bdi><br>ו׳ ושבת סגורים</span></li>" +
    "</ul></div>" +
    "</div>" +
    '<div class="footer__word" aria-hidden="true">M.E.C</div>' +
    '<div class="footer__bottom">' +
    "<p>© " + new Date().getFullYear() + " M.E.C · שירלי ימין. כל הזכויות שמורות.</p>" +
    "<p>המחירים באתר הם מחירי התחלה. המחיר הסופי נקבע לאחר אבחון אישי.</p>" +
    '<button type="button" class="reset" data-a11y-open style="min-height:28px">הצהרת נגישות</button>' +
    "</div>" +
    "</div></footer>";

  /* ---------- mount ---------- */
  function mount() {
    var headerSlot = document.getElementById("header-slot");
    if (headerSlot) headerSlot.outerHTML = headerHTML;
    else document.body.insertAdjacentHTML("afterbegin", headerHTML);

    document.body.insertAdjacentHTML("beforeend",
      drawerHTML + cartHTML + quickHTML + a11yHTML +
      '<div class="toasts" aria-live="polite" aria-atomic="false"></div>' + floatHTML);

    var footerSlot = document.getElementById("footer-slot");
    if (footerSlot) footerSlot.outerHTML = footerHTML;
    else document.body.insertAdjacentHTML("beforeend", footerHTML);
  }

  /* ---------- overlays ---------- */
  var openStack = [];

  function lockBody() {
    document.body.classList.toggle("is-locked", openStack.length > 0);
  }
  function openOverlay(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    if (openStack.indexOf(el) === -1) openStack.push(el);
    lockBody();
    return el;
  }
  function closeOverlay(el) {
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    openStack = openStack.filter(function (x) { return x !== el; });
    lockBody();
  }
  function closeTop() {
    var el = openStack[openStack.length - 1];
    if (el) closeOverlay(el);
  }

  function focusables(root) {
    return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (openStack.length) { e.preventDefault(); closeTop(); }
      return;
    }
    if (e.key !== "Tab" || !openStack.length) return;
    var panel = openStack[openStack.length - 1];
    var list = focusables(panel);
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- drawer ---------- */
  function openDrawer() {
    var el = openOverlay("drawer");
    if (!el) return;
    var trigger = $("[data-menu-open]");
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    var first = $("a, button", $(".drawer__panel", el));
    if (first) setTimeout(function () { first.focus(); }, 60);
  }
  function closeDrawer() {
    var el = document.getElementById("drawer");
    if (!el || !el.classList.contains("is-open")) return;
    closeOverlay(el);
    var trigger = $("[data-menu-open]");
    if (trigger) { trigger.setAttribute("aria-expanded", "false"); trigger.focus(); }
  }

  /* ---------- cart state ---------- */
  var cart = [];

  function readCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (Array.isArray(raw)) {
        cart = raw.filter(function (it) { return it && getProduct(it.id) && it.qty > 0; })
          .map(function (it) { return { id: it.id, qty: Math.min(99, parseInt(it.qty, 10) || 1) }; });
      }
    } catch (err) { cart = []; }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (err) {}
  }
  function cartCount() { return cart.reduce(function (n, it) { return n + it.qty; }, 0); }
  function cartTotal() {
    return cart.reduce(function (sum, it) {
      var p = getProduct(it.id);
      return sum + (p ? p.price * it.qty : 0);
    }, 0);
  }

  function paintCount() {
    $$("[data-cart-count]").forEach(function (el) {
      var n = cartCount();
      el.textContent = n > 99 ? "99+" : String(n);
      el.classList.toggle("is-on", n > 0);
    });
  }

  function renderCart() {
    var body = document.getElementById("cartBody");
    var foot = document.getElementById("cartFoot");
    if (!body || !foot) return;

    if (!cart.length) {
      body.innerHTML =
        '<div class="cart__empty">' + icon("bag-shopping") +
        "<h3>הסל ריק בינתיים</h3><p>בחרי מוצרים מהחנות או דברי איתי להתאמה אישית.</p>" +
        '<a class="btn btn--outline btn--sm" style="margin-block-start:18px" href="shop.html">למעבר לחנות</a></div>';
      foot.innerHTML =
        '<div class="cart__note">המוצרים נאספים מהקליניקה בכפר יונה, לאחר אישור טלפוני.</div>' +
        '<a class="btn btn--block" href="shop.html">' + icon("bag-shopping") + "לצפייה במוצרים</a>";
      return;
    }

    body.innerHTML = cart.map(function (it) {
      var p = getProduct(it.id);
      var lineTotal = p.price * it.qty;
      return (
        '<div class="cart__line">' +
        '<div class="cart__line-img"><img src="' + productSrc(p) + '" alt="' + esc(p.name) + '" loading="lazy"></div>' +
        '<div class="cart__line-main">' +
        '<a class="cart__line-name" href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + "</a>" +
        '<div class="cart__line-meta">' + esc(p.brand) + (p.volume ? " · " + esc(p.volume) : "") + "</div>" +
        '<div class="cart__line-foot">' +
        '<div class="qty" role="group" aria-label="כמות">' +
        '<button type="button" data-qty="' + p.id + '" data-delta="-1" aria-label="הפחתת כמות">' + icon("minus") + "</button>" +
        "<span>" + it.qty + "</span>" +
        '<button type="button" data-qty="' + p.id + '" data-delta="1" aria-label="הוספת כמות">' + icon("plus") + "</button>" +
        "</div>" +
        '<span class="cart__line-price">' + money(lineTotal) + "</span>" +
        "</div></div>" +
        '<button type="button" class="cart__remove" data-remove="' + p.id + '" aria-label="הסרת המוצר">' + icon("xmark") + "</button>" +
        "</div>"
      );
    }).join("");

    foot.innerHTML =
      '<div class="cart__total"><span>סה״כ ביניים</span><b>' + money(cartTotal()) + "</b></div>" +
      '<div class="cart__note">' +
      "ההזמנה נשלחת בוואטסאפ לאישור זמינות ותיאום איסוף. התשלום בקליניקה (מזומן / ביט / העברה)." +
      "</div>" +
      '<a class="btn btn--wa btn--block" href="' + cartWaLink() + '" target="_blank" rel="noopener" data-cart-checkout>' +
      icon("whatsapp", "fab") + "שליחת ההזמנה בוואטסאפ</a>" +
      '<a class="cart__continue" href="shop.html" data-cart-close>המשך בחירת מוצרים</a>';
  }

  function cartWaLink() {
    var lines = ["היי שירלי, אשמח להזמין מהחנות:"];
    cart.forEach(function (it) {
      var p = getProduct(it.id);
      if (p) lines.push("• " + p.name + " × " + it.qty + " — " + money(p.price * it.qty));
    });
    lines.push("סה״כ: " + money(cartTotal()));
    lines.push("אשמח לתאם איסוף מהקליניקה.");
    return waLink(lines.join("\n"));
  }

  function addToCart(id, qty) {
    var p = getProduct(id);
    if (!p) return;
    var found = null;
    for (var i = 0; i < cart.length; i++) if (cart[i].id === id) found = cart[i];
    if (found) found.qty = Math.min(99, found.qty + (qty || 1));
    else cart.push({ id: id, qty: Math.max(1, qty || 1) });
    saveCart();
    paintCount();
    renderCart();
    toast("נוסף לסל · " + p.name, "circle-check");
  }

  function setQty(id, qty) {
    cart = cart.map(function (it) { return it.id === id ? { id: id, qty: qty } : it; })
      .filter(function (it) { return it.qty > 0; });
    saveCart(); paintCount(); renderCart();
  }

  function openCart() {
    renderCart();
    var el = openOverlay("cart");
    if (!el) return;
    setTimeout(function () {
      var first = $(".cart__panel [data-cart-close]", el);
      if (first) first.focus();
    }, 60);
  }
  function closeCart() {
    var el = document.getElementById("cart");
    if (!el || !el.classList.contains("is-open")) return;
    closeOverlay(el);
    var trigger = $("[data-cart-open]");
    if (trigger) trigger.focus();
  }

  /* ---------- quick view ---------- */
  function openQuick(id) {
    var p = getProduct(id);
    if (!p) return;
    var inner = document.getElementById("qvInner");
    if (!inner) return;
    inner.innerHTML =
      '<div class="quickview__media"><img src="' + productSrc(p) + '" alt="' + esc(p.name) + '"></div>' +
      '<div class="quickview__body">' +
      '<div class="quickview__brand">' + esc(p.brand) + "</div>" +
      '<h2 class="quickview__name" id="qvName">' + esc(p.name) + "</h2>" +
      '<div class="quickview__price">' + money(p.price) + "</div>" +
      '<p class="quickview__desc">' + esc(p.fullDescription || p.description || "") + "</p>" +
      '<div class="quickview__meta">' +
      (p.volume ? '<span class="pill">' + icon("flask", "fas") + esc(p.volume) + "</span>" : "") +
      (p.category ? '<span class="pill">' + esc(p.category) + "</span>" : "") +
      '<span class="pill">' + icon("shield-heart") + "תכשיר פרא-רפואי</span>" +
      "</div>" +
      '<div class="quickview__actions">' +
      '<button class="btn" type="button" data-add="' + p.id + '">' + icon("bag-shopping") + "הוספה לסל</button>" +
      '<a class="btn btn--outline" href="product.html?id=' + encodeURIComponent(p.id) + '">לעמוד המוצר</a>' +
      "</div></div>";
    var el = openOverlay("quickView");
    if (el) setTimeout(function () {
      var close = $(".modal__close", el);
      if (close) close.focus();
    }, 60);
  }
  function closeQuick() {
    var el = document.getElementById("quickView");
    if (!el || !el.classList.contains("is-open")) return;
    closeOverlay(el);
  }

  /* ---------- toast ---------- */
  var toastHost;
  function toast(text, ic) {
    if (!toastHost) toastHost = $(".toasts");
    if (!toastHost) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = icon(ic || "check") + "<span>" + esc(text) + "</span>";
    toastHost.appendChild(el);
    setTimeout(function () {
      el.classList.add("is-out");
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 240);
    }, 2800);
  }

  /* ---------- accessibility ---------- */
  var a11y = { font: 100, contrast: false, grayscale: false, links: false, readable: false };
  var a11yKeys = { contrast: "a11y-contrast", grayscale: "a11y-grayscale", links: "a11y-links", readable: "a11y-readable" };

  function loadA11y() {
    try {
      var raw = JSON.parse(localStorage.getItem(A11Y_KEY) || "null");
      if (raw && typeof raw === "object") {
        a11y.font = [100, 112, 125].indexOf(raw.font) > -1 ? raw.font : 100;
        ["contrast", "grayscale", "links", "readable"].forEach(function (k) { a11y[k] = !!raw[k]; });
      }
    } catch (err) {}
  }
  function applyA11y() {
    var html = document.documentElement;
    Object.keys(a11yKeys).forEach(function (k) {
      html.classList.toggle(a11yKeys[k], !!a11y[k]);
    });
    html.style.fontSize = a11y.font === 100 ? "" : a11y.font + "%";
    $$("[data-a11y-font]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(Number(b.getAttribute("data-a11y-font")) === a11y.font));
    });
    $$("[data-a11y-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(!!a11y[b.getAttribute("data-a11y-toggle")]));
    });
    try { localStorage.setItem(A11Y_KEY, JSON.stringify(a11y)); } catch (err) {}
  }
  function openA11y() {
    var el = openOverlay("a11yPanel");
    if (!el) return;
    setTimeout(function () {
      var first = $("[data-a11y-close]", el);
      if (first) first.focus();
    }, 60);
  }
  function closeA11y() {
    var el = document.getElementById("a11yPanel");
    if (!el || !el.classList.contains("is-open")) return;
    closeOverlay(el);
    var trigger = $("[data-a11y-open]");
    if (trigger) trigger.focus();
  }

  /* ---------- WhatsApp forms ---------- */
  function initWaForms() {
    $$("[data-wa-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        var fd = new FormData(form);
        var subject = form.getAttribute("data-wa-subject") || "פנייה חדשה מהאתר";
        var lines = ["היי שירלי, " + subject + "."];
        fd.forEach(function (value, key) {
          if (!value || key === "_subject") return;
          var label = key;
          var field = form.elements[key];
          if (field && field.getAttribute && field.getAttribute("data-label")) label = field.getAttribute("data-label");
          lines.push(label + ": " + value);
        });
        window.open(waLink(lines.join("\n")), "_blank", "noopener");
        toast("נפתחה שיחת וואטסאפ — שלחי את ההודעה", "whatsapp");
        form.reset();
      });
    });
  }

  /* ---------- event delegation ---------- */
  function bind() {
    document.addEventListener("click", function (e) {
      var t = e.target;

      var add = t.closest("[data-add]");
      if (add) { e.preventDefault(); addToCart(add.getAttribute("data-add")); return; }

      var quick = t.closest("[data-quick]");
      if (quick) { e.preventDefault(); openQuick(quick.getAttribute("data-quick")); return; }

      if (t.closest("[data-cart-open]")) { e.preventDefault(); openCart(); return; }
      if (t.closest("[data-cart-close]")) { e.preventDefault(); closeCart(); return; }

      var qtyBtn = t.closest("[data-qty]");
      if (qtyBtn) {
        var id = qtyBtn.getAttribute("data-qty");
        var delta = parseInt(qtyBtn.getAttribute("data-delta"), 10) || 0;
        var cur = 0;
        cart.forEach(function (it) { if (it.id === id) cur = it.qty; });
        setQty(id, cur + delta);
        return;
      }
      var rm = t.closest("[data-remove]");
      if (rm) { setQty(rm.getAttribute("data-remove"), 0); return; }

      if (t.closest("[data-menu-open]")) { e.preventDefault(); openDrawer(); return; }
      if (t.closest("[data-menu-close]")) { e.preventDefault(); closeDrawer(); return; }

      if (t.closest("[data-quick-close]")) { e.preventDefault(); closeQuick(); return; }

      if (t.closest("[data-a11y-open]")) { e.preventDefault(); openA11y(); return; }
      if (t.closest("[data-a11y-close]")) { e.preventDefault(); closeA11y(); return; }

      var font = t.closest("[data-a11y-font]");
      if (font) { a11y.font = Number(font.getAttribute("data-a11y-font")) || 100; applyA11y(); return; }

      var toggle = t.closest("[data-a11y-toggle]");
      if (toggle) {
        var key = toggle.getAttribute("data-a11y-toggle");
        a11y[key] = !a11y[key];
        applyA11y();
        return;
      }
      if (t.closest("[data-a11y-reset]")) {
        a11y = { font: 100, contrast: false, grayscale: false, links: false, readable: false };
        applyA11y();
        return;
      }

      var copy = t.closest("[data-copy]");
      if (copy) {
        var text = copy.getAttribute("data-copy");
        if (navigator.clipboard) navigator.clipboard.writeText(text);
        toast("הועתק ללוח", "copy");
        return;
      }
    });

    var header = document.getElementById("siteHeader");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 10);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    window.addEventListener("storage", function (e) {
      if (e.key === CART_KEY) { readCart(); paintCount(); renderCart(); }
    });
  }

  /* ---------- public API ---------- */
  window.MEC = {
    money: money,
    wa: waLink,
    toast: toast,
    getProduct: getProduct,
    productSrc: productSrc,
    addToCart: addToCart,
    openCart: openCart,
    openQuick: openQuick,
    productCard: function (p) {
      return (
        '<article class="product-card" data-product="' + p.id + '">' +
        '<div class="product-card__media" data-quick="' + p.id + '">' +
        '<img src="' + productSrc(p) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' +
        '<span class="product-card__tag">' + esc(p.brand) + "</span>" +
        '<button type="button" class="product-card__quick" data-quick="' + p.id + '" aria-label="תצוגה מהירה של ' + esc(p.name) + '">' + icon("expand") + "</button>" +
        "</div>" +
        '<div class="product-card__body">' +
        '<a class="product-card__brand" href="shop.html?brand=' + encodeURIComponent(p.brand) + '">' + esc(p.brand) + "</a>" +
        '<a class="product-card__name" href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + "</a>" +
        '<div class="product-card__foot">' +
        "<div><span class=\"product-card__price\">" + money(p.price) + "</span>" +
        (p.volume ? ' <span class="product-card__vol">' + esc(p.volume) + "</span>" : "") +
        "</div>" +
        '<button type="button" class="product-card__add" data-add="' + p.id + '" aria-label="הוספת ' + esc(p.name) + ' לסל">' + icon("plus") + "</button>" +
        "</div></div></article>"
      );
    }
  };

  /* ---------- boot ---------- */
  function boot() {
    mount();
    readCart();
    paintCount();
    renderCart();
    loadA11y();
    applyA11y();
    bind();
    initWaForms();
    isolateRanges();
    if (reduceMotion) document.documentElement.classList.add("no-motion");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
