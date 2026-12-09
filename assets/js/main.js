/* =========================================================
   PAJ LANH — JS giao diện (không có backend)
   - Dữ liệu sản phẩm cố định
   - Header / footer dùng chung
   - Giỏ hàng & yêu thích lưu trong localStorage
   ========================================================= */

const IMG = "assets/img/";

/* Ảnh được xuất ở độ phân giải 2x cho màn hình retina.
   Đây là kích thước hiển thị (1x) của từng ảnh. */
const IMG_SIZE = {
  "p-pouch.webp": [269, 224], "p-vi.webp": [324, 227], "p-tam-giac.webp": [272, 358], "p-tote.webp": [184, 367],
  "p-meo-01.webp": [232, 362], "p-meo-02.webp": [246, 395], "p-zip.webp": [323, 188], "p-combo.webp": [342, 277],
  "show-tam-giac.webp": [648, 546], "show-tote.webp": [562, 552], "show-vi.webp": [593, 376],
  "show-zip.webp": [607, 422], "show-pouch.webp": [611, 462],
  "detail-main.webp": [442, 374], "detail-thumb-1.webp": [172, 171], "detail-thumb-2.webp": [172, 171], "detail-thumb-3.webp": [172, 171],
};

function img(file, alt = "", attrs = "") {
  const [w, h] = IMG_SIZE[file] || [];
  return `<img src="${IMG}${file}" alt="${alt}"${w ? ` width="${w}" height="${h}"` : ""} ${attrs}>`;
}

const PRODUCTS = [
  {
    id: "hoa-mien-da",
    name: "Hoa Miền Đá",
    fullName: "Bộ sưu tập Hoa Miền Đá",
    category: "combo",
    price: 2090000,
    short: "Bộ sưu tập Hoa Miền Đá",
    img: "p-combo.webp",
    cartImg: "p-combo.webp",
    gallery: ["detail-main.webp", "detail-thumb-1.webp", "detail-thumb-2.webp", "detail-thumb-3.webp"],
    desc: [
      "Khai thác vẻ đẹp nguyên bản của vải lanh Lùng Tám (Hà Giang), bộ sưu tập Hoa Miền Đá mang đến các dòng phụ kiện ứng dụng cao như ví cầm tay, túi đeo và túi tote.",
      "Sự kết hợp giữa chất liệu lanh thủ công bền bỉ của đồng bào H’Mông và phom dáng tối giản tạo nên những thiết kế mộc mạc, tinh tế và đậm dấu ấn văn hóa vùng cao.",
    ],
    sku: "HMD-6868",
  },
  {
    id: "tui-tam-giac",
    name: "Túi tam giác",
    category: "tui",
    price: 900000,
    short: "Sản phẩm thuộc bộ sưu tập Hoa Miền Đá",
    img: "p-tam-giac.webp",
    show: "show-tam-giac.webp",
    desc: [
      "Túi tam giác kết hợp sắc xanh chàm, đỏ thẫm, be tự nhiên cùng họa tiết truyền thống, mang đến điểm nhấn mộc mạc nhưng cuốn hút cho trang phục dạo phố hàng ngày.",
    ],
    sku: "HMD-0901",
  },
  {
    id: "tui-tote",
    name: "Túi tote",
    category: "tui",
    price: 700000,
    short: "Sản phẩm thuộc bộ sưu tập Hoa Miền Đá",
    img: "p-tote.webp",
    show: "show-tote.webp",
    desc: [
      "Túi tote kết hợp sắc xanh chàm đậm cùng tông màu be tự nhiên và sắc đỏ nổi bật, tạo nên chiếc túi tote đơn giản nhưng đầy khác biệt cho những dịp xuống phố.",
    ],
    sku: "HMD-0702",
  },
  {
    id: "vi-vai",
    name: "Ví vải",
    category: "vi",
    price: 120000,
    short: "Sản phẩm thuộc bộ sưu tập Hoa Miền Đá",
    img: "p-vi.webp",
    show: "show-vi.webp",
    desc: [
      "Ví kết hợp sắc chàm thẫm, màu be ấm áp và sắc đỏ đậm đà trong một chiếc túi khóa kéo nhỏ gọn, lý tưởng để đựng những vật dụng thiết yếu hàng ngày.",
    ],
    sku: "HMD-0123",
  },
  {
    id: "tui-zip",
    name: "Túi zip",
    category: "tui",
    price: 150000,
    short: "Sản phẩm thuộc bộ sưu tập Hoa Miền Đá",
    img: "p-zip.webp",
    show: "show-zip.webp",
    desc: [
      "Lấy cảm hứng từ họa tiết thổ cẩm truyền thống, chiếc túi Zip là sự kết hợp giữa nét đẹp văn hóa bản địa và thiết kế hiện đại. Những họa tiết hình học được thêu tay tỉ mỉ trên nền vải lanh.",
    ],
    sku: "HMD-0154",
  },
  {
    id: "tui-pouch",
    name: "Túi pouch",
    category: "tui",
    price: 220000,
    short: "Sản phẩm thuộc bộ sưu tập Hoa Miền Đá",
    img: "p-pouch.webp",
    show: "show-pouch.webp",
    desc: [
      "Lấy cảm hứng từ họa tiết thổ cẩm truyền thống, túi pouch kết hợp nét đẹp văn hóa bản địa với phong cách hiện đại, mang đến một món phụ kiện độc đáo cho mỗi ngày.",
    ],
    sku: "HMD-0225",
  },
  {
    id: "meo-vai-01",
    name: "Mèo vải 01",
    category: "moc-khoa",
    price: 100000,
    short: "Móc khóa hình mèo làm từ vải lanh",
    img: "p-meo-01.webp",
    desc: ["Móc khóa hình mèo làm từ vải lanh, thêu hoa văn thổ cẩm nhiều màu — món quà nhỏ xinh mang hơi thở vùng cao."],
    sku: "MK-0101",
  },
  {
    id: "meo-vai-02",
    name: "Mèo vải 02",
    category: "moc-khoa",
    price: 100000,
    short: "Móc khóa hình mèo làm từ vải lanh",
    img: "p-meo-02.webp",
    desc: ["Móc khóa hình mèo làm từ vải lanh đỏ, đính hạt ngọc trai và miếng thêu tay họa tiết hoa — điểm nhấn đáng yêu cho túi xách."],
    sku: "MK-0102",
  },
];

const CATEGORIES = [
  { id: "all", label: "Tất cả" },
  { id: "vi", label: "Ví" },
  { id: "tui", label: "Túi" },
  { id: "khan", label: "Khăn" },
  { id: "moc-khoa", label: "Móc khóa" },
  { id: "combo", label: "Combo" },
  { id: "khac", label: "Khác" },
];

const SHIPPING = 30000;

/* ---------- Icons ---------- */
const ICON = {
  search: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m21 21-4.9-4.9"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5s-8.5-5.1-8.5-11A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 2.9c0 5.9-8.5 11-8.5 11Z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 8V6a4 4 0 0 1 8 0v2"/><path d="M4.5 9.5A1.5 1.5 0 0 1 6 8h12a1.5 1.5 0 0 1 1.5 1.5l-.7 9a2.5 2.5 0 0 1-2.5 2.5H7.7a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M9.5 12v1M14.5 12v1" stroke-linecap="round"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7.5" r="4.5"/><path d="M3.5 21.5c.6-4.4 4-7 8.5-7s7.9 2.6 8.5 7" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
  minus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path fill="#ffe600" stroke="#c9a400" stroke-width=".8" d="m12 2.6 2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20.1l1.4-6.4L2.7 9.3l6.5-.7Z"/></svg>',
  tiktok: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M22.2 4h-4.4v16.5a3.8 3.8 0 1 1-3.8-3.8c.4 0 .8 0 1.1.2v-4.5a8.2 8.2 0 1 0 7.1 8.1v-8.4a10.4 10.4 0 0 0 5.8 1.8V9.5a5.9 5.9 0 0 1-5.8-5.5Z"/></svg>',
  facebook: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M32 16a16 16 0 1 0-18.5 15.8V20.6H9.4V16h4.1v-3.5c0-4 2.4-6.2 6-6.2 1.8 0 3.6.3 3.6.3v4h-2c-2 0-2.6 1.2-2.6 2.5v3h4.5l-.7 4.6h-3.8v11.2A16 16 0 0 0 32 16Z"/></svg>',
  instagram: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6"><rect x="3" y="3" width="26" height="26" rx="7.5"/><circle cx="16" cy="16" r="6"/><circle cx="23.6" cy="8.4" r="1" fill="currentColor" stroke="none"/></svg>',
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = (n) => n.toLocaleString("vi-VN").replace(/,/g, ".") + " vnđ";
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* bỏ qua */ }
  },
};

/* Giỏ hàng: [{id, qty}] — lần đầu mở web có sẵn 2 món như bản thiết kế */
const Cart = {
  KEY: "pajlanh-cart",
  items() {
    return store.get(this.KEY, [
      { id: "hoa-mien-da", qty: 1 },
      { id: "vi-vai", qty: 1 },
    ]).filter((it) => findProduct(it.id));
  },
  save(items) { store.set(this.KEY, items); updateCartCount(); },
  add(id, qty = 1) {
    const items = this.items();
    const found = items.find((it) => it.id === id);
    if (found) found.qty += qty; else items.push({ id, qty });
    this.save(items);
  },
  setQty(id, qty) {
    const items = this.items().map((it) => (it.id === id ? { ...it, qty: Math.max(1, qty) } : it));
    this.save(items);
  },
  remove(id) { this.save(this.items().filter((it) => it.id !== id)); },
  count() { return this.items().reduce((s, it) => s + it.qty, 0); },
  subtotal() { return this.items().reduce((s, it) => s + findProduct(it.id).price * it.qty, 0); },
};

const Fav = {
  KEY: "pajlanh-fav",
  list() { return store.get(this.KEY, []); },
  has(id) { return this.list().includes(id); },
  toggle(id) {
    const l = this.list();
    const next = l.includes(id) ? l.filter((x) => x !== id) : [...l, id];
    store.set(this.KEY, next);
    return next.includes(id);
  },
};

function toast(msg) {
  let el = $(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove("is-show"), 2200);
}

function updateCartCount() {
  const el = $(".cart-count");
  if (el) el.textContent = Cart.count() || "";
}

/* ---------- Header / Footer ---------- */
function renderHeader() {
  const page = document.body.dataset.page;
  const nav = [
    ["home", "index.html", "Trang chủ"],
    ["shop", "cua-hang.html", "Cửa hàng"],
    ["contact", "#lien-he", "Liên hệ"],
    ["about", "index.html#gioi-thieu", "Giới thiệu"],
  ];
  const el = $("#site-header");
  if (!el) return;
  el.className = "site-header";
  el.innerHTML = `
    <div class="container site-header__inner">
      <button class="nav-toggle" aria-label="Mở menu" aria-expanded="false">${ICON.menu}</button>
      <a class="site-header__logo" href="index.html" aria-label="Paj Lanh - Trang chủ">
        <img src="${IMG}logo.png" alt="Paj Lanh" width="182" height="64">
      </a>
      <nav class="main-nav" aria-label="Menu chính">
        <ul>
          ${nav.map(([key, href, label]) => `<li><a href="${href}" class="${key === page ? "is-active" : ""}">${label}</a></li>`).join("")}
        </ul>
      </nav>
      <div class="header-actions">
        <form class="search" role="search" action="cua-hang.html">
          <input type="search" name="q" placeholder="Tìm kiếm..." aria-label="Tìm kiếm sản phẩm">
          <button type="submit" aria-label="Tìm">${ICON.search}</button>
        </form>
        <a class="icon-btn" href="cua-hang.html?fav=1" aria-label="Sản phẩm yêu thích"><span class="icon">${ICON.heart}</span></a>
        <a class="icon-btn" href="gio-hang.html" aria-label="Giỏ hàng"><span class="icon">${ICON.bag}</span><span class="cart-count"></span></a>
        <a class="icon-btn" href="don-hang.html" aria-label="Tài khoản / đơn hàng"><span class="icon">${ICON.user}</span></a>
      </div>
    </div>`;

  const toggle = $(".nav-toggle", el);
  const menu = $(".main-nav", el);
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  updateCartCount();
}

function renderFooter() {
  const el = $("#site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.id = "lien-he";
  el.innerHTML = `
    <div class="container">
      <div class="site-footer__top">
        <div class="site-footer__brand">
          <img src="${IMG}logo.png" alt="Paj Lanh" width="182" height="64">
          <p>Paj Lanh - Phụ kiện thời trang<br>làm từ vải lanh dân tộc H’Mông</p>
          <div class="socials">
            <a href="#" aria-label="TikTok">${ICON.tiktok}</a>
            <a href="#" aria-label="Facebook">${ICON.facebook}</a>
            <a href="#" aria-label="Instagram">${ICON.instagram}</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Sản phẩm</h4>
          <ul>
            <li><a href="cua-hang.html">Tất cả sản phẩm</a></li>
            <li><a href="san-pham.html?id=hoa-mien-da">Bộ sưu tập mới</a></li>
            <li><a href="index.html#noi-bat">Sản phẩm bán chạy</a></li>
            <li><a href="#">Ưu đãi đặc biệt</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Hỗ trợ</h4>
          <ul>
            <li><a href="#">Chính sách đổi trả</a></li>
            <li><a href="#">Hướng dẫn bảo quản</a></li>
            <li><a href="don-hang.html">Tra cứu đơn hàng</a></li>
            <li><a href="tel:0913438728">Liên hệ: 091-343-8728</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Về Paj Lanh</h4>
          <ul>
            <li><a href="index.html#gioi-thieu">Câu chuyện</a></li>
            <li><a href="index.html#su-menh">Nghệ thuật chế tác</a></li>
            <li><a href="index.html#su-menh">Phát triển bền vững</a></li>
          </ul>
        </div>
        <div class="newsletter">
          <h4>Tham gia cùng Pajlanh</h4>
          <form id="newsletter-form">
            <input type="email" required placeholder="Email" aria-label="Email nhận tin">
            <button type="submit" aria-label="Đăng ký"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg></button>
          </form>
        </div>
      </div>
      <div class="site-footer__bottom">Thôn Hợp Tiến, Xã Lùng Tám, Huyện Quản Bạ, Tỉnh Hà Giang</div>
    </div>`;

  $("#newsletter-form", el).addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast("Cảm ơn bạn đã đăng ký nhận tin từ Paj Lanh!");
  });
}

/* ---------- Thành phần dùng chung ---------- */
function favButton(id) {
  return `<button class="fav-btn ${Fav.has(id) ? "is-on" : ""}" data-fav="${id}" aria-label="Yêu thích">${ICON.heart}</button>`;
}
function addButton(id) {
  return `<button class="btn" data-add="${id}">Thêm vào giỏ hàng <span class="icon--sm">${ICON.bag}</span></button>`;
}

function productCard(p) {
  return `
    <article class="card">
      <a class="card__media" href="san-pham.html?id=${p.id}">
        ${img(p.img, p.name, 'loading="lazy"')}
      </a>
      <div class="card__body">
        <h3 class="card__title"><a href="san-pham.html?id=${p.id}">${p.name}</a></h3>
        <p class="card__desc">${p.short}<br>Mô tả sản phẩm...</p>
        <p class="card__price">${money(p.price)}</p>
        <div class="actions">${addButton(p.id)}${favButton(p.id)}</div>
      </div>
    </article>`;
}

/* Bắt sự kiện chung: thêm giỏ, yêu thích */
document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const id = add.dataset.add;
    const qtyInput = add.dataset.qtyFrom ? $(add.dataset.qtyFrom) : null;
    const qty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
    Cart.add(id, qty);
    toast(`Đã thêm “${findProduct(id).name}” vào giỏ hàng`);
    return;
  }
  const fav = e.target.closest("[data-fav]");
  if (fav) {
    const on = Fav.toggle(fav.dataset.fav);
    $$(`[data-fav="${fav.dataset.fav}"]`).forEach((b) => b.classList.toggle("is-on", on));
    toast(on ? "Đã thêm vào danh sách yêu thích" : "Đã bỏ khỏi danh sách yêu thích");
  }
});

/* ---------- Trang chủ ---------- */
function initHome() {
  const featured = $("#featured-grid");
  if (featured) featured.innerHTML = ["tui-tam-giac", "tui-tote", "tui-pouch"].map((id) => productCard(findProduct(id))).join("");

  const show = $("#showcase");
  if (show) {
    show.innerHTML = ["tui-tam-giac", "tui-tote", "vi-vai", "tui-zip", "tui-pouch"]
      .map((id) => {
        const p = findProduct(id);
        return `
        <div class="showcase__row">
          <a class="showcase__media" href="san-pham.html?id=${p.id}">${img(p.show, `${p.name} kèm hộp quà Hoa Miền Đá`, 'loading="lazy"')}</a>
          <div class="showcase__body">
            <h3>${id === "vi-vai" ? "ví vải" : p.name}</h3>
            <p>${p.desc[0].length > 170 ? p.desc[0].slice(0, 165).trim() + "..." : p.desc[0]}</p>
            <p class="price">${money(p.price)}</p>
            <div class="actions">${addButton(p.id)}${favButton(p.id)}</div>
          </div>
        </div>`;
      })
      .join("");
  }
}

/* ---------- Cửa hàng ---------- */
function initShop() {
  const grid = $("#shop-grid");
  if (!grid) return;
  const params = new URLSearchParams(location.search);
  const q = (params.get("q") || "").trim().toLowerCase();
  const onlyFav = params.get("fav") === "1";

  const catBox = $("#cat-list");
  catBox.innerHTML = CATEGORIES.map(
    (c, i) => `<label class="radio"><input type="radio" name="cat" value="${c.id}" ${i === 0 ? "checked" : ""}> ${c.label}</label>`
  ).join("");

  const minR = $("#price-min");
  const maxR = $("#price-max");
  const minL = $("#price-min-label");
  const maxL = $("#price-max-label");
  const short = (v) => (v >= 1000000 ? (v / 1000000).toString().replace(".", ",") + "tr" : v / 1000 + "k");
  const syncLabels = () => {
    if (+minR.value > +maxR.value) [minR.value, maxR.value] = [maxR.value, minR.value];
    minL.textContent = short(+minR.value);
    maxL.textContent = short(+maxR.value);
  };
  minR.addEventListener("input", syncLabels);
  maxR.addEventListener("input", syncLabels);
  syncLabels();

  let price = [0, Infinity];
  const searchInput = $(".search input");
  if (q && searchInput) searchInput.value = params.get("q");

  const render = () => {
    const cat = $('input[name="cat"]:checked').value;
    const list = PRODUCTS.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        p.price >= price[0] &&
        p.price <= price[1] &&
        (!q || p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)) &&
        (!onlyFav || Fav.has(p.id))
    );
    // Thứ tự giống bản thiết kế
    const order = ["tui-pouch", "vi-vai", "tui-tam-giac", "tui-tote", "meo-vai-01", "meo-vai-02", "tui-zip", "hoa-mien-da"];
    list.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : `<p class="empty-state">${onlyFav ? "Bạn chưa có sản phẩm yêu thích nào." : "Không tìm thấy sản phẩm phù hợp."}</p>`;
  };

  catBox.addEventListener("change", render);
  $("#price-apply").addEventListener("click", () => {
    price = [+minR.value, +maxR.value];
    render();
  });
  if (onlyFav) $("#shop-title").textContent = "Sản phẩm yêu thích";
  render();
}

/* ---------- Chi tiết sản phẩm ---------- */
function initDetail() {
  const root = $("#detail");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id") || "hoa-mien-da";
  const p = findProduct(id) || findProduct("hoa-mien-da");
  const gallery = p.gallery || [p.img, ...(p.show ? [p.show] : [])];
  const title = p.fullName || p.name;
  document.title = `${title} | Paj Lanh`;
  $("#crumb-current").textContent = p.category === "combo" ? "Bộ sưu tập Hoa Miền Đá" : p.name;

  root.innerHTML = `
    <div class="gallery">
      <div class="gallery__main">${img(gallery[0], title, 'id="gallery-main"')}</div>
      ${gallery.length > 1 ? `<div class="gallery__thumbs">
        ${gallery.slice(p.gallery ? 1 : 0).map((g, i) => `<button class="${!p.gallery && i === 0 ? "is-active" : ""}" data-src="${g}" aria-label="Xem ảnh ${i + 1}">${img(g)}</button>`).join("")}
      </div>` : ""}
    </div>
    <div class="detail__info">
      <h1>${title}</h1>
      <div class="detail__desc">${p.desc.map((d) => `<p>${d}</p>`).join("")}</div>
      <div class="rating"><span class="stars">${ICON.star.repeat(5)}</span> (22 đánh giá)</div>
      <p class="detail__price">${money(p.price)}</p>
      <div class="buy-row">
        <div class="qty">
          <button type="button" data-step="-1" aria-label="Giảm">${ICON.minus}</button>
          <input id="qty" type="number" min="1" value="1" aria-label="Số lượng">
          <button type="button" data-step="1" aria-label="Tăng">${ICON.plus}</button>
        </div>
        <div class="actions">
          <button class="btn" data-add="${p.id}" data-qty-from="#qty">Thêm vào giỏ hàng <span class="icon--sm">${ICON.bag}</span></button>
          ${favButton(p.id)}
        </div>
      </div>
      <div class="info-box">
        <h3>Thông tin sản phẩm</h3>
        <dl>
          <dd>Mã hàng: ${p.sku}</dd><dd>Loại hàng: thời trang</dd>
          <dd>Chất liệu: vải lanh</dd><dd>NSX: 12/12/2026</dd>
        </dl>
      </div>
    </div>`;

  $$(".gallery__thumbs button", root).forEach((b) =>
    b.addEventListener("click", () => {
      $$(".gallery__thumbs button", root).forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      const main = $("#gallery-main");
      const [w, h] = IMG_SIZE[b.dataset.src] || [];
      main.src = IMG + b.dataset.src;
      if (w) { main.width = w; main.height = h; }
    })
  );
  $$(".qty [data-step]", root).forEach((b) =>
    b.addEventListener("click", () => {
      const input = $("#qty");
      input.value = Math.max(1, (parseInt(input.value, 10) || 1) + +b.dataset.step);
    })
  );

  $$("[data-stars]").forEach((s) => (s.innerHTML = ICON.star.repeat(5)));

  const related = $("#related-grid");
  if (related) {
    related.innerHTML = PRODUCTS.filter((x) => x.id !== p.id && ["tui-tam-giac", "tui-tote", "vi-vai", "tui-pouch"].includes(x.id))
      .slice(0, 3)
      .map((x) => productCard({ ...x, name: x.id === "vi-vai" ? "Ví vải" : x.name }))
      .join("");
  }
}

/* ---------- Giỏ hàng ---------- */
function initCart() {
  const body = $("#cart-body");
  if (!body) return;
  let discount = 0;

  const render = () => {
    const items = Cart.items();
    if (!items.length) {
      body.innerHTML = `<tr><td colspan="5" class="cart-empty">Giỏ hàng đang trống. <a href="cua-hang.html">Tiếp tục mua sắm</a></td></tr>`;
    } else {
      body.innerHTML = items
        .map(({ id, qty }) => {
          const p = findProduct(id);
          const label = p.category === "combo" ? p.name : `${p.name} - Hoa Miền Đá`;
          return `
          <tr>
            <td class="cart-product">
              <div class="cart-product__inner">
                <a class="cart-product__img" href="san-pham.html?id=${p.id}">${img(p.cartImg || p.img, p.name)}</a>
                <a href="san-pham.html?id=${p.id}">${label}</a>
              </div>
            </td>
            <td data-label="Giá">${money(p.price)}</td>
            <td>
              <div class="qty">
                <button type="button" data-cart-step="-1" data-id="${id}" aria-label="Giảm">${ICON.minus}</button>
                <input type="number" min="1" value="${qty}" data-cart-qty="${id}" aria-label="Số lượng ${p.name}">
                <button type="button" data-cart-step="1" data-id="${id}" aria-label="Tăng">${ICON.plus}</button>
              </div>
            </td>
            <td data-label="Tổng">${money(p.price * qty)}</td>
            <td><button class="cart-remove" data-remove="${id}">Xóa</button></td>
          </tr>`;
        })
        .join("");
    }
    const sub = Cart.subtotal();
    $("#cart-total").textContent = money(Math.max(0, sub - discount));
    $("#checkout").disabled = !items.length;
  };

  body.addEventListener("click", (e) => {
    const step = e.target.closest("[data-cart-step]");
    if (step) {
      const it = Cart.items().find((x) => x.id === step.dataset.id);
      Cart.setQty(it.id, it.qty + +step.dataset.cartStep);
      render();
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) {
      Cart.remove(rm.dataset.remove);
      render();
      toast("Đã xóa sản phẩm khỏi giỏ hàng");
    }
  });
  body.addEventListener("change", (e) => {
    const inp = e.target.closest("[data-cart-qty]");
    if (inp) {
      Cart.setQty(inp.dataset.cartQty, parseInt(inp.value, 10) || 1);
      render();
    }
  });

  $("#coupon-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = $("#coupon").value.trim().toUpperCase();
    const msg = $("#coupon-msg");
    if (code === "PAJLANH10") {
      discount = Math.round(Cart.subtotal() * 0.1);
      msg.textContent = `Áp dụng thành công: giảm ${money(discount)} (10%).`;
    } else {
      discount = 0;
      msg.textContent = code ? "Mã giảm giá không hợp lệ. Thử mã PAJLANH10." : "";
    }
    render();
  });

  $("#checkout").addEventListener("click", () => {
    const items = Cart.items();
    if (!items.length) return;
    store.set("pajlanh-last-order", { items, discount, date: new Date().toISOString() });
    Cart.save([]);
    location.href = "don-hang.html?moi=1";
  });

  render();
}

/* ---------- Đơn hàng ---------- */
function initOrders() {
  const box = $("#order-content");
  if (!box) return;
  const last = store.get("pajlanh-last-order", null);
  const isNew = new URLSearchParams(location.search).get("moi") === "1";
  if (isNew) toast("Đặt hàng thành công! Đơn hàng đang được chuẩn bị.");

  // Dữ liệu mẫu theo thiết kế (hoặc đơn vừa đặt)
  const items = last ? last.items : [{ id: "hoa-mien-da", qty: 1 }, { id: "vi-vai", qty: 1 }];
  const discount = last ? last.discount : 0;
  const ordered = last ? new Date(last.date) : new Date(2026, 11, 9);
  const expected = new Date(ordered.getTime() + 3 * 864e5);
  const fmt = (d) => d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  const sub = items.reduce((s, it) => s + findProduct(it.id).price * it.qty, 0);

  const prepared = `
    <div class="order-section">
      <h3>Thông tin đơn hàng</h3>
      <div class="order-meta">
        <div>Ngọc Quý (+84)123-113-366<br>36, Nguyễn Xiển, Thủ Đức, HCM</div>
        <div>Ngày đặt: ${fmt(ordered)}<br>Ngày nhận dự kiến: ${fmt(expected)}</div>
      </div>
    </div>
    <div class="order-section">
      <table class="order-items">
        <thead><tr><th></th><th style="text-align:left;padding-left:30px">Tên sản phẩm</th><th>Số lượng</th><th>Thành Tiền</th></tr></thead>
        <tbody>
          ${items.map(({ id, qty }) => {
            const p = findProduct(id);
            return `<tr><td>${img(p.img, p.name)}</td><td>${p.category === "combo" ? p.name : p.name + " - Hoa Miền Đá"}</td><td>${qty}</td><td>${money(p.price * qty)}</td></tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>
    <div class="order-section">
      <div class="order-total">
        <div class="order-total__row"><span>Giá sản phẩm</span><span>${money(sub)}</span></div>
        ${discount ? `<div class="order-total__row"><span>Giảm giá</span><span>-${money(discount)}</span></div>` : ""}
        <div class="order-total__row"><span>Vận chuyển</span><span>${money(SHIPPING)}</span></div>
        <hr>
        <div class="order-total__row"><span>Tổng</span><span>${money(sub - discount + SHIPPING)}</span></div>
      </div>
    </div>`;

  const empty = (t) => `<div class="order-section order-empty">${t}</div>`;
  const tabs = {
    prep: prepared,
    ship: empty("Hiện chưa có đơn hàng nào đang giao."),
    done: empty("Bạn chưa có đơn hàng nào đã giao. <a href='cua-hang.html' style='text-decoration:underline'>Mua sắm ngay</a>"),
  };
  const show = (key) => {
    $$(".order-tabs button").forEach((b) => b.classList.toggle("is-active", b.dataset.tab === key));
    box.innerHTML = tabs[key];
  };
  $$(".order-tabs button").forEach((b) => b.addEventListener("click", () => show(b.dataset.tab)));
  show("prep");
}

/* ---------- Khởi động ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initHome();
  initShop();
  initDetail();
  initCart();
  initOrders();
});
