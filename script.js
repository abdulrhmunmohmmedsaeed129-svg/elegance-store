// 1. قاعدة بيانات المنتجات (20 منتجاً - 5 لكل قسم)
const products = [
    // --- نسائي ---
    { id: 1, name: "فستان سهرة ملكي", category: "women", price: 45000, img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600" },
    { id: 2, name: "فستان فيكتوريا الأحمر", category: "women", price: 38000, img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600" },
    { id: 3, name: "قفطان مطرز ذهبي", category: "women", price: 52000, img: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=600" },
    { id: 4, name: "فستان ناعم دانتيل", category: "women", price: 29000, img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600" },
    { id: 5, name: "طقم كاجوال راقي", category: "women", price: 21000, img: "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=600" },
    // --- رجالي ---
    { id: 6, name: "بدلة رسمية كلاسيك", category: "men", price: 55000, img: "https://images.unsplash.com/photo-1594932224456-74971276008b?auto=format&fit=crop&w=600" },
    { id: 7, name: "قميص قطني تركي", category: "men", price: 15000, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600" },
    { id: 8, name: "بليزر عصري كحلي", category: "men", price: 28000, img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600" },
    { id: 9, name: "جاكيت جلد فخم", category: "men", price: 32000, img: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=600" },
    { id: 10, name: "قميص كتان صيفي", category: "men", price: 12000, img: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=600" },
    // --- ولادي ---
    { id: 11, name: "طقم ولادي مناسبات", category: "kids", price: 14000, img: "https://images.unsplash.com/photo-1519457431-75f7a044fe12?auto=format&fit=crop&w=600" },
    { id: 12, name: "بدلة أطفال رسمية", category: "kids", price: 18000, img: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=600" },
    { id: 13, name: "بيجامة مريحة", category: "kids", price: 6500, img: "https://images.unsplash.com/photo-1555009393-f20bdb245c4d?auto=format&fit=crop&w=600" },
    { id: 14, name: "تيشرت ولادي سبورت", category: "kids", price: 5000, img: "https://images.unsplash.com/photo-1519234131111-9a74246830f3?auto=format&fit=crop&w=600" },
    { id: 15, name: "جاكيت شتوي للأطفال", category: "kids", price: 12000, img: "https://images.unsplash.com/photo-1519457431-75f7a044fe12?auto=format&fit=crop&w=600" },
    // --- أحذية ---
    { id: 16, name: "حذاء جلد إيطالي", category: "shoes", price: 22000, img: "https://images.unsplash.com/photo-1520639889456-e022047a2218?auto=format&fit=crop&w=600" },
    { id: 17, name: "حذاء رياضي للمشي", category: "shoes", price: 16000, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600" },
    { id: 18, name: "حذاء رسمي أسود", category: "shoes", price: 19000, img: "https://images.unsplash.com/photo-1449244445455-c2d44aa46a22?auto=format&fit=crop&w=600" },
    { id: 19, name: "صندل صيفي خفيف", category: "shoes", price: 8500, img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600" },
    { id: 20, name: "بوت شتوي فاخر", category: "shoes", price: 26000, img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=600" }
];

const categoryBanners = {
    all: { title: "متجر الأناقة", desc: "أحدث الموديلات في اليمن", img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200" },
    women: { title: "أناقة المرأة", desc: "فساتين سهرة وعبايات راقية", img: "https://images.unsplash.com/photo-1490481658393-586d98633c72?auto=format&fit=crop&w=1200" },
    men: { title: "فخامة الرجل", desc: "بدلات وأزياء رسمية", img: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200" },
    kids: { title: "ملابس الأطفال", desc: "أناقة وراحة لصغاركم", img: "https://images.unsplash.com/photo-1514090458221-65bb69af63e6?auto=format&fit=crop&w=1200" },
    shoes: { title: "الأحذية الراقية", desc: "خطوات واثقة ومريحة", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200" }
};

let cart = [];

function renderProducts(list = products) {
    const grid = document.getElementById('product-grid');
    if(!grid) return;
    grid.innerHTML = list.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <p class="price">${p.price.toLocaleString()} ر.ي (تقريباً)</p>
            </div>
            <button class="add-btn" onclick="addToCart(${p.id})">أضف للطلب</button>
        </div>
    `).join('');
}

function filterProducts(cat) {
    const banner = document.getElementById('category-banner');
    const config = categoryBanners[cat];
    if(banner && config) {
        document.getElementById('banner-title').innerText = config.title;
        document.getElementById('banner-desc').innerText = config.desc;
        banner.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('${config.img}')`;
    }
    renderProducts(cat === 'all' ? products : products.filter(p => p.category === cat));
}

function searchProducts() {
    const term = document.getElementById('product-search').value.toLowerCase();
    renderProducts(products.filter(p => p.name.toLowerCase().includes(term)));
}

function addToCart(id) {
    const p = products.find(x => x.id === id);
    const item = cart.find(x => x.id === id);
    if(item) {
        item.qty++;
    } else {
        cart.push({...p, qty: 1});
    }
    updateCart();
    toggleCart(true); // لفتح السلة تلقائياً
}

function updateCart() {
    const cartCount = document.getElementById('cart-count');
    const totalFinal = document.getElementById('total-final');
    const cartItems = document.getElementById('cart-items');

    if(cartCount) cartCount.innerText = cart.reduce((a, b) => a + b.qty, 0);
    const total = cart.reduce((a, b) => a + (b.price * b.qty), 0);
    if(totalFinal) totalFinal.innerText = total.toLocaleString() + " ر.ي";
    
    if(cartItems) {
        cartItems.innerHTML = cart.map(i => `
            <div style="display:flex; justify-content:space-between; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:5px;">
                <span>${i.name} (x${i.qty})</span>
                <span>${(i.price * i.qty).toLocaleString()} ر.ي</span>
            </div>
        `).join('');
    }
}

function toggleCart(forceOpen = false) {
    const sideCart = document.getElementById('side-cart');
    if(sideCart) {
        if(forceOpen) sideCart.classList.add('active');
        else sideCart.classList.toggle('active');
    }
}

function checkoutWhatsApp() {
    if (cart.length === 0) return alert("سلتك فارغة!");
    const phone = "967777751760";
    let msg = "🛍️ *طلب جديد من متجر الأناقة*\n\n";
    cart.forEach(i => msg += `• ${i.name} (الكمية: ${i.qty}) = ${(i.price * i.qty).toLocaleString()} ر.ي\n`);
    msg += `\n*الإجمالي التقريبي: ${document.getElementById('total-final').innerText}*`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
}

renderProducts();
