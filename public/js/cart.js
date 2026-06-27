document.addEventListener('DOMContentLoaded', () => {
  const cartContent = document.getElementById('cart-content');
  let currentDiscount = 0; // percentage
  let appliedCoupon = '';

  const renderCart = () => {
    if (cart.length === 0) {
      cartContent.innerHTML = `
        <div class="empty-cart">
          <i class="fas fa-shopping-cart"></i>
          <h2>Your cart is empty</h2>
          <p class="text-secondary" style="margin: 15px 0 30px;">Looks like you haven't added any gear yet.</p>
          <a href="shop.html" class="btn btn-primary">Start Shopping</a>
        </div>
      `;
      return;
    }

    let subtotal = 0;
    
    const cartItemsHtml = cart.map(item => {
      subtotal += item.price * item.quantity;
      return `
        <div class="cart-item animate-fade-up">
          <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
            <i class="fas fa-times"></i>
          </button>
          <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item-details">
            <div class="cart-item-brand">${item.brand}</div>
            <a href="product.html?id=${item.id}" class="cart-item-title">${item.name}</a>
            <div class="cart-item-price">${formatCurrency(item.price)}</div>
            <div class="cart-qty-controls">
              <button class="cart-qty-btn" onclick="updateQuantity('${item.id}', -1)"><i class="fas fa-minus" style="font-size:12px;"></i></button>
              <input type="text" class="cart-qty-input" value="${item.quantity}" readonly>
              <button class="cart-qty-btn" onclick="updateQuantity('${item.id}', 1)"><i class="fas fa-plus" style="font-size:12px;"></i></button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const discountAmount = (subtotal * currentDiscount) / 100;
    // Free shipping above 999
    const shipping = subtotal > 999 ? 0 : 100;
    const total = subtotal - discountAmount + shipping;

    const summaryHtml = `
      <div class="cart-summary animate-fade-up" style="animation-delay: 0.2s;">
        <h3>Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal (${cart.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
          <span>${formatCurrency(subtotal)}</span>
        </div>
        ${currentDiscount > 0 ? `
        <div class="summary-row text-accent">
          <span>Discount (${appliedCoupon})</span>
          <span>-${formatCurrency(discountAmount)}</span>
        </div>` : ''}
        <div class="summary-row">
          <span>Shipping</span>
          <span>${shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
        </div>
        <div class="summary-total">
          <span>Total</span>
          <span>${formatCurrency(total)}</span>
        </div>
        
        <button class="btn btn-primary" style="width: 100%; margin-bottom: 20px;" onclick="window.location.href='checkout.html'">
          Proceed to Checkout
        </button>

        <div class="coupon-section">
          <input type="text" id="coupon-input" placeholder="Enter coupon code" value="${appliedCoupon}" ${appliedCoupon ? 'disabled' : ''}>
          <button class="btn btn-secondary" id="apply-coupon-btn" ${appliedCoupon ? 'disabled' : ''}>Apply</button>
        </div>
        ${appliedCoupon ? `<p class="text-accent" style="font-size:12px; margin-top:8px;">Coupon applied successfully! <a href="#" id="remove-coupon" style="color:var(--text-secondary);text-decoration:underline;margin-left:10px;">Remove</a></p>` : ''}
      </div>
    `;

    cartContent.innerHTML = `
      <div class="cart-items-wrapper">
        ${cartItemsHtml}
      </div>
      ${summaryHtml}
    `;

    // Reattach coupon event listeners
    if (document.getElementById('apply-coupon-btn')) {
      document.getElementById('apply-coupon-btn').addEventListener('click', applyCoupon);
    }
    if (document.getElementById('remove-coupon')) {
      document.getElementById('remove-coupon').addEventListener('click', (e) => {
        e.preventDefault();
        currentDiscount = 0;
        appliedCoupon = '';
        renderCart();
      });
    }
  };

  // Global functions for inline onclick handlers
  window.updateQuantity = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    
    // Check stock limit if needed. Assuming max stock is high for now, 
    // or we can lookup original product stock
    const originalProduct = products.find(p => p.id === id);
    const maxStock = originalProduct ? originalProduct.stock : 99;

    const newQty = item.quantity + delta;
    if (newQty > 0 && newQty <= maxStock) {
      item.quantity = newQty;
      saveState();
      renderCart();
    }
  };

  window.removeFromCart = (id) => {
    cart = cart.filter(i => i.id !== id);
    saveState();
    renderCart();
  };

  const applyCoupon = () => {
    const input = document.getElementById('coupon-input').value.trim().toUpperCase();
    if (input === 'SAVE10') {
      currentDiscount = 10;
      appliedCoupon = 'SAVE10';
      renderCart();
    } else if (input === 'WELCOME20') {
      currentDiscount = 20;
      appliedCoupon = 'WELCOME20';
      renderCart();
    } else {
      alert('Invalid coupon code. Try SAVE10 or WELCOME20.');
    }
  };

  // Initial render
  renderCart();
});
