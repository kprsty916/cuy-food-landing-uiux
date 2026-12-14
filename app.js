// ============================================================================
// DATA 9 MENU
// ============================================================================
const MENU_ITEMS = [
    {
        id: 1,
        name: "Ayam Bakar Madu",
        category: "utama",
        prepTime: "15–20 mnt",
        price: 28000,
        rating: "4.9",
        badge: "Terlaris",
        desc: "Ayam kampung pilihan dibakar dengan olesan madu dan rempah gurih, lengkap dengan sambal terasi.",
        img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=75",
    },
    {
        id: 2,
        name: "Mie Goreng Spesial",
        category: "utama",
        prepTime: "10–15 mnt",
        price: 22000,
        rating: "4.8",
        badge: "Diskon 15%",
        desc: "Mie kenyal dimasak api besar bersama telur, sawi hijau, suwiran ayam, dan bawang goreng.",
        img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=75",
    },
    {
        id: 3,
        name: "Nasi Goreng Kampung",
        category: "utama",
        prepTime: "10–15 mnt",
        price: 24000,
        rating: "4.8",
        badge: "",
        desc: "Nasi goreng berbumbu kencur, cabai rawit, dan teri medan dengan telur mata sapi hangat.",
        img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=75",
    },
    {
        id: 4,
        name: "Tahu Crispy Lada Garam",
        category: "camilan",
        prepTime: "10 mnt",
        price: 15000,
        rating: "4.7",
        badge: "Favorit",
        desc: "Potongan tahu renyah di luar dan lembut di dalam, ditumis bersama bawang putih dan cabai garam.",
        img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=75",
    },
    {
        id: 5,
        name: "Kentang Goreng Keju",
        category: "camilan",
        prepTime: "8–12 mnt",
        price: 17000,
        rating: "4.7",
        badge: "",
        desc: "Kentang potong tebal digoreng keemasan dengan taburan bumbu keju gurih dan saus cocolan.",
        img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=75",
    },
    {
        id: 6,
        name: "Dimsum Ayam Kukus",
        category: "camilan",
        prepTime: "10–12 mnt",
        price: 19000,
        rating: "4.9",
        badge: "Baru",
        desc: "Empat potong dimsum ayam lembut dengan topping wortel dan saus cabai racikan rumah.",
        img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=75",
    },
    {
        id: 7,
        name: "Es Teh Lemon Segar",
        category: "minuman",
        prepTime: "5 mnt",
        price: 10000,
        rating: "4.8",
        badge: "",
        desc: "Seduhan teh pilihan dingin dengan perasan lemon asli yang menyegarkan dahaga.",
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=75",
    },
    {
        id: 8,
        name: "Es Kopi Susu Gula Aren",
        category: "minuman",
        prepTime: "5 mnt",
        price: 16000,
        rating: "4.9",
        badge: "Terlaris",
        desc: "Perpaduan espresso, susu segar dingin, dan manis legit gula aren asli.",
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=75",
    },
    {
        id: 9,
        name: "Jus Mangga Harum Manis",
        category: "minuman",
        prepTime: "5 mnt",
        price: 14000,
        rating: "4.7",
        badge: "",
        desc: "Buah mangga matang pilihan yang dihaluskan dingin tanpa pemanis buatan berlebih.",
        img: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=75",
    },
];

const CATEGORY_LABELS = {
    utama: "Menu Utama",
    camilan: "Camilan",
    minuman: "Minuman",
};

// ============================================================================
// STATE APLIKASI
// ============================================================================
let activeCategory = "all";
let searchQuery = "";
let cart = [];
let discountRate = 0;
let deliveryAddress = "Jl. Anggrek No. 12, Ilir Barat I";

// ============================================================================
// REFERENSI ELEMEN DOM
// ============================================================================
const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const tabButtons = document.querySelectorAll(".tab-btn");
const cartBadge = document.getElementById("cartBadge");
const btnOpenCart = document.getElementById("btnOpenCart");
const btnCloseCart = document.getElementById("btnCloseCart");
const cartModal = document.getElementById("cartModal");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartItemCountLabel = document.getElementById("cartItemCountLabel");
const btnReloadCatalog = document.getElementById("btnReloadCatalog");

const deliveryAddressDisplay = document.getElementById("deliveryAddressDisplay");
const btnEditAddress = document.getElementById("btnEditAddress");
const addressEditor = document.getElementById("addressEditor");
const addressInput = document.getElementById("addressInput");
const btnSaveAddress = document.getElementById("btnSaveAddress");
const btnCancelAddress = document.getElementById("btnCancelAddress");

const voucherSection = document.getElementById("voucherSection");
const voucherInput = document.getElementById("voucherInput");
const btnApplyVoucher = document.getElementById("btnApplyVoucher");
const voucherFeedback = document.getElementById("voucherFeedback");
const btnCheckout = document.getElementById("btnCheckout");
const checkoutSpinner = document.getElementById("checkoutSpinner");
const checkoutLabel = document.getElementById("checkoutLabel");
const checkoutSuccess = document.getElementById("checkoutSuccess");

// Kontrol Video Iklan 2D
const adScreen = document.getElementById("adScreen");
const btnToggleAdPlay = document.getElementById("btnToggleAdPlay");
const adPlayLabel = document.getElementById("adPlayLabel");
const btnRestartAd = document.getElementById("btnRestartAd");
const adCaptionText = document.getElementById("adCaptionText");

let adPaused = false;
let captionInterval = null;
const AD_CAPTIONS = [
    "1. Dimasak Hangat & Segar Saat Pesanan Masuk",
    "2. Dikemas Higienis Siap Diantar ke Lokasi Anda",
    "3. Tiba Cepat · Gunakan Kode HEMAT10 Saat Checkout",
];

function startAdCaptionCycle() {
    clearInterval(captionInterval);
    let step = 0;
    if (adCaptionText) adCaptionText.textContent = AD_CAPTIONS[0];
    captionInterval = setInterval(() => {
        if (adPaused) return;
        step = (step + 1) % AD_CAPTIONS.length;
        if (adCaptionText) adCaptionText.textContent = AD_CAPTIONS[step];
    }, 1350);
}

if (btnToggleAdPlay && adScreen && adPlayLabel) {
    btnToggleAdPlay.addEventListener("click", () => {
        adPaused = !adPaused;
        adScreen.classList.toggle("paused", adPaused);
        adPlayLabel.textContent = adPaused ? "Putar Iklan" : "Jeda Iklan";
    });
}

if (btnRestartAd && adScreen && adPlayLabel) {
    btnRestartAd.addEventListener("click", () => {
        adPaused = false;
        adScreen.classList.remove("paused");
        adPlayLabel.textContent = "Jeda Iklan";

        const animatedEls = adScreen.querySelectorAll(".ad-node, .ad-runner, .ad-progress-fill");
        animatedEls.forEach((el) => {
            el.style.animation = "none";
            void el.offsetWidth;
            el.style.animation = "";
        });
        startAdCaptionCycle();
    });
}

startAdCaptionCycle();

// ============================================================================
// UTILITAS FORMAT RUPIAH
// ============================================================================
function formatRupiah(amount) {
    return "Rp " + Math.round(amount).toLocaleString("id-ID");
}

function escapeHtml(str) {
    return str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

// ============================================================================
// SKELETON SCREEN
// ============================================================================
function renderSkeletons(count = 6) {
    menuGrid.innerHTML = Array.from({ length: count })
        .map(
            () => `
      <div class="card" aria-hidden="true">
        <div class="skeleton-box skeleton-img"></div>
        <div class="card-body">
          <div class="skeleton-box skeleton-line short"></div>
          <div class="skeleton-box skeleton-line medium"></div>
          <div class="skeleton-box skeleton-line"></div>
        </div>
      </div>
    `,
        )
        .join("");
}

// ============================================================================
// RENDER KATALOG MENU
// ============================================================================
function getFilteredMenu() {
    return MENU_ITEMS.filter((item) => {
        const matchCategory = activeCategory === "all" || item.category === activeCategory;
        const q = searchQuery.trim().toLowerCase();
        const matchSearch =
            !q ||
            item.name.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q) ||
            CATEGORY_LABELS[item.category].toLowerCase().includes(q);
        return matchCategory && matchSearch;
    });
}

function renderMenu() {
    const items = getFilteredMenu();

    if (items.length === 0) {
        menuGrid.innerHTML = `
      <div class="empty-state">
        <p>Tidak ada menu yang cocok dengan filter atau pencarian Anda.</p>
      </div>
    `;
        return;
    }

    menuGrid.innerHTML = items
        .map(
            (item) => `
      <article class="card" data-id="${item.id}">
        <div class="card-media">
          <img src="${item.img}" alt="${escapeHtml(item.name)}" loading="lazy" />
          ${item.badge ? `<span class="promo-badge">${escapeHtml(item.badge)}</span>` : ""}
          <span class="rating-pill">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>${item.rating}</span>
          </span>
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <span>${CATEGORY_LABELS[item.category]}</span>
            <span>${item.prepTime}</span>
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p class="card-desc">${escapeHtml(item.desc)}</p>
          <div class="card-footer">
            <span class="price">${formatRupiah(item.price)}</span>
            <button type="button" class="btn-add-circle" data-add-id="${item.id}" aria-label="Tambah ${escapeHtml(item.name)} ke keranjang">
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

// ============================================================================
// ANIMASI ITEM MELUNCUR KE KERANJANG (FLY-TO-CART)
// ============================================================================
function animateFlyToCart(buttonEl) {
    const card = buttonEl.closest(".card");
    const cardImg = card ? card.querySelector(".card-media img") : null;
    if (!btnOpenCart || !cardImg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const startRect = cardImg.getBoundingClientRect();
    const endRect = btnOpenCart.getBoundingClientRect();

    const flyingImg = document.createElement("img");
    flyingImg.src = cardImg.src;
    flyingImg.alt = "";
    flyingImg.className = "fly-to-cart-item";

    const startX = startRect.left + startRect.width / 2 - 24;
    const startY = startRect.top + startRect.height / 2 - 24;
    flyingImg.style.left = `${startX}px`;
    flyingImg.style.top = `${startY}px`;
    flyingImg.style.opacity = "1";

    document.body.appendChild(flyingImg);

    const deltaX = endRect.left + endRect.width / 2 - 24 - startX;
    const deltaY = endRect.top + endRect.height / 2 - 24 - startY;

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            flyingImg.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.25) rotate(18deg)`;
            flyingImg.style.opacity = "0.15";
        });
    });

    setTimeout(() => {
        flyingImg.remove();
    }, 660);
}

// ============================================================================
// LOGIKA KERANJANG & ALAMAT
// ============================================================================
function triggerBadgePop() {
    cartBadge.classList.remove("animate-pop");
    void cartBadge.offsetWidth;
    cartBadge.classList.add("animate-pop");
}

function updateCartBadge() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = String(totalQty);
    if (cartItemCountLabel) {
        cartItemCountLabel.textContent = `${totalQty} item dipilih`;
    }
}

function addToCart(id) {
    const menuItem = MENU_ITEMS.find((m) => m.id === id);
    if (!menuItem) return;

    const existing = cart.find((c) => c.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...menuItem, qty: 1 });
    }

    updateCartBadge();
    triggerBadgePop();
    if (cartModal.classList.contains("open")) {
        renderCartModal();
    }
}

function changeQty(id, delta) {
    const target = cart.find((c) => c.id === id);
    if (!target) return;

    target.qty += delta;
    if (target.qty <= 0) {
        cart = cart.filter((c) => c.id !== id);
    }
    updateCartBadge();
    renderCartModal();
}

function removeItem(id) {
    cart = cart.filter((c) => c.id !== id);
    updateCartBadge();
    renderCartModal();
}

function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    return subtotal * (1 - discountRate);
}

function renderAddressDisplay() {
    if (deliveryAddressDisplay) {
        deliveryAddressDisplay.textContent = deliveryAddress;
    }
}

function openAddressEditor() {
    if (!addressEditor || !addressInput) return;
    addressInput.value = deliveryAddress;
    addressInput.classList.remove("input-error");
    addressEditor.classList.add("open");
    addressInput.focus();
}

function closeAddressEditor() {
    if (!addressEditor || !addressInput) return;
    addressEditor.classList.remove("open");
    addressInput.classList.remove("input-error");
}

function saveAddress() {
    if (!addressInput) return;
    const trimmed = addressInput.value.trim();
    if (!trimmed) {
        addressInput.classList.remove("input-error");
        void addressInput.offsetWidth;
        addressInput.classList.add("input-error");
        addressInput.focus();
        return;
    }
    deliveryAddress = trimmed;
    renderAddressDisplay();
    closeAddressEditor();
}

function renderCartModal() {
    renderAddressDisplay();

    if (cart.length === 0) {
        cartList.innerHTML = `<li class="empty-cart">Keranjang masih kosong. Yuk pilih menu favorit Anda!</li>`;
    } else {
        cartList.innerHTML = cart
            .map(
                (item) => `
        <li class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-title">${escapeHtml(item.name)}</div>
            <div class="cart-item-price">${formatRupiah(item.price * item.qty)}</div>
          </div>
          <div class="cart-item-controls">
            <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Kurangi jumlah">−</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Tambah jumlah">+</button>
            <button type="button" class="btn-remove-item" data-remove-id="${item.id}" aria-label="Hapus ${escapeHtml(item.name)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6M14 11v6" />
              </svg>
            </button>
          </div>
        </li>
      `,
            )
            .join("");
    }

    cartTotal.textContent = formatRupiah(calculateTotal());
}

function openCartModal() {
    checkoutSuccess.classList.remove("active");
    cartList.style.display = "block";
    if (voucherSection) voucherSection.style.display = "block";
    closeAddressEditor();
    renderCartModal();
    cartModal.classList.add("open");
}

function closeCartModal() {
    cartModal.classList.remove("open");
    closeAddressEditor();
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================
menuGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (!addBtn) return;
    const id = Number(addBtn.getAttribute("data-add-id"));
    animateFlyToCart(addBtn);
    addToCart(id);
});

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        tabButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.getAttribute("data-category");

        menuGrid.classList.add("fading");
        setTimeout(() => {
            renderMenu();
            menuGrid.classList.remove("fading");
        }, 140);
    });
});

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
});

btnReloadCatalog.addEventListener("click", () => {
    renderSkeletons(6);
    setTimeout(() => {
        renderMenu();
    }, 500);
});

btnOpenCart.addEventListener("click", openCartModal);
btnCloseCart.addEventListener("click", closeCartModal);

cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
        closeCartModal();
    }
});

if (btnEditAddress) btnEditAddress.addEventListener("click", openAddressEditor);
if (btnCancelAddress) btnCancelAddress.addEventListener("click", closeAddressEditor);
if (btnSaveAddress) btnSaveAddress.addEventListener("click", saveAddress);

cartList.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) {
        const id = Number(qtyBtn.getAttribute("data-qty-id"));
        const delta = Number(qtyBtn.getAttribute("data-delta"));
        changeQty(id, delta);
        return;
    }

    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) {
        const id = Number(removeBtn.getAttribute("data-remove-id"));
        removeItem(id);
    }
});

btnApplyVoucher.addEventListener("click", () => {
    const code = voucherInput.value.trim().toUpperCase();
    voucherInput.classList.remove("input-error");
    voucherFeedback.className = "feedback-text";

    if (code === "HEMAT10") {
        discountRate = 0.1;
        voucherFeedback.textContent = "Kode HEMAT10 berhasil diterapkan (diskon 10%).";
        voucherFeedback.classList.add("success");
        cartTotal.textContent = formatRupiah(calculateTotal());
    } else {
        discountRate = 0;
        voucherFeedback.textContent = "Kode promo tidak valid. Coba gunakan HEMAT10.";
        voucherFeedback.classList.add("error");
        void voucherInput.offsetWidth;
        voucherInput.classList.add("input-error");
        cartTotal.textContent = formatRupiah(calculateTotal());
    }
});

btnCheckout.addEventListener("click", () => {
    if (cart.length === 0) {
        voucherFeedback.className = "feedback-text error";
        voucherFeedback.textContent = "Tambahkan minimal 1 menu sebelum melakukan pemesanan.";
        return;
    }

    btnCheckout.disabled = true;
    checkoutSpinner.classList.add("active");
    checkoutLabel.textContent = "Memproses...";

    setTimeout(() => {
        btnCheckout.disabled = false;
        checkoutSpinner.classList.remove("active");
        checkoutLabel.textContent = "Pesan Sekarang";

        cart = [];
        discountRate = 0;
        voucherInput.value = "";
        voucherFeedback.textContent = "";
        updateCartBadge();

        cartList.style.display = "none";
        if (voucherSection) voucherSection.style.display = "none";
        cartTotal.textContent = formatRupiah(0);
        checkoutSuccess.classList.add("active");
    }, 900);
});

// ============================================================================
// INISIALISASI AWAL
// ============================================================================
renderSkeletons(6);
setTimeout(() => {
    renderMenu();
}, 450);
