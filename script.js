// Product Database
const storeData = {
    vegetables: [
        { id: 101, name: "Fresh Tomato", price: 40, unit: "kg", farmer: "Tejanand", img: "1.jpg" },
        { id: 102, name: "Organic Potato", price: 30, unit: "kg", farmer: "Tejanand", img: "2.jpg" },
        { id: 103, name: "Green Onion", price: 35, unit: "kg", farmer: "Tejanand", img: "3.jpg" },
        { id: 104, name: "Fresh Carrot", price: 50, unit: "kg", farmer: "Tejanand", img: "4.jpg" },
        { id: 105, name: "Fresh Greenchilly", price: 70, unit: "kg", farmer: "Tejanand", img: "5.jpg"},
        { id: 106, name: "Fresh Brinjal", price: 40, unit: "kg", farmer: "Tejanand", img: "6.jpg" },
        { id: 107, name: "Fresh Broccli", price: 35, unit: "kg", farmer: "Tejanand", img: "7.jpg" },
        { id: 108, name: "Fresh Bottle Gourd", price: 45, unit: "kg", farmer: "Tejanand", img: "8.jpg" },
        { id: 109, name: "Fresh Cucumber", price: 50, unit: "kg", farmer: "Tejanand", img: "9.jpg" },
        { id: 110, name: "Fresh Cabbage", price: 20, unit: "kg", farmer: "Tejanand", img: "10.jpg" },
        { id: 111, name: "Fresh Califlower", price: 30, unit: "kg", farmer: "Tejanand", img: "11.jpg" },
        { id: 112, name: "Fresh lattuce", price: 35, unit: "kg", farmer: "Tejanand", img: "12.jpg" },
        { id: 113, name: "Fresh spinach", price: 45, unit: "kg", farmer: "Tejanand", img: "13.jpg" },
        { id: 114, name: "Fresh Sweet Potato", price: 25, unit: "kg", farmer: "Tejanand", img: "14.jpg" },
        { id: 115, name: "Fresh Capcicum", price: 40, unit: "kg", farmer: "Tejanand", img: "15.jpg" },
        { id: 116, name: "Fresh Bitter Gourd", price: 50, unit: "kg", farmer: "Tejanand", img: "16.jpg" },
        { id: 117, name: "Fresh Beans", price: 60, unit: "kg", farmer: "Tejanand", img: "17.jpg" },
        { id: 118, name: "Fresh Garlic", price: 34, unit: "kg", farmer: "Tejanand", img: "18.jpg" },
        { id: 119, name: "Fresh Mint Leaves", price: 24, unit: "kg", farmer: "Tejanand", img: "19.jpg" },
        { id: 120, name: "Fresh lemons", price: 56, unit: "kg", farmer: "Tejanand", img: "20.jpg" }
    ],
    greens: [
        { id: 601, name: "Fresh Spinach", price: 45, unit: "kg", farmer: "Tejanand", img: "13.jpg" },
        { id: 602, name: "Fresh Fenugreek", price: 50, unit: "kg", farmer: "Tejanand", img: "l2.jpg" },
        { id: 603, name: "Fresh Coriander", price: 55, unit: "kg", farmer: "Tejanand", img: "images.jpg" },
        { id: 604, name: "Fresh Mint Leaves", price: 24, unit: "kg", farmer: "Tejanand", img: "l4.jpg" },
        { id: 605, name: "Fresh Curry Leaves", price: 60, unit: "kg", farmer: "Tejanand", img: "l5.jpg" },
        { id: 606, name: "Fresh Mustard Greens", price: 40, unit: "kg", farmer: "Tejanand", img: "l6.jpg" },
        { id: 607, name: "Fresh Kale", price: 80, unit: "kg", farmer: "Tejanand", img: "l7.jpg" },
        { id: 608, name: "Fresh Lettuce", price: 35, unit: "kg", farmer: "Tejanand", img: "12.jpg" }
    ],
    grains: [
        { id: 701, name: "Organic Rice", price: 60, unit: "kg", farmer: "Tejanand", img: "m1.jpg" },
        { id: 702, name: "Whole Wheat", price: 55, unit: "kg", farmer: "Tejanand", img: "m2.jpg" },
        { id: 703, name: "Pearl Millet", price: 50, unit: "kg", farmer: "Tejanand", img: "m3.jpg" },
        { id: 704, name: "Finger Millet", price: 70, unit: "kg", farmer: "Tejanand", img: "m4.jpg" },
        { id: 705, name: "Sorghum", price: 45, unit: "kg", farmer: "Tejanand", img: "m5.jpg" },
        { id: 706, name: "Barley", price: 65, unit: "kg", farmer: "Tejanand", img: "m6.jpg" },
        { id: 707, name: "Oats", price: 90, unit: "kg", farmer: "Tejanand", img: "m7.jpg" },
        { id: 708, name: "Brown Rice", price: 80, unit: "kg", farmer: "Tejanand", img: "m8.jpg" }
    ],
    spices: [
        { id: 801, name: "Organic Turmeric", price: 120, unit: "kg", farmer: "Tejanand", img: "s1.jpg" },
        { id: 802, name: "Fresh Red Chili", price: 90, unit: "kg", farmer: "Tejanand", img: "s2.jpg" },
        { id: 803, name: "Whole Black Pepper", price: 200, unit: "kg", farmer: "Tejanand", img: "s3.jpg" },
        { id: 804, name: "Coriander Seeds", price: 80, unit: "kg", farmer: "Tejanand", img: "l3.jpg" },
        { id: 805, name: "Cumin Seeds", price: 110, unit: "kg", farmer: "Tejanand", img: "S5.jpg" },
        { id: 806, name: "Cloves", price: 260, unit: "kg", farmer: "Tejanand", img: "S6.jpg" },
        { id: 807, name: "Cinnamon Sticks", price: 220, unit: "kg", farmer: "Tejanand", img: "S7.jpg" },
        { id: 808, name: "Cardamom", price: 320, unit: "kg", farmer: "Tejanand", img: "s8.jpg" }
    ],
    fruits: [

    { id: 201, name: "Sweet Mango", price: 120, unit: "kg", farmer: "Tejanand", img: "f1.jpg" },
    { id: 202, name: "Fresh Banana", price: 50, unit: "dozen", farmer: "Tejanand", img: "f2.jpg" },
    { id: 203, name: "Red Apple", price: 180, unit: "kg", farmer: "Tejanand", img: "f3.jpg" },
    { id: 204, name: "Orange", price: 90, unit: "kg", farmer: "Tejanand", img: "f4.jpg" },
    { id: 205, name: "Pineapple", price: 70, unit: "piece", farmer: "Tejanand", img: "f5.jpg" },
    { id: 206, name: "Papaya", price: 60, unit: "piece", farmer: "Tejanand", img: "f6.jpg" },
    { id: 207, name: "Watermelon", price: 35, unit: "kg", farmer: "Tejanand", img: "f7.jpg" },
    { id: 208, name: "Guava", price: 80, unit: "kg", farmer: "Tejanand", img: "f8.jpg" },
    { id: 209, name: "Grapes", price: 110, unit: "kg", farmer: "Tejanand", img: "f9.jpg" },
    { id: 210, name: "Strawberry", price: 250, unit: "box", farmer: "Tejanand", img: "f10.jpg" },
    { id: 211, name: "Kiwi", price: 300, unit: "kg", farmer: "Tejanand", img: "f11.jpg" },
    { id: 212, name: "Pomegranate", price: 180, unit: "kg", farmer: "Tejanand", img: "f12.jpg" },
    { id: 213, name: "Muskmelon", price: 50, unit: "piece", farmer: "Tejanand", img: "f13.jpg" },
    { id: 214, name: "Dragon Fruit", price: 220, unit: "kg", farmer: "Tejanand", img: "f14.jpg" },
    { id: 215, name: "Litchi", price: 200, unit: "kg", farmer: "Tejanand", img: "f15.jpg" },
    { id: 216, name: "Sapota", price: 90, unit: "kg", farmer: "Tejanand", img: "f16.jpg" },
    { id: 217, name: "Custard Apple", price: 140, unit: "kg", farmer: "Tejanand", img: "f17.jpg" },
    { id: 218, name: "Pear", price: 170, unit: "kg", farmer: "Tejanand", img: "f18.jpg" },
    { id: 219, name: "Cherry", price: 450, unit: "box", farmer: "Tejanand", img: "f19.jpg" },
    { id: 220, name: "Coconut", price: 45, unit: "piece", farmer: "Tejanand", img: "f20.jpg" }
],
    milk: [
        { id: 301, name: "Pure Cow Milk", price: 60, unit: "liter", farmer: "Tejanand organic dairy", img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400" },
        { id: 302, name: "Fresh Buffalo Milk", price: 70, unit: "liter", farmer: "Tejanand Organic Dairy", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400" }, 
        { id: 304, name: "Pure Cow curd", price: 70, unit: "kg", farmer: "Tejanand Dairy ", img: "c1.jpg" },
        { id: 305, name: "Pure Buffalo curd", price: 80, unit: "kg", farmer: "Tejanand Dairy", img: "c2.jpg" },
        { id: 306, name: "Pure Cow Ghee", price: 200, unit: "kg", farmer: "Tejanand", img: "g1.jpg" },
        { id: 307, name: "Pure Buffalo Ghee", price: 250, unit: "kg", farmer: "Tejanand", img: "g2.jpg" }
    ],
    pesticides: [
        { id: 401, name: "Bio-Neem Organic Spray", price: 250, unit: "bottle", farmer: "Tejanand", img: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=400" },
        { id: 402, name: "Natural Vermicompost", price: 150, unit: "5kg bag", farmer: "Tejanand", img: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=400" },
        { id: 403, name: "Cow Dung Manure", price: 100, unit: "10 pieces", farmer: "Tejanand", img: "p3.jpg" },
        { id: 404, name: "flowers wastage", price: 200, unit: "1kg bag", farmer: "Tejanand", img: "p4.jpg" }
        
        
    ],
    oils: [
        { id: 501, name: "Pure Coconut Oil", price: 200, unit: "liter", farmer: "Tejanand Organic Oils", img: "o1.jpg" },
        { id: 502, name: "Fresh Sunflower Oil", price: 250, unit: "liter", farmer: "Tejanand Organic Oils", img: "o2.jpg" },
        { id: 503, name: "Pure Groundnut Oil", price: 70, unit: "liter", farmer: "Tejanand Organic Oils", img: "o3.jpg" },
        { id: 504, name: "Pure Mustard Oil", price: 80, unit: "liter", farmer: "Tejanand Organic Oils", img: "o4.jpg" },
        { id: 505, name: "Pure Sesame Oil", price: 200, unit: "liter", farmer: "Tejanand Organic Oils", img: "o5.jpg" },
        { id: 506, name: "Pure Palm Oil", price: 250, unit: "liter", farmer: "Tejanand Organic Oils", img: "o6.jpg" }
    ],
};

const categoryLabels = {
    home: 'Home',
    vegetables: 'Vegetables',
    grains: 'Grains',
    greens: 'Greens',
    spices: 'Spices',
    fruits: 'Fruits',
    milk: 'Milk Products',
    pesticides: 'Pesticides',
    oils: 'Oils',
    contact: 'Contact',
    Feedback: 'Feedback',
    location: 'Location',
    creators: 'Creators'
};

const categoryIcons = {
    home: '🏠',
    vegetables: '🥦',
    grains: '🌾',
    greens: '🥬',
    spices: '🌶️',
    fruits: '🍎',
    milk: '🥛',
    pesticides: '🧪',
    oils: '🛢️',
    contact: '☎️',
    Feedback: '⭐',
    location: '📍',
    creators: '👥'
};

const navCategories = [
    'home',
    'vegetables',
    'grains',
    'spices',
    'greens',
    'fruits',
    'milk',
    'pesticides',
    'oils',
    'contact',
    'Feedback',
    'location',
    'creators'
];

const categoryTitleLabels = {
    home: 'Welcome Home',
    vegetables: 'Fresh Vegetables',
    grains: 'Healthy Grains',
    greens: 'Green Leafy Vegetables',
    spices: 'Aromatic Spices',
    fruits: 'Fresh Fruits',
    milk: 'Fresh Milk Products',
    pesticides: 'Pesticides',
    oils: 'Oils',
    contact: 'Contact Support',
    Feedback: 'Share Feedback',
    location: 'Delivery Locations',
    creators: 'Meet the Website Creators'
};

const specialCategoryViews = {
    home: `
        <div class="special-card home-card">
            <div class="home-hero">
                <div>
                    <h2>Fresh Farm Produce Delivered Daily</h2>
                    <p>Discover premium fruits, vegetables, grains, and spices sourced from trusted local farmers.</p>
                    <div class="home-actions">
                        <p>Explore fresh farm products, cooked with care and delivered fast.</p>
                    </div>
                </div>
                <img src="https://images.unsplash.com/photo-1510626176961-4bca1c3f8736?w=800" alt="Fresh farm produce" />
            </div>
            <div class="home-features">
                <div>
                    <h3>Verified Farmers</h3>
                    <p>All products are sourced from trusted local farms with transparent quality checks.</p>
                </div>
                <div>
                    <h3>Fast Delivery</h3>
                    <p>Get your order delivered quickly with fresh packaging and farm-to-door service.</p>
                </div>
                <div>
                    <h3>Secure Payments</h3>
                    <p>Choose cash on delivery or UPI payments with instant order confirmation.</p>
                </div>
            </div>
        </div>
    `,
    contact: `
        <div class="special-card">
            <h2>Contact Farmer Details</h2>
            <p>Send your request to the farmer representative for Kisan Connect.</p>
            <div class="farmer-contact-info">
                <p><strong>Farmer Name:</strong> Tejanad</p>
                <p><strong>Farmer Phone Number:</strong> 7396439638</p>
                <p><strong>Farmer Email:</strong> tejamatta515@gmail.com</p>
            </div>
            <form class="contact-form">
                <input type="text" id="farmerName" value="Tejanad" readonly>
                <input type="text" id="farmerPhone" value="7396439638" readonly>
                <input type="email" id="farmerEmail" value="tejamatta515@gmail.com" readonly>
            </form>
        </div>
    `,
    location: `
        <div class="special-card">
            <h2>Enter Your Location</h2>
            <p>Type your city or area below and tap connect to find the nearest farmer network.</p>
            <form class="location-form" onsubmit="connectLocation(event)">
                <input type="text" id="userLocation" placeholder="Enter your location" required>
                <button type="submit">Connect</button>
            </form>
            <p class="location-note">Prefer auto-connect? Enter your location and we will route orders automatically.</p>
        </div>
    `,
    creators: `
        <div class="special-card creators-card">
            <h2>Website Creators</h2>
            <p>Meet the students behind this Kisan Connect website.</p>
            <div class="creator-grid">
                <div class="student-card">
                    <img src="teja.jpeg" alt="M. Teja photo">
                    <h3>M. Teja</h3>
                    <p class="student-role">Branch: CSE-AI&ML</p>
                    <p><strong>Phone:</strong> 7396439638</p>
                    <p><strong>Email:</strong> tejamatta515@gmail.com</p>
                </div>
                <div class="student-card">
                    <img src="gowthami.jpeg" alt="S. Gowthami photo">
                    <h3>S. Gowthami</h3>
                    <p class="student-role">Branch: CSE</p>
                    <p><strong>Phone:</strong> 7993431663</p>
                    <p><strong>Email:</strong> saviriganagowthami711@gmail.com</p>
                </div>
            </div>
        </div>
    `,
    Feedback: `
        <div class="special-card">
            <h2>Share Your Feedback</h2>
            <p>Your feedback helps us improve the platform for farmers and buyers alike.</p>
            <form class="feedback-form" onsubmit="submitFeedback(event)">
                <label for="feedbackRating">Rating</label>
                <select id="feedbackRating" required>
                    <option value="">Select rating</option>
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Very Good</option>
                    <option value="3">3 - Good</option>
                    <option value="2">2 - Fair</option>
                    <option value="1">1 - Poor</option>
                </select>
                <textarea id="feedbackText" placeholder="Write your feedback here..." required></textarea>
                <button type="submit">Submit Feedback</button>
            </form>
        </div>
    `
};

// State Variables
let currentCategory = 'home';
let cart = [];

// Header Lock State
let headerLockedHidden = false;

// DOM References
const headerElement = document.querySelector('header');
const navbarElement = document.getElementById('navbar');
const productGrid = document.getElementById('productGrid');
const categoryTitle = document.getElementById('category-title');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartSection = document.getElementById('cartSection');
const orderNowBtn = document.getElementById('orderNowBtn');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');
const homeVideoSection = document.getElementById('homeVideoSection');
const homeVideo = document.getElementById('homeVideo');

let lastScrollY = window.scrollY;

// Initialize Page
window.addEventListener('DOMContentLoaded', () => {
    renderNavbar();
    if (specialCategoryViews[currentCategory]) {
        categoryTitle.innerText = categoryTitleLabels[currentCategory] || '';
        renderSpecialCategory(currentCategory);
    } else {
        categoryTitle.innerText = categoryTitleLabels[currentCategory] || '';
        renderProducts(storeData[currentCategory] || []);
    }
});

function renderNavbar() {
    if (!navbarElement) return;

    navbarElement.innerHTML = '';
    navCategories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'nav-btn';
        if (category === currentCategory) {
            button.classList.add('active');
        }
        const icon = categoryIcons[category] ? `${categoryIcons[category]} ` : '';
        button.textContent = `${icon}${categoryLabels[category] || category}`;
        button.onclick = () => switchCategory(category, button);
        navbarElement.appendChild(button);
    });
}

// Hide the navbar/header whenever the page is scrolled away from the top.
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        headerElement.classList.add('hide-header');
    } else {
        headerElement.classList.remove('hide-header');
    }
});

// Reset header classes on resize to avoid stuck states
window.addEventListener('resize', () => {
    if (window.scrollY <= 10) {
        headerElement.classList.remove('hide-header');
    }
});

// Category Switcher
function renderSpecialCategory(category) {
    productGrid.innerHTML = specialCategoryViews[category] || '<p style="grid-column: 1/-1;">No content available.</p>';
}

function switchCategory(category, button) {
    currentCategory = category;
    const title = categoryTitleLabels[currentCategory] || `Fresh ${categoryLabels[currentCategory] || category}`;
    categoryTitle.innerText = title;
    
    // Update Nav UI
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (button) {
        button.classList.add('active');
    }
    if (!button && navbarElement) {
        const activeBtn = Array.from(navbarElement.children).find(btn => btn.textContent === (categoryLabels[category] || category));
        if (activeBtn) activeBtn.classList.add('active');
    }

    // Prefer showing product lists for categories that have store data.
    if (storeData[currentCategory] && storeData[currentCategory].length > 0) {
        renderProducts(storeData[currentCategory]);
    } else if (specialCategoryViews[currentCategory]) {
        renderSpecialCategory(currentCategory);
    } else {
        renderProducts([]);
    }

    if (homeVideoSection) {
        const isHome = currentCategory === 'home';
        homeVideoSection.style.display = isHome ? 'block' : 'none';
        if (homeVideo) {
            if (isHome) {
                homeVideo.play().catch(() => {
                    // Autoplay may be blocked until user interacts with the page.
                });
            } else {
                homeVideo.pause();
                homeVideo.currentTime = 0;
            }
        }
    }

    // Hide the header/navbar after a category is selected so user sees content
    headerElement.classList.add('hide-header');
    // lock header hidden until user scrolls down to reveal it
    headerLockedHidden = true;
}

if (orderNowBtn) {
    orderNowBtn.addEventListener('click', () => {
        const checkoutForm = document.querySelector('.checkout-form');
        if (checkoutForm) {
            checkoutForm.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener('click', () => {
        cartSection.style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function renderProducts(items) {
    if (!productGrid) return;

    productGrid.innerHTML = '';
    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <span class="farmer-tag">👨‍🌾 ${product.farmer}</span>
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="price">₹${product.price} / ${product.unit}</div>
            <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productGrid.appendChild(card);
    });
}

// Search Filter Functionality
function handleSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const activeList = storeData[currentCategory];

    const filtered = activeList.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.farmer.toLowerCase().includes(query)
    );

    renderProducts(filtered);
}

// Add Item to Cart
function addToCart(productId) {
    const item = Object.values(storeData)
        .flat()
        .find(p => p.id === productId);

    if (!item) {
        alert('Product not found. Please refresh the page and try again.');
        return;
    }

    const existingIndex = cart.findIndex(ci => ci.id === productId);

    if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    updateCartUI();
}

// Update Cart Display & Totals
function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalCount;

    cartItems.innerHTML = '';
    let totalCost = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add some fresh items first.</p>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            totalCost += itemTotal;

            const row = document.createElement('div');
            row.className = 'cart-item';
            row.innerHTML = `
                <div class="cart-item-row">
                    <div class="cart-item-media">
                        <img src="${item.img}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <strong>${item.name}</strong>
                        <span>${item.qty} x ₹${item.price} / ${item.unit}</span>
                    </div>
                    <span class="cart-item-price"><strong>₹${itemTotal}</strong></span>
                </div>
                <button type="button" class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            `;
            cartItems.appendChild(row);
        });
    }

    cartTotal.innerText = `₹${totalCost}`;
}

// Toggle Cart Visibility
function toggleCart() {
    if (cartSection.style.display === 'block') {
        cartSection.style.display = 'none';
    } else {
        cartSection.style.display = 'block';
        cartSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Checkout Submit
function handleCheckout(e) {
    e.preventDefault();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("🎉 Order placed successfully! The farmer will dispatch your items shortly.");
    cart = [];
    updateCartUI();
    toggleCart();
}

function submitFeedback(e) {
    e.preventDefault();
    const textArea = document.getElementById('feedbackText');
    const ratingSelect = document.getElementById('feedbackRating');

    if (!ratingSelect.value) {
        alert('Please select a rating before submitting your feedback.');
        return;
    }

    if (!textArea || !textArea.value.trim()) {
        alert('Please enter your feedback first.');
        return;
    }

    alert(`Thank you for your feedback! Rating: ${ratingSelect.value} stars`);
    textArea.value = '';
    ratingSelect.value = '';
}

function connectLocation(e) {
    e.preventDefault();
    const locationInput = document.getElementById('userLocation');
    const location = locationInput?.value?.trim();

    if (!location) {
        alert('Please enter your location to connect.');
        return;
    }

    alert(`Connecting you to local farmers near ${location}. Your orders will be routed automatically.`);
    locationInput.value = '';
}

function submitContactForm(e) {
    e.preventDefault();
    const nameInput = document.getElementById('farmerName');
    const phoneInput = document.getElementById('farmerPhone');
    const emailInput = document.getElementById('farmerEmail');
    const messageInput = document.getElementById('farmerMessage');

    if (!nameInput.value.trim() || !phoneInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('Please fill in all farmer details before submitting.');
        return;
    }

    alert(`Farmer details submitted successfully for ${nameInput.value.trim()}! We will contact you soon.`);
    nameInput.value = '';
    phoneInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
}
