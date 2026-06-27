// Global State
let cart = JSON.parse(localStorage.getItem('pp_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('pp_wishlist')) || [];

// Utility: Format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

// Utility: Save state
const saveState = () => {
  localStorage.setItem('pp_cart', JSON.stringify(cart));
  localStorage.setItem('pp_wishlist', JSON.stringify(wishlist));
  updateCartCount();
};

// Utility: Update cart count badge
const updateCartCount = () => {
  const cartCounts = document.querySelectorAll('.cart-count');
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartCounts.forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? 'flex' : 'none';
  });
};

// Global: Add to Cart
const addToCart = (productId, quantity = 1) => {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  
  saveState();
  // Optional: show a toast notification here
  alert(`${product.name} added to cart!`);
};

// Global: Toggle Wishlist
const toggleWishlist = (productId) => {
  const index = wishlist.findIndex(id => id === productId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(productId);
  }
  saveState();
  
  // Re-render icon if on a product card
  const btn = document.querySelector(`.wishlist-btn[data-id="${productId}"]`);
  if (btn) {
    btn.classList.toggle('active', wishlist.includes(productId));
    btn.innerHTML = wishlist.includes(productId) 
      ? '<i class="fas fa-heart"></i>' 
      : '<i class="far fa-heart"></i>';
  }
};

// Global UI Setup
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();

  // Sticky Navbar
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Mobile Menu
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }
});

// Component: Product Card HTML Generator
const createProductCard = (product) => {
  const isWishlisted = wishlist.includes(product.id);
  return `
    <div class="product-card animate-fade-up">
      ${product.discount ? `<div class="product-badge">${product.discount}% OFF</div>` : ''}
      <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" onclick="toggleWishlist('${product.id}')">
        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
      </button>
      <a href="product.html?id=${product.id}" class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </a>
      <div class="product-brand">${product.brand}</div>
      <a href="product.html?id=${product.id}" class="product-title">${product.name}</a>
      <div class="product-rating">
        <i class="fas fa-star"></i>
        <span>${product.rating} (${product.reviews})</span>
      </div>
      <div class="product-price">
        <span class="current-price">${formatCurrency(product.price)}</span>
        ${product.originalPrice ? `<span class="original-price">${formatCurrency(product.originalPrice)}</span>` : ''}
      </div>
      <button class="btn add-to-cart-btn" onclick="addToCart('${product.id}')">Add to Cart</button>
    </div>
  `;
};
