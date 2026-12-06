const MENU_ITEMS = [
    {
        id: 1,
        name: "Nasi Ayam Bakar Madu",
        category: "utama",
        categoryLabel: "Menu Utama",
        price: 25000,
        rating: "4.9",
        prepTime: "20 mnt",
        badge: "Terlaris",
        desc: "Ayam bakar olesan madu hutan dengan lalapan segar dan sambal terasi.",
        img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 2,
        name: "Mie Goreng Jawa Spesial",
        category: "utama",
        categoryLabel: "Menu Utama",
        price: 22000,
        rating: "4.8",
        prepTime: "15 mnt",
        badge: "Diskon 15%",
        desc: "Mie telur dimasak dengan suwiran ayam kampung, sawi hijau, dan telur.",
        img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 3,
        name: "Nasi Goreng Kampung",
        category: "utama",
        categoryLabel: "Menu Utama",
        price: 21000,
        rating: "4.8",
        prepTime: "15 mnt",
        badge: "",
        desc: "Nasi goreng bumbu terasi dengan telur mata sapi, acar, dan kerupuk udang.",
        img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 4,
        name: "Soto Ayam Lamongan",
        category: "utama",
        categoryLabel: "Menu Utama",
        price: 23000,
        rating: "4.9",
        prepTime: "18 mnt",
        badge: "Favorit",
        desc: "Kuah kaldu kuning gurih dengan taburan koya renyah dan suwiran ayam.",
        img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 5,
        name: "Sate Ayam Bumbu Kacang",
        category: "utama",
        categoryLabel: "Menu Utama",
        price: 27000,
        rating: "4.9",
        prepTime: "25 mnt",
        badge: "",
        desc: "10 tusuk sate daging ayam panggang dengan siraman saus kacang lembut.",
        img: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 6,
        name: "Tahu Crispy Lada Garam",
        category: "camilan",
        categoryLabel: "Camilan",
        price: 14000,
        rating: "4.7",
        prepTime: "12 mnt",
        badge: "",
        desc: "Potongan tahu renyah ditumis dengan bawang putih cincang dan cabai.",
        img: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 7,
        name: "Pisang Goreng Wijen Madu",
        category: "camilan",
        categoryLabel: "Camilan",
        price: 15000,
        rating: "4.8",
        prepTime: "12 mnt",
        badge: "Baru",
        desc: "Pisang kepok matang balut tepung renyah bertabur wijen dan madu.",
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 8,
        name: "Es Teh Lemon Segar",
        category: "minuman",
        categoryLabel: "Minuman",
        price: 9000,
        rating: "4.8",
        prepTime: "5 mnt",
        badge: "",
        desc: "Seduhan teh hitam pilihan dengan perasan lemon asli dan es batu kristal.",
        img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 9,
        name: "Es Kopi Susu Gula Aren",
        category: "minuman",
        categoryLabel: "Minuman",
        price: 16000,
        rating: "4.9",
        prepTime: "7 mnt",
        badge: "Terlaris",
        desc: "Perpaduan espresso house blend, susu segar, dan gula aren organik.",
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
    },
];

let currentCategory = "all";
let searchQuery = "";
let cart = [];
let discountRate = 0;
let deliveryAddress = "Jl. Anggrek No. 12, Ilir Barat I"; // new update

const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const cartBadge = document.getElementById("cartBadge");
const cartItemCountLabel = document.getElementById("cartItemCountLabel");
const cartModal = document.getElementById("cartModal");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const voucherSection = document.getElementById("voucherSection");
const voucherInput = document.getElementById("voucherInput");
const voucherFeedback = document.getElementById("voucherFeedback");
const btnCheckout = document.getElementById("btnCheckout");
const checkoutSpinner = document.getElementById("checkoutSpinner");
const checkoutLabel = document.getElementById("checkoutLabel");
const checkoutSuccess = document.getElementById("checkoutSuccess");
const deliveryAddressDisplay = document.getElementById("deliveryAddressDisplay"); // new update
const btnEditAddress = document.getElementById("btnEditAddress");
const addressEditor = document.getElementById("addressEditor");
const addressInput = document.getElementById("addressInput");
const btnSaveAddress = document.getElementById("btnSaveAddress");
const btnCancelAddress = document.getElementById("btnCancelAddress");

function formatRupiah(num) {
    return "Rp " + num.toLocaleString("id-ID");
}

function renderSkeletons(count = 6) {
    menuGrid.innerHTML = Array.from(
        { length: count },
        () => `
    <article class="card" aria-hidden="true">
      <div class="skeleton-box skeleton-img"></div>
      <div class="card-body">
        <div class="skeleton-box skeleton-line short"></div>
        <div class="skeleton-box skeleton-line medium"></div>
        <div class="skeleton-box skeleton-line"></div>
      </div>
    </article>
  `,
    ).join("");
}

function renderMenu() {
    const filtered = MENU_ITEMS.filter((item) => {
        const matchCategory = currentCategory === "all" || item.category === currentCategory;
        const matchSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
        menuGrid.innerHTML = `
      <div class="empty-state">
        Menu tidak ditemukan untuk kata kunci tersebut. Coba ubah pencarian atau kategori.
      </div>
    `;
        return;
    }

    menuGrid.innerHTML = filtered
        .map(
            (item) => `
    <article class="card">
      <div class="card-media">
        <img src="${item.img}" alt="${item.name}" loading="lazy" width="600" height="400" />
        ${item.badge ? `<span class="promo-badge">${item.badge}</span>` : ""}
        <span class="rating-pill" aria-label="Rating ${item.rating}">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span>${item.rating}</span>
        </span>
      </div>
      <div class="card-body">
        <div class="card-meta-row">
          <span>${item.categoryLabel}</span>
          <span>${item.prepTime}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="card-desc">${item.desc}</p>
        <div class="card-footer">
          <span class="price">${formatRupiah(item.price)}</span>
          <button type="button" class="btn-add-circle" onclick="addToCart(${item.id})" aria-label="Tambah ${item.name} ke keranjang">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  `,
        )
        .join("");
}

function loadCatalogWithSkeleton() {
    renderSkeletons(6);
    setTimeout(() => {
        renderMenu();
    }, 500);
}

window.addToCart = function (id) {
    const found = MENU_ITEMS.find((item) => item.id === id);
    if (!found) return;

    const existing = cart.find((entry) => entry.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...found, qty: 1 });
    }

    updateCartBadge(true);
};

window.changeItemQty = function (id, delta) {
    const index = cart.findIndex((item) => item.id === id);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    updateCartBadge(false);
    renderCartModal();
};

window.removeFromCart = function (id) {
    cart = cart.filter((item) => item.id !== id);
    updateCartBadge(false);
    renderCartModal();
};

function updateCartBadge(animate = false) {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalQty;
    cartItemCountLabel.textContent = `${totalQty} item dipilih`;

    if (animate) {
        cartBadge.classList.remove("animate-pop");
        void cartBadge.offsetWidth;
        cartBadge.classList.add("animate-pop");
    }
}

function renderCartModal() {
    checkoutSuccess.classList.remove("active");
    cartList.style.display = "block";
    voucherSection.style.display = "block";

    if (cart.length === 0) {
        cartList.innerHTML = `<li class="empty-cart">Keranjang masih kosong. Silakan pilih menu terlebih dahulu.</li>`;
        cartTotal.textContent = formatRupiah(0);
        return;
    }

    cartList.innerHTML = cart
        .map(
            (item) => `
    <li class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">${formatRupiah(item.price)} &times; ${item.qty} = <strong>${formatRupiah(item.price * item.qty)}</strong></div>
      </div>

      <div class="cart-item-controls">
        <button type="button" class="qty-btn" onclick="changeItemQty(${item.id}, -1)" aria-label="Kurangi jumlah ${item.name}">-</button>
        <span class="qty-value">${item.qty}</span>
        <button type="button" class="qty-btn" onclick="changeItemQty(${item.id}, 1)" aria-label="Tambah jumlah ${item.name}">+</button>

        <button type="button" class="btn-remove-item" onclick="removeFromCart(${item.id})" title="Hapus item" aria-label="Hapus ${item.name} dari keranjang">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>
    </li>
  `,
        )
        .join("");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const finalTotal = Math.round(subtotal * (1 - discountRate));
    cartTotal.textContent = formatRupiah(finalTotal);
}

// Event Ubah Alamat Pengantaran
btnEditAddress.addEventListener("click", () => {
    addressInput.value = deliveryAddress;
    addressEditor.classList.add("open");
    addressInput.focus();
});

btnCancelAddress.addEventListener("click", () => {
    addressEditor.classList.remove("open");
});

btnSaveAddress.addEventListener("click", () => {
    const updated = addressInput.value.trim();
    if (!updated) {
        addressInput.classList.add("input-error");
        setTimeout(() => addressInput.classList.remove("input-error"), 350);
        return;
    }
    deliveryAddress = updated;
    deliveryAddressDisplay.textContent = deliveryAddress;
    addressEditor.classList.remove("open");
});

// Event Filter Kategori
document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;

        menuGrid.classList.add("fading");
        setTimeout(() => {
            renderMenu();
            menuGrid.classList.remove("fading");
        }, 140);
    });
});

// Event Pencarian
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderMenu();
});

// Event Muat Ulang Skeleton
document.getElementById("btnReloadCatalog").addEventListener("click", () => {
    loadCatalogWithSkeleton();
});

// Event Modal Keranjang
document.getElementById("btnOpenCart").addEventListener("click", () => {
    renderCartModal();
    cartModal.classList.add("open");
});

document.getElementById("btnCloseCart").addEventListener("click", () => {
    cartModal.classList.remove("open");
});

cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove("open");
    }
});

// Event Voucher
document.getElementById("btnApplyVoucher").addEventListener("click", () => {
    const code = voucherInput.value.trim().toUpperCase();
    voucherInput.classList.remove("input-error");
    voucherFeedback.className = "feedback-text";

    if (code === "GOKIL99") {
        discountRate = 0.1;
        voucherFeedback.textContent = "Kode promo GOKIL99 berhasil diterapkan (diskon 10%).";
        voucherFeedback.classList.add("success");
        renderCartModal();
    } else {
        discountRate = 0;
        void voucherInput.offsetWidth;
        voucherInput.classList.add("input-error");
        voucherFeedback.textContent = "Kode promo tidak valid. Coba gunakan GOKIL99.";
        voucherFeedback.classList.add("error");
        renderCartModal();
    }
});

// Event Checkout
btnCheckout.addEventListener("click", () => {
    if (cart.length === 0) {
        voucherFeedback.textContent = "Tambahkan minimal satu menu sebelum memesan.";
        voucherFeedback.className = "feedback-text error";
        return;
    }

    btnCheckout.disabled = true;
    checkoutSpinner.classList.add("active");
    checkoutLabel.textContent = "Memproses...";

    setTimeout(() => {
        checkoutSpinner.classList.remove("active");
        checkoutLabel.textContent = "Pesan Sekarang";
        btnCheckout.disabled = false;

        cartList.style.display = "none";
        voucherSection.style.display = "none";
        checkoutSuccess.innerHTML = `
      <svg width="48" height="48" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle cx="22" cy="22" r="19" stroke="#15803d" stroke-width="2.5" />
        <path class="check-path" d="M13 22.5 L19.5 29 L31 15" stroke="#15803d" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <p class="success-title">Pesanan Berhasil Dibuat</p>
      <p class="success-desc">Diantar ke: <strong>${deliveryAddress}</strong>. Estimasi tiba 25 menit.</p>
    `;
        checkoutSuccess.classList.add("active");

        cart = [];
        discountRate = 0;
        voucherInput.value = "";
        voucherFeedback.textContent = "";
        cartTotal.textContent = formatRupiah(0);
        updateCartBadge(false);
    }, 900);
});

loadCatalogWithSkeleton();
