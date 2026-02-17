// Product Data
const products = [
    {
        id: 1,
        name: "Classic Elegance",
        category: "Dress Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500"
    },
    {
        id: 2,
        name: "Sport Pro X",
        category: "Sports Watch",
        price: 1899,
        image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500"
    },
    {
        id: 3,
        name: "Midnight Gold",
        category: "Luxury Watch",
        price: 4999,
        image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500"
    },
    {
        id: 4,
        name: "Urban Steel",
        category: "Casual Watch",
        price: 899,
        image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=500"
    },
    {
        id: 5,
        name: "Chrono Master",
        category: "Chronograph",
        price: 3299,
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500"
    },
    {
        id: 6,
        name: "Diver's Dream",
        category: "Dive Watch",
        price: 2199,
        image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=500"
    }
];

// Shopping Cart
let cart = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCartFromStorage();
    updateCartDisplay();
    setupContactForm();
});

// Load products into the grid
function loadProducts() {
    const productGrid = document.getElementById('product-grid');
    
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="category">${product.category}</p>
                <p class="price">$${product.price.toLocaleString()}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartDisplay();
    showToast(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartDisplay();
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="price">$${item.price.toLocaleString()} x ${item.quantity}</p>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    🗑️
                </button>
            </div>
        `).join('');
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString() + '.00';
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('show');
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    showToast(`Order placed! Total: $${total.toLocaleString()}.00`);
    
    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartDisplay();
    toggleCart();
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('watchCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('watchCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Setup contact form
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent! We\'ll get back to you soon.');
        contactForm.reset();
    });
}

// Show toast notification
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create new toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
