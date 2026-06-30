// ================================================
// LOKAL MARKET APP - JAVASCRIPT KOD
// ================================================

/* Mahsulot Ma'lumot Bazasi - barcha mahsulotlarni o'z ichiga oladi */
const db = [
    { id: 1, name: "Olma (1kg)", price: 15000, category: "mevalar", img: "./image.png" },
    { id: 2, name: "Uzum (1kg)", price: 25000, category: "mevalar", img: "./image copy 2.png" },
    { id: 3, name: "Apelsin (1kg)", price: 18000, category: "mevalar", img: "./image copy 3.png" },
    { id: 4, name: "Banan (1kg)", price: 22000, category: "mevalar", img: "./image copy 4.png" },
    
    { id: 5, name: "Pomidor (1kg)", price: 12000, category: "sabzavot", img: "./image copy 5.png" },
    { id: 6, name: "Sariyog' (1kg)", price: 8000, category: "sabzavot", img: "./image copy 6.png" },
    { id: 7, name: "Sabzi (paxta)", price: 5000, category: "sabzavot", img: "./image copy 7.png" },
    { id: 8, name: "Qovun (1 dona)", price: 20000, category: "sabzavot", img: "./image copy 8.png" },
    
    { id: 9, name: "Suv (2L)", price: 8000, category: "ichimlik", img: "./image copy 9.png" },
    { id: 10, name: "Monster)", price: 12000, category: "ichimlik", img: "./image copy 10.png" },
    { id: 11, name: "Gorilla", price: 10000, category: "ichimlik", img: "./image copy 11.png" },
    { id: 12, name: "18 plus", price: 15000, category: "ichimlik", img: "./image copy 12.png" },
    
    { id: 13, name: "Chipslar ", price: 7000, category: "snack", img: "./image copy 13.png" },
    { id: 14, name: "Qurt", price: 12000, category: "snack", img: "./image copy 14.png" },
    { id: 15, name: "Chokolad ", price: 15000, category: "snack", img: "./image copy 15.png" },
    { id: 16, name: "Semechka", price: 9000, category: "snack", img: "./image copy 16.png" }
];

/* Global O'zgaruvchilar */
let user = {}; // Foydalanuvchi ma'lumotlari
let cart = []; // Savat massivi
let filteredDB = [...db]; // Suralgan mahsulotlar
let currentFilter = "default"; // Hozirgi filtr

/* ================================================
   KIRISH FUNKTSIYALARI
   ================================================ */

/**
 * Ilovani boshlash - foydalanuvchi ma'lumotlarini tekshirish
 * @param {Event} event - Form submit hodisasi
 */
function startApp(event) {
    // Form default harakatini to'xtatish
    if (event) {
        event.preventDefault();
    }
    
    // Kiritilgan ma'lumotlarni olish
    const nameInput = document.getElementById('in-name').value.trim();
    const phoneInput = document.getElementById('in-phone').value.trim();
    const addrInput = document.getElementById('in-addr').value.trim();
    
    // Tekshiruv - barcha maydonlar to'lgan bo'lishi kerak
    if (!nameInput || !phoneInput || !addrInput) {
        alert("❌ Iltimos, barcha maydonlarni to'ldiring!");
        return false;
    }
    
    // Foydalanuvchi ma'lumotlarini saqlash
    user = {
        name: nameInput,
        phone: phoneInput,
        addr: addrInput,
        image: "https://via.placeholder.com/150?text=User"
    };
    
    console.log("✓ Foydalanuvchi kirdi:", user);
    
    // Kirish ekranini yashirish
    document.getElementById('auth-screen').classList.add('hidden');
    
    // Asosiy sahifani ko'rsatish
    showPage('home');
    
    // Mahsulotlarni renderini boshlash
    renderHome();
    
    return false;
}

/* ================================================
   NAVIGATSIYA FUNKTSIYALARI
   ================================================ */

/**
 * Turli sahifalar o'rtasida o'tish
 * @param {string} page - Sahifa nomi (home, products, profile, cart)
 */
function showPage(page) {
    // Barcha sahifalarni yashirish
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    // Tanlangan sahifani ko'rsatish
    const selectedPage = document.getElementById(page + '-page');
    if (selectedPage) {
        selectedPage.classList.add('active');
        console.log("Sahifa o'chirildi:", page);
    } else {
        console.warn("Sahifa topilmadi:", page + '-page');
    }
    
    // Modal ni yopish (agar ochiq bo'lsa)
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.classList.add('hidden');
    }
    
    // Agar profil sahifasi bo'lsa - ma'lumotlarni yangilash
    if (page === 'profile') {
        updateProfilePage();
    }
    
    // Agar cart sahifasi bo'lsa - renderini yangilash
    if (page === 'cart') {
        renderCartPage();
    }
    
    // Agar products sahifasi bo'lsa - renderini yangilash
    if (page === 'products') {
        renderProducts();
    }
    
    // Agar home sahifasi bo'lsa - featured renderini yangilash
    if (page === 'home') {
        renderFeatured();
    }
    
    // Sahifaning boshiga o'tish
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ================================================
   BOSH SAHIFA (HOME) FUNKTSIYALARI
   ================================================ */

/**
 * Bosh sahifani render qilish - kategoriyalar va featured mahsulotlar
 */
function renderHome() {
    renderFeatured();
}

/**
 * Featured (tanlangan) mahsulotlarni ko'rsatish
 */
function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    
    // Random 4 ta mahsulotni tanlash
    const featured = db.sort(() => Math.random() - 0.5).slice(0, 4);
    
    grid.innerHTML = featured.map(p => createProductCard(p)).join('');
}

/**
 * Mahsulot kartasini HTML shaklida yaratish
 * @param {object} product - Mahsulot ob'yekti
 * @returns {string} HTML kod
 */
function createProductCard(product) {
    return `
        <div class="card">
            <img src="${product.img}" alt="${product.name}">
            <div class="card-info">
                <h4>${product.name}</h4>
                <p class="price">${product.price.toLocaleString()} soʻm</p>
                <button class="btn-add" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Savatga
                </button>
            </div>
        </div>
    `;
}

/* ================================================
   MAHSULOTLAR SAHIFASI FUNKTSIYALARI
   ================================================ */

/**
 * Mahsulotlar sahifasini render qilish
 */
function renderProducts() {
    const grid = document.getElementById('grid');
    if (!grid) return;
    
    grid.innerHTML = filteredDB.map(p => createProductCard(p)).join('');
}

/**
 * Kategoriya bo'yicha filtrlash
 * @param {string} category - Kategoriya nomi
 */
function filterCategory(category) {
    if (category === 'all') {
        filteredDB = [...db];
    } else {
        filteredDB = db.filter(p => p.category === category);
    }
    
    currentFilter = category;
    showPage('products');
}

/**
 * Mahsulotlarni saralash
 */
function sortProducts() {
    const sortValue = document.getElementById('sort-select').value;
    
    if (sortValue === 'price-low') {
        filteredDB.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        filteredDB.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'name') {
        filteredDB.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        filteredDB = [...db];
    }
    
    renderProducts();
}

/**
 * Qidiruv funktsiyasi
 */
function search() {
    const query = document.getElementById('qidiruv').value.toLowerCase();
    
    if (!query) {
        filteredDB = [...db];
    } else {
        filteredDB = db.filter(p => p.name.toLowerCase().includes(query));
    }
    
    renderProducts();
}

/* ================================================
   SAVAT FUNKTSIYALARI
   ================================================ */

/**
 * Mahsulotni savatga qo'shish
 * @param {number} id - Mahsulot ID'si
 */
function addToCart(id) {
    const product = db.find(p => p.id === id);
    if (!product) return;
    
    // Savatga qo'shish
    cart.push({
        ...product,
        cartId: Date.now() // Unique ID har bir savatdagi element uchun
    });
    
    // UI yangilash
    updateCart();
    
    // Xabar ko'rsatish
    showNotification(`✓ "${product.name}" savatga qo'shildi!`);
}

/**
 * Savatni yangilash - hisob va UI
 */
function updateCart() {
    // Savat miqdorini yangilash
    const totalItems = cart.length;
    document.getElementById('c-count').textContent = totalItems;
    
    // Tez oqim savatini yangilash
    renderQuickCart();
}

/**
 * Tez oqim savatini render qilish (modal)
 */
function renderQuickCart() {
    const quickCart = document.getElementById('quick-cart');
    if (!quickCart) return;
    
    if (cart.length === 0) {
        quickCart.innerHTML = '<p style="text-align:center; padding:30px; color:#999;">Savat boʻsh</p>';
        document.getElementById('quick-total').textContent = '0 soʻm';
        return;
    }
    
    let total = 0;
    quickCart.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} soʻm</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${idx})" title="Oʻchirish">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
    
    document.getElementById('quick-total').textContent = total.toLocaleString() + ' soʻm';
}

/**
 * Savatni ochish/yopish
 */
function toggleCart() {
    document.getElementById('cart-modal').classList.toggle('hidden');
}

/**
 * Savatdagi elementni oʻchirish
 * @param {number} index - Element indexi
 */
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    
    if (cart.length === 0) {
        showNotification('Savat boʻsh');
    }
}

/**
 * Cart sahifasini render qilish
 */
function renderCartPage() {
    const cartEmpty = document.getElementById('cart-empty');
    const cartItems = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartItems.style.display = 'none';
        document.getElementById('subtotal').textContent = '0 soʻm';
        document.getElementById('total').textContent = '0 soʻm';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartItems.style.display = 'block';
    
    let subtotal = 0;
    cartItems.innerHTML = cart.map((item, idx) => {
        subtotal += item.price;
        return `
            <div class="cart-item" style="background:white; border: 1px solid #eee;">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} soʻm</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${idx})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
    
    // Jami hisob qilish
    const shipping = 5000;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = subtotal.toLocaleString() + ' soʻm';
    document.getElementById('total').textContent = total.toLocaleString() + ' soʻm';
}

/* ================================================
   PROFIL SAHIFASI FUNKTSIYALARI
   ================================================ */

/**
 * Profil sahifasini yangilash
 */
function updateProfilePage() {
    document.getElementById('p-name').textContent = user.name;
    document.getElementById('p-phone').textContent = user.phone;
    document.getElementById('p-addr').textContent = user.addr;
    document.getElementById('user-img').src = user.image;
}

/**
 * Profil rasmini o'zgartirish
 * @param {Event} event - File input hodisasi
 */
function upImg(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        const imageData = e.target.result;
        document.getElementById('user-img').src = imageData;
        user.image = imageData;
        showNotification('✓ Rasm yangilandi!');
    };
    reader.readAsDataURL(file);
}

/**
 * Manzilni tahrirlash
 */
function editAddress() {
    const newAddr = prompt('Yangi manzil:', user.addr);
    if (newAddr) {
        user.addr = newAddr;
        document.getElementById('p-addr').textContent = newAddr;
        showNotification('✓ Manzil yangilandi!');
    }
}

/**
 * Sevimli mahsulotlarni ko'rsatish
 */
function showFavorites() {
    alert('❤️ Sevimli mahsulotlar sahifasi - Tez orada!');
}

/**
 * Buyurtmalar tarixini koʻrsatish
 */
function showOrders() {
    alert('📦 Buyurtmalar tarixini koʻrsatish - Tez orada!');
}

/**
 * Hamyonni ko'rsatish
 */
function showWallet() {
    alert('💰 Hamyon - Tez orada!');
}

/**
 * Parolni o'zgartirish
 */
function changePassword() {
    const newPassword = prompt('Yangi parol:');
    if (newPassword && newPassword.length >= 6) {
        showNotification('✓ Parol yangilandi!');
    } else if (newPassword) {
        alert('⚠️ Parol kamida 6 ta belgidan iborat bo\'lishi kerak!');
    }
}

/**
 * Bildirishnomalarni yoqish/o'chirish
 */
function toggleNotifications() {
    showNotification('🔔 Bildirishnomalar yangilandi!');
}

/**
 * Chiqish
 */
function logout() {
    if (confirm('Chiqishga roxatlaysizmi?')) {
        location.reload();
    }
}

/* ================================================
   CHECKOUT FUNKTSIYALARI
   ================================================ */

/**
 * Buyurtma jarayoni
 */
function checkout() {
    if (cart.length === 0) {
        alert('⚠️ Savat boʻsh!');
        return;
    }
    
    const total = cart.reduce((sum, p) => sum + p.price, 0) + 5000;
    const message = `
    🎉 Buyurtma tasdiq qilindi!
    
    Xaridor: ${user.name}
    Telefon: ${user.phone}
    Manzil: ${user.addr}
    
    Jami: ${total.toLocaleString()} soʻm
    
    Rahmat xaridingiz uchun!
    `;
    
    alert(message);
    
    // Savatni tozalash
    cart = [];
    updateCart();
    
    // Bosh sahifaga o'tish
    showPage('home');
}

/**
 * Promo kodini qo'llash
 */
function applyPromo() {
    const code = document.getElementById('promo-code').value.trim().toUpperCase();
    
    const promoCodes = {
        'WELCOME': 10,
        'SUMMER': 15,
        'VIP': 20
    };
    
    if (promoCodes[code]) {
        const discount = promoCodes[code];
        showNotification(`✓ ${discount}% chegirma qoʻllandi!`);
        document.getElementById('promo-code').value = '';
    } else if (code) {
        showNotification('❌ Notogri kod!');
    } else {
        showNotification('⚠️ Kod kiriting!');
    }
}

/* ================================================
   YORDAMCHI FUNKTSIYALAR
   ================================================ */

/**
 * Bildirishnoma ko'rsatish
 * @param {string} message - Bildirishnoma matni
 */
function showNotification(message) {
    // Notification elementi yaratish
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2C3E50;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // 3 sekunddan so'ng oʻchirish
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Sahifani yuklash - bosh sahifani ko'rsatish
document.addEventListener('DOMContentLoaded', () => {
    // Agar foydalanuvchi kirgan bo'lsa, bosh sahifani ko'rsatish
    if (Object.keys(user).length === 0) {
        // Kirish ekrani ko'rinadi (default)
    }
});
